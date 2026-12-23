/* extra-hard-qs.js — Bổ sung câu hỏi khó & vận dụng nâng cao (trích & lọc trùng từ on-thi-marketing.html).
   KHÔNG sửa file gốc. Mọi câu gắn id qh{ch}-{nn}, src: 'ban-be', lvl: 'kho' (d:3) hoặc 'vd' (d:2). */
(function () {
  if (!window.MKT) return;
  const add = (ch, list) => list.forEach((x, i) => MKT.questions.push({
    id: 'qh' + ch + '-' + String(i + 1).padStart(2, '0'),
    ch, q: x[0], options: x[1], answer: x[2], why: x[3], trap: x[4] || '', src: 'ban-be', lvl: x[5] || 'kho'
  }));
  add(1, [
  [
    "Một hãng bột giặt tài trợ học bổng và truyền thông “Áo trắng ngời sáng tương lai”, vừa bán hàng vừa vì cộng đồng. Đây là quan điểm:",
    [
      "Marketing",
      "Bán hàng",
      "Marketing đạo đức xã hội",
      "Hoàn thiện sản phẩm"
    ],
    2,
    "Có thêm lợi ích xã hội bên cạnh lợi ích doanh nghiệp và khách: marketing đạo đức xã hội.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Theo quan điểm marketing, mục tiêu cuối cùng của doanh nghiệp là:",
    [
      "Lợi nhuận nhờ tăng khối lượng hàng bán ra",
      "Lợi nhuận nhờ thỏa mãn nhu cầu khách hàng",
      "Thị phần lớn nhất",
      "Doanh thu tối đa"
    ],
    1,
    "Bán hàng: lợi nhuận nhờ tăng khối lượng bán. Marketing: lợi nhuận nhờ thỏa mãn nhu cầu khách hàng mục tiêu.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Đặc trưng của marketing truyền thống là:",
    [
      "Phát hiện nhu cầu chưa được đáp ứng rồi định hướng sản xuất",
      "Tiêu thụ bất kỳ sản phẩm nào doanh nghiệp có khả năng sản xuất",
      "Cân bằng lợi ích doanh nghiệp, khách hàng và xã hội",
      "Dựa trên hiểu biết về sự thay đổi của cầu"
    ],
    1,
    "Truyền thống: bán cái mình làm ra, dẫn tới khủng hoảng thừa khi thị trường bão hòa. Các đáp án còn lại là marketing hiện đại.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Apple tung điện thoại màn hình cảm ứng, tạo ra nhu cầu mà khách chưa từng nghĩ tới, khiến Nokia mất thị phần. Bản chất marketing được thể hiện là:",
    [
      "Marketing có điểm kết thúc rõ ràng",
      "Theo đuổi lợi nhuận tối đa",
      "Vừa thỏa mãn nhu cầu hiện tại vừa gợi mở nhu cầu tiềm năng",
      "Marketing chỉ là bán hàng"
    ],
    2,
    "Bản chất thứ ba trên slide: tác động tương hỗ giữa thỏa mãn nhu cầu hiện tại và gợi mở nhu cầu tiềm năng (Nokia – Apple).",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Minh rất muốn mua một chiếc iPhone đời mới nhưng chưa đủ tiền. Đây là:",
    [
      "Nhu cầu",
      "Ước muốn",
      "Cầu",
      "Giá trị"
    ],
    1,
    "Đã gắn với sản phẩm cụ thể (iPhone) nên là ước muốn; chưa có khả năng thanh toán nên chưa thành cầu.",
    "",
    "vd"
  ],
  [
    "Theo slide, chi phí tiêu dùng bao gồm:",
    [
      "Chỉ số tiền phải trả khi mua",
      "Tiền và thời gian đi mua",
      "Tiền, sức lực, thời gian, chi phí khắc phục hậu quả; cả chi phí mua, sử dụng và đào thải",
      "Chi phí sản xuất của doanh nghiệp"
    ],
    2,
    "Chi phí là mọi hao tổn người tiêu dùng bỏ ra, gồm chi phí mua sắm, sử dụng và đào thải sản phẩm.",
    "",
    "vd"
  ],
  [
    "Định nghĩa marketing của AMA năm 1960 nhìn marketing chủ yếu như:",
    [
      "Hoạt động thỏa mãn nhu cầu qua trao đổi",
      "Hoạt động hướng luồng hàng hóa từ người sản xuất đến người tiêu dùng",
      "Quá trình tạo giá trị và quan hệ với khách hàng",
      "Quá trình lập kế hoạch 4P"
    ],
    1,
    "AMA 1960 còn hẹp, xem marketing như phân phối, tiêu thụ.",
    "",
    "vd"
  ],
  [
    "Trước khi có smartphone, người dùng chưa biết mình cần lướt web trên điện thoại. Theo phân loại, đây là:",
    [
      "Nhu cầu hiện tại",
      "Nhu cầu tiềm năng đã xuất hiện",
      "Nhu cầu tiềm năng chưa xuất hiện",
      "Ước muốn"
    ],
    2,
    "Bản thân người tiêu dùng chưa biết đến nhu cầu đó: nhu cầu tiềm năng chưa xuất hiện.",
    "",
    "vd"
  ]
]);
  add(2, [
  [
    "Phòng kỹ thuật và phòng marketing bất đồng về ngân sách thiết kế bao bì. Để giải quyết, doanh nghiệp cần:",
    [
      "Marketing đầu vào",
      "Marketing nội bộ",
      "Quản trị quan hệ khách hàng",
      "Quan hệ công chúng"
    ],
    1,
    "Mâu thuẫn giữa các bộ phận trong doanh nghiệp thuộc yếu tố nội bộ (vi mô); slide nêu doanh nghiệp cần marketing nội bộ.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Toàn cầu hóa giúp doanh nghiệp tận dụng lợi thế so sánh nhưng phải cạnh tranh với hàng ngoại. Đây là môi trường:",
    [
      "Kinh tế",
      "Chính trị–pháp luật",
      "Quốc tế",
      "Văn hóa–xã hội"
    ],
    2,
    "Slide xếp toàn cầu hóa và các vấn đề toàn cầu vào môi trường quốc tế.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Mục đích của việc phân tích môi trường vĩ mô là:",
    [
      "Tìm biện pháp cải thiện quan hệ với nhà cung ứng",
      "Theo dõi, nắm bắt để điều chỉnh quyết định marketing kịp thời, thích ứng với thay đổi",
      "Kiểm soát các yếu tố vĩ mô",
      "Loại bỏ đối thủ cạnh tranh"
    ],
    1,
    "Vĩ mô không kiểm soát được nên chỉ theo dõi để thích ứng. Tìm biện pháp tạo ảnh hưởng thuận lợi là mục đích phân tích vi mô.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Một doanh nghiệp sản xuất máy phát điện công suất 5 kVA cạnh tranh với loại 10 kVA trong cùng ngành. Đây là cạnh tranh:",
    [
      "Mong muốn",
      "Loại sản phẩm",
      "Kiểu sản phẩm",
      "Nhãn hiệu"
    ],
    2,
    "Cùng ngành hàng, khác kiểu (công suất): cạnh tranh kiểu sản phẩm, ví dụ có trên slide.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Yếu tố nào KHÔNG thuộc môi trường vi mô?",
    [
      "Nhà cung ứng nguyên liệu",
      "Công ty vận tải thuê ngoài",
      "Tốc độ đô thị hóa",
      "Một tờ báo địa phương"
    ],
    2,
    "Đô thị hóa là xu hướng nhân khẩu học, thuộc vĩ mô. Tờ báo là công chúng, thuộc vi mô.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Một người phân vân dùng tiền thưởng Tết để đi du lịch hay mua điện thoại mới. Hãng điện thoại đang gặp cấp cạnh tranh:",
    [
      "Nhãn hiệu",
      "Kiểu sản phẩm",
      "Loại sản phẩm",
      "Mong muốn"
    ],
    3,
    "Cùng một khoản thu nhập, chọn thỏa mãn những nhu cầu khác nhau: cạnh tranh mong muốn.",
    "",
    "vd"
  ],
  [
    "Xe máy điện và xe buýt cùng đáp ứng nhu cầu đi lại trong thành phố. Đây là cạnh tranh:",
    [
      "Mong muốn",
      "Loại sản phẩm",
      "Kiểu sản phẩm",
      "Nhãn hiệu"
    ],
    1,
    "Hàng hóa khác loại nhưng thỏa mãn cùng một nhu cầu: cạnh tranh loại sản phẩm (ví dụ slide: ô tô, xe đạp, máy bay).",
    "",
    "vd"
  ],
  [
    "Kem đánh răng P/S cạnh tranh với Colgate. Đây là cấp cạnh tranh:",
    [
      "Mong muốn",
      "Loại sản phẩm",
      "Kiểu sản phẩm",
      "Nhãn hiệu"
    ],
    3,
    "Cùng sản phẩm, cùng nhu cầu, khác nhãn hiệu: cạnh tranh nhãn hiệu, gay gắt nhất.",
    "",
    "vd"
  ],
  [
    "Hội bảo vệ người tiêu dùng lên tiếng phản đối một sản phẩm của doanh nghiệp. Lực lượng này là:",
    [
      "Khách hàng",
      "Công chúng",
      "Trung gian marketing",
      "Môi trường chính trị–pháp luật"
    ],
    1,
    "Nhóm quan tâm và có thể ảnh hưởng (ủng hộ hoặc chống lại) doanh nghiệp: công chúng, thuộc vi mô.",
    "",
    "vd"
  ],
  [
    "Xu hướng sống độc thân tăng ở các thành phố lớn thuộc môi trường:",
    [
      "Văn hóa–xã hội",
      "Nhân khẩu học",
      "Kinh tế",
      "Tự nhiên"
    ],
    1,
    "Liên quan đến quy mô, cơ cấu hộ gia đình: nhân khẩu học. Đây là chủ đề thảo luận trên slide.",
    "",
    "vd"
  ],
  [
    "Giới trẻ ngày càng chuộng lối sống xanh, hạn chế đồ nhựa. Yếu tố này thuộc môi trường:",
    [
      "Tự nhiên",
      "Văn hóa–xã hội",
      "Nhân khẩu học",
      "Chính trị–pháp luật"
    ],
    1,
    "Thay đổi giá trị, quan niệm xã hội về điều tốt, điều đúng: văn hóa–xã hội. Bẫy là “tự nhiên” vì nhắc đến môi trường.",
    "",
    "vd"
  ]
]);
  add(3, [
  [
    "Muốn mô tả tỷ lệ sinh viên dùng ví điện tử theo từng năm học, phương pháp phù hợp nhất là:",
    [
      "Thử nghiệm",
      "Quan sát",
      "Điều tra khảo sát",
      "Phỏng vấn chuyên sâu một người"
    ],
    2,
    "Điều tra khảo sát thích hợp nhất cho thông tin mô tả. Thử nghiệm dùng cho quan hệ nhân quả.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Chạy thống kê dữ liệu khảo sát bằng phần mềm SPSS thuộc bước:",
    [
      "Lập kế hoạch nghiên cứu",
      "Thu thập sơ cấp",
      "Xử lý kết quả nghiên cứu",
      "Báo cáo"
    ],
    2,
    "Xử lý: nhập dữ liệu, xử lý bằng Excel hoặc SPSS, phân tích.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Chọn mẫu sao cho mọi người trong tổng thể đều có cơ hội được chọn như nhau là:",
    [
      "Chọn mẫu phi xác suất",
      "Chọn mẫu xác suất",
      "Chọn mẫu thuận tiện",
      "Chọn mẫu theo phán đoán"
    ],
    1,
    "Mẫu xác suất cho phép suy rộng kết quả. Thuận tiện và phán đoán là phi xác suất.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Xác định đối tượng, mục đích, phạm vi và các thông tin cần thu thập là nội dung của bước:",
    [
      "Xác định vấn đề nghiên cứu",
      "Lập kế hoạch nghiên cứu",
      "Thu thập thông tin thứ cấp",
      "Báo cáo"
    ],
    0,
    "Theo slide, các nội dung này thuộc bước 1. Lập kế hoạch là chọn cách thu (nguồn, phương pháp, mẫu, công cụ).",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Thị trường hỗn hợp gồm:",
    [
      "Thị trường hiện tại và tiềm năng",
      "Phần thị trường của doanh nghiệp và của đối thủ cạnh tranh",
      "Khách của đối thủ và người chưa từng mua",
      "Nơi bán thử"
    ],
    1,
    "Hỗn hợp: của mình và của đối thủ. “Khách đối thủ và người chưa từng mua” là thị trường tiềm năng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Ưu điểm nào thuộc về dữ liệu sơ cấp?",
    [
      "Chi phí thấp, thu thập nhanh",
      "Có sẵn từ nhiều nguồn",
      "Phù hợp đúng mục đích nghiên cứu",
      "Luôn có số liệu thống kê dài hạn"
    ],
    2,
    "Sơ cấp tự thu cho mục đích này nên phù hợp, kiểm soát được. Rẻ, nhanh, nhiều nguồn là ưu điểm của thứ cấp.",
    "",
    "vd"
  ],
  [
    "Nhược điểm của dữ liệu thứ cấp là:",
    [
      "Tốn nhiều thời gian và chi phí",
      "Có thể cũ, không hợp mục đích, các nguồn mâu thuẫn",
      "Khó tìm nguồn",
      "Không xử lý được bằng máy tính"
    ],
    1,
    "Tốn thời gian và chi phí là nhược điểm của sơ cấp.",
    "",
    "vd"
  ],
  [
    "Giữa thông tin thứ cấp và sơ cấp, loại nào nên thu thập trước?",
    [
      "Sơ cấp",
      "Thứ cấp",
      "Làm song song",
      "Tùy ngân sách, không có thứ tự"
    ],
    1,
    "Thứ cấp rẻ và nhanh nên làm trước; sơ cấp bù phần thứ cấp không trả lời được.",
    "",
    "vd"
  ],
  [
    "Câu hỏi “Bạn thường mua sữa ở đâu? □ Siêu thị □ Tạp hóa □ Online □ Khác” là:",
    [
      "Câu hỏi mở",
      "Câu hỏi đóng",
      "Câu hỏi thăm dò",
      "Câu hỏi thử nghiệm"
    ],
    1,
    "Đã liệt kê sẵn phương án để đánh dấu, kể cả ô “Khác”: câu hỏi đóng.",
    "",
    "vd"
  ],
  [
    "Câu hỏi “Bạn nghĩ gì về bao bì mới của sản phẩm?” với khoảng trống để tự viết là:",
    [
      "Câu hỏi đóng",
      "Câu hỏi mở",
      "Câu hỏi thang đo",
      "Câu hỏi lựa chọn"
    ],
    1,
    "Không có phương án trả lời sẵn: câu hỏi mở.",
    "",
    "vd"
  ],
  [
    "Chuỗi cà phê bán thử hai mức giá ở hai nhóm cửa hàng tương đồng trong 4 tuần rồi so doanh số. Phương pháp này là:",
    [
      "Quan sát",
      "Điều tra khảo sát",
      "Nghiên cứu thử nghiệm",
      "Thu thập thứ cấp"
    ],
    2,
    "Tác động khác nhau lên các nhóm rồi so kết quả để tìm quan hệ nhân quả: thử nghiệm.",
    "",
    "vd"
  ]
]);
  add(4, [
  [
    "Theo nhóm yếu tố ảnh hưởng đến hành vi người tiêu dùng, “lối sống” thuộc nhóm:",
    [
      "Văn hóa",
      "Xã hội",
      "Cá nhân",
      "Tâm lý"
    ],
    2,
    "Trong 4 nhóm yếu tố ảnh hưởng, lối sống là yếu tố cá nhân. Khi phân đoạn thị trường, lối sống lại là tiêu thức tâm lý.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Một người từng bị kích ứng với sản phẩm chứa cồn nên từ đó tránh mua. Yếu tố tác động là:",
    [
      "Động cơ",
      "Sự hiểu biết (kinh nghiệm)",
      "Cá tính",
      "Nhánh văn hóa"
    ],
    1,
    "Hành vi thay đổi nhờ trải nghiệm trước đó: sự hiểu biết, thuộc nhóm tâm lý.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Nhiệm vụ của marketer ở giai đoạn đánh giá sau mua là:",
    [
      "Tạo kích thích gợi nhu cầu",
      "Có mặt ở nguồn thông tin khách tin",
      "Theo dõi mức hài lòng, chăm sóc sau bán, xử lý khiếu nại",
      "Giảm rào cản thanh toán"
    ],
    2,
    "Khách không hài lòng sẽ trả hàng, tẩy chay, nói xấu, ảnh hưởng cả khách tiềm năng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Với hành vi mua thông thường, để giữ chân khách doanh nghiệp cần:",
    [
      "Cung cấp thật nhiều thông tin kỹ thuật",
      "Duy trì tính sẵn có và giữ hình ảnh nhãn hiệu trong tâm trí khách",
      "Đa dạng hóa mẫu mã liên tục",
      "Tăng giá để tạo hình ảnh cao cấp"
    ],
    1,
    "Theo slide: sẵn có, hình ảnh nhãn hiệu, marketing quan hệ, khuyến mại để lôi khách đổi thói quen.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Ở bước đánh giá phương án, người tiêu dùng có xu hướng chọn sản phẩm:",
    [
      "Có giá thấp nhất",
      "Mang lại tổng giá trị thỏa mãn lớn nhất so với chi phí bỏ ra",
      "Được quảng cáo nhiều nhất",
      "Mới nhất trên thị trường"
    ],
    1,
    "Khách chọn sản phẩm cho tổng giá trị tối đa so với chi phí mua sắm và sử dụng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Bà Lan mua một nhãn nước mắm quen thuộc mỗi tháng, giá rẻ, không so sánh nhãn khác. Đây là hành vi mua:",
    [
      "Phức tạp",
      "Đảm bảo sự hài hòa",
      "Thông thường",
      "Tìm kiếm sự đa dạng"
    ],
    2,
    "Tham gia thấp, khác biệt nhãn hiệu nhỏ: thông thường (theo thói quen).",
    "",
    "vd"
  ],
  [
    "Một sinh viên mỗi lần mua snack lại chọn vị khác cho đổi gió. Doanh nghiệp nên:",
    [
      "Cung cấp thật nhiều thông tin kỹ thuật",
      "Đa dạng hóa mẫu mã, hương vị",
      "Tạo niềm tin sau mua",
      "Chỉ giữ một hương vị"
    ],
    1,
    "Tìm kiếm sự đa dạng: đáp lại bằng đa dạng hóa mẫu mã.",
    "",
    "vd"
  ],
  [
    "Mua máy lạnh: giá cao, ít khi mua, nhưng các hãng gần giống nhau nên khách chọn theo giá và điều kiện trả góp. Đây là hành vi mua:",
    [
      "Phức tạp",
      "Đảm bảo sự hài hòa",
      "Thông thường",
      "Tìm kiếm sự đa dạng"
    ],
    1,
    "Tham gia cao nhưng khác biệt nhãn hiệu nhỏ: đảm bảo sự hài hòa.",
    "",
    "vd"
  ],
  [
    "Anh Tuấn mua ô tô đầu tiên, tìm hiểu rất kỹ, thấy các hãng khác nhau nhiều. Doanh nghiệp nên:",
    [
      "Duy trì tính sẵn có của sản phẩm",
      "Đa dạng mẫu mã",
      "Cung cấp cho khách càng nhiều thông tin càng tốt",
      "Giảm giá thường xuyên"
    ],
    2,
    "Hành vi mua phức tạp: khách cân nhắc kỹ nên cần nhiều thông tin.",
    "",
    "vd"
  ],
  [
    "Người theo đạo Hồi chỉ dùng mỹ phẩm có chứng nhận halal. Yếu tố ảnh hưởng là:",
    [
      "Nền văn hóa",
      "Nhánh văn hóa",
      "Giai tầng xã hội",
      "Niềm tin cá nhân"
    ],
    1,
    "Nhóm theo tôn giáo, vùng, dân tộc là nhánh văn hóa, thuộc nhóm văn hóa.",
    "",
    "vd"
  ]
]);
  add(5, [
  [
    "Cầu tiêu dùng chỉ tăng 10% nhưng cầu máy móc sản xuất tăng tới 200%. Hiện tượng này là:",
    [
      "Cầu co giãn thấp",
      "Nguyên lý gia tốc",
      "Xu hướng thuê mua",
      "Cầu tiềm năng"
    ],
    1,
    "Cầu tổ chức biến động mạnh: tăng nhỏ ở cầu tiêu dùng kéo tăng lớn ở cầu tư liệu sản xuất.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Bước nào cần thiết ở cả ba dạng mua của tổ chức?",
    [
      "Nhận thức vấn đề",
      "Tìm kiếm nhà cung cấp",
      "Yêu cầu chào hàng",
      "Đánh giá nhà cung cấp (phản ứng sau mua)"
    ],
    3,
    "Theo bảng trên slide, chỉ bước 8 là “cần thiết” ở cả mua mới và hai dạng mua lặp lại.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Trong mua lặp lại không thay đổi, nhà cung cấp chưa được chọn nên:",
    [
      "Giảm giá thật sâu ngay",
      "Chào mặt hàng mới hoặc khai thác sự không hài lòng của người mua với nhà cung cấp hiện tại",
      "Chờ khách tự liên hệ",
      "Kiện nhà cung cấp hiện tại"
    ],
    1,
    "Nhà cung cấp được chọn cố giữ chất lượng; nhà cung cấp chưa được chọn tìm khe hở để vào.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Tiêu chuẩn chọn nhà cung cấp xét “mức độ thích ứng của nhà cung cấp với thay đổi trong cầu của người mua” là:",
    [
      "Tiêu chuẩn hiệu suất",
      "Tiêu chuẩn thích hợp",
      "Tiêu chuẩn thích nghi",
      "Tiêu chuẩn pháp lý"
    ],
    2,
    "Thích nghi: ứng phó thay đổi. Thích hợp: thuận lợi khi hợp tác mua bán giữa hai bên.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Quy định mới của EU về bao bì xanh khiến GreenFood đổi cách mua. Trong mô hình hành vi mua của tổ chức, đây là:",
    [
      "Kích thích marketing của nhà cung cấp",
      "Kích thích môi trường (chính trị–pháp luật)",
      "Yếu tố quan hệ cá nhân",
      "Yếu tố tổ chức"
    ],
    1,
    "Lời giải trên slide xếp quy định EU vào kích thích môi trường vĩ mô chính trị–pháp lý.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Doanh nghiệp nâng địa vị bộ phận cung ứng, mua sắm tập trung hơn, tăng hợp đồng dài hạn. Đây là nhóm yếu tố:",
    [
      "Môi trường",
      "Tổ chức",
      "Quan hệ cá nhân",
      "Tâm lý cá nhân"
    ],
    1,
    "Các thay đổi trong cách tổ chức hoạt động mua thuộc yếu tố tổ chức.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "So với người tiêu dùng, cầu của khách hàng tổ chức theo giá thường:",
    [
      "Co giãn rất mạnh",
      "Co giãn thấp",
      "Luôn bằng 1",
      "Không phụ thuộc vào cầu tiêu dùng"
    ],
    1,
    "Cầu tư liệu sản xuất co giãn theo giá rất thấp, nhưng phụ thuộc mạnh vào cầu tiêu dùng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Văn phòng đặt lại đúng loại giấy in A4 từ nhà cung cấp cũ, không đổi điều kiện. Dạng mua này là:",
    [
      "Mua mới",
      "Mua lặp lại có thay đổi",
      "Mua lặp lại không thay đổi",
      "Mua thử"
    ],
    2,
    "Đặt lại y như lần trước: mua lặp lại không thay đổi.",
    "",
    "vd"
  ],
  [
    "Thư ký giám đốc lọc toàn bộ hồ sơ chào hàng trước khi chuyển lên. Vai trò của thư ký là:",
    [
      "Người mua",
      "Người ảnh hưởng",
      "Người kiểm soát thông tin",
      "Người quyết định"
    ],
    2,
    "Chặn hay cho thông tin, người bán tiếp cận: gatekeeper.",
    "",
    "vd"
  ],
  [
    "Cầu về thép tấm phụ thuộc vào cầu ô tô của người tiêu dùng. Đặc điểm này gọi là:",
    [
      "Cầu co giãn mạnh",
      "Cầu thứ phát (phát sinh)",
      "Cầu tiềm năng",
      "Cầu thay thế"
    ],
    1,
    "Cầu của tổ chức bắt nguồn từ cầu hàng tiêu dùng.",
    "",
    "vd"
  ],
  [
    "GreenFood lần đầu tìm mua bao bì xanh đạt chuẩn EU từ nhà cung cấp mới, rủi ro cao. Dạng mua là:",
    [
      "Mua lặp lại không thay đổi",
      "Mua lặp lại có thay đổi",
      "Mua mới",
      "Mua theo hợp đồng khung"
    ],
    2,
    "Sản phẩm mới, nhà cung cấp mới, đi đủ 8 bước: mua mới.",
    "",
    "vd"
  ],
  [
    "Công nhân trực tiếp vận hành dây chuyền mới có vai trò:",
    [
      "Người sử dụng",
      "Người ảnh hưởng",
      "Người mua",
      "Người quyết định"
    ],
    0,
    "Người dùng trực tiếp sản phẩm: người sử dụng.",
    "",
    "vd"
  ]
]);
  add(6, [
  [
    "Doanh nghiệp mới khởi nghiệp, nguồn tài chính hạn chế, nên chọn chiến lược đáp ứng:",
    [
      "Không phân biệt",
      "Phân biệt",
      "Tập trung",
      "Bao phủ toàn bộ"
    ],
    2,
    "Căn cứ khả năng tài chính: nguồn lực ít thì tập trung.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Tiêu chí cho điểm khác biệt: “người mua có khả năng chi trả cho sự khác biệt” là:",
    [
      "Lợi nhuận",
      "Giá cả phải chăng",
      "Vượt trội",
      "Quan trọng"
    ],
    1,
    "Giá cả phải chăng (vừa túi tiền). “Lợi nhuận” là khác biệt mang lại khả năng sinh lời thêm cho doanh nghiệp.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Bất lợi của chuyên môn hóa theo đặc tính thị trường là:",
    [
      "Rủi ro khi có sản phẩm mới thay thế",
      "Khó chuyển sang nhóm khách khác vốn đã có “chủ sở hữu”",
      "Cần đầu tư rất lớn",
      "Khó mở rộng quy mô sản xuất"
    ],
    1,
    "Rủi ro sản phẩm thay thế là bất lợi của chuyên môn hóa theo sản phẩm.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Khi vẽ và phân tích sơ đồ định vị, cần lưu ý:",
    [
      "Chỉ cần một trục giá",
      "Gắn với một thị trường cụ thể và đặt ít nhất 2 đối thủ gần nhất",
      "Đặt tất cả đối thủ trên thị trường",
      "Không cần đối thủ"
    ],
    1,
    "Ghi chú của cô trên slide: 2 trục P1, P2; ít nhất 2 đối thủ gần nhất; gắn với một thị trường cụ thể.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Hai đoạn khách phản ứng giống hệt nhau trước cùng một chương trình marketing. Hai đoạn này vi phạm yêu cầu:",
    [
      "Đo lường được",
      "Tiếp cận được",
      "Phân biệt được",
      "Quy mô đủ lớn"
    ],
    2,
    "Đoạn phải có đặc điểm riêng và đòi hỏi marketing riêng; nếu phản ứng như nhau thì nên gộp.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "POD (điểm khác biệt) được hiểu là:",
    [
      "Những gì mọi đối thủ đều có",
      "Lợi ích khách gắn riêng cho thương hiệu, đánh giá tích cực và tin là đối thủ không bằng",
      "Điểm yếu cần khắc phục",
      "Mức giá thấp nhất thị trường"
    ],
    1,
    "POP là điều kiện cần ngang đối thủ; POD là lý do khách chọn mình.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Johnson & Johnson cung cấp sữa tắm, phấn, dầu gội, kem chống muỗi cho trẻ sơ sinh. Phương án chọn thị trường mục tiêu là:",
    [
      "Chuyên môn hóa theo đặc tính sản phẩm",
      "Chuyên môn hóa theo đặc tính thị trường",
      "Chuyên môn hóa tuyển chọn",
      "Tập trung một đoạn"
    ],
    1,
    "Nhiều sản phẩm cho một nhóm khách: chuyên môn hóa theo thị trường.",
    "",
    "vd"
  ],
  [
    "Hãng chỉ sản xuất kính hiển vi, bán cho phòng thí nghiệm trường đại học, bệnh viện, viện nghiên cứu. Phương án là:",
    [
      "Chuyên môn hóa theo đặc tính sản phẩm",
      "Chuyên môn hóa theo đặc tính thị trường",
      "Bao phủ toàn bộ",
      "Tập trung một đoạn"
    ],
    0,
    "Một sản phẩm cho nhiều đoạn: chuyên môn hóa theo sản phẩm.",
    "",
    "vd"
  ],
  [
    "Volkswagen chỉ tập trung vào thị trường ô tô cỡ nhỏ. Phương án là:",
    [
      "Tập trung vào một đoạn thị trường",
      "Chuyên môn hóa tuyển chọn",
      "Bao phủ toàn bộ",
      "Chuyên môn hóa theo thị trường"
    ],
    0,
    "Chiến lược đơn phân khúc.",
    "",
    "vd"
  ]
]);
  add(7, [
  [
    "Ở giai đoạn bão hòa, xúc tiến nên:",
    [
      "Quảng cáo thông tin cho khách tiên phong",
      "Quảng cáo thuyết phục và nhắc nhở, nhấn mạnh sự khác biệt",
      "Giảm xúc tiến đến mức thấp nhất",
      "Ngừng mọi khuyến mãi"
    ],
    1,
    "Giới thiệu: thông tin. Tăng trưởng: thuyết phục. Bão hòa: thuyết phục và nhắc nhở. Suy thoái: giảm tối thiểu.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Ở giai đoạn suy thoái, quyết định phân phối nên là:",
    [
      "Mở rộng mạnh",
      "Chọn lọc và loại bỏ điểm bán kém hiệu quả",
      "Phân phối độc quyền",
      "Giữ nguyên toàn bộ"
    ],
    1,
    "Suy thoái: loại mặt hàng kém, giảm giá, phân phối chọn lọc và loại bỏ, giảm xúc tiến.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Lượng tiêu thụ tăng chậm, chi phí rất cao, chưa có lợi nhuận, cạnh tranh thấp. Sản phẩm đang ở giai đoạn:",
    [
      "Giới thiệu",
      "Tăng trưởng",
      "Bão hòa",
      "Suy thoái"
    ],
    0,
    "Đặc điểm giai đoạn giới thiệu.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Ý nghĩa nào KHÔNG thuộc việc nghiên cứu vòng đời sản phẩm?",
    [
      "Nắm quy luật vận động của sản phẩm",
      "Chủ động kế hoạch tài chính",
      "Luân chuyển sản phẩm giữa các khu vực thị trường",
      "Xác định chính xác ngày sản phẩm phải rút khỏi thị trường"
    ],
    3,
    "PLC giúp nắm xu hướng, không dự báo được chính xác ngày rút lui.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Giai đoạn nào có mức tăng lợi nhuận mạnh nhất?",
    [
      "Giới thiệu",
      "Tăng trưởng",
      "Bão hòa",
      "Suy thoái"
    ],
    1,
    "Câu hỏi trên slide. Lợi nhuận tăng mạnh nhất ở tăng trưởng.",
    "",
    "vd"
  ],
  [
    "Giai đoạn doanh số và lợi nhuận đạt mức lớn nhất là:",
    [
      "Giới thiệu",
      "Tăng trưởng",
      "Bão hòa",
      "Suy thoái"
    ],
    2,
    "Bão hòa: tiêu thụ chậm lại nhưng ở mức cao nhất, có hiệu quả quy mô.",
    "",
    "vd"
  ],
  [
    "“Rau Đà Lạt”, “Hàng Việt Nam chất lượng cao” là:",
    [
      "Nhãn hiệu tập thể",
      "Nhãn hiệu chứng nhận",
      "Chỉ dẫn địa lý",
      "Tên thương mại"
    ],
    1,
    "Chủ sở hữu cho người khác dùng để chứng nhận xuất xứ, chất lượng.",
    "",
    "vd"
  ],
  [
    "“Nước mắm Phú Quốc”, “bưởi Đoan Hùng” là:",
    [
      "Nhãn hiệu chứng nhận",
      "Chỉ dẫn địa lý",
      "Nhãn hiệu liên kết",
      "Nhãn hiệu nổi tiếng"
    ],
    1,
    "Dấu hiệu chỉ sản phẩm có nguồn gốc và danh tiếng từ một vùng.",
    "",
    "vd"
  ]
]);
  add(8, [
  [
    "Khi |E| < 1 (cầu ít co giãn), nếu doanh nghiệp tăng giá thì doanh thu:",
    [
      "Tăng",
      "Giảm",
      "Không đổi",
      "Bằng 0"
    ],
    0,
    "Lượng giảm ít hơn mức tăng giá, nên doanh thu tăng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Mục tiêu định giá “an toàn, đảm bảo sống sót” phù hợp khi:",
    [
      "Doanh nghiệp dẫn đầu chất lượng",
      "Dư thừa công suất, cạnh tranh gay gắt, cầu thay đổi",
      "Sản phẩm mới độc quyền",
      "Thị trường tăng trưởng mạnh"
    ],
    1,
    "Khi đó doanh nghiệp chấp nhận giá thấp, chỉ cần bù chi phí để trụ lại.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Định giá theo chi phí khác định giá theo người mua ở chỗ:",
    [
      "Theo chi phí bắt đầu từ khách hàng và giá trị",
      "Theo chi phí đi từ sản phẩm, chi phí rồi mới đến giá; theo người mua đi từ giá trị khách cảm nhận rồi ngược về chi phí",
      "Hai cách giống nhau",
      "Theo người mua không cần tính chi phí"
    ],
    1,
    "Hai chuỗi trên slide đi ngược chiều nhau.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Thị trường chỉ có một người bán duy nhất là:",
    [
      "Cạnh tranh hoàn hảo",
      "Cạnh tranh độc quyền",
      "Độc quyền nhóm",
      "Độc quyền hoàn toàn"
    ],
    3,
    "Độc quyền hoàn toàn: người bán có quyền định giá cao nhất, thường bị nhà nước điều tiết.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Máy in bán rẻ, hộp mực thay thế bán đắt. Đây là định giá:",
    [
      "Sản phẩm tùy chọn",
      "Sản phẩm đi kèm bắt buộc",
      "Phụ phẩm",
      "Trọn gói"
    ],
    1,
    "Phải dùng cùng sản phẩm chính: đi kèm bắt buộc.",
    "",
    "vd"
  ],
  [
    "Điều khoản “2/15 net 80” là loại chiết khấu:",
    [
      "Số lượng",
      "Thời vụ",
      "Thanh toán nhanh",
      "Thương mại"
    ],
    2,
    "Giảm 2% nếu trả trong 15 ngày, hạn chót 80 ngày.",
    "",
    "vd"
  ],
  [
    "Cước điện thoại cố định gồm phí thuê bao cộng phí theo phút gọi. Đây là:",
    [
      "Định giá hai phần",
      "Định giá trọn gói",
      "Định giá phân biệt theo thời gian",
      "Định giá theo địa lý"
    ],
    0,
    "Phần tối thiểu cố định cộng phần dùng thêm.",
    "",
    "vd"
  ],
  [
    "Rạp phim bán vé rẻ hơn cho học sinh, sinh viên. Đây là định giá phân biệt theo:",
    [
      "Thời gian",
      "Địa điểm",
      "Đối tượng khách hàng",
      "Hình thức sản phẩm"
    ],
    2,
    "Cùng sản phẩm, giá khác theo nhóm khách.",
    "",
    "vd"
  ]
]);
  add(9, [
  [
    "Vinamilk dùng đồng thời cửa hàng riêng, siêu thị, tạp hóa và sàn TMĐT. Hình thức tổ chức kênh là:",
    [
      "Kênh truyền thống",
      "Hệ thống dọc",
      "Hệ thống ngang",
      "Đa kênh"
    ],
    3,
    "Dùng nhiều kênh cùng lúc để tiếp cận các nhóm khách khác nhau.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Hệ thống kênh trong đó một thành viên sở hữu hoặc điều khiển các thành viên còn lại là:",
    [
      "Kênh truyền thống",
      "Hệ thống marketing dọc (VMS)",
      "Hệ thống ngang",
      "Đa kênh"
    ],
    1,
    "VMS: tập đoàn, hợp đồng hoặc được quản lý bởi một thành viên mạnh.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Thứ tự đúng của các quyết định quản trị kênh là:",
    [
      "Khuyến khích → tuyển chọn → đánh giá",
      "Tuyển chọn → khuyến khích → đánh giá thành viên",
      "Đánh giá → tuyển chọn → khuyến khích",
      "Tuyển chọn → đánh giá → khuyến khích"
    ],
    1,
    "Chọn người, giữ động lực cho họ, rồi đánh giá hoạt động.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Mục tiêu của kênh phân phối gồm:",
    [
      "Mức dịch vụ khách hàng, mức hoạt động của trung gian, phạm vi bao phủ thị trường",
      "Chỉ tối đa doanh số",
      "Chỉ giảm chi phí vận chuyển",
      "Loại bỏ trung gian"
    ],
    0,
    "Ba mục tiêu trên slide.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Bước đầu tiên khi giải quyết xung đột kênh là:",
    [
      "Cắt hợp đồng với trung gian",
      "Phát hiện xung đột, nhận định rõ vai trò từng thành viên",
      "Giảm giá cho tất cả",
      "Đánh giá ảnh hưởng"
    ],
    1,
    "Phát hiện → đánh giá ảnh hưởng → giải quyết.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Trung gian không tham gia mua bán, chỉ giúp bên bán tìm bên mua và hỗ trợ thương lượng là:",
    [
      "Đại lý",
      "Nhà bán buôn",
      "Người môi giới",
      "Nhà bán lẻ"
    ],
    2,
    "Môi giới chỉ kết nối, hưởng thù lao của một hoặc hai bên.",
    "",
    "vd"
  ],
  [
    "Hàng đi theo đường: nhà sản xuất → nhà phân phối → tạp hóa → người tiêu dùng. Đây là kênh:",
    [
      "Cấp 0",
      "Cấp 1",
      "Cấp 2",
      "Cấp 3"
    ],
    2,
    "Hai trung gian: kênh cấp 2.",
    "",
    "vd"
  ],
  [
    "Hãng đồ gia dụng chỉ bán qua một số cửa hàng đạt chuẩn trưng bày và bảo hành. Chiến lược bao phủ là:",
    [
      "Rộng rãi",
      "Chọn lọc",
      "Độc quyền",
      "Trực tiếp"
    ],
    1,
    "Một số trung gian đạt tiêu chuẩn: chọn lọc, hợp với hàng mua sắm.",
    "",
    "vd"
  ]
]);
  add(10, [
  [
    "Doanh nghiệp tài trợ giải chạy marathon và được in logo trên áo vận động viên. Công cụ chủ yếu là:",
    [
      "Quảng cáo",
      "Quan hệ công chúng (tài trợ)",
      "Khuyến mại",
      "Bán hàng cá nhân"
    ],
    1,
    "Tài trợ sự kiện để xây hình ảnh thuộc PR, dù có xuất hiện logo.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Doanh nghiệp bán hàng công nghiệp, thương hiệu chưa mạnh, kênh dài nên nghiêng về:",
    [
      "Chiến lược kéo",
      "Chiến lược đẩy",
      "Chỉ quảng cáo truyền hình",
      "Không cần xúc tiến"
    ],
    1,
    "Thương hiệu yếu, khách khó tự tìm đến: cần trung gian chủ động đẩy hàng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Mục tiêu nào KHÔNG phải mục tiêu của khuyến mại hướng vào người tiêu dùng?",
    [
      "Khuyến khích dùng thử",
      "Lôi kéo khách của đối thủ",
      "Khuyến khích mua lại",
      "Tăng nhiệt tình bán hàng của trung gian"
    ],
    3,
    "Tăng nhiệt tình bán là mục tiêu khuyến mại cho trung gian.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Tác dụng của quảng cáo đối với NHÀ SẢN XUẤT là:",
    [
      "Giúp người tiêu dùng tối ưu hóa lựa chọn",
      "Bán nhiều, nhanh, rộng hơn và nắm phản ứng thị trường để cải tiến",
      "Giảm giá bán cho người tiêu dùng",
      "Thay thế hoàn toàn bán hàng cá nhân"
    ],
    1,
    "“Tối ưu hóa lựa chọn” là tác dụng đối với người tiêu dùng.",
    "Câu phân loại / bẫy nâng cao — đọc kỹ từ khoá.",
    "kho"
  ],
  [
    "Hãng sữa chạy quảng cáo truyền hình mạnh để người tiêu dùng tự tìm đến cửa hàng hỏi mua. Đây là chiến lược:",
    [
      "Đẩy",
      "Kéo",
      "Bán hàng cá nhân",
      "PR"
    ],
    1,
    "Tác động thẳng vào người tiêu dùng cuối.",
    "",
    "vd"
  ],
  [
    "Hãng tặng đại lý chiết khấu thêm 3% và thưởng doanh số. Đây là công cụ của chiến lược:",
    [
      "Kéo",
      "Đẩy",
      "PR",
      "Quảng cáo"
    ],
    1,
    "Tác động vào trung gian để họ đẩy hàng xuống.",
    "",
    "vd"
  ],
  [
    "Công cụ xúc tiến có tính tương tác hai chiều trực tiếp giữa người bán và khách là:",
    [
      "Quảng cáo",
      "Bán hàng cá nhân",
      "PR",
      "Khuyến mại"
    ],
    1,
    "Bán hàng cá nhân.",
    "",
    "vd"
  ],
  [
    "Gửi email, tin nhắn có tên riêng từng khách để chào sản phẩm là:",
    [
      "Quảng cáo",
      "Marketing trực tiếp",
      "PR",
      "Hội chợ"
    ],
    1,
    "Marketing trực tiếp.",
    "",
    "vd"
  ]
]);
})();