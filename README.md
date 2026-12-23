# MKT Sprint 48h

Web app học tập **100% offline (`file://`)** để ôn thi cuối kỳ môn Marketing căn bản (mục tiêu ≥ 9/10, thi 60 phút: TN 4đ + TL 6đ).

## Mở app
- **Thường (100% offline):** double-click `index.html` (Chrome / Edge / Firefox).
- **Dùng giọng nói rảnh tay (KHÔNG bị hỏi lại quyền Micro):** double-click **`MO_APP_GIONG_NOI.bat`** — tự mở `http://127.0.0.1:4173/index.html` để Chrome/Edge lưu quyền Micro vĩnh viễn chỉ sau 1 lần bấm Cho phép.

## Các khu vực chính
- **Trang chủ (`#/`):** đếm ngược tới giờ thi, nút **▶ Học tiếp** (phiên xen kẽ lưu tiến độ), Thành phố Marketing 10 quận, chỉ số sẵn sàng thi, lịch ôn 22–23/12.
- **Học nhanh (`#/ch/1`..`#/ch/10`):** 7 tab + quiz-first pretest.
- **Thẻ nhớ SRS (`#/cards/due`):** Leitner nén (10p/1h/5h/20h/40h, trần theo giờ thi), đủ 3 dạng `qa` / `order` / `cloze`, phím tắt `Space`, `1–4`, `← →`.
- **Trắc nghiệm (`#/quiz/mix`):** phân tầng đều 10 chương (`10/20/40`), **Đề giả lập 20 câu (12')**, Vận dụng, NGOẠI TRỪ, Đề 23 & Mẫu, Sổ lỗi.
- **Phòng tự luận (`#/essay`):** E1 (`Chao Xian` 1.1 & 1.2 + KCN + Mỹ phẩm), E2 (Bể bơi STDP + POD/POP), E3 (Bình giữ nhiệt `S1–S3`), Ngân hàng đề 2023 (`O1–O6`). Đủ 4 chế độ: Đọc khung · Điền khung (autosave) · Viết trắng bấm giờ (có chế độ viết tay) · So sánh & Rubric tự chấm + chuyển mẫu sang thẻ.
- **Phòng tính toán (`#/calc`):** bảng công thức bấm để chép, máy tính từng bước kèm biểu đồ SVG, luyện đề `g1–g4`.
- **Thi thử (`#/mock`):** Đề 2026 (20 câu = 2/chương, 12'), Đề 2023 (30 câu), **Thi thử toàn phần 60 phút** (`12'/14'/14'/16'/4'`).
- **Tờ giấy phép thuật (`#/sheet`):** bản tổng hợp A4 in / lưu PDF (`print.css`).
- **Tiện ích tập trung:** nút `⏱ Tập trung` góc dưới phải (Pomodoro `25/5` / `15/3`, ẩn menu, hộp xao nhãng).

## Sao lưu tiến độ
Vào biểu tượng **⚙ Cài đặt** → **Xuất JSON sao lưu** (namespace `localStorage`: `mkt9plus.v1`). Đổi máy hoặc đổi trình duyệt → bấm **Nhập JSON**.

## Kiểm tra kỹ thuật
- Dữ liệu gốc: `node tools/validate.js` (kỳ vọng: `✔ Dữ liệu hợp lệ`).
- Unit test công thức: double-click mở `js/calc.test.html` (kỳ vọng: toàn bộ test XANH).
