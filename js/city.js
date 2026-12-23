/* city.js — Thành phố Marketing 3D (SVG isometric): 10 quận = 10 chương */
window.App = window.App || {};

(function (App) {
  const TW = 40, TH = 20;           // nửa bề ngang / nửa bề cao của 1 ô lưới
  const P = 5;                      // mỗi khu phố 5 ô (gồm 1 ô đường)
  /* Tâm 10 khu trên màn hình, đi zíc zắc từ C1 đến C10 */
  const SPOT = {
    1: [100, 100], 2: [300, 200], 3: [500, 100], 4: [700, 200], 5: [900, 100],
    6: [900, 300], 7: [700, 400], 8: [500, 300], 9: [300, 400], 10: [100, 300]
  };

  /* ---------- hình khối cơ bản ---------- */
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const mix = c => Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(c => mix(c).toString(16).padStart(2, "0")).join("");
  }

  /* Bút vẽ quanh tâm khu (cx, cy): toạ độ (x, y) theo lưới, z theo pixel */
  function pen(cx, cy) {
    const pt = (x, y, z) => `${(cx + (x - y) * TW).toFixed(1)},${(cy + (x + y) * TH - (z || 0)).toFixed(1)}`;
    const poly = (pts, fill, extra) => `<polygon points="${pts.map(p => pt(p[0], p[1], p[2])).join(" ")}" fill="${fill}" ${extra || ""}/>`;
    const at = (x, y, z) => ({ x: cx + (x - y) * TW, y: cy + (x + y) * TH - (z || 0) });

    /* hộp: góc (x,y), rộng w (trục x), sâu d (trục y), đáy z, cao h */
    function box(x, y, w, d, z, h, col, top) {
      const x2 = x + w, y2 = y + d, t = z + h;
      return poly([[x, y2, z], [x2, y2, z], [x2, y2, t], [x, y2, t]], col) +          // mặt trái
        poly([[x2, y, z], [x2, y2, z], [x2, y2, t], [x2, y, t]], shade(col, -0.22)) +  // mặt phải
        poly([[x, y, t], [x2, y, t], [x2, y2, t], [x, y2, t]], top || shade(col, 0.28)); // nóc
    }
    /* mái dốc hai phía, sống mái chạy theo trục x */
    function gable(x, y, w, d, z, h, col, wall) {
      const x2 = x + w, y2 = y + d, m = y + d / 2, o = 0.08;
      return poly([[x - o, y - o, z], [x2 + o, y - o, z], [x2 + o, m, z + h], [x - o, m, z + h]], shade(col, 0.2)) +
        poly([[x2, y, z], [x2, y2, z], [x2, m, z + h]], shade(wall, -0.22)) +
        poly([[x - o, y2 + o, z], [x2 + o, y2 + o, z], [x2 + o, m, z + h], [x - o, m, z + h]], col);
    }
    /* cửa sổ trên mặt trái (side = "l", dọc trục x) hoặc mặt phải ("r", dọc trục y) */
    function windows(x, y, w, d, z, h, cols, rows, side) {
      let s = "";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const u0 = (c + 0.22) / cols, u1 = (c + 0.78) / cols;
          const z0 = z + (r + 0.25) * h / rows, z1 = z + (r + 0.75) * h / rows;
          const q = side === "l"
            ? [[x + u0 * w, y + d, z0], [x + u1 * w, y + d, z0], [x + u1 * w, y + d, z1], [x + u0 * w, y + d, z1]]
            : [[x + w, y + u0 * d, z0], [x + w, y + u1 * d, z0], [x + w, y + u1 * d, z1], [x + w, y + u0 * d, z1]];
          s += poly(q, "var(--win)", `class="win"`);
        }
      }
      return s;
    }
    /* trụ tròn đứng */
    function cyl(x, y, r, z, h, col) {
      const p = at(x, y, z), rx = r * TW, ry = r * TH;
      return `<path d="M${p.x - rx},${p.y} L${p.x - rx},${p.y - h} A${rx},${ry} 0 0 0 ${p.x + rx},${p.y - h} L${p.x + rx},${p.y} A${rx},${ry} 0 0 1 ${p.x - rx},${p.y} Z" fill="${col}"/>
        <path d="M${p.x},${p.y + ry} L${p.x},${p.y - h + ry} A${rx},${ry} 0 0 0 ${p.x + rx},${p.y - h} L${p.x + rx},${p.y} A${rx},${ry} 0 0 1 ${p.x},${p.y + ry} Z" fill="${shade(col, -0.2)}"/>
        <ellipse cx="${p.x}" cy="${p.y - h}" rx="${rx}" ry="${ry}" fill="${shade(col, 0.3)}"/>`;
    }
    function tree(x, y, k) {
      const p = at(x, y, 0), s = k || 1;
      return `<ellipse cx="${p.x + 4}" cy="${p.y + 1}" rx="${11 * s}" ry="${5 * s}" fill="rgba(10,20,30,.18)"/>
        <rect x="${p.x - 2}" y="${p.y - 12 * s}" width="4" height="${12 * s}" rx="1.5" fill="#8B5E3C"/>
        <circle cx="${p.x}" cy="${p.y - 20 * s}" r="${11 * s}" fill="var(--leaf)"/>
        <circle cx="${p.x - 3 * s}" cy="${p.y - 24 * s}" r="${6 * s}" fill="var(--leaf2)"/>`;
    }
    return { pt, poly, at, box, gable, windows, cyl, tree };
  }

  /* ---------- 10 công trình ---------- */
  const BUILD = {
    1(g, c, wall) { // Quảng trường Giá trị: đền cột
      let s = g.box(-1.25, -1, 2.5, 2, 0, 8, "#E9E2D0") + g.box(-1.1, -.85, 2.2, 1.7, 8, 7, "#F2ECDD");
      s += g.box(-.95, -.7, 1.9, .9, 15, 46, shade(wall, -.06));
      [-.85, -.38, .09, .56].forEach(x => { s += g.cyl(x + .15, .55, .09, 15, 46, "#FFFDF6"); });
      s += g.box(-1.05, -.8, 2.1, 1.55, 61, 9, "#F7F1E3");
      return s + g.gable(-1.05, -.8, 2.1, 1.55, 70, 30, c, "#F7F1E3");
    },
    2(g, c, wall) { // Đài Khí tượng
      let s = g.box(-1.1, -.9, 1.3, 1.3, 0, 34, wall) + g.windows(-1.1, -.9, 1.3, 1.3, 0, 34, 2, 1, "l") + g.windows(-1.1, -.9, 1.3, 1.3, 0, 34, 2, 1, "r");
      s += g.cyl(.55, .3, .55, 0, 80, "#F4F6FB") + g.cyl(.55, .3, .66, 80, 8, c);
      const p = g.at(.55, .3, 88);
      s += `<path d="M${p.x - 24},${p.y} A24,26 0 0 1 ${p.x + 24},${p.y} A24,11 0 0 1 ${p.x - 24},${p.y} Z" fill="${shade(c, .15)}"/>
        <path d="M${p.x - 3},${p.y - 25} L${p.x + 6},${p.y - 25} L${p.x + 9},${p.y - 1} L${p.x - 1},${p.y + 1} Z" fill="${shade(c, -.35)}"/>
        <line x1="${p.x}" y1="${p.y - 26}" x2="${p.x}" y2="${p.y - 46}" stroke="#64748B" stroke-width="2.5"/>
        <g class="spin" style="transform-origin:${p.x}px ${p.y - 46}px"><path d="M${p.x - 13},${p.y - 46}h26M${p.x},${p.y - 59}v26" stroke="#64748B" stroke-width="2"/>
        <circle cx="${p.x - 13}" cy="${p.y - 46}" r="3.5" fill="${c}"/><circle cx="${p.x + 13}" cy="${p.y - 46}" r="3.5" fill="${c}"/>
        <circle cx="${p.x}" cy="${p.y - 59}" r="3.5" fill="${c}"/><circle cx="${p.x}" cy="${p.y - 33}" r="3.5" fill="${c}"/></g>`;
      return s;
    },
    3(g, c, wall) { // Phòng Thám tử
      let s = g.box(-1, -.75, 2, 1.5, 0, 46, "#E7C9A9") + g.windows(-1, -.75, 2, 1.5, 6, 36, 3, 1, "l") + g.windows(-1, -.75, 2, 1.5, 6, 36, 2, 1, "r");
      s += g.box(.35, -.45, .3, .3, 46, 40, "#B4533C") + g.gable(-1, -.75, 2, 1.5, 46, 34, c, "#E7C9A9");
      const p = g.at(-.55, .75, 96);
      return s + `<g class="bob"><line x1="${p.x + 9}" y1="${p.y + 9}" x2="${p.x + 24}" y2="${p.y + 24}" stroke="#5B3A29" stroke-width="7" stroke-linecap="round"/>
        <circle cx="${p.x}" cy="${p.y}" r="16" fill="rgba(186,230,253,.85)" stroke="#334155" stroke-width="5"/>
        <path d="M${p.x - 8},${p.y - 3} a9,9 0 0 1 8,-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    },
    4(g, c, wall) { // Khu Dân cư: cụm nhà
      const house = (x, y, col, h) => g.box(x, y, .95, .8, 0, h, wall) + g.windows(x, y, .95, .8, 2, h - 6, 2, 1, "l") +
        g.windows(x, y, .95, .8, 2, h - 6, 1, 1, "r") + g.gable(x, y, .95, .8, h, 22, col, wall);
      return house(-1.25, -1.1, shade(c, .15), 34) + house(.2, -1, "#F59E0B", 28) + g.tree(-1.2, .55, .9) + house(-.45, .15, c, 36) + g.tree(1.15, .35, .8);
    },
    5(g, c, wall) { // Khu Công nghiệp
      let s = g.cyl(-.9, -.75, .2, 0, 96, "#CBD5E1") + g.cyl(-.9, -.75, .21, 84, 8, c);
      s += g.cyl(-.3, -.95, .18, 0, 78, "#CBD5E1") + g.cyl(-.3, -.95, .19, 68, 7, c);
      [[-.9, -.75, 100], [-.3, -.95, 82]].forEach(([x, y, z], i) => {
        const p = g.at(x, y, z);
        for (let k = 0; k < 3; k++) s += `<circle class="smoke" style="animation-delay:${k * 1.1 + i * .5}s" cx="${p.x}" cy="${p.y}" r="${6 + k}" fill="var(--smoke)"/>`;
      });
      s += g.box(-1, -.4, 2.2, 1.35, 0, 36, wall) + g.windows(-1, -.4, 2.2, 1.35, 4, 28, 4, 1, "l") + g.windows(-1, -.4, 2.2, 1.35, 4, 28, 2, 1, "r");
      for (let i = 0; i < 3; i++) {
        const x = -1 + i * .733, x2 = x + .733;
        s += g.poly([[x, .95, 36], [x2, .95, 36], [x, .95, 58]], shade(c, -.1)) +
          g.poly([[x, -.4, 58], [x, .95, 58], [x2, .95, 36], [x2, -.4, 36]], shade(c, .18));
      }
      return s;
    },
    6(g, c, wall) { // Đài Bản đồ (STDP): tháp ngắm + bia mục tiêu
      let s = g.box(-1, -1, 2, 2, 0, 16, wall) + g.windows(-1, -1, 2, 2, 0, 16, 4, 1, "l") + g.windows(-1, -1, 2, 2, 0, 16, 4, 1, "r");
      s += g.box(-.42, -.42, .84, .84, 16, 70, "#FBF7FF") + g.windows(-.42, -.42, .84, .84, 18, 66, 1, 4, "l") + g.windows(-.42, -.42, .84, .84, 18, 66, 1, 4, "r");
      s += g.box(-.7, -.7, 1.4, 1.4, 86, 13, c);
      const p = g.at(0, 0, 130);
      s += `<line x1="${p.x}" y1="${p.y + 14}" x2="${p.x}" y2="${p.y + 34}" stroke="#64748B" stroke-width="4"/>
        <g class="bob">${[26, 19, 12, 5].map((r, i) => `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${i % 2 ? "#fff" : c}" ${i === 0 ? `stroke="${shade(c, -.3)}" stroke-width="2.5"` : ""}/>`).join("")}</g>`;
      return s;
    },
    7(g, c, wall) { // Xưởng Sản phẩm
      let s = g.box(-1.15, -1, 1.7, 1.5, 0, 52, shade(c, .35)) + g.windows(-1.15, -1, 1.7, 1.5, 8, 38, 3, 2, "l") + g.windows(-1.15, -1, 1.7, 1.5, 8, 38, 2, 2, "r");
      s += g.box(-1.25, -1.1, 1.9, 1.7, 52, 8, c) + g.cyl(-.5, -.35, .33, 60, 22, "#F1F5F9") + g.cyl(-.5, -.35, .36, 74, 5, c);
      const box = (x, y, z, col) => g.box(x, y, .5, .5, z, 22, col);
      return s + box(.7, -.3, 0, "#D99A5B") + box(.7, .3, 0, "#E8B071") + box(.72, -.02, 22, "#C9874A") + box(-.2, .75, 0, "#E8B071");
    },
    8(g, c, wall) { // Sàn Giao dịch: cao ốc kính + bảng biểu đồ
      const glass = shade(c, .12);
      let s = g.box(.25, -1.15, .9, .9, 0, 74, shade(c, -.12)) + g.windows(.25, -1.15, .9, .9, 4, 66, 2, 6, "r") + g.windows(.25, -1.15, .9, .9, 4, 66, 2, 6, "l");
      s += g.box(-.9, -.55, 1.15, 1.15, 0, 122, glass) + g.windows(-.9, -.55, 1.15, 1.15, 6, 112, 3, 8, "l") + g.windows(-.9, -.55, 1.15, 1.15, 6, 112, 3, 8, "r");
      s += g.box(-.65, -.3, .65, .65, 122, 14, "#E2E8F0");
      const p = g.at(-.33, 0, 136);
      s += `<line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y - 22}" stroke="#64748B" stroke-width="2.5"/><circle class="blink" cx="${p.x}" cy="${p.y - 23}" r="3.5" fill="#F43F5E"/>`;
      s += g.box(.35, .55, .9, .12, 0, 40, "#0F172A", "#334155");
      const chart = [[.42, .67, 10], [.62, .67, 20], [.8, .67, 15], [1.18, .67, 33]].map(q => g.pt(q[0], q[1], q[2])).join(" ");
      return s + `<polyline points="${chart}" fill="none" stroke="#D7F34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    },
    9(g, c, wall) { // Cảng Logistics: nước, tàu, container, cẩu
      let s = g.poly([[-1.75, .35], [1.75, .35], [1.75, 1.75], [-1.75, 1.75]], "var(--water)");
      const cont = (x, y, z, col) => g.box(x, y, 1.05, .46, z, 20, col);
      s += cont(-1.45, -1.3, 0, c) + cont(-1.45, -.78, 0, "#F59E0B") + cont(-1.45, -1.3, 20, "#EF4444") + cont(-.25, -1.3, 0, "#10B981") + cont(-.25, -.78, 0, c) + cont(-.25, -1.3, 20, "#8B5CF6");
      s += g.box(1.15, -.35, .2, .2, 0, 92, "#FACC15") + g.box(1.17, -.33, .16, 1.55, 86, 7, "#FACC15");
      const h = g.at(1.25, 1.05, 86);
      s += `<line x1="${h.x}" y1="${h.y}" x2="${h.x}" y2="${h.y + 34}" stroke="#475569" stroke-width="1.8"/><rect x="${h.x - 9}" y="${h.y + 34}" width="18" height="11" rx="2" fill="#EF4444"/>`;
      s += `<g class="bob">` + g.box(-1.3, .8, 1.75, .55, 2, 13, "#1E3A5F", "#94A3B8") + g.box(-1.15, .9, .45, .35, 15, 18, "#F8FAFC") + g.box(-.55, .9, .7, .35, 15, 10, "#F97316") + `</g>`;
      return s;
    },
    10(g, c, wall) { // Sân khấu Lớn
      let s = g.box(-1.3, -1, 2.6, 2, 0, 12, "#3B2A5A", "#5B4384");
      s += g.box(-1.15, -.95, 2.3, .22, 12, 62, c);
      for (let i = 0; i < 6; i++) s += g.poly([[-1.05 + i * .38, -.72, 12], [-.93 + i * .38, -.72, 12], [-.93 + i * .38, -.72, 72], [-1.05 + i * .38, -.72, 72]], shade(c, -.18));
      s += g.box(-1.2, .65, .14, .14, 12, 74, "#94A3B8") + g.box(1.06, .65, .14, .14, 12, 74, "#94A3B8");
      s += g.box(-1.3, -.98, 2.6, 1.85, 86, 9, shade(c, .1));
      [[-.8, "#FDE047"], [.1, "#F9A8D4"], [.8, "#7DD3FC"]].forEach(([x, col], i) => {
        const t = g.at(x, .6, 86), b = g.at(x * .4, .1, 12);
        s += `<path class="beam" style="animation-delay:${i * .7}s" d="M${t.x},${t.y} L${b.x - 17},${b.y} L${b.x + 17},${b.y} Z" fill="${col}"/>`;
      });
      const p = g.at(0, .1, 36);
      return s + `<circle cx="${p.x}" cy="${p.y - 8}" r="7" fill="#FCD9B6"/><path d="M${p.x - 9},${p.y + 17} q9,-34 18,0 Z" fill="#D7F34A"/>`;
    }
  };

  function district(ch, m, isDark) {
    const [cx, cy] = SPOT[ch.no];
    const g = pen(cx, cy);
    const col = ch.color;
    const wall = isDark ? "#8F95C4" : "#FFF6E6";
    const H = P / 2 - 0.5; // nửa cạnh khu đất
    const tile = (r, z) => [[-r, -r, z], [r, -r, z], [r, r, z], [-r, r, z]];

    let plot = g.poly([[-H, H, 0], [H, H, 0], [H, H, -9], [-H, H, -9]], "var(--soil)") +
      g.poly([[H, -H, 0], [H, H, 0], [H, H, -9], [H, -H, -9]], "var(--soil2)") +
      g.poly(tile(H, 0), "var(--walk)", `class="plot-edge"`) +
      g.poly(tile(H - 0.14, 0), "var(--grass)") +
      g.poly(tile(1.45, 0), shade(col, isDark ? -0.45 : 0.72), `opacity=".9"`);

    const trees = g.tree(-1.75, -.3, .85) + g.tree(-.3, -1.78, .75) + g.tree(1.75, -1.45, .7) + g.tree(-1.72, 1.15, .7);

    /* cờ khi đã vững */
    let flag = "";
    if (m.isMastered) {
      const f = g.at(1.55, -.6, 0);
      flag = `<line x1="${f.x}" y1="${f.y}" x2="${f.x}" y2="${f.y - 60}" stroke="#475569" stroke-width="3"/>
        <path class="flag" d="M${f.x},${f.y - 60} l26,8 l-26,9 Z" fill="#D7F34A" stroke="#3F6212" stroke-width="1"/>`;
    }

    const name = `C${ch.no} · ${ch.short}`;
    const w = Math.max(118, name.length * 8.2 + 26);
    const label = `<g class="city-label" data-ch="${ch.no}" transform="translate(${cx}, ${cy + 60})" aria-hidden="true">
        <rect x="${-w / 2}" y="-15" width="${w}" height="34" rx="12" fill="var(--surface)" stroke="${col}" stroke-width="2"/>
        <text text-anchor="middle" y="1" font-size="13.5" font-weight="800" fill="var(--ink)">${App.UI.esc(name)}</text>
        <rect x="${-w / 2 + 14}" y="8" width="${w - 58}" height="5" rx="2.5" fill="var(--border)"/>
        <rect x="${-w / 2 + 14}" y="8" width="${((w - 58) * m.pct / 100).toFixed(1)}" height="5" rx="2.5" fill="${col}"/>
        <text x="${w / 2 - 12}" y="14" text-anchor="end" font-size="11" font-weight="800" fill="var(--ink)">${m.pct}%</text>
      </g>`;

    const body = `<g class="district-g ${m.isMastered ? "is-mastered" : ""}" data-ch="${ch.no}" style="--dcol:${col}"
        tabindex="0" role="button" aria-label="Chương ${ch.no}: ${App.UI.esc(ch.short)}, mức vững ${m.pct}%">
        ${plot}
        <g class="lift">${trees}<g transform="translate(${cx},${cy}) scale(.86) translate(${-cx},${-cy})">${BUILD[ch.no](g, col, wall)}</g>${flag}</g>
      </g>`;
    return { body, label };
  }

  /* Mặt đất, đường lưới isometric và xe chạy */
  function ground(animate) {
    const g = pen(500, 0);
    let s = `<rect x="0" y="-70" width="1000" height="580" fill="var(--road)"/>`;
    /* khu xanh đệm ở rìa (những ô lưới không có quận) */
    const used = new Set(Object.values(SPOT).map(p => p.join(",")));
    for (let i = -3; i < 8; i++) {
      for (let j = -3; j < 8; j++) {
        const sx = 500 + (i - j) * P * TW, sy = (i + j + 1) * P * TH;
        if (sx < -200 || sx > 1200 || sy < -100 || sy > 600 || used.has(sx + "," + sy)) continue;
        const t = pen(sx, sy), H = P / 2 - 0.5;
        s += t.poly([[-H, -H], [H, -H], [H, H], [-H, H]], "var(--walk)") + t.poly([[-H + .14, -H + .14], [H - .14, -H + .14], [H - .14, H - .14], [-H + .14, H - .14]], "var(--grass2)");
        [[-1, -.6], [.4, -1.2], [-.3, .7], [1.1, .3], [-1.4, 1]].forEach((q, n) => { s += t.tree(q[0], q[1], .75 + (n % 3) * .12); });
      }
    }
    /* vạch giữa đường */
    for (let k = -4; k <= 9; k++) {
      s += `<line x1="${g.at(k * P, -20).x}" y1="${g.at(k * P, -20).y}" x2="${g.at(k * P, 40).x}" y2="${g.at(k * P, 40).y}" class="lane"/>`;
      s += `<line x1="${g.at(-20, k * P).x}" y1="${g.at(-20, k * P).y}" x2="${g.at(40, k * P).x}" y2="${g.at(40, k * P).y}" class="lane"/>`;
    }
    if (animate) {
      const car = (x1, y1, x2, y2, col, dur, begin) => {
        const a = g.at(x1, y1), b = g.at(x2, y2);
        const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        return `<g><animateMotion dur="${dur}s" begin="-${begin}s" repeatCount="indefinite" path="M${a.x},${a.y} L${b.x},${b.y}"/>
          <g transform="rotate(${ang})"><rect x="-13" y="-7" width="26" height="13" rx="5" fill="${col}"/><rect x="-4" y="-5" width="11" height="9" rx="3" fill="#E0F2FE"/></g></g>`;
      };
      s += car(5, -6, 5, 22, "#EF4444", 17, 3) + car(20, 5, -8, 5, "#3B82F6", 19, 9) + car(10, -2, 10, 24, "#F59E0B", 15, 6) + car(24, 10, -6, 10, "#10B981", 21, 2) + car(-6, 15, 22, 15, "#8B5CF6", 18, 11);
    }
    return s;
  }

  function sky(isDark) {
    const cloud = (x, y, k, d) => `<g class="cloud" style="animation-duration:${d}s"><g transform="translate(${x},${y}) scale(${k})" fill="#fff" opacity="${isDark ? .16 : .85}">
      <ellipse cx="0" cy="0" rx="30" ry="13"/><ellipse cx="18" cy="-8" rx="20" ry="13"/><ellipse cx="34" cy="2" rx="22" ry="11"/></g></g>`;
    return cloud(150, -30, 1, 34) + cloud(580, -42, .8, 46) + cloud(760, 8, .7, 40) +
      (isDark ? `<circle cx="330" cy="-36" r="18" fill="#FFE8A3"/>` : `<circle cx="330" cy="-36" r="20" fill="#FDE047"/><circle cx="330" cy="-36" r="29" fill="#FDE047" opacity=".25"/>`);
  }

  function render(container) {
    const isDark = document.documentElement.dataset.theme === "dark";
    const animate = !App.UI.isReducedMotion();

    /* vẽ từ xa tới gần để công trình phía trước che phía sau */
    const order = MKT.chapters.slice().sort((a, b) => SPOT[a.no][1] - SPOT[b.no][1]);
    const parts = order.map(ch => district(ch, App.Store.getChapterMastery(ch.no), isDark));

    const mobileChips = MKT.chapters.map(ch => {
      const m = App.Store.getChapterMastery(ch.no);
      return `<a class="chip chip-ch" style="--ch:${ch.color}" href="#/ch/${ch.no}">
        <span class="dot"></span>C${ch.no} ${App.UI.esc(ch.short)} <strong>${m.pct}%</strong>
      </a>`;
    }).join("");

    container.innerHTML = `
      <div class="city-wrap city3d">
        <div class="city-scroll">
          <svg class="city-svg" viewBox="0 -70 1000 565" role="group" aria-label="Thành phố Marketing gồm 10 quận tương ứng 10 chương">
            ${ground(animate)}
            ${parts.map(x => x.body).join("")}
            ${sky(isDark)}
            ${parts.map(x => x.label).join("")}
          </svg>
        </div>
        <div class="city-hint">👉 Vuốt ngang để dạo quanh thành phố</div>
        <div class="city-tooltip" id="city-tip" hidden></div>
        <div class="city-mobile-bar">${mobileChips}</div>
      </div>`;

    const wrap = container.querySelector(".city-wrap");
    const tip = container.querySelector("#city-tip");

    function showTip(g) {
      const no = Number(g.dataset.ch);
      const ch = MKT.chapters.find(c => c.no === no);
      const m = App.Store.getChapterMastery(no);
      tip.innerHTML = `
        <div class="row-between" style="--ch:${ch.color};margin-bottom:6px">
          <span class="chip chip-ch"><span class="dot"></span>Chương ${ch.no}</span>
          <strong>${m.pct}%</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:2px">${ch.icon} ${App.UI.esc(ch.district)}</div>
        <div class="soft" style="font-size:0.8rem;margin-bottom:8px">${App.UI.esc(ch.title)}</div>
        <div class="soft" style="font-size:0.75rem;margin-bottom:10px">Thẻ vững: ${m.cardsStrong}/${m.cardsTotal} · Quiz: ${m.quizCount ? m.quizAcc + "%" : "chưa làm"}</div>
        <a class="btn btn-ch btn-sm" style="--ch:${ch.color};width:100%" href="#/ch/${ch.no}">Vào học →</a>`;
      tip.hidden = false;

      const wr = wrap.getBoundingClientRect();
      const lr = wrap.querySelector(`.city-label[data-ch="${no}"]`).getBoundingClientRect();
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      /* đặt cạnh nhãn để không che công trình đang xem */
      let left = lr.right - wr.left + 10;
      if (left + tw > wr.width - 8) left = lr.left - wr.left - tw - 10;
      left = Math.max(8, left);
      const top = Math.min(lr.bottom - wr.top - th, wr.height - th - 8);
      tip.style.left = left + "px";
      tip.style.top = Math.max(8, top) + "px";
    }

    container.querySelectorAll(".district-g").forEach(g => {
      g.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") showTip(g); });
      g.addEventListener("focus", () => { if (g.matches(":focus-visible")) showTip(g); });
      g.addEventListener("click", () => App.Router.go("#/ch/" + g.dataset.ch));
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); App.Router.go("#/ch/" + g.dataset.ch); }
      });
    });
    /* nhãn nằm lớp trên cùng: bấm/rê vào nhãn cũng như vào công trình */
    container.querySelectorAll(".city-label").forEach(l => {
      const g = container.querySelector(`.district-g[data-ch="${l.dataset.ch}"]`);
      l.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { g.classList.add("is-hover"); showTip(g); } });
      l.addEventListener("pointerleave", () => g.classList.remove("is-hover"));
      l.addEventListener("click", () => App.Router.go("#/ch/" + l.dataset.ch));
    });
    wrap.addEventListener("pointerleave", () => { tip.hidden = true; });
  }

  App.City = { render };
})(window.App);
