/* tutor-search.js — Việc 3 (Tầng Offline): tìm kiếm theo từng khối ý chính + giảngVien.g */
window.App = window.App || {};

(function (App) {
  const STOP = new Set([
    "la", "gi", "cua", "cho", "va", "co", "trong", "nhu", "the", "nao", "ve", "voi",
    "cach", "lam", "hay", "mot", "nhung", "cac", "duoc", "tai", "sao", "vi", "o", "khi",
    "toi", "minh", "ban", "em", "giai", "thich", "hoi", "muon", "chua", "hieu", "phan",
    "biet", "so", "sanh", "khac", "nhau", "ro", "them", "noi", "dung", "di", "gom", "ai",
    "y", "nghia", "may", "khong", "day", "nhe", "a", "nhi", "tu"
  ]);

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanTokens(s) {
    return norm(s).split(" ").filter(w => w.length >= 1 && !STOP.has(w) && (w.length >= 2 || /^\d+$/.test(w)));
  }

  function mentionsCV(q) {
    return /cuong vuc|du an|\bcv\b/.test(norm(q));
  }

  function buildIndex() {
    const docs = [];
    const gvMap = (window.MKT && window.MKT.giangVien) || {};

    MKT.chapters.forEach(ch => {
      ch.key.forEach((k, i) => {
        const gv = gvMap[ch.no + "." + i] || { g: [], cv: "" };
        const gArr = Array.isArray(gv.g) ? gv.g : [];
        docs.push({
          id: `key:${ch.no}.${i}`,
          kind: "key",
          ch: ch.no,
          blockIdx: i,
          title: `C${ch.no}.${i} · ${k.h}`,
          shortTitle: k.h,
          items: k.items.slice(),
          g: gArr.slice(),
          cv: gv.cv || "",
          nTitle: norm(k.h),
          nItems: norm(k.items.join(" ")),
          nG: norm(gArr.join(" ")),
          nCV: norm(gv.cv || ""),
          nMeta: norm(`chuong ${ch.no} ${ch.short} ${ch.district}`),
          link: `#/ch/${ch.no}/explain`,
          linkLbl: `Mở C${ch.no} · ${k.h.replace(/[*★✔⚠]/g, "").trim().slice(0, 22)}`
        });
      });

      if (ch.traps && ch.traps.length) {
        docs.push({
          id: `trap:${ch.no}`,
          kind: "trap",
          ch: ch.no,
          title: `Cặp hay nhầm & bẫy · Chương ${ch.no}`,
          shortTitle: `Bẫy Chương ${ch.no}`,
          items: ch.traps.slice(),
          g: [],
          cv: "",
          nTitle: norm(`cap hay nham bay nham chuong ${ch.no} ${ch.short}`),
          nItems: norm(ch.traps.join(" ")),
          nG: "",
          nCV: "",
          nMeta: norm(`bay nham chuong ${ch.no} ${ch.short}`),
          link: `#/ch/${ch.no}/traps`,
          linkLbl: `Xem Bẫy C${ch.no}`
        });
      }
    });

    ["E1", "E2", "E3"].forEach(k => {
      const e = MKT.essays[k];
      if (!e) return;
      const sample = (e.models && e.models[0]) ? e.models[0].md.slice(0, 8) : [];
      const route = k === "E1" ? "#/essay/e1-11" : k === "E2" ? "#/essay/e2" : "#/essay/e3";
      const items = (e.approach || []).concat(sample);
      docs.push({
        id: `essay:${k}`, kind: "essay", ch: e.chapters[0],
        title: e.title, shortTitle: e.title, items, g: [], cv: "",
        nTitle: norm(`${k} tu luan ${e.title}`), nItems: norm(items.join(" ")),
        nG: "", nCV: "",
        nMeta: norm(`${k} tu luan ${k === "E1" ? "chao xian lau bo" : k === "E2" ? "be boi stdp pod pop" : "binh giu nhiet 4p"}`),
        link: route, linkLbl: `Mở Tự luận ${k}`
      });
    });

    (MKT.cases || []).forEach(cs => {
      const items = cs.brief.concat(cs.answer);
      docs.push({
        id: `case:${cs.id}`, kind: "case", ch: cs.ch[0],
        title: cs.title, shortTitle: cs.title, items, g: [], cv: "",
        nTitle: norm(`case ${cs.title} ${cs.tag}`), nItems: norm(items.join(" ")),
        nG: "", nCV: "", nMeta: norm(`case ${cs.id} ${cs.tag}`),
        link: "#/cases", linkLbl: "Mở 4 Case cô cho"
      });
    });

    if (MKT.essays.calc) {
      const items = MKT.essays.calc.formulas.map(f => `${f.name}: \`${f.f}\``).concat(MKT.essays.calc.rules || []);
      docs.push({
        id: "calc:8", kind: "calc", ch: 8,
        title: "Công thức & quy tắc tính toán (Chương 8)",
        shortTitle: "Công thức tính toán C8", items, g: [], cv: "",
        nTitle: norm("cong thuc tinh toan edp co dan hoa von bien loi nhuan"),
        nItems: norm(items.join(" ")), nG: "", nCV: "",
        nMeta: norm("cong thuc tinh toan c8 tc fc vc qd"),
        link: "#/calc", linkLbl: "Mở Phòng tính toán"
      });
    }
    return docs;
  }

  let INDEX = null;
  function getIndex() { if (!INDEX) INDEX = buildIndex(); return INDEX; }

  function makeNgrams(words, n) {
    const out = [];
    for (let i = 0; i <= words.length - n; i++) out.push(words.slice(i, i + n).join(" "));
    return out;
  }

  function scoreDoc(d, nq, rawWords, qToks, wantCV) {
    let s = 0;
    let phraseHits = 0;
    const tokTitle = new Set(d.nTitle.split(" "));
    const tokItems = new Set(d.nItems.split(" "));
    const tokG = new Set(d.nG.split(" "));
    const tokMeta = new Set(d.nMeta.split(" "));

    if (nq.length >= 5 && d.nTitle.includes(nq)) { s += 28; phraseHits += 2; }
    else if (nq.length >= 5 && d.nItems.includes(nq)) { s += 16; phraseHits += 2; }

    makeNgrams(rawWords, 3).forEach(ph => {
      if (ph.split(" ").every(w => STOP.has(w))) return;
      if (d.nTitle.includes(ph)) { s += 16; phraseHits++; }
      else if (d.nItems.includes(ph)) { s += 10; phraseHits++; }
      else if (d.nG.includes(ph)) { s += 7; phraseHits++; }
      else if (d.nMeta.includes(ph)) { s += 6; }
    });

    makeNgrams(rawWords, 2).forEach(ph => {
      if (ph.split(" ").every(w => STOP.has(w))) return;
      if (d.nTitle.includes(ph)) { s += 9; phraseHits++; }
      else if (d.nItems.includes(ph)) { s += 5.5; phraseHits++; }
      else if (d.nG.includes(ph)) { s += 3.5; phraseHits++; }
    });

    let hitCount = 0;
    qToks.forEach(tok => {
      let hit = false;
      if (tokTitle.has(tok)) { s += 4.2; hit = true; }
      if (tokItems.has(tok)) { s += 2.2; hit = true; }
      if (tokG.has(tok)) { s += 1.4; hit = true; }
      if (tokMeta.has(tok)) { s += 1.0; hit = true; }
      if (wantCV && d.nCV && d.nCV.includes(tok)) { s += 1.2; hit = true; }
      if (hit) hitCount++;
    });

    if (qToks.length >= 2) {
      const cov = hitCount / qToks.length;
      if (cov === 1) s += 8;
      else if (cov >= 0.75) s += 3.5;
    }
    if (d.kind === "key") s += 1.2;
    return { d, s, phraseHits, hitCount };
  }

  function rankDocs(query) {
    const nq = norm(query);
    if (!nq) return [];
    const rawWords = nq.split(" ").filter(Boolean);
    const qToks = Array.from(new Set(cleanTokens(query)));
    const wantCV = mentionsCV(query);
    if (!qToks.length && !rawWords.length) return [];
    return getIndex()
      .map(d => scoreDoc(d, nq, rawWords, qToks, wantCV))
      .filter(x => x.s >= 2.5)
      .sort((a, b) => b.s - a.s);
  }

  function pickSpecificItem(doc, query) {
    if (doc.kind !== "key" || doc.items.length < 2) return null;
    const rawWords = norm(query).split(" ").filter(Boolean);
    const qToks = Array.from(new Set(cleanTokens(query)));
    if (qToks.length < 2) return null;
    if (/\b(khac|so sanh|phan biet)\b/.test(rawWords.join(" "))) return null; // câu so sánh: cần cả khối

    const itemScores = doc.items.map((it, j) => {
      const ni = norm(it);
      const ng = norm(doc.g[j] || "");
      const iSet = new Set((ni + " " + ng).split(" "));
      let s = 0;
      makeNgrams(rawWords, 3).forEach(ph => {
        if (ni.includes(ph)) s += 14;
        else if (ng.includes(ph)) s += 7;
      });
      makeNgrams(rawWords, 2).forEach(ph => {
        if (ph.split(" ").every(w => STOP.has(w))) return;
        if (ni.includes(ph)) s += 7;
        else if (ng.includes(ph)) s += 3.5;
      });
      qToks.forEach(t => { if (iSet.has(t)) s += 2; });
      return { j, s };
    }).sort((a, b) => b.s - a.s);

    const top = itemScores[0];
    const second = itemScores[1] || { s: 0 };
    if (top.s >= 9 && top.s - second.s >= 3) return top.j;
    return null;
  }

  function formatBlockAnswer(doc, query, opts = {}) {
    const wantCV = mentionsCV(query) || opts.forceCV;
    const specIdx = opts.fullBlock ? null : pickSpecificItem(doc, query);
    const lines = [`**${doc.title}**`];

    if (specIdx !== null) {
      lines.push(doc.items[specIdx]);
      if (doc.g[specIdx]) lines.push(`*Giảng dễ hiểu:* ${doc.g[specIdx]}`);
    } else {
      doc.items.forEach((it, j) => {
        lines.push(`• ${it}`);
        if (doc.g[j]) lines.push(`  → ${doc.g[j]}`);
      });
    }
    if (wantCV && doc.cv) lines.push(`\n🎮 **Áp dụng vào Cương Vực:** ${doc.cv}`);

    const chObj = MKT.chapters.find(c => c.no === doc.ch);
    if (chObj && chObj.traps && chObj.traps[0] && doc.kind !== "trap" && !opts.noTrap) {
      lines.push(`\n⚠ **Bẫy hay nhầm (C${chObj.no}):** ${chObj.traps[0]}`);
    }
    return lines.join("\n");
  }

  function buildReply(query, opts = {}) {
    const ranked = rankDocs(query);
    if (!ranked.length) {
      const picks = getIndex().filter(d => d.kind === "key").slice(0, 3);
      return {
        source: "offline",
        uncertain: true,
        text: "Mình chưa chắc chắn tìm đúng khối nào cho câu hỏi này. Bạn bấm chọn một gợi ý gần nhất bên dưới hoặc gõ thêm từ khoá chính nhé:",
        picks: picks.map(d => ({ title: d.title, query: d.shortTitle })),
        links: [{ href: "#/ch/1/explain", lbl: "Mở Chương 1" }],
        topDocs: []
      };
    }

    const top = ranked[0];
    const second = ranked[1];
    const isLowConf = top.s < 5.5 || (top.phraseHits === 0 && top.hitCount < 2 && top.s < 8);
    if (isLowConf && !opts.forceTop) {
      return {
        source: "offline",
        uncertain: true,
        text: "Mình chưa dám đoán bừa — bạn đang hỏi về khối nào trong 3 khối gần nhất dưới đây?",
        picks: ranked.slice(0, 3).map(x => ({ title: x.d.title, query: x.d.shortTitle })),
        links: [],
        topDocs: ranked.slice(0, 6).map(x => x.d)
      };
    }

    const links = [{ href: top.d.link, lbl: top.d.linkLbl }];
    if (second && second.d.link !== top.d.link) links.push({ href: second.d.link, lbl: second.d.linkLbl });
    return {
      source: "offline",
      uncertain: false,
      blockId: top.d.id,
      blockTitle: top.d.shortTitle,
      text: formatBlockAnswer(top.d, query, opts),
      links,
      topDocs: ranked.slice(0, 6).map(x => x.d)
    };
  }

  function getAllBlockTitles() {
    return getIndex().filter(d => d.kind === "key").map(d => `C${d.ch}.${d.blockIdx}: ${d.shortTitle}`);
  }

  App.TutorSearch = { getIndex, rankDocs, buildReply, formatBlockAnswer, getAllBlockTitles, mentionsCV };
})(window.App);
