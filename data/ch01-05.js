/* ch01-05.js — NỘI DUNG CHƯƠNG 1–5 (đã đối chiếu slide). Xem quy ước định dạng ở 00_core.js */

/* ───────────── CHƯƠNG 1: Nhập môn Marketing (slide tiếng Anh: Week 1, Kotler 2024) ───────────── */
MKT.addChapter({
  no: 1, id: "ch1", title: "Marketing là gì? Quy trình Marketing", short: "Nhập môn", color: "#F5A524",
  district: "Quảng trường Giá trị", icon: "🏛️",
  hook: "Marketing không phải 'bán cho được' mà là làm cho khách **muốn ở lại**. Drucker: *khách hàng mới quyết định doanh nghiệp là gì* — 'The customer is king'.",
  essayLinks: ["E2", "E3"],
  map: ["Hiểu thị trường & nhu cầu KH", "Thiết kế chiến lược: phục vụ AI? phục vụ THẾ NÀO?", "Xây chương trình marketing tích hợp (4P)", "Xây quan hệ khách hàng", "Thu lại giá trị từ khách hàng"],
  key: [
    { h: "Định nghĩa (Kotler et al., 2024)", items: [
      "**Marketing** = quá trình DN **tạo giá trị cho khách hàng** và **xây quan hệ mạnh** để **thu lại giá trị** từ khách hàng.",
      "**Marketing management** = *nghệ thuật và khoa học* **chọn thị trường mục tiêu** và xây quan hệ có lợi nhuận với họ.",
      "!!Bẫy!!: hai định nghĩa này hay bị đảo nhau — cái có chữ 'chọn thị trường mục tiêu' là *management*."] },
    { h: "4 nền tảng kinh doanh", items: [
      "Mọi tổ chức đều có **khách hàng**.", "Mục tiêu = **thoả mãn KH dài hạn**.", "Mọi tổ chức dựa vào **quy trình marketing**.", "Phải làm **tốt hơn đối thủ**."] },
    { h: "4P → 4C (góc nhìn KH)", items: [
      "`Product` → **Consumer solutions** (wants, needs)", "`Price` → **Cost** (chi phí vận hành, môi trường, đạo đức)",
      "`Place` → **Convenience** (internet, điện thoại, thẻ, cửa hàng)", "`Promotion` → **Communication** (đối thoại, tương tác 2 chiều)"] },
    { h: "Vì sao 4P bị chê?", items: [
      "Không còn hợp thách thức hiện nay", "Tư duy 'hộp công cụ' — **đơn giản hoá quá mức**", "Khó áp dụng cho dịch vụ, tổ chức, truyền thông mới",
      "Nhìn từ **người sản xuất** chứ không phải khách", "Định nghĩa các yếu tố yếu", "Thiếu **giữ chân khách (retention)**"] },
    { h: "Giao dịch ↔ Quan hệ", items: [
      "Single sales ↔ **Customer retention**", "Price ↔ **Value**", "Short-term ↔ **Long-term**", "Discontinuous ↔ **Continuous contact**",
      "Product quality ↔ **Total quality**", "Sales volume/profit ↔ **Retention/profitability**", "Internal conflict ↔ **Inter-cooperation**"] },
    { h: "Khái niệm lõi", items: [
      "**Needs** (nhu cầu) – **wants** (mong muốn) – **demands** (cầu có sức mua).",
      "**Market offering** = tổ hợp sản phẩm, dịch vụ, thông tin, trải nghiệm để thoả mãn nhu cầu/mong muốn.",
      "**Marketing myopia** = chỉ nhìn **wants hiện có**, quên **needs tiềm ẩn**.",
      "**Exchange** = nhận thứ mình muốn bằng cách **đưa lại thứ khác** (tiền–hàng, tiền–cảm giác tốt, phiếu bầu–lời hứa, tư cách thành viên–sự gắn kết).",
      "**Value proposition** = tập hợp lợi ích/giá trị DN **hứa sẽ mang lại** để thoả mãn nhu cầu KH."] },
    { h: "2 câu hỏi của chiến lược hướng KH", items: ["Sẽ phục vụ **khách hàng nào**? (chọn thị trường mục tiêu)", "Phục vụ họ **tốt nhất bằng cách nào**? (định vị, giá trị đề xuất)"] },
    { h: "★ 5 QUAN ĐIỂM QUẢN TRỊ MARKETING (ngoài slide, đã tra cứu giáo trình/Kotler — ĐỀ MẪU & ĐỀ 2023 ĐỀU HỎI)", items: [
      "**Quan điểm sản xuất**: KH ưa SP **rẻ, sẵn có** → tập trung SX hàng loạt, giảm chi phí, phân phối rộng [[ví dụ kinh điển: Ford Model T]]; chỉ hợp khi cầu lớn hơn cung.",
      "**Quan điểm sản phẩm**: KH ưa SP **chất lượng/tính năng cao nhất** → mải hoàn thiện SP (nguy cơ *marketing myopia*) [[Apple, Tesla thường được dẫn]].",
      "**Quan điểm bán hàng**: KH sẽ không mua đủ nếu không bị tác động → DN **đẩy mạnh quảng cáo, khuyến mãi, bán hàng** để **tiêu thụ** (vd *tiêu thụ hàng tồn kho*, hàng ít ai nghĩ tới mua như bảo hiểm).",
      "**Quan điểm marketing**: xác định nhu cầu của TTMT rồi **thoả mãn tốt hơn đối thủ** (nhìn từ *ngoài vào trong*, từ khách hàng).",
      "**Quan điểm marketing đạo đức xã hội**: cân bằng **lợi nhuận DN – thoả mãn KH – lợi ích xã hội** (môi trường, cộng đồng): quảng cáo trung thực, cạnh tranh lành mạnh, quan tâm môi trường [[Coca-Cola thường được dẫn]]."] },
    { h: "★ Giá trị – Thoả mãn – Chi phí (⚠ ngoài slide — ĐỀ MẪU CÓ HỎI)", items: [
      "**Giá trị dành cho KH** = tổng giá trị nhận được (lợi ích) **trừ** tổng chi phí KH bỏ ra.",
      "**Chi phí của KH** = tiền + thời gian + công sức + tâm lý để có SP.",
      "**Sự thoả mãn (satisfaction)** = **so sánh kết quả cảm nhận với kỳ vọng**: ≥ kỳ vọng → **hài lòng**; < kỳ vọng → **thất vọng**; vượt xa → **vui sướng/trung thành**.",
      "[[Mua laptop và hài lòng vì SP đáp ứng tốt kỳ vọng]] → khái niệm là **Thoả mãn**."] }
  ],
  mnemonic: { title: "Chuỗi 5 bước = 'HIỂU – CHỌN – LÀM – YÊU – THU'", text: "**Hiểu** thị trường → **Chọn** chiến lược → **Làm** chương trình (4P) → **Yêu** (xây quan hệ) → **Thu** giá trị. Nhớ 'Hiểu Chọn Làm Yêu Thu' — như chuyện tình có kết quả." },
  traps: ["Marketing ≠ quảng cáo/bán hàng. Quảng cáo chỉ là 1 phần của Promotion.", "4P nhìn từ DN, 4C nhìn từ khách — đừng ghép sai cặp (Place↔Convenience, Price↔Cost).", "Myopia = quên **needs**, không phải quên đối thủ."],
  cards: [
    ["Marketing (Kotler et al., 2024) là gì?", "Quá trình DN **tạo giá trị cho KH** và **xây quan hệ KH mạnh** để **thu lại giá trị** từ KH."],
    ["Marketing management là gì?", "**Nghệ thuật và khoa học chọn thị trường mục tiêu** và xây dựng quan hệ có lợi nhuận với họ."],
    ["4 nền tảng kinh doanh (Some business fundamentals)?", "1) Mọi tổ chức có KH. 2) Mục tiêu = thoả mãn KH dài hạn. 3) Dựa vào quy trình marketing. 4) Phải làm tốt hơn đối thủ."],
    ["4P gồm gì, kèm yếu tố nào?", "**Product** (chất lượng, đặc điểm, tên hiệu, bao gói) · **Price** (giá niêm yết, chiết khấu, điều khoản) · **Place** (kênh, phủ sóng, địa điểm, tồn kho, vận chuyển) · **Promotion** (quảng cáo, khuyến mãi, PR)."],
    ["4C gồm gì?", "**Consumer solutions**, **Cost**, **Convenience**, **Communication**."],
    ["Ghép 4P ↔ 4C.", "Product–Consumer solutions · Price–Cost · Place–Convenience · Promotion–Communication."],
    ["Nêu các lý do 4P bị phê phán.", "Không hợp thách thức nay · 'hộp công cụ' đơn giản hoá · khó áp dụng cho dịch vụ/tổ chức/truyền thông mới · nhìn từ nhà SX · định nghĩa yếu · thiếu giữ chân KH."],
    ["Drucker: chức năng cơ bản của marketing?", "**Thu hút và giữ chân khách hàng có lợi nhuận.** 4P thu hút được khách, nhưng để **giữ chân** cần làm nhiều hơn."],
    ["Marketing giao dịch khác marketing quan hệ thế nào?", "Giao dịch: bán đơn lẻ, giá, ngắn hạn, tiếp xúc gián đoạn. Quan hệ: giữ chân KH, giá trị, dài hạn, liên tục, chất lượng toàn diện, hợp tác."],
    ["Marketing myopia là gì?", "Chỉ tập trung vào **mong muốn hiện có**, đánh mất **nhu cầu tiềm ẩn** của người tiêu dùng."],
    ["Value proposition là gì?", "Tập hợp **lợi ích/giá trị** DN **hứa sẽ mang lại** cho KH để thoả mãn nhu cầu của họ."],
    ["Exchange (trao đổi) là gì? Cho ví dụ.", "Nhận thứ mình muốn từ ai đó bằng cách **đưa lại thứ khác**. Ví dụ: tiền–hàng; quyên góp–cảm giác tốt; phiếu bầu–lời hứa chính trị; phí thành viên–sự gắn kết."],
    ["Market offering là gì?", "Tổ hợp **sản phẩm, dịch vụ, thông tin, trải nghiệm** đưa ra thị trường để thoả mãn nhu cầu/mong muốn."],
    ["2 câu hỏi của chiến lược marketing hướng KH?", "Phục vụ **khách hàng nào**? Phục vụ họ **tốt nhất bằng cách nào**?"],
    { t: "order", f: "Sắp xếp 5 bước quá trình marketing (mô hình đơn giản).", items: ["Hiểu thị trường & nhu cầu KH", "Thiết kế chiến lược hướng KH", "Xây chương trình marketing tích hợp", "Xây quan hệ khách hàng", "Thu lại giá trị từ KH"], src: "ngoai" },
    { f: "5 quan điểm quản trị marketing?", b: "**Sản xuất · Sản phẩm · Bán hàng · Marketing · Marketing đạo đức xã hội.**", src: "ngoai" },
    { f: "Quan điểm SẢN XUẤT: KH ưa gì? DN làm gì?", b: "KH ưa SP **rẻ, sẵn có** → DN SX hàng loạt, giảm chi phí, phân phối rộng.", src: "ngoai" },
    { f: "Quan điểm SẢN PHẨM: KH ưa gì? DN làm gì?", b: "KH ưa SP **chất lượng/tính năng cao nhất** → DN dồn sức hoàn thiện SP (dễ dính marketing myopia).", src: "ngoai" },
    { f: "Quan điểm BÁN HÀNG: dấu hiệu nhận biết?", b: "DN **đẩy mạnh quảng cáo, khuyến mãi, bán hàng để TIÊU THỤ** (vd xả hàng tồn kho) — lấy SP có sẵn đi tìm khách.", src: "ngoai" },
    { f: "Quan điểm MARKETING khác quan điểm bán hàng ở đâu?", b: "Marketing: **bắt đầu từ nhu cầu KH mục tiêu** (ngoài vào trong), thoả mãn tốt hơn đối thủ. Bán hàng: **bắt đầu từ SP có sẵn** (trong ra ngoài).", src: "ngoai" },
    { f: "Quan điểm MARKETING ĐẠO ĐỨC XÃ HỘI?", b: "Cân bằng **lợi nhuận DN – thoả mãn KH – lợi ích xã hội/môi trường**.", src: "ngoai" },
    { f: "Giá trị dành cho khách hàng = ?", b: "**Tổng giá trị nhận được − tổng chi phí KH bỏ ra** (tiền, thời gian, công sức, tâm lý).", src: "ngoai" },
    { f: "Sự thoả mãn của KH là gì? Khi nào hài lòng/thất vọng?", b: "So sánh **kết quả cảm nhận** với **kỳ vọng**. ≥ kỳ vọng: hài lòng; < kỳ vọng: thất vọng; vượt xa: vui sướng, trung thành.", src: "ngoai" }
  ]
});

/* ───────────── CHƯƠNG 2: Môi trường marketing ───────────── */
MKT.addChapter({
  no: 2, id: "ch2", title: "Phân tích môi trường marketing", short: "Môi trường", color: "#14B8A6",
  district: "Đài Khí tượng", icon: "🌦️",
  hook: "Môi trường marketing như **thời tiết**: bạn không điều khiển được mưa gió (vĩ mô) nhưng chọn được ô hay áo mưa; còn **đội mình, nhà cung cấp, đối thủ** (vi mô) thì tác động được.",
  essayLinks: ["E2"],
  map: ["Môi trường marketing", "Vi mô: nội bộ · nhà cung ứng · khách hàng · trung gian · đối thủ · công chúng", "Vĩ mô: Dân số · Kinh tế · Tự nhiên · Công nghệ · Chính trị-luật · Văn hoá-xã hội · Quốc tế"],
  key: [
    { h: "Khái niệm & đặc trưng", items: [
      "Tổng hợp **yếu tố, lực lượng bên trong và bên ngoài** DN ảnh hưởng tới quyết định marketing và quan hệ với KH.",
      "Tác động **tích cực (cơ hội)** hoặc **tiêu cực (đe doạ)**; **luôn biến đổi**."] },
    { h: "MÔI TRƯỜNG VI MÔ (6 nhóm)", items: [
      "a) **Nội bộ DN**: các bộ phận, nguồn lực (nhân sự, tài chính, marketing, SX–công nghệ, thông tin) → **marketing nội bộ**",
      "b) **Nhà cung ứng** → **marketing đầu vào**", "c) **Khách hàng** → quyền lực KH; **CRM**",
      "d) **Trung gian marketing**: thương mại, phân phối chuyên nghiệp, lưu thông hàng hoá, dịch vụ marketing, tài chính–tín dụng",
      "e) **Đối thủ cạnh tranh** (4 cấp)", "f) **Giới công chúng** (có thể ủng hộ hoặc chống lại)"] },
    { h: "4 cấp cạnh tranh", items: [
      "1. **Cạnh tranh mong muốn**: cùng 1 ngân sách, chọn mua thứ khác nhau (sách, mỹ phẩm, du lịch, xem phim)",
      "2. **Giữa các loại hàng khác nhau, cùng 1 nhu cầu**: [[ô tô – xe đạp – máy bay]]",
      "3. **Các kiểu hàng trong cùng ngành hàng**: [[máy phát điện công suất khác nhau]]",
      "4. **Cùng sản phẩm, khác nhãn hiệu** → **quyết liệt nhất**"] },
    { h: "MÔI TRƯỜNG VĨ MÔ (7 yếu tố — DN KHÔNG kiểm soát được)", items: [
      "**Nhân khẩu**: tốc độ tăng dân số, cơ cấu tuổi, quy mô hộ gia đình, đô thị hoá, nghề nghiệp, học vấn [[xu hướng sống độc thân]]",
      "**Kinh tế**: tăng trưởng, lãi suất, tỷ giá, lạm phát, thuế", "**Tự nhiên**: chi phí tăng, ô nhiễm, thiếu nguyên liệu thô → dùng nguyên liệu thay thế",
      "**Khoa học–công nghệ**: công nghệ mới, sáng tạo SP, cơ hội thị trường mới", "**Chính trị–pháp luật**: ổn định chính phủ, luật DN, chính sách, **bảo vệ người tiêu dùng**",
      "**Văn hoá–xã hội**: tập tục, giá trị (tốt/xấu, đúng/sai) → ảnh hưởng chọn mặt hàng, nhãn hiệu, màu sắc, kênh, quảng cáo",
      "**Quốc tế**: toàn cầu hoá; vấn đề toàn cầu (ô nhiễm, nóng lên, bệnh tật, khủng hoảng, khủng bố)"] },
    { h: "Phân tích để làm gì?", items: ["**Vi mô** → tìm biện pháp **cải thiện, tạo ảnh hưởng thuận lợi**.", "**Vĩ mô** → **theo dõi, nắm bắt, xử lý kịp thời** để **thích ứng** với thay đổi."] }
  ],
  mnemonic: { title: "Vĩ mô 7 chữ: DÂN – TIỀN – ĐẤT – MÁY – LUẬT – TỤC – THẾ GIỚI", text: "**Dân** (nhân khẩu) · **Tiền** (kinh tế) · **Đất** (tự nhiên) · **Máy** (công nghệ) · **Luật** (chính trị–pháp luật) · **Tục** (văn hoá–xã hội) · **Thế giới** (quốc tế)." },
  traps: ["Nhà cung ứng, trung gian, đối thủ, công chúng = **VI MÔ** (dù ở 'bên ngoài' DN).", "Cạnh tranh **cùng nhãn hiệu khác nhau** mới là cấp 4 (khốc liệt nhất), không phải cấp 1.", "Vĩ mô = **không kiểm soát được**; vi mô = có thể tác động."],
  cards: [
    ["Môi trường marketing là gì?", "Tổng hợp mọi **yếu tố & lực lượng bên trong và bên ngoài** DN có ảnh hưởng tích cực/tiêu cực tới hoạt động & quyết định marketing và quan hệ với KH."],
    ["Môi trường marketing vi mô là gì? Gồm mấy nhóm?", "Hoạt động của các DN, cá nhân khác **ảnh hưởng trực tiếp/gián tiếp** tới DN. Gồm **6**: nội bộ, nhà cung ứng, khách hàng, trung gian marketing, đối thủ, công chúng."],
    ["Môi trường vĩ mô là gì? Đặc điểm then chốt?", "Các yếu tố, lực lượng **xã hội rộng lớn** tác động toàn bộ môi trường vi mô. **DN không kiểm soát được.**"],
    ["Kể 7 yếu tố vĩ mô.", "Nhân khẩu · Kinh tế · Tự nhiên · Khoa học–công nghệ · Chính trị–pháp luật · Văn hoá–xã hội · Quốc tế."],
    ["Marketing nội bộ / marketing đầu vào gắn với yếu tố nào?", "Nội bộ → yếu tố bên trong DN. Đầu vào → nhà cung ứng."],
    ["4 cấp độ cạnh tranh?", "Mong muốn · Giữa các loại hàng thoả mãn cùng nhu cầu · Các kiểu hàng cùng ngành · Cùng SP khác nhãn hiệu (khốc liệt nhất)."],
    ["Ví dụ cạnh tranh giữa ô tô – xe đạp – máy bay là cấp nào?", "Cấp 2: **các loại hàng khác nhau cùng thoả mãn một nhu cầu** (đi lại)."],
    ["Trung gian marketing gồm những loại nào?", "Trung gian thương mại · hãng phân phối chuyên nghiệp · tổ chức lưu thông hàng hoá · tổ chức dịch vụ marketing · tổ chức tài chính–tín dụng."],
    ["Giới công chúng là gì?", "Nhóm bất kỳ quan tâm hoặc có thể quan tâm và ảnh hưởng tới hoạt động công ty; có thể **ủng hộ hoặc chống lại**."],
    ["Biến số của môi trường kinh tế?", "Tốc độ tăng trưởng · lãi suất · tỷ giá · lạm phát · chính sách thuế."],
    ["Mục đích phân tích vi mô vs vĩ mô?", "Vi mô: cải thiện, tạo ảnh hưởng thuận lợi. Vĩ mô: theo dõi, thích ứng kịp thời với thay đổi."],
    ["Xu hướng sống độc thân tăng thuộc môi trường nào?", "**Nhân khẩu** (cơ cấu hộ gia đình) → gợi ý: SP/suất ăn nhỏ, căn hộ nhỏ, dịch vụ giao hàng…"]
  ]
});

/* ───────────── CHƯƠNG 3: Nghiên cứu thị trường ───────────── */
MKT.addChapter({
  no: 3, id: "ch3", title: "Phương pháp nghiên cứu thị trường", short: "Nghiên cứu TT", color: "#0EA5E9",
  district: "Phòng Thám tử", icon: "🔍",
  hook: "Nghiên cứu thị trường = **phá án**: đặt câu hỏi đúng → tìm manh mối **có sẵn (thứ cấp)** → đi hỏi/quan sát **tận nơi (sơ cấp)** → kết luận cho sếp.",
  essayLinks: ["E3"],
  map: ["1 Xác định vấn đề", "2 Lập kế hoạch", "3 Thứ cấp", "4 Sơ cấp", "5 Xử lý", "6 Báo cáo & đề xuất"],
  key: [
    { h: "Khái niệm", items: ["Nghiên cứu thị trường = quá trình **thu thập và phân tích một cách có hệ thống** thông tin/dữ liệu về các vấn đề liên quan tới hoạt động marketing."] },
    { h: "5 loại thị trường", items: [
      "**Hiện tại** (actual): phần TT DN đang nắm", "**Tiềm năng** (potential): một phần KH của đối thủ + KH chưa từng mua",
      "**Hỗn hợp** (mix): phần của DN + của đối thủ", "**Lý thuyết** (theory) = hiện tại + tiềm năng", "**Thực nghiệm** (test): nơi **bán thử** SP"] },
    { h: "Quy trình 6 bước", items: ["1 **Xác định vấn đề** NC (đối tượng, mục đích, phạm vi)", "2 **Lập kế hoạch** NC", "3 Thu thập TT **thứ cấp**", "4 Thu thập TT **sơ cấp**", "5 **Xử lý** kết quả (nhập → xử lý bằng Excel/SPSS → phân tích)", "6 **Báo cáo** & đề xuất biện pháp marketing"] },
    { h: "Thứ cấp vs Sơ cấp", items: [
      "**Thứ cấp** (đã công bố): ✔ rẻ, nhanh, nhiều nguồn · ✘ **không đúng mục đích, cũ, mâu thuẫn** giữa các nguồn · nguồn: trong/ngoài DN",
      "**Sơ cấp** (chưa công bố): ✔ **đúng mục đích**, kiểm soát được phương pháp, không mâu thuẫn, giải đáp cái thứ cấp chưa trả lời · ✘ **tốn thời gian, chi phí**, không có số liệu thống kê, góc tiếp cận hạn chế"] },
    { h: "3 phương thức nghiên cứu", items: ["**Quan sát**: dùng mắt quan sát đối tượng", "**Điều tra khảo sát**: hợp nhất để thu thông tin **mô tả**", "**Thử nghiệm**: hợp nhất để tìm **quan hệ nhân quả**"] },
    { h: "Chọn mẫu & công cụ", items: [
      "**Mẫu** = tập nhỏ của đám đông, đại diện cho tổng thể. Trả lời 3 câu: **ai, bao nhiêu, chọn thế nào**. → mẫu **xác suất** / **phi xác suất**.",
      "3 phương pháp thu thập sơ cấp: **phỏng vấn · quan sát · bảng câu hỏi**.",
      "**Câu hỏi đóng**: có sẵn phương án trả lời · **Câu hỏi mở**: không có sẵn phương án."] }
  ],
  mnemonic: { title: "'XÁC – LẬP – THỨ – SƠ – XỬ – BÁO'", text: "**Xác** định → **Lập** kế hoạch → **Thứ** cấp → **Sơ** cấp → **Xử** lý → **Báo** cáo. Thứ cấp luôn đi **trước** sơ cấp (xem tài liệu có sẵn rồi mới đi điều tra, đỡ tốn tiền)." },
  traps: ["Thứ cấp **trước**, sơ cấp **sau**.", "Thị trường lý thuyết = hiện tại + tiềm năng (không phải hỗn hợp).", "Thử nghiệm → nhân quả; khảo sát → mô tả."],
  cards: [
    ["Nghiên cứu thị trường là gì?", "Quá trình **thu thập & phân tích có hệ thống** thông tin về các vấn đề liên quan tới hoạt động marketing."],
    { t: "order", f: "Sắp xếp 6 bước quy trình nghiên cứu thị trường.", items: ["Xác định vấn đề nghiên cứu", "Lập kế hoạch nghiên cứu", "Thu thập thông tin thứ cấp", "Thu thập thông tin sơ cấp", "Xử lý kết quả nghiên cứu", "Báo cáo & đề xuất biện pháp marketing"] },
    ["Thị trường lý thuyết gồm gì?", "**Thị trường hiện tại + thị trường tiềm năng.**"],
    ["Thị trường thực nghiệm (test market) là gì?", "Nơi **bán thử** sản phẩm của DN."],
    ["Thông tin thứ cấp: định nghĩa + ưu/nhược?", "Đã xuất bản. Ưu: rẻ, nhanh, nhiều nguồn. Nhược: không phù hợp mục đích, cũ, mâu thuẫn giữa nguồn."],
    ["Thông tin sơ cấp: định nghĩa + ưu/nhược?", "Chưa công bố. Ưu: đúng mục đích, kiểm soát được, không mâu thuẫn. Nhược: tốn thời gian/chi phí, hạn chế góc tiếp cận."],
    ["Phương thức NC nào hợp nhất để tìm quan hệ nhân quả?", "**Nghiên cứu thử nghiệm** (tác động khác nhau lên các nhóm, so sánh khác biệt)."],
    ["Phương thức NC nào hợp nhất để thu thông tin mô tả?", "**Điều tra khảo sát.**"],
    ["Mẫu là gì? Chọn mẫu trả lời những câu hỏi nào?", "Tập con của đám đông đại diện tổng thể. Ai được chọn? Bao nhiêu người? Chọn như thế nào? (xác suất / phi xác suất)."],
    ["3 phương pháp thu thập thông tin sơ cấp?", "Phỏng vấn · Quan sát · Điều tra bằng bảng câu hỏi."],
    ["Câu hỏi đóng khác câu hỏi mở thế nào?", "Đóng: **có sẵn phương án**, chỉ việc đánh dấu. Mở: **không có sẵn phương án**, tự do trả lời."],
    ["Xử lý kết quả NC gồm các bước nào?", "Nhập dữ liệu → xử lý dữ liệu (Excel, SPSS…) → phân tích thông tin."]
  ]
});

/* ───────────── CHƯƠNG 4: Hành vi người tiêu dùng  (★ NGUỒN CỦA TỰ LUẬN 1.1 & 1.2) ───────────── */
MKT.addChapter({
  no: 4, id: "ch4", title: "Hành vi người tiêu dùng", short: "Hành vi NTD", color: "#F43F5E",
  district: "Khu Dân cư", icon: "🏘️",
  hook: "Khách hàng là một **hộp đen**: ta chỉ thấy **kích thích vào** (4P…) và **phản ứng ra** (mua gì, mua ở đâu). Chương này mở hộp: **4 nhóm yếu tố** + **5 bước ra quyết định**. ★ Ra thẳng tự luận câu 1.",
  essayLinks: ["E1"],
  map: ["Kích thích (Marketing + Môi trường)", "HỘP ĐEN: đặc tính NTD + quá trình quyết định", "Phản ứng: hàng hoá · nhãn hiệu · NCC · thời gian · khối lượng"],
  key: [
    { h: "Khái niệm", items: ["**Hành vi mua của NTD** = toàn bộ hành động NTD bộc lộ khi trao đổi SP: **điều tra, mua sắm, sử dụng, đánh giá, chi tiêu**.", "Đặc điểm thị trường NTD: quy mô lớn & tăng · đa dạng tuổi/giới/nhu cầu · mua không chỉ nhu cầu cơ bản · sở thích thay đổi theo KHKT."] },
    { h: "Mô hình hộp đen", items: ["**Kích thích**: Marketing (4P) + Môi trường (kinh tế, chính trị/luật, KHKT, văn hoá, cạnh tranh)", "**Hộp đen ý thức**: đặc tính NTD + quá trình quyết định mua", "**Phản ứng**: chọn hàng hoá, nhãn hiệu, nhà cung ứng, thời gian mua, khối lượng mua"] },
    { h: "★ 4 NHÓM YẾU TỐ ẢNH HƯỞNG (thuộc lòng!)", items: [
      "**VĂN HOÁ**: nền văn hoá · nhánh văn hoá · giao lưu & biến đổi văn hoá",
      "**XÃ HỘI**: giai tầng XH · nhóm (tham khảo) · gia đình · vai trò & địa vị",
      "**CÁ NHÂN**: tuổi & đường đời · nghề nghiệp · hoàn cảnh kinh tế · nhân cách · lối sống · cá tính & nhận thức",
      "**TÂM LÝ**: động cơ · nhận thức · hiểu biết · niềm tin & quan điểm · thái độ"] },
    { h: "4 loại hành vi mua (2 trục: mức tham gia × khác biệt thương hiệu)", items: [
      "**Phức tạp** = tham gia CAO + khác biệt NHIỀU → SP đắt, quan trọng. DN: **cung cấp thật nhiều thông tin**.",
      "**Đảm bảo hài hoà** = tham gia CAO + khác biệt ÍT → đắt, ít mua, rủi ro; quyết nhanh theo giá/điều kiện. DN: **tạo niềm tin, đánh giá giúp yên tâm**.",
      "**Thông thường (thói quen)** = tham gia THẤP + khác biệt ÍT → giá thấp, quen thuộc. DN: **sẵn hàng, giữ hình ảnh, marketing quan hệ, khuyến mãi/sự kiện** để đổi thói quen.",
      "**Tìm kiếm sự đa dạng** = tham gia THẤP + khác biệt NHIỀU → đổi nhãn vì thích thử, không vì bất mãn. DN: **đa dạng mẫu mã**."] },
    { h: "★ QUY TRÌNH 5 BƯỚC", items: [
      "**1 Nhận biết nhu cầu**: khác biệt *hiện tại ↔ mong muốn*; kích thích **bên trong** (tâm–sinh lý) / **bên ngoài**",
      "**2 Tìm kiếm thông tin** — 4 nguồn: **kinh nghiệm · cá nhân** (người thân, bạn bè) **· đại chúng** (báo chí, truyền thông, dư luận) **· thương mại** (quảng cáo, nhân viên bán hàng, bao bì)",
      "**3 Đánh giá phương án**: SP = bó **thuộc tính/lợi ích**; hình thành niềm tin theo thương hiệu; chọn SP cho **tổng giá trị thoả mãn tối đa so với chi phí**",
      "**4 Quyết định mua**: ý định mua → bị kìm bởi **thái độ người khác** + **yếu tố hoàn cảnh** (rủi ro đột xuất, sẵn hàng, điều kiện thanh toán)",
      "**5 Đánh giá sau mua**: hài lòng = 'người quảng cáo tốt nhất'; không hài lòng → **trả hàng, tìm thêm thông tin giảm khó chịu, tẩy chay, nói xấu**"] }
  ],
  mnemonic: { title: "4 nhóm: VĂN – XÃ – CÁ – TÂM  |  5 bước: NHU – TIN – ĐÁNH – QUYẾT – HẬU", text: "**Văn** hoá (bao quát nhất) → **Xã** hội (người xung quanh) → **Cá** nhân (đặc điểm riêng) → **Tâm** lý (bên trong đầu). Đi từ **ngoài vào trong**. 5 bước: **Nhu** cầu → **Tin** (thông tin) → **Đánh** giá → **Quyết** định → **Hậu** mãi (sau mua)." },
  traps: ["Chữ 'Tâm lý' có ở cả NTD (Ch4) và khách hàng tổ chức (Ch5) — nhưng 4 nhóm NTD là **Văn hoá–Xã hội–Cá nhân–Tâm lý**, còn tổ chức là **Môi trường–Tổ chức–Quan hệ cá nhân–Tâm lý**.", "Đánh giá sau mua là **bước 5**, vẫn thuộc quy trình — đừng bỏ.", "Mua phức tạp ≠ mua hài hoà: cả hai cùng 'tham gia cao', khác ở **mức khác biệt thương hiệu**.", "Tự luận: chọn yếu tố nào thì phải **giải thích VÌ SAO** nó ảnh hưởng — liệt kê suông mất điểm."],
  cards: [
    ["Hành vi mua của NTD là gì?", "Toàn bộ hành động NTD bộc lộ trong trao đổi SP: **điều tra, mua sắm, sử dụng, đánh giá, chi tiêu** cho hàng hoá/dịch vụ."],
    ["Mô hình hộp đen gồm 3 phần?", "**Kích thích** (marketing + môi trường) → **Hộp đen ý thức** (đặc tính NTD + quá trình quyết định) → **Phản ứng** (chọn hàng, nhãn hiệu, NCC, thời gian, khối lượng)."],
    ["4 nhóm yếu tố ảnh hưởng hành vi NTD?", "**Văn hoá · Xã hội · Cá nhân · Tâm lý.**"],
    ["Nhóm VĂN HOÁ gồm?", "Nền văn hoá · nhánh văn hoá · giao lưu & biến đổi văn hoá."],
    ["Nhóm XÃ HỘI gồm?", "Giai tầng xã hội · nhóm · gia đình · vai trò & địa vị xã hội."],
    ["Nhóm CÁ NHÂN gồm?", "Tuổi & đường đời · nghề nghiệp · hoàn cảnh kinh tế · nhân cách · lối sống · cá tính & nhận thức."],
    ["Nhóm TÂM LÝ gồm?", "Động cơ · nhận thức · hiểu biết · niềm tin & quan điểm · thái độ."],
    { t: "order", f: "Sắp xếp quy trình 5 bước ra quyết định mua của NTD.", items: ["Nhận biết nhu cầu", "Tìm kiếm thông tin", "Đánh giá các phương án", "Quyết định mua", "Đánh giá sau khi mua"] },
    ["Bước 1 'Nhận biết nhu cầu': bản chất & nguồn kích thích?", "Nhận ra **khác biệt giữa trạng thái hiện tại và mong muốn**; kích thích **bên trong** (tâm–sinh lý) và/hoặc **bên ngoài**. Marketer: tìm hiểu nhu cầu nào đang phát sinh, vì sao."],
    ["4 nguồn thông tin ở bước 2?", "**Kinh nghiệm** (tự trải nghiệm) · **Cá nhân** (người thân, bạn bè) · **Đại chúng** (báo chí, truyền thông, dư luận) · **Thương mại** (quảng cáo, nhân viên bán hàng, bao bì)."],
    ["Bước 3 'Đánh giá phương án' — NTD chọn theo tiêu chí nào?", "Coi SP là bó **thuộc tính/lợi ích**; có niềm tin gắn với thương hiệu; chọn SP cho **tổng giá trị thoả mãn tối đa so với chi phí** bỏ ra."],
    ["Từ ý định mua đến quyết định mua bị kìm bởi gì?", "**Thái độ của người khác** (gia đình, bạn bè, dư luận) và **yếu tố hoàn cảnh** (rủi ro đột xuất, sẵn có của SP, điều kiện thanh toán/giao dịch)."],
    ["Bước 5: khách không hài lòng thường làm gì?", "Trả lại SP · tìm thêm thông tin để giảm khó chịu · ở mức cao: **tẩy chay, tuyên truyền xấu**. 'Khách hài lòng là người quảng cáo tốt nhất.'"],
    ["Mua PHỨC TẠP: khi nào? DN làm gì?", "Tham gia cao + khác biệt thương hiệu nhiều (SP đắt, quan trọng, NTD kỹ tính). DN **cung cấp thông tin càng nhiều càng tốt**."],
    ["Mua ĐẢM BẢO SỰ HOÀ HỢP: khi nào? DN làm gì?", "Tham gia cao + ít khác biệt (đắt, ít mua, rủi ro). Cân nhắc chủ yếu **giá & điều kiện mua**. DN **tạo niềm tin, đánh giá giúp NTD yên tâm**."],
    ["Mua THÔNG THƯỜNG: khi nào? DN làm gì?", "Tham gia thấp + ít khác biệt (quen thuộc, giá thấp). DN: **duy trì sẵn hàng, hình ảnh nhãn hiệu, marketing quan hệ, khuyến mãi/sự kiện** để thu hút đổi thói quen."],
    ["Mua TÌM KIẾM SỰ ĐA DẠNG: khi nào? DN làm gì?", "Tham gia thấp + khác biệt nhiều (giá thấp, rủi ro thấp, thích mạo hiểm thử cái mới). DN **đa dạng hoá mẫu mã**."]
  ]
});

/* ───────────── CHƯƠNG 5: Hành vi mua của khách hàng tổ chức ───────────── */
MKT.addChapter({
  no: 5, id: "ch5", title: "Thị trường & hành vi mua của khách hàng tổ chức", short: "KH tổ chức (B2B)", color: "#6366F1",
  district: "Khu Công nghiệp", icon: "🏭",
  hook: "Bán cho **công ty** khác bán cho **cá nhân**: ít người mua nhưng mỗi lần mua **cực lớn**, ra quyết định bằng **cả một hội đồng** — và có cả 'cô thư ký gác cổng'.",
  essayLinks: ["E1"],
  map: ["Đặc điểm & 3 loại thị trường", "3 dạng mua", "Trung tâm mua (5 vai trò)", "4 nhóm yếu tố", "8 bước mua"],
  key: [
    { h: "Đặc điểm thị trường tổ chức", items: [
      "**Ít KH, mua khối lượng lớn**; **tập trung theo vùng địa lý** (khu công nghiệp…)", "Nhu cầu **thứ phát, thụ động**, **co dãn thấp** theo giá", "Biến động mạnh — **nguyên lý gia tốc**: cầu NTD tăng nhỏ → cầu TLSX tăng lớn",
      "**Chuyên nghiệp** hơn; **nhiều bên tham gia, lâu, phức tạp**; mua–bán **phụ thuộc nhau**", "Xu hướng: **mua trực tiếp** từ nhà SX · **thuê mua** · **tương hỗ** (chọn NCC cũng mua hàng của mình)"] },
    { h: "3 loại thị trường tổ chức", items: ["**DN mua tư liệu sản xuất** (để SX ra SP khác)", "**DN trung gian** (mua để bán lại/cho thuê kiếm lời)", "**Cơ quan nhà nước** (TW & địa phương, mua/thuê để thực hiện chức năng chính quyền)"] },
    { h: "3 dạng hành vi mua", items: ["**Mua lại không thay đổi** (straight rebuy): đặt lại y nguyên", "**Mua lại có thay đổi** (modified rebuy): đổi thông số/giá/điều kiện/NCC", "**Mua mới** (new task): mua lần đầu; **giá & rủi ro càng lớn → càng nhiều người, nhiều thông tin, càng lâu**"] },
    { h: "★ Trung tâm mua — 5 vai trò", items: ["**Người sử dụng** (Users) — vd công nhân vận hành", "**Người ảnh hưởng** (Influencers) — kỹ sư, R&D đặt thông số", "**Người quyết định** (Deciders) — TGĐ/HĐQT duyệt ngân sách", "**Người mua** (Buyers) — phòng thu mua: giấy tờ, tìm NCC, hợp đồng", "**Người kiểm soát thông tin** (Gatekeepers) — thư ký, trợ lý lọc cuộc gọi"] },
    { h: "4 nhóm yếu tố ảnh hưởng", items: ["**Môi trường** (kinh tế, lạm phát, chính sách, điều tiết CP…)", "**Tổ chức** (mua tập trung, hợp đồng dài hạn, thưởng–phạt…)", "**Quan hệ cá nhân** (vị trí, quyền hạn, không khí làm việc)", "**Tâm lý** (động cơ, nhận thức, tuổi, thu nhập, học vấn, vị trí, nhân cách)"] },
    { h: "★ Quy trình 8 bước", items: ["1 Nhận thức vấn đề", "2 Mô tả khái quát nhu cầu", "3 Xác định đặc điểm & số lượng SP", "4 Tìm kiếm nhà cung cấp", "5 Yêu cầu chào hàng", "6 Lựa chọn NCC", "7 Làm thủ tục đặt hàng", "8 Đánh giá NCC (phản ứng sau mua)"] },
    { h: "5 tiêu chuẩn chọn nhà cung cấp & bảng 'cần thiết'", items: ["**Hiệu suất · Kinh tế · Thích hợp · Thích nghi · Pháp lý**", "**Mua mới**: cả 8 bước đều cần", "**Mua lại không đổi**: chỉ cần **bước 8** (đánh giá NCC)", "**Mua lại có đổi**: bước **3 và 8** cần; các bước khác 'có thể'"] }
  ],
  mnemonic: { title: "Trung tâm mua = 'SỬ – ẢNH – QUYẾT – MUA – GÁC'", text: "Người **Sử** dụng, **Ảnh** hưởng, **Quyết** định, **Mua**, **Gác** cổng. Hình dung công ty bán máy: công nhân (sử), kỹ sư (ảnh), sếp (quyết), phòng mua (mua), thư ký (gác). Dùng ví dụ GreenFood trong slide." },
  traps: ["Mua lại không thay đổi: **chỉ bước 8** là 'cần thiết'.", "Người ảnh hưởng (đặt thông số) ≠ người quyết định (duyệt tiền).", "GreenFood: đổi sang bao bì xanh chuẩn EU = **Mua mới** (new task) vì lần đầu, rủi ro cao, NCC mới.", "Ông Bình (GĐ sản xuất, vận hành dây chuyền) = **User**, KHÔNG phải Decider."],
  cards: [
    ["Thị trường tổ chức là gì?", "Các KH tổ chức mua hàng hoá/dịch vụ để **phục vụ hoạt động của tổ chức** (là yếu tố đầu vào của họ)."],
    ["Đặc điểm cầu của thị trường tổ chức?", "**Thứ phát, thụ động, co dãn thấp**, biến động mạnh (nguyên lý gia tốc)."],
    ["Nguyên lý gia tốc là gì?", "Tăng nhỏ % trong cầu NTD → tăng **rất lớn** % trong cầu tư liệu sản xuất."],
    ["3 loại thị trường tổ chức?", "DN mua tư liệu sản xuất · DN trung gian · Cơ quan nhà nước."],
    ["3 dạng hành vi mua tổ chức?", "Mua lại không thay đổi · Mua lại có thay đổi · Mua mới."],
    ["Mua mới: đặc điểm?", "Mua lần đầu cho việc mới; **giá/rủi ro càng lớn → càng nhiều người tham gia, nhiều thông tin, càng lâu**."],
    ["5 vai trò trong trung tâm mua?", "**Người sử dụng · Người ảnh hưởng · Người quyết định · Người mua · Người kiểm soát thông tin (gatekeeper).**"],
    ["Gatekeeper là ai? Cho ví dụ.", "Người **lọc thông tin/cuộc gọi**, chặn hoặc cho nhân viên sale gặp người quyết định. VD: thư ký, trợ lý, lễ tân."],
    ["4 nhóm yếu tố ảnh hưởng mua của tổ chức?", "**Môi trường · Tổ chức · Quan hệ cá nhân · Tâm lý.**"],
    { t: "order", f: "Sắp xếp 8 bước quy trình mua của khách hàng tổ chức.", items: ["Nhận thức vấn đề", "Mô tả khái quát nhu cầu", "Xác định đặc điểm & số lượng SP", "Tìm kiếm nhà cung cấp", "Yêu cầu chào hàng", "Lựa chọn nhà cung cấp", "Làm thủ tục đặt hàng", "Đánh giá nhà cung cấp"] },
    ["5 tiêu chuẩn lựa chọn nhà cung cấp?", "Hiệu suất · Kinh tế (giá & chi phí) · Thích hợp (thuận lợi hợp tác) · Thích nghi (thích ứng thay đổi) · Pháp lý."],
    ["Mua lại không thay đổi: bước nào cần thiết?", "Chỉ **bước 8 — đánh giá nhà cung cấp**."],
    ["Xu hướng tương hỗ là gì?", "KH tổ chức thường chọn **những NCC cũng mua hàng của mình**."],
    ["Case GreenFood: kích thích đầu vào thúc đẩy đổi bao bì là gì?", "Chính trị–pháp lý (quy định EU bao bì sinh học/rPET ≥50% từ 2027) · Kinh tế–thị trường (cơ hội xuất khẩu EU) · Công nghệ (xu hướng rPET, bao bì tự phân huỷ)."],
    ["Case GreenFood: phân vai Mai – Bình – Nam – Lan – Phương?", "Mai (TGĐ) = **Decider** · Bình (GĐ sản xuất) = **User** · Nam (R&D) = **Influencer** · Lan (thu mua) = **Buyer** · Phương (thư ký) = **Gatekeeper**."]
  ]
});
