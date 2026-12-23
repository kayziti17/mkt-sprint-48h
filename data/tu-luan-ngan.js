/* tu-luan-ngan.js — Bản VIẾT TAY NGẮN cho đề 60 phút. Được đặt làm bài mẫu mặc định (đứng đầu), bản dài vẫn giữ để đọc hiểu. */
(function () {
  if (!window.MKT || !MKT.essays) return;
  var E = MKT.essays;

  MKT.tuLuanNgan = {
    rules: [
      "Phân bổ: trắc nghiệm 12' · câu 1: 14' · câu 2: 14' · câu 3: 16' · soát 4'.",
      "Gạch đầu dòng, không mở bài dài. Mỗi ý: **từ khoá gạch chân + 'vì… nên…' ngắn**.",
      "Mỗi câu tự luận nhắm **150–220 chữ** (khoảng 1 mặt giấy). Viết khung trước, còn giờ mới thêm ví dụ.",
      "Đúng thuật ngữ quan trọng hơn câu văn hay."
    ]
  };

  E.E1.models.unshift(
    { product: "Chao Xian — BẢN NGẮN (viết ~6 phút)", part: "1.1", md: [
      "**Các yếu tố ảnh hưởng hành vi mua (lẩu bò Chao Xian):**",
      "| Nhóm + khái niệm | Các yếu tố | Chọn | Ảnh hưởng tới việc đi ăn |",
      "|---|---|---|---|",
      "| **Văn hoá**: giá trị, thói quen truyền lại | Nền VH; nhánh VH; giao lưu VH | Nền văn hoá | Người Việt thích ăn lẩu sum họp |",
      "| **Xã hội**: người xung quanh | Giai tầng; nhóm; gia đình; vai trò | Nhóm tham khảo | Bạn rủ, đọc review rồi mới đi |",
      "| **Cá nhân**: đặc điểm riêng | Tuổi; nghề; kinh tế; lối sống; cá tính | Hoàn cảnh kinh tế | Chi khoảng 400k+/người nên đi dịp đặc biệt |",
      "| **Tâm lý**: diễn biến trong đầu | Động cơ; nhận thức; niềm tin; thái độ | Niềm tin | Tin 'bò tươi trong ngày' là ngon |",
      "**Chọn: Nhóm tham khảo (Xã hội).**",
      "• **Vì sao:** ăn lẩu là ăn **nhóm**; dịch vụ **không thử trước được** → khách tin người quen hơn quảng cáo.",
      "• **Biểu hiện:** bạn đăng story khen → cả nhóm đặt bàn; bạn chê → đổi quán.",
      "• **Marketing:** combo nhóm, khuyến khích review, hợp tác KOC." ] },
    { product: "Chao Xian — BẢN NGẮN (viết ~6 phút)", part: "1.2", md: [
      "**Nhóm 4 đồng nghiệp chọn quán tối cuối tuần:**",
      "1. **Nhận biết nhu cầu:** trời lạnh, muốn tụ họp (bên trong) + thấy ảnh lẩu bò (bên ngoài).",
      "2. **Tìm thông tin:** kinh nghiệm (từng ăn) · cá nhân (hỏi bạn) · đại chúng (review TikTok) · thương mại (fanpage, menu).",
      "3. **Đánh giá:** so 3 quán: độ tươi, nước lẩu, giá, vị trí → giá trị so với chi phí.",
      "4. **Quyết định:** chọn Chao Xian; cản: bạn chê đắt (người khác), hết bàn (hoàn cảnh) → đặt trước.",
      "5. **Sau mua:** hài lòng → quay lại, giới thiệu; không → phàn nàn, review xấu.",
      "➜ **Quán nên:** quảng bá 'bò tươi trong ngày', đặt bàn dễ, hỏi ý kiến sau bữa." ] }
  );

  E.E2.models.unshift({ product: "Bể bơi Sóng Xanh — BẢN NGẮN (viết ~10 phút)", md: [
    "**STDP** = Segmentation · Targeting · Differentiation · Positioning.",
    "**S – Phân đoạn:** chia thị trường thành nhóm giống nhau. Bể bơi: địa lý (≤3 km) · nhân khẩu (tuổi, có con nhỏ) · tâm lý (quan tâm sức khoẻ) · hành vi (học bơi / tập / giải trí). Yêu cầu: đo được, tiếp cận được, đủ lớn, phân biệt, khả thi.",
    "**T – Chọn mục tiêu** (quy mô–tăng trưởng, độ hấp dẫn, khả năng DN): **phụ huynh 30–45 tuổi có con 5–12 tuổi** → marketing **tập trung**.",
    "**D – Khác biệt:** SP: hồ nông, nước ấm · DV: lớp ≤6 trẻ · Nhân sự: HLV cứu hộ · Hình ảnh: 'an toàn số 1'.",
    "**P – Định vị:** *'Trung tâm học bơi lớp nhỏ, an toàn nhất cho con bạn'*. Sơ đồ 2 trục Giá × Mức kèm cặp: bể công cộng (thấp, thấp), bể khách sạn (cao, vừa), Sóng Xanh (vừa, **cao**).",
    "**POP** (bắt buộc phải bằng): nước sạch, an toàn, giờ tiện, giá hợp lý.",
    "**POD** (khác để thắng): lớp ≤6 trẻ có HLV cứu hộ + báo cáo tiến bộ → quan trọng, khác biệt, khó sao chép." ] });

  E.E3.models.unshift({ product: "ThermoGo — BẢN NGẮN (viết ~13 phút cả tính toán)", md: [
    "**4P:** Product: inox 304, 500 ml, 6 màu, nắp 1 chạm, BH 12 tháng · Price: 289.000đ (thâm nhập, giá lẻ) · Place: sàn TMĐT, web, cửa hàng chọn lọc · Promotion: TikTok, KOL, combo (kéo).",
    "**Chọn Product + Promotion** (đề cho nhiều thông số và thói quen khách).",
    "**1) Product:** màu pastel, mở một tay, 500 ml gọn balo, giữ nhiệt 12h/24h.",
    "→ **Vì:** khách 20–32 tuổi, đi học/đi làm, thích đẹp và tiện; BH 12 tháng → yên tâm mua online.",
    "**2) Promotion:** chiến lược **kéo**, theo **AIDA**: video ngắn (A) → thử giữ lạnh 24h (I) → combo khắc tên (D) → voucher sàn (A). PR 'giảm nhựa một lần'.",
    "→ **Vì:** khách tin bạn bè/KOL, mua trên sàn, quan tâm môi trường.",
    "**Tính:** DT = 289.000 × 2.000 = **578.000.000đ** · TC = 100.000.000 + 170.000 × 2.000 = **440.000.000đ** · LN = **138.000.000đ** · Biên LN = 138/578 = **23,88%** → có lãi." ] });
})();
