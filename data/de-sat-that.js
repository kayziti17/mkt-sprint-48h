/* de-sat-that.js — Đề học kỳ trước (20 câu, đáp án theo đề) + 3 đề luyện soạn cùng độ khó.
   Dạng câu: [chương, câu hỏi, [A,B,C,D], chỉ số đúng, giải thích] */
(function () {
  if (!window.MKT || !MKT.questions) return;

  var THAT = [
    [1, "Doanh nghiệp cho rằng \"sản phẩm tốt, khách tự mua\". Vận dụng quan điểm marketing, nhận định này thuộc quan điểm:", ["Sản phẩm", "Marketing", "Bán hàng", "Marketing đạo đức xã hội"], 0, "Tin vào chất lượng sản phẩm tự nó hút khách = **quan điểm sản phẩm**."],
    [1, "Khách cân nhắc giá, giao hàng, lắp đặt, bảo hành và lợi ích nhận được. Xác định khái niệm phù hợp:", ["Giá trị dành cho khách hàng", "Chi phí khách hàng", "Thỏa mãn", "Trao đổi"], 0, "Cân **lợi ích** với **chi phí** = giá trị dành cho khách hàng. Chỉ nói chi phí là thiếu vế 'lợi ích nhận được'."],
    [2, "Tỷ lệ người cao tuổi tăng, doanh nghiệp điều chỉnh marketing. Vận dụng phân tích môi trường, yếu tố là:", ["Chính trị – pháp luật", "Kinh tế", "Nhân khẩu học", "Công nghệ"], 2, "Tuổi, quy mô dân số = **nhân khẩu học**."],
    [2, "Khi đánh giá môi trường marketing, doanh nghiệp xem xét nhà cung cấp, khách hàng, đối thủ, công chúng. Đây là môi trường:", ["Vĩ mô", "Vi mô", "Tự nhiên", "Kinh tế"], 1, "Các bên có quan hệ trực tiếp với doanh nghiệp = **vi mô**."],
    [3, "Sau khi xác định vấn đề nghiên cứu, doanh nghiệp cần thực hiện bước tiếp theo là:", ["Báo cáo", "Thu thập dữ liệu sơ cấp", "Xử lý kết quả", "Lập kế hoạch nghiên cứu"], 3, "Vấn đề → **Kế hoạch** → Thứ cấp → Sơ cấp → Xử lý → Báo cáo."],
    [3, "Doanh nghiệp muốn thu thập ý kiến khách hàng bằng bảng hỏi. Phương pháp phù hợp là:", ["Quan sát", "Phỏng vấn", "Điều tra bảng hỏi", "Dữ liệu thứ cấp"], 2, "Đề nói rõ 'bằng bảng hỏi' → **điều tra bảng hỏi**."],
    [4, "Khi xác định yếu tố ảnh hưởng đến mua hàng từ gia đình, bạn bè, nhóm xã hội, doanh nghiệp chọn nhóm yếu tố:", ["Văn hóa", "Xã hội", "Cá nhân", "Tâm lý"], 1, "Có 'người khác' tác động → **Xã hội**."],
    [4, "Điện thoại hỏng, khách nhận ra cần mua máy mới. Xác định bước trong quyết định mua:", ["Tìm kiếm thông tin", "Đánh giá lựa chọn", "Ý thức nhu cầu", "Sau mua"], 2, "Mới **nhận ra mình cần** = bước 1, ý thức nhu cầu."],
    [5, "Sau khi tìm kiếm nhà cung cấp, doanh nghiệp xác định bước tiếp theo trong mua của tổ chức:", ["Nhận thức vấn đề", "Xác định quy cách", "Yêu cầu chào hàng", "Lựa chọn nhà cung cấp"], 2, "Tìm NCC → **Yêu cầu chào hàng** → Lựa chọn."],
    [6, "Hoạt động chia thị trường thành các nhóm khách hàng có nhu cầu, đặc điểm tương đồng được gọi là:", ["Phân khúc thị trường", "Chọn thị trường mục tiêu", "Định vị", "Khác biệt hóa"], 0, "Động từ **chia** = phân khúc."],
    [6, "Một công ty phân khúc khách hàng theo tuổi, giới tính, thu nhập. Đây là tiêu thức phân khúc theo:", ["Địa lý", "Nhân khẩu học", "Tâm lý", "Hành vi"], 1, "Tuổi, giới, thu nhập = **nhân khẩu học**."],
    [6, "Doanh nghiệp chỉ tập trung nguồn lực phục vụ một phân khúc duy nhất. Đây là chiến lược:", ["Marketing không phân biệt", "Marketing phân biệt", "Marketing tập trung", "Marketing đại trà"], 2, "Một phân khúc = **tập trung**."],
    [6, "Một điểm khác biệt (POD) hiệu quả cần đáp ứng điều kiện nào sau đây?", ["Luôn có giá thấp nhất thị trường", "Quan trọng với khách hàng mục tiêu và đối thủ khó sao chép", "Có nhiều tính năng nhất", "Chỉ cần quảng cáo thật nhiều"], 1, "POD tốt: khách **quan tâm** và đối thủ **khó bắt chước**."],
    [7, "Bao bì, nhãn hiệu, chất lượng và chính sách bảo hành thuộc yếu tố nào của Marketing mix?", ["Sản phẩm", "Giá", "Phân phối", "Xúc tiến"], 0, "Đều đi kèm món hàng = **Sản phẩm**."],
    [9, "Doanh nghiệp bán sản phẩm qua siêu thị, đại lý và sàn thương mại điện tử. Đây là quyết định thuộc:", ["Sản phẩm", "Giá", "Phân phối", "Xúc tiến"], 2, "Bán qua đâu = **Phân phối**."],
    [8, "Doanh nghiệp xác định giá bán bằng cách lấy chi phí đơn vị cộng thêm mức lợi nhuận mong muốn. Đây là phương pháp định giá:", ["Theo cạnh tranh", "Cộng lãi vào chi phí", "Theo giá trị cảm nhận", "Hớt váng"], 1, "Chi phí + lãi = **cộng lãi vào chi phí**."],
    [8, "Sản phẩm có giá bán 200.000 đồng, chi phí bình quân 140.000 đồng/sản phẩm. Biên lợi nhuận tính trên giá bán là:", ["30%", "70%", "43%", "60%"], 0, "(200.000 − 140.000) / 200.000 = **30%**. Chia cho chi phí ra 43% là bẫy."],
    [10, "Quảng cáo, khuyến mãi, quan hệ công chúng và bán hàng cá nhân thuộc yếu tố nào của Marketing mix?", ["Sản phẩm", "Giá", "Phân phối", "Xúc tiến"], 3, "Các công cụ truyền thông = **Xúc tiến**."],
    [7, "Doanh số tăng nhanh, lợi nhuận bắt đầu tăng và nhiều đối thủ xuất hiện. Sản phẩm đang ở giai đoạn nào của vòng đời?", ["Giới thiệu", "Tăng trưởng", "Bão hòa", "Suy thoái"], 1, "Tăng nhanh + đối thủ nhảy vào = **tăng trưởng**."],
    [8, "Doanh nghiệp ra mắt sản phẩm công nghệ mới và đặt giá cao ở giai đoạn đầu để thu lợi nhuận từ nhóm khách sẵn sàng trả cao. Đây là chiến lược giá:", ["Thâm nhập thị trường", "Hớt váng", "Cộng lãi", "Theo đối thủ"], 1, "Giá cao lúc đầu = **hớt váng**."]
  ];

  /* Đề A, B: cùng phân bố chương với đề kỳ trước */
  var A = [
    [1, "Một hãng sản xuất thật nhiều mì gói giá rẻ và phủ khắp nơi vì tin khách chỉ cần rẻ, dễ mua. Đây là quan điểm:", ["Sản xuất", "Sản phẩm", "Bán hàng", "Marketing"], 0, "Rẻ + sẵn có = **quan điểm sản xuất**."],
    [1, "Sinh viên đang đói và muốn ăn phở bò, lại có đủ tiền mua một bát. Khái niệm phù hợp là:", ["Nhu cầu tự nhiên", "Mong muốn", "Nhu cầu có khả năng thanh toán", "Sự thỏa mãn"], 2, "Muốn + **có tiền** = nhu cầu có khả năng thanh toán."],
    [2, "Lãi suất và lạm phát tăng khiến người dân cắt giảm chi tiêu. Yếu tố môi trường này là:", ["Nhân khẩu học", "Kinh tế", "Văn hóa – xã hội", "Tự nhiên"], 1, "Thu nhập, lãi suất, lạm phát = **kinh tế**."],
    [2, "Đại lý, công ty vận chuyển và ngân hàng hỗ trợ doanh nghiệp bán hàng thuộc nhóm nào?", ["Nhà cung cấp", "Công chúng", "Trung gian marketing", "Đối thủ cạnh tranh"], 2, "Bên giúp đưa hàng và tiền đi = **trung gian marketing**."],
    [3, "Doanh nghiệp dùng số liệu có sẵn của Tổng cục Thống kê. Đây là dữ liệu:", ["Sơ cấp", "Thứ cấp", "Thử nghiệm", "Quan sát"], 1, "Có sẵn do người khác thu = **thứ cấp**."],
    [3, "Để biết giảm giá 10% có làm tăng lượng mua hay không, doanh nghiệp bán thử hai mức giá ở hai cửa hàng. Đây là phương pháp:", ["Quan sát", "Điều tra bảng hỏi", "Thử nghiệm", "Phỏng vấn nhóm"], 2, "Đổi một yếu tố để tìm **nguyên nhân–kết quả** = thử nghiệm."],
    [4, "Khách chọn mua xe vì tin rằng xe Nhật bền. Yếu tố ảnh hưởng thuộc nhóm:", ["Văn hóa", "Xã hội", "Cá nhân", "Tâm lý"], 3, "**Niềm tin** nằm trong nhóm tâm lý."],
    [4, "Trước khi mua laptop, An xem review và hỏi bạn bè. An đang ở bước:", ["Ý thức nhu cầu", "Tìm kiếm thông tin", "Quyết định mua", "Đánh giá sau mua"], 1, "Xem, hỏi = **tìm kiếm thông tin**."],
    [5, "Trong công ty, người có quyền phê duyệt cuối cùng việc mua máy móc đóng vai trò:", ["Người sử dụng", "Người ảnh hưởng", "Người quyết định", "Người gác cổng"], 2, "Ký duyệt = **người quyết định**."],
    [6, "Doanh nghiệp chọn một hoặc vài phân khúc hấp dẫn để phục vụ. Đây là bước:", ["Phân khúc thị trường", "Chọn thị trường mục tiêu", "Định vị", "Khác biệt hóa"], 1, "Động từ **chọn** = thị trường mục tiêu."],
    [6, "Chia khách hàng theo lợi ích tìm kiếm và mức độ sử dụng là phân khúc theo:", ["Địa lý", "Nhân khẩu học", "Tâm lý", "Hành vi"], 3, "Lợi ích, tần suất, trung thành = **hành vi**."],
    [6, "Một hãng làm ba dòng dầu gội riêng cho ba nhóm khách khác nhau. Đây là chiến lược:", ["Marketing không phân biệt", "Marketing phân biệt", "Marketing tập trung", "Marketing đại trà"], 1, "Nhiều nhóm, mỗi nhóm một kiểu = **phân biệt**."],
    [6, "Câu nào thể hiện đúng nhất việc định vị sản phẩm?", ["Chia khách theo độ tuổi", "Chọn nhóm sinh viên để bán", "Tạo vị trí rõ ràng, khác biệt trong tâm trí khách hàng", "Tăng số điểm bán"], 2, "Định vị = **chỗ đứng trong tâm trí**."],
    [7, "Khi mua máy khoan, điều khách thực sự cần là tạo được lỗ khoan. Đây là cấp độ sản phẩm:", ["Lợi ích cốt lõi", "Sản phẩm cơ bản", "Sản phẩm mong đợi", "Sản phẩm bổ sung"], 0, "Lợi ích thật khách mua = **cốt lõi**."],
    [9, "Hãng xe chỉ cho một đại lý duy nhất bán tại mỗi tỉnh. Đây là phân phối:", ["Rộng rãi", "Chọn lọc", "Độc quyền", "Trực tiếp"], 2, "Một người bán mỗi khu vực = **độc quyền**."],
    [8, "Chi phí đơn vị 80.000 đồng, doanh nghiệp muốn lãi 20.000 đồng/sản phẩm. Giá bán theo phương pháp cộng lãi vào chi phí là:", ["60.000 đồng", "80.000 đồng", "96.000 đồng", "100.000 đồng"], 3, "80.000 + 20.000 = **100.000**."],
    [8, "Giá bán 500.000 đồng, chi phí bình quân 300.000 đồng. Biên lợi nhuận tính trên giá bán là:", ["40%", "60%", "66,7%", "20%"], 0, "200.000 / 500.000 = **40%**."],
    [10, "Doanh nghiệp tặng mã giảm 30% trong 3 ngày để khách mua ngay. Đây là công cụ:", ["Quảng cáo", "Khuyến mãi", "Quan hệ công chúng", "Bán hàng cá nhân"], 1, "Ưu đãi ngắn hạn thúc mua ngay = **khuyến mãi**."],
    [7, "Doanh số chững lại ở mức cao, cạnh tranh gay gắt, doanh nghiệp tìm cách giữ thị phần. Sản phẩm đang ở giai đoạn:", ["Giới thiệu", "Tăng trưởng", "Bão hòa", "Suy thoái"], 2, "Đi ngang ở đỉnh + giữ thị phần = **bão hòa**."],
    [8, "Ra mắt nước giải khát mới, doanh nghiệp đặt giá thấp để nhanh chóng giành thị phần. Đây là chiến lược giá:", ["Hớt váng", "Thâm nhập thị trường", "Cộng lãi vào chi phí", "Theo giá trị cảm nhận"], 1, "Giá thấp để chiếm chỗ = **thâm nhập**."]
  ];

  var B = [
    [1, "Công ty tìm hiểu khách cần gì trước, rồi mới thiết kế sản phẩm đáp ứng tốt hơn đối thủ. Đây là quan điểm:", ["Sản xuất", "Bán hàng", "Marketing", "Sản phẩm"], 2, "Đi từ **nhu cầu khách** = quan điểm marketing."],
    [1, "Dùng xong tai nghe, khách thấy chất lượng đúng như mình kỳ vọng và hài lòng. Khái niệm phù hợp là:", ["Giá trị dành cho khách hàng", "Thỏa mãn", "Chi phí khách hàng", "Mong muốn"], 1, "Đã dùng, so với **kỳ vọng** = thỏa mãn."],
    [2, "Nhà nước ban hành quy định mới về ghi nhãn thực phẩm. Đây là yếu tố:", ["Chính trị – pháp luật", "Công nghệ", "Kinh tế", "Văn hóa – xã hội"], 0, "Luật, quy định = **chính trị – pháp luật**."],
    [2, "Trí tuệ nhân tạo làm thay đổi cách doanh nghiệp chăm sóc khách. Đây là yếu tố môi trường:", ["Vi mô", "Công nghệ", "Nhân khẩu học", "Tự nhiên"], 1, "AI = **khoa học công nghệ**."],
    [3, "Bước đầu tiên của quá trình nghiên cứu marketing là:", ["Lập kế hoạch nghiên cứu", "Thu thập dữ liệu", "Xác định vấn đề và mục tiêu nghiên cứu", "Phân tích dữ liệu"], 2, "Biết hỏi gì trước đã."],
    [3, "Nhân viên đứng ghi lại khách dừng ở kệ hàng nào, không hỏi gì. Đây là phương pháp:", ["Quan sát", "Điều tra bảng hỏi", "Thử nghiệm", "Phỏng vấn"], 0, "Chỉ **nhìn hành vi** = quan sát."],
    [4, "Một người chọn quần áo theo tuổi tác, nghề nghiệp và thu nhập của mình. Đây là nhóm yếu tố:", ["Văn hóa", "Xã hội", "Cá nhân", "Tâm lý"], 2, "Tuổi, nghề, tiền = **cá nhân**."],
    [4, "Sau khi mua giày, khách thấy đau chân và viết đánh giá 1 sao. Khách đang ở bước:", ["Tìm kiếm thông tin", "Đánh giá phương án", "Quyết định mua", "Đánh giá sau mua"], 3, "Dùng rồi chấm điểm = **sau mua**."],
    [5, "Doanh nghiệp đặt mua lại giấy in đúng loại, đúng nhà cung cấp như tháng trước. Đây là dạng mua:", ["Mua mới", "Mua lặp lại không thay đổi", "Mua lặp lại có thay đổi", "Đấu thầu lần đầu"], 1, "Y như cũ = **lặp lại không đổi**."],
    [6, "Yêu cầu nào đảm bảo phân khúc đủ quy mô để mang lại lợi nhuận?", ["Đo lường được", "Tiếp cận được", "Đủ lớn", "Phân biệt được"], 2, "Đủ người, đủ sức mua = **đủ lớn**."],
    [6, "Chia khách theo lối sống và cá tính là phân khúc theo:", ["Địa lý", "Nhân khẩu học", "Tâm lý", "Hành vi"], 2, "Lối sống, cá tính trong phân khúc = **tâm lý**."],
    [6, "Công ty nước lọc bán một loại chai duy nhất với một thông điệp cho mọi người. Đây là chiến lược:", ["Marketing không phân biệt", "Marketing phân biệt", "Marketing tập trung", "Marketing ngách"], 0, "Một kiểu cho tất cả = **không phân biệt**."],
    [6, "Điểm tương đồng (POP) của một phòng gym là:", ["Thiết bị cơ bản và phòng sạch sẽ", "Huấn luyện viên robot duy nhất khu vực", "Bể bơi nước mặn độc quyền", "Cam kết hoàn tiền chưa nơi nào có"], 0, "POP = thứ **bắt buộc có như đối thủ**; các ý còn lại là POD."],
    [7, "Đặt tên, thiết kế logo và kiểu dáng hộp cho dòng bánh mới là quyết định thuộc:", ["Giá", "Sản phẩm", "Phân phối", "Xúc tiến"], 1, "Nhãn hiệu, bao bì = **sản phẩm**."],
    [9, "Nông trại bán rau thẳng cho người ăn qua website của mình. Đây là kênh:", ["Trực tiếp", "Gián tiếp một cấp", "Gián tiếp hai cấp", "Đại lý"], 0, "Không qua trung gian = **trực tiếp**."],
    [8, "Quán cà phê đặt giá gần bằng các quán đối diện. Đây là phương pháp định giá:", ["Cộng lãi vào chi phí", "Theo giá trị cảm nhận", "Theo cạnh tranh", "Hớt váng"], 2, "Nhìn đối thủ đặt giá = **theo cạnh tranh**."],
    [8, "Bán 1.000 sản phẩm với giá 150.000 đồng, chi phí bình quân 100.000 đồng/sản phẩm. Lợi nhuận là:", ["150.000.000 đồng", "100.000.000 đồng", "50.000.000 đồng", "25.000.000 đồng"], 2, "(150.000 − 100.000) × 1.000 = **50 triệu**."],
    [10, "Doanh nghiệp tổ chức chương trình trồng cây và mời báo chí đưa tin để xây dựng hình ảnh. Đây là:", ["Quảng cáo", "Khuyến mãi", "Quan hệ công chúng", "Marketing trực tiếp"], 2, "Xây thiện cảm, báo đưa tin = **PR**."],
    [7, "Sản phẩm mới tung ra, ít người biết, chi phí xúc tiến cao, chưa có lãi. Đây là giai đoạn:", ["Giới thiệu", "Tăng trưởng", "Bão hòa", "Suy thoái"], 0, "Ít biết + chưa lãi = **giới thiệu**."],
    [8, "Cùng một vé xem phim nhưng sinh viên được giá thấp hơn. Đây là:", ["Định giá phân biệt", "Giá hớt váng", "Giá thâm nhập", "Định giá trọn gói"], 0, "Giá khác nhau theo đối tượng = **phân biệt**."]
  ];

  /* Đề C: 2 câu mỗi chương (theo lời dặn trên lớp) */
  var C = [
    [1, "Cửa hàng còn tồn nhiều áo nên chạy quảng cáo dồn dập, ép khách mua. Đây là quan điểm:", ["Sản xuất", "Sản phẩm", "Bán hàng", "Marketing"], 2, "Có hàng rồi mới đẩy đi = **bán hàng**."],
    [1, "Hãng ống hút giấy làm sản phẩm khách thích, có lãi và giảm rác nhựa. Đây là quan điểm:", ["Marketing đạo đức xã hội", "Bán hàng", "Sản xuất", "Sản phẩm"], 0, "Khách + DN + **xã hội** cùng lợi."],
    [2, "Giới trẻ ngày càng chuộng lối sống xanh. Yếu tố môi trường này là:", ["Văn hóa – xã hội", "Kinh tế", "Công nghệ", "Chính trị – pháp luật"], 0, "Giá trị, lối sống chung = **văn hóa – xã hội**."],
    [2, "Coca-Cola và Pepsi là đối thủ ở cấp độ:", ["Cạnh tranh mong muốn", "Cạnh tranh giữa các loại sản phẩm", "Cạnh tranh trong cùng loại sản phẩm", "Cạnh tranh nhãn hiệu"], 3, "Cùng món, khác hãng = **nhãn hiệu**."],
    [3, "Doanh nghiệp tự phỏng vấn khách để lấy thông tin cho đúng vấn đề đang xét. Đây là dữ liệu:", ["Thứ cấp", "Sơ cấp", "Nội bộ có sẵn", "Đại chúng"], 1, "Tự thu cho mục đích này = **sơ cấp**."],
    [3, "Câu hỏi \"Bạn thích điều gì ở sản phẩm này?\" với chỗ trống để tự viết là:", ["Câu hỏi đóng", "Câu hỏi mở", "Thang điểm", "Câu hỏi có–không"], 1, "Tự trả lời = **câu hỏi mở**."],
    [4, "Người dân mua bánh chưng dịp Tết theo phong tục. Yếu tố ảnh hưởng thuộc nhóm:", ["Văn hóa", "Xã hội", "Cá nhân", "Tâm lý"], 0, "Phong tục = **văn hóa**."],
    [4, "Mua ô tô: giá cao, các hãng khác nhau rõ, khách nghiên cứu rất kỹ. Đây là hành vi mua:", ["Phức tạp", "Theo thói quen", "Tìm kiếm sự đa dạng", "Bảo đảm sự hài hòa"], 0, "Tham gia cao + khác biệt nhiều = **phức tạp**."],
    [5, "Nhu cầu thép của nhà máy phụ thuộc vào lượng người mua ô tô. Đặc điểm này gọi là:", ["Cầu thứ phát (cầu dẫn xuất)", "Cầu co dãn mạnh", "Mua trực tiếp", "Mua tương hỗ"], 0, "Cầu của tổ chức **sinh ra từ** cầu tiêu dùng."],
    [5, "Doanh nghiệp viết rõ thông số kỹ thuật của máy cần mua. Đây là bước:", ["Nhận thức vấn đề", "Xác định quy cách sản phẩm", "Tìm kiếm nhà cung cấp", "Yêu cầu chào hàng"], 1, "Thông số chi tiết = **quy cách**."],
    [6, "Chia thị trường thành miền Bắc, Trung, Nam là phân khúc theo:", ["Địa lý", "Nhân khẩu học", "Tâm lý", "Hành vi"], 0, "Vùng miền = **địa lý**."],
    [6, "\"Dành cho sinh viên bận rộn, X là bữa ăn 3 phút no đến trưa\". Đây là:", ["Câu định vị", "Tiêu thức phân khúc", "Chiến lược giá", "Kênh phân phối"], 0, "Cho ai – là gì – lợi ích = **câu định vị**."],
    [7, "Apple bán thêm đồng hồ thông minh cho chính khách đang dùng iPhone. Theo Ansoff, đây là:", ["Thâm nhập thị trường", "Phát triển thị trường", "Phát triển sản phẩm", "Đa dạng hóa"], 2, "Hàng **mới**, khách **cũ** = phát triển sản phẩm."],
    [7, "Sản phẩm lỗi thời, doanh số và lợi nhuận giảm mạnh. Doanh nghiệp nên:", ["Tăng mạnh quảng cáo", "Mở thêm nhiều điểm bán", "Cắt giảm chi phí hoặc loại bỏ", "Đặt giá hớt váng"], 2, "Suy thoái → **thu hẹp**."],
    [8, "Giá bán 250.000 đồng, chi phí bình quân 200.000 đồng. Biên lợi nhuận tính trên giá bán là:", ["20%", "25%", "80%", "50%"], 0, "50.000 / 250.000 = **20%** (chia cho chi phí ra 25% là sai)."],
    [8, "Bán máy in giá rẻ nhưng hộp mực giá cao. Đây là định giá:", ["Sản phẩm bắt buộc kèm theo", "Trọn gói", "Hớt váng", "Theo địa lý"], 0, "Máy rẻ, phụ tùng bắt buộc đắt."],
    [9, "Hãng nước ngọt đưa hàng vào càng nhiều tạp hóa càng tốt. Đây là phân phối:", ["Rộng rãi", "Chọn lọc", "Độc quyền", "Trực tiếp"], 0, "Càng nhiều điểm bán = **rộng rãi**."],
    [9, "Trung gian nhận bán thay theo hợp đồng và hưởng hoa hồng, không sở hữu hàng là:", ["Nhà bán buôn", "Nhà bán lẻ", "Đại lý", "Người tiêu dùng"], 2, "Bán thay, ăn hoa hồng = **đại lý**."],
    [10, "Trong mô hình AIDA, khi khách bắt đầu muốn sở hữu sản phẩm là giai đoạn:", ["Chú ý (Attention)", "Quan tâm (Interest)", "Mong muốn (Desire)", "Hành động (Action)"], 2, "Muốn có = **Desire**."],
    [10, "Hãng thưởng cho đại lý khi nhập nhiều hàng để họ đẩy bán cho khách. Đây là chiến lược:", ["Đẩy", "Kéo", "PR", "Định vị"], 0, "Nhắm vào **trung gian** = đẩy."]
  ];

  function add(prefix, list, src) {
    return list.map(function (x, i) {
      var id = prefix + "-" + String(i + 1).padStart(2, "0");
      MKT.questions.push({ id: id, ch: x[0], q: x[1], options: x[2], answer: x[3], why: x[4], trap: "", src: src, lvl: "sat" });
      return id;
    });
  }

  MKT.deThat = [
    { id: "hk", name: "Đề học kỳ trước", desc: "Đề thật, đáp án theo đề", qids: add("hk", THAT, "dehk") },
    { id: "A", name: "Đề luyện A", desc: "Cùng độ khó, cùng phân bố chương", qids: add("satA", A, "satde") },
    { id: "B", name: "Đề luyện B", desc: "Cùng độ khó, cùng phân bố chương", qids: add("satB", B, "satde") },
    { id: "C", name: "Đề luyện C", desc: "Cùng độ khó, 2 câu mỗi chương", qids: add("satC", C, "satde") }
  ];
})();
