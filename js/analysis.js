/* analysis.js — Trang "Phân tích đề kỳ trước" (#/phan-tich) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const LETTERS = ["A", "B", "C", "D"];
  let tab = "tq";
  let hide = false;

  const card = s => `<div class="card stack"><h3>${UI.esc(s.h)}</h3><div class="pt-body">${UI.md(s.md)}</div></div>`;

  function mcqHtml() {
    const set = MKT.deThat.find(d => d.id === "hk");
    return `<div class="row-between">
        <span class="soft" style="font-size:0.85rem">Muốn tự làm trước thì bật "Che đáp án".</span>
        <button type="button" class="btn btn-sm ${hide ? "btn-primary" : ""}" id="pt-hide" aria-pressed="${hide}">${hide ? "Đang che đáp án" : "Che đáp án"}</button>
      </div>
      ${set.qids.map((id, i) => {
        const q = MKT.questions.find(x => x.id === id);
        const a = MKT.phanTich.mcq[i];
        const detail = `<p><b>Từ khoá:</b> ${UI.inline(a.kw)}</p>
          <p><b>Vì sao ${LETTERS[q.answer]} đúng:</b> ${UI.inline(a.why)}</p>
          <p><b>Vì sao ý khác sai:</b> ${UI.inline(a.no)}</p>
          <p class="pt-tip">💡 ${UI.inline(a.tip)}</p>`;
        return `<div class="card stack" style="gap:8px">
          <span class="chip">Câu ${i + 1} · Chương ${q.ch}</span>
          <div style="font-weight:700">${UI.inline(q.q)}</div>
          <div class="pt-opts">${q.options.map((o, j) => `<div class="pt-opt ${!hide && j === q.answer ? "is-key" : ""}"><b>${LETTERS[j]}.</b> ${UI.inline(o)}</div>`).join("")}</div>
          ${hide ? `<details><summary class="btn btn-sm" style="display:inline-flex">Xem đáp án và phân tích</summary><div class="pt-body"><p><b>Đáp án: ${LETTERS[q.answer]}</b></p>${detail}</div></details>`
                 : `<div class="pt-body">${detail}</div>`}
        </div>`;
      }).join("")}`;
  }

  function render(container) {
    const P = MKT.phanTich;
    const tabs = [{ id: "tq", lbl: "Tổng quan" }, { id: "tn", lbl: "20 câu trắc nghiệm" }]
      .concat(P.essays.map(e => ({ id: e.id, lbl: e.tab })));
    const es = P.essays.find(e => e.id === tab);
    const body = tab === "tq" ? P.overview.map(card).join("")
      : tab === "tn" ? mcqHtml()
      : `<h2>${UI.esc(es.title)}</h2>${es.sections.map(card).join("")}`;

    container.innerHTML = `<div class="stack view-enter pt-wrap">
      <div class="row-between">
        <div><h1>📘 Phân tích đề kỳ trước</h1><p class="muted">Đáp án, cách trình bày và chỗ ăn điểm của nguyên một đề.</p></div>
        <a class="btn btn-sm" href="#/quiz/de:hk">Làm thử 20 câu →</a>
      </div>
      <div class="tabs">${tabs.map(t => `<button type="button" class="tab-btn" data-pt-tab="${t.id}" aria-selected="${tab === t.id}">${t.lbl}</button>`).join("")}</div>
      ${body}
    </div>`;

    container.querySelectorAll("[data-pt-tab]").forEach(b => b.addEventListener("click", () => {
      tab = b.dataset.ptTab; render(container); window.scrollTo(0, 0);
    }));
    const h = container.querySelector("#pt-hide");
    if (h) h.addEventListener("click", () => { hide = !hide; render(container); });
  }

  App.Analysis = { render };
})(window.App);
