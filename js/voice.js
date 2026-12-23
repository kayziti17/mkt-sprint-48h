/* voice.js — Smart context-aware Vietnamese voice control (Web Speech API + fuzzy matching + TTS) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const IS_FILE_PROTO = location.protocol === "file:";

  let rec = null;
  let micStream = null;
  let listening = false;
  let manualStop = false;
  let hudOpen = false;
  let lastTranscript = "";
  let lastAction = "";
  let lastStatusOk = true;
  let lastFireAt = 0;
  let errorMsg = "";
  let history = [];

  const VI_NUMS = {
    "khong": 0, "mot": 1, "nhat": 1, "dau tien": 1,
    "hai": 2, "nhi": 2, "thu hai": 2,
    "ba": 3, "thu ba": 3,
    "bon": 4, "tu": 4, "thu tu": 4, "thu bon": 4,
    "nam": 5, "lam": 5, "sau": 6, "bay": 7, "tam": 8, "chin": 9, "muoi": 10
  };

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[.,!?;:"'()\[\]{}–—-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripFillers(n) {
    return n
      .replace(/\b(a lo|alo|oi|nhe|nha|di nao|di|cho toi|cho minh|giup toi|giup minh|lam on|hay|ban oi|ban|minh muon|toi muon|minh thay|toi thay|co le|hinh nhu|chac la|la|cua|cai nay|xem nao|voi|nao|ah|uh|um|o|thi|ma|ay|day)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function hasAny(n, list) {
    return list.some(p => n.includes(p));
  }

  function extractNum(n) {
    const m = n.match(/\b(10|[1-9])\b/);
    if (m) return Number(m[1]);
    for (const k of Object.keys(VI_NUMS)) {
      if (new RegExp("\\b" + k + "\\b").test(n)) return VI_NUMS[k];
    }
    return null;
  }

  function extractOptionIndex(n) {
    if (/\b(dau tien|thu nhat|so mot|so 1|cai dau)\b/.test(n)) return 0;
    if (/\b(cuoi cung|cai cuoi|phuong an cuoi)\b/.test(n)) return 3;
    const tokenMap = [
      [0, /^(a|ay|ei|e|1|mot|most)$/],
      [1, /^(b|be|bi|bo|2|hai)$/],
      [2, /^(c|ce|xe|xi|se|si|3|ba)$/],
      [3, /^(d|de|di|do|4|bon|tu)$/]
    ];
    // Check multi-word prefixes first ("đáp án bê", "phương án c"), then single-word ("chọn b", "câu 2")
    const checks = [
      /\b(?:phuong an|dap an)\s+([a-z0-9]+)\b/g,
      /\b(?:chon|cau|o|so|lay|tich)\s+([a-z0-9]+)\b/g
    ];
    for (const reAll of checks) {
      let m;
      while ((m = reAll.exec(n)) !== null) {
        for (const [idx, re] of tokenMap) if (re.test(m[1])) return idx;
      }
    }
    // Single short token utterance
    const clean = stripFillers(n);
    const words = clean.split(" ").filter(Boolean);
    if (words.length <= 2) {
      const last = words[words.length - 1] || "";
      for (const [idx, re] of tokenMap) if (re.test(last)) return idx;
    }
    return null;
  }

  /* Fuzzy-match spoken words directly against visible quiz option texts! */
  function matchOptionByText(n) {
    const btns = Array.from(document.querySelectorAll("#qz-opts .quiz-opt")).filter(b => !b.disabled);
    if (!btns.length) return -1;
    const spoken = stripFillers(n);
    if (spoken.length < 3) return -1;
    const sTokens = new Set(spoken.split(" ").filter(w => w.length >= 2));
    if (!sTokens.size) return -1;

    let bestIdx = -1, bestScore = 0, secondScore = 0;
    btns.forEach((btn, i) => {
      const txtEl = btn.querySelector("span:nth-child(2)") || btn;
      const optN = norm(txtEl.textContent);
      if (!optN) return;
      let score = 0;
      if (optN === spoken || optN.includes(spoken) || spoken.includes(optN)) {
        score = Math.min(spoken.length, optN.length) / Math.max(spoken.length, optN.length) + 0.6;
      } else {
        const oTokens = optN.split(" ").filter(w => w.length >= 2);
        const hits = oTokens.filter(w => sTokens.has(w)).length;
        score = hits ? (hits / Math.max(1, Math.min(sTokens.size, oTokens.length))) : 0;
      }
      if (score > bestScore) { secondScore = bestScore; bestScore = score; bestIdx = i; }
      else if (score > secondScore) secondScore = score;
    });
    // Require confident winner clearly above runner-up
    return (bestScore >= 0.62 && bestScore - secondScore >= 0.16) ? bestIdx : -1;
  }

  function clickSel(sel) {
    const el = document.querySelector(sel);
    if (!el || el.disabled || el.offsetParent === null) return false;
    el.click();
    return true;
  }

  function clickTab(keys) {
    const tabs = Array.from(document.querySelectorAll(".tab-btn, [data-tab], [data-etab], [data-pt]"));
    const hit = tabs.find(t => hasAny(norm(t.textContent), keys));
    if (hit) { hit.click(); return true; }
    return false;
  }

  function getContext() {
    const quizOpts = Array.from(document.querySelectorAll("#qz-opts .quiz-opt"));
    const hasActiveQuiz = quizOpts.some(b => !b.disabled);
    const hasAnsweredQuiz = quizOpts.length > 0 && quizOpts.every(b => b.disabled);
    const cardEl = document.querySelector("#fc-3d");
    const hasCard = !!cardEl;
    const isCardFlipped = hasCard && cardEl.classList.contains("is-flipped");
    return { hasActiveQuiz, hasAnsweredQuiz, hasCard, isCardFlipped };
  }

  function speakText(text) {
    if (!("speechSynthesis" in window) || !text) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\s+/g, " ").trim().slice(0, 700));
    u.lang = "vi-VN"; u.rate = 1.02;
    window.speechSynthesis.speak(u);
    return true;
  }

  function speakCurrent(mode) {
    if (mode === "explain") {
      const ex = document.querySelector("#qz-explain");
      if (ex && ex.innerText.trim()) return speakText(ex.innerText);
    }
    const target = document.querySelector("#qz-card, #fc-3d, #ses-stage .card, #main h1");
    return target ? speakText(target.innerText) : false;
  }

  function matchAndRun(rawText) {
    const now = Date.now();
    if (now - lastFireAt < 650) return null;
    const rawL = String(rawText || "").toLowerCase();
    const n = norm(rawText);
    const c = stripFillers(n);
    if (!c) return null;

    const ctx = getContext();
    let done = null;
    const go = (hash, lbl) => { App.Router.go(hash); done = lbl; };

    // 1. Mic & TTS
    if (hasAny(n, ["tat mic", "dung nghe", "ngung nghe", "im di mic"])) { stop(); return "Đã tắt mic"; }
    if (hasAny(n, ["ngung doc", "im lang", "tat doc", "dung doc"])) {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      return "Đã ngừng đọc";
    }
    if (hasAny(n, ["giai thich", "doc giai thich", "tai sao", "vi sao sai"])) {
      if (speakCurrent("explain")) return "Đang đọc giải thích";
    }
    if (hasAny(n, ["doc cau hoi", "doc the", "doc bai", "doc lai", "doc di"]) || c === "doc") {
      if (speakCurrent("main")) return "Đang đọc to...";
    }

    // 2. Scroll
    if (hasAny(n, ["cuon xuong", "keo xuong", "xuong duoi", "luot xuong"])) { window.scrollBy({ top: 380, behavior: "smooth" }); return "Cuộn xuống"; }
    if (hasAny(n, ["cuon len", "keo len", "len tren", "luot len"])) { window.scrollBy({ top: -380, behavior: "smooth" }); return "Cuộn lên"; }
    if (hasAny(n, ["dau trang", "ve dau", "len dau"])) { window.scrollTo({ top: 0, behavior: "smooth" }); return "Lên đầu trang"; }
    if (hasAny(n, ["cuoi trang", "xuong cuoi"])) { window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); return "Xuống cuối trang"; }

    // 3. Music & volume & theme & focus
    if (App.Audio) {
      if (hasAny(n, ["nhac hao hung", "hao hung"])) { App.Audio.setTrack("upbeat"); App.Audio.start(); return "Nhạc Hào hứng"; }
      if (hasAny(n, ["nhac tang toc", "tang toc"])) { App.Audio.setTrack("sprint"); App.Audio.start(); return "Nhạc Tăng tốc"; }
      if (hasAny(n, ["nhac nang mai", "nang mai"])) { App.Audio.setTrack("sunny"); App.Audio.start(); return "Nhạc Nắng mai"; }
      if (hasAny(n, ["lang viet", "lang lac viet", "dan tranh", "sao truc"])) { App.Audio.setTrack("village"); App.Audio.start(); return "Nhạc Làng Việt"; }
      if (hasAny(n, ["nhac to len", "to len", "tang am luong", "to hon"])) {
        App.Audio.setVolume(Math.min(1, (App.Store.get().settings.musicVol || 0.45) + 0.15)); return "Tăng âm lượng nhạc";
      }
      if (hasAny(n, ["nhac nho lai", "nho lai", "giam am luong", "nho hon"])) {
        App.Audio.setVolume(Math.max(0.05, (App.Store.get().settings.musicVol || 0.45) - 0.15)); return "Giảm âm lượng nhạc";
      }
      if (hasAny(n, ["bat nhac", "mo nhac", "phat nhac"])) { App.Audio.start(); return "Bật sóng nhạc"; }
      if (hasAny(n, ["tat nhac", "dung nhac", "tam dung nhac"])) { App.Audio.stop(); return "Tắt sóng nhạc"; }
    }
    if (hasAny(n, ["che do toi", "ban dem", "nen toi", "tat den"])) {
      if (App.Store.get().settings.theme !== "dark") clickSel("#theme-toggle"); return "Chế độ tối";
    }
    if (hasAny(n, ["che do sang", "ban ngay", "nen sang", "bat den"])) {
      if (App.Store.get().settings.theme === "dark") clickSel("#theme-toggle"); return "Chế độ sáng";
    }
    if (hasAny(n, ["an menu", "bat tap trung", "che do tap trung"])) { document.body.classList.add("is-focus-mode"); return "Chế độ tập trung"; }
    if (hasAny(n, ["hien menu", "thoat tap trung"])) { document.body.classList.remove("is-focus-mode"); return "Hiện menu"; }

    // 4. Context-first actions (so short spoken commands feel effortless!)
    if (ctx.hasCard && !ctx.isCardFlipped && hasAny(n, ["lat", "mo dap an", "xem dap an", "dap an", "mo ra", "kiem tra"])) {
      if (clickSel("#fc-flip-btn") || clickSel("#ord-check") || clickSel("#clz-check")) done = "Lật thẻ";
    }
    if (!done && ctx.hasCard && ctx.isCardFlipped) {
      if (hasAny(c, ["lai", "quen", "chua nho", "sai roi"]) || c === "1") { if (clickSel('[data-grade="again"]')) done = "Chấm: Lại"; }
      else if (hasAny(c, ["kho", "hoi kho", "tam tam", "chua chac"]) || c === "2") { if (clickSel('[data-grade="hard"]')) done = "Chấm: Khó"; }
      else if (hasAny(c, ["tot", "nho roi", "duoc", "ok", "on roi"]) || c === "3") { if (clickSel('[data-grade="good"]')) done = "Chấm: Tốt"; }
      else if (hasAny(c, ["de", "thuoc", "qua de", "ranh"]) || c === "4") { if (clickSel('[data-grade="easy"]')) done = "Chấm: Dễ"; }
    }
    if (!done && ctx.hasActiveQuiz) {
      if (hasAny(c, ["chac chan", "tu tin", "chac"])) { if (clickSel('[data-conf="high"]')) done = "Tự tin: Chắc"; }
      else if (hasAny(c, ["phan van", "luong lu", "khong chac"])) { if (clickSel('[data-conf="mid"]')) done = "Tự tin: Phân vân"; }
      else if (hasAny(c, ["doan", "doan bua", "random"])) { if (clickSel('[data-conf="low"]')) done = "Tự tin: Đoán"; }
      else {
        const oi = extractOptionIndex(n);
        if (oi !== null) {
          const btns = document.querySelectorAll("#qz-opts .quiz-opt");
          if (btns[oi] && !btns[oi].disabled) { btns[oi].click(); done = "Chọn đáp án " + ["A", "B", "C", "D"][oi]; }
        }
      }
    }
    if (!done && (hasAny(n, ["cau tiep", "tiep theo", "muc tiep", "qua cau", "cau sau", "sang cau", "tiep di", "next"]) || c === "tiep")) {
      if (clickSel("#qz-next") || clickSel("#ses-key-ok") || clickSel("#ses-drill-done") || clickSel("#fc-next")) done = "Câu / Mục tiếp theo";
    }
    if (!done && hasAny(n, ["them the", "luu the", "tao the"]) && clickSel("#qz-add-card")) done = "Thêm thẻ vào ôn";
    if (!done && hasAny(n, ["the truoc", "quay lai", "lui lai"]) && clickSel("#fc-prev")) done = "Thẻ trước";
    if (!done && hasAny(n, ["bo qua", "pretest"]) && (clickSel("#pre-skip") || clickSel("#fc-next"))) done = "Bỏ qua";
    if (!done && hasAny(n, ["toi nho roi", "da nho", "xong roi"]) && (clickSel("#ses-key-ok") || clickSel("#ses-drill-done"))) done = "Đã nhớ → tiếp";
    if (!done && hasAny(n, ["nop bai", "cham bai", "hoan thanh"]) && (clickSel("#mk-submit") || clickSel("#mk-sub") || clickSel("#ft-submit") || clickSel("#es-submit") || clickSel("#dr-check"))) done = "Nộp / Chấm bài";
    if (!done && hasAny(n, ["kiem tra", "check"]) && (clickSel("#ord-check") || clickSel("#clz-check") || clickSel("#dr-check"))) done = "Kiểm tra";
    if (!done && hasAny(n, ["tam dung", "dung lai"]) && (clickSel("#ses-pause") || clickSel("#es-tbtn"))) done = "Tạm dừng";
    if (!done && hasAny(n, ["bat dau dem", "tiep tuc", "chay dong ho"]) && (clickSel("#es-tbtn") || clickSel("#ses-resume") || clickSel("#ses-pause"))) done = "Bắt đầu / Tiếp tục";
    if (!done && hasAny(n, ["viet tay", "tren giay"]) && clickSel("#es-hw")) done = "Chế độ viết tay";
    if (!done && hasAny(n, ["phien moi", "tao moi"]) && clickSel("#ses-new")) done = "Tạo phiên mới";

    // 5. Navigation & essay shortcuts
    if (!done) {
      if (hasAny(n, ["trang chu", "ve nha", "ban do thanh pho"])) go("#/", "Về Trang chủ");
      else if (hasAny(n, ["hoc tiep", "phien hoc", "bat dau hoc", "vao hoc"])) go("#/session", "Mở Học tiếp");
      else if (/\b(chuong)\b/.test(n)) {
        const ch = extractNum(n);
        if (ch >= 1 && ch <= 10) go("#/ch/" + ch, "Mở Chương " + ch);
      } else if (hasAny(n, ["the do"])) go("#/cards/red", "Mở Thẻ đỏ");
      else if (hasAny(n, ["the nho", "hoc the", "on the", "flashcard"])) go("#/cards/due", "Mở Thẻ nhớ");
      else if (hasAny(n, ["de gia lap", "20 cau"])) go("#/quiz/mock20", "Mở Đề giả lập 20 câu");
      else if (hasAny(n, ["cau kho", "loc kho"]) && location.hash.startsWith("#/quiz")) { clickSel('[data-qm="kho"]'); done = "Lọc câu khó"; }
      else if (hasAny(n, ["van dung"]) && location.hash.startsWith("#/quiz")) { clickSel('[data-qm="vd"]'); done = "Lọc câu Vận dụng"; }
      else if (hasAny(n, ["ngoai tru"]) && location.hash.startsWith("#/quiz")) { clickSel('[data-qm="exc"]'); done = "Lọc câu NGOẠI TRỪ"; }
      else if (hasAny(n, ["trac nghiem", "quiz", "bai tap"])) go("#/quiz/mix", "Mở Trắc nghiệm");
      else if (hasAny(n, ["so loi", "cau sai"])) go("#/errors", "Mở Sổ lỗi");
      else if (/(1\.1|mot mot|mot cham mot|chao xian)/.test(rawL) || hasAny(n, ["cau mot mot"])) go("#/essay/e1-11", "Mở Tự luận E1-1.1");
      else if (/(1\.2|mot hai|mot cham hai)/.test(rawL) || hasAny(n, ["cau mot hai"])) go("#/essay/e1-12", "Mở Tự luận E1-1.2");
      else if (hasAny(n, ["be boi", "cau hai tu luan", "bai hai"])) go("#/essay/e2", "Mở Tự luận E2 (Bể bơi)");
      else if (hasAny(n, ["binh giu nhiet", "cau ba tu luan", "bai ba"])) go("#/essay/e3", "Mở Tự luận E3 (Bình giữ nhiệt)");
      else if (hasAny(n, ["de cu", "2023"])) go("#/essay/old", "Mở Ngân hàng đề 2023");
      else if (hasAny(n, ["tu luan"])) go("#/essay", "Mở Phòng tự luận");
      else if (hasAny(n, ["hoi bot", "tro ly", "hoi dap", "chat bot"])) {
        if (App.Tutor && App.Tutor.toggleDrawer) { App.Tutor.toggleDrawer(true); done = "Mở Trợ lý MKT"; }
        else go("#/tutor", "Mở Trợ lý hỏi–đáp");
      }
      else if (hasAny(n, ["4 case", "bon case", "case cua co", "lifebuoy", "hafele", "vinamilk", "may xay"])) go("#/cases", "Mở 4 Case của cô");
      else if (hasAny(n, ["tinh toan", "may tinh"])) go("#/calc", "Mở Phòng tính toán");
      else if (hasAny(n, ["thi thu"])) go("#/mock", "Mở Phòng thi thử");
      else if (hasAny(n, ["to giay phep thuat", "in a4", "tong hop", "to giay"])) go("#/sheet", "Mở Tờ giấy phép thuật");
      else if (hasAny(n, ["cai dat", "thiet lap"])) go("#/settings", "Mở Cài đặt");
    }

    // 6. Tabs
    if (!done) {
      const tabPairs = [
        [["hook", "mo dau"], "Hook"], [["giai thich", "de hieu"], "Giải thích"], [["ban do"], "Bản đồ"], [["y chinh"], "Ý chính"],
        [["than chu"], "Thần chú"], [["bay"], "Bẫy"], [["doc khung"], "Đọc khung"],
        [["dien khung"], "Điền khung"], [["viet trang"], "Viết trắng"], [["so sanh", "rubric"], "So sánh"]
      ];
      for (const [keys, lbl] of tabPairs) {
        if (hasAny(n, keys) && clickTab(keys)) { done = "Tab " + lbl; break; }
      }
    }

    // 7. Last resort: fuzzy match spoken text directly against visible Quiz option labels!
    if (!done && ctx.hasActiveQuiz) {
      const fi = matchOptionByText(n);
      if (fi >= 0) {
        const btns = document.querySelectorAll("#qz-opts .quiz-opt");
        if (btns[fi] && !btns[fi].disabled) {
          btns[fi].click();
          done = "Chọn đáp án " + ["A", "B", "C", "D"][fi] + " (theo nội dung)";
        }
      }
    }

    lastTranscript = rawText;
    history.unshift({ txt: rawText, act: done || "Chưa khớp lệnh", ok: !!done });
    history = history.slice(0, 3);

    if (done) {
      lastFireAt = now;
      lastAction = done;
      lastStatusOk = true;
      UI.toast("🎙 " + done, 1500);
      if (App.Store.get().settings.autoSpeak && (done === "Câu / Mục tiếp theo" || done.startsWith("Mở "))) {
        setTimeout(() => speakCurrent("main"), 420);
      }
    } else {
      lastAction = "Chưa hiểu: \"" + rawText + "\"";
      lastStatusOk = false;
    }
    renderHUD();
    return done;
  }

  async function warmMic() {
    if (IS_FILE_PROTO) return; // Don't double-prompt on file://
    if (micStream) return;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try { micStream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (_) { /* handled by SpeechRecognition onerror */ }
    }
  }

  function releaseMic() {
    if (micStream) {
      micStream.getTracks().forEach(t => t.stop());
      micStream = null;
    }
  }

  async function start() {
    if (!SpeechRec) {
      errorMsg = "Trình duyệt chưa hỗ trợ giọng nói. Hãy mở bằng Chrome hoặc Edge.";
      hudOpen = true; renderHUD(); return;
    }
    errorMsg = "";
    manualStop = false;
    await warmMic();
    if (!rec) {
      rec = new SpeechRec();
      rec.lang = "vi-VN";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      rec.onstart = () => { listening = true; updateBtn(); renderHUD(); };
      rec.onresult = e => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          const best = (res[0] && res[0].transcript) || "";
          lastTranscript = best;
          if (res.isFinal) {
            // Try top alternative first, then fallbacks if unmatched
            let hit = matchAndRun(best);
            if (!hit && res.length > 1) {
              for (let a = 1; a < res.length; a++) {
                const alt = res[a] && res[a].transcript;
                if (alt && matchAndRun(alt)) break;
              }
            }
          } else {
            renderHUD();
          }
        }
      };
      rec.onerror = e => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          errorMsg = IS_FILE_PROTO
            ? "Chrome/Edge luôn hỏi lại quyền Micro khi mở trực tiếp file://. Hãy chạy MO_APP_GIONG_NOI.bat để cấp quyền 1 LẦN DUY NHẤT!"
            : "Chưa cấp quyền Micro. Bấm biểu tượng khoá trên thanh địa chỉ → Cho phép Micro.";
          manualStop = true; listening = false; releaseMic();
        } else if (e.error === "network") {
          errorMsg = "Cần mạng để Chrome/Edge nhận diện giọng tiếng Việt.";
          manualStop = true; listening = false;
        }
        updateBtn(); renderHUD();
      };
      rec.onend = () => {
        if (!manualStop && listening) {
          setTimeout(() => { try { rec.start(); } catch (_) {} }, 180);
        } else {
          listening = false; updateBtn(); renderHUD();
        }
      };
    }
    try { rec.start(); listening = true; updateBtn(); renderHUD(); }
    catch (_) { listening = true; updateBtn(); renderHUD(); }
  }

  function stop() {
    manualStop = true;
    listening = false;
    if (rec) { try { rec.stop(); } catch (_) {} }
    releaseMic();
    updateBtn(); renderHUD();
  }

  function toggle() { if (listening) stop(); else start(); }
  function closePanel() { hudOpen = false; renderHUD(); updateBtn(); }

  function updateBtn() {
    const btn = document.getElementById("voice-toggle");
    if (!btn) return;
    btn.classList.toggle("is-listening", listening);
    btn.setAttribute("aria-pressed", String(listening || hudOpen));
    btn.setAttribute("aria-label", listening ? "Đang nghe lệnh giọng nói" : "Điều khiển giọng nói");
  }

  function renderHUD() {
    const panel = document.getElementById("voice-panel");
    if (!panel) return;
    panel.hidden = !hudOpen;
    if (!hudOpen) return;
    const autoSpeak = !!App.Store.get().settings.autoSpeak;

    panel.innerHTML = `<div class="stack" style="gap:8px">
      <div class="row-between">
        <div>
          <strong>🎙 Điều khiển giọng nói (Thông minh)</strong>
          <div class="soft" style="font-size:0.73rem">${listening ? "🟢 Đang nghe liên tục..." : "⚪ Đang tắt"}</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="vc-close" aria-label="Đóng">✕</button>
      </div>
      ${IS_FILE_PROTO ? `<div class="explain-box" style="font-size:0.76rem;padding:8px 10px;background:var(--warn-soft);border-color:var(--warn)">
        <strong>💡 Mẹo không bị hỏi quyền Micro lại:</strong> Bạn đang mở <code>file://</code>. Hãy double-click file <strong><code>MO_APP_GIONG_NOI.bat</code></strong> trong thư mục dự án → Chrome/Edge chỉ hỏi Micro <strong>1 lần duy nhất mãi mãi</strong>!
      </div>` : ""}
      ${errorMsg ? `<div class="explain-box is-bad" style="font-size:0.78rem;padding:8px 10px">${UI.esc(errorMsg)}</div>` : ""}
      <div class="au-viz-wrap" style="font-size:0.82rem;min-height:48px">
        <div style="font-weight:600">${lastTranscript ? `"${UI.esc(lastTranscript)}"` : "Hãy thử nói: \"học tiếp\", \"đáp án B\", \"lật thẻ\"..."}</div>
        ${lastAction ? `<div style="font-size:0.75rem;color:${lastStatusOk ? "var(--success-text)" : "var(--danger-text)"};margin-top:2px">${lastStatusOk ? "✔" : "⚠"} ${UI.esc(lastAction)}</div>` : ""}
      </div>
      <div class="row">
        <button type="button" class="btn ${listening ? "btn-ch" : "btn-primary"} btn-sm" id="vc-go" style="flex:1;--ch:#F43F5E">${listening ? "⏹ Tắt mic" : "🎙 Bật nghe"}</button>
        <button type="button" class="btn btn-sm" id="vc-speak">🔊 Đọc</button>
      </div>
      <label class="row-between" style="font-size:0.77rem;cursor:pointer">
        <span>Tự đọc câu mới khi chuyển câu</span>
        <input type="checkbox" id="vc-auto" class="sched-check" style="width:16px;height:16px" ${autoSpeak ? "checked" : ""}/>
      </label>
      ${history.length ? `<div class="soft" style="font-size:0.72rem;border-top:1px solid var(--border);padding-top:6px">
        ${history.map(h => `<div>${h.ok ? "✔" : "·"} “${UI.esc(h.txt)}” → ${UI.esc(h.act)}</div>`).join("")}
      </div>` : ""}
      <details>
        <summary class="soft" style="cursor:pointer;font-size:0.76rem;font-weight:600">Xem gợi ý lệnh tự nhiên</summary>
        <div class="soft" style="font-size:0.73rem;line-height:1.48;margin-top:5px">
          <strong>Quiz:</strong> nói <em>“chọn B”</em>, <em>“đáp án bê”</em>, <em>“đầu tiên”</em>, <em>“cuối cùng”</em>, <strong>hoặc đọc thẳng chữ trong đáp án</strong> (vd: <em>“bán hàng”</em>)! Nói <em>“chắc/phân vân/đoán”</em> · <em>“giải thích”</em> · <em>“tiếp”</em>.<br/>
          <strong>Thẻ:</strong> <em>“lật”</em> / <em>“xem đáp án”</em> · <em>“quên / lại”</em> · <em>“khó”</em> · <em>“nhớ rồi / tốt”</em> · <em>“quá dễ”</em>.<br/>
          <strong>Khác:</strong> <em>“mở chương 4”</em> · <em>“học tiếp”</em> · <em>“chao xian”</em> · <em>“bể bơi”</em> · <em>“bình giữ nhiệt”</em> · <em>“tính toán”</em> · <em>“thi thử”</em> · <em>“nhạc tăng tốc”</em> · <em>“to lên / nhỏ lại”</em> · <em>“cuộn xuống”</em> · <em>“tắt mic”</em>.
        </div>
      </details>
    </div>`;

    panel.querySelector("#vc-close").addEventListener("click", closePanel);
    panel.querySelector("#vc-go").addEventListener("click", toggle);
    panel.querySelector("#vc-speak").addEventListener("click", () => speakCurrent("main"));
    panel.querySelector("#vc-auto").addEventListener("change", e => {
      App.Store.get().settings.autoSpeak = e.target.checked;
      App.Store.saveNow();
    });
  }

  function mount() {
    if (document.getElementById("voice-panel")) return;
    const panel = document.createElement("div");
    panel.id = "voice-panel";
    panel.className = "voice-panel no-print";
    panel.hidden = true;
    document.body.appendChild(panel);

    const btn = document.getElementById("voice-toggle");
    if (btn) {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`;
      btn.addEventListener("click", () => {
        if (App.Audio && App.Audio.closePanel) App.Audio.closePanel();
        hudOpen = !hudOpen;
        renderHUD();
        updateBtn();
      });
    }
    updateBtn();
  }

  App.Voice = { mount, start, stop, toggle, closePanel, matchAndRun, speakCurrent, isListening: () => listening };
})(window.App);
