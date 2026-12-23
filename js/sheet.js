/* sheet.js — "Tờ giấy phép thuật" (A4 printable auto-aggregated summary) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;

  function render(container) {
    const mnemonics = MKT.chapters.map(c =>
      `<div style="margin-bottom:6px"><strong>C${c.no} (${UI.esc(c.short)}):</strong> ${UI.inline(c.mnemonic.title)}</div>`
    ).join("");
    const formulas = MKT.essays.calc.formulas.map(f =>
      `<div style="margin-bottom:4px"><strong>${UI.esc(f.name)}:</strong> <code class="mk-code">${UI.esc(f.f)}</code></div>`
    ).join("");
    const rules = MKT.essays.calc.rules.map(r => `<li>${UI.inline(r)}</li>`).join("");
    const traps = MKT.chapters.map(c =>
      `<div style="margin-bottom:4px"><strong>C${c.no}:</strong> ${UI.inline(c.traps[0] || "")}</div>`
    ).join("");

    container.innerHTML = `<div class="stack view-enter">
      <div class="row-between no-print">
        <div>
          <h1>Tờ giấy phép thuật (in A4)</h1>
          <p class="muted">Tự tổng hợp trực tiếp từ dữ liệu gốc — đọc 1 lần tối 23/12 &amp; sáng 24/12, không học mới.</p>
        </div>
        <button type="button" class="btn btn-primary" id="sh-print">🖨 In / Lưu PDF</button>
      </div>

      <div class="sheet-box" style="text-align:center">
        <strong style="font-size:1.1rem">MKT SPRINT 48H · TỔNG HỢP TRỌNG TÂM (THI 24/12 · 60 PHÚT · TN 4đ + TL 6đ)</strong>
        <div class="soft" style="font-size:0.84rem">Time-box: Trắc nghiệm 12' · TL1 (Chao Xian) 14' · TL2 (Bể bơi STDP) 14' · TL3 (Bình giữ nhiệt 4P + tính) 16' · Soát 4'</div>
      </div>

      <div class="sheet-grid">
        <div class="sheet-box"><h3>10 Câu thần chú (10 chương)</h3>${mnemonics}</div>
        <div class="sheet-box"><h3>Công thức tính toán (Chương 8)</h3>${formulas}
          <ul style="margin:6px 0 0;padding-left:18px;font-size:0.84rem">${rules}</ul>
        </div>
        <div class="sheet-box"><h3>Các con số phản xạ</h3>
          <ul style="margin:0;padding-left:18px">
            <li><strong>5</strong> quan điểm quản trị MKT (Ch1 — ngoài slide): SX · SP · Bán hàng · MKT · Đạo đức XH</li>
            <li><strong>6</strong> vi mô / <strong>7</strong> vĩ mô / <strong>4</strong> cấp cạnh tranh (Ch2)</li>
            <li><strong>6</strong> bước NC thị trường: Xác–Lập–Thứ–Sơ–Xử–Báo (Ch3)</li>
            <li><strong>4</strong> nhóm yếu tố NTD (Văn–Xã–Cá–Tâm) &amp; <strong>5</strong> bước mua (Ch4)</li>
            <li><strong>5</strong> vai trò trung tâm mua &amp; <strong>8</strong> bước B2B (Ch5)</li>
            <li><strong>5</strong> yêu cầu phân đoạn &amp; <strong>7</strong> tiêu chí POD (Ch6)</li>
            <li><strong>4</strong> giai đoạn PLC &amp; <strong>5</strong> cấp độ SP &amp; <strong>7</strong> chức năng bao bì (Ch7)</li>
            <li><strong>0–3</strong> cấp kênh &amp; <strong>3</strong> độ rộng phân phối (Ch9)</li>
            <li><strong>5</strong> công cụ IMC · AIDA · Push/Pull (Ch10)</li>
          </ul>
        </div>
        <div class="sheet-box"><h3>10 Bẫy lớn nhất cần tránh</h3>${traps}</div>
        <div class="sheet-box" style="grid-column:1 / -1"><h3>Khung 3 câu Tự luận (60% điểm)</h3>
          <div style="font-size:0.88rem">
            <strong>E1 (Chao Xian — lẩu bò tươi Triều Châu):</strong> 1.1 Bảng 4 nhóm + chọn 1 ý (<em>Là gì → Cơ chế vì…nên… → Biểu hiện → Hàm ý MKT → Vì sao chọn</em>). 1.2 Đủ 5 bước × (tình huống + nhiệm vụ marketer), nhớ 4 nguồn TT (B2) &amp; 2 yếu tố kìm (B4).<br/>
            <strong>E2 (Bể bơi STDP + POD/POP):</strong> Định nghĩa → S (4 tiêu thức + 5 yêu cầu) → T (3 căn cứ + chiến lược) → D (4 nguồn + 7 tiêu chí) → P (câu định vị + sơ đồ 2 trục ≥2 đối thủ) · POP ngang bằng, POD khác biệt.<br/>
            <strong>E3 (Bình giữ nhiệt 4P + tính):</strong> Ghi đủ 4 quyết định → chọn 2 P nhiều dữ kiện nhất → viết <em>Quyết định → Chi tiết số đề → Vì sao (TA) → Kết quả</em> → tính toán: <em>Công thức → Thay số → Kết quả + đơn vị → Nhận xét</em>.
          </div>
        </div>
      </div>
    </div>`;

    container.querySelector("#sh-print").addEventListener("click", () => window.print());
  }

  App.Sheet = { render };
})(window.App);
