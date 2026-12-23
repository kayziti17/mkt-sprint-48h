/* mock.js — Thi thử: Đề 2026 (20q = 2/ch, 12'), Đề 2023 (30q), Toàn phần 60' (12'/14'/14'/16'/4') */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const LETTERS = ["A", "B", "C", "D"];
  let clockId = null;

  function clearClock() {
    if (clockId) { clearInterval(clockId); clockId = null; }
  }

  function fmt(sec) {
    const neg = sec < 0;
    const a = Math.abs(sec);
    return (neg ? "−" : "") + String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0");
  }

  function renderHub(container) {
    clearClock();
    const exams = (App.Store.get().exams || []).slice(-5).reverse();
    container.innerHTML = `<div class="stack-lg view-enter">
      <div>
        <h1>Phòng thi thử (mô phỏng đề thật 60')</h1>
        <p class="muted">Cấu trúc đã chốt: <strong>20 trắc nghiệm (4đ · 0,2đ/câu) + 3 tự luận (6đ · ~2đ/câu) · 60 phút</strong>.</p>
      </div>
      <div class="essay-grid">
        <div class="card card-interactive essay-card" style="--ch:var(--primary)">
          <span class="chip chip-primary">12 phút · 20 câu · độ khó như đề thật</span>
          <h3>Trắc nghiệm theo đề kỳ trước</h3>
          <p class="soft" style="flex:1">1 đề thật và 3 đề luyện cùng dạng.</p>
          <div class="row">${(MKT.deThat || []).map(d => `<button class="btn btn-sm ${d.id === "hk" ? "btn-primary" : ""}" data-mk="de:${d.id}">${UI.esc(d.name)}</button>`).join("")}</div>
        </div>
        <div class="card card-interactive essay-card" style="--ch:#6366F1">
          <span class="chip">30 câu · lvl=de23</span>
          <h3>Đề 2023 (Ôn nhanh)</h3>
          <p class="soft" style="flex:1">30 câu trắc nghiệm trích từ ngân hàng đề cũ 2023 để rèn phản xạ "NGOẠI TRỪ".</p>
          <button class="btn" data-mk="d2023">Bắt đầu Đề 2023 →</button>
        </div>
        <div class="card card-interactive essay-card" style="--ch:#F43F5E;grid-column:1 / -1">
          <span class="chip chip-lime">⏱ ĐÚNG NHƯ ĐỀ THẬT · 60 PHÚT</span>
          <h3>Thi thử Toàn phần (20 TN + E1 · E2 · E3)</h3>
          <p class="soft">Time-box từng phần: <strong>TN 12' · TL1 14' · TL2 14' · TL3 16' · Soát 4'</strong> (cảnh báo khi quá giờ, không tự khoá). Nộp xong tự chấm rubric 3 tự luận &amp; tính tổng điểm /10.</p>
          <div class="row"><button class="btn btn-cta" data-mk="full60">▶ Đề trên lớp (Chao Xian · bể bơi · bình)</button>
          <button class="btn" data-mk="full60hk">▶ Đề kỳ trước (kem · bánh canh · máy hút bụi)</button></div>
        </div>
      </div>

      ${exams.length ? `<div class="card stack">
        <h3>Xu hướng 5 lần thi thử gần nhất</h3>
        <div class="mk-table-wrap"><table class="mk-table"><thead><tr><th>Chế độ</th><th>TN</th><th>TL (%)</th><th>Tổng /10</th><th>Ngày</th></tr></thead>
        <tbody>${exams.map(e => `<tr>
          <td><strong>${UI.esc(e.label || e.mode)}</strong></td>
          <td>${e.mcqOk}/${e.mcqTotal} (${(e.mcqOk * 0.2).toFixed(1)}đ)</td>
          <td>${e.essayPct != null ? e.essayPct + "%" : "—"}</td>
          <td><strong>${e.total10 != null ? e.total10.toFixed(1) : "—"}</strong></td>
          <td class="soft" style="font-size:0.8rem">${new Date(e.at).toLocaleString("vi-VN")}</td>
        </tr>`).join("")}</tbody></table></div>
      </div>` : ""}
    </div>`;

    container.querySelectorAll("[data-mk]").forEach(b => b.addEventListener("click", () => {
      const set = (MKT.deThat || []).find(d => "de:" + d.id === b.dataset.mk);
      if (set) runMcqMock(container, set.id, set.name, App.Quiz.buildPool("de:" + set.id), 12);
      else if (b.dataset.mk === "d2023") runMcqMock(container, "d2023", "Đề 2023 (30 câu)", UI.shuffle(MKT.questions.filter(q => q.lvl === "de23")).slice(0, 30), 20);
      else runFull60(container, b.dataset.mk === "full60hk");
    }));
  }

  function runMcqMock(container, mode, label, rawQs, mins) {
    clearClock();
    const qs = rawQs.map(q => ({ q, opts: App.Quiz.prepareOptions(q), picked: null }));
    let sec = mins * 60;

    function submit() {
      clearClock();
      let ok = 0; const byCh = {};
      qs.forEach(it => {
        const right = it.picked !== null && it.opts[it.picked].origIdx === it.q.answer;
        if (right) ok++;
        if (!byCh[it.q.ch]) byCh[it.q.ch] = { ok: 0, total: 0 };
        byCh[it.q.ch].total++; if (right) byCh[it.q.ch].ok++;
        App.Store.recordQuizAttempt(it.q, right, "mid");
      });
      const mcq4 = ok / qs.length * 4;
      const est10 = mcq4 + 5.4;
      App.Store.get().exams.push({ mode, label, mcqOk: ok, mcqTotal: qs.length, essayPct: null, total10: null, at: Date.now() });
      App.Store.saveNow();
      if (ok / qs.length >= 0.9) UI.confetti();

      const wrongs = qs.filter(it => !(it.picked !== null && it.opts[it.picked].origIdx === it.q.answer));
      container.innerHTML = `<div class="stack view-enter">
        <div class="card" style="text-align:center">
          <span class="chip chip-lime">${UI.esc(label)}</span>
          <h1 style="margin:8px 0">${ok}/${qs.length} đúng · ${mcq4.toFixed(2)}/4,0đ</h1>
          <p class="muted">Nếu tự luận đạt 90% (5,4/6đ) → tổng dự kiến <strong>≈ ${est10.toFixed(1)}/10</strong></p>
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn btn-primary" id="mk-hub">← Về Phòng thi thử</button>
            <a class="btn" href="#/errors">Mở Sổ lỗi</a>
          </div>
        </div>
        <div class="card"><h3>Theo chương</h3>
          <div class="mk-table-wrap"><table class="mk-table"><thead><tr><th>Chương</th><th>Đúng/Tổng</th></tr></thead>
          <tbody>${Object.keys(byCh).sort((a, b) => Number(a) - Number(b)).map(c => `<tr><td>Chương ${c}</td><td><strong>${byCh[c].ok}/${byCh[c].total}</strong></td></tr>`).join("")}</tbody></table></div>
        </div>
        ${wrongs.length ? `<div class="card stack"><h3>Câu sai (${wrongs.length})</h3>
          ${wrongs.map(w => `<div style="padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--bg)">
            <strong>[C${w.q.ch}]</strong> ${UI.inline(w.q.q)}<br/>
            <span class="soft" style="font-size:0.88rem"><strong>Đúng:</strong> ${UI.inline(w.q.options[w.q.answer])} — ${UI.inline(w.q.why)}</span>
          </div>`).join("")}
        </div>` : ""}
      </div>`;
      container.querySelector("#mk-hub").addEventListener("click", () => renderHub(container));
    }

    function draw() {
      const done = qs.filter(x => x.picked !== null).length;
      container.innerHTML = `<div class="stack view-enter">
        <div class="sticky-timer-bar">
          <div class="row"><span class="timer-pill ${sec < 0 ? "is-over" : ""}" id="mk-t">⏱ ${fmt(sec)}</span><strong>${done}/${qs.length} câu</strong></div>
          <div class="row"><button class="btn btn-primary btn-sm" id="mk-sub">Nộp bài</button><button class="btn btn-ghost btn-sm" id="mk-exit">Thoát</button></div>
        </div>
        ${qs.map((it, qi) => `<div class="card stack" style="gap:8px">
          <span class="chip">Câu ${qi + 1} · Chương ${it.q.ch}</span>
          <div style="font-weight:700">${UI.inline(it.q.q)}</div>
          <div class="stack" style="gap:6px">${it.opts.map((o, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}"
            style="${it.picked === oi ? "border-color:var(--primary);background:var(--primary-soft)" : ""}">
            <span class="opt-letter">${LETTERS[oi]}</span><span style="flex:1;padding-top:3px">${UI.inline(o.text)}</span></button>`).join("")}</div>
        </div>`).join("")}
      </div>`;
      container.querySelectorAll("[data-qi]").forEach(b => b.addEventListener("click", () => { qs[Number(b.dataset.qi)].picked = Number(b.dataset.oi); draw(); }));
      container.querySelector("#mk-sub").addEventListener("click", submit);
      container.querySelector("#mk-exit").addEventListener("click", () => renderHub(container));
    }

    draw();
    clockId = setInterval(() => {
      sec--;
      const el = container.querySelector("#mk-t");
      if (el) { el.textContent = (sec < 0 ? "⚠ Quá giờ " : "⏱ ") + fmt(sec); el.classList.toggle("is-over", sec < 0); }
    }, 1000);
  }

  function runFull60(container, past) {
    clearClock();
    const qs = App.Quiz.buildPool(past ? "de:hk" : "sat", 20).map(q => ({ q, opts: App.Quiz.prepareOptions(q), picked: null }));
    const sc3 = MKT.essays.E3.scenarios.find(s => s.id === (past ? "S0" : "S1"));
    const pick = (list, re) => [].concat(...list.filter(x => re.test(x.product)).slice(0, 2).map(x => x.md.concat("")));
    const m1 = pick(MKT.essays.E1.models, past ? /đề kỳ trước/ : /^Chao Xian — BẢN NGẮN/);
    const m2 = (MKT.essays.E2.models.find(x => (past ? /BC Food/ : /Sóng Xanh/).test(x.product)) || MKT.essays.E2.models[0]).md;
    const m3 = (MKT.essays.E3.models.find(x => x.sid === sc3.id) || MKT.essays.E3.models[0]).md;
    const t1 = past ? "Kem chống nắng cho sinh viên" : "Chao Xian — lẩu bò tươi Triều Châu";
    const t2 = past ? "Bánh canh ăn liền BC Food (STDP)" : "Dịch vụ cung cấp bể bơi";
    const ask1 = past ? "a) Bảng 4 nhóm yếu tố: khái niệm, 1 yếu tố, ảnh hưởng đến mua kem chống nắng (1,2đ). b) 5 bước quyết định mua (0,8đ)." : MKT.essays.E1.officialAsk.join(" ");
    const ask2 = past ? "a) S và T: xác định phân khúc chính và giải thích (1đ). b) D và P: 1 POD và 1 câu định vị (1đ)." : MKT.essays.E2.officialAsk.join(" ");
    const parts = [
      { id: "mcq", lbl: "TN (12')", mins: 12 },
      { id: "e1", lbl: "TL1 (14')", mins: 14 },
      { id: "e2", lbl: "TL2 (14')", mins: 14 },
      { id: "e3", lbl: "TL3 (16')", mins: 16 },
      { id: "rev", lbl: "Soát (4')", mins: 4 }
    ];
    let cur = "mcq";
    let totalSec = 60 * 60;
    const partSec = { mcq: 12 * 60, e1: 14 * 60, e2: 14 * 60, e3: 16 * 60, rev: 4 * 60 };
    const texts = { e1: "", e2: "", e3: "" };

    function grade() {
      clearClock();
      let mcqOk = 0;
      qs.forEach(it => {
        const right = it.picked !== null && it.opts[it.picked].origIdx === it.q.answer;
        if (right) mcqOk++;
        App.Store.recordQuizAttempt(it.q, right, "mid");
      });
      const r1 = past ? MKT.essays.E1.rubricHK : MKT.essays.E1.rubric, r2 = MKT.essays.E2.rubric, r3 = past ? MKT.essays.E3.rubricHK : MKT.essays.E3.rubric;

      container.innerHTML = `<div class="stack view-enter">
        <div class="card"><h1>Tự chấm bài thi thử 60 phút</h1>
          <p class="muted">Trắc nghiệm đạt: <strong>${mcqOk}/20 (${(mcqOk * 0.2).toFixed(1)}/4,0đ)</strong>. Tick các ý đã đạt cho 3 câu tự luận (mặc định 2đ/câu):</p>
        </div>
        ${[
          { k: "e1", title: "Câu 1 · " + t1, rb: r1, model: m1, mine: texts.e1 },
          { k: "e2", title: "Câu 2 · " + t2, rb: r2, model: m2, mine: texts.e2 },
          { k: "e3", title: `Câu 3 · ${sc3.name} (E3)`, rb: r3, model: m3, mine: texts.e3 }
        ].map(es => `<div class="card stack">
          <h3>${UI.esc(es.title)}</h3>
          <div class="compare-grid">
            <div class="compare-pane"><strong>Bài của tôi</strong>${es.mine.trim() ? UI.md(es.mine) : `<p class="soft">Viết tay / để trống</p>`}</div>
            <div class="compare-pane"><strong>Bài mẫu</strong>${UI.md(es.model)}</div>
          </div>
          <div class="stack" style="gap:6px" data-grb="${es.k}">${App.Essay.renderRubricHTML(es.rb, [], es.k)}</div>
        </div>`).join("")}
        <div class="card row-between">
          <div>Tổng dự kiến: <strong id="full-total" style="font-size:1.4rem;color:var(--primary)">${(mcqOk * 0.2).toFixed(1)}/10</strong></div>
          <button class="btn btn-cta" id="full-save">Lưu kết quả thi thử</button>
        </div>
      </div>`;

      function calcTotal() {
        const p1 = container.querySelectorAll('[data-grb="e1"] input:checked').length / r1.length;
        const p2 = container.querySelectorAll('[data-grb="e2"] input:checked').length / r2.length;
        const p3 = container.querySelectorAll('[data-grb="e3"] input:checked').length / r3.length;
        const essayPct = Math.round(((p1 + p2 + p3) / 3) * 100);
        const total10 = mcqOk * 0.2 + (p1 + p2 + p3) * 2;
        container.querySelector("#full-total").textContent = `${total10.toFixed(1)}/10 (TL ${essayPct}%)`;
        return { essayPct, total10 };
      }
      container.querySelectorAll("[data-grb] input").forEach(cb => cb.addEventListener("change", calcTotal));
      container.querySelector("#full-save").addEventListener("click", () => {
        const { essayPct, total10 } = calcTotal();
        App.Store.get().exams.push({ mode: "full60", label: "Thi thử 60'", mcqOk, mcqTotal: 20, essayPct, total10, at: Date.now() });
        App.Store.addXP(50);
        App.Store.saveNow();
        if (total10 >= 8.5) UI.confetti();
        UI.toast(`Đã lưu điểm thi thử: ${total10.toFixed(1)}/10!`);
        renderHub(container);
      });
    }

    function draw() {
      container.innerHTML = `<div class="stack view-enter">
        <div class="sticky-timer-bar">
          <div class="row">
            <span class="timer-pill ${totalSec < 0 ? "is-over" : ""}" id="ft-tot">Tổng ${fmt(totalSec)}</span>
            <span class="chip chip-warn mono" id="ft-part">${fmt(partSec[cur])}</span>
          </div>
          <div class="row">
            <button class="btn btn-primary btn-sm" id="ft-submit">Nộp toàn bộ &amp; tự chấm</button>
            <button class="btn btn-ghost btn-sm" id="ft-exit">Thoát</button>
          </div>
        </div>
        <div class="tabs">${parts.map(p => `<button class="tab-btn" data-pt="${p.id}" aria-selected="${cur === p.id}">${p.lbl}</button>`).join("")}</div>
        <div id="ft-body"></div>
      </div>`;

      container.querySelectorAll("[data-pt]").forEach(b => b.addEventListener("click", () => { cur = b.dataset.pt; draw(); }));
      container.querySelector("#ft-submit").addEventListener("click", grade);
      container.querySelector("#ft-exit").addEventListener("click", () => renderHub(container));

      const b = container.querySelector("#ft-body");
      if (cur === "mcq" || cur === "rev") {
        b.innerHTML = `<div class="stack">${qs.map((it, qi) => `<div class="card stack" style="gap:6px">
          <span class="chip">Câu ${qi + 1} · C${it.q.ch}</span><div style="font-weight:700">${UI.inline(it.q.q)}</div>
          <div class="stack" style="gap:5px">${it.opts.map((o, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}"
            style="${it.picked === oi ? "border-color:var(--primary);background:var(--primary-soft)" : ""}">
            <span class="opt-letter">${LETTERS[oi]}</span><span>${UI.inline(o.text)}</span></button>`).join("")}</div>
        </div>`).join("")}</div>`;
        b.querySelectorAll("[data-qi]").forEach(btn => btn.addEventListener("click", () => { qs[Number(btn.dataset.qi)].picked = Number(btn.dataset.oi); draw(); }));
      } else {
        const meta = cur === "e1"
          ? { title: "Câu 1 · " + t1, ask: ask1 }
          : cur === "e2"
            ? { title: "Câu 2 · " + t2, ask: ask2 }
            : { title: `Câu 3 · ${sc3.name}`, ask: sc3.brief + " " + sc3.calc };
        b.innerHTML = `<div class="card stack">
          <h3>${UI.esc(meta.title)}</h3><p class="muted">${UI.esc(meta.ask)}</p>
          <textarea class="essay-textarea" id="ft-ta" placeholder="Viết bài làm (hoặc viết tay ra giấy A4)...">${UI.esc(texts[cur] || "")}</textarea>
        </div>`;
        b.querySelector("#ft-ta").addEventListener("input", e => { texts[cur] = e.target.value; });
      }
    }

    draw();
    clockId = setInterval(() => {
      totalSec--; partSec[cur]--;
      const t = container.querySelector("#ft-tot");
      const p = container.querySelector("#ft-part");
      if (t) { t.textContent = (totalSec < 0 ? "Quá " : "Tổng ") + fmt(totalSec); t.classList.toggle("is-over", totalSec < 0); }
      if (p) p.textContent = fmt(partSec[cur]);
    }, 1000);
  }

  App.Mock = { render: renderHub, clearClock };
})(window.App);
