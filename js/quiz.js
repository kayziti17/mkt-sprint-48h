/* quiz.js — Quiz Engine: stratified mix, 12-min mock exam, safe shuffling, wrongBook re-queue */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const LETTERS = ["A", "B", "C", "D"];
  let keyHandler = null;
  let mockTimer = null;

  function clearKeys() {
    if (keyHandler) { document.removeEventListener("keydown", keyHandler); keyHandler = null; }
  }

  function clearMockTimer() {
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  }

  function prepareOptions(q) {
    const items = q.options.map((text, origIdx) => ({ text, origIdx }));
    if (items.some(it => /\b[A-D]\s*(và|&|hoặc)\s*[A-D]\b/i.test(it.text))) return items;
    const pinLast = it => /^(tất cả|cả ba|đáp án khác|chưa có đáp án)/i.test(it.text.trim());
    const pinned = items.filter(pinLast);
    if (pinned.length === 1) return UI.shuffle(items.filter(it => !pinLast(it))).concat(pinned);
    return UI.shuffle(items);
  }

  function chapterOf(no) {
    return MKT.chapters.find(c => c.no === Number(no)) || MKT.chapters[0];
  }

  function isExcludeQ(q) { return /NGOẠI TRỪ|KHÔNG thuộc/i.test(q.q); }

  /* Stratified sampling across all 10 chapters */
  function buildStratified(totalCount, prioritizeExam) {
    const perCh = Math.max(1, Math.floor(totalCount / 10));
    const chosen = [];
    const usedIds = new Set();
    const rank = q => prioritizeExam ? ({ mau: 0, kho: 1, vd: 2, de23: 3, nho: 4 }[q.lvl] ?? 5) : 0;

    for (let ch = 1; ch <= 10; ch++) {
      let pool = UI.shuffle(MKT.questions.filter(q => q.ch === ch));
      if (prioritizeExam) {
        // Mix mau/kho/vd/de23 evenly while shuffling within each tier
        const tiers = [0, 1, 2, 3, 4].map(t => pool.filter(q => rank(q) === t));
        pool = [];
        let round = 0;
        while (pool.length < perCh + 2 && tiers.some(arr => arr[round])) {
          tiers.forEach(arr => { if (arr[round]) pool.push(arr[round]); });
          round++;
        }
        pool = pool.slice(0, perCh);
      } else {
        pool = pool.slice(0, perCh);
      }
      pool.forEach(q => { usedIds.add(q.id); chosen.push(q); });
    }

    if (chosen.length < totalCount) {
      const rest = UI.shuffle(MKT.questions.filter(q => !usedIds.has(q.id)));
      rest.slice(0, totalCount - chosen.length).forEach(q => chosen.push(q));
    }
    return UI.shuffle(chosen).slice(0, totalCount);
  }

  /* Phân bố chương đúng như đề học kỳ trước */
  const BLUEPRINT = { 1: 2, 2: 2, 3: 2, 4: 2, 5: 1, 6: 4, 7: 2, 8: 3, 9: 1, 10: 1 };
  function buildBlueprint() {
    const out = [];
    Object.keys(BLUEPRINT).forEach(ch => {
      const pool = UI.shuffle(MKT.questions.filter(q => q.lvl === "sat" && q.ch === Number(ch)));
      out.push(...pool.slice(0, BLUEPRINT[ch]));
    });
    return UI.shuffle(out);
  }

  function buildPool(mode, count) {
    const all = MKT.questions.slice();
    if (mode === "sat") return buildBlueprint();
    if (mode.startsWith("de:")) {
      const set = (MKT.deThat || []).find(d => d.id === mode.slice(3));
      return set ? set.qids.map(id => all.find(q => q.id === id)) : [];
    }
    if (mode.startsWith("ch:")) return UI.shuffle(all.filter(q => q.ch === Number(mode.slice(3))));
    if (mode === "kho") return UI.shuffle(all.filter(q => q.lvl === "kho"));
    if (mode === "vd") return UI.shuffle(all.filter(q => q.lvl === "vd"));
    if (mode === "exc") return UI.shuffle(all.filter(isExcludeQ));
    if (mode === "past") return UI.shuffle(all.filter(q => q.lvl === "mau" || q.lvl === "de23"));
    if (mode === "errors") {
      const wrongIds = App.Store.getWrongIds();
      const wb = App.Store.get().quiz.wrongBook;
      return all.filter(q => wrongIds.includes(q.id))
        .sort((a, b) => ((wb[b.id] && wb[b.id].confWrongCount) || 0) - ((wb[a.id] && wb[a.id].confWrongCount) || 0));
    }
    if (mode === "mock20") return buildBlueprint();
    return buildStratified(count || 20, false);
  }

  function renderQuestion(container, q, opts = {}) {
    clearKeys();
    const ch = chapterOf(q.ch);
    const shuffled = prepareOptions(q);
    const showConf = App.Store.get().settings.showConfidence;
    let conf = showConf ? null : "mid";
    let answered = false;

    container.style.setProperty("--ch", ch.color);
    const dupSrc = (q.src === "de2023" && q.lvl === "de23") || (q.src === "mau2026" && q.lvl === "mau");

    container.innerHTML = `
      <div class="quiz-shell stack">
        <div class="row-between">
          <div class="row" style="gap:6px">
            <span class="chip chip-ch"><span class="dot"></span>Chương ${ch.no} · ${UI.esc(ch.short)}</span>
            ${UI.lvlBadge(q.lvl)}
            ${dupSrc ? "" : UI.srcBadge(q.src)}
            ${isExcludeQ(q) ? `<span class="chip chip-danger">Câu phủ định</span>` : ""}
          </div>
          ${opts.meta || `<a class="btn btn-ghost btn-sm" href="#/ch/${ch.no}">Mở bài C${ch.no}</a>`}
        </div>
        <div class="card" id="qz-card">
          <div style="font-size:clamp(1.04rem,2vw,1.22rem);font-weight:700;line-height:1.48;margin-bottom:14px">${UI.inline(q.q)}</div>
          ${showConf ? `<div class="conf-row" id="qz-conf-row" style="margin-bottom:12px">
            <span class="soft" style="font-size:0.8rem;font-weight:600">Mức tự tin (tùy chọn):</span>
            <button type="button" class="conf-btn" data-conf="high" aria-pressed="false">Chắc</button>
            <button type="button" class="conf-btn" data-conf="mid" aria-pressed="false">Phân vân</button>
            <button type="button" class="conf-btn" data-conf="low" aria-pressed="false">Đoán</button>
          </div>` : ""}
          <div class="stack" style="gap:9px" id="qz-opts">
            ${shuffled.map((it, i) => `<button type="button" class="quiz-opt" data-idx="${i}">
              <span class="opt-letter">${LETTERS[i]}</span>
              <span style="flex:1;padding-top:3px">${UI.inline(it.text)}</span>
            </button>`).join("")}
          </div>
          <div id="qz-explain" style="margin-top:14px"></div>
        </div>
        <div class="row-between">
          <span class="soft" style="font-size:0.78rem">Phím <code class="mk-code">1–4</code> chọn · <code class="mk-code">Enter</code> câu tiếp</span>
          <button type="button" class="btn btn-primary" id="qz-next" style="display:none">${opts.nextLabel || "Câu tiếp →"}</button>
        </div>
      </div>`;

    container.querySelectorAll(".conf-btn").forEach(b => {
      b.addEventListener("click", () => {
        conf = b.dataset.conf;
        container.querySelectorAll(".conf-btn").forEach(x => x.setAttribute("aria-pressed", x.dataset.conf === conf ? "true" : "false"));
      });
    });

    function choose(displayIdx) {
      if (answered) return;
      answered = true;
      const ok = shuffled[displayIdx].origIdx === q.answer;
      const usedConf = conf || "mid";
      App.Store.recordQuizAttempt(q, ok, usedConf);

      container.querySelectorAll(".quiz-opt").forEach((btn, i) => {
        btn.disabled = true;
        if (shuffled[i].origIdx === q.answer) btn.classList.add("is-correct", "anim-pop");
        else if (i === displayIdx && !ok) btn.classList.add("is-wrong", "anim-shake");
        else btn.classList.add("is-dim");
      });

      const confWarn = (!ok && usedConf === "high") ? `<div class="chip chip-danger" style="margin-bottom:8px">⚠ Tự tin mà sai — ưu tiên số 1 trong Sổ lỗi!</div>` : "";
      const exp = container.querySelector("#qz-explain");
      exp.innerHTML = `<div class="explain-box ${ok ? "is-ok anim-pop" : "is-bad"}">
        ${confWarn}
        <div style="font-weight:800;margin-bottom:6px">${ok ? "✔ Chính xác!" : "✘ Chưa đúng — đã đưa vào Sổ lỗi để hỏi lại"}</div>
        <div>${UI.inline(q.why)}</div>
        ${q.trap ? `<div style="margin-top:8px;font-size:0.9rem"><strong>Bẫy cần nhớ:</strong> ${UI.inline(q.trap)}</div>` : ""}
        <div class="row" style="margin-top:10px">
          ${dupSrc ? "" : UI.srcBadge(q.src)}
          <button type="button" class="btn btn-sm" id="qz-add-card">+ Thêm thẻ này vào ôn</button>
          <a class="btn btn-ghost btn-sm" href="#/ch/${ch.no}">Xem lại Chương ${ch.no}</a>
        </div>
      </div>`;

      exp.querySelector("#qz-add-card").addEventListener("click", e => {
        App.Store.addCustomCard({ ch: q.ch, f: q.q, b: `**${q.options[q.answer]}** — ${q.why}` });
        e.currentTarget.disabled = true;
        e.currentTarget.textContent = "✔ Đã thêm vào thẻ nhớ";
        UI.toast("Đã thêm câu này thành thẻ nhớ mới!");
      });

      UI.announce(ok ? "Chính xác!" : "Chưa đúng. Đáp án đúng là " + q.options[q.answer]);
      const nxt = container.querySelector("#qz-next");
      nxt.style.display = "inline-flex";
      nxt.onclick = () => opts.onDone && opts.onDone(ok, usedConf);
    }

    container.querySelectorAll(".quiz-opt").forEach(btn => btn.addEventListener("click", () => choose(Number(btn.dataset.idx))));
    keyHandler = e => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (!answered && ["1", "2", "3", "4"].includes(e.key)) choose(Number(e.key) - 1);
      else if (answered && e.key === "Enter") { e.preventDefault(); const n = container.querySelector("#qz-next"); if (n) n.click(); }
    };
    document.addEventListener("keydown", keyHandler);
  }

  /* Timed 20-question stratified mock exam (answers revealed ONLY after submit) */
  function renderMock20(stage, minutes = 12) {
    clearKeys(); clearMockTimer();
    const questions = buildPool("mock20", 20).map(q => ({ q, opts: prepareOptions(q), picked: null }));
    let secLeft = Math.max(1, minutes) * 60;
    let submitted = false;

    function fmt(sec) {
      return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
    }

    function submit() {
      if (submitted) return;
      submitted = true; clearMockTimer();
      let okTotal = 0;
      const byCh = {};
      questions.forEach(item => {
        const right = item.picked !== null && item.opts[item.picked].origIdx === item.q.answer;
        if (right) okTotal++;
        if (!byCh[item.q.ch]) byCh[item.q.ch] = { ok: 0, total: 0 };
        byCh[item.q.ch].total++;
        if (right) byCh[item.q.ch].ok++;
        App.Store.recordQuizAttempt(item.q, right, "mid");
      });
      const mcqScore = (okTotal * 0.2).toFixed(1);
      const est10 = (okTotal * 0.2 + 6 * 0.9).toFixed(1);
      if (okTotal >= 18) UI.confetti();

      const chRows = Object.keys(byCh).sort((a, b) => Number(a) - Number(b)).map(ch =>
        `<tr><td>Chương ${ch} · ${UI.esc(chapterOf(ch).short)}</td><td><strong>${byCh[ch].ok}/${byCh[ch].total}</strong></td></tr>`
      ).join("");
      const wrongs = questions.filter(it => !(it.picked !== null && it.opts[it.picked].origIdx === it.q.answer));

      stage.innerHTML = `<div class="stack anim-pop">
        <div class="card" style="text-align:center">
          <span class="chip chip-lime">Kết quả Đề giả lập 20 câu</span>
          <h2 style="font-size:2rem;margin:8px 0">${okTotal}/20 câu · ${mcqScore}/4,0đ</h2>
          <p class="muted">Nếu tự luận đạt 90% (5,4/6đ) → tổng dự kiến <strong>≈ ${est10}/10</strong></p>
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn btn-primary" id="mk-retry">Làm đề mới</button>
            <a class="btn" href="#/errors">Mở Sổ lỗi</a>
          </div>
        </div>
        <div class="card">
          <h3 style="margin-bottom:8px">Phân bố đúng/sai theo 10 chương</h3>
          <div class="mk-table-wrap"><table class="mk-table"><thead><tr><th>Chương</th><th>Kết quả</th></tr></thead><tbody>${chRows}</tbody></table></div>
        </div>
        ${wrongs.length ? `<div class="card stack"><h3>Câu sai cần xem lại (${wrongs.length})</h3>
          ${wrongs.map(w => `<div style="padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--bg)">
            <div class="row" style="margin-bottom:4px"><span class="chip">C${w.q.ch}</span>${UI.srcBadge(w.q.src)}</div>
            <div style="font-weight:700">${UI.inline(w.q.q)}</div>
            <div class="soft" style="font-size:0.9rem;margin-top:4px"><strong>Đáp án đúng:</strong> ${UI.inline(w.q.options[w.q.answer])}</div>
            <div style="font-size:0.88rem;margin-top:4px">${UI.inline(w.q.why)}</div>
          </div>`).join("")}
        </div>` : ""}
      </div>`;
      stage.querySelector("#mk-retry").addEventListener("click", () => renderMock20(stage, minutes));
    }

    function draw() {
      const answeredCount = questions.filter(x => x.picked !== null).length;
      stage.innerHTML = `<div class="stack">
        <div class="card row-between" style="position:sticky;top:72px;z-index:20;padding:12px 16px">
          <div class="row">
            <span class="chip chip-primary">Đề giả lập · theo đề kỳ trước</span>
            <strong>${answeredCount}/20 đã chọn</strong>
          </div>
          <div class="row">
            <label class="row soft" style="font-size:0.8rem">Phút:<input type="number" id="mk-mins" min="3" max="45" value="${minutes}" style="width:54px;padding:4px;border:1px solid var(--border);border-radius:8px;background:var(--bg)"/></label>
            <span class="chip chip-warn mono" id="mk-clock">⏱ ${fmt(secLeft)}</span>
            <button class="btn btn-primary btn-sm" id="mk-submit">Nộp bài</button>
          </div>
        </div>
        ${questions.map((it, qi) => `<div class="card stack" style="gap:8px;--ch:${chapterOf(it.q.ch).color}">
          <div class="row-between">
            <span class="chip chip-ch"><span class="dot"></span>Câu ${qi + 1} · C${it.q.ch}</span>
            ${UI.lvlBadge(it.q.lvl)}
          </div>
          <div style="font-weight:700">${UI.inline(it.q.q)}</div>
          <div class="stack" style="gap:6px">
            ${it.opts.map((o, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}"
              style="${it.picked === oi ? "border-color:var(--primary);background:var(--primary-soft)" : ""}">
              <span class="opt-letter">${LETTERS[oi]}</span><span style="flex:1;padding-top:3px">${UI.inline(o.text)}</span>
            </button>`).join("")}
          </div>
        </div>`).join("")}
        <button class="btn btn-cta" id="mk-submit-bottom" style="align-self:center">Nộp bài &amp; xem đáp án</button>
      </div>`;

      stage.querySelectorAll("[data-qi]").forEach(b => b.addEventListener("click", () => {
        questions[Number(b.dataset.qi)].picked = Number(b.dataset.oi);
        draw();
      }));
      stage.querySelector("#mk-mins").addEventListener("change", e => {
        minutes = Math.max(3, Math.min(45, Number(e.target.value) || 12));
        secLeft = minutes * 60;
        const c = stage.querySelector("#mk-clock"); if (c) c.textContent = "⏱ " + fmt(secLeft);
      });
      stage.querySelector("#mk-submit").addEventListener("click", submit);
      stage.querySelector("#mk-submit-bottom").addEventListener("click", submit);
    }

    draw();
    mockTimer = setInterval(() => {
      secLeft--;
      const c = stage.querySelector("#mk-clock");
      if (c) c.textContent = "⏱ " + fmt(Math.max(0, secLeft));
      if (secLeft <= 0) submit();
    }, 1000);
  }

  /* Bộ lọc chọn nhiều: giữ nguyên khi chuyển câu */
  const KINDS = [
    { id: "kho", lbl: "🔥 Câu khó", test: q => q.lvl === "kho" },
    { id: "vd", lbl: "Vận dụng", test: q => q.lvl === "vd" },
    { id: "exc", lbl: "NGOẠI TRỪ", test: q => isExcludeQ(q) },
    { id: "past", lbl: "Đề 23 & Mẫu", test: q => q.lvl === "mau" || q.lvl === "de23" },
    { id: "errors", lbl: "Sổ lỗi", test: q => App.Store.getWrongIds().includes(q.id) }
  ];
  let panelOpen = null;

  function buildCustom(f) {
    const groups = [
      [...f.set].map(id => { const d = (MKT.deThat || []).find(x => x.id === id); return q => !!d && d.qids.includes(q.id); }),
      [...f.ch].map(no => q => q.ch === no),
      [...f.kind].map(id => KINDS.find(k => k.id === id).test)
    ].filter(g => g.length);
    if (!groups.length) return [];
    const hit = q => f.combine === "and"
      ? groups.every(g => g.some(t => t(q)))
      : groups.some(g => g.some(t => t(q)));
    let list = MKT.questions.filter(hit);
    /* chỉ chọn đúng một đề thì giữ thứ tự câu của đề */
    const oneExam = f.set.size === 1 && !f.ch.size && !f.kind.size;
    if (!oneExam) list = UI.shuffle(list);
    return list;
  }

  function renderView(container, initialMode) {
    clearKeys(); clearMockTimer();
    const f = { set: new Set(), ch: new Set(), kind: new Set(), combine: "union", count: 0 };
    let mode = !initialMode || initialMode === "mix" ? "sat" : initialMode;
    /* đường dẫn cũ (#/quiz/ch:6, de:hk, kho...) trở thành ô đã chọn sẵn */
    if (mode.startsWith("ch:")) { f.ch.add(Number(mode.slice(3))); mode = "custom"; }
    else if (mode.startsWith("de:")) { f.set.add(mode.slice(3)); mode = "custom"; }
    else if (KINDS.some(k => k.id === mode)) { f.kind.add(mode); mode = "custom"; }
    if (panelOpen === null) panelOpen = window.matchMedia("(min-width: 760px)").matches;
    /* trong tab Quiz của một chương thì thu gọn bộ lọc cho đỡ chiếm chỗ */
    let showPanel = String(initialMode).startsWith("ch:") ? false : panelOpen;
    let queue = [], reQueued = new Set(), idx = 0, correct = 0, totalFirst = 0, matched = 0;

    function start(m) {
      clearKeys(); clearMockTimer();
      mode = m;
      if (mode === "mock20") { drawHeader(); renderMock20(container.querySelector("#qz-stage"), 12); return; }
      if (mode === "custom") {
        const all = buildCustom(f);
        matched = all.length;
        queue = f.count ? all.slice(0, f.count) : all;
      } else queue = buildPool("sat");
      reQueued = new Set(); idx = 0; correct = 0; totalFirst = queue.length;
      draw();
    }

    function chip(group, id, label) {
      const on = f[group].has(id);
      return `<button type="button" class="qf-chip" data-g="${group}" data-v="${id}" aria-pressed="${on}">${on ? "✓ " : ""}${label}</button>`;
    }

    function summary() {
      if (mode === "sat") return "20 câu ngẫu nhiên, phân bố chương như đề kỳ trước";
      if (mode === "mock20") return "Đề giả lập có giờ";
      const groups = [
        [...f.set].map(id => ((MKT.deThat || []).find(x => x.id === id) || {}).name),
        [...f.ch].sort((a, b) => a - b).map(n => "C" + n),
        [...f.kind].map(id => KINDS.find(k => k.id === id).lbl)
      ].filter(g => g.length);
      if (!groups.length) return "Chưa chọn ô nào";
      const text = f.combine === "and" && groups.length > 1
        ? groups.map(g => g.length > 1 ? "(" + g.join(" + ") + ")" : g[0]).join(" ∩ ")
        : groups.flat().join(" + ");
      return `${text} · ${queue.length && f.count ? Math.min(f.count, matched) + "/" : ""}${matched} câu`;
    }

    function drawHeader() {
      const errCount = App.Store.getWrongIds().length;
      container.innerHTML = `<div class="stack">
        <div class="row-between">
          <div>
            <h2>Trắc nghiệm &amp; Phản xạ tình huống</h2>
            <p class="soft" style="font-size:0.84rem;margin:2px 0 0">Câu sai quay lại sau ~3 câu.</p>
          </div>
          <div class="row">
            <button class="btn btn-sm ${mode === "sat" ? "btn-primary" : ""}" data-qm="sat">🎯 Sát đề thật (20)</button>
            <button class="btn btn-sm ${mode === "mock20" ? "btn-primary" : ""}" data-qm="mock20">⏱ Đề giả lập có giờ</button>
            <a class="btn btn-sm" href="#/phan-tich">📘 Phân tích đề</a>
          </div>
        </div>
        <details class="card qf" id="qf" ${showPanel ? "open" : ""}>
          <summary><strong>Tự chọn bộ câu</strong> <span class="soft">(bấm được nhiều ô)</span><span class="qf-sum">${UI.esc(summary())}</span></summary>
          <div class="qf-row"><span>Đề</span><div>${(MKT.deThat || []).map(d => chip("set", d.id, UI.esc(d.name))).join("")}</div></div>
          <div class="qf-row"><span>Chương</span><div>${MKT.chapters.map(c => chip("ch", c.no, `C${c.no} · ${UI.esc(c.short)}`)).join("")}</div></div>
          <div class="qf-row"><span>Loại</span><div>${KINDS.map(k => chip("kind", k.id, UI.esc(k.lbl) + (k.id === "errors" ? ` (${errCount})` : ""))).join("")}</div></div>
          <div class="qf-row"><span>Cách ghép</span><div>
            <button type="button" class="qf-chip" data-comb="union" aria-pressed="${f.combine === "union"}">Gộp tất cả ô đã chọn</button>
            <button type="button" class="qf-chip" data-comb="and" aria-pressed="${f.combine === "and"}">Chỉ lấy phần giao</button>
            <small class="soft">Ví dụ Đề kỳ trước + C6: <b>gộp</b> = cả đề và mọi câu C6 · <b>giao</b> = chỉ câu C6 nằm trong đề.</small></div></div>
          <div class="qf-row"><span>Số câu</span><div>
            ${[0, 10, 20, 40].map(n => `<button type="button" class="qf-chip" data-cnt="${n}" aria-pressed="${f.count === n}">${n || "Tất cả"}</button>`).join("")}
            <button type="button" class="btn btn-ghost btn-sm" id="qf-clear">Bỏ chọn hết</button></div></div>
        </details>
        <div id="qz-stage"></div>
      </div>`;
      container.querySelector("#qf").addEventListener("toggle", e => { showPanel = e.target.open; if (!String(initialMode).startsWith("ch:")) panelOpen = showPanel; });
      container.querySelectorAll("[data-qm]").forEach(b => b.addEventListener("click", () => {
        f.set.clear(); f.ch.clear(); f.kind.clear(); start(b.dataset.qm);
      }));
      container.querySelectorAll("[data-g]").forEach(b => b.addEventListener("click", () => {
        const g = b.dataset.g, v = g === "ch" ? Number(b.dataset.v) : b.dataset.v;
        if (f[g].has(v)) f[g].delete(v); else f[g].add(v);
        start(f.set.size || f.ch.size || f.kind.size ? "custom" : "sat");
      }));
      container.querySelectorAll("[data-comb]").forEach(b => b.addEventListener("click", () => {
        f.combine = b.dataset.comb; start(mode === "custom" ? "custom" : mode);
      }));
      container.querySelectorAll("[data-cnt]").forEach(b => b.addEventListener("click", () => {
        f.count = Number(b.dataset.cnt); start(mode === "mock20" ? "sat" : mode);
      }));
      container.querySelector("#qf-clear").addEventListener("click", () => {
        f.set.clear(); f.ch.clear(); f.kind.clear(); start("sat");
      });
    }

    function draw() {
      drawHeader();
      const stage = container.querySelector("#qz-stage");
      if (!queue.length) {
        stage.innerHTML = `<div class="card empty-state"><h3>Không có câu nào khớp</h3><p class="muted">Đổi "Cách ghép" sang Gộp, hoặc bỏ bớt ô.</p>
          <button class="btn btn-primary" id="qz-fb">Làm 20 câu sát đề</button></div>`;
        stage.querySelector("#qz-fb").addEventListener("click", () => { f.set.clear(); f.ch.clear(); f.kind.clear(); start("sat"); });
        return;
      }
      if (idx >= queue.length) {
        const pct = totalFirst ? Math.round((correct / totalFirst) * 100) : 0;
        if (pct >= 80) UI.confetti();
        stage.innerHTML = `<div class="card empty-state anim-pop">
          <h2>Hoàn thành lượt Quiz!</h2>
          <div class="stat-val" style="color:var(--primary);font-size:2.4rem">${correct}/${queue.length} (${pct}%)</div>
          <div class="row"><button class="btn btn-primary" id="qz-again">Làm lượt mới</button><a class="btn" href="#/errors">Mở Sổ lỗi</a></div>
        </div>`;
        stage.querySelector("#qz-again").addEventListener("click", () => start(mode));
        return;
      }
      const q = queue[idx];
      const pct = Math.round(((idx + 1) / queue.length) * 100);
      stage.innerHTML = `<div class="progress" style="max-width:760px;margin:0 auto 12px;--ch:${chapterOf(q.ch).color}"><i style="width:${pct}%"></i></div><div id="qz-inner"></div>`;
      renderQuestion(stage.querySelector("#qz-inner"), q, {
        meta: `<span class="chip">${idx + 1} / ${queue.length}</span>`,
        nextLabel: idx === queue.length - 1 ? "Xem kết quả →" : "Câu tiếp →",
        onDone: ok => {
          if (ok) correct++;
          else if (!reQueued.has(q.id)) { reQueued.add(q.id); queue.splice(Math.min(queue.length, idx + 4), 0, q); }
          idx++; draw();
        }
      });
    }

    start(mode);
  }

  App.Quiz = { renderQuestion, renderView, prepareOptions, isExcludeQ, buildPool, clearKeys, clearMockTimer };
})(window.App);
