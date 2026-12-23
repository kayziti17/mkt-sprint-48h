/* city.js — Inline SVG "Thành phố Marketing" (10 isometric-style districts = 10 chapters) */
window.App = window.App || {};

(function (App) {
  // Hand-arranged grid layout inside viewBox 0 0 1000 440
  const LAYOUT = [
    { no: 1, x: 105, y: 155, w: 96, h: 74, roof: "dome" },
    { no: 2, x: 265, y: 105, w: 88, h: 86, roof: "tower" },
    { no: 3, x: 435, y: 120, w: 90, h: 72, roof: "flat" },
    { no: 4, x: 605, y: 100, w: 96, h: 70, roof: "gable" },
    { no: 5, x: 790, y: 125, w: 104, h: 82, roof: "factory" },
    { no: 6, x: 145, y: 318, w: 96, h: 78, roof: "tower" },
    { no: 7, x: 325, y: 292, w: 94, h: 76, roof: "factory" },
    { no: 8, x: 515, y: 310, w: 98, h: 88, roof: "step" },
    { no: 9, x: 700, y: 292, w: 100, h: 70, roof: "flat" },
    { no: 10, x: 870, y: 318, w: 96, h: 84, roof: "stage" }
  ];

  const ROADS = [
    [1, 2], [2, 3], [3, 4], [4, 5],
    [1, 6], [2, 7], [3, 8], [4, 9], [5, 10],
    [6, 7], [7, 8], [8, 9], [9, 10],
    [6, 3], [7, 4]
  ];

  function posOf(no) { return LAYOUT.find(l => l.no === no); }

  function renderBuilding(ch, cfg, mastery) {
    const { x, y, w, h, roof } = cfg;
    const hw = w / 2;
    const topY = y - h;
    const col = ch.color;
    const isDark = document.documentElement.dataset.theme === "dark";
    const winOff = isDark ? "#313659" : "#E6E8F0";

    // Roof silhouette per district archetype
    let roofSvg = "";
    if (roof === "dome") {
      roofSvg = `<path d="M${x - hw + 6} ${topY + 8} Q${x} ${topY - 38} ${x + hw - 6} ${topY + 8} Z" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>`;
    } else if (roof === "tower") {
      roofSvg = `<polygon points="${x - hw + 4},${topY + 6} ${x},${topY - 34} ${x + hw - 4},${topY + 6}" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>
                 <line x1="${x}" y1="${topY - 34}" x2="${x}" y2="${topY - 50}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (roof === "gable") {
      roofSvg = `<polygon points="${x - hw - 4},${topY + 8} ${x},${topY - 24} ${x + hw + 4},${topY + 8}" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>`;
    } else if (roof === "factory") {
      roofSvg = `<path d="M${x - hw} ${topY + 6} L${x - hw} ${topY - 18} L${x - 8} ${topY + 2} L${x - 8} ${topY - 18} L${x + 22} ${topY + 2} L${x + 22} ${topY - 26} L${x + hw - 6} ${topY - 26} L${x + hw - 6} ${topY + 6} Z" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>`;
    } else if (roof === "step") {
      roofSvg = `<rect x="${x - hw + 12}" y="${topY - 20}" width="${w - 24}" height="24" rx="5" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>
                 <rect x="${x - 16}" y="${topY - 34}" width="32" height="16" rx="4" fill="${col}" opacity="0.9"/>`;
    } else if (roof === "stage") {
      roofSvg = `<path d="M${x - hw - 4} ${topY + 8} Q${x} ${topY - 30} ${x + hw + 4} ${topY + 8} Z" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>
                 <circle cx="${x}" cy="${topY - 18}" r="7" fill="#D7F34A"/>`;
    } else {
      roofSvg = `<rect x="${x - hw - 3}" y="${topY - 8}" width="${w + 6}" height="14" rx="5" fill="${col}" stroke="rgba(20,20,43,0.18)" stroke-width="2"/>`;
    }

    // Little windows grid
    const wins = [];
    const cols = 3, rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x - hw + 14 + c * ((w - 28) / (cols - 0.65));
        const wy = topY + 20 + r * 20;
        wins.push(`<rect class="win" x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="13" height="12" rx="3" fill="${winOff}"/>`);
      }
    }

    // Mastered flag / beacon
    const flagSvg = mastery.isMastered
      ? `<g transform="translate(${x + hw - 6}, ${topY - 34})">
           <line x1="0" y1="0" x2="0" y2="30" stroke="#14142B" stroke-width="2"/>
           <path d="M0 0 L22 7 L0 14 Z" fill="#D7F34A" stroke="#14142B" stroke-width="1.2"/>
         </g>`
      : "";

    // Progress ring badge under building
    const r = 16;
    const circ = 2 * Math.PI * r;
    const off = circ * (1 - mastery.pct / 100);
    const dimCls = mastery.pct === 0 && mastery.quizCount === 0 ? "is-dim" : "";
    const mastCls = mastery.isMastered ? "is-mastered" : "";

    return `
      <g class="district-g ${dimCls} ${mastCls}" data-ch="${ch.no}" style="--dcol:${col}"
         tabindex="0" role="button" aria-label="Chương ${ch.no}: ${App.UI.esc(ch.short)}, mức vững ${mastery.pct}%">
        <!-- shadow base -->
        <ellipse cx="${x}" cy="${y + 4}" rx="${hw + 14}" ry="14" fill="rgba(20,20,43,0.12)"/>
        <rect x="${x - hw}" y="${topY + 4}" width="${w}" height="${h - 4}" rx="10"
              fill="var(--surface)" stroke="rgba(20,20,43,0.16)" stroke-width="2"/>
        <!-- color side stripe -->
        <rect x="${x + hw - 14}" y="${topY + 4}" width="14" height="${h - 4}" rx="4" fill="${col}" opacity="0.22"/>
        ${roofSvg}
        ${wins.join("")}
        ${flagSvg}
        <!-- chapter badge + progress ring -->
        <g transform="translate(${x - hw + 2}, ${y - 4})">
          <circle r="${r + 2}" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
          <circle r="${r}" fill="none" stroke="var(--border)" stroke-width="4"/>
          <circle class="ring-fg" r="${r}" fill="none" stroke="${col}" stroke-width="4"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                  stroke-linecap="round" transform="rotate(-90)"/>
          <text text-anchor="middle" dy="4.5" font-size="11" font-weight="800" fill="var(--ink)">${ch.no}</text>
        </g>
        <!-- label pill -->
        <g transform="translate(${x}, ${y + 24})">
          <rect x="-54" y="-12" width="108" height="23" rx="11.5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
          <text text-anchor="middle" dy="3.5" font-size="11" font-weight="700" fill="var(--ink)">${App.UI.esc(ch.short)}</text>
        </g>
        <!-- icon floating -->
        <text x="${x + hw - 10}" y="${topY + 18}" text-anchor="middle" font-size="15" aria-hidden="true">${ch.icon}</text>
      </g>`;
  }

  function render(container) {
    const isDark = document.documentElement.dataset.theme === "dark";
    const roadSvg = ROADS.map(([a, b]) => {
      const p1 = posOf(a), p2 = posOf(b);
      return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${isDark ? "rgba(255,255,255,0.16)" : "rgba(20,20,43,0.14)"}" stroke-width="8" stroke-linecap="round"/>
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${isDark ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.85)"}" stroke-width="2" stroke-dasharray="7 9" stroke-linecap="round"/>`;
    }).join("");

    const skyDecor = isDark
      ? `<circle cx="910" cy="14" r="20" fill="#FFE8A3"/><circle cx="920" cy="8" r="18" fill="#10142D"/>
         <circle cx="160" cy="8" r="2" fill="#fff" opacity="0.8"/><circle cx="340" cy="-6" r="1.8" fill="#fff" opacity="0.7"/>
         <circle cx="540" cy="10" r="2.2" fill="#fff" opacity="0.85"/><circle cx="710" cy="0" r="1.6" fill="#fff" opacity="0.65"/>`
      : `<circle cx="908" cy="14" r="22" fill="#FDE047" opacity="0.9"/>
         <g fill="#FFFFFF" opacity="0.8"><ellipse cx="180" cy="10" rx="34" ry="12"/><ellipse cx="204" cy="4" rx="22" ry="11"/>
         <ellipse cx="690" cy="6" rx="38" ry="13"/><ellipse cx="716" cy="0" rx="22" ry="11"/></g>`;

    const buildings = LAYOUT.map(cfg => {
      const ch = MKT.chapters.find(c => c.no === cfg.no);
      const mastery = App.Store.getChapterMastery(cfg.no);
      return renderBuilding(ch, cfg, mastery);
    }).join("");

    const mobileChips = MKT.chapters.map(ch => {
      const m = App.Store.getChapterMastery(ch.no);
      return `<a class="chip chip-ch" style="--ch:${ch.color}" href="#/ch/${ch.no}">
        <span class="dot"></span>C${ch.no} ${App.UI.esc(ch.short)} <strong>${m.pct}%</strong>
      </a>`;
    }).join("");

    container.innerHTML = `
      <div class="city-wrap">
        <svg class="city-svg" viewBox="0 -38 1000 428" role="group" aria-label="Bản đồ Thành phố Marketing gồm 10 quận tương ứng 10 chương">
          ${skyDecor}
          <!-- soft ground hills -->
          <path d="M0 190 Q240 150 500 185 T1000 175 L1000 390 L0 390 Z" fill="${isDark ? "rgba(40,46,84,0.5)" : "rgba(186,214,174,0.34)"}"/>
          <path d="M0 285 Q300 245 640 278 T1000 265 L1000 390 L0 390 Z" fill="${isDark ? "rgba(30,35,66,0.68)" : "rgba(218,207,187,0.42)"}"/>
          ${roadSvg}
          ${buildings}
        </svg>
        <div class="city-tooltip" id="city-tip" hidden></div>
        <div class="city-mobile-bar">${mobileChips}</div>
      </div>`;

    const wrap = container.querySelector(".city-wrap");
    const tip = container.querySelector("#city-tip");

    function showTip(g) {
      const no = Number(g.dataset.ch);
      const ch = MKT.chapters.find(c => c.no === no);
      const m = App.Store.getChapterMastery(no);
      container.querySelectorAll(".district-g").forEach(el => el.classList.remove("is-selected"));
      g.classList.add("is-selected");
      tip.innerHTML = `
        <div class="row-between" style="--ch:${ch.color};margin-bottom:6px">
          <span class="chip chip-ch"><span class="dot"></span>Chương ${ch.no}</span>
          <strong>${m.pct}%</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:2px">${ch.icon} ${App.UI.esc(ch.district)}</div>
        <div class="soft" style="font-size:0.8rem;margin-bottom:8px">${App.UI.esc(ch.title)}</div>
        <div class="progress" style="--ch:${ch.color};margin-bottom:10px;height:7px"><i style="width:${m.pct}%"></i></div>
        <div class="soft" style="font-size:0.75rem;margin-bottom:10px">Thẻ vững: ${m.cardsStrong}/${m.cardsTotal} · Quiz: ${m.quizCount ? m.quizAcc + "%" : "chưa làm"}</div>
        <a class="btn btn-ch btn-sm" style="--ch:${ch.color};width:100%" href="#/ch/${ch.no}">Vào học →</a>`;
      tip.hidden = false;

      const wr = wrap.getBoundingClientRect();
      const gr = g.getBoundingClientRect();
      const left = Math.min(Math.max(12, gr.left - wr.left + gr.width / 2 - 110), wr.width - 232);
      const top = gr.top - wr.top > 180 ? gr.top - wr.top - 170 : gr.bottom - wr.top + 8;
      tip.style.left = left + "px";
      tip.style.top = Math.max(8, Math.min(top, wr.height - 210)) + "px";
    }

    container.querySelectorAll(".district-g").forEach(g => {
      g.addEventListener("pointerenter", e => {
        if (e.pointerType === "mouse") showTip(g);
      });
      g.addEventListener("focus", () => showTip(g));
      g.addEventListener("click", () => {
        App.Router.go("#/ch/" + g.dataset.ch);
      });
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          App.Router.go("#/ch/" + g.dataset.ch);
        }
      });
    });

    wrap.addEventListener("pointerleave", () => {
      tip.hidden = true;
      container.querySelectorAll(".district-g").forEach(el => el.classList.remove("is-selected"));
    });
  }

  App.City = { render };
})(window.App);
