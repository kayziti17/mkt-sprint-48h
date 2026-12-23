/* tu-luan-de-that.js — Dàn ý tự luận chỉnh theo thang điểm đề học kỳ trước (mỗi câu 2 điểm). Nạp sau tu-luan-ngan.js */
(function () {
  if (!window.MKT || !MKT.essays) return;
  var E = MKT.essays;

  /* ───── CÂU 1 ───── */
  var R1 = [
    "Bảng đủ 4 nhóm: Văn hoá, Xã hội, Cá nhân, Tâm lý",
    "Văn hoá: khái niệm + kể yếu tố + chọn 1 + ảnh hưởng (0,3đ)",
    "Xã hội: khái niệm + kể yếu tố + chọn 1 + ảnh hưởng (0,3đ)",
    "Cá nhân: khái niệm + kể yếu tố + chọn 1 + ảnh hưởng (0,3đ)",
    "Tâm lý: khái niệm + kể yếu tố + chọn 1 + ảnh hưởng (0,3đ)",
    "Phân tích gắn đúng sản phẩm và đúng khách trong đề"
  ];
  var R1b = [
    "Đủ 5 bước đúng thứ tự: Nhận biết → Tìm kiếm → Đánh giá → Quyết định → Sau mua",
    "Mỗi bước có 1 dòng nội dung",
    "Mỗi bước có hành động cụ thể của khách",
    "Bước 2 nêu nguồn: cá nhân, thương mại, công cộng, kinh nghiệm",
    "Bước 4 có: người khác can + tình huống bất ngờ",
    "Bước 5 có cả hài lòng và không hài lòng"
  ];
  E.E1.rubricHK = R1.concat(R1b);
  E.E1.models.unshift(
    { product: "Kem chống nắng cho sinh viên — đúng đề kỳ trước", part: "1.1", md: [
      "| Nhóm + khái niệm | Các yếu tố | Chọn | Ảnh hưởng tới mua kem chống nắng |",
      "|---|---|---|---|",
      "| **Văn hoá**: giá trị, chuẩn mực được truyền lại | Nền VH; nhánh VH; giao lưu, biến đổi VH | Giao lưu VH | Trào lưu skincare Hàn, Nhật → dùng kem hằng ngày |",
      "| **Xã hội**: tác động của người xung quanh | Giai tầng; nhóm; gia đình; vai trò, địa vị | Nhóm | Nghe bạn bè, KOL/KOC review rồi mới mua |",
      "| **Cá nhân**: đặc điểm riêng người mua | Tuổi; nghề; kinh tế; nhân cách; lối sống | Lối sống | Đi xe máy, ở ngoài nhiều → cần loại nhanh thấm, không nhờn |",
      "| **Tâm lý**: diễn biến trong đầu | Động cơ; nhận thức; hiểu biết; niềm tin; thái độ | Nhận thức | Hiểu tác hại tia UV → mua; nghĩ 'trời râm khỏi bôi' → ít mua |" ] },
    { product: "Kem chống nắng cho sinh viên — đúng đề kỳ trước", part: "1.2", md: [
      "| Bước | Sinh viên làm gì |",
      "|---|---|",
      "| **1. Nhận biết nhu cầu** (hiện tại khác mong muốn) | Da sạm, rát khi đi học; thấy bạn dùng |",
      "| **2. Tìm kiếm thông tin** (cá nhân, thương mại, công cộng, kinh nghiệm) | Hỏi bạn, xem TikTok, đọc đánh giá, xem SPF/PA |",
      "| **3. Đánh giá phương án** | So giá, chỉ số chống nắng, độ bết, an toàn, uy tín |",
      "| **4. Quyết định mua** (bị người khác, tình huống tác động) | Mua trên sàn khi có mã giảm giá |",
      "| **5. Đánh giá sau mua** | Hài lòng → mua lại, giới thiệu; kích ứng → bỏ, chê |" ] }
  );

  /* Bản viết thi của kỳ này (dàn cũ: bảng 4 nhóm → chọn 1 ý, giải thích vì sao → 5 bước). Đặt đầu danh sách. */
  E.E1.models.unshift(
    { product: "Kem chống nắng — BẢN NGẮN (viết ~6 phút)", part: "1.1", md: [
      "**Hành vi mua** là toàn bộ hành động khi điều tra, mua sắm, sử dụng, đánh giá và chi tiêu cho sản phẩm. Với **kem chống nắng**:",
      "| Nhóm | Yếu tố | Biểu hiện với kem chống nắng |",
      "|---|---|---|",
      "| **Văn hoá** | Nhánh văn hoá; giao lưu văn hoá | Vùng nắng gắt bôi quanh năm; theo trào lưu skincare Hàn, Nhật |",
      "| **Xã hội** | Nhóm tham khảo; gia đình | Xem review bạn bè, KOL; mẹ nhắc bôi |",
      "| **Cá nhân** | Nghề nghiệp; hoàn cảnh kinh tế | Đi ngoài nhiều cần loại chống nước; sinh viên ưu tiên giá mềm |",
      "| **Tâm lý** | Động cơ; niềm tin, thái độ | Muốn ngừa nám, lão hoá; sợ bôi vào nổi mụn |",
      "**Chọn: Niềm tin và thái độ (nhóm Tâm lý).**",
      "• **Cơ chế:** hiệu quả chống nắng **không thấy ngay**, khó tự kiểm chứng SPF **nên** khách dựa vào niềm tin → thành thái độ thích hay né → quyết định mua.",
      "• **Biểu hiện:** người từng nổi mụn tin kem chống nắng gây bít da → chỉ mua loại ghi 'không gây mụn', được bác sĩ da liễu khuyên.",
      "• **Hàm ý marketing:** phát mẫu thử, công bố kiểm nghiệm, ghi rõ SPF/PA, mời bác sĩ da liễu tư vấn.",
      "• **Vì sao chọn ý này:** văn hoá, cá nhân chỉ tạo nhu cầu chung; **niềm tin mới quyết định chọn nhãn nào**." ] },
    { product: "Kem chống nắng — BẢN NGẮN (viết ~6 phút)", part: "1.2", md: [
      "**Tình huống:** Mai, sinh viên 21 tuổi, mua kem chống nắng.",
      "1. **Nhận biết nhu cầu:** da sạm, rát khi đi xe máy (bên trong) + quảng cáo mùa hè (bên ngoài). *DN: quảng cáo đúng mùa nắng.*",
      "2. **Tìm kiếm thông tin:** kinh nghiệm (loại từng dùng) · cá nhân (hỏi bạn) · đại chúng (review TikTok) · thương mại (bao bì, tư vấn viên). *DN: có mặt đủ 4 nguồn.*",
      "3. **Đánh giá phương án:** so 3 nhãn về SPF/PA, độ bết, vệt trắng, giá 250–400k. *DN: nhấn điểm khách coi trọng.*",
      "4. **Quyết định mua:** chọn nhãn A; bị cản do bạn chê gây mụn (người khác), hết hàng (hoàn cảnh) → mua đợt giảm giá trên sàn. *DN: đủ hàng, cho đổi trả.*",
      "5. **Đánh giá sau mua:** hài lòng → mua lại, giới thiệu; không → chê, trả hàng, đổi nhãn. *DN: chăm sóc, xử lý khiếu nại.*" ] }
  );

  /* ───── CÂU 2 ───── */
  E.E2.approach = [
    "**Câu 2 = 2đ**: a) **S + T** 1đ · b) **D + P** 1đ. Viết trong 14 phút.",
    "**S:** 4 gạch đầu dòng: Địa lý · Nhân khẩu học · Tâm lý · Hành vi, mỗi dòng gắn với sản phẩm.",
    "**T:** 1 câu chọn khách + 2–3 lý do (cần gì, đủ lớn, tiếp cận được).",
    "**D:** đúng **1 điểm khác biệt (POD)** + vì sao khách quan tâm. Đề hỏi POP thì thêm 1 dòng.",
    "**P:** chép khung: *Dành cho [khách], [nhãn hiệu] là [loại sản phẩm] mang lại [lợi ích] vì [điểm khác biệt].*"
  ];
  E.E2.skeleton = [
    { id: "S", label: "S — Phân khúc", hint: "Địa lý / Nhân khẩu học / Tâm lý / Hành vi (lợi ích tìm kiếm, tần suất)." },
    { id: "T", label: "T — Thị trường mục tiêu + lý do", hint: "Chọn 1 nhóm + 2–3 lý do. Ghi chiến lược: marketing tập trung." },
    { id: "D", label: "D — 1 điểm khác biệt (POD)", hint: "Khác ở sản phẩm, dịch vụ, nhân sự hay hình ảnh; quan trọng với khách, đối thủ khó chép." },
    { id: "P", label: "P — Câu định vị", hint: "Dành cho [khách], [nhãn hiệu] là [loại] mang lại [lợi ích] vì [khác biệt]." },
    { id: "POP", label: "POP (nếu đề hỏi)", hint: "Thứ bắt buộc phải có như đối thủ." }
  ];
  E.E2.rubric = [
    "S: đủ 4 tiêu thức, mỗi tiêu thức có chi tiết của sản phẩm",
    "T: chọn rõ 1 nhóm khách",
    "T: có lý do chọn",
    "D: nêu 1 POD cụ thể",
    "D: giải thích vì sao khách quan tâm",
    "P: câu định vị đủ khách, nhãn hiệu, loại, lợi ích, lý do",
    "POP (nếu đề hỏi) tách rõ với POD"
  ];
  E.E2.models = [
    { product: "Bể bơi Sóng Xanh — đề trên lớp, viết theo thang điểm mới", md: [
      "**a) S – Phân khúc:**",
      "• **Địa lý:** sống trong bán kính 3 km, quận đông dân.",
      "• **Nhân khẩu học:** phụ huynh 30–45 tuổi, con 5–12 tuổi, thu nhập khá.",
      "• **Tâm lý:** lo an toàn đuối nước, quan tâm sức khoẻ.",
      "• **Hành vi:** tìm lợi ích 'con biết bơi an toàn', đăng ký theo khoá, đông vào hè.",
      "**T:** **phụ huynh có con 5–12 tuổi** (marketing tập trung). Vì: nhu cầu học bơi rõ; đủ đông; tiếp cận được qua trường học, nhóm phụ huynh.",
      "**b) D – POD:** lớp **tối đa 6 trẻ**, huấn luyện viên có chứng chỉ cứu hộ → an toàn hơn bể công cộng đông đúc.",
      "**P:** *Dành cho phụ huynh muốn con biết bơi an toàn, Sóng Xanh là trung tâm học bơi lớp nhỏ mang lại sự yên tâm, vì mỗi lớp chỉ 6 trẻ có HLV cứu hộ kèm.*",
      "**POP:** nước sạch, an toàn, giờ học tiện, giá hợp lý." ] },
    { product: "Bánh canh ăn liền BC Food — đúng đề kỳ trước", md: [
      "**a) S – Phân khúc:**",
      "• **Địa lý:** thành phố lớn, gần trường đại học, văn phòng.",
      "• **Nhân khẩu học:** 18–30 tuổi, sinh viên, nhân viên văn phòng.",
      "• **Tâm lý:** thích tiện lợi nhưng vẫn coi trọng hương vị, chất lượng.",
      "• **Hành vi:** mua đồ đông lạnh để trữ, ưu tiên món nấu nhanh.",
      "**T:** **người trẻ đô thị bận rộn, có tủ lạnh**. Vì: cần ăn nhanh nhưng ngại đồ ăn liền thường; trữ được trong ngăn đông; mua được ở siêu thị.",
      "**b) D – POD:** **thịt thật + cốt nước hầm xương nấu sẵn**, khác loại chỉ có sợi và gói gia vị.",
      "**P:** *Dành cho sinh viên và dân văn phòng trẻ bận rộn, BC Food là bánh canh đông lạnh mang lại bữa ăn nhanh mà đậm vị truyền thống, vì dùng thịt thật và nước hầm xương sẵn.*" ] }
  ].concat(E.E2.models.filter(function (m) { return !/BẢN NGẮN/.test(m.product); }));
  E.E2.practice = E.E2.practice.concat(["Bánh canh ăn liền BC Food"]);

  /* ───── CÂU 3 ───── */
  E.E3.approach = [
    "**Câu 3 = 2đ**: a) chọn **2 trong 4P** 1đ (mỗi P 0,5) · b) **tính toán** 1đ. Làm trong 16 phút.",
    "**a)** 1 dòng định nghĩa marketing mix, rồi bảng: *P chọn* | *đề xuất cụ thể* | *giải thích gắn khách hàng*.",
    "Chỉ cần **2 P**, không cần viết đủ 4 quyết định (trừ khi đề yêu cầu như lời dặn trên lớp).",
    "**b)** 4 dòng: Doanh thu → Tổng chi phí → Lợi nhuận → Biên lợi nhuận. Mỗi dòng: **công thức → thay số → kết quả + đơn vị**.",
    "Đề cho chi phí bình quân: TC = chi phí bình quân × số lượng. Đề cho chi phí cố định và biến đổi: TC = FC + chi phí biến đổi × số lượng."
  ];
  E.E3.skeleton = [
    { id: "p4", label: "Định nghĩa marketing mix (1 dòng)", hint: "Tập hợp Sản phẩm, Giá, Phân phối, Xúc tiến mà DN phối hợp để tác động thị trường mục tiêu." },
    { id: "d1", label: "P thứ nhất (0,5đ)", hint: "Đề xuất cụ thể + vì sao hợp khách trong đề." },
    { id: "d2", label: "P thứ hai (0,5đ)", hint: "Đề xuất cụ thể + vì sao hợp khách trong đề." },
    { id: "calc", label: "Tính toán (1đ)", hint: "Doanh thu · Tổng chi phí · Lợi nhuận · Biên LN = LN / Doanh thu × 100%." }
  ];
  E.E3.rubric = [
    "P thứ nhất: đề xuất cụ thể cho đúng sản phẩm",
    "P thứ nhất: giải thích gắn khách hàng mục tiêu",
    "P thứ hai: đề xuất cụ thể cho đúng sản phẩm",
    "P thứ hai: giải thích gắn khách hàng mục tiêu",
    "Doanh thu đúng, có công thức và đơn vị",
    "Tổng chi phí đúng",
    "Lợi nhuận đúng",
    "Biên lợi nhuận đúng (chia cho doanh thu)"
  ];
  var thermos = E.E3.models.filter(function (m) { return !/BẢN NGẮN/.test(m.product); });
  thermos.forEach(function (m) { m.sid = "S1"; });
  E.E3.models = [
    { sid: "S1", product: "ThermoGo — bản viết thi theo thang điểm mới", md: [
      "**Marketing mix** = tập hợp 4P doanh nghiệp phối hợp để tác động thị trường mục tiêu.",
      "| P chọn | Đề xuất | Giải thích |",
      "|---|---|---|",
      "| **Sản phẩm** | Inox 304, 500 ml, màu pastel, nắp một chạm, bảo hành 12 tháng | Khách 20–32 tuổi thích đẹp, tiện mang đi học, đi làm |",
      "| **Xúc tiến** | Video TikTok, KOL, combo khắc tên, voucher trên sàn | Khách mua online nhiều, tin review, quan tâm môi trường |",
      "**Doanh thu** = 289.000 × 2.000 = **578.000.000đ**",
      "**Tổng chi phí** = 100.000.000 + 170.000 × 2.000 = **440.000.000đ**",
      "**Lợi nhuận** = 578.000.000 − 440.000.000 = **138.000.000đ**",
      "**Biên LN** = 138 / 578 × 100% = **23,88%**" ] },
    { sid: "S0", product: "Máy hút bụi — đúng đề kỳ trước", md: [
      "**Marketing mix** = tập hợp 4P doanh nghiệp phối hợp để tác động thị trường mục tiêu.",
      "| P chọn | Đề xuất | Giải thích |",
      "|---|---|---|",
      "| **Phân phối** | Sàn TMĐT, website là chính; trưng bày ở điện máy; giao nhanh, đổi trả 7 ngày | Người trẻ đô thị mua online, nhưng món 4,5 triệu cần thử và giảm rủi ro |",
      "| **Xúc tiến** | Video ngắn hút nệm, sofa; KOC nhà cửa; livestream tặng phụ kiện | Người trẻ tin mạng xã hội; hình ảnh trực quan, ưu đãi thúc mua |",
      "**Doanh thu** = 4.500.000 × 500 = **2.250.000.000đ**",
      "**Tổng chi phí** = 3.000.000 × 500 = **1.500.000.000đ**",
      "**Lợi nhuận** = 2.250.000.000 − 1.500.000.000 = **750.000.000đ**",
      "**Biên LN** = 750 / 2.250 × 100% = **33,33%**" ] }
  ].concat(thermos);
  E.E3.scenarios.splice(1, 0, { id: "S0", name: "Máy hút bụi (đề kỳ trước)",
    brief: "Máy hút bụi cho thị trường đô thị trẻ. Giá bán dự kiến 4.500.000đ/sản phẩm; chi phí bình quân 3.000.000đ/sản phẩm. Chọn 2 trong 4P, đề xuất và giải thích.",
    calc: "Tháng 10 bán 500 sản phẩm: tính doanh thu, tổng chi phí, lợi nhuận, biên lợi nhuận trên doanh thu." });
})();
