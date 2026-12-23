/* flashcards.js — Flashcard engine: qa (3D tilt+flip), order (drag/tap), cloze ({{blank}}) + SRS */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let keyHandler = null;

  function clearKeys() {
    if (keyHandler) {
      document.removeEventListener("keydown", keyHandler);
      keyHandler = null;
    }
  }

  function chapterOf(chNo) {
    return MKT.chapters.find(c => c.no === Number(chNo)) || MKT.chapters[0];
  }

  function normText(s) {
    return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function renderOne(container, card, opts = {}) {
    clearKeys();
    const ch = chapterOf(card.ch);
    const s = App.SRS.getCardState(card.id);
    const onDone = opts.onRate || (() => {});
    const onPrev = opts.onPrev || null;
    const onNext = opts.onNext || null;
    const headerMeta = opts.headerMeta || "";

    container.style.setProperty("--ch", ch.color);

    const badges = `
      <div class="row" style="gap:6px">
        <span class="chip chip-ch"><span class="dot"></span>C${ch.no} · ${UI.esc(ch.short)}</span>
        <span class="chip">Hộp ${s.box}/5</span>
        ${s.red ? `<span class="chip chip-danger">Thẻ đỏ (${s.lapses} lần sai)</span>` : ""}
        ${UI.srcBadge(card.src)}
        ${card.t === "order" ? `<span class="chip chip-primary">Sắp xếp</span>` : ""}
        ${card.t === "cloze" ? `<span class="chip chip-primary">Điền khuyết</span>` : ""}
      </div>`;

    const rateRow = () => `
      <div class="fc-rate-row" role="group" aria-label="Đánh giá mức nhớ">
        <button class="rate-btn rate-again" data-grade="again">1 · Lại<span>${App.SRS.intervalLabel(s.box, "again")}</span></button>
        <button class="rate-btn rate-hard" data-grade="hard">2 · Khó<span>${App.SRS.intervalLabel(s.box, "hard")}</span></button>
        <button class="rate-btn rate-good" data-grade="good">3 · Tốt<span>${App.SRS.intervalLabel(s.box, "good")}</span></button>
        <button class="rate-btn rate-easy" data-grade="easy">4 · Dễ<span>${App.SRS.intervalLabel(s.box, "easy")}</span></button>
      </div>`;

    function submitGrade(grade) {
      const updated = App.SRS.review(card.id, grade);
      const label = { again: "Hẹn ôn lại sớm", hard: "Đã giữ hộp & rút hạn", good: "Lên hộp " + updated.box, easy: "Nhảy lên hộp " + updated.box }[grade];
      UI.announce(label);
      onDone(grade, updated);
    }

    if (card.t === "order") {
      renderOrder(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext);
      return;
    }
    if (card.t === "cloze") {
      renderCloze(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext);
      return;
    }
    renderQA(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext);
  }

  function renderQA(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext) {
    let flipped = false;
    container.innerHTML = `
      <div class="stack">
        <div class="row-between">${badges}${headerMeta}</div>
        <div class="fc-stage">
          <div class="fc-card" id="fc-3d" tabindex="0" role="button" aria-label="Bấm hoặc nhấn Space để lật thẻ">
            <div class="fc-face fc-front">
              <div class="soft" style="font-size:0.78rem;font-weight:700;letter-spacing:0.04em;text-transform:uppercase">Mặt trước · tự nhớ lại trước khi lật</div>
              <div class="fc-prompt">${UI.inline(card.f)}</div>
              <div class="soft" style="font-size:0.82rem;text-align:center">Bấm hoặc nhấn <code class="mk-code">Space</code> để xem đáp án</div>
            </div>
            <div class="fc-face fc-back">
              <div class="soft" style="font-size:0.78rem;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--ch)">Đáp án</div>
              <div class="fc-answer">${UI.inline(card.b)}</div>
              <div class="soft" style="font-size:0.8rem;text-align:center">Chọn mức độ nhớ bên dưới (phím <code class="mk-code">1–4</code>)</div>
            </div>
          </div>
        </div>
        <div id="fc-actions" style="display:none">${rateRow()}</div>
        <div id="fc-flip-hint" style="text-align:center">
          <button class="btn btn-primary" id="fc-flip-btn">Lật thẻ (Space)</button>
        </div>
        ${(onPrev || onNext) ? `<div class="row-between" style="max-width:680px;margin:4px auto 0;width:100%">
          <button class="btn btn-ghost btn-sm" id="fc-prev" ${!onPrev ? "disabled" : ""}>← Thẻ trước</button>
          <button class="btn btn-ghost btn-sm" id="fc-next" ${!onNext ? "disabled" : ""}>Bỏ qua →</button>
        </div>` : ""}
      </div>`;

    const el = container.querySelector("#fc-3d");
    const acts = container.querySelector("#fc-actions");
    const hint = container.querySelector("#fc-flip-hint");

    function flip() {
      flipped = !flipped;
      el.classList.toggle("is-flipped", flipped);
      el.style.transform = flipped ? "rotateY(180deg)" : "";
      if (flipped) { acts.style.display = "block"; hint.style.display = "none"; }
    }

    el.addEventListener("click", flip);
    container.querySelector("#fc-flip-btn").addEventListener("click", flip);

    // Subtle 3D tilt on pointer (#4)
    el.addEventListener("pointermove", e => {
      if (UI.isReducedMotion() || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const ry = (flipped ? 180 : 0) + px * 11;
      const rx = -py * 9;
      el.style.transition = "transform 90ms ease-out";
      el.style.transform = `rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "";
      el.style.transform = flipped ? "rotateY(180deg)" : "";
    });

    container.querySelectorAll("[data-grade]").forEach(btn => {
      btn.addEventListener("click", () => submitGrade(btn.dataset.grade));
    });
    if (onPrev && container.querySelector("#fc-prev")) container.querySelector("#fc-prev").addEventListener("click", onPrev);
    if (onNext && container.querySelector("#fc-next")) container.querySelector("#fc-next").addEventListener("click", onNext);

    keyHandler = e => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") { e.preventDefault(); flip(); }
      else if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
        submitGrade(["again", "hard", "good", "easy"][Number(e.key) - 1]);
      } else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.addEventListener("keydown", keyHandler);
  }

  function renderOrder(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext) {
    let items = UI.shuffle(card.items.map((txt, idx) => ({ txt, idx })));
    // Guarantee not already solved if length >= 3
    if (items.length >= 3 && items.every((x, i) => x.idx === i)) {
      const t = items[0]; items[0] = items[1]; items[1] = t;
    }
    let selected = null;
    let checked = false;
    let dragIdx = null;

    function draw() {
      const rows = items.map((it, i) => {
        const cls = checked ? (it.idx === i ? "is-correct" : "is-wrong") : (selected === i ? "is-selected" : "");
        return `<div class="order-item ${cls}" draggable="true" data-i="${i}" tabindex="0">
          <span class="order-num">${i + 1}</span>
          <span style="flex:1">${UI.inline(it.txt)}</span>
          ${checked ? `<span aria-hidden="true">${it.idx === i ? "✔" : "✘"}</span>` :
            `<div class="order-controls">
              <button type="button" class="btn btn-ghost btn-sm" data-move="${i}:-1" aria-label="Đưa lên" ${i === 0 ? "disabled" : ""}>↑</button>
              <button type="button" class="btn btn-ghost btn-sm" data-move="${i}:1" aria-label="Đưa xuống" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
            </div>`}
        </div>`;
      }).join("");

      const allRight = checked && items.every((x, i) => x.idx === i);
      container.innerHTML = `
        <div class="stack" style="max-width:680px;margin:0 auto;width:100%">
          <div class="row-between">${badges}${headerMeta}</div>
          <div class="card">
            <h3 style="margin-bottom:6px">${UI.inline(card.f)}</h3>
            <p class="soft" style="font-size:0.84rem;margin-bottom:12px">Kéo-thả hoặc bấm chọn 2 mục để hoán đổi thứ tự (dùng ↑/↓ trên điện thoại).</p>
            <div class="order-list" id="ord-list">${rows}</div>
            <div class="row" style="margin-top:14px">
              ${!checked
                ? `<button class="btn btn-primary" id="ord-check">Kiểm tra thứ tự</button>`
                : `<span class="chip ${allRight ? "chip-success" : "chip-danger"}">${allRight ? "Chính xác toàn bộ!" : "Có ô sai — xem đáp án đúng bên dưới"}</span>
                   <button class="btn btn-sm" id="ord-retry">Xếp lại</button>`}
            </div>
            ${checked && !allRight ? `<div class="explain-box" style="margin-top:12px">
              <strong>Thứ tự đúng:</strong>
              <ol style="margin:6px 0 0;padding-left:20px">${card.items.map(t => `<li>${UI.inline(t)}</li>`).join("")}</ol>
            </div>` : ""}
          </div>
          ${checked ? rateRow() : ""}
          ${(onPrev || onNext) ? `<div class="row-between">
            <button class="btn btn-ghost btn-sm" id="fc-prev" ${!onPrev ? "disabled" : ""}>← Trước</button>
            <button class="btn btn-ghost btn-sm" id="fc-next" ${!onNext ? "disabled" : ""}>Bỏ qua →</button>
          </div>` : ""}
        </div>`;

      container.querySelectorAll(".order-item").forEach(row => {
        const i = Number(row.dataset.i);
        row.addEventListener("dragstart", () => { dragIdx = i; });
        row.addEventListener("dragover", e => e.preventDefault());
        row.addEventListener("drop", () => {
          if (dragIdx === null || dragIdx === i || checked) return;
          const moved = items.splice(dragIdx, 1)[0];
          items.splice(i, 0, moved);
          dragIdx = null;
          draw();
        });
        row.addEventListener("click", e => {
          if (checked || e.target.closest("[data-move]")) return;
          if (selected === null) selected = i;
          else if (selected === i) selected = null;
          else {
            const tmp = items[selected]; items[selected] = items[i]; items[i] = tmp;
            selected = null;
          }
          draw();
        });
      });

      container.querySelectorAll("[data-move]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          const [i, delta] = btn.dataset.move.split(":").map(Number);
          const j = i + delta;
          if (j < 0 || j >= items.length) return;
          const tmp = items[i]; items[i] = items[j]; items[j] = tmp;
          draw();
        });
      });

      const chk = container.querySelector("#ord-check");
      if (chk) chk.addEventListener("click", () => {
        checked = true;
        const ok = items.every((x, i) => x.idx === i);
        UI.announce(ok ? "Đúng thứ tự!" : "Chưa đúng hoàn toàn, xem lại thứ tự.");
        draw();
      });
      const retry = container.querySelector("#ord-retry");
      if (retry) retry.addEventListener("click", () => { checked = false; selected = null; items = UI.shuffle(items); draw(); });

      container.querySelectorAll("[data-grade]").forEach(btn => {
        btn.addEventListener("click", () => submitGrade(btn.dataset.grade));
      });
      if (onPrev && container.querySelector("#fc-prev")) container.querySelector("#fc-prev").addEventListener("click", onPrev);
      if (onNext && container.querySelector("#fc-next")) container.querySelector("#fc-next").addEventListener("click", onNext);
    }

    draw();
  }

  function renderCloze(container, card, badges, headerMeta, rateRow, submitGrade, onPrev, onNext) {
    const answers = [];
    const safeHtml = UI.esc(card.f).replace(/\{\{([^}]+)\}\}/g, (_, ans) => {
      const idx = answers.push(ans.trim()) - 1;
      return `<input type="text" class="cloze-input" data-ci="${idx}" placeholder="..." autocomplete="off" aria-label="Ô trống ${idx + 1}"/>`;
    });
    let checked = false;

    container.innerHTML = `
      <div class="stack" style="max-width:680px;margin:0 auto;width:100%">
        <div class="row-between">${badges}${headerMeta}</div>
        <div class="card">
          <div class="soft" style="font-size:0.8rem;font-weight:700;margin-bottom:8px">Điền từ còn thiếu vào chỗ trống</div>
          <div style="font-size:1.12rem;line-height:2.1">${safeHtml}</div>
          <div class="row" style="margin-top:14px">
            <button class="btn btn-primary" id="clz-check">Kiểm tra</button>
            <button class="btn btn-ghost btn-sm" id="clz-hint">Gợi ý từ (xáo trộn)</button>
          </div>
          <div id="clz-hints" class="row" style="margin-top:10px;display:none"></div>
          <div id="clz-fb" style="margin-top:12px"></div>
        </div>
        <div id="clz-rate" style="display:none">${rateRow()}</div>
        ${(onPrev || onNext) ? `<div class="row-between">
          <button class="btn btn-ghost btn-sm" id="fc-prev" ${!onPrev ? "disabled" : ""}>← Trước</button>
          <button class="btn btn-ghost btn-sm" id="fc-next" ${!onNext ? "disabled" : ""}>Bỏ qua →</button>
        </div>` : ""}
      </div>`;

    container.querySelector("#clz-hint").addEventListener("click", () => {
      const h = container.querySelector("#clz-hints");
      h.style.display = "flex";
      h.innerHTML = UI.shuffle(answers).map(a => `<button type="button" class="chip chip-primary" data-fill="${UI.esc(a)}">${UI.esc(a)}</button>`).join("");
      h.querySelectorAll("[data-fill]").forEach(btn => {
        btn.addEventListener("click", () => {
          const empty = Array.from(container.querySelectorAll(".cloze-input")).find(inp => !inp.value.trim());
          if (empty) { empty.value = btn.dataset.fill; empty.focus(); }
        });
      });
    });

    container.querySelector("#clz-check").addEventListener("click", e => {
      if (checked) return;
      checked = true;
      e.currentTarget.disabled = true;
      e.currentTarget.textContent = "✔ Đã kiểm tra";
      let okCount = 0;
      container.querySelectorAll(".cloze-input").forEach(inp => {
        const idx = Number(inp.dataset.ci);
        const good = normText(inp.value) === normText(answers[idx]);
        if (good) okCount++;
        inp.classList.add(good ? "is-correct" : "is-wrong");
        inp.readOnly = true;
      });
      const fb = container.querySelector("#clz-fb");
      const all = okCount === answers.length;
      fb.innerHTML = `<div class="explain-box ${all ? "is-ok" : "is-bad"}">
        <strong>${okCount}/${answers.length} ô đúng.</strong> ${!all ? `Đáp án: ${answers.map(a => `<code class="mk-code">${UI.esc(a)}</code>`).join(" · ")}` : "Xuất sắc!"}
      </div>`;
      container.querySelector("#clz-rate").style.display = "block";
      UI.announce(`Đúng ${okCount} trên ${answers.length} ô`);
    });

    container.querySelectorAll("[data-grade]").forEach(btn => btn.addEventListener("click", () => submitGrade(btn.dataset.grade)));
    if (onPrev && container.querySelector("#fc-prev")) container.querySelector("#fc-prev").addEventListener("click", onPrev);
    if (onNext && container.querySelector("#fc-next")) container.querySelector("#fc-next").addEventListener("click", onNext);
  }

  function renderDeck(container, mode) {
    clearKeys();
    const all = App.Store.getAllCards();
    let activeMode = mode || "due";
    let pool = [];
    let idx = 0;

    function buildPool(m) {
      activeMode = m;
      idx = 0;
      if (m === "due") {
        const due = App.SRS.getDueCards();
        pool = due.length ? due : App.SRS.getNewCards(20);
      } else if (m === "red") {
        pool = App.SRS.getRedCards();
      } else if (m.startsWith("ch:")) {
        const no = Number(m.slice(3));
        pool = all.filter(c => c.ch === no);
      } else {
        pool = all.slice();
      }
      draw();
    }

    function draw() {
      const dueCount = App.SRS.getDueCount();
      const redCount = App.SRS.getRedCards().length;
      const chOpts = MKT.chapters.map(c => `<option value="ch:${c.no}" ${activeMode === "ch:" + c.no ? "selected" : ""}>C${c.no} · ${UI.esc(c.short)}</option>`).join("");

      const toolbar = `
        <div class="row-between reveal is-in" style="margin-bottom:14px">
          <div>
            <h2>Thẻ nhớ &amp; SRS Leitner nén</h2>
            <p class="soft" style="font-size:0.84rem;margin:2px 0 0">Phím tắt: <code class="mk-code">Space</code> lật · <code class="mk-code">1–4</code> chấm · <code class="mk-code">← →</code> chuyển thẻ</p>
          </div>
          <div class="row">
            <button class="btn btn-sm ${activeMode === "due" ? "btn-primary" : ""}" data-m="due">Đến hạn (${dueCount})</button>
            <button class="btn btn-sm ${activeMode === "red" ? "btn-primary" : ""}" data-m="red">Thẻ đỏ (${redCount})</button>
            <button class="btn btn-sm ${activeMode === "all" ? "btn-primary" : ""}" data-m="all">Tất cả (${all.length})</button>
            <select class="btn btn-sm" id="fc-ch-sel" aria-label="Chọn chương">
              <option value="" disabled ${!activeMode.startsWith("ch:") ? "selected" : ""}>Theo chương...</option>
              ${chOpts}
            </select>
          </div>
        </div>
        <div id="fc-body"></div>`;
      container.innerHTML = toolbar;

      container.querySelectorAll("[data-m]").forEach(b => b.addEventListener("click", () => buildPool(b.dataset.m)));
      container.querySelector("#fc-ch-sel").addEventListener("change", e => buildPool(e.target.value));

      const body = container.querySelector("#fc-body");
      if (!pool.length) {
        body.innerHTML = `<div class="card empty-state">
          <h3>${activeMode === "red" ? "Chưa có thẻ đỏ nào 🎉" : "Bạn đã ôn hết thẻ trong nhóm này!"}</h3>
          <p class="muted">Tiếp tục với các thẻ mới hoặc làm trắc nghiệm để củng cố.</p>
          <div class="row">
            <button class="btn btn-primary" id="fc-go-all">Học tất cả thẻ</button>
            <a class="btn" href="#/quiz/mix">Làm Quiz xen kẽ</a>
          </div>
        </div>`;
        const go = body.querySelector("#fc-go-all");
        if (go) go.addEventListener("click", () => buildPool("all"));
        return;
      }

      const card = pool[idx];
      const pct = Math.round(((idx + 1) / pool.length) * 100);
      renderOne(body, card, {
        headerMeta: `<span class="chip">${idx + 1} / ${pool.length}</span>`,
        onPrev: idx > 0 ? () => { idx--; draw(); } : null,
        onNext: idx < pool.length - 1 ? () => { idx++; draw(); } : null,
        onRate: () => {
          if (idx < pool.length - 1) { idx++; draw(); }
          else {
            UI.confetti();
            body.innerHTML = `<div class="card empty-state anim-pop">
              <h2>Hoàn thành ${pool.length} thẻ! 🎉</h2>
              <p class="muted">Tiến độ đã lưu tự động vào máy.</p>
              <div class="row">
                <a class="btn btn-primary" href="#/session">▶ Học tiếp</a>
                <button class="btn" id="fc-restart">Ôn lại lượt nữa</button>
              </div>
            </div>`;
            body.querySelector("#fc-restart").addEventListener("click", () => buildPool(activeMode));
          }
        }
      });

      const bar = document.createElement("div");
      bar.className = "progress";
      bar.style.cssText = "max-width:680px;margin:0 auto 12px";
      bar.innerHTML = `<i style="width:${pct}%"></i>`;
      body.prepend(bar);
    }

    buildPool(activeMode);
  }

  App.Flashcards = { renderOne, renderDeck, clearKeys };
})(window.App);
