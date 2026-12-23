/* session.js — Interleaved "▶ Học tiếp" Session Engine (14–16 items, persisted in localStorage) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;

  function pickRankedChapters() {
    const schedCh = App.Schedule.getNextChapterFromSchedule();
    const ranked = MKT.chapters
      .map(c => ({ no: c.no, pct: App.Store.getChapterMastery(c.no).pct }))
      .sort((a, b) => a.pct - b.pct);
    const chosen = [];
    ranked.forEach(r => { if (chosen.length < 2) chosen.push(r.no); });
    if (!chosen.includes(schedCh)) chosen.push(schedCh);
    else {
      const nextWeak = ranked.find(r => !chosen.includes(r.no));
      if (nextWeak) chosen.push(nextWeak.no);
    }
    return chosen;
  }

  function pickFreshMultiChapterCards(limit) {
    const seenMap = App.Store.get().cards;
    const byCh = {};
    App.Store.getAllCards().forEach(c => {
      if (!seenMap[c.id]) {
        if (!byCh[c.ch]) byCh[c.ch] = [];
        byCh[c.ch].push(c);
      }
    });
    const chKeys = UI.shuffle(Object.keys(byCh).map(Number));
    const picked = [];
    let round = 0;
    while (picked.length < limit && chKeys.length) {
      let added = false;
      for (const ch of chKeys) {
        if (picked.length >= limit) break;
        if (byCh[ch] && byCh[ch][round]) {
          picked.push(byCh[ch][round]);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }
    return UI.shuffle(picked);
  }

  /* Builds 14–16 interleaved items (serialized with IDs for persistence across reloads) */
  function buildQueue() {
    const items = [];
    // 1) Up to 6 due cards; if none due, 6 fresh cards spread across >= 3 chapters
    let due = App.SRS.getDueCards(6);
    if (due.length < 6) {
      const usedIds = new Set(due.map(c => c.id));
      const extras = pickFreshMultiChapterCards(6 - due.length).filter(c => !usedIds.has(c.id));
      due = due.concat(extras);
    }
    due.slice(0, 6).forEach(card => items.push({ kind: "card", id: card.id, ch: card.ch }));

    // 2) Up to 4 wrongBook questions (high-confidence wrongs first)
    const wrongIds = App.Store.getWrongIds();
    const wb = App.Store.get().quiz.wrongBook;
    const wrongQs = MKT.questions
      .filter(q => wrongIds.includes(q.id))
      .sort((a, b) => ((wb[b.id] && wb[b.id].confWrongCount) || 0) - ((wb[a.id] && wb[a.id].confWrongCount) || 0))
      .slice(0, 4);
    wrongQs.forEach(q => items.push({ kind: "quiz", id: q.id, ch: q.ch, fromError: true }));

    // 3) 1 new key block from weakest chapter
    const targetChs = pickRankedChapters();
    const weakCh = MKT.chapters.find(c => c.no === targetChs[0]) || MKT.chapters[0];
    const cs = App.Store.getChapterState(weakCh.no);
    let keyIdx = weakCh.key.findIndex((_, i) => !cs.keyRead.includes(i));
    if (keyIdx < 0) keyIdx = 0;
    items.push({ kind: "key", ch: weakCh.no, keyIdx });

    // 4) 6 new quiz questions from 3 different chapters (2 each), interleaved!
    const usedQ = new Set(wrongQs.map(q => q.id));
    let quizBatch = [];
    targetChs.forEach(chNo => {
      const pool = UI.shuffle(MKT.questions.filter(q => q.ch === chNo && !usedQ.has(q.id)));
      pool.slice(0, 2).forEach(q => { usedQ.add(q.id); quizBatch.push(q); });
    });
    // Backfill to reach 14–16 items total if needed (e.g., when wrongBook is empty)
    const desiredQuiz = Math.max(6, 14 - items.length);
    if (quizBatch.length < desiredQuiz) {
      const rest = UI.shuffle(MKT.questions.filter(q => !usedQ.has(q.id)));
      rest.slice(0, desiredQuiz - quizBatch.length).forEach(q => { usedQ.add(q.id); quizBatch.push(q); });
    }
    // Interleave order so consecutive questions come from different chapters when possible
    quizBatch = UI.shuffle(quizBatch);
    quizBatch.forEach(q => items.push({ kind: "quiz", id: q.id, ch: q.ch }));

    // 5) Optional 3-minute Essay mini-drill (1x/session when schedule includes essay)
    if (App.Schedule.hasEssayToday() && items.length < 16) {
      const eIds = ["e1-11", "e1-12", "e2", "e3"];
      items.push({ kind: "drill", id: UI.shuffle(eIds)[0], ch: 4 });
    }

    return items.slice(0, 16);
  }

  function hydrate(entry) {
    if (entry.kind === "card") {
      const card = App.Store.getAllCards().find(c => c.id === entry.id);
      return card ? { kind: "card", data: card, ch: card.ch } : null;
    }
    if (entry.kind === "quiz") {
      const q = MKT.questions.find(x => x.id === entry.id);
      return q ? { kind: "quiz", data: q, ch: q.ch, fromError: !!entry.fromError } : null;
    }
    if (entry.kind === "key") {
      const ch = MKT.chapters.find(c => c.no === Number(entry.ch));
      if (!ch || !ch.key[entry.keyIdx]) return null;
      return { kind: "key", ch, keyIdx: entry.keyIdx, block: ch.key[entry.keyIdx] };
    }
    if (entry.kind === "drill") {
      const map = { "e1-11": "E1 (1.1) — 4 nhóm yếu tố NTD (Chao Xian)", "e1-12": "E1 (1.2) — 5 bước mua NTD (Chao Xian)", e2: "E2 — STDP + POD/POP (Bể bơi)", e3: "E3 — 4P + tính toán (Bình giữ nhiệt)" };
      return { kind: "drill", id: entry.id, title: map[entry.id] || "Tự luận" };
    }
    return null;
  }

  function newSessionState() {
    return {
      items: buildQueue(),
      idx: 0,
      quizOk: 0,
      quizTotal: 0,
      cardsDone: 0,
      startXP: App.Store.get().stats.xp,
      savedAt: Date.now()
    };
  }

  function persist(ses) {
    ses.savedAt = Date.now();
    App.Store.get().activeSession = ses;
    App.Store.saveNow();
  }

  function render(container, forceNew) {
    App.Flashcards.clearKeys();
    App.Quiz.clearKeys();
    const st = App.Store.get();
    let ses = (!forceNew && st.activeSession && st.activeSession.items.length && st.activeSession.idx < st.activeSession.items.length)
      ? st.activeSession
      : newSessionState();
    persist(ses);

    let paused = false;

    function draw() {
      const total = ses.items.length;
      if (ses.idx >= total) {
        st.stats.sessionsDone = (st.stats.sessionsDone || 0) + 1;
        st.activeSession = null;
        App.Store.saveNow();
        const gained = st.stats.xp - ses.startXP;
        UI.confetti();
        container.innerHTML = `
          <div class="card empty-state anim-pop" style="max-width:640px;margin:0 auto">
            <span class="chip chip-lime">Hoàn thành sprint! 🎉</span>
            <h1 style="font-size:2rem">Tuyệt vời, bạn vừa xong ${total} mục!</h1>
            <div class="stats-grid" style="width:100%;grid-template-columns:repeat(3,1fr);margin:10px 0">
              <div class="stat-card"><span class="stat-val" style="color:var(--primary)">+${gained}</span><span class="stat-lbl">XP nhận được</span></div>
              <div class="stat-card"><span class="stat-val" style="color:var(--success-text)">${ses.quizOk}/${ses.quizTotal}</span><span class="stat-lbl">Quiz đúng</span></div>
              <div class="stat-card"><span class="stat-val">${ses.cardsDone}</span><span class="stat-lbl">Thẻ đã ôn</span></div>
            </div>
            <p class="muted">Nghỉ 5 phút uống nước, duỗi người rồi quay lại làm phiên tiếp nhé!</p>
            <div class="row">
              <button class="btn btn-cta" id="ses-again">▶ Làm phiên mới</button>
              <a class="btn" href="#/">Về Thành phố</a>
            </div>
          </div>`;
        container.querySelector("#ses-again").addEventListener("click", () => render(container, true));
        return;
      }

      const raw = ses.items[ses.idx];
      const item = hydrate(raw);
      if (!item) { ses.idx++; persist(ses); draw(); return; }

      const uniqueChs = new Set(ses.items.map(it => it.ch).filter(Boolean)).size;
      const pct = Math.round((ses.idx / total) * 100);

      container.innerHTML = `
        <div class="stack">
          <div class="card" style="padding:12px 16px">
            <div class="row-between" style="margin-bottom:8px">
              <div class="row">
                <span class="chip chip-primary">Phiên xen kẽ · ${uniqueChs} chương</span>
                <strong>${ses.idx + 1} / ${total}</strong>
              </div>
              <div class="row">
                <button class="btn btn-sm" id="ses-new" title="Tạo hàng đợi mới">Làm phiên mới</button>
                <button class="btn btn-sm" id="ses-pause">${paused ? "Tiếp tục" : "Tạm dừng"}</button>
                <a class="btn btn-ghost btn-sm" href="#/">Thoát</a>
              </div>
            </div>
            <div class="progress" style="--ch:var(--primary)"><i style="width:${pct}%"></i></div>
          </div>
          <div id="ses-stage"></div>
        </div>`;

      container.querySelector("#ses-pause").addEventListener("click", () => { paused = !paused; draw(); });
      container.querySelector("#ses-new").addEventListener("click", () => render(container, true));
      const stage = container.querySelector("#ses-stage");

      if (paused) {
        stage.innerHTML = `<div class="card empty-state">
          <h2>Đang tạm dừng</h2>
          <p class="muted">Tiến độ phiên (${ses.idx + 1}/${total}) đã lưu vào máy — tải lại trang cũng không mất.</p>
          <button class="btn btn-primary" id="ses-resume">Tiếp tục phiên học</button>
        </div>`;
        stage.querySelector("#ses-resume").addEventListener("click", () => { paused = false; draw(); });
        return;
      }

      if (item.kind === "card") {
        App.Flashcards.renderOne(stage, item.data, {
          headerMeta: `<span class="chip">Thẻ nhớ · C${item.ch}</span>`,
          onRate: () => { ses.cardsDone++; ses.idx++; persist(ses); draw(); }
        });
      } else if (item.kind === "key") {
        stage.style.setProperty("--ch", item.ch.color);
        stage.innerHTML = `
          <div class="card" style="max-width:740px;margin:0 auto;width:100%">
            <div class="row-between" style="margin-bottom:10px">
              <span class="chip chip-ch"><span class="dot"></span>C${item.ch.no} · Ý chính mới</span>
              <a class="btn btn-ghost btn-sm" href="#/ch/${item.ch.no}">Mở cả chương →</a>
            </div>
            <h2 style="margin-bottom:12px">${UI.inline(item.block.h)}</h2>
            <ul class="key-list">${item.block.items.map(x => `<li>${UI.inline(x)}</li>`).join("")}</ul>
            <div class="row" style="margin-top:16px">
              <button class="btn btn-ch" id="ses-key-ok">Tôi nhớ rồi → tiếp tục</button>
            </div>
          </div>`;
        stage.querySelector("#ses-key-ok").addEventListener("click", () => {
          const cs = App.Store.getChapterState(item.ch.no);
          if (!cs.keyRead.includes(item.keyIdx)) cs.keyRead.push(item.keyIdx);
          App.Store.addXP(6);
          ses.idx++;
          persist(ses);
          draw();
        });
      } else if (item.kind === "drill") {
        stage.innerHTML = `
          <div class="card stack" style="max-width:740px;margin:0 auto;width:100%">
            <span class="chip chip-lime">Mini-drill Tự luận · 3 phút</span>
            <h2>Viết nhanh 3 ý chính của: ${UI.esc(item.title)}</h2>
            <p class="muted">Không nhìn bài mẫu! Gõ gạch đầu dòng (hoặc viết ra giấy A4) 3 ý quan trọng nhất.</p>
            <textarea class="essay-textarea essay-textarea-sm" id="ses-drill-ta" placeholder="1. ...\n2. ...\n3. ..."></textarea>
            <div class="row">
              <button class="btn btn-primary" id="ses-drill-done">Xong → tiếp tục</button>
              <a class="btn btn-ghost btn-sm" href="#/essay/${item.id}">Mở đầy đủ bài ${item.id.toUpperCase()} →</a>
            </div>
          </div>`;
        stage.querySelector("#ses-drill-done").addEventListener("click", () => {
          App.Store.addXP(10);
          ses.idx++;
          persist(ses);
          draw();
        });
      } else if (item.kind === "quiz") {
        App.Quiz.renderQuestion(stage, item.data, {
          meta: item.fromError ? `<span class="chip chip-danger">Từ Sổ lỗi · C${item.ch}</span>` : `<span class="chip">Quiz xen kẽ · C${item.ch}</span>`,
          nextLabel: ses.idx === total - 1 ? "Kết thúc phiên →" : "Mục tiếp →",
          onDone: ok => { ses.quizTotal++; if (ok) ses.quizOk++; ses.idx++; persist(ses); draw(); }
        });
      }
    }

    draw();
  }

  App.Session = { render, buildQueue };
})(window.App);
