/* tutor.js — Việc 3: Giao diện Chatbot giảng viên (kết hợp App.TutorSearch offline + App.TutorAI Gemini) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const TS = App.TutorSearch;

  const SUGGESTIONS = [
    "5 yêu cầu của phân đoạn có ý nghĩa gì",
    "giá trị khác thoả mãn",
    "trung tâm mua gồm ai",
    "đại lý khác môi giới",
    "nhãn hiệu khác thương hiệu",
    "Chao Xian áp dụng 4 nhóm yếu tố ra sao?",
    "POP và POD của bể bơi là gì?",
    "Công thức Edp và khi nào co dãn?"
  ];

  const ACTION_BTNS = [
    { id: "simpler", lbl: "Giảng dễ hơn" },
    { id: "example", lbl: "Cho ví dụ khác" },
    { id: "quiz3", lbl: "Hỏi ngược tôi 3 câu" },
    { id: "cv", lbl: "Áp dụng Cương Vực" }
  ];

  function buildActionPrompt(action, lastUserQ, lastBot) {
    const topic = lastUserQ || (lastBot && lastBot.blockTitle) || "kiến thức vừa trả lời";
    if (action === "simpler") return `Giảng dễ hơn, dùng ngôn ngữ đời thường cho: ${topic}`;
    if (action === "example") return `Cho một ví dụ Việt Nam khác dễ nhớ cho: ${topic}`;
    if (action === "quiz3") return `Hỏi ngược tôi 3 câu trắc nghiệm hoặc tự luận ngắn (chưa lộ đáp án ngay) để kiểm tra phần: ${topic}`;
    if (action === "cv") return `Áp dụng kiến thức này vào dự án Cương Vực: ${topic}`;
    return topic;
  }

  function offlineActionReply(action, lastBot) {
    if (!lastBot) return TS.buildReply("giá trị khác thoả mãn");
    const doc = TS.getIndex().find(d => d.id === lastBot.blockId);
    if (!doc) return { source: "offline", text: "Hãy hỏi một kiến thức cụ thể trước rồi bấm nút này nhé.", links: [] };

    if (action === "cv") {
      return {
        source: "offline",
        blockId: doc.id,
        blockTitle: doc.shortTitle,
        text: doc.cv
          ? `🎮 **Áp dụng vào Cương Vực — ${doc.title}:**\n${doc.cv}`
          : `Khối **${doc.title}** chưa có hộp gợi ý riêng cho Cương Vực. Bạn có thể bật khoá AI trong Cài đặt để bot phân tích sâu hơn.`,
        links: [{ href: doc.link, lbl: doc.linkLbl }]
      };
    }
    if (action === "quiz3") {
      const qs = MKT.questions.filter(q => q.ch === doc.ch).slice(0, 3);
      if (qs.length) {
        return {
          source: "offline",
          blockId: doc.id,
          blockTitle: doc.shortTitle,
          text: `**3 câu hỏi nhanh ôn ${doc.title}:**\n` + qs.map((q, i) => `${i + 1}. ${q.q}`).join("\n") + `\n\n*Bấm sang Quiz Chương ${doc.ch} để chọn đáp án & chấm điểm nhé!*`,
          links: [{ href: `#/quiz/ch:${doc.ch}`, lbl: `Làm Quiz C${doc.ch}` }]
        };
      }
    }
    return {
      source: "offline",
      blockId: doc.id,
      blockTitle: doc.shortTitle,
      text: TS.formatBlockAnswer(doc, doc.shortTitle, { fullBlock: true, forceCV: action === "cv" }),
      links: [{ href: doc.link, lbl: doc.linkLbl }]
    };
  }

  let drawerOpen = false;
  let busy = false;

  function renderChatBody(target, opts = {}) {
    const st = App.Store.get();
    if (!Array.isArray(st.tutorChat)) st.tutorChat = [];
    const msgs = st.tutorChat;
    const isDrawer = !!opts.drawer;
    const hasAI = App.TutorAI && App.TutorAI.hasKey();

    target.innerHTML = `
      <div class="stack" style="gap:9px">
        ${isDrawer ? `<div class="row-between">
          <div>
            <strong>💬 Giảng viên MKT</strong>
            <div class="soft" style="font-size:0.71rem">${hasAI ? "AI + dự phòng Offline" : "Chế độ Offline (77 khối + giảng)"}</div>
          </div>
          <div class="row" style="gap:4px">
            <a class="btn btn-ghost btn-sm" href="#/tutor" id="tu-expand" title="Mở rộng">⤢</a>
            ${msgs.length ? `<button type="button" class="btn btn-ghost btn-sm" id="tu-clear" title="Xoá chat">🗑</button>` : ""}
            <button type="button" class="btn btn-ghost btn-sm" id="tu-close" aria-label="Đóng">✕</button>
          </div>
        </div>` : `<div class="row-between">
          <div>
            <h1>💬 Giảng viên hỏi–đáp MKT</h1>
            <p class="muted">${hasAI
              ? "Đang bật <strong>tầng AI (Gemini)</strong> kèm tài liệu 77 khối; lỗi mạng sẽ tự rơi về <strong>Offline</strong>."
              : "Đang chạy <strong>Offline</strong> từ 77 khối ý chính + lời giảng + tự luận + 4 case. Muốn bật AI Gemini, dán khoá ở <a href='#/settings' style='text-decoration:underline'>⚙ Cài đặt</a>."}</p>
          </div>
          ${msgs.length ? `<button class="btn btn-ghost btn-sm" id="tu-clear">Xoá lịch sử</button>` : ""}
        </div>`}

        <div class="row" style="gap:5px;${isDrawer ? "max-height:70px;overflow-y:auto" : ""}">
          ${(isDrawer ? SUGGESTIONS.slice(0, 5) : SUGGESTIONS).map(q => `<button type="button" class="chip chip-primary" style="cursor:pointer;border:1px solid var(--border);font-size:0.72rem" data-sq="${UI.esc(q)}">${UI.esc(q)}</button>`).join("")}
        </div>

        <div class="card stack" id="tu-log" style="padding:10px 12px;gap:10px;overflow-y:auto;${isDrawer ? "min-height:190px;max-height:38vh" : "min-height:280px;max-height:54vh"}">
          ${!msgs.length ? `<div class="empty-state" style="padding:18px 8px">
            <strong style="font-size:0.95rem">Bạn đang vướng phần nào?</strong>
            <p class="soft" style="font-size:0.8rem">Bấm câu gợi ý hoặc gõ câu hỏi bên dưới.</p>
          </div>` : msgs.map((m, i) => `
            <div style="align-self:${m.role === "user" ? "flex-end" : "flex-start"};max-width:95%;
              padding:9px 12px;border-radius:14px;font-size:${isDrawer ? "0.84rem" : "0.93rem"};
              background:${m.role === "user" ? "var(--primary)" : "var(--bg)"};
              color:${m.role === "user" ? "#fff" : "var(--ink)"};
              border:1px solid ${m.role === "user" ? "transparent" : "var(--border)"}">
              ${m.role === "user" ? `<div>${UI.esc(m.text)}</div>` : `
                <div class="row" style="justify-content:space-between;margin-bottom:5px;gap:6px">
                  <span class="tu-src-badge ${m.source === "ai" ? "tu-src-ai" : "tu-src-offline"}">${m.source === "ai" ? "AI" : "Offline"}</span>
                  ${m.model ? `<span class="soft" style="font-size:0.68rem">${UI.esc(m.model)}</span>` : ""}
                </div>
                ${m.notice ? `<div class="tu-warn-line">${UI.esc(m.notice)}</div>` : ""}
                <div class="stack" style="gap:5px">${UI.md(m.text)}</div>
                ${(m.picks && m.picks.length) ? `<div class="stack" style="gap:5px;margin-top:8px">
                  ${m.picks.map(p => `<button type="button" class="tu-pick-btn" data-pick-q="${UI.esc(p.query)}">→ ${UI.esc(p.title)}</button>`).join("")}
                </div>` : `<div class="row" style="margin-top:7px;gap:5px">
                  ${ACTION_BTNS.map(a => `<button type="button" class="tu-act-btn" data-act="${a.id}" data-mi="${i}">${a.lbl}</button>`).join("")}
                </div>`}
                <div class="row" style="margin-top:6px;gap:5px">
                  <button type="button" class="btn btn-ghost btn-sm" style="min-height:26px;padding:2px 8px;font-size:0.72rem" data-say="${i}">🔊 Đọc</button>
                  ${(m.links || []).map(l => `<a class="btn btn-sm" style="min-height:26px;padding:2px 8px;font-size:0.72rem" href="${l.href}">${UI.esc(l.lbl)} →</a>`).join("")}
                </div>`}
            </div>`).join("")}
          ${busy ? `<div class="soft" style="font-size:0.82rem;padding:6px 10px">⏳ Giảng viên đang suy nghĩ...</div>` : ""}
        </div>

        <form class="row" id="tu-form" style="flex-wrap:nowrap;gap:6px">
          <input type="text" id="tu-input" class="btn btn-sm" style="flex:1;text-align:left;border-radius:var(--r-pill);min-width:0;font-weight:400" placeholder="Hỏi kiến thức bạn chưa hiểu..." ${busy ? "disabled" : ""}/>
          <button type="submit" class="btn btn-primary btn-sm" ${busy ? "disabled" : ""}>Hỏi</button>
        </form>
      </div>`;

    const log = target.querySelector("#tu-log");
    if (log) log.scrollTop = log.scrollHeight;

    async function ask(q, askOpts = {}) {
      const clean = String(q || "").trim();
      if (!clean || busy) return;
      const prevHist = st.tutorChat.slice(-6);
      st.tutorChat.push({ role: "user", text: clean, at: Date.now() });
      const offRep = TS.buildReply(clean, askOpts);

      if (!askOpts.forceOffline && App.TutorAI && App.TutorAI.hasKey()) {
        busy = true;
        renderChatBody(target, opts);
        const topDocs = (offRep.topDocs && offRep.topDocs.length)
          ? offRep.topDocs.slice(0, 6)
          : TS.rankDocs(clean).slice(0, 6).map(x => x.d);
        const aiRes = await App.TutorAI.askAI({
          question: clean,
          topBlocks: topDocs,
          allBlockTitles: TS.getAllBlockTitles(),
          history: prevHist,
          includeCV: TS.mentionsCV(clean) || !!askOpts.forceCV
        });
        busy = false;
        st.tutorChat.push(aiRes.ok ? {
          role: "bot", source: "ai", model: aiRes.model, text: aiRes.text,
          links: offRep.links || [], blockId: offRep.blockId, blockTitle: offRep.blockTitle, at: Date.now()
        } : {
          role: "bot", source: "offline",
          notice: "AI tạm không dùng được: " + aiRes.reason + " Đã chuyển về Offline.",
          text: offRep.text, picks: offRep.picks, links: offRep.links,
          blockId: offRep.blockId, blockTitle: offRep.blockTitle, at: Date.now()
        });
      } else {
        st.tutorChat.push({
          role: "bot", source: "offline", text: offRep.text, picks: offRep.picks,
          links: offRep.links, blockId: offRep.blockId, blockTitle: offRep.blockTitle, at: Date.now()
        });
      }
      if (st.tutorChat.length > 40) st.tutorChat = st.tutorChat.slice(-40);
      App.Store.saveNow();
      renderChatBody(target, opts);
    }

    target.querySelector("#tu-form").addEventListener("submit", e => {
      e.preventDefault(); ask(target.querySelector("#tu-input").value);
    });
    target.querySelectorAll("[data-sq]").forEach(b => b.addEventListener("click", () => ask(b.dataset.sq)));
    target.querySelectorAll("[data-pick-q]").forEach(b => b.addEventListener("click", () => ask(b.dataset.pickQ, { forceTop: true, fullBlock: true })));
    target.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => {
      const mi = Number(b.dataset.mi);
      const botMsg = st.tutorChat[mi];
      let prevUser = "";
      for (let k = mi - 1; k >= 0; k--) {
        if (st.tutorChat[k] && st.tutorChat[k].role === "user") { prevUser = st.tutorChat[k].text; break; }
      }
      const act = b.dataset.act;
      if (App.TutorAI && App.TutorAI.hasKey()) {
        ask(buildActionPrompt(act, prevUser, botMsg), { forceCV: act === "cv" });
      } else {
        const rep = offlineActionReply(act, botMsg);
        st.tutorChat.push({ role: "user", text: b.textContent, at: Date.now() });
        st.tutorChat.push({ role: "bot", source: "offline", text: rep.text, links: rep.links, blockId: rep.blockId, blockTitle: rep.blockTitle, at: Date.now() });
        App.Store.saveNow();
        renderChatBody(target, opts);
      }
    }));
    target.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => {
      const m = st.tutorChat[Number(b.dataset.say)];
      if (m && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(m.text.replace(/[*`!|\[\]]/g, ""));
        u.lang = "vi-VN"; u.rate = 1.0; window.speechSynthesis.speak(u);
      }
    }));
    const clr = target.querySelector("#tu-clear");
    if (clr) clr.addEventListener("click", () => { st.tutorChat = []; App.Store.saveNow(); renderChatBody(target, opts); });
    const cls = target.querySelector("#tu-close");
    if (cls) cls.addEventListener("click", () => toggleDrawer(false));
    const exp = target.querySelector("#tu-expand");
    if (exp) exp.addEventListener("click", () => toggleDrawer(false));
  }

  function render(container, initialQ) {
    const wrap = document.createElement("div");
    wrap.className = "view-enter";
    wrap.style.cssText = "max-width:820px;margin:0 auto";
    container.innerHTML = "";
    container.appendChild(wrap);
    if (initialQ) {
      const st = App.Store.get();
      if (!Array.isArray(st.tutorChat)) st.tutorChat = [];
      st.tutorChat.push({ role: "user", text: initialQ, at: Date.now() });
      const rep = TS.buildReply(initialQ);
      st.tutorChat.push({ role: "bot", source: "offline", text: rep.text, picks: rep.picks, links: rep.links, blockId: rep.blockId, blockTitle: rep.blockTitle, at: Date.now() });
      App.Store.saveNow();
    }
    renderChatBody(wrap, { drawer: false });
  }

  function toggleDrawer(forceState) {
    const panel = document.getElementById("tutor-drawer");
    if (!panel) return;
    drawerOpen = typeof forceState === "boolean" ? forceState : !drawerOpen;
    if (drawerOpen) {
      const fp = document.getElementById("focus-panel");
      if (fp) fp.hidden = true;
    }
    panel.hidden = !drawerOpen;
    const fabBtn = document.getElementById("tutor-fab-btn");
    if (fabBtn) fabBtn.setAttribute("aria-expanded", String(drawerOpen));
    if (drawerOpen) {
      renderChatBody(panel, { drawer: true });
      const inp = panel.querySelector("#tu-input");
      if (inp) setTimeout(() => inp.focus(), 60);
    }
  }

  function mount() {
    if (document.getElementById("tutor-fab")) return;
    const fab = document.createElement("div");
    fab.id = "tutor-fab";
    fab.className = "tutor-fab no-print";
    fab.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="tutor-fab-btn" aria-expanded="false" style="box-shadow:var(--shadow-cta)">💬 Hỏi bot</button>`;
    document.body.appendChild(fab);

    const drawer = document.createElement("div");
    drawer.id = "tutor-drawer";
    drawer.className = "tutor-drawer no-print";
    drawer.hidden = true;
    document.body.appendChild(drawer);

    fab.querySelector("#tutor-fab-btn").addEventListener("click", () => toggleDrawer());
  }

  App.Tutor = { render, buildReply: TS.buildReply, rankDocs: TS.rankDocs, mount, toggleDrawer };
})(window.App);
