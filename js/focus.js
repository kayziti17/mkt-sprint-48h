/* focus.js — Pomodoro Focus Lock: custom work/break, Fullscreen + Shield, unlock pass at 00:00 */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let open = false;
  let running = false;
  let locked = false;
  let phase = "work"; // "work" | "break"
  let workMins = 25;
  let breakMins = 5;
  let sec = 25 * 60;
  let timer = null;
  let escapeCount = 0;
  let unlockPass = "";
  let shieldOpen = false;
  let emergencyOpen = false;

  const EMERGENCY_PHRASE = "toi chap nhan huy phien hoc";

  function normPhrase(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  }

  function fmt(s) {
    const a = Math.max(0, s);
    return String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0");
  }

  function makePass() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let p = "";
    for (let i = 0; i < 4; i++) p += chars[Math.floor(Math.random() * chars.length)];
    return "MKT-" + p;
  }

  function beep(freq = 660, ms = 220) {
    if (!App.Store.get().settings.soundOn) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      o.type = "sine"; o.frequency.value = freq;
      o.connect(ctx.destination); o.start();
      setTimeout(() => { o.stop(); ctx.close(); }, ms);
    } catch (_) {}
  }

  function enterFullscreen() {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      }
    } catch (_) {}
  }

  function exitFullscreen() {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (_) {}
  }

  function updateLockBar() {
    let bar = document.getElementById("focus-lock-bar");
    if (!locked) {
      if (bar) bar.remove();
      document.body.classList.remove("is-focus-locked");
      return;
    }
    document.body.classList.add("is-focus-locked");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "focus-lock-bar";
      bar.className = "focus-lock-bar no-print";
      document.body.appendChild(bar);
    }
    const label = phase === "work" ? `🔒 Đang khoá học (${workMins}')` : `☕ Giờ nghỉ (${breakMins}')`;
    bar.innerHTML = `
      <span style="font-weight:700">${label}</span>
      <span class="mono" id="flb-clock" style="font-weight:800;font-size:1.05rem">${fmt(sec)}</span>
      <span class="soft" style="font-size:0.78rem">Rời tab: <strong>${escapeCount}</strong></span>
      ${!document.fullscreenElement ? `<button type="button" class="btn btn-primary btn-sm" id="flb-fs">Quay lại toàn màn hình</button>` : ""}
      ${unlockPass ? `<span class="chip chip-lime">Mã thoát: <strong>${unlockPass}</strong></span>` : ""}
      ${sec <= 0 ? `<button type="button" class="btn btn-sm" id="flb-unlock">Mở khoá</button>` : ""}
    `;
    const fsBtn = bar.querySelector("#flb-fs");
    if (fsBtn) fsBtn.addEventListener("click", enterFullscreen);
    const unBtn = bar.querySelector("#flb-unlock");
    if (unBtn) unBtn.addEventListener("click", () => finishAndUnlock(false));
    document.documentElement.style.setProperty("--flb-h", (bar.offsetHeight || 48) + "px");
  }

  function showShield(reason) {
    if (!locked || phase !== "work") return;
    shieldOpen = true;
    renderShield(reason);
  }

  function renderShield(reason) {
    let sh = document.getElementById("focus-shield");
    if (!shieldOpen) { if (sh) sh.remove(); return; }
    if (!sh) {
      sh = document.createElement("div");
      sh.id = "focus-shield";
      sh.className = "focus-shield no-print";
      document.body.appendChild(sh);
    }
    sh.innerHTML = `
      <div class="card stack" style="max-width:460px;width:92%;text-align:center;box-shadow:var(--shadow-lg)">
        <span class="chip chip-danger" style="align-self:center">⚠ Phát hiện rời màn hình (Lần #${escapeCount})</span>
        <h2>${UI.esc(reason || "Đang trong phiên khoá tập trung!")}</h2>
        <p class="muted">Còn <strong class="mono" id="sh-clock">${fmt(sec)}</strong> nữa mới hết phiên và mở mã thoát.</p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn btn-cta" id="sh-back">Quay lại học (Toàn màn hình)</button>
        </div>
        ${unlockPass ? `
          <div style="margin-top:8px;border-top:1px solid var(--border);padding-top:12px" class="stack">
            <div>🎉 Hết giờ rồi! Mã thoát của bạn: <code class="mk-code">${unlockPass}</code></div>
            <div class="row" style="flex-wrap:nowrap;justify-content:center">
              <input type="text" id="sh-pass-in" class="btn btn-sm" placeholder="Nhập mã thoát (${unlockPass})..." style="width:190px;text-align:left"/>
              <button type="button" class="btn btn-primary btn-sm" id="sh-pass-ok">Thoát</button>
            </div>
          </div>` : `
          <button type="button" class="btn btn-ghost btn-sm" id="sh-em-tog" style="align-self:center;font-size:0.74rem;opacity:0.7">Thoát khẩn cấp (cần xác nhận)</button>
          ${emergencyOpen ? `<div class="stack" style="gap:6px;text-align:left;border-top:1px solid var(--border);padding-top:10px">
            <div class="soft" style="font-size:0.78rem">Gõ chính xác câu: <strong>“tôi chấp nhận huỷ phiên học”</strong> để thoát sớm:</div>
            <input type="text" id="sh-em-in" class="btn btn-sm" style="text-align:left;width:100%" placeholder="Gõ câu xác nhận..."/>
            <button type="button" class="btn btn-sm" id="sh-em-ok" style="color:var(--danger-text)">Huỷ phiên &amp; thoát</button>
          </div>` : ""}`}
      </div>`;

    sh.querySelector("#sh-back").addEventListener("click", () => {
      if (sec <= 0 && unlockPass) { finishAndUnlock(false); return; }
      shieldOpen = false; emergencyOpen = false;
      enterFullscreen();
      renderShield();
    });

    const pOk = sh.querySelector("#sh-pass-ok");
    if (pOk) pOk.addEventListener("click", () => {
      const v = (sh.querySelector("#sh-pass-in").value || "").trim().toUpperCase();
      if (v === unlockPass) finishAndUnlock(true);
      else UI.toast("Mã thoát chưa đúng — nhập: " + unlockPass);
    });

    const emTog = sh.querySelector("#sh-em-tog");
    if (emTog) emTog.addEventListener("click", () => { emergencyOpen = !emergencyOpen; renderShield(reason); });
    const emOk = sh.querySelector("#sh-em-ok");
    if (emOk) emOk.addEventListener("click", () => {
      const v = normPhrase(sh.querySelector("#sh-em-in").value);
      if (v === EMERGENCY_PHRASE) {
        UI.toast("Đã huỷ phiên tập trung sớm.");
        finishAndUnlock(false);
      } else {
        UI.toast("Hãy gõ đúng câu xác nhận (không dấu cũng được).");
      }
    });
  }

  function startFocusLock() {
    const wEl = document.getElementById("fp-work-mins");
    const bEl = document.getElementById("fp-break-mins");
    if (wEl) workMins = Math.max(1, Math.min(180, Number(wEl.value) || 25));
    if (bEl) breakMins = Math.max(1, Math.min(60, Number(bEl.value) || 5));

    phase = "work";
    sec = workMins * 60;
    running = true;
    locked = true;
    escapeCount = 0;
    unlockPass = "";
    open = false;
    shieldOpen = false;
    emergencyOpen = false;

    const panel = document.getElementById("focus-panel");
    if (panel) panel.hidden = true;
    if (App.Notes && App.Notes.open) App.Notes.open(false);
    enterFullscreen();

    clearInterval(timer);
    timer = setInterval(() => {
      sec--;
      const flb = document.getElementById("flb-clock");
      const shc = document.getElementById("sh-clock");
      const fpc = document.getElementById("fp-clock");
      const fbb = document.getElementById("focus-toggle-btn");
      if (flb) flb.textContent = fmt(sec);
      if (shc) shc.textContent = fmt(sec);
      if (fpc) fpc.textContent = fmt(sec);
      if (fbb) fbb.textContent = (phase === "work" ? "🔒 " : "☕ ") + fmt(sec);

      if (sec <= 0) {
        clearInterval(timer);
        running = false;
        beep(784, 300);
        if (phase === "work") {
          unlockPass = makePass();
          App.Store.addXP(20);
          App.Store.saveNow();
          UI.confetti();
          UI.toast("🎉 Hoàn thành phiên! Mã thoát: " + unlockPass, 5000);
          shieldOpen = true;
          renderShield("🎉 Chúc mừng! Bạn đã hoàn thành " + workMins + " phút tập trung!");
        } else {
          finishAndUnlock(true);
        }
        updateLockBar();
      }
    }, 1000);

    updateLockBar();
    renderPanel();
  }

  function finishAndUnlock(completed) {
    clearInterval(timer);
    running = false;
    locked = false;
    shieldOpen = false;
    emergencyOpen = false;
    unlockPass = "";
    exitFullscreen();
    renderShield();
    updateLockBar();
    if (completed) {
      phase = "break";
      sec = breakMins * 60;
      UI.toast(`Đã mở khoá! Nghỉ ${breakMins} phút uống nước nhé.`);
    } else {
      phase = "work";
      sec = workMins * 60;
    }
    renderPanel();
  }

  function bindAntiDistraction() {
    document.addEventListener("fullscreenchange", () => {
      if (locked && phase === "work" && sec > 0 && !document.fullscreenElement) {
        escapeCount++;
        beep(320, 260);
        showShield("Bạn vừa bấm thoát Toàn màn hình!");
        updateLockBar();
      } else {
        updateLockBar();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && locked && phase === "work" && sec > 0) {
        escapeCount++;
        beep(320, 260);
        updateLockBar();
      } else if (!document.hidden && locked && phase === "work" && sec > 0 && escapeCount > 0 && !document.fullscreenElement) {
        showShield("Bạn vừa chuyển sang tab khác!");
      }
    });
    // Intercept common accidental refresh/quit inside lock mode
    window.addEventListener("beforeunload", e => {
      if (locked && phase === "work" && sec > 0) {
        e.preventDefault();
        e.returnValue = "Bạn đang trong phiên khoá Pomodoro!";
      }
    });
  }

  function mount() {
    if (document.getElementById("focus-fab")) return;
    const fab = document.createElement("div");
    fab.id = "focus-fab";
    fab.className = "focus-fab no-print";
    fab.innerHTML = `<button type="button" class="btn btn-sm" id="focus-toggle-btn" style="box-shadow:var(--shadow-md)">⏱ Tập trung</button>`;
    document.body.appendChild(fab);

    const panel = document.createElement("div");
    panel.id = "focus-panel";
    panel.className = "focus-panel no-print";
    panel.hidden = true;
    document.body.appendChild(panel);

    fab.querySelector("#focus-toggle-btn").addEventListener("click", () => {
      if (locked && sec > 0) {
        UI.toast("Đang khoá phiên Pomodoro (" + fmt(sec) + " còn lại)!");
        return;
      }
      if (App.Tutor && App.Tutor.toggleDrawer) App.Tutor.toggleDrawer(false);
      open = !open; panel.hidden = !open; renderPanel();
    });
    bindAntiDistraction();
    renderPanel();
  }

  function renderPanel() {
    const panel = document.getElementById("focus-panel");
    const fabBtn = document.getElementById("focus-toggle-btn");
    if (fabBtn) fabBtn.textContent = locked ? `🔒 ${fmt(sec)}` : (running ? `⏱ ${fmt(sec)}` : "⏱ Tập trung");
    if (!panel || panel.hidden) return;
    const notes = (App.Store.get().distractions || []).slice(-3).reverse();

    panel.innerHTML = `<div class="stack" style="gap:10px">
      <div class="row-between">
        <strong>⏱ Pomodoro Khoá tập trung</strong>
        <button type="button" class="btn btn-ghost btn-sm" id="fp-close">✕</button>
      </div>
      <div class="row" style="gap:8px">
        <label class="calc-field" style="flex:1"><span class="soft" style="font-size:0.76rem">Học (phút)</span>
          <input type="number" id="fp-work-mins" min="1" max="180" value="${workMins}"/></label>
        <label class="calc-field" style="flex:1"><span class="soft" style="font-size:0.76rem">Nghỉ (phút)</span>
          <input type="number" id="fp-break-mins" min="1" max="60" value="${breakMins}"/></label>
      </div>
      <div class="row" style="gap:5px;justify-content:center">
        ${[[15, 3], [25, 5], [45, 10], [60, 10]].map(([w, b]) =>
          `<button type="button" class="btn btn-sm ${workMins === w && breakMins === b ? "btn-primary" : ""}" data-pre="${w}:${b}">${w}/${b}</button>`
        ).join("")}
      </div>
      <button type="button" class="btn btn-cta" id="fp-lock-start" style="width:100%;min-height:44px;font-size:0.94rem">🔒 Bắt đầu &amp; Khoá toàn màn hình</button>
      <div class="soft" style="font-size:0.72rem;line-height:1.45">
        Hết giờ mới hiện <strong>mã thoát</strong> (<code>MKT-XXXX</code>). Rời tab/bấm <code>Esc</code> sẽ bật màn hình nhắc quay lại &amp; đếm số lần rời.<br/>
        <em>Lưu ý:</em> trình duyệt không cho web chặn cứng <code>Alt+Tab</code>/YouTube; muốn khoá cả máy hãy bật thêm <strong>Windows Focus</strong> hoặc tiện ích <em>StayFocusd / Cold Turkey</em>.
      </div>
      <hr style="border:0;border-top:1px solid var(--border);margin:2px 0"/>
      <div class="stack" style="gap:5px">
        <div class="row-between">
          <strong style="font-size:0.8rem">📝 Sổ nảy ý (luôn hiện cả khi khoá)</strong>
          <button type="button" class="btn btn-sm" id="fp-open-notes" style="min-height:28px;padding:2px 9px;font-size:0.74rem">Mở sổ →</button>
        </div>
        <div class="row" style="flex-wrap:nowrap">
          <input type="text" id="fp-note" class="btn btn-sm" style="flex:1;text-align:left;min-width:0" placeholder="Ý lạc đề..."/>
          <button type="button" class="btn btn-sm" id="fp-save">Ghi</button>
        </div>
        ${notes.map(n => `<div class="soft" style="font-size:0.75rem">• ${UI.esc(n.text)}</div>`).join("")}
      </div>
    </div>`;

    panel.querySelector("#fp-close").addEventListener("click", () => { open = false; panel.hidden = true; });
    const openNotesBtn = panel.querySelector("#fp-open-notes");
    if (openNotesBtn) openNotesBtn.addEventListener("click", () => { open = false; panel.hidden = true; if (App.Notes) App.Notes.open(true); });
    panel.querySelectorAll("[data-pre]").forEach(b => b.addEventListener("click", () => {
      const [w, br] = b.dataset.pre.split(":").map(Number);
      workMins = w; breakMins = br; sec = w * 60; renderPanel();
    }));
    panel.querySelector("#fp-lock-start").addEventListener("click", startFocusLock);
    panel.querySelector("#fp-save").addEventListener("click", () => {
      const inp = panel.querySelector("#fp-note");
      const val = inp.value.trim();
      if (!val) return;
      App.Store.get().distractions.push({ text: val, at: Date.now(), tag: "misc", done: false });
      App.Store.saveNow(); inp.value = "";
      if (App.Notes && App.Notes.refresh) App.Notes.refresh();
      UI.toast("Đã cất ý xao nhãng!"); renderPanel();
    });
  }

  App.Focus = { mount, startFocusLock, finishAndUnlock, isLocked: () => locked };
})(window.App);
