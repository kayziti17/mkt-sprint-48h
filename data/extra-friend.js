/* extra-friend.js — Bổ sung kiến thức, thẻ, câu hỏi & 4 case của cô từ on-thi-marketing.html.
   KHÔNG sửa file dữ liệu gốc (ch01-05, ch06-10, questions-1, questions-2, essays).
   Mọi mục thêm mới dùng src: "ban-be" và ID riêng (ef*, qf*) để không đụng tiến độ cũ trong localStorage. */
(function () {
  if (!window.MKT) return;

  function addKey(chNo, heading, items) {
    const ch = MKT.chapters.find(c => c.no === chNo);
    if (ch) ch.key.push({ h: heading, items });
  }

  function addCards(chNo, list) {
    const ch = MKT.chapters.find(c => c.no === chNo);
    if (!ch) return;
    list.forEach((c, i) => {
      const obj = Array.isArray(c) ? { f: c[0], b: c[1] } : c;
      ch.cards.push(Object.assign({ t: "qa", src: "ban-be" }, obj, {
        id: "ef" + chNo + "-" + String(i + 1).padStart(2, "0"),
        ch: chNo
      }));
    });
  }

  function addQs(chNo, list) {
    list.forEach((x, i) => {
      MKT.questions.push({
        id: "qf" + chNo + "-" + String(i + 1).padStart(2, "0"),
        ch: chNo,
        q: x[0], options: x[1], answer: x[2], why: x[3], trap: x[4] || "",
        src: "ban-be", lvl: x[5] || "vd"
      });
    });
  }

  /* ── 1. Bổ sung các khối Ý CHÍNH còn thiếu theo từng chương ── */
  addKey(1, "★ Bổ sung: 7P dịch vụ · Mục tiêu · Chức năng · Maslow · Trao đổi vs Giao dịch", [
    "**3 mục tiêu MKT:** lợi nhuận **tối ưu** (≠ tối đa như [[Vedan xả thải]]) · lợi thế cạnh tranh · an toàn kinh doanh (đa dạng hoá TT/SP).",
    "**4 chức năng:** nghiên cứu thị trường → hoạch định chính sách → tổ chức thực hiện → kiểm tra, đánh giá.",
    "**7P cho dịch vụ** (bể bơi, Chao Xian): 4P + **People** (con người) + **Process** (quy trình) + **Physical evidence** (cơ sở vật chất hữu hình).",
    "**Trao đổi (5 điều kiện)** vs **Giao dịch (4 điều kiện):** giao dịch = đơn vị đo lường của trao đổi (cần ≥2 vật có giá trị, điều kiện, thời gian, địa điểm đã ấn định).",
    "**Định nghĩa qua thời kỳ:** **AMA 1960** (hẹp: luồng hàng hoá từ SX → NTD) · **AMA 1985** (4P + ý tưởng) · **Kotler 2010** (không giới hạn lĩnh vực: kinh doanh, chính trị, giáo dục).",
    "**Giá trị** xảy ra **trước khi mua** (lợi ích − chi phí); **Thoả mãn** xảy ra **sau khi dùng** (kết quả vs kỳ vọng).",
    "**3 loại nhu cầu:** hiện tại · tiềm năng đã xuất hiện · tiềm năng **chưa xuất hiện** ([[Apple với smartphone cảm ứng]]). **Tháp Maslow:** sinh lý → an toàn → xã hội → được tôn trọng → tự khẳng định."
  ]);

  addKey(2, "★ Bổ sung: Nối SWOT & mẹo phân biệt nhanh Vi mô vs Vĩ mô", [
    "**Nối SWOT:** nội bộ DN → **S, W** (mạnh/yếu); vi mô bên ngoài + vĩ mô → **O, T** (cơ hội/thách thức).",
    "**Mẹo phân biệt nhanh:** nếu là **một đối tượng cụ thể** có quan hệ với DN (1 nhà cung cấp, 1 đối thủ, 1 tờ báo) → **vi mô**. Nếu là **xu hướng/chính sách chung** tác động cả ngành (lãi suất, đô thị hoá) → **vĩ mô**."
  ]);

  addKey(3, "★ Bổ sung: Phân loại bẫy hay ra", [
    "**Báo cáo bán hàng nội bộ** của chính DN (có sẵn, không thu riêng cho nghiên cứu mới) vẫn là dữ liệu **thứ cấp (nguồn bên trong)** — !!bẫy!! nghĩ 'của mình' là sơ cấp.",
    "Câu hỏi chấm **thang điểm 1–4 hay 1–5** vẫn là **câu hỏi đóng** (có sẵn phương án)."
  ]);

  addKey(4, "★ Bổ sung: Bẫy phân loại yếu tố ảnh hưởng", [
    "**Vai trò & địa vị** (nhóm Xã hội) ≠ **Nghề nghiệp** (nhóm Cá nhân): [[mua ĐT cao cấp để hợp vị trí giám đốc]] = **vai trò & địa vị**.",
    "**Lối sống** ở Ch4 = **Cá nhân**; ở Ch6 (phân đoạn) = **Tâm lý**."
  ]);

  addKey(5, "★ Bổ sung: Lời giải mẫu Case GreenFood", [
    "**3 nhà cung cấp:** A (Đức: đạt chuẩn EU nhưng giá +25%) · B (TQ: rẻ nhưng lỗi 2%) · C (VN: lỗi 0,5%, hỗ trợ 24/7 nhưng chưa có chứng chỉ EU).",
    "**Kết luận slide:** chọn **A** giai đoạn đầu để an toàn pháp lý, đồng thời ký ghi nhớ (MOU) với **C** để chuyển sang nội địa trong 2 năm."
  ]);

  addKey(6, "★ Bổ sung: 3 việc khi định vị & ưu/nhược 5 phương án TTMT", [
    "**3 việc định vị:** tạo hình ảnh cụ thể trong tâm trí KH → chọn vị thế trên TTMT → tạo khác biệt. [[Walmart 'Always Low Price' · Target 'Expect More. Pay Less']]",
    "**Ưu/nhược chính:** Đơn phân khúc (tiết kiệm nhưng rủi ro cao, khó mở rộng) · Tuyển chọn (phân tán rủi ro nhưng cần quản lý lớn) · Theo TT (uy tín trong nhóm KH nhưng khó sang nhóm khác) · Theo SP (chuyên dụng nhưng rủi ro SP thay thế) · Bao phủ toàn bộ (thế lực cao, đầu tư rất lớn)."
  ]);

  addKey(7, "★ Bổ sung: Nhãn hiệu ≠ Nhãn sản phẩm & 5 cấp độ (bình giữ nhiệt)", [
    "**Nhãn hiệu ≠ Nhãn sản phẩm:** nhãn hiệu là dấu hiệu bảo hộ theo Luật SHTT; nhãn sản phẩm là tổng thể thông tin in trên hàng theo quy định ghi nhãn hàng hoá.",
    "**5 cấp độ — ví dụ bình giữ nhiệt:** ① Cốt lõi (giữ đúng nhiệt độ) · ② Cơ bản (inox 2 lớp, 500 ml) · ③ Mong muốn (không rò, giữ nóng 12h, không mùi) · ④ Bổ sung (bảo hành, khắc tên, đổi trả) · ⑤ Tiềm năng (nắp báo nhiệt, nhắc uống qua app).",
    "**3 lớp giáo trình:** ý tưởng → hiện thực → bổ sung."
  ]);

  addKey(8, "★ Bổ sung: Công thức tài chính mở rộng & điều kiện Hớt váng", [
    "`Lợi nhuận gộp = Doanh thu − Giá vốn` · `Biên gộp = LN gộp / DT`",
    "`LN hoạt động = TR − TC` · `LN sau thuế = LN trước thuế × (1 − 20%)` · `Biên ròng = LN sau thuế / DT`",
    "`Sản lượng đạt LN mục tiêu = (FC + LN mục tiêu) / (P − AVC)`",
    "**Điều kiện Hớt váng:** đủ KH sẵn trả cao · SX nhỏ không mất lợi thế · giá cao không hút đối thủ nhanh · giá cao củng cố hình ảnh chất lượng.",
    "Ghi chú: slide/case của cô ghi chiết khấu thanh toán nhanh **`2/15 net 80`** (giảm 2% nếu trả trong 15 ngày, hạn chót 80 ngày)."
  ]);

  addKey(9, "★ Bổ sung: Tổ chức kênh & bẫy bán lẻ", [
    "**4 hình thức tổ chức kênh:** truyền thống · dọc (**VMS**) · **ngang** (cùng cấp hợp tác) · **đa kênh** (như Vinamilk).",
    "**Bẫy:** nhà SX hay bán buôn mở cửa hàng bán cho NTD cuối **vẫn là hoạt động bán lẻ**.",
    "**Vinamilk:** có >220 NPP độc quyền theo vùng nhưng mục tiêu phủ >250.000 điểm bán → chiến lược bao phủ chung vẫn là **rộng rãi**."
  ]);

  addKey(10, "★ Bổ sung: 5M của quảng cáo & Quảng cáo biện hộ = PR", [
    "**5M lập chương trình quảng cáo (Kotler):** **M**ission (mục tiêu) · **M**oney (ngân sách) · **M**essage (thông điệp) · **M**edia (phương tiện) · **M**easurement (đánh giá).",
    "!!Bẫy lớn!!: **“Quảng cáo biện hộ”** và **tài trợ có in logo** đều được slide xếp vào **PR (quan hệ công chúng)**, không phải Quảng cáo.",
    "**Chọn Đẩy hay Kéo:** hàng tiêu dùng nhanh / thương hiệu mạnh → **kéo** nhiều hơn; hàng công nghiệp / kênh dài / thương hiệu yếu → **đẩy** nhiều hơn."
  ]);

  /* ── 2. Thẻ nhớ bổ sung (gắn src: 'ban-be') ── */
  addCards(1, [
    ["7P trong marketing dịch vụ gồm thêm 3 chữ P nào?", "**People** (con người) · **Process** (quy trình) · **Physical evidence** (cơ sở vật chất hữu hình)."],
    ["Marketing theo đuổi lợi nhuận TỐI ĐA hay TỐI ƯU?", "**Tối ưu** (cao nhất trong khi vẫn đạt các mục tiêu khác). VD phản diện: Vedan xả thải chạy theo lợi nhuận tối đa."],
    ["Điểm khác giữa Giá trị và Sự thoả mãn?", "**Giá trị** xảy ra **trước khi mua** (lợi ích − chi phí). **Thoả mãn** xảy ra **sau khi dùng** (so kết quả với kỳ vọng)."],
    ["4 điều kiện giao dịch vs 5 điều kiện trao đổi?", "Giao dịch cần: ≥2 vật có giá trị, điều kiện thoả thuận, **thời gian ấn định**, địa điểm thoả thuận."],
    ["Điểm nhấn định nghĩa AMA 1960 vs Kotler 2010?", "AMA 1960: hẹp (phân phối/tiêu thụ). Kotler 2010: **không giới hạn lĩnh vực** (kinh doanh, chính trị, giáo dục)."]
  ]);
  addCards(2, [
    ["Phân tích môi trường nối với SWOT thế nào?", "Nội bộ DN → **S, W** (mạnh/yếu). Vi mô bên ngoài + vĩ mô → **O, T** (cơ hội/thách thức)."]
  ]);
  addCards(3, [
    ["Báo cáo bán hàng nội bộ dùng cho nghiên cứu mới là dữ liệu gì?", "**Thứ cấp (nguồn bên trong)** — vì đã có sẵn, không thu riêng cho cuộc nghiên cứu này."],
    ["Câu hỏi thang điểm 1–5 là đóng hay mở?", "**Câu hỏi đóng** (có sẵn các mức để chọn)."]
  ]);
  addCards(7, [
    ["Nhãn hiệu khác nhãn sản phẩm thế nào?", "Nhãn hiệu là **dấu hiệu** (Luật SHTT). Nhãn sản phẩm là **tổng thể thông tin in trên hàng** theo quy định ghi nhãn."],
    ["5 cấp độ của bình giữ nhiệt?", "Cốt lõi (giữ nhiệt) · Cơ bản (inox 2 lớp 500ml) · Mong muốn (không rò, 12h) · Bổ sung (bảo hành, khắc tên) · Tiềm năng (nắp báo nhiệt/app)."]
  ]);
  addCards(8, [
    ["Công thức sản lượng đạt lợi nhuận mục tiêu?", "`Q = (FC + LN mục tiêu) / (P − AVC)`"],
    ["Lợi nhuận sau thuế tính nhanh khi giả định thuế TNDN 20%?", "`LN sau thuế = LN trước thuế × (1 − 20%) = LN trước thuế × 0,8`"]
  ]);
  addCards(9, [
    ["Nhà SX mở cửa hàng bán cho NTD cuối có phải bán lẻ?", "**Có.** Hễ bán cho người tiêu dùng cuối cùng đều là hoạt động bán lẻ."],
    ["Vinamilk có NPP độc quyền theo vùng thì bao phủ là gì?", "**Rộng rãi (đại trà)** — vì mục tiêu là phủ >250.000 điểm bán."]
  ]);
  addCards(10, [
    ["5M của chương trình quảng cáo (Kotler)?", "**Mission** (mục tiêu) · **Money** (ngân sách) · **Message** (thông điệp) · **Media** (phương tiện) · **Measurement** (đánh giá)."],
    ["'Quảng cáo biện hộ' thuộc công cụ xúc tiến nào?", "**PR (quan hệ công chúng)** — dù tên có chữ 'quảng cáo'."]
  ]);

  /* ── 3. Câu hỏi trắc nghiệm mới không trùng lặp (src: 'ban-be') ── */
  addQs(1, [
    ["Điều nào KHÔNG phải là điều kiện để trao đổi?", ["Có ít nhất hai bên", "Mỗi bên có thứ có giá trị với bên kia", "Mỗi bên tự do chấp nhận hay từ chối", "Thời gian giao dịch đã được ấn định"], 3, "'Thời gian đã ấn định' là điều kiện của **giao dịch**, không phải của trao đổi.", "Giao dịch là đơn vị đo lường của trao đổi.", "vd"],
    ["Theo bản chất của marketing, doanh nghiệp theo đuổi mục tiêu lợi nhuận nào?", ["Lợi nhuận tối đa trong ngắn hạn", "Lợi nhuận tối ưu", "Doanh thu tối đa", "Thị phần tối đa bất kể lợi nhuận"], 1, "**Lợi nhuận tối ưu** là mức cao nhất trong khi vẫn thoả mãn các mục tiêu khác. Vedan xả thải là ví dụ chạy theo tối đa.", "", "nho"],
    ["Với dịch vụ (như bể bơi), mô hình 7P bổ sung thêm 3 yếu tố nào vào 4P?", ["People, Process, Physical evidence", "Product, People, Packaging", "Process, Profit, Positioning", "People, Public, Partner"], 0, "7P dịch vụ = 4P + **People** (con người) + **Process** (quy trình) + **Physical evidence** (cơ sở vật chất hữu hình).", "", "nho"],
    ["Trước khi mua, chị Hoa so lợi ích của máy lọc không khí với số tiền, thời gian bỏ ra và thấy đáng mua. Chị đang đánh giá:", ["Sự thoả mãn", "Giá trị dành cho khách hàng", "Chi phí sản xuất", "Giao dịch"], 1, "Cân nhắc lợi ích vs chi phí **trước khi mua** = **Giá trị**. **Thoả mãn** chỉ xảy ra sau khi dùng.", "", "vd"],
    ["Định nghĩa của Philip Kotler (2010) có điểm nhấn là:", ["Chỉ áp dụng cho doanh nghiệp", "Không giới hạn lĩnh vực áp dụng: kinh doanh, chính trị, giáo dục", "Nhấn mạnh phân phối hàng hoá", "Đồng nhất marketing với quảng cáo"], 1, "Kotler nhấn mạnh hoạt động thoả mãn nhu cầu qua trao đổi ở **mọi lĩnh vực**.", "", "nho"]
  ]);
  addQs(2, [
    ["Phân tích các yếu tố bên ngoài doanh nghiệp (vi mô bên ngoài và vĩ mô) chủ yếu giúp xác định:", ["Điểm mạnh và điểm yếu", "Cơ hội và thách thức", "Mục tiêu và chức năng", "Sản phẩm và giá"], 1, "Trong SWOT: bên trong → S, W; bên ngoài → **O, T (cơ hội & thách thức)**.", "", "vd"]
  ]);
  addQs(3, [
    ["Báo cáo bán hàng hằng tháng của chính doanh nghiệp, dùng cho cuộc nghiên cứu mới, là dữ liệu:", ["Sơ cấp vì là của doanh nghiệp", "Thứ cấp từ nguồn bên trong", "Thứ cấp từ nguồn bên ngoài", "Dữ liệu thử nghiệm"], 1, "Đã có sẵn, không thu riêng cho cuộc nghiên cứu mới → **thứ cấp (nguồn nội bộ)**.", "Bẫy: nghĩ 'của mình' là sơ cấp.", "vd"]
  ]);
  addQs(4, [
    ["Chị Mai chọn mua điện thoại cao cấp vì “phải hợp với vị trí giám đốc”. Yếu tố ảnh hưởng là:", ["Nghề nghiệp (cá nhân)", "Vai trò và địa vị (xã hội)", "Giai tầng xã hội", "Động cơ"], 1, "Thể hiện vị trí trong tổ chức = **vai trò & địa vị (nhóm Xã hội)**.", "Bẫy: 'nghề nghiệp' thuộc Cá nhân.", "vd"]
  ]);
  addQs(6, [
    ["Muối ăn là sản phẩm rất đồng nhất. Chiến lược đáp ứng thị trường phù hợp là:", ["Marketing không phân biệt", "Marketing phân biệt", "Marketing tập trung", "Chuyên môn hoá tuyển chọn"], 0, "Sản phẩm rất đồng nhất hợp với **marketing không phân biệt** (1 mix cho cả TT).", "", "vd"]
  ]);
  addQs(7, [
    ["Nhãn sản phẩm khác nhãn hiệu ở chỗ:", ["Nhãn sản phẩm là dấu hiệu được bảo hộ theo Luật Sở hữu trí tuệ", "Nhãn sản phẩm là tổng thể thông tin trên hàng hoá, nội dung theo quy định ghi nhãn", "Nhãn hiệu là thông tin bắt buộc in trên bao bì", "Không khác nhau"], 1, "Nhãn hiệu = dấu hiệu (SHTT); nhãn sản phẩm = tổng thể thông tin ghi trên bao bì hàng hoá.", "", "vd"],
    ["Với khách sạn, giường sạch và phòng yên tĩnh (khách mặc nhiên kỳ vọng) thuộc cấp độ:", ["Lợi ích cốt lõi", "Sản phẩm cơ bản", "Sản phẩm mong muốn", "Sản phẩm bổ sung"], 2, "Thuộc tính KH mặc nhiên kỳ vọng = **sản phẩm mong muốn**. Đưa đón sân bay miễn phí mới là bổ sung.", "", "vd"]
  ]);
  addQs(8, [
    ["FC = 100 triệu đ, giá bán 50.000 đ, chi phí biến đổi 30.000 đ/sản phẩm. Sản lượng hoà vốn là:", ["2.000", "3.333", "5.000", "10.000"], 2, "Q hoà vốn = 100.000.000 ÷ (50.000 − 30.000) = **5.000 sản phẩm**.", "", "vd"],
    ["AVC = 20.000 đ, FC = 60 triệu đ, sản lượng 3.000. Chi phí đơn vị (giá thành) là:", ["20.000 đ", "30.000 đ", "40.000 đ", "80.000 đ"], 2, "20.000 + 60.000.000 ÷ 3.000 = **40.000 đ**.", "", "vd"]
  ]);
  addQs(9, [
    ["Một nhà sản xuất mở cửa hàng bán cho người tiêu dùng cuối. Phát biểu đúng là:", ["Chỉ nhà bán lẻ mới được bán lẻ", "Đó vẫn là hoạt động bán lẻ, vì bán lẻ là bán cho người tiêu dùng cuối", "Đó là bán buôn", "Đó là môi giới"], 1, "Hễ bán trực tiếp cho người tiêu dùng cuối đều là **bán lẻ**.", "", "vd"],
    ["Vinamilk dùng nhà phân phối độc quyền theo vùng nhưng có hơn 250.000 điểm bán. Chiến lược bao phủ chung là:", ["Độc quyền", "Chọn lọc", "Rộng rãi", "Trực tiếp"], 2, "NPP độc quyền chỉ là cách quản lý vùng; mục tiêu phủ càng nhiều điểm bán càng tốt vẫn là **rộng rãi**.", "", "vd"]
  ]);
  addQs(10, [
    ["Trong 5M của chương trình quảng cáo, “Measurement” là:", ["Ngân sách", "Thông điệp", "Phương tiện", "Đánh giá hiệu quả"], 3, "5M: Mission · Money · Message · Media · **Measurement (đánh giá hiệu quả)**.", "", "nho"],
    ["“Quảng cáo biện hộ” thuộc công cụ:", ["Quảng cáo", "Khuyến mại", "Quan hệ công chúng", "Marketing trực tiếp"], 2, "Slide xếp quảng cáo biện hộ vào các hình thức **PR**, dù tên có chữ 'quảng cáo'.", "Bẫy từ khoá!", "vd"]
  ]);

  /* ── 4. Bổ sung 4 CASE CỦA CÔ (từ on-thi-marketing.html) ── */
  MKT.cases = [
    {
      id: "lifebuoy", ch: [8], title: "Case 1 · Lifebuoy cho tay làm bếp 500g tại WinMart",
      tag: "Ch8 · B02 & Biên LN",
      brief: [
        "Wmart bán **Lifebuoy cho tay làm bếp 500g** (1 cửa hàng, 1 tháng): Giá niêm yết `77.600đ/chai`, giá bán bình quân `68.900đ/chai`, sản lượng `600 chai/tháng`, giá vốn `45.000đ/chai`, chi phí biến đổi khác `2.000đ/chai`, FC phân bổ `5.000.000đ/tháng`.",
        "Yêu cầu: tính Doanh thu, FC/VC/TC, LN gộp & biên gộp, LN hoạt động & biên HĐ, LN sau thuế (thuế 20%) & biên ròng, đề xuất 2 giải pháp cải thiện biên LN, và liên hệ Mẫu **B02**."
      ],
      hints: [
        "Dùng **giá bán bình quân** `68.900đ` để tính doanh thu (không dùng niêm yết).",
        "LN gộp chỉ trừ **giá vốn** (`45.000đ × 600`); LN hoạt động trừ **toàn bộ TC**.",
        "Chênh lệch niêm yết − bán = `8.700đ/chai` (`11,2%`) → đang 'ăn' `5.220.000đ` lợi nhuận/tháng."
      ],
      answer: [
        "• **Doanh thu:** `600 × 68.900 = 41.340.000đ`",
        "• **FC:** `5.000.000đ` · **VC:** `600 × (45.000 + 2.000) = 28.200.000đ` · **TC:** `33.200.000đ`",
        "• **LN gộp:** `41.340.000 − 27.000.000 = 14.340.000đ` → **Biên gộp `34,7%`**",
        "• **LN hoạt động:** `41.340.000 − 33.200.000 = 8.140.000đ` → **Biên HĐ `19,7%`**",
        "• **LN sau thuế (20%):** `8.140.000 × 0,8 = 6.512.000đ` → **Biên ròng `15,8%`** (Hoà vốn ≈ `229 chai/tháng`).",
        "• **2 giải pháp:** (1) Thay giảm giá trực tiếp bằng **định giá trọn gói** (combo Lifebuoy + nước rửa chén giảm 5% tổng); (2) Đàm phán **chiết khấu thương mại** với NCC (giá vốn giảm 2.000đ → LN tăng `1.200.000đ/tháng`).",
        "• **Mẫu B02 (TT200):** Mã 01/10 (`41,34tr`), Mã 11 Giá vốn (`27tr`), Mã 20 LN gộp (`14,34tr`), Mã 25/26 CP BH&QLDN (`6,2tr`), Mã 30 LN thuần (`8,14tr`), Mã 51/60 Thuế (`1,628tr`) & LN sau thuế (`6,512tr`)."
      ]
    },
    {
      id: "blender", ch: [8], title: "Case 2 · Máy xay sinh tố Công ty A (6 bước định giá)",
      tag: "Ch8 · Edp & 6 bước",
      brief: [
        "Công ty A tung máy xay công suất cao cho gia đình trẻ đô thị: `FC = 1,8 tỷ/năm`, `AVC = 650.000đ/máy`, `LN mục tiêu = 500 triệu/năm`. Đối thủ nhập khẩu `2.500.000đ`, nội địa `900.000đ`. Cầu: `1.400.000đ → 4.000 máy` | `1.600.000đ → 3.400 máy`.",
        "Yêu cầu: đi đủ 6 bước Kotler và quyết định phản ứng khi đối thủ nội địa hạ giá còn `750.000đ`."
      ],
      hints: [
        "Mục tiêu: dẫn đầu **chất lượng tầm trung** (tránh đua giá với hàng nội 900k).",
        "So sánh `750.000đ` với `AVC = 650.000đ` → đuổi theo sẽ mất định vị & lãi."
      ],
      answer: [
        "• **Bước 1 (Mục tiêu):** dẫn đầu chất lượng tầm trung, kèm LN mục tiêu `500 triệu`.",
        "• **Bước 2 (Cầu & Edp):** `%ΔQ = −15%`, `%ΔP = +14,3%` → **`Edp ≈ −1,05`** (co dãn nhẹ). DT: `5,6 tỷ` (ở 1,4tr) vs `5,44 tỷ` (ở 1,6tr).",
        "• **Bước 3 (Chi phí):** Ở `1,6tr`: lãi góp `950k/máy`, hoà vốn `1.895 máy`, đạt mục tiêu `2.422 máy`, giá thành `≈ 1.179.000đ`, **LN `1,43 tỷ`** (cao hơn mức 1,4tr là `1,2 tỷ` dù bán ít hơn 600 máy!).",
        "• **Bước 4–5:** Giá `1,6tr` = 64% hàng nhập, 1,8× hàng nội. Dùng **giá trị cảm nhận** làm chính, kiểm bằng chi phí & giá hiện hành.",
        "• **Bước 6 (Chốt):** **`1.590.000đ`** (giá tâm lý). Đối thủ hạ `750k` → **KHÔNG giảm theo**; tăng bảo hành 24 tháng, 1 đổi 1 30 ngày, tặng cối xay khô ngắn hạn."
      ]
    },
    {
      id: "hafele", ch: [8], title: "Case 3 · Bếp từ Hafele HC-I7365B (khách ép giảm 1,5tr)",
      tag: "Ch8 · 5 CL danh mục",
      brief: [
        "Thang giá 5 bậc tại Hafele 365: ① Chefs `5,5tr` · ② Spelier `7,6tr` · ③ **Hafele HC-I7365B `10.488.000đ`** · ④ Spelier SPE `13,9tr` · ⑤ Kocher `17,679tr`.",
        "Khách đưa báo giá nơi khác đòi giảm thẳng `1,5tr` (còn `8.988.000đ`), miễn phí cắt đá và tặng bộ nồi. Xử lý bằng **5 chiến lược định giá danh mục**, không phá thang giá."
      ],
      hints: [
        "Tính lại khoảng cách bậc chủ lực ↔ phổ thông (co từ `2,89tr` xuống `1,39tr`) & cận cao cấp (`3,41tr` lên `4,91tr`).",
        "Gắn mỗi yêu cầu khách vào đúng 1 trong 5 chiến lược: dòng SP / tuỳ chọn / đi kèm bắt buộc / phụ phẩm / trọn gói."
      ],
      answer: [
        "• **Dòng sản phẩm:** giới thiệu bậc phổ thông `7,6tr` nếu khách muốn giá mềm, chỉ rõ phần hơn của Hafele.",
        "• **Sản phẩm tuỳ chọn:** giảm phí cắt đá (dịch vụ tuỳ chọn có giá riêng) thay vì hạ giá bếp.",
        "• **Đi kèm bắt buộc:** tặng bộ nồi đáy từ (giá vốn thấp, giá trị cảm nhận cao) thay cho tiền mặt.",
        "• **Phụ phẩm:** thu cũ bếp gas/hồng ngoại trợ giá `500.000đ`, bán xác máy/linh kiện cho thợ.",
        "• **Trọn gói:** combo bếp + hút mùi + chậu vòi giảm 5–8% trên tổng giá thực.",
        "• **Gói chốt:** giữ nguyên **`10.488.000đ`**, thu cũ trợ giá `500k`, mua kèm hút mùi tặng bộ nồi & miễn cắt đá."
      ]
    },
    {
      id: "vinamilk", ch: [9], title: "Case 4 · Chiến lược phân phối của Vinamilk",
      tag: "Ch9 · Kênh & Xung đột",
      brief: [
        "Vinamilk có 4 nhánh: **Trực tiếp** (650 Vinamilk Store, web/app, B2B trường/bệnh viện, Horeca) · **Hiện đại MT** (siêu thị, CVS, TMĐT, mẹ & bé) · **Truyền thống GT** (>220 NPP độc quyền vùng, đại lý cấp 1–2, >250.000 điểm bán, >80% sản lượng) · **Xuất khẩu** (>65 nước, Driftwood/Angkor Milk, Costco/Woolworths).",
        "Yêu cầu: xác định số cấp từng nhánh, chiến lược bao phủ thị trường, xung đột kênh khi mở Store/online và 1 giải pháp."
      ],
      hints: [
        "Đếm số trung gian giữa Vinamilk và NTD cuối.",
        "Cẩn thận bẫy 'NPP độc quyền theo vùng' — chiến lược bao phủ chung nhìn vào `>250.000` điểm bán!"
      ],
      answer: [
        "• **Chiều dài kênh:** Store/web/app/B2B/Horeca = **Cấp 0** · Siêu thị/CVS/mẹ&bé = **Cấp 1** · TMĐT = **0** (gian chính hãng) hoặc **1** (nhà bán khác) · GT = **Cấp 2–3** · Xuất khẩu = **Cấp 1–2**.",
        "• **Bao phủ:** **Rộng rãi (đại trà)** vì sữa là hàng tiện lợi (>250.000 điểm bán); NPP độc quyền vùng chỉ là cách **quản lý** tránh giẫm chân.",
        "• **Xung đột:** Store/app bán khuyến mại riêng → **xung đột dọc** với đại lý/tạp hoá/siêu thị; siêu thị vs tạp hoá giành khách → **xung đột ngang**.",
        "• **Giải pháp:** thống nhất **giá bán lẻ khuyến nghị** trên mọi kênh và chuyển đơn online gần nhà cho đại lý/điểm bán vùng đó giao để họ hưởng hoa hồng (hoặc tạo quy cách thùng/combo riêng cho online)."
      ]
    }
  ];
})();
