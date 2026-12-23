/* phan-tich-de.js — Phân tích đề học kỳ trước (chỉ dựa trên đề và đáp án của đề đó).
   mcq[i] khớp câu i+1 của bộ "Đề học kỳ trước": kw = từ khoá quyết định, why = vì sao đúng, no = vì sao 3 ý kia sai, tip = rút ra */
window.MKT = window.MKT || {};
MKT.phanTich = {
  overview: [
    { h: "Cấu trúc và thang điểm", md: [
      "| Phần | Nội dung | Điểm |",
      "|---|---|---|",
      "| I | 20 câu trắc nghiệm, mỗi câu 0,2 | 4,0 |",
      "| II · Câu 1 | Hành vi người tiêu dùng (a: 1,2 · b: 0,8) | 2,0 |",
      "| II · Câu 2 | STDP (a: 1,0 · b: 1,0) | 2,0 |",
      "| II · Câu 3 | Marketing mix (a: 1,0) + tính toán (b: 1,0) | 2,0 |",
      "Thời gian 60 phút." ] },
    { h: "Chương nào chiếm nhiều điểm", md: [
      "| Chương | Câu trắc nghiệm | Tự luận | Tổng điểm |",
      "|---|---|---|---|",
      "| **C6 · STDP** | 10, 11, 12, 13 | Câu 2 | **2,8** |",
      "| **C4 · Hành vi NTD** | 7, 8 | Câu 1 | **2,4** |",
      "| **C8 · Giá** | 16, 17, 20 | Câu 3b | **1,6** |",
      "| C7 · Sản phẩm | 14, 19 | | 0,4 |",
      "| C1, C2, C3 | 1–6 (mỗi chương 2) | | 1,2 |",
      "| C5, C9, C10 | 9, 15, 18 | | 0,6 |",
      "| Câu 3a (chọn 2 trong 4P) | | Câu 3a | 1,0 |",
      "➜ Riêng **C6, C4, C8 đã là 6,8/10 điểm** trong đề này. Nếu thiếu thời gian, ôn ba chương này trước." ] },
    { h: "Kiểu câu trắc nghiệm", md: [
      "| Kiểu | Số câu | Gồm câu |",
      "|---|---|---|",
      "| Đọc tình huống hoặc định nghĩa ngắn → gọi tên khái niệm | 15 | 1, 2, 3, 4, 6, 7, 10, 11, 12, 14, 15, 16, 18, 19, 20 |",
      "| Hỏi bước trong quy trình | 3 | 5, 8, 9 |",
      "| Hỏi điều kiện | 1 | 13 |",
      "| Tính toán | 1 | 17 |",
      "• Đề này **không có câu phủ định** kiểu 'NGOẠI TRỪ'.",
      "• Bốn đáp án thường **cùng một họ** (4 nhóm yếu tố, 4 chữ P, 4 giai đoạn). Cần thuộc ranh giới giữa chúng, không cần thuộc định nghĩa dài.",
      "• Ba quy trình phải thuộc thứ tự: **nghiên cứu 6 bước · mua của người tiêu dùng 5 bước · mua của tổ chức 8 bước**." ] },
    { h: "Cách làm (gợi ý của mình)", md: [
      "• Trắc nghiệm 12' · Câu 1: 14' · Câu 2: 14' · Câu 3: 16' · soát 4'.",
      "• Trắc nghiệm: đọc câu hỏi cuối trước, gạch từ khoá trong tình huống, rồi mới nhìn đáp án.",
      "• Tự luận: đáp án của đề trình bày bằng **bảng và gạch đầu dòng**, không viết đoạn văn dài. Làm theo đúng kiểu đó.",
      "• Đây là đề kỳ trước. Đề năm nay có thể đổi sản phẩm và phân bố câu." ] }
  ],

  mcq: [
    { kw: "sản phẩm tốt, khách tự mua", why: "Tin rằng chỉ cần hàng tốt là bán được = quan điểm **sản phẩm**.", no: "**Marketing:** phải bắt đầu từ nhu cầu khách. **Bán hàng:** phải ra sức đẩy bán, đây thì 'khách tự mua'. **Đạo đức xã hội:** phải có lợi ích cộng đồng.", tip: "Thấy 'tốt', 'chất lượng', 'tính năng' làm trung tâm → sản phẩm." },
    { kw: "giá, giao hàng, lắp đặt, bảo hành VÀ lợi ích nhận được", why: "Khách đặt **lợi ích** cạnh **cái phải bỏ ra** = giá trị dành cho khách hàng.", no: "**Chi phí khách hàng:** chỉ có phần bỏ ra, thiếu 'lợi ích nhận được'. **Thỏa mãn:** có sau khi dùng, so với kỳ vọng. **Trao đổi:** hành động đổi cái này lấy cái kia.", tip: "Đang cân nhắc = giá trị. Đã dùng rồi = thỏa mãn." },
    { kw: "tỷ lệ người cao tuổi tăng", why: "Cơ cấu tuổi của dân số = **nhân khẩu học**.", no: "**Chính trị – pháp luật:** luật, quy định. **Kinh tế:** thu nhập, lãi suất, lạm phát. **Công nghệ:** kỹ thuật mới.", tip: "Nói về con người (tuổi, số dân, hộ gia đình) → nhân khẩu." },
    { kw: "nhà cung cấp, khách hàng, đối thủ, công chúng", why: "Toàn là các bên quan hệ trực tiếp với doanh nghiệp = **vi mô**.", no: "**Vĩ mô:** lực lượng chung cả xã hội. **Tự nhiên, kinh tế:** chỉ là hai yếu tố con của vĩ mô.", tip: "Chỉ đích danh được 'ai' → vi mô." },
    { kw: "SAU khi xác định vấn đề", why: "Ngay sau vấn đề là **lập kế hoạch nghiên cứu**.", no: "**Báo cáo:** bước cuối. **Thu thập dữ liệu sơ cấp:** sau kế hoạch và dữ liệu thứ cấp. **Xử lý kết quả:** sau khi đã thu thập.", tip: "Vấn đề → Kế hoạch → Thứ cấp → Sơ cấp → Xử lý → Báo cáo." },
    { kw: "bằng bảng hỏi", why: "Đề đã cho công cụ: bảng hỏi → **điều tra bảng hỏi**.", no: "**Quan sát:** nhìn, không hỏi. **Phỏng vấn:** hỏi đáp trực tiếp. **Dữ liệu thứ cấp:** có sẵn, không đi hỏi ai.", tip: "Đọc kỹ công cụ mà đề nêu." },
    { kw: "gia đình, bạn bè, nhóm xã hội", why: "Ảnh hưởng từ **người xung quanh** = yếu tố xã hội.", no: "**Văn hóa:** giá trị, phong tục truyền lại. **Cá nhân:** tuổi, nghề, thu nhập, lối sống. **Tâm lý:** động cơ, niềm tin, thái độ.", tip: "Đây cũng là bảng của câu tự luận 1." },
    { kw: "điện thoại hỏng, NHẬN RA cần mua", why: "Mới nhận thấy mình thiếu = **ý thức nhu cầu** (bước 1).", no: "**Tìm kiếm thông tin, đánh giá lựa chọn, sau mua:** đều là các bước sau, tình huống chưa tới đó.", tip: "Chỉ xét đúng việc khách đang làm." },
    { kw: "SAU khi tìm kiếm nhà cung cấp", why: "Bước kế tiếp là **yêu cầu chào hàng**.", no: "**Nhận thức vấn đề:** bước 1. **Xác định quy cách:** trước khi tìm nhà cung cấp. **Lựa chọn nhà cung cấp:** sau khi đã có chào hàng, chọn ý này là nhảy cóc.", tip: "8 bước: Vấn đề → Mô tả → Quy cách → Tìm → Chào hàng → Chọn → Đặt hàng → Đánh giá." },
    { kw: "CHIA thị trường thành các nhóm", why: "Chia nhóm = **phân khúc**.", no: "**Chọn thị trường mục tiêu:** chọn nhóm để phục vụ. **Định vị:** tạo chỗ đứng trong tâm trí. **Khác biệt hóa:** tạo điểm khác đối thủ.", tip: "S chia · T chọn · D khác · P ghim." },
    { kw: "tuổi, giới tính, thu nhập", why: "Đặc điểm dân số của khách = **nhân khẩu học**.", no: "**Địa lý:** vùng, thành thị, khí hậu. **Tâm lý:** lối sống, cá tính. **Hành vi:** lợi ích tìm kiếm, tần suất, trung thành.", tip: "Ghi được trên chứng minh thư, bảng lương → nhân khẩu." },
    { kw: "MỘT phân khúc duy nhất", why: "Dồn sức vào một nhóm = **marketing tập trung**.", no: "**Không phân biệt:** một kiểu cho mọi người. **Phân biệt:** nhiều nhóm, mỗi nhóm một kiểu. **Đại trà:** chính là không phân biệt.", tip: "Hai đáp án cùng nghĩa (không phân biệt, đại trà) → loại cả hai." },
    { kw: "POD HIỆU QUẢ", why: "Điểm khác biệt đáng giá khi khách **quan tâm** và đối thủ **khó sao chép**.", no: "**Giá thấp nhất:** không bắt buộc. **Nhiều tính năng nhất:** khách không cần thì vô ích. **Quảng cáo nhiều:** không tạo ra khác biệt.", tip: "Đáp án có chữ 'luôn', 'nhất', 'chỉ cần' thường là bẫy." },
    { kw: "bao bì, nhãn hiệu, chất lượng, bảo hành", why: "Đều gắn với bản thân món hàng = **Sản phẩm**.", no: "**Giá:** mức giá, chiết khấu. **Phân phối:** kênh bán. **Xúc tiến:** quảng cáo, khuyến mãi.", tip: "Bao bì và bảo hành dễ bị nhầm sang xúc tiến." },
    { kw: "qua siêu thị, đại lý, sàn TMĐT", why: "Trả lời câu 'bán ở đâu, qua ai' = **Phân phối**.", no: "**Sản phẩm, Giá:** không liên quan tới nơi bán. **Xúc tiến:** là truyền thông; sàn TMĐT ở đây là chỗ bán.", tip: "Cùng cặp với câu 14 và 18: ba câu hỏi về 4P." },
    { kw: "chi phí đơn vị CỘNG THÊM lợi nhuận", why: "**Cộng lãi vào chi phí**.", no: "**Theo cạnh tranh:** nhìn giá đối thủ. **Theo giá trị cảm nhận:** dựa vào khách thấy đáng bao nhiêu. **Hớt váng:** đặt cao lúc mới ra.", tip: "Đề mô tả công thức thì chọn đúng tên công thức." },
    { kw: "biên lợi nhuận TRÊN GIÁ BÁN", why: "(200.000 − 140.000) / 200.000 = **30%**.", no: "**70%:** lấy chi phí / giá. **43%:** chia lãi cho chi phí (60/140). **60%:** đọc nhầm số tiền lãi 60.000 thành phần trăm.", tip: "Mẫu số là giá bán (doanh thu). Câu 3b cũng dùng đúng cách này." },
    { kw: "quảng cáo, khuyến mãi, PR, bán hàng cá nhân", why: "Bốn công cụ truyền thông = **Xúc tiến**.", no: "**Sản phẩm, Giá, Phân phối:** khuyến mãi có giảm giá nhưng vẫn là công cụ xúc tiến.", tip: "Gặp 'khuyến mãi' đừng chọn Giá." },
    { kw: "doanh số TĂNG NHANH, lợi nhuận bắt đầu tăng, đối thủ xuất hiện", why: "Ba dấu hiệu của **tăng trưởng**.", no: "**Giới thiệu:** ít người biết, chưa lãi. **Bão hòa:** doanh số đi ngang ở đỉnh. **Suy thoái:** doanh số giảm.", tip: "Nhìn động từ: tăng nhanh, đi ngang hay giảm." },
    { kw: "sản phẩm mới, giá CAO giai đoạn đầu", why: "Thu lãi từ nhóm sẵn trả cao = **hớt váng**.", no: "**Thâm nhập:** giá thấp để chiếm thị phần. **Cộng lãi:** là cách tính giá. **Theo đối thủ:** nhìn giá người khác.", tip: "Cao trước = hớt váng · thấp trước = thâm nhập." }
  ],

  essays: [
    { id: "c1", tab: "Câu 1", title: "Câu 1 (2đ) · Kem chống nắng cho sinh viên", sections: [
      { h: "Đề hỏi gì", md: [
        "• **a) 1,2đ:** bảng 4 nhóm (Văn hóa, Xã hội, Cá nhân, Tâm lý). Mỗi nhóm: **khái niệm · 1 yếu tố cụ thể · ảnh hưởng đến việc mua kem chống nắng**.",
        "• **b) 0,8đ:** 5 bước quyết định mua, đặt trong tình huống **sinh viên mua kem chống nắng**.",
        "• Hai từ khoá không được bỏ: **sinh viên** và **kem chống nắng**. Ý nào không gắn với hai từ này là ý chung chung." ] },
      { h: "Điểm nằm ở đâu", md: [
        "| Ý | Số phần | Mỗi phần | Tổng |",
        "|---|---|---|---|",
        "| a) 4 nhóm yếu tố | 4 | 0,3 | 1,2 |",
        "| b) 5 bước | 5 | 0,16 | 0,8 |",
        "➜ Điểm chia đều, nên **viết đủ 9 dòng trước**, rồi mới thêm ý cho dòng nào còn mỏng." ] },
      { h: "Đáp án của đề · phần a", md: [
        "| Nhóm | Các yếu tố | Chọn | Ảnh hưởng |",
        "|---|---|---|---|",
        "| Văn hóa | Nền văn hóa; nhánh văn hóa; giao lưu và biến đổi văn hóa | Giao lưu, biến đổi | Trào lưu skincare Hàn, Nhật → dùng kem hằng ngày, không chỉ khi du lịch |",
        "| Xã hội | Giai tầng; nhóm; gia đình; vai trò và địa vị | Nhóm | Xem review của bạn bè, KOL/KOC trước khi mua |",
        "| Cá nhân | Tuổi, đường đời; nghề; kinh tế; nhân cách; lối sống; cá tính | Lối sống | Hay ở ngoài trời → ưu tiên loại nhanh thấm, không nhờn |",
        "| Tâm lý | Động cơ; nhận thức; hiểu biết; niềm tin; thái độ | Nhận thức | Hiểu tác hại UV → quan tâm; nghĩ chỉ cần chống khi nắng gắt → ít mua |" ] },
      { h: "Đáp án của đề · phần b", md: [
        "| Bước | Nội dung | Sinh viên làm gì |",
        "|---|---|---|",
        "| 1. Nhận biết nhu cầu | Khác biệt giữa hiện tại và mong muốn | Da sạm, rát khi đi xe máy; thấy bạn dùng |",
        "| 2. Tìm kiếm thông tin | Nguồn cá nhân, thương mại, công cộng, kinh nghiệm | Hỏi bạn, xem TikTok, đọc đánh giá, xem SPF/PA |",
        "| 3. Đánh giá phương án | So nhãn hiệu theo thuộc tính quan trọng | Giá, chỉ số chống nắng, độ bết, an toàn, uy tín |",
        "| 4. Quyết định mua | Chọn nhãn, nơi, lúc; bị người khác và tình huống tác động | Mua ở cửa hàng hoặc sàn, khi có mã giảm |",
        "| 5. Đánh giá sau mua | So kỳ vọng với thực tế | Hài lòng thì mua lại, giới thiệu; kích ứng thì bỏ, chê |" ] },
      { h: "Học được gì từ cách trả lời", md: [
        "• Đáp án **kể đủ các yếu tố của từng nhóm** rồi mới chọn một. Kể thêm chỉ tốn một dòng mà cho thấy bạn thuộc bài.",
        "• Đề yêu cầu 'nêu khái niệm' nhưng bảng đáp án không có cột này. Cứ viết thêm một cụm ngắn cạnh tên nhóm cho chắc.",
        "• Câu ảnh hưởng theo mẫu **đặc điểm sinh viên → hành vi mua**: 'hay ở ngoài trời → ưu tiên loại nhanh thấm'.",
        "• Phần b có hai cột: lý thuyết một dòng, ví dụ một dòng. Không cần phần 'marketer nên làm gì' vì đề không hỏi." ] },
      { h: "Dễ mất điểm", md: [
        "• Chỉ viết 1 nhóm rồi phân tích rất dài: mất 0,9đ của ba nhóm còn lại.",
        "• Đảo thứ tự bước 2 và 3, hoặc quên bước 5.",
        "• Đáp án ghi 'nhận thức' ở cả nhóm Cá nhân lẫn Tâm lý. Khi viết, đặt **nhận thức ở Tâm lý** cho rõ." ] }
    ] },

    { id: "c2", tab: "Câu 2", title: "Câu 2 (2đ) · Bánh canh ăn liền BC Food (STDP)", sections: [
      { h: "Đề hỏi gì", md: [
        "• **a) 1,0đ:** S và T: xác định **phân khúc khách hàng chính** và giải thích ngắn.",
        "• **b) 1,0đ:** D và P: đúng **1 điểm khác biệt (POD)** và **1 câu định vị**.",
        "• Dữ kiện đề cho: **người trẻ**, cần **bữa ăn nhanh**. Cả bốn chữ S, T, D, P đều phải bám vào đó.",
        "• Đề **không hỏi POP** và không yêu cầu vẽ sơ đồ định vị." ] },
      { h: "Đáp án của đề · S và T", md: [
        "• **Địa lý:** thành phố lớn, khu dân cư gần trường đại học, văn phòng.",
        "• **Nhân khẩu học:** 18–30 tuổi, sinh viên và nhân viên văn phòng.",
        "• **Tâm lý:** thích tiện lợi nhưng vẫn quan tâm chất lượng, hương vị, độ tươi.",
        "• **Hành vi:** mua đồ đông lạnh để trữ, ưu tiên dễ chế biến, tiết kiệm thời gian.",
        "• **T:** người trẻ đô thị, nhất là sinh viên và dân văn phòng có tủ lạnh, muốn ăn nhanh nhưng vẫn chuộng thịt thật và vị truyền thống.",
        "• **Lý do:** muốn ăn nhanh mà không lệ thuộc đồ ăn liền thường · trữ được trong ngăn đông · dễ mua ở siêu thị, cửa hàng thực phẩm." ] },
      { h: "Đáp án của đề · D và P", md: [
        "• **POD:** dùng **thịt thật và cốt nước hầm xương chuẩn bị sẵn**, nấu nhanh mà không phải sơ chế hay ninh nước dùng.",
        "• Giải thích POD: hợp nhu cầu ăn nhanh mà vẫn như tự nấu · khác loại chỉ có sợi và gói gia vị · trữ đông tiện dùng.",
        "• **Định vị là gì:** tạo cho sản phẩm một vị trí rõ ràng, khác biệt, đáng nhớ trong tâm trí khách hàng mục tiêu.",
        "• **Khung câu:** Dành cho [khách hàng], [nhãn hiệu] là [loại sản phẩm] mang lại [lợi ích] vì [điểm khác biệt].",
        "• **Câu mẫu:** *Dành cho sinh viên và nhân viên văn phòng trẻ bận rộn, Bánh canh BC Food là bánh canh đông lạnh mang lại bữa ăn nhanh, tiện mà vẫn đậm vị truyền thống, vì dùng thịt thật và nước hầm xương chuẩn bị sẵn.*" ] },
      { h: "Học được gì từ cách trả lời", md: [
        "• **S đủ 4 tiêu thức**, mỗi tiêu thức một dòng gắn với món ăn.",
        "• **T = một nhóm cụ thể + 3 lý do.** Lý do gồm nhu cầu, cách dùng và nơi mua được.",
        "• Một ý xuyên suốt (thịt thật, nước hầm) đi từ T sang POD sang câu định vị. Người chấm thấy bài nhất quán.",
        "• Viết **định nghĩa định vị + khung câu** trước câu mẫu: hai dòng dễ ăn điểm." ] },
      { h: "Dễ mất điểm", md: [
        "• Nêu 3–4 điểm khác biệt trong khi đề xin **1**.",
        "• Câu định vị thiếu vế 'vì…'.",
        "• Đề ghi **'ăn liền'** nhưng đáp án triển khai theo hướng **đông lạnh**. An toàn hơn là giữ đúng chữ của đề, hoặc ghi rõ bạn đề xuất dạng đông lạnh." ] }
    ] },

    { id: "c3", tab: "Câu 3", title: "Câu 3 (2đ) · Máy hút bụi: 4P và tính toán", sections: [
      { h: "Đề hỏi gì", md: [
        "• **a) 1,0đ:** chọn **2 trong 4P**, đề xuất và giải thích ngắn. Mỗi P 0,5đ.",
        "• **b) 1,0đ:** doanh thu, tổng chi phí, lợi nhuận, biên lợi nhuận **trên doanh thu**.",
        "• Dữ kiện: **đô thị trẻ** · giá **4.500.000** · chi phí bình quân **3.000.000** · bán **500** cái." ] },
      { h: "Đáp án của đề · phần a", md: [
        "• Mở đầu 1 dòng: **Marketing mix** là tập hợp 4P (Sản phẩm, Giá, Phân phối, Xúc tiến) doanh nghiệp phối hợp để tác động đến thị trường mục tiêu.",
        "| P chọn | Đề xuất | Giải thích |",
        "|---|---|---|",
        "| Phân phối | Online là chính (sàn, website, fanpage); trưng bày ở điện máy và điểm thử tại trung tâm thương mại; giao trong ngày, đổi trả 7 ngày | Người trẻ quen mua online, nhưng món 4,5 triệu cần được thử; giao nhanh, đổi trả giảm rủi ro |",
        "| Xúc tiến | Video ngắn hút nệm, sofa; KOC/KOL nhà cửa; livestream kèm mã giảm, tặng phụ kiện; giới thiệu bạn bè | Người trẻ tin mạng xã hội và người dùng thật; ưu đãi thúc mua |" ] },
      { h: "Đáp án của đề · phần b", md: [
        "| Chỉ tiêu | Công thức và thay số | Kết quả |",
        "|---|---|---|",
        "| Doanh thu | Giá × Số lượng = 4.500.000 × 500 | 2.250.000.000đ |",
        "| Tổng chi phí | Chi phí bình quân × Số lượng = 3.000.000 × 500 | 1.500.000.000đ |",
        "| Lợi nhuận | Doanh thu − Tổng chi phí | 750.000.000đ |",
        "| Biên lợi nhuận | Lợi nhuận / Doanh thu × 100% | 33,33% |",
        "• **Kiểm tra nhanh:** (4.500.000 − 3.000.000) / 4.500.000 = 33,33%.",
        "• **Nhận xét:** cứ 100 đồng doanh thu thu về khoảng 33 đồng lãi." ] },
      { h: "Học được gì từ cách trả lời", md: [
        "• Mỗi P gồm **việc cụ thể** (kênh nào, làm gì, bao lâu) và **lý do gắn khách**. Câu 'bán online và quảng cáo nhiều' quá chung.",
        "• Đáp án chọn Phân phối và Xúc tiến. Đề cho chọn **2 bất kỳ**, hãy lấy 2 P bạn viết chắc nhất.",
        "• Phần b làm trước cũng được: 1 điểm chắc chắn, mất khoảng 3 phút.",
        "• Viết thêm dòng kiểm tra và nhận xét: tốn 20 giây, tự bắt được lỗi bấm máy." ] },
      { h: "Dễ mất điểm", md: [
        "• Chia lợi nhuận cho **chi phí** ra 50%. Đề yêu cầu chia cho **doanh thu**: 33,33%.",
        "• Thiếu đơn vị, thiếu số 0 ở hàng tỷ.",
        "• Chỉ ghi kết quả, không ghi công thức." ] }
    ] }
  ]
};

/* Khi làm quiz đề kỳ trước: hiện thêm phần "vì sao ý khác sai" ngay dưới đáp án */
(function () {
  if (!MKT.deThat) return;
  var set = MKT.deThat.filter(function (d) { return d.id === "hk"; })[0];
  if (!set) return;
  set.qids.forEach(function (id, i) {
    var q = MKT.questions.filter(function (x) { return x.id === id; })[0];
    var a = MKT.phanTich.mcq[i];
    if (q && a) q.trap = a.no + " " + a.tip;
  });
})();
