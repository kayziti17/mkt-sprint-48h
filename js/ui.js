/* ui.js — Safe rich-text parser, inline SVG icons, toast, motion helpers, confetti */
window.App = window.App || {};

(function (App) {
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Inline markup parser per data/00_core.js contract:
     **kw** -> marker highlight | `code` -> mono chip | !!trap!! -> red wavy + ⚠
     [[example]] -> teal italic | *italic* -> <em> */
  function parseInline(raw) {
    const codes = [];
    let s = esc(raw);

    // Protect `code` spans first
    s = s.replace(/`([^`]+)`/g, (_, inner) => {
      const idx = codes.push(`<code class="mk-code">${inner}</code>`) - 1;
      return `\u0000C${idx}\u0000`;
    });

    // !!trap!!
    s = s.replace(/!!([^!]+)!!/g, `<span class="mk-trap"><span aria-hidden="true">⚠</span>$1</span>`);
    // [[example]]
    s = s.replace(/\[\[([^\]]+)\]\]/g, `<span class="mk-ex">$1</span>`);
    // **keyword**
    s = s.replace(/\*\*([^*]+)\*\*/g, `<mark class="mk-kw">$1</mark>`);
    // *italic* (single star, not adjacent to another star)
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, `$1<em>$2</em>`);

    // Restore code chips
    s = s.replace(/\u0000C(\d+)\u0000/g, (_, idx) => codes[Number(idx)]);
    return s;
  }

  /* Multi-line parser supporting markdown tables (| a | b |) */
  function md(input) {
    const lines = Array.isArray(input) ? input : String(input || "").split("\n");
    let html = "";
    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (line.startsWith("|") && line.endsWith("|")) {
        const tblLines = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tblLines.push(lines[i].trim());
          i++;
        }
        html += renderTable(tblLines);
        continue;
      }
      if (line) {
        html += `<p>${parseInline(line)}</p>`;
      }
      i++;
    }
    return html;
  }

  function renderTable(lines) {
    const rows = lines
      .filter(l => !/^\|[\s:\-|]+\|$/.test(l))
      .map(l => l.replace(/^\||\|$/g, "").split("|").map(c => c.trim()));
    if (!rows.length) return "";
    const head = rows[0].map(c => `<th>${parseInline(c)}</th>`).join("");
    const body = rows.slice(1).map(r => `<tr>${r.map(c => `<td>${parseInline(c)}</td>`).join("")}</tr>`).join("");
    return `<div class="mk-table-wrap"><table class="mk-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  const ICONS = {
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    cards: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>`,
    quiz: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2 1-1.2 1.8"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>`,
    pen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    alert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5v15a1 1 0 0 0 1.5.86l13-7.5a1 1 0 0 0 0-1.72l-13-7.5A1 1 0 0 0 6 4.5Z"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`,
    chev: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    gear: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.39 1.26 1 1.51H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
  };

  function icon(name) { return ICONS[name] || ""; }

  function srcBadge(src) {
    if (src === "ngoai") return `<span class="chip chip-warn">ngoài slide</span>`;
    if (src === "de2023?") return `<span class="chip chip-danger">chưa chắc đáp án</span>`;
    if (src === "dehk") return `<span class="chip chip-danger">đề kỳ trước</span>`;
    if (src === "satde") return `<span class="chip chip-primary">sát đề</span>`;
    if (src === "mau2026") return `<span class="chip chip-primary">mẫu 2026</span>`;
    if (src === "de2023") return `<span class="chip">đề 2023</span>`;
    if (src === "ban-be") return `<span class="chip chip-primary">bổ sung</span>`;
    if (src === "user") return `<span class="chip chip-lime">thẻ tự thêm</span>`;
    return "";
  }

  function lvlBadge(lvl) {
    const map = { mau: "Câu mẫu", de23: "Đề 2023", vd: "Vận dụng", nho: "Nhớ", kho: "🔥 Khó" };
    if (!map[lvl]) return "";
    const cls = lvl === "kho" ? "chip-danger" : (lvl === "vd" ? "chip-success" : "");
    return `<span class="chip ${cls}">${map[lvl]}</span>`;
  }

  function toast(msg, ms = 2400) {
    let rack = document.getElementById("toast-rack");
    if (!rack) {
      rack = document.createElement("div");
      rack.id = "toast-rack";
      rack.className = "toast-rack";
      document.body.appendChild(rack);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    rack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 180ms ease";
      setTimeout(() => el.remove(), 200);
    }, ms);
  }

  function announce(text) {
    const el = document.getElementById("aria-live");
    if (!el) return;
    const prev = el.textContent;
    el.textContent = prev === text ? text + "\u200B" : text;
  }

  function isReducedMotion() {
    const s = App.Store.get().settings;
    return !!(s.reducedMotion || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  }

  /* Global lightweight interactions: card spotlight (#1), magnetic buttons (#2), ripple (#2) */
  function bindMotionDelegation() {
    document.addEventListener("pointermove", e => {
      if (isReducedMotion()) return;
      const card = e.target.closest(".card-interactive");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      }
      const mag = e.target.closest("[data-magnetic]");
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 5;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4;
        mag.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
    });

    document.addEventListener("pointerout", e => {
      const mag = e.target.closest("[data-magnetic]");
      if (mag && !mag.contains(e.relatedTarget)) mag.style.transform = "";
    });

    document.addEventListener("click", e => {
      const btn = e.target.closest(".btn");
      if (!btn || btn.disabled || isReducedMotion()) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const rip = document.createElement("span");
      rip.className = "btn-ripple";
      rip.style.width = rip.style.height = size + "px";
      rip.style.left = (e.clientX - r.left - size / 2) + "px";
      rip.style.top = (e.clientY - r.top - size / 2) + "px";
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 540);
    });
  }

  /* Scroll reveal observer (#10) */
  let revealObs = null;
  function observeReveals(root) {
    const items = (root || document).querySelectorAll(".reveal");
    if (!items.length) return;
    if (isReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-in"));
      return;
    }
    if (revealObs) revealObs.disconnect();
    revealObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const delay = Number(en.target.dataset.delay || 0);
          setTimeout(() => en.target.classList.add("is-in"), delay);
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.06 });
    items.forEach((el, idx) => {
      if (!el.dataset.delay) el.dataset.delay = String(Math.min(idx * 40, 240));
      revealObs.observe(el);
    });
  }

  /* Tiny celebration confetti canvas (<= 1.4s, respects setting) */
  function confetti() {
    if (isReducedMotion() || !App.Store.get().settings.confettiOn) return;
    const c = document.createElement("canvas");
    c.className = "confetti-canvas";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const colors = ["#5B4BFF", "#D7F34A", "#12B886", "#FF6B4A", "#EC4899", "#F5A524"];
    const pieces = Array.from({ length: 48 }, () => ({
      x: c.width * (0.25 + Math.random() * 0.5),
      y: c.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -6 - Math.random() * 7,
      g: 0.32 + Math.random() * 0.14,
      r: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.28,
      col: colors[Math.floor(Math.random() * colors.length)]
    }));
    const start = performance.now();
    function tick(now) {
      const t = now - start;
      ctx.clearRect(0, 0, c.width, c.height);
      const alpha = Math.max(0, 1 - t / 1350);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
        ctx.restore();
      });
      if (t < 1380) requestAnimationFrame(tick);
      else c.remove();
    }
    requestAnimationFrame(tick);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function progressRingSVG(pct, color, size = 46, stroke = 5) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const off = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${stroke}"/>
      <circle class="ring-fg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
        stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
        transform="rotate(-90 ${size/2} ${size/2})"/>
    </svg>`;
  }

  bindMotionDelegation();

  App.UI = { esc, inline: parseInline, md, icon, srcBadge, lvlBadge, toast, announce, isReducedMotion, observeReveals, confetti, shuffle, progressRingSVG };
})(window.App);
