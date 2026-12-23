/* calc.js — Phòng tính toán (Ch8): formulas, step-by-step calculator, SVG chart, g1–g4 generators */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;

  const PRESETS = {
    S1: { label: "E3-S1 · ThermoGo 500ml", P: 289000, Q: 2000, vc: 170000, FC: 100000000, mode: "profit" },
    S2: { label: "E3-S2 · FamilyKeep 1,5L", P0: 450000, P1: 405000, Q0: 1000, Q1: 1250, mode: "edp" },
    S3: { label: "E3-S3 · TitanPro 750ml", P: 1290000, Q: 500, vc: 700000, FC: 150000000, mode: "profit" },
    W1: { label: "Ví dụ chuẩn (worked #1)", P: 350000, Q: 2000, vc: 200000, FC: 120000000, mode: "profit" }
  };

  function fmtVND(n) {
    const sign = n < 0 ? "−" : "";
    return sign + Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function fmtNum(n, digits = 2) {
    const sign = n < 0 ? "−" : "";
    const abs = Math.abs(n).toFixed(digits).replace(".", ",");
    return sign + abs;
  }

  function fmtPct(n) { return fmtNum(n, 2) + "%"; }

  function parseVNNum(raw) {
    let s = String(raw || "").trim().replace(/[−–]/g, "-").replace(/đ|%|vnd/gi, "").replace(/\s+/g, "");
    if (!s) return NaN;
    if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    else s = s.replace(",", ".");
    return Number(s);
  }

  function computeProfit({ P, Q, vc, FC }) {
    const rev = P * Q;
    const VC = vc * Q;
    const TC = FC + VC;
    const profit = rev - TC;
    const margin = rev > 0 ? (profit / rev) * 100 : 0;
    const unitCost = Q > 0 ? TC / Q : 0;
    const bep = P > vc ? FC / (P - vc) : Infinity;
    return { rev, VC, TC, profit, margin, unitCost, bep };
  }

  function computeEdp({ P0, P1, Q0, Q1 }) {
    const dP = ((P1 - P0) / P0) * 100;
    const dQ = ((Q1 - Q0) / Q0) * 100;
    const edp = dP !== 0 ? dQ / dP : NaN;
    const rev0 = P0 * Q0;
    const rev1 = P1 * Q1;
    const elastic = Math.abs(edp) > 1;
    return { dP, dQ, edp, rev0, rev1, elastic };
  }

  function computeQD({ n, q, p }) { return n * q * p; }

  function randStep(min, max, step) {
    const count = Math.floor((max - min) / step);
    return min + Math.floor(Math.random() * (count + 1)) * step;
  }

  function generateProblem(gid) {
    if (gid === "g1") {
      const P = randStep(150000, 1200000, 10000);
      const Q = randStep(500, 5000, 100);
      const vc = Math.round((P * (0.35 + Math.random() * 0.35)) / 5000) * 5000;
      const FC = randStep(30000000, 300000000, 5000000);
      const r = computeProfit({ P, Q, vc, FC });
      return {
        gid, title: "Doanh thu & biên lợi nhuận",
        prompt: `Bán Q = ${Q.toLocaleString("vi-VN")} sp với giá P = ${fmtVND(P)}, chi phí biến đổi ${fmtVND(vc)}/sp, FC = ${fmtVND(FC)}.`,
        fields: [
          { k: "rev", label: "Doanh thu (đ)", ans: r.rev, tol: 1000, disp: fmtVND(r.rev) },
          { k: "TC", label: "Tổng chi phí TC (đ)", ans: r.TC, tol: 1000, disp: fmtVND(r.TC) },
          { k: "profit", label: "Lợi nhuận (đ)", ans: r.profit, tol: 1000, disp: fmtVND(r.profit) },
          { k: "margin", label: "Biên lợi nhuận (%)", ans: r.margin, tol: 0.15, disp: fmtPct(r.margin) }
        ],
        steps: [
          `DT = P × Q = ${fmtVND(P)} × ${Q} = ${fmtVND(r.rev)}`,
          `TC = FC + vc×Q = ${fmtVND(FC)} + ${fmtVND(vc)}×${Q} = ${fmtVND(r.TC)}`,
          `LN = DT − TC = ${fmtVND(r.profit)}`,
          `Biên LN = LN / DT × 100 = ${fmtPct(r.margin)}`
        ]
      };
    }
    if (gid === "g2") {
      const Q = randStep(500, 4000, 100);
      const vc = randStep(80000, 400000, 10000);
      const FC = randStep(30000000, 250000000, 5000000);
      const TC = FC + vc * Q;
      const unitCost = TC / Q;
      const targetPrice = unitCost * 1.25;
      return {
        gid, title: "Tổng chi phí & giá thành đơn vị",
        prompt: `FC = ${fmtVND(FC)}, biến đổi ${fmtVND(vc)}/sp, sản lượng Q = ${Q.toLocaleString("vi-VN")} sp.`,
        fields: [
          { k: "TC", label: "Tổng chi phí TC (đ)", ans: TC, tol: 1000, disp: fmtVND(TC) },
          { k: "unit", label: "Giá thành đơn vị (đ)", ans: unitCost, tol: 500, disp: fmtVND(unitCost) },
          { k: "price25", label: "Giá bán lãi 25% trên giá thành (đ)", ans: targetPrice, tol: 500, disp: fmtVND(targetPrice) }
        ],
        steps: [
          `TC = ${fmtVND(FC)} + ${fmtVND(vc)} × ${Q} = ${fmtVND(TC)}`,
          `Giá thành đv = TC / Q = ${fmtVND(unitCost)}`,
          `Giá dự kiến (lãi 25%) = ${fmtVND(unitCost)} × 1,25 = ${fmtVND(targetPrice)}`
        ]
      };
    }
    if (gid === "g3") {
      const P0 = randStep(200000, 1000000, 20000);
      const dP = UI.shuffle([-20, -15, -10, -5, 5, 10, 15, 20])[0];
      const sign = dP > 0 ? -1 : 1;
      const dQ = sign * randStep(5, 40, 5);
      const Q0 = randStep(800, 3000, 100);
      const P1 = Math.round(P0 * (1 + dP / 100));
      const Q1 = Math.round(Q0 * (1 + dQ / 100));
      const r = computeEdp({ P0, P1, Q0, Q1 });
      return {
        gid, title: "Hệ số co dãn Edp",
        prompt: `Giá đổi ${fmtVND(P0)} → ${fmtVND(P1)} (${dP > 0 ? "+" : ""}${dP}%), lượng đổi ${Q0} → ${Q1} (${dQ > 0 ? "+" : ""}${dQ}%).`,
        fields: [
          { k: "edp", label: "Hệ số Edp (vd −2,5)", ans: r.edp, tol: 0.08, disp: fmtNum(r.edp, 2) },
          { k: "rev1", label: "Doanh thu mới (đ)", ans: r.rev1, tol: 5000, disp: fmtVND(r.rev1) }
        ],
        steps: [
          `%ΔP = ${fmtPct(r.dP)} · %ΔQ = ${fmtPct(r.dQ)}`,
          `Edp = %ΔQ / %ΔP = ${fmtNum(r.edp, 2)} → |Edp| ${r.elastic ? "> 1 (cầu CO DÃN)" : "< 1 (KÉM co dãn)"}`,
          `DT trước = ${fmtVND(r.rev0)} → DT sau = ${fmtVND(r.rev1)}`
        ]
      };
    }
    const n = randStep(5000, 80000, 1000);
    const q = randStep(1, 5, 1);
    const p = randStep(150000, 800000, 10000);
    const qd = computeQD({ n, q, p });
    return {
      gid: "g4", title: "Tổng cầu thị trường Q_D = n × q × p",
      prompt: `Thị trường có n = ${n.toLocaleString("vi-VN")} KH tiềm năng, mua TB q = ${q} sp/năm, giá p = ${fmtVND(p)}.`,
      fields: [{ k: "qd", label: "Q_D (đ)", ans: qd, tol: 10000, disp: fmtVND(qd) }],
      steps: [`Q_D = ${n.toLocaleString("vi-VN")} × ${q} × ${fmtVND(p)} = ${fmtVND(qd)}`]
    };
  }

  function profitChartSVG(r) {
    const maxV = Math.max(r.rev, r.TC, 1);
    const wRev = Math.round((r.rev / maxV) * 260);
    const wTC = Math.round((r.TC / maxV) * 260);
    const wProf = Math.round((Math.abs(r.profit) / maxV) * 260);
    return `<svg viewBox="0 0 420 132" width="100%" aria-label="Biểu đồ doanh thu, tổng chi phí và lợi nhuận">
      <text x="0" y="26" font-size="12" font-weight="700" fill="var(--ink)">Doanh thu</text>
      <rect x="92" y="10" width="${Math.max(4, wRev)}" height="24" rx="6" fill="#3B82F6"/>
      <text x="${98 + Math.max(4, wRev)}" y="26" font-size="11" font-family="var(--font-mono)" fill="var(--ink)">${Math.round(r.rev / 1e6)}tr</text>

      <text x="0" y="68" font-size="12" font-weight="700" fill="var(--ink)">Tổng CP (TC)</text>
      <rect x="92" y="52" width="${Math.max(4, wTC)}" height="24" rx="6" fill="#F5A524"/>
      <text x="${98 + Math.max(4, wTC)}" y="68" font-size="11" font-family="var(--font-mono)" fill="var(--ink)">${Math.round(r.TC / 1e6)}tr</text>

      <text x="0" y="110" font-size="12" font-weight="700" fill="var(--ink)">${r.profit >= 0 ? "Lợi nhuận" : "Lỗ"}</text>
      <rect x="92" y="94" width="${Math.max(4, wProf)}" height="24" rx="6" fill="${r.profit >= 0 ? "#12B886" : "#F43F5E"}"/>
      <text x="${98 + Math.max(4, wProf)}" y="110" font-size="11" font-family="var(--font-mono)" fill="var(--ink)">${Math.round(r.profit / 1e6)}tr</text>
    </svg>`;
  }

  function render(container, scenarioParam) {
    const calcData = MKT.essays.calc;
    let pKey = scenarioParam && PRESETS[scenarioParam] ? scenarioParam : "W1";
    let mode = PRESETS[pKey].mode;
    let st = Object.assign({ P: 350000, Q: 2000, vc: 200000, FC: 120000000, P0: 350000, P1: 315000, Q0: 2000, Q1: 2600 }, PRESETS[pKey]);
    let tab = "calc";
    let curProb = null;
    let drillOk = 0, drillTotal = 0;

    function draw() {
      container.innerHTML = `<div class="stack-lg view-enter">
        <div class="row-between">
          <div>
            <h1>Phòng tính toán (Chương 8)</h1>
            <p class="muted">Hiển thị <strong>công thức → thay số → kết quả</strong> đúng chuẩn trình bày bài thi.</p>
          </div>
          <div class="row">
            <button class="btn btn-sm ${tab === "calc" ? "btn-primary" : ""}" data-ct="calc">Máy tính tương tác</button>
            <button class="btn btn-sm ${tab === "drill" ? "btn-primary" : ""}" data-ct="drill">Luyện đề g1–g4</button>
            <button class="btn btn-sm ${tab === "worked" ? "btn-primary" : ""}" data-ct="worked">Bài mẫu (3)</button>
          </div>
        </div>

        <div class="card stack">
          <strong style="font-size:0.86rem">Bảng công thức (bấm để chép nhanh):</strong>
          <div class="formula-grid">
            ${calcData.formulas.map(f => `<button type="button" class="formula-chip" data-cp="${UI.esc(f.f)}">
              <div style="font-size:0.74rem;color:var(--ink-soft);font-weight:700">${UI.esc(f.name)} ${f.src === "ngoai" ? "· ngoài slide" : ""}</div>
              <div class="mono" style="font-size:0.84rem">${UI.esc(f.f)}</div>
            </button>`).join("")}
          </div>
        </div>

        <div id="calc-body"></div>
      </div>`;

      container.querySelectorAll("[data-ct]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.ct; if (tab === "drill" && !curProb) curProb = generateProblem("g1"); draw(); }));
      container.querySelectorAll("[data-cp]").forEach(b => b.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.cp).catch(() => {});
        UI.toast("Đã chép: " + b.dataset.cp);
      }));

      const body = container.querySelector("#calc-body");
      if (tab === "calc") {
        body.innerHTML = `<div class="stack">
          <div class="row">
            <span class="soft" style="font-size:0.84rem;font-weight:700">Nạp nhanh kịch bản:</span>
            ${Object.keys(PRESETS).map(k => `<button class="btn btn-sm ${pKey === k ? "btn-primary" : ""}" data-pk="${k}">${UI.esc(PRESETS[k].label)}</button>`).join("")}
            <button class="btn btn-sm ${mode === "profit" ? "btn-ch" : ""}" data-md="profit">DT / LN / Hoà vốn</button>
            <button class="btn btn-sm ${mode === "edp" ? "btn-ch" : ""}" data-md="edp">Co dãn Edp</button>
          </div>
          <div class="calc-grid">
            <div class="card stack" id="calc-inputs"></div>
            <div class="card stack" id="calc-out"></div>
          </div>
        </div>`;

        body.querySelectorAll("[data-pk]").forEach(b => b.addEventListener("click", () => {
          pKey = b.dataset.pk; mode = PRESETS[pKey].mode; Object.assign(st, PRESETS[pKey]); draw();
        }));
        body.querySelectorAll("[data-md]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.md; draw(); }));

        const inp = body.querySelector("#calc-inputs");
        const out = body.querySelector("#calc-out");

        function updateOut() {
          if (mode === "profit") {
            const r = computeProfit(st);
            out.innerHTML = `<h3>Lời giải từng bước</h3>
              <div class="step-list">
                <div class="step-row">DT = P × Q = ${fmtVND(st.P)} × ${st.Q} = <strong>${fmtVND(r.rev)}</strong></div>
                <div class="step-row">VC = vc × Q = ${fmtVND(st.vc)} × ${st.Q} = <strong>${fmtVND(r.VC)}</strong></div>
                <div class="step-row">TC = FC + VC = ${fmtVND(st.FC)} + ${fmtVND(r.VC)} = <strong>${fmtVND(r.TC)}</strong></div>
                <div class="step-row is-highlight">Lợi nhuận = DT − TC = ${fmtVND(r.profit)}</div>
                <div class="step-row is-highlight">Biên LN = LN / DT × 100 = ${fmtPct(r.margin)}</div>
                <div class="step-row">Giá thành đv = TC / Q = <strong>${fmtVND(r.unitCost)}</strong></div>
                <div class="step-row">Hoà vốn = FC / (P − vc) = <strong>${isFinite(r.bep) ? Math.ceil(r.bep) + " sp" : "Không hoà vốn (P ≤ vc)"}</strong></div>
              </div>
              ${profitChartSVG(r)}`;
          } else {
            const r = computeEdp(st);
            out.innerHTML = `<h3>Lời giải từng bước (Edp)</h3>
              <div class="step-list">
                <div class="step-row">%ΔP = (${fmtVND(st.P1)} − ${fmtVND(st.P0)}) / ${fmtVND(st.P0)} = <strong>${fmtPct(r.dP)}</strong></div>
                <div class="step-row">%ΔQ = (${st.Q1} − ${st.Q0}) / ${st.Q0} = <strong>${fmtPct(r.dQ)}</strong></div>
                <div class="step-row is-highlight">Edp = %ΔQ / %ΔP = ${isNaN(r.edp) ? "—" : fmtNum(r.edp, 2)} → |Edp| ${r.elastic ? "> 1 (cầu CO DÃN)" : "< 1 (KÉM co dãn)"}</div>
                <div class="step-row">DT trước = ${fmtVND(r.rev0)} → DT sau = <strong>${fmtVND(r.rev1)}</strong> (${r.rev1 >= r.rev0 ? "↑" : "↓"} ${fmtPct((r.rev1 - r.rev0) / r.rev0 * 100)})</div>
              </div>
              <p class="soft" style="font-size:0.86rem">Lưu ý: doanh thu tăng ≠ lợi nhuận tăng — nhớ tính lại TC khi Q đổi!</p>`;
          }
        }

        if (mode === "profit") {
          inp.innerHTML = `<h3>Thông số đầu vào</h3>
            <label class="calc-field"><span>Giá bán P (đ)</span><input type="number" data-f="P" value="${st.P}" step="10000"/><input type="range" data-f="P" min="50000" max="2000000" step="10000" value="${st.P}"/></label>
            <label class="calc-field"><span>Sản lượng Q (sp)</span><input type="number" data-f="Q" value="${st.Q}" step="100"/><input type="range" data-f="Q" min="100" max="6000" step="100" value="${st.Q}"/></label>
            <label class="calc-field"><span>Chi phí biến đổi/sp (vc)</span><input type="number" data-f="vc" value="${st.vc}" step="5000"/></label>
            <label class="calc-field"><span>Chi phí cố định FC (đ)</span><input type="number" data-f="FC" value="${st.FC}" step="5000000"/></label>`;
        } else {
          inp.innerHTML = `<h3>Thông số giá &amp; lượng</h3>
            <label class="calc-field"><span>Giá ban đầu P0 (đ)</span><input type="number" data-f="P0" value="${st.P0}" step="5000"/></label>
            <label class="calc-field"><span>Giá mới P1 (đ)</span><input type="number" data-f="P1" value="${st.P1}" step="5000"/></label>
            <label class="calc-field"><span>Lượng ban đầu Q0</span><input type="number" data-f="Q0" value="${st.Q0}" step="50"/></label>
            <label class="calc-field"><span>Lượng mới Q1</span><input type="number" data-f="Q1" value="${st.Q1}" step="50"/></label>`;
        }
        inp.querySelectorAll("[data-f]").forEach(el => el.addEventListener("input", () => {
          st[el.dataset.f] = Number(el.value) || 0;
          inp.querySelectorAll(`[data-f="${el.dataset.f}"]`).forEach(other => { if (other !== el) other.value = el.value; });
          updateOut();
        }));
        updateOut();
      } else if (tab === "drill") {
        body.innerHTML = `<div class="card stack">
          <div class="row-between">
            <div class="row">
              ${calcData.generators.map(g => `<button class="btn btn-sm ${curProb && curProb.gid === g.id ? "btn-primary" : ""}" data-gen="${g.id}">${g.id.toUpperCase()} · ${UI.esc(g.name)}</button>`).join("")}
            </div>
            <span class="chip chip-success">Đúng: ${drillOk}/${drillTotal}</span>
          </div>
          <h3>${UI.esc(curProb.title)}</h3>
          <p>${UI.esc(curProb.prompt)}</p>
          <div class="calc-grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
            ${curProb.fields.map(f => `<label class="calc-field"><span>${UI.esc(f.label)}</span><input type="text" data-ans="${f.k}" placeholder="Nhập số..."/></label>`).join("")}
          </div>
          <div class="row">
            <button class="btn btn-primary" id="dr-check">Chấm bài</button>
            <button class="btn" id="dr-next">Sinh bài mới</button>
          </div>
          <div id="dr-fb"></div>
        </div>`;
        body.querySelectorAll("[data-gen]").forEach(b => b.addEventListener("click", () => { curProb = generateProblem(b.dataset.gen); draw(); }));
        body.querySelector("#dr-next").addEventListener("click", () => { curProb = generateProblem(curProb.gid); draw(); });
        body.querySelector("#dr-check").addEventListener("click", () => {
          let allOk = true;
          const rows = curProb.fields.map(f => {
            const val = parseVNNum(body.querySelector(`[data-ans="${f.k}"]`).value);
            const ok = isFinite(val) && Math.abs(val - f.ans) <= f.tol;
            if (!ok) allOk = false;
            return `<div class="step-row ${ok ? "is-highlight" : ""}">${ok ? "✔" : "✘"} ${UI.esc(f.label)}: chuẩn <strong>${f.disp}</strong></div>`;
          }).join("");
          drillTotal++; if (allOk) { drillOk++; App.Store.addXP(12); UI.confetti(); }
          body.querySelector("#dr-fb").innerHTML = `<div class="stack" style="gap:6px">${rows}
            <div class="explain-box"><strong>Các bước giải:</strong><div class="step-list" style="margin-top:6px">${curProb.steps.map(s => `<div class="step-row">${UI.esc(s)}</div>`).join("")}</div></div></div>`;
        });
      } else {
        body.innerHTML = `<div class="stack">${calcData.worked.map(w => `<div class="card stack">
          <h3>${UI.esc(w.title)}</h3>
          <div class="soft">${UI.esc(w.given)}</div>
          <div class="step-list">${w.steps.map(s => `<div class="step-row">${UI.esc(s)}</div>`).join("")}</div>
        </div>`).join("")}</div>`;
      }
    }

    draw();
  }

  App.Calc = { render, fmtVND, fmtNum, fmtPct, parseVNNum, computeProfit, computeEdp, computeQD, generateProblem, PRESETS };
})(window.App);
