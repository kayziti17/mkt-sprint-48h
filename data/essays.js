/* essays.js — TỰ LUẬN (3 câu theo đề mẫu 2026) + NGÂN HÀNG ĐỀ CŨ 2023 + MÁY TÍNH.
   `md` = mảng dòng; app nối bằng "\n" rồi render theo quy ước ở 00_core.js (+ bảng markdown | a | b |).
   Mỗi bài có: ask (đề) · approach (cách làm 30 giây) · skeleton (khung điền) · rubric (tự chấm) · models (bài mẫu) · practice (đề tự luyện). */

MKT.essays = {

/* ═════════════ CÂU 1 — HÀNH VI NGƯỜI TIÊU DÙNG (Ch4) ═════════════ */
E1: {
  id: "E1", title: "Câu 1 · Hành vi NTD: 4 nhóm yếu tố + quy trình 5 bước", chapters: [4, 5], color: "#F43F5E",
  officialAsk: [
    "1.1 Liệt kê các yếu tố ảnh hưởng đến hành vi người tiêu dùng (khách hàng cá nhân) của 1 sản phẩm: kem chống nắng / mỹ phẩm / 'ngành hàng trên lớp'. 4 nhóm: Văn hoá, Xã hội, Cá nhân, Tâm lý. ⇒ Chọn 1 ý để giải thích; chọn ý nào thì phải giải thích rõ VÌ SAO.",
    "1.2 Áp dụng quy trình mua hàng 5 bước của người tiêu dùng cho 1 sản phẩm cụ thể."],
  approach: [
    "**1.1 = 'Bảng 4 nhóm' + '1 ý đào sâu'.** Bảng: đủ 4 nhóm, mỗi nhóm ≥2 yếu tố đúng tên trong slide, kèm biểu hiện CỤ THỂ cho sản phẩm. Đào sâu: chọn 1 yếu tố → viết theo chuỗi **Là gì → Cơ chế (vì … nên …) → Biểu hiện mua → Hàm ý marketing → Vì sao chọn ý này**.",
    "**1.2 = 5 bước × (tình huống cụ thể + nhiệm vụ marketer).** Chọn sản phẩm có câu chuyện mua rõ ràng và đủ 4 nguồn thông tin.",
    "✔ 'Ngành hàng trên lớp' = ngành bạn tự chọn trên lớp: thương hiệu **Chao Xian — nhà hàng chuyên lẩu bò tươi Triều Châu** (dịch vụ ăn uống). Bài mẫu Chao Xian nằm đầu danh sách bài mẫu bên dưới; khung dùng được cho MỌI sản phẩm/dịch vụ.",
    "⏱ Thi 60 phút cho cả đề: câu 1 chỉ có ~14 phút → viết **bảng 4 nhóm gọn** (mỗi nhóm 2–3 yếu tố, 1 dòng biểu hiện) + 1 ý đào sâu 5–6 dòng + 5 bước mỗi bước 2–3 dòng."],
  skeleton1: [
    { id: "a", label: "Mở bài 1 dòng", hint: "Hành vi mua của NTD = toàn bộ hành động: điều tra, mua sắm, sử dụng, đánh giá, chi tiêu… Sản phẩm xét: ______." },
    { id: "b", label: "Bảng 4 nhóm (≥2 yếu tố/nhóm + biểu hiện)", hint: "Văn hoá: nền VH, nhánh VH, giao lưu VH · Xã hội: giai tầng, nhóm tham khảo, gia đình, vai trò–địa vị · Cá nhân: tuổi–đường đời, nghề, hoàn cảnh kinh tế, nhân cách, lối sống, cá tính · Tâm lý: động cơ, nhận thức, hiểu biết, niềm tin–quan điểm, thái độ." },
    { id: "c", label: "Chọn 1 ý: …", hint: "Chọn yếu tố mà SẢN PHẨM của bạn phụ thuộc nhiều nhất." },
    { id: "d", label: "Giải thích cơ chế (vì … nên …)", hint: "Yếu tố này làm KH nghĩ/cảm/làm gì → dẫn tới chọn mua hay không mua." },
    { id: "e", label: "Ví dụ biểu hiện khi mua", hint: "Một tình huống mua thật, có hành động cụ thể." },
    { id: "f", label: "Hàm ý marketing", hint: "DN nên làm gì (sản phẩm, giá, phân phối, xúc tiến)?" },
    { id: "g", label: "Vì sao chọn ý này?", hint: "So với 3 nhóm còn lại, vì sao nó quan trọng nhất với sản phẩm này." }],
  skeleton2: [
    { id: "s1", label: "Bước 1 · Nhận biết nhu cầu", hint: "Khác biệt hiện tại ↔ mong muốn; kích thích bên trong/bên ngoài. + Nhiệm vụ marketer." },
    { id: "s2", label: "Bước 2 · Tìm kiếm thông tin (4 nguồn)", hint: "Kinh nghiệm · Cá nhân · Đại chúng · Thương mại — mỗi nguồn 1 ví dụ. + Nhiệm vụ marketer." },
    { id: "s3", label: "Bước 3 · Đánh giá phương án", hint: "Thuộc tính quan trọng, bộ nhãn hiệu cân nhắc, so tổng giá trị với chi phí. + Nhiệm vụ marketer." },
    { id: "s4", label: "Bước 4 · Quyết định mua", hint: "Ý định mua → thái độ người khác + yếu tố hoàn cảnh. + Nhiệm vụ marketer." },
    { id: "s5", label: "Bước 5 · Đánh giá sau mua", hint: "Hài lòng → mua lại, giới thiệu; không hài lòng → trả hàng, tìm thông tin giảm khó chịu, tẩy chay. + Nhiệm vụ marketer." }],
  rubric: [
    "Đủ cả 4 nhóm Văn hoá – Xã hội – Cá nhân – Tâm lý; mỗi nhóm ≥2 yếu tố đúng thuật ngữ slide",
    "Mỗi yếu tố có biểu hiện CỤ THỂ gắn với sản phẩm (không viết chung chung)",
    "Chọn ĐÚNG 1 ý để giải thích (không dàn trải)",
    "Có chuỗi nguyên nhân–kết quả ('vì … nên …') chứ không chỉ định nghĩa",
    "Nêu rõ VÌ SAO chọn ý đó (đề yêu cầu rõ)",
    "Có hàm ý marketing",
    "1.2: đủ 5 bước đúng thứ tự, mỗi bước có tình huống cụ thể",
    "1.2: bước 2 nêu đủ 4 nguồn thông tin; bước 4 nêu ≥1 yếu tố kìm hãm; bước 5 nêu cả hài lòng & không hài lòng"],
  brandProfile: {
    name: "Chao Xian — Lẩu bò tươi Triều Châu",
    facts: [
      "Chuỗi nhà hàng lẩu bò tươi kiểu Triều Châu tại Hà Nội (chi nhánh như Aqua Central – 44 Yên Phụ, 297 Kim Mã; nguồn: fanpage & trang chaoxian.com.vn).",
      "Điểm nhấn trên website: thịt bò tươi trong ngày, ~10 phần thịt đặc biệt, 5 kiểu nước lẩu (kim chi, Thái, chua me, mala, nước bò ba phần).",
      "Mức chi tiêu tham khảo (nguồn thứ ba, RestaurantGuru): ~400.000–1.000.000đ/người; khách hay đánh giá là 'khá đắt'."],
    assumptions: ["Khách mục tiêu (em suy ra, KHÔNG phải thông tin chính thức): nhóm bạn bè, gia đình, dân văn phòng thu nhập khá, 22–40 tuổi, đi ăn nhóm 3–6 người, thích trải nghiệm ẩm thực.",
      "Trong bài thi: nêu giả định rõ ('giả sử khách mục tiêu là…') thay vì khẳng định như sự thật."]
  },
  models: [
    { product: "Chao Xian — nhà hàng lẩu bò tươi Triều Châu (dịch vụ ăn uống)", part: "1.1", md: [
      "**Hành vi mua của NTD** là toàn bộ hành động bộc lộ khi điều tra, mua sắm, sử dụng, đánh giá và chi tiêu cho SP/dịch vụ. Với **nhà hàng lẩu bò tươi Triều Châu (Chao Xian)**, 4 nhóm yếu tố:",
      "| Nhóm | Yếu tố | Biểu hiện với Chao Xian |",
      "|---|---|---|",
      "| **Văn hoá** | Nền văn hoá; nhánh văn hoá; giao lưu văn hoá | Văn hoá ăn lẩu = sum họp, nhất là trời lạnh; người Hà Nội coi trọng 'ngon – tươi'; ẩm thực Triều Châu du nhập, nhánh văn hoá ưa món Hoa |",
      "| **Xã hội** | Nhóm tham khảo; gia đình; vai trò–địa vị; giai tầng | Bạn bè rủ nhau, review TikTok/food group; gia đình đi cuối tuần/sinh nhật; tiếp khách, hẹn đồng nghiệp; tầng lớp thu nhập khá |",
      "| **Cá nhân** | Tuổi; nghề nghiệp; hoàn cảnh kinh tế; lối sống | 22–40 tuổi, dân văn phòng; chi 400k–1 triệu/người là mức phải cân nhắc; lối sống thích ăn ngoài, trải nghiệm |",
      "| **Tâm lý** | Động cơ; nhận thức; niềm tin–thái độ | Động cơ tụ họp, tận hưởng; nhận thức 'bò tươi trong ngày = chất lượng, đáng giá cao'; niềm tin vào hương vị Triều Châu chuẩn; thái độ 'đắt nhưng đáng thử' hoặc 'đắt quá' |",
      "**Chọn 1 ý: Nhóm tham khảo (nhóm Xã hội).**",
      "• **Cơ chế (vì … nên …):** Ăn lẩu là **bữa ăn nhóm** nên địa điểm thường do **cả nhóm quyết**, và người rủ/người nổi tiếng trong nhóm có ảnh hưởng lớn. Dịch vụ ăn uống là **vô hình, không thử trước** được, nên khách tin vào **trải nghiệm và review của người quen** hơn quảng cáo.",
      "• **Biểu hiện:** Một bạn đăng story 'thịt bò tươi cắt tại bàn' → cả nhóm rủ nhau đặt bàn cuối tuần; nếu bạn thân chê 'đắt, chờ lâu' thì nhóm đổi quán dù thích món.",
      "• **Hàm ý marketing:** combo cho nhóm 4–6 người, ưu đãi theo nhóm, khuyến khích check-in/review (tặng đĩa thịt khi đăng bài), hợp tác food reviewer/KOC, chăm sóc để khách tự giới thiệu.",
      "• **Vì sao chọn ý này:** So với văn hoá (chỉ tạo nhu cầu ăn lẩu chung) và cá nhân (quyết định mức chi), **nhóm tham khảo quyết định 'chọn Chao Xian hay quán khác'** — đúng vấn đề của một thương hiệu muốn cạnh tranh trong ngành lẩu."] },
    { product: "Chao Xian — nhà hàng lẩu bò tươi Triều Châu (dịch vụ ăn uống)", part: "1.2", md: [
      "**Tình huống:** Nhóm 4 bạn đồng nghiệp (khoảng 27 tuổi) tìm quán ăn tối cuối tuần lạnh; cuối cùng chọn Chao Xian.",
      "1. **Nhận biết nhu cầu** — Kích thích bên ngoài: trời lạnh, bạn đăng ảnh lẩu bò, quảng cáo 'bò tươi trong ngày'; bên trong: đói, muốn tụ tập thư giãn. Khác biệt giữa 'ăn quán quen đã chán' và 'một bữa ngon, ấm, đáng nhớ'. *Marketer:* nghiên cứu nhu cầu đang nảy sinh (tụ họp, ăn ngon, sang), tạo kích thích theo mùa lạnh.",
      "2. **Tìm kiếm thông tin (4 nguồn)** — **Kinh nghiệm:** từng ăn lẩu bò ở quán khác; **cá nhân:** hỏi bạn thân, người nhà; **đại chúng:** review TikTok, food group, báo ẩm thực; **thương mại:** fanpage, website, thực đơn, quảng cáo, nhân viên tư vấn khi đặt bàn. *Marketer:* có mặt đủ 4 nguồn, đặc biệt review thật và hình ảnh thịt tươi.",
      "3. **Đánh giá phương án** — Bộ cân nhắc: Chao Xian và 2 quán lẩu khác. Tiêu chí: độ tươi thịt, nước lẩu (nhiều vị), giá/người, không gian, vị trí, dịch vụ. So **tổng giá trị nhận được** (thịt tươi, trải nghiệm) với **chi phí** (400k–1 triệu/người). *Marketer:* nhấn thuộc tính khách coi trọng (tươi trong ngày, nhiều vị nước lẩu), công khai thực đơn–giá.",
      "4. **Quyết định mua** — Ý định: chọn Chao Xian. Bị kìm: một bạn bảo 'đắt quá' (thái độ người khác); cuối tuần kín bàn/phải chờ (yếu tố hoàn cảnh) → nhóm đặt bàn trước hoặc đổi sang tối thứ Sáu. *Marketer:* đặt bàn dễ, báo thời gian chờ, ưu đãi ngày thường, thanh toán thuận tiện.",
      "5. **Đánh giá sau mua** — **Hài lòng:** quay lại, check-in, giới thiệu ('khách hài lòng là người quảng cáo tốt nhất'). **Không hài lòng** (chờ lâu, thịt không như quảng cáo): phàn nàn, review xấu, tẩy chay; có thể tìm thêm thông tin để biện minh cho lựa chọn. *Marketer:* khảo sát sau bữa, xử lý phàn nàn tại chỗ, ưu đãi lần sau, theo dõi review."] },
    { product: "Kem chống nắng", part: "1.1", md: [
      "**Hành vi mua của NTD** là toàn bộ hành động bộc lộ khi điều tra, mua sắm, sử dụng, đánh giá và chi tiêu cho SP. Với **kem chống nắng**, 4 nhóm yếu tố:",
      "| Nhóm | Yếu tố | Biểu hiện với kem chống nắng |",
      "|---|---|---|",
      "| **Văn hoá** | Nền văn hoá; nhánh văn hoá; giao lưu văn hoá | Quan niệm 'da trắng là đẹp' ở châu Á; vùng nắng gắt miền Trung–Nam chống nắng quanh năm; ảnh hưởng xu hướng làm đẹp Hàn–Nhật |",
      "| **Xã hội** | Nhóm tham khảo; gia đình; vai trò–địa vị | Bạn bè, đồng nghiệp, KOL review; mẹ nhắc thoa; dân văn phòng cần diện mạo chỉn chu |",
      "| **Cá nhân** | Tuổi; nghề nghiệp; hoàn cảnh kinh tế; lối sống | Shipper/sinh viên đi ngoài trời cần loại chống nước; sinh viên ngân sách thấp ưu tiên giá; người hay đi biển cần SPF cao |",
      "| **Tâm lý** | Động cơ; nhận thức; niềm tin–thái độ | Động cơ ngừa nám–lão hoá; hiểu SPF/PA; tin 'chống nắng vật lý lành hơn' hay 'kem chống nắng gây mụn' |",
      "**Chọn 1 ý: Niềm tin và thái độ (nhóm Tâm lý).**",
      "• **Cơ chế:** Kem chống nắng là SP mà hiệu quả **không thấy ngay**, KH khó tự kiểm chứng SPF, nên họ dựa vào **niềm tin** vào thương hiệu/khuyến nghị. Niềm tin hình thành **thái độ** thích hay né, từ đó quyết định ý định mua.",
      "• **Biểu hiện:** Người từng nổi mụn tin rằng 'kem chống nắng nào cũng bít lỗ chân lông' → né sản phẩm dầu, chỉ mua loại ghi 'không gây mụn'; người tin vào bác sĩ da liễu → mua loại được khuyên dùng dù giá cao hơn.",
      "• **Hàm ý marketing:** cung cấp chứng nhận, thử nghiệm lâm sàng, mẫu dùng thử; truyền thông thông tin rõ SPF/PA; dùng bác sĩ da liễu làm người ảnh hưởng.",
      "• **Vì sao chọn ý này:** Với sản phẩm 'khó kiểm chứng ngay', lòng tin là rào cản quyết định nhất; yếu tố văn hoá hay hoàn cảnh chỉ tạo nhu cầu chung, còn niềm tin mới quyết định chọn *nhãn hiệu nào*."] },
    { product: "Mỹ phẩm (son môi / serum)", part: "1.1", md: [
      "Mỹ phẩm: 'Ở nhà máy ta làm ra mỹ phẩm, ở cửa hàng ta bán **hy vọng**' (Revlon) → quyết định mua rất chịu tác động xã hội–tâm lý.",
      "| Nhóm | Yếu tố | Biểu hiện |",
      "|---|---|---|",
      "| Văn hoá | Nhánh văn hoá; giao lưu văn hoá | Giới trẻ đô thị theo xu hướng K-beauty; lễ Tết/cưới hỏi tăng mua |",
      "| **Xã hội** | **Nhóm tham khảo**; gia đình; giai tầng | Bạn thân, KOL, nhóm review; mẹ/chị giới thiệu; tầng lớp thu nhập khá chuộng hàng cao cấp |",
      "| Cá nhân | Tuổi; nghề; hoàn cảnh kinh tế; lối sống | Nhân viên văn phòng mua son thường xuyên; sinh viên mua dòng giá mềm |",
      "| Tâm lý | Động cơ; nhận thức; thái độ | Mong muốn tự tin; nhận thức về thành phần an toàn; thái độ ưa hàng thiên nhiên |",
      "**Chọn: Nhóm tham khảo (nhóm Xã hội).** Vì **sao**: mỹ phẩm có tính biểu đạt hình ảnh bản thân và khó tự đánh giá ngay chất lượng, nên KH dựa vào những người mình tin (bạn thân, KOL) → họ ảnh hưởng **trực tiếp, thường xuyên**. Hàm ý: hợp tác KOL/beauty blogger đúng tệp, chương trình giới thiệu bạn bè, hội nhóm review."] },
    { product: "Kem chống nắng", part: "1.2", md: [
      "**Tình huống: Mai (21 tuổi, sinh viên) mua kem chống nắng SPF50+ PA++++.**",
      "1. **Nhận biết nhu cầu** — Kích thích bên ngoài: nắng hè gay gắt, tuần sau đi biển, thấy bạn da sạm; bên trong: sợ nám, da rát. Khác biệt giữa 'da đang sạm, kem cũ bết dính' và 'da khoẻ, nhẹ mặt'. *Marketer:* nghiên cứu nhu cầu đang nảy sinh (chống nắng đi biển, chống nắng hằng ngày), tạo kích thích bằng quảng cáo mùa hè.",
      "2. **Tìm kiếm thông tin** — **Kinh nghiệm:** nhớ loại mẹ từng dùng; **cá nhân:** hỏi bạn thân; **đại chúng:** xem review YouTube/TikTok, bài báo da liễu; **thương mại:** quảng cáo, tư vấn viên, thông số SPF/PA trên bao bì. *Marketer:* có mặt ở mọi nguồn, nhất là nguồn KH tin nhất (review, bác sĩ).",
      "3. **Đánh giá phương án** — Bộ 3 nhãn hiệu cân nhắc; tiêu chí: chỉ số SPF/PA, kết cấu không bết, không vệt trắng, thành phần dịu nhẹ, giá 250–400k; so tổng giá trị nhận được với chi phí bỏ ra. *Marketer:* nhấn thuộc tính KH coi trọng, so sánh lợi thế rõ ràng.",
      "4. **Quyết định mua** — Ý định: chọn nhãn A. Bị kìm hãm: bạn bảo 'dùng bị mụn' (thái độ người khác); shop hết hàng/giá cao (hoàn cảnh) → Mai chờ đợt mua 1 tặng 1 trên sàn TMĐT. *Marketer:* tăng sẵn hàng, trả góp/khuyến mãi, chính sách đổi trả để gỡ rào cản.",
      "5. **Đánh giá sau mua** — **Hài lòng:** mua lại, giới thiệu, đăng review ('khách hài lòng là người quảng cáo tốt nhất'). **Không hài lòng:** trả hàng, đọc thêm review để tự trấn an, ở mức cao: tẩy chay/nói xấu. *Marketer:* theo dõi mức hài lòng, chăm sóc sau bán, xử lý khiếu nại nhanh."] }
  ],
  practice: ["Chao Xian — lẩu bò tươi Triều Châu (ưu tiên: ngành hàng trên lớp)", "Kem chống nắng", "Mỹ phẩm", "Trà sữa", "Điện thoại thông minh", "Dịch vụ học tiếng Anh"]
},

/* ═════════════ CÂU 2 — DỊCH VỤ BỂ BƠI: STDP + POD/POP (Ch6) ═════════════ */
E2: {
  id: "E2", title: "Câu 2 · Dịch vụ bể bơi: lý thuyết STDP + POD/POP", chapters: [6, 2, 7], color: "#EC4899",
  officialAsk: ["2. Về dịch vụ cung cấp bể bơi: – Lý thuyết STDP – POD, POP…"],
  approach: [
    "**Mở bài:** định nghĩa STDP = Segmentation (phân đoạn) – Targeting (chọn thị trường mục tiêu) – Differentiation (tạo khác biệt) – Positioning (định vị).",
    "**Làm lần lượt S → T → D → P**, mỗi bước: *lý thuyết 1–2 dòng (đúng slide) + áp dụng cho bể bơi*.",
    "**POD/POP** nằm ở phần D–P: POP = ngang bằng đối thủ để được xét; POD = khác biệt để được chọn (lọc bằng 7 tiêu chí). ✔ POD = Point of Difference, POP = Point of Parity (đã xác nhận từ lớp; không có trong slide). Viết rõ cả tên tiếng Anh lần đầu.",
    "Chốt bằng **câu định vị** + **bản đồ định vị 2 trục**, nhớ ≥2 đối thủ gần nhất và 1 thị trường cụ thể."],
  skeleton: [
    { id: "S", label: "S — Phân đoạn", hint: "Chia theo địa lý / nhân khẩu học / tâm lý / hành vi (lợi ích tìm kiếm: học bơi – thể dục – giải trí; tần suất; mức trung thành). Kiểm tra 5 yêu cầu: đo lường – tiếp cận – đủ lớn – phân biệt – khả thi." },
    { id: "T", label: "T — Chọn thị trường mục tiêu", hint: "Đánh giá 3 căn cứ (quy mô & tăng trưởng, cơ cấu hấp dẫn, mục tiêu & khả năng) → chọn phương án (tập trung / chuyên môn hoá …) → chiến lược (không phân biệt / phân biệt / tập trung)." },
    { id: "D", label: "D — Tạo khác biệt", hint: "4 nguồn: sản phẩm, dịch vụ, nhân sự, hình ảnh. Lọc điểm khác biệt bằng 7 tiêu chí." },
    { id: "P", label: "P — Định vị", hint: "Câu định vị + sơ đồ định vị 2 trục + đối thủ gần nhất." },
    { id: "POP", label: "POP — Điểm tương đồng", hint: "Những thứ BẮT BUỘC phải có/ngang đối thủ: nước sạch, an toàn, giờ giấc, giá hợp lý…" },
    { id: "POD", label: "POD — Điểm khác biệt", hint: "1–2 điểm khác biệt đáp ứng 7 tiêu chí; vì sao KH chọn mình." }],
  rubric: [
    "Định nghĩa đúng 4 chữ cái STDP",
    "S: nêu ≥3 trong 4 tiêu thức và ví dụ bể bơi; nhắc 5 yêu cầu của phân đoạn",
    "T: chọn rõ 1 phương án + 1 chiến lược đáp ứng, có lý do theo căn cứ",
    "D: dùng 4 nguồn khác biệt và lọc bằng tiêu chí",
    "P: có câu định vị rõ ràng (cho ai – là gì – lợi ích – khác ai)",
    "Sơ đồ định vị: 2 trục, ≥2 đối thủ gần nhất, 1 thị trường cụ thể",
    "POP và POD tách bạch, đúng ý (POP ngang bằng – POD khác biệt)"],
  models: [{ product: "Bể bơi 'Sóng Xanh' (dịch vụ học bơi & thể dục gia đình, quận Cầu Giấy – giả định)", md: [
    "**STDP** = *Segmentation – Targeting – Differentiation – Positioning* (phân đoạn → chọn thị trường mục tiêu → tạo khác biệt → định vị).",
    "**S — Phân đoạn.** Thị trường bơi lội rất đa dạng nên chia theo:",
    "• **Địa lý**: phường/quận quanh bể (bán kính ≤3 km) · **Nhân khẩu học**: tuổi (trẻ 5–12 · người lớn 25–45 · người cao tuổi), thu nhập, quy mô gia đình (có con nhỏ) · **Tâm lý**: lối sống chăm sóc sức khoẻ · **Hành vi**: *lợi ích tìm kiếm* (học bơi an toàn / rèn luyện / giải trí), tần suất, mức trung thành.",
    "Các đoạn thoả 5 yêu cầu: **đo lường được** (số hộ có con 5–12 tuổi), **tiếp cận được** (qua trường học, nhóm phụ huynh), **đủ lớn**, **phân biệt được** (nhu cầu khác nhau), **khả thi** (đủ HLV, hồ).",
    "**T — Chọn thị trường mục tiêu.** Đánh giá 3 căn cứ: *quy mô & tăng trưởng* (phụ huynh ngày càng quan tâm kỹ năng sinh tồn), *cơ cấu hấp dẫn* (bể công cộng đông, ít lớp nhỏ chuyên nghiệp), *khả năng công ty* (có HLV cứu hộ). → **Chọn đoạn: phụ huynh 30–45 tuổi có con 5–12 tuổi cần học bơi an toàn.** Phương án: **chuyên môn hoá theo đặc tính thị trường** (một nhóm gia đình – nhiều dịch vụ: lớp trẻ em, thể dục phụ huynh). Chiến lược: **marketing tập trung**, phù hợp nguồn lực còn hạn chế.",
    "**D — Tạo khác biệt:** *Sản phẩm*: hồ nước ấm 4 mùa, hồ nông riêng cho trẻ · *Dịch vụ*: lớp ≤6 trẻ, đặt lịch bằng app, giữ trẻ, báo cáo tiến bộ · *Nhân sự*: HLV có chứng chỉ cứu hộ, kiên nhẫn với trẻ · *Hình ảnh*: màu sắc thân thiện, tiêu chí 'an toàn số 1'.",
    "**P — Định vị:** *'Với các bậc phụ huynh bận rộn muốn con biết bơi an toàn, Sóng Xanh là trung tâm học bơi lớp nhỏ có HLV cứu hộ, khác với bể bơi công cộng đông đúc ít kèm cặp.'*",
    "**Sơ đồ định vị (thị trường: học bơi trẻ em quanh Cầu Giấy):** trục ngang *Giá* (thấp → cao), trục dọc *Mức độ kèm cặp & an toàn* (thấp → cao). Bể công cộng (giá thấp, kèm cặp thấp); bể khách sạn (giá cao, kèm cặp trung bình) là **2 đối thủ gần nhất**; Sóng Xanh ở góc **kèm cặp cao, giá trung bình–khá** = *'more for more'*, gần như **lấp lỗ hổng**.",
    "**POP (tương đồng):** nước sạch đạt chuẩn, an toàn kỹ thuật, giờ mở cửa thuận tiện, giá không quá chênh so với nhóm so sánh — nếu thiếu, khách loại khỏi danh sách cân nhắc.",
    "**POD (khác biệt):** lớp ≤6 trẻ với HLV cứu hộ + báo cáo tiến bộ từng buổi. Kiểm 7 tiêu chí: *quan trọng* (an toàn), *đặc biệt* (đối thủ khu vực không có), *vượt trội*, *truyền tải được* (nói rõ trên app/biển hiệu), *khó sao chép* (cần đội HLV được đào tạo), *giá phải chăng*, *sinh lợi*."] }],
  practice: ["Phòng gym giá rẻ cho sinh viên", "Trung tâm yoga cho dân văn phòng", "Hồ bơi resort/khách sạn", "Quán cà phê làm việc (co-working)"]
},

/* ═════════════ CÂU 3 — BÌNH GIỮ NHIỆT: 4P + TÍNH TOÁN (Ch7–10, đặc biệt Ch8) ═════════════ */
E3: {
  id: "E3", title: "Câu 3 · Bình giữ nhiệt (đồ gia dụng): 4P + liên kết khách hàng mục tiêu + tính toán", chapters: [7, 8, 9, 10, 6], color: "#12B886",
  officialAsk: [
    "3. Sản phẩm bình giữ nhiệt, ngành hàng gia dụng. Đề cho: thông số bình + giá bán dự kiến + đặc điểm Target Audience. ⇒ Với giá bán x đồng ⇒ áp dụng mô hình 4P ⇒ đưa ra 4 quyết định ⇒ chọn 2 trong 4 quyết định 4Ps ⇒ giải thích + liên kết khách hàng mục tiêu.",
    "*** Tính toán: cho Giá bán + Chi phí + Số lượng bán ⇒ tính Doanh thu + biên lợi nhuận. HOẶC tính tổng chi phí + Edp."],
  approach: [
    "**Bước 1 (1 phút):** gạch chân đề: thông số SP, giá x, đặc điểm TA (tuổi, nghề, thói quen, nơi mua). Mỗi dữ kiện = 1 'đạn' để gắn vào quyết định.",
    "**Bước 2:** viết nhanh 4 quyết định (1 dòng/chữ P) để thấy bức tranh đủ.",
    "**Bước 3: chọn 2 P mà đề cho NHIỀU dữ kiện nhất** — thường là **Product** (đề cho thông số) và **Price** (đề cho giá x); nếu TA mô tả rõ nơi mua/kênh truyền thông thì chọn **Place/Promotion**.",
    "**Bước 4:** mỗi P chọn viết theo khung **QUYẾT ĐỊNH → CHI TIẾT theo thông số → VÌ SAO (gắn đặc điểm TA) → KẾT QUẢ mong đợi**.",
    "**Bước 5:** phần tính toán: viết CÔNG THỨC → thay số → kết quả có đơn vị → 1 câu nhận xét (|Edp| > 1? lãi bao nhiêu %?)."],
  skeleton: [
    { id: "p4", label: "4 quyết định 4P (1 dòng mỗi P)", hint: "Product (thuộc tính, nhãn hiệu, bao bì, dịch vụ; vòng đời) · Price (phương pháp, hớt/thâm nhập, tâm lý, chiết khấu) · Place (kênh, độ dài–rộng, trung gian) · Promotion (công cụ, đẩy/kéo, AIDA)." },
    { id: "pick", label: "Chọn 2 P — vì sao chọn 2 P này?", hint: "Vì đề cho nhiều dữ kiện/liên quan trực tiếp đến TA." },
    { id: "d1", label: "P thứ nhất: QUYẾT ĐỊNH → CHI TIẾT → VÌ SAO (TA) → KẾT QUẢ", hint: "Nêu thông số cụ thể từ đề, nối với nhu cầu/thói quen của TA." },
    { id: "d2", label: "P thứ hai: QUYẾT ĐỊNH → CHI TIẾT → VÌ SAO (TA) → KẾT QUẢ", hint: "Như trên." },
    { id: "calc", label: "Tính toán", hint: "Công thức → thay số → kết quả → nhận xét." }],
  rubric: [
    "Nêu đủ 4 quyết định 4P (dù chỉ phân tích sâu 2)",
    "Chọn đúng 2 P và nói vì sao chọn",
    "Mỗi quyết định nêu cụ thể dựa trên THÔNG SỐ trong đề (không nói chung chung)",
    "Mỗi quyết định liên kết rõ với ĐẶC ĐIỂM khách hàng mục tiêu ('vì TA là … nên …')",
    "Dùng đúng thuật ngữ chương (hớt váng/thâm nhập, kênh chọn lọc/rộng rãi, kéo/đẩy, AIDA, PLC…)",
    "Tính toán đúng công thức, có đơn vị, có nhận xét",
    "Các quyết định nhất quán với nhau (giá cao ↔ định vị cao ↔ kênh/xúc tiến phù hợp)"],
  scenarios: [
    { id: "S1", name: "ThermoGo 500ml (có bài mẫu)", brief: "Bình giữ nhiệt inox 304, 500 ml, giữ nóng 12h/giữ lạnh 24h, nắp bật một chạm, 6 màu pastel, bảo hành 12 tháng. Giá dự kiến 289.000đ. TA: sinh viên & nhân viên văn phòng 20–32 tuổi, thích tiện ích và thẩm mỹ, quan tâm môi trường, mua nhiều trên sàn TMĐT.",
      calc: "Bán 2.000 bình, chi phí biến đổi 170.000đ/bình, chi phí cố định 100.000.000đ → tính doanh thu, tổng chi phí, lợi nhuận, biên lợi nhuận." },
    { id: "S2", name: "FamilyKeep 1,5L (tự luyện)", brief: "Bình 1,5 L, thép 316, quai xách, giữ nóng 24h, bảo hành 24 tháng. Giá 450.000đ. TA: mẹ nội trợ 30–45 tuổi có con nhỏ, quan tâm an toàn thực phẩm, hay mua ở siêu thị/cửa hàng gia dụng.",
      calc: "Giá 450.000đ → 405.000đ (−10%), lượng bán 1.000 → 1.250: tính Edp; so doanh thu trước/sau." },
    { id: "S3", name: "TitanPro 750ml (tự luyện)", brief: "Bình titanium 750 ml, siêu nhẹ, khắc tên theo yêu cầu, hộp quà cao cấp. Giá 1.290.000đ. TA: nhân viên văn phòng thu nhập cao, mua làm quà tặng doanh nghiệp.",
      calc: "Bán 500 bình, chi phí biến đổi 700.000đ/bình, chi phí cố định 150.000.000đ → doanh thu, lãi, biên lợi nhuận." }],
  models: [{ product: "ThermoGo 500ml (S1) — chọn Product + Promotion", md: [
    "**4 quyết định 4P (tóm tắt):**",
    "• **Product:** bình inox 304 500 ml, nhiều màu pastel, nắp một chạm, bảo hành 12 tháng; nhãn hiệu ngắn dễ nhớ 'ThermoGo'; bao bì tối giản tái chế. Giai đoạn **giới thiệu** của vòng đời.",
    "• **Price:** 289.000đ — định giá theo **giá trị cảm nhận** + tâm lý (giá lẻ), mức **thâm nhập** nhẹ so với bình ngoại ~400k để chiếm thị phần.",
    "• **Place:** bán qua sàn TMĐT + website riêng (kênh ngắn/0–1 cấp) và vài chuỗi cửa hàng tiện ích **chọn lọc**.",
    "• **Promotion:** *kéo* qua mạng xã hội/KOL, khuyến mãi combo, PR 'giảm nhựa dùng một lần'.",
    "**Chọn 2 P: PRODUCT và PROMOTION** — vì đề cho nhiều dữ kiện về thông số (màu, nắp, dung tích) và TA mô tả rõ thói quen lướt mạng/mua online.",
    "**1) PRODUCT** — *Quyết định:* giữ 6 màu pastel, nắp bật một chạm, 500 ml gọn vừa balo/cốc xe. *Vì sao (gắn TA):* sinh viên–nhân viên văn phòng 20–32 tuổi **thích thẩm mỹ** (màu pastel như phụ kiện thời trang), **cần tiện** (một tay mở khi đang làm việc/đi học), 500 ml đủ cho một buổi và nhẹ khi mang theo; inox 304 + giữ nhiệt 12h/24h thể hiện **giá trị cốt lõi** 'uống nóng/lạnh đúng ý cả ngày'; bảo hành 12 tháng giảm rủi ro cho người mua online chưa cầm tận tay. *Kết quả:* tăng khả năng được chọn trong bước đánh giá phương án.",
    "**2) PROMOTION** — *Quyết định:* chiến lược **kéo** với **AIDA**: quảng cáo ngắn trên TikTok/Instagram cùng KOL đời thường (**Attention**), video 'một chạm mở nắp' và thử giữ lạnh 24h (**Interest**), combo 'bình + túi + khắc tên' giảm giá có thời hạn (**Desire**), voucher trên sàn TMĐT (**Action**); thêm **PR** 'mỗi bình thay 500 cốc nhựa'. *Vì sao (gắn TA):* nhóm này **tin review bạn bè/KOL** (nhóm tham khảo), mua nhiều trên sàn, **quan tâm môi trường** nên thông điệp xanh có sức nặng. *Kết quả:* nhận biết thương hiệu nhanh ở giai đoạn giới thiệu và chuyển đổi mua trên sàn.",
    "**Tính toán:** Doanh thu = 289.000 × 2.000 = **578.000.000đ**; Tổng chi phí = 100.000.000 + 170.000 × 2.000 = **440.000.000đ**; Lợi nhuận = **138.000.000đ**; Biên lợi nhuận = 138 / 578 = **≈ 23,88%**."] }]
},

/* ═════════════ NGÂN HÀNG ĐỀ TỰ LUẬN CŨ (ĐỀ 2023) — luyện thêm, vì cô có thể 'tái chế' ═════════════ */
Eold: {
  id: "Eold", title: "Ngân hàng tự luận đề 2023 (luyện thêm)", color: "#6366F1",
  note: "Đề 2023 gồm các câu dưới đây. Đề 2026 theo cấu trúc mới (3 câu) nhưng cùng 'phong cách': yêu cầu ĐỊNH NGHĨA + ƯU/NHƯỢC + VÍ DỤ + PHÂN TÍCH. Luyện mỗi câu theo khung 'Định nghĩa → Nội dung chính → Ví dụ cụ thể → Phân tích/Đề xuất'.",
  items: [
    { id: "O1", ch: [6], ask: "Tóm tắt các tiêu thức phân đoạn thị trường người tiêu dùng; đưa ra ví dụ với 1 loại mỹ phẩm.",
      key: ["Định nghĩa phân đoạn thị trường", "4 tiêu thức: địa lý · nhân khẩu học · tâm lý học · hành vi (mỗi tiêu thức: biến số)", "Ví dụ mỹ phẩm (son môi): địa lý – nắng ẩm miền Nam → son lì bền màu; nhân khẩu – nữ 18–30, thu nhập; tâm lý – cá tính nổi bật/nhẹ nhàng; hành vi – tìm lợi ích 'lên màu chuẩn', tần suất mua, trung thành", "5 yêu cầu của phân đoạn"] },
    { id: "O2", ch: [9], ask: "Định nghĩa, ưu nhược điểm của phân phối trực tiếp; lấy 3 ví dụ rồi phân tích.",
      key: ["Định nghĩa: SX → NTD không qua trung gian (kênh 0 cấp)", "Ưu (⚠ ngoài slide): kiểm soát giá–hình ảnh–dịch vụ; nắm thông tin KH nhanh; không chia lợi nhuận cho trung gian; quan hệ trực tiếp", "Nhược: phải tự đảm nhiệm mọi chức năng (kho, vận chuyển, bán hàng) → tốn vốn/nhân lực; phạm vi bao phủ hẹp; ôm toàn bộ rủi ro", "3 ví dụ: website/app riêng của hãng; cửa hàng chính hãng của nhà SX; bán hàng tại vườn/xưởng hoặc bán hàng tận nhà → mỗi ví dụ phân tích ưu–nhược áp vào"] },
    { id: "O3", ch: [2, 5], ask: "Phân tích môi trường vi mô và vĩ mô của khách hàng tổ chức (ví dụ ngành nhôm).",
      key: ["Vi mô: nội bộ (nhân lực, tài chính, công nghệ luyện nhôm) · nhà cung ứng (quặng bô-xít, điện năng) · khách hàng (xây dựng, ô tô, bao bì) · trung gian (đại lý kim loại, vận tải) · đối thủ · công chúng", "Vĩ mô 7 yếu tố: kinh tế (giá nhôm thế giới, tỷ giá, giá điện) · tự nhiên (bô-xít, phát thải) · chính trị–pháp luật (thuế, chống bán phá giá) · công nghệ (tái chế, tiết kiệm năng lượng) · nhân khẩu (đô thị hoá → xây dựng) · văn hoá–xã hội (xu hướng xanh) · quốc tế", "Kết luận: cơ hội/đe doạ & cách thích ứng"] },
    { id: "O4", ch: [9], ask: "Định nghĩa, ưu nhược điểm của phân phối gián tiếp; lấy 3 ví dụ rồi phân tích.",
      key: ["Định nghĩa: qua hệ thống trung gian (bán buôn, bán lẻ, đại lý, môi giới)", "Ưu (⚠ ngoài slide): phủ thị trường rộng; giảm số giao dịch; chia sẻ chi phí/rủi ro; tận dụng chuyên môn", "Nhược: giảm kiểm soát; chia lợi nhuận; xung đột kênh; thông tin KH đến chậm", "3 ví dụ: Vinamilk/Unilever qua tạp hoá–siêu thị (phân phối rộng); xe máy qua đại lý chính hãng; dược phẩm qua nhà thuốc"] },
    { id: "O5", ch: [2], ask: "Trình bày khái niệm và tính chất của 4 loại đối thủ cạnh tranh; phân tích ví dụ cụ thể về 1 trong 4 loại với một công ty và đề xuất giải pháp marketing-mix nâng cao khả năng cạnh tranh.",
      key: ["4 cấp: mong muốn · loại hàng khác nhau cùng nhu cầu · kiểu SP trong cùng ngành · cùng SP khác nhãn hiệu (khốc liệt nhất) — mỗi cấp: khái niệm + tính chất + ví dụ", "Chọn 1 ví dụ (vd Coca-Cola vs Pepsi: cùng nhãn hiệu cạnh tranh)", "Đề xuất 4P: Product (khác biệt), Price (cạnh tranh/giá trị cảm nhận), Place (phủ rộng), Promotion (quảng cáo thuyết phục/khuyến mãi)"] },
    { id: "O6", ch: [7, 10], ask: "Trình bày vòng đời sản phẩm: sơ đồ, đặc điểm các giai đoạn. Trong giai đoạn giới thiệu, muốn tạo sự nhận biết và dùng thử sản phẩm thì DN nên làm gì? Phân tích ví dụ cụ thể.",
      key: ["Vẽ đường doanh thu & lợi nhuận qua 4 giai đoạn (giới thiệu → tăng trưởng → bão hoà → suy thoái)", "Đặc điểm từng giai đoạn: doanh số, chi phí, lợi nhuận, cạnh tranh", "Giới thiệu — 4P: SP hiệu chỉnh/kiểm tra chất lượng; giá hớt váng hoặc thâm nhập (thâm nhập/khuyến mãi dùng thử cho mục tiêu dùng thử); phân phối chọn lọc; xúc tiến: QC thông tin + PR mạnh + khuyến mãi dùng thử (mẫu miễn phí, dùng thử)", "Ví dụ: ra mắt nước giải khát mới: phát mẫu thử tại trường học, quảng cáo thông tin trên mạng xã hội, họp báo/PR, chỉ bán qua vài kênh"] }
  ]
},

/* ═════════════ MÁY TÍNH & BÀI TẬP SỐ (Ch8) ═════════════ */
calc: {
  formulas: [
    { id: "f1", name: "Doanh thu", f: "Doanh thu = P × Q", src: "slide" },
    { id: "f2", name: "Tổng chi phí", f: "TC = FC + VC = FC + (chi phí biến đổi đơn vị × Q)", src: "slide" },
    { id: "f3", name: "Giá thành đơn vị", f: "Giá thành đơn vị = TC / Q", src: "slide" },
    { id: "f4", name: "Lợi nhuận", f: "Lợi nhuận = Doanh thu − TC", src: "slide" },
    { id: "f5", name: "Biên lợi nhuận", f: "Biên LN (%) = Lợi nhuận / Doanh thu × 100", src: "ngoai" },
    { id: "f6", name: "Giá dự kiến", f: "Giá dự kiến = Giá thành + Lãi dự kiến", src: "slide" },
    { id: "f7", name: "Tổng cầu", f: "Q_D = n × q × p", src: "slide" },
    { id: "f8", name: "Hệ số co dãn Edp", f: "Edp = %ΔQ / %ΔP = [(Q1−Q0)/Q0] ÷ [(P1−P0)/P0]", src: "slide" },
    { id: "f9", name: "Điểm hoà vốn (nếu đề hỏi)", f: "Q hoà vốn = FC / (P − chi phí biến đổi đơn vị)", src: "ngoai" }
  ],
  rules: [
    "Luôn viết CÔNG THỨC → THAY SỐ → KẾT QUẢ (kèm đơn vị: đồng, %, sản phẩm).",
    "%ΔP và %ΔQ tính theo GIÁ TRỊ BAN ĐẦU (mẫu số là P0, Q0).",
    "|Edp| > 1: cầu co dãn → giảm giá thường làm DOANH THU tăng. |Edp| < 1: kém co dãn → tăng giá làm doanh thu tăng.",
    "Biên lợi nhuận tính trên DOANH THU. Làm tròn % tới 2 chữ số thập phân.",
    "Doanh thu tăng ≠ lợi nhuận tăng: luôn tính lại TC khi sản lượng đổi (VC tăng theo Q)."],
  worked: [
    { title: "Doanh thu – tổng chi phí – lợi nhuận – biên lợi nhuận", given: "P = 350.000đ; Q = 2.000; chi phí biến đổi 200.000đ/bình; FC = 120.000.000đ",
      steps: ["Doanh thu = 350.000 × 2.000 = 700.000.000đ", "VC = 200.000 × 2.000 = 400.000.000đ → TC = 120.000.000 + 400.000.000 = 520.000.000đ", "Lợi nhuận = 700.000.000 − 520.000.000 = 180.000.000đ", "Biên LN = 180 / 700 × 100 ≈ 25,71%", "Giá thành đơn vị = 520.000.000 / 2.000 = 260.000đ", "(Hoà vốn) = 120.000.000 / (350.000 − 200.000) = 800 bình"] },
    { title: "Edp và hệ quả lên doanh thu & lợi nhuận", given: "Giảm giá 350.000 → 315.000; lượng 2.000 → 2.600 (các chi phí như trên)",
      steps: ["%ΔP = (315.000 − 350.000)/350.000 = −10%", "%ΔQ = (2.600 − 2.000)/2.000 = +30%", "Edp = 30% / (−10%) = −3 → |E| = 3 > 1 → cầu co dãn", "Doanh thu mới = 315.000 × 2.600 = 819.000.000đ (↑ so với 700 triệu)", "TC mới = 120.000.000 + 200.000 × 2.600 = 640.000.000đ → LN mới = 179.000.000đ", "Nhận xét: doanh thu tăng 17% nhưng LN gần như không đổi (180 → 179 triệu): 'giá cao ≠ lợi nhuận cao, điều quan trọng là bottom line'."] },
    { title: "Edp của slide (ví dụ cô cho)", given: "Giảm giá 5%; lượng bán 1.500 → 2.000",
      steps: ["%ΔQ = (2.000 − 1.500)/1.500 = +33,33%", "%ΔP = −5%", "Edp = 33,33 / (−5) ≈ −6,67 → |E| > 1 → rất co dãn"] }
  ],
  /* Spec cho bộ sinh bài tập ngẫu nhiên — app phải tự tính đáp án bằng chính công thức ở trên */
  generators: [
    { id: "g1", name: "Doanh thu & biên LN", vars: { P: [150000, 1500000, "bội 10000"], Q: [500, 5000, "bội 100"], vc: "35%–70% của P, bội 5000", FC: [30000000, 300000000, "bội 5000000"] }, ask: ["Doanh thu", "Tổng chi phí", "Lợi nhuận", "Biên LN (%)"] },
    { id: "g2", name: "Tổng chi phí & giá thành đơn vị", vars: { FC: "như g1", vc: "như g1", Q: "như g1" }, ask: ["Tổng chi phí", "Giá thành đơn vị", "Giá bán để lãi 25% trên giá thành"] },
    { id: "g3", name: "Edp", vars: { P0: "như P", dP: [-20, 20, "bước 5%, khác 0"], Q0: "như Q", dQ: [-40, 40, "bước 5%, khác 0, ngược dấu dP"] }, ask: ["Edp", "Kết luận co dãn/kém co dãn", "Doanh thu trước/sau"] },
    { id: "g4", name: "Tổng cầu Q_D = n×q×p", vars: { n: [5000, 80000, "bội 1000"], q: [1, 5], p: "như P" }, ask: ["Q_D"] }
  ]
}
};
