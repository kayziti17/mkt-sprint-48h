/* sfx.js — Âm thanh hiệu ứng (Web Audio, tự tổng hợp, không cần file). Tắt/bật trong ⚙ Cài đặt. */
window.App = window.App || {};
(function (App) {
  let ctx = null, out = null, combo = 0, lastAnswer = 0, lastTap = 0, lastFan = 0;

  const on = () => App.Store.get().settings.sfxOn !== false;

  function audio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      out = ctx.createDynamicsCompressor();
      out.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  /* một nốt: tần số, bắt đầu sau (s), độ dài, âm lượng, kiểu sóng, tần số cuối */
  function note(f, at, dur, vol, type, to) {
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + dur + 0.02);
  }

  const SOUNDS = {
    tap() { note(520, 0, 0.06, 0.08, "sine", 780); },
    correct() {
      const up = Math.pow(2, Math.min(combo - 1, 6) / 12); // đúng liên tiếp thì cao dần
      [659, 880, 1319].forEach((f, i) => note(f * up, i * 0.075, 0.22, 0.2));
      if (combo >= 3) [1760, 2093, 2637].forEach((f, i) => note(f, 0.24 + i * 0.05, 0.14, 0.09, "sine"));
    },
    wrong() {
      note(233, 0, 0.18, 0.14, "sawtooth", 175);
      note(175, 0.17, 0.3, 0.14, "sawtooth", 110);
    },
    fanfare() {
      [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.2, 0.2));
      [523, 659, 784, 1047].forEach(f => note(f, 0.48, 0.7, 0.11));
    }
  };

  function play(name) {
    if (!on() || !SOUNDS[name] || !audio()) return;
    App.Sfx.last = name;
    SOUNDS[name]();
  }

  function answer(ok) {
    const now = Date.now();
    if (now - lastAnswer < 350) return;
    lastAnswer = now;
    combo = ok ? combo + 1 : 0;
    play(ok ? "correct" : "wrong");
  }

  /* Đúng / sai: theo dõi lớp is-correct, is-wrong mà quiz, thẻ, điền chỗ trống gắn vào */
  new MutationObserver(list => {
    let good = false, bad = false;
    const look = el => {
      if (el.nodeType !== 1) return;
      if (el.matches(".is-wrong") || el.querySelector(".is-wrong")) bad = true;
      if (el.matches(".is-correct") || el.querySelector(".is-correct")) good = true;
    };
    list.forEach(m => {
      if (m.type === "childList") m.addedNodes.forEach(look);
      else {
        const before = m.oldValue || "", c = m.target.classList;
        if (c.contains("is-wrong") && !before.includes("is-wrong")) bad = true;
        if (c.contains("is-correct") && !before.includes("is-correct")) good = true;
      }
    });
    if (bad || good) answer(!bad);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });

  /* Bấm nút */
  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest("button, a[href], summary, .acc-head, input[type=checkbox]");
    if (!el) return;
    if (on()) audio(); // mở khoá âm thanh trên điện thoại ngay trong cú chạm
    const grade = el.dataset && el.dataset.grade;
    if (grade === "again") return answer(false);
    if (grade === "good" || grade === "easy") return answer(true);
    const now = Date.now();
    if (now - lastTap > 80) { lastTap = now; setTimeout(() => { if (Date.now() - lastAnswer > 250) play("tap"); }, 30); }
  }, true);

  /* Ăn mừng: chèn nhạc chiến thắng cùng pháo giấy */
  const confetti = App.UI.confetti;
  App.UI.confetti = function () {
    if (Date.now() - lastFan > 1500) { lastFan = Date.now(); setTimeout(() => play("fanfare"), 350); }
    return confetti.apply(this, arguments);
  };

  App.Sfx = { play, last: "" };
})(window.App);
