/* Chạy: node tools/validate.js  — kiểm tra cấu trúc dữ liệu & vài phép tính mẫu */
const fs = require("fs"), vm = require("vm"), path = require("path");
const dir = path.join(__dirname, "..", "data");
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
["00_core.js","ch01-05.js","ch06-10.js","questions-1.js","questions-2.js","essays.js"].forEach(f => {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8").replace(/^window\.MKT\s*=/m, "var MKT = window.MKT ="), ctx, { filename: f });
});
const MKT = vm.runInContext("MKT", ctx);
let err = 0; const bad = m => { console.log("✘", m); err++; };
if (MKT.chapters.length !== 10) bad("Cần đúng 10 chương, hiện có " + MKT.chapters.length);
const ids = new Set();
MKT.chapters.forEach(c => {
  ["no","title","color","district","hook","key","mnemonic","traps","cards"].forEach(k => { if (!c[k]) bad(`ch${c.no} thiếu ${k}`); });
  if (c.cards.length < 12) bad(`ch${c.no} chỉ có ${c.cards.length} thẻ`);
  c.cards.forEach(x => { if (ids.has(x.id)) bad("trùng id " + x.id); ids.add(x.id);
    if (x.t === "order" && !(x.items && x.items.length >= 3)) bad(x.id + " order thiếu items");
    if (x.t === "qa" && (!x.f || !x.b)) bad(x.id + " thiếu f/b"); });
});
const byCh = {}, dist = [0,0,0,0], lvl = {};
MKT.questions.forEach(q => {
  if (ids.has(q.id)) bad("trùng id " + q.id); ids.add(q.id);
  if (q.options.length !== 4) bad(q.id + " không có 4 đáp án");
  if (!(q.answer >= 0 && q.answer <= 3)) bad(q.id + " đáp án ngoài 0-3");
  if (new Set(q.options).size !== 4) bad(q.id + " có đáp án trùng nhau");
  if (!q.why) bad(q.id + " thiếu giải thích");
  byCh[q.ch] = (byCh[q.ch] || 0) + 1; dist[q.answer]++; lvl[q.lvl] = (lvl[q.lvl] || 0) + 1;
});
for (let i = 1; i <= 10; i++) if ((byCh[i] || 0) < 8) bad(`ch${i} chỉ có ${byCh[i] || 0} câu trắc nghiệm`);
["E1","E2","E3","Eold","calc"].forEach(k => { if (!MKT.essays[k]) bad("thiếu essays." + k); });
// kiểm tra phép tính mẫu
const eq = (a, b, m) => { if (Math.abs(a - b) > 0.01) bad(`${m}: ${a} ≠ ${b}`); };
eq(289000*2000, 578000000, "doanh thu S1"); eq(100e6 + 170000*2000, 440e6, "TC S1"); eq((578e6-440e6)/578e6*100, 23.88, "biên LN S1");
eq(((2600-2000)/2000)/((315000-350000)/350000), -3, "Edp ví dụ 2"); eq(315000*2600 - (120e6 + 200000*2600), 179e6, "LN sau giảm giá");
eq(((2000-1500)/1500)/(-0.05), -6.6667, "Edp slide"); eq(20000*3*50000, 3e9, "Q_D");
console.log("Chương:", MKT.chapters.length, "| Thẻ:", MKT.chapters.reduce((s,c)=>s+c.cards.length,0), "| Câu trắc nghiệm:", MKT.questions.length);
console.log("Theo chương:", JSON.stringify(byCh), "| Phân bố đáp án A/B/C/D:", dist.join("/"), "| Theo mức:", JSON.stringify(lvl));
console.log(err ? `\n${err} LỖI` : "\n✔ Dữ liệu hợp lệ"); process.exit(err ? 1 : 0);
