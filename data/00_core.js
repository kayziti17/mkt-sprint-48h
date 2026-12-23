/* ==========================================================================
   00_core.js — KHỞI TẠO NAMESPACE + HÀM CHUẨN HOÁ DỮ LIỆU
   Nạp file này ĐẦU TIÊN bằng <script src="data/00_core.js"></script> (script thường,
   KHÔNG dùng type="module", KHÔNG dùng fetch -> để mở được bằng double-click file://).

   Thứ tự nạp: 00_core.js -> ch01-05.js -> ch06-10.js -> questions-1.js -> questions-2.js -> essays.js

   QUY ƯỚC ĐỊNH DẠNG NỘI DUNG (app phải render):
     **chữ**   -> từ khoá: tô highlight (hiệu ứng marker quét khi hover)
     `chữ`     -> công thức / thuật ngữ cố định: chip font mono
     !!chữ!!   -> BẪY: gạch chân đỏ lượn sóng + icon cảnh báo
     [[chữ]]   -> ví dụ: màu teal, in nghiêng
     *chữ*     -> in nghiêng thường (trích dẫn / tên tiếng Pháp-Anh)
   Mọi chuỗi đều là tiếng Việt (Chương 1 giữ thuật ngữ tiếng Anh vì slide gốc tiếng Anh).

   TRƯỜNG src:
     "slide"    = có trong slide của cô (đã đối chiếu)
     "ngoai"    = kiến thức chuẩn ngoài slide, thêm vào cho đủ ý -> app hiện badge "ngoài slide"
   ========================================================================== */
window.MKT = {
  meta: {
    appName: "MKT Sprint 48h",
    examDate: "2026-12-24",           // người dùng chỉnh giờ thi trong Settings
    studyDays: ["2026-12-22", "2026-12-23"],
    target: 9.0,
    format: { mcq: 20, mcqPerChapter: 2, essays: 3 },
    /* ĐÃ CHỐT với người dùng: thi 60 phút; trắc nghiệm 4đ (0,2đ/câu), tự luận 6đ (chưa biết chia 3 câu → mặc định 2đ/câu). */
    exam: { minutes: 60, mcqPoints: 4, essayPoints: 6, pointPerMcq: 0.2,
            timeBox: { mcq: 12, e1: 14, e2: 14, e3: 16, review: 4 } },
    /* Quỹ giờ học thực tế: 22/12 ≈ 8 giờ; 23/12 ≈ 12 giờ */
    studyHours: { "2026-12-22": 8, "2026-12-23": 12 },
    /* Ngành hàng trên lớp (câu tự luận 1): Chao Xian — nhà hàng lẩu bò tươi Triều Châu */
    classBrand: "Chao Xian — lẩu bò tươi Triều Châu"
  },
  chapters: [],
  questions: [],
  essays: {},

  /** Thêm 1 chương; tự gán id ổn định cho thẻ: c{no}-{stt}. CHỈ THÊM THẺ MỚI Ở CUỐI MẢNG. */
  addChapter(ch) {
    ch.cards = ch.cards.map((c, i) => {
      const o = Array.isArray(c) ? { f: c[0], b: c[1] } : c;
      return Object.assign({ t: "qa", src: "slide" }, o, {
        id: "c" + ch.no + "-" + String(i + 1).padStart(2, "0"), ch: ch.no
      });
    });
    this.chapters.push(ch);
  },

  /** Thêm câu hỏi trắc nghiệm của 1 chương:
      [câu hỏi, [4 đáp án], chỉ số đáp án đúng (0-3), giải thích, bẫy?, nguồn?, mức?]
      mức: "nho" (nhớ định nghĩa) | "vd" (VẬN DỤNG tình huống — kiểu đề cô ra) | "mau" (câu mẫu cô gửi) */
  addQuestions(no, list) {
    list.forEach((x, i) => {
      this.questions.push({
        id: "q" + no + "-" + String(i + 1).padStart(2, "0"), ch: no,
        q: x[0], options: x[1], answer: x[2], why: x[3], trap: x[4] || "", src: x[5] || "slide", lvl: x[6] || "nho"
      });
    });
  }
};
