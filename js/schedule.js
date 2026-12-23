/* schedule.js — Study plan blocks from 01_CHIEN_LUOC_VA_LICH_ON.md (section 4) */
window.App = window.App || {};

(function (App) {
  const DAYS = {
    "2026-12-21": {
      label: "Tối 21/12 · Chuẩn bị công cụ",
      budget: "≤ 90 phút",
      items: [
        { id: "d21-1", time: "21:30–22:15", text: "Mở app, bấm Học tiếp làm thử 1 phiên ngắn", route: "#/session", tag: "P0" },
        { id: "d21-2", time: "22:15–22:25", text: "Đọc lướt Hook/Thần chú các chương P0 (Ch4, Ch6, Ch7, Ch8)", route: "#/ch/4", tag: "P0" },
        { id: "d21-3", time: "22:25–22:30", text: "Chuẩn bị giấy A4 + bút viết tay + để điện thoại ngoài phòng", route: "", tag: "Setup" }
      ]
    },
    "2026-12-22": {
      label: "Thứ Ba 22/12 · HỌC – HIỂU – NHỚ",
      budget: "≈ 8 giờ học thực",
      items: [
        { id: "d22-1", time: "08:00–08:20", text: "Khởi động + Quiz hỗn hợp 15 câu (pretest tìm điểm yếu)", route: "#/quiz/mix", tag: "Pretest" },
        { id: "d22-2", time: "08:30–10:00", text: "Chương 4 (Hành vi NTD) + Tự luận 1.1 Chao Xian (giấy tay)", route: "#/ch/4", tag: "P0" },
        { id: "d22-3", time: "10:10–11:10", text: "Tự luận 1.2 (5 bước, Chao Xian) + Chương 5 (B2B)", route: "#/ch/5", tag: "P1" },
        { id: "d22-4", time: "11:20–12:30", text: "Chương 6 (STDP + POD/POP) + khung Tự luận 2 (bể bơi)", route: "#/ch/6", tag: "P0" },
        { id: "d22-5", time: "13:30–14:40", text: "Chương 7 (Sản phẩm, PLC, nhãn hiệu, bao bì)", route: "#/ch/7", tag: "P0" },
        { id: "d22-6", time: "14:50–16:15", text: "Chương 8 (Giá + công thức doanh thu, biên LN, Edp)", route: "#/ch/8", tag: "P0" },
        { id: "d22-7", time: "16:25–17:10", text: "Chương 9 (Phân phối, số cấp kênh, xung đột)", route: "#/ch/9", tag: "P1" },
        { id: "d22-8", time: "18:00–19:00", text: "Chương 10 (Xúc tiến IMC, đẩy/kéo, AIDA)", route: "#/ch/10", tag: "P1" },
        { id: "d22-9", time: "19:10–20:00", text: "Chương 1 (5 quan điểm + thoả mãn) → Ch2 & Ch3", route: "#/ch/1", tag: "P0" },
        { id: "d22-10", time: "20:00–20:30", text: "Ôn thẻ đến hạn + Brain dump 10' ra giấy trắng", route: "#/cards/due", tag: "Ôn" }
      ]
    },
    "2026-12-23": {
      label: "Thứ Tư 23/12 · LUYỆN – THI THỬ – VÁ LỖ",
      budget: "≈ 12 giờ học thực",
      items: [
        { id: "d23-1", time: "08:00–08:30", text: "Thẻ đến hạn (lặp 2–3) + Sổ lỗi", route: "#/cards/due", tag: "Ôn" },
        { id: "d23-2", time: "08:30–10:00", text: "Quiz xen kẽ 40 câu + sửa lỗi kỹ", route: "#/quiz/mix", tag: "Interleave" },
        { id: "d23-3", time: "10:15–12:15", text: "Tự luận 3 (S1–S3) + 4 bài tính ngẫu nhiên", route: "#/ch/8", tag: "P0" },
        { id: "d23-4", time: "13:30–15:00", text: "Tự luận 1 (Chao Xian) & 2 viết trắng bấm giờ (14')", route: "#/ch/4", tag: "P0" },
        { id: "d23-5", time: "15:10–16:10", text: "Ngân hàng tự luận 2023 (dàn ý 10'/đề)", route: "#/ch/9", tag: "P1" },
        { id: "d23-6", time: "16:20–17:20", text: "THI THỬ #1 — 60 phút đúng cấu trúc (20 TN + 3 TL)", route: "#/quiz/mix", tag: "Thi thử" },
        { id: "d23-7", time: "19:00–20:00", text: "Vá lỗ: 3 chương yếu nhất + Sổ lỗi", route: "#/errors", tag: "Vá lỗ" },
        { id: "d23-8", time: "20:00–21:00", text: "THI THỬ #2 — 60 phút + chốt lỗi cuối", route: "#/quiz/mix", tag: "Thi thử" },
        { id: "d23-9", time: "21:30–22:00", text: "Đọc lại Tờ giấy phép thuật + ngủ trước 22:00", route: "#/ch/1", tag: "Ngủ" }
      ]
    },
    "2026-12-24": {
      label: "Thứ Năm 24/12 · NGÀY THI",
      budget: "Nhớ lại, không học mới",
      items: [
        { id: "d24-1", time: "Sáng", text: "Ôn thẻ đỏ + công thức + thần chú (30–40 phút)", route: "#/cards/red", tag: "Ôn" },
        { id: "d24-2", time: "Phòng thi", text: "TN 12' · TL1 14' · TL2 14' · TL3 16' · Soát 4'", route: "", tag: "60'" }
      ]
    }
  };

  function getActiveDayKey() {
    const t = App.Store.todayStr();
    if (DAYS[t]) return t;
    return "2026-12-22";
  }

  function hasEssayToday() {
    const key = getActiveDayKey();
    return key === "2026-12-22" || key === "2026-12-23";
  }

  function getNextChapterFromSchedule() {
    const key = getActiveDayKey();
    const ticks = App.Store.get().scheduleTicks[key] || {};
    const list = DAYS[key].items;
    for (let i = 0; i < list.length; i++) {
      if (!ticks[list[i].id]) {
        const m = /^#\/ch\/(\d+)/.exec(list[i].route);
        if (m) return Number(m[1]);
      }
    }
    return 4; // default P0
  }

  function toggle(dayKey, itemId, checked) {
    const st = App.Store.get();
    if (!st.scheduleTicks[dayKey]) st.scheduleTicks[dayKey] = {};
    st.scheduleTicks[dayKey][itemId] = !!checked;
    if (checked) App.Store.addXP(5);
    App.Store.saveNow();
  }

  App.Schedule = { DAYS, getActiveDayKey, hasEssayToday, getNextChapterFromSchedule, toggle };
})(window.App);
