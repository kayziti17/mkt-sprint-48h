/* keep-explain.js — Snapshot ch.plainSummary (bản câu đầy đủ từ extra-explain.js)
   trước khi giang-vien-3.js ghi đè thành dạng gạch ý. Không đụng thư mục data/. */
(function () {
  if (!window.MKT || !Array.isArray(window.MKT.chapters)) return;
  window.MKT.originalExplain = {};
  window.MKT.chapters.forEach(function (ch) {
    if (Array.isArray(ch.plainSummary) && ch.plainSummary.length) {
      window.MKT.originalExplain[ch.no] = ch.plainSummary.slice();
    }
  });
})();
