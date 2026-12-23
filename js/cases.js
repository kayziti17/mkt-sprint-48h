/* cases.js — Trang xem 4 case của cô (Lifebuoy, Máy xay A, Hafele, Vinamilk) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;

  function render(container) {
    const cases = MKT.cases || [];
    container.innerHTML = `<div class="stack-lg view-enter">
      <div class="row-between">
        <div>
          <h1>4 Case của cô (từ tài liệu bổ sung)</h1>
          <p class="muted">Đọc đề → tự nháp ra giấy → mở <strong>Gợi ý</strong> → cuối cùng mới mở <strong>Đáp án</strong>.</p>
        </div>
        <div class="row">
          <a class="btn" href="#/essay">← Phòng tự luận</a>
          <a class="btn btn-primary" href="#/calc">Phòng tính toán</a>
        </div>
      </div>

      ${cases.map(cs => `
        <article class="card stack" style="border-top:4px solid var(--primary)">
          <div class="row-between">
            <span class="chip chip-primary">${UI.esc(cs.tag)}</span>
            <span class="chip">Chương ${cs.ch.join(", ")}</span>
          </div>
          <h2>${UI.esc(cs.title)}</h2>
          <div class="stack" style="gap:6px">${cs.brief.map(b => `<p>${UI.inline(b)}</p>`).join("")}</div>
          <details>
            <summary class="btn btn-sm" style="display:inline-flex">💡 Xem gợi ý</summary>
            <ul class="key-list" style="margin-top:8px">${cs.hints.map(h => `<li>${UI.inline(h)}</li>`).join("")}</ul>
          </details>
          <details>
            <summary class="btn btn-primary btn-sm" style="display:inline-flex">✔ Xem đáp án chi tiết</summary>
            <div class="explain-box" style="margin-top:8px">
              ${cs.answer.map(a => `<p style="margin-bottom:6px">${UI.inline(a)}</p>`).join("")}
            </div>
          </details>
        </article>`).join("")}
    </div>`;
  }

  App.Cases = { render };
})(window.App);
