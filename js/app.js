/* app.js — App shell, Trang chủ, Chapter Capsule (7 tabs), Sổ lỗi (GĐ1), Cài đặt nhanh */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let cdTimer = null;

  function applyThemeAndPrefs() {
    const s = App.Store.get().settings;
    document.documentElement.dataset.theme = s.theme === "dark" ? "dark" : "light";
    document.documentElement.style.setProperty("--font-scale", String(s.fontScale || 1));
    document.documentElement.dataset.reducedMotion = s.reducedMotion ? "true" : "false";
    const tBtn = document.getElementById("theme-toggle");
    if (tBtn) {
      tBtn.innerHTML = UI.icon(s.theme === "dark" ? "sun" : "moon");
      tBtn.setAttribute("aria-label", s.theme === "dark" ? "Chuyển sang chế độ sáng (giấy)" : "Chuyển sang chế độ tối (midnight)");
    }
  }

  function updateNav(routeName) {
    const map = { home: "#/", ch: "#/ch/4", cards: "#/cards/due", quiz: "#/quiz/mix", errors: "#/errors", essay: "#/essay", calc: "#/essay", mock: "#/quiz/mix" };
    const active = map[routeName] || null;
    document.querySelectorAll("[data-nav]").forEach(a => {
      const isCur = !!active && (a.getAttribute("href") === active || (routeName === "ch" && a.dataset.nav === "learn"));
      if (isCur) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const setBtn = document.getElementById("nav-settings");
    if (setBtn) {
      if (routeName === "settings") { setBtn.setAttribute("aria-current", "page"); setBtn.style.background = "var(--primary-soft)"; setBtn.style.color = "var(--primary)"; }
      else { setBtn.removeAttribute("aria-current"); setBtn.style.background = ""; setBtn.style.color = ""; }
    }
    positionNavPill();
  }

  function positionNavPill() {
    const nav = document.getElementById("top-nav");
    const pill = document.getElementById("nav-pill");
    if (!nav || !pill) return;
    const active = nav.querySelector('a[aria-current="page"]');
    if (!active || nav.offsetParent === null) { pill.style.opacity = "0"; return; }
    pill.style.opacity = "1";
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  function startCountdown() {
    clearInterval(cdTimer);
    function tick() {
      const el = document.getElementById("cd-wrap");
      if (!el) { clearInterval(cdTimer); return; }
      const target = new Date(App.Store.get().settings.examAt || "2026-12-24T08:00").getTime();
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      el.innerHTML = `
        <div class="cd-box"><div class="cd-num">${String(d).padStart(2, "0")}</div><div class="cd-lbl">Ngày</div></div>
        <div class="cd-box"><div class="cd-num">${String(h).padStart(2, "0")}</div><div class="cd-lbl">Giờ</div></div>
        <div class="cd-box"><div class="cd-num">${String(m).padStart(2, "0")}</div><div class="cd-lbl">Phút</div></div>`;
    }
    tick();
    cdTimer = setInterval(tick, 30000);
  }

  function renderHome(main) {
    const st = App.Store.get();
    const dueCount = App.SRS.getDueCount();
    const errCount = App.Store.getWrongIds().length;
    const readiness = App.Store.getReadiness();
    const dayKey = App.Schedule.getActiveDayKey();
    const dayData = App.Schedule.DAYS[dayKey];
    const ticks = st.scheduleTicks[dayKey] || {};

    main.innerHTML = `
      <div class="stack-lg view-enter">
        <section class="hero reveal">
          <div>
            <span class="chip chip-lime">🎯 Mục tiêu ≥ 9/10 · Thi 60' (4 + 6đ)</span>
            <h1 class="hero-title">MKT Sprint 48h</h1>
            <p class="hero-sub">Học ít nhưng nhớ sâu bằng <strong>nhớ lại chủ động</strong>, thẻ Leitner nén và Thành phố Marketing 10 quận. Một nút duy nhất để bắt đầu ngay:</p>
            <div class="row" style="margin-top:16px">
              <a class="btn btn-cta" href="#/session" data-magnetic>${UI.icon("play")} Học tiếp</a>
              <a class="btn" href="#/essay">Tự luận (6đ)</a>
              <a class="btn" href="#/cases">4 Case cô cho</a>
              <a class="btn" href="#/tutor">💬 Hỏi đáp bot</a>
              <a class="btn" href="#/calc">Tính toán</a>
              <a class="btn" href="#/mock">Thi thử 60'</a>
              <a class="btn" href="#/sheet">In A4</a>
            </div>
          </div>
          <div class="stack" style="gap:10px">
            <div class="soft" style="font-size:0.8rem;font-weight:700;text-align:center;text-transform:uppercase;letter-spacing:0.05em">Đếm ngược tới giờ thi (24/12)</div>
            <div class="hero-countdown" id="cd-wrap"></div>
            <div class="soft" style="font-size:0.78rem;text-align:center">Ngành hàng câu 1: <strong>Chao Xian</strong> (lẩu bò tươi Triều Châu)</div>
          </div>
        </section>

        <section class="stats-grid reveal">
          <div class="stat-card card-interactive"><span class="stat-val" style="color:var(--primary)">${st.stats.streak || 0} 🔥</span><span class="stat-lbl">Chuỗi ngày học</span></div>
          <div class="stat-card card-interactive"><span class="stat-val">${st.stats.xp || 0}</span><span class="stat-lbl">Điểm XP</span></div>
          <div class="stat-card card-interactive"><span class="stat-val" style="color:var(--warn-text)">${dueCount}</span><span class="stat-lbl">Thẻ đến hạn</span></div>
          <div class="stat-card card-interactive"><span class="stat-val" style="color:var(--danger-text)">${errCount}</span><span class="stat-lbl">Câu sai cần ôn</span></div>
          <div class="stat-card card-interactive"><span class="stat-val" style="color:var(--success-text)">${readiness}%</span><span class="stat-lbl">Sẵn sàng thi</span></div>
        </section>

        <section class="stack reveal">
          <div class="row-between">
            <div>
              <h2>Thành phố Marketing · 10 quận</h2>
              <p class="soft" style="font-size:0.86rem;margin:2px 0 0">Rê chuột hoặc chạm vào quận để xem % vững và vào học chương đó.</p>
            </div>
            <button class="btn btn-sm" id="city-theme-btn">${UI.icon(st.settings.theme === "dark" ? "sun" : "moon")} ${st.settings.theme === "dark" ? "Ban ngày" : "Ban đêm"}</button>
          </div>
          <div id="city-mount"></div>
        </section>

        <section class="card reveal">
          <div class="row-between" style="margin-bottom:12px">
            <div>
              <h2>Hôm nay · ${UI.esc(dayData.label)}</h2>
              <p class="soft" style="font-size:0.84rem;margin:2px 0 0">Quỹ giờ: <strong>${UI.esc(dayData.budget)}</strong> — xong khối nào tick khối đó.</p>
            </div>
            <div class="row">
              ${["2026-12-22", "2026-12-23"].map(dk => `<button class="btn btn-sm ${dk === dayKey ? "btn-primary" : ""}" data-day="${dk}">${dk.slice(8)}/12</button>`).join("")}
            </div>
          </div>
          <div class="stack" id="sched-list" style="gap:8px"></div>
        </section>
      </div>`;

    App.City.render(main.querySelector("#city-mount"));
    startCountdown();

    main.querySelector("#city-theme-btn").addEventListener("click", () => {
      toggleTheme();
      renderHome(main);
    });

    function drawSched(dk) {
      const data = App.Schedule.DAYS[dk];
      const tks = App.Store.get().scheduleTicks[dk] || {};
      const list = main.querySelector("#sched-list");
      list.innerHTML = data.items.map(it => {
        const done = !!tks[it.id];
        return `<label class="sched-item ${done ? "is-done" : ""}">
          <input type="checkbox" class="sched-check" data-sid="${it.id}" data-dk="${dk}" ${done ? "checked" : ""}/>
          <span class="sched-time">${UI.esc(it.time)}</span>
          <span class="sched-txt">${UI.esc(it.text)} <span class="chip" style="margin-left:4px">${UI.esc(it.tag)}</span></span>
          ${it.route ? `<a class="btn btn-sm sched-go" href="${it.route}">Mở →</a>` : `<span></span>`}
        </label>`;
      }).join("");
      list.querySelectorAll(".sched-check").forEach(cb => {
        cb.addEventListener("change", () => {
          App.Schedule.toggle(cb.dataset.dk, cb.dataset.sid, cb.checked);
          cb.closest(".sched-item").classList.toggle("is-done", cb.checked);
        });
      });
    }

    drawSched(dayKey);
    main.querySelectorAll("[data-day]").forEach(btn => {
      btn.addEventListener("click", () => {
        main.querySelectorAll("[data-day]").forEach(x => x.classList.remove("btn-primary"));
        btn.classList.add("btn-primary");
        drawSched(btn.dataset.day);
      });
    });

    UI.observeReveals(main);
  }

  function renderChapter(main, no, initialTab) {
    App.Flashcards.clearKeys();
    App.Quiz.clearKeys();
    const ch = MKT.chapters.find(c => c.no === Number(no)) || MKT.chapters[0];
    const cs = App.Store.getChapterState(ch.no);
    const m = App.Store.getChapterMastery(ch.no);
    let tab = initialTab || (cs.pretestDone ? "hook" : "pretest");
    const gvState = {
      openKeyIdx: 0,
      openExIdx: 0,
      goMap: () => { tab = "map"; draw(); },
      goCards: () => { tab = "cards"; draw(); }
    };

    function draw() {
      main.style.setProperty("--ch", ch.color);
      const chStrip = MKT.chapters.map(c =>
        `<a class="chip ${c.no === ch.no ? "chip-ch" : ""}" style="--ch:${c.color}" href="#/ch/${c.no}">${c.no}</a>`
      ).join("");

      const tabs = [
        { id: "hook", lbl: "Hook" },
        { id: "explain", lbl: "Giải thích dễ hiểu" },
        { id: "map", lbl: "Bản đồ" },
        { id: "key", lbl: `Ý chính (${ch.key.length})` },
        { id: "mnemonic", lbl: "Thần chú" },
        { id: "traps", lbl: `Bẫy (${ch.traps.length})` },
        { id: "cards", lbl: `Thẻ (${ch.cards.length})` },
        { id: "quiz", lbl: `Quiz (${MKT.questions.filter(q => q.ch === ch.no).length})` }
      ];

      main.innerHTML = `
        <div class="stack view-enter" style="--ch:${ch.color}">
          <div class="row-between">
            <a class="btn btn-ghost btn-sm" href="#/">← Thành phố</a>
            <div class="row" style="gap:4px">${chStrip}</div>
          </div>

          <div class="card" style="background:linear-gradient(135deg, var(--surface) 0%, var(--ch-soft) 100%)">
            <div class="row-between" style="align-items:flex-start">
              <div class="stack" style="gap:6px;flex:1">
                <div class="row">
                  <span class="chip chip-ch"><span class="dot"></span>Chương ${ch.no} · ${UI.esc(ch.district)}</span>
                  ${m.isMastered ? `<span class="chip chip-success">✔ Vững</span>` : ""}
                  ${ch.essayLinks && ch.essayLinks.length ? `<span class="chip chip-primary">Liên quan: ${ch.essayLinks.join(", ")}</span>` : ""}
                </div>
                <h1>${ch.icon} ${UI.esc(ch.title)}</h1>
              </div>
              <div style="position:relative;display:grid;place-items:center;flex:0 0 auto" title="Thẻ vững: ${m.cardsStrong}/${m.cardsTotal} · Quiz: ${m.quizAcc}%">
                ${UI.progressRingSVG(m.pct, ch.color, 64, 6)}
                <span style="position:absolute;font-weight:800;font-size:0.88rem">${m.pct}%</span>
              </div>
            </div>
          </div>

          <div class="tabs" role="tablist" aria-label="Các mục bài học">
            ${tabs.map(t => `<button class="tab-btn" role="tab" data-tab="${t.id}" aria-selected="${tab === t.id}">${t.lbl}</button>`).join("")}
          </div>

          <div id="cap-body"></div>
        </div>`;

      main.querySelectorAll("[data-tab]").forEach(btn => {
        btn.addEventListener("click", () => {
          tab = btn.dataset.tab;
          App.Flashcards.clearKeys();
          App.Quiz.clearKeys();
          if (App.GiangVien && App.GiangVien.stopSpeak) App.GiangVien.stopSpeak();
          draw();
        });
      });

      const body = main.querySelector("#cap-body");

      if (tab === "pretest") {
        const preQs = UI.shuffle(MKT.questions.filter(q => q.ch === ch.no)).slice(0, 5);
        let pIdx = 0, pOk = 0;
        function drawPre() {
          if (pIdx >= preQs.length) {
            cs.pretestDone = true;
            App.Store.saveNow();
            body.innerHTML = `<div class="card empty-state anim-pop">
              <h2>Xong thử sức: ${pOk}/${preQs.length} câu đúng!</h2>
              <p class="muted">Não đã mở sẵn "ngăn kéo" cho Chương ${ch.no}. Giờ đọc nhanh Hook và Ý chính sẽ nhớ lâu hơn gấp đôi!</p>
              <button class="btn btn-ch" id="pre-go">Xem Hook &amp; Bản đồ →</button>
            </div>`;
            body.querySelector("#pre-go").addEventListener("click", () => { tab = "hook"; draw(); });
            return;
          }
          body.innerHTML = `<div class="card stack" style="margin-bottom:10px;padding:12px 16px">
            <div class="row-between">
              <span class="chip chip-ch">Quiz-first · Thử sức trước khi học (${pIdx + 1}/${preQs.length})</span>
              <button class="btn btn-ghost btn-sm" id="pre-skip">Bỏ qua pretest →</button>
            </div>
          </div><div id="pre-q"></div>`;
          body.querySelector("#pre-skip").addEventListener("click", () => {
            cs.pretestDone = true; App.Store.saveNow(); tab = "hook"; draw();
          });
          App.Quiz.renderQuestion(body.querySelector("#pre-q"), preQs[pIdx], {
            meta: `<span class="chip">Pretest ${pIdx + 1}/${preQs.length}</span>`,
            onDone: ok => { if (ok) pOk++; pIdx++; drawPre(); }
          });
        }
        drawPre();
      } else if (tab === "hook") {
        body.innerHTML = `<div class="card stack prose">
          <div class="soft" style="font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em">Góc nhìn nhanh để nhớ bản chất</div>
          <div style="font-size:1.18rem;line-height:1.65">${UI.inline(ch.hook)}</div>
          <div class="row" style="margin-top:8px">
            <button class="btn btn-ch" id="hk-explain">📖 Đọc bản giải thích đầy đủ</button>
            <button class="btn" id="hk-next">Xem Bản đồ →</button>
            <button class="btn" id="hk-cards">Làm ${ch.cards.length} thẻ</button>
            <a class="btn btn-ghost" href="#/tutor?q=${encodeURIComponent("Giải thích Chương " + ch.no + " " + ch.short)}">💬 Chưa hiểu? Hỏi bot</a>
          </div>
        </div>`;
        body.querySelector("#hk-explain").addEventListener("click", () => { tab = "explain"; draw(); });
        body.querySelector("#hk-next").addEventListener("click", () => { tab = "map"; draw(); });
        body.querySelector("#hk-cards").addEventListener("click", () => { tab = "cards"; draw(); });
      } else if (tab === "explain") {
        App.GiangVien.renderExplainTab(body, ch, gvState);
      } else if (tab === "map") {
        body.innerHTML = `<div class="card stack">
          <h3>Sơ đồ dòng chảy Chương ${ch.no}</h3>
          <div class="cmap">${ch.map.map((node, i) => `
            <div class="cmap-node"><span class="cmap-idx">${i + 1}</span><span>${UI.inline(node)}</span></div>
            ${i < ch.map.length - 1 ? `<span class="cmap-arrow" aria-hidden="true">→</span>` : ""}`).join("")}
          </div>
          <div class="row"><button class="btn btn-ch" id="mp-next">Học Ý chính →</button></div>
        </div>`;
        body.querySelector("#mp-next").addEventListener("click", () => { tab = "key"; draw(); });
      } else if (tab === "key") {
        App.GiangVien.renderKeyTab(body, ch, cs, gvState);
      } else if (tab === "mnemonic") {
        body.innerHTML = `<div class="card stack prose" style="border-color:var(--ch)">
          <span class="chip chip-lime">✨ Câu thần chú ghi nhớ</span>
          <h2>${UI.inline(ch.mnemonic.title)}</h2>
          <p style="font-size:1.08rem">${UI.inline(ch.mnemonic.text)}</p>
          <div class="row"><button class="btn btn-ch" id="mn-next">Xem các Bẫy đề thi →</button></div>
        </div>`;
        body.querySelector("#mn-next").addEventListener("click", () => { tab = "traps"; draw(); });
      } else if (tab === "traps") {
        body.innerHTML = `<div class="card stack">
          <h3>⚠ Những cái bẫy hay gặp ở Chương ${ch.no}</h3>
          <ul class="key-list">${ch.traps.map(t => `<li>${UI.inline(t)}</li>`).join("")}</ul>
          <div class="row"><button class="btn btn-ch" id="tr-next">Làm Quiz kiểm tra →</button></div>
        </div>`;
        body.querySelector("#tr-next").addEventListener("click", () => { tab = "quiz"; draw(); });
      } else if (tab === "cards") {
        App.Flashcards.renderDeck(body, "ch:" + ch.no);
      } else if (tab === "quiz") {
        App.Quiz.renderView(body, "ch:" + ch.no);
      }
    }

    draw();
  }

  function renderErrors(main) {
    const wrongIds = App.Store.getWrongIds();
    const wb = App.Store.get().quiz.wrongBook;
    const redCards = App.SRS.getRedCards();
    const qs = MKT.questions
      .filter(q => wrongIds.includes(q.id))
      .sort((a, b) => ((wb[b.id] && wb[b.id].confWrongCount) || 0) - ((wb[a.id] && wb[a.id].confWrongCount) || 0));

    main.innerHTML = `
      <div class="stack view-enter">
        <div class="row-between">
          <div>
            <h1>Sổ lỗi &amp; Thẻ đỏ</h1>
            <p class="muted">Câu bạn <strong>tự tin mà sai</strong> luôn được đẩy lên đầu.</p>
          </div>
          <div class="row">
            ${qs.length ? `<a class="btn btn-primary" href="#/quiz/errors">Sửa hết ${qs.length} câu sai</a>` : ""}
            ${redCards.length ? `<a class="btn" href="#/cards/red">Ôn ${redCards.length} thẻ đỏ</a>` : ""}
          </div>
        </div>

        <div class="card stack">
          <h3>Câu trắc nghiệm cần ôn lại (${qs.length})</h3>
          ${!qs.length ? `<p class="muted">Chưa có câu sai nào — quá đỉnh! 🎉</p>` :
            qs.map(q => {
              const info = wb[q.id] || {};
              return `<div style="padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--bg)">
                <div class="row" style="margin-bottom:6px">
                  <span class="chip">C${q.ch}</span>
                  ${info.confWrongCount ? `<span class="chip chip-danger">Tự tin mà sai ×${info.confWrongCount}</span>` : `<span class="chip chip-warn">Sai ×${info.count || 1}</span>`}
                  ${UI.srcBadge(q.src)}
                </div>
                <div style="font-weight:700;margin-bottom:4px">${UI.inline(q.q)}</div>
                <div class="soft" style="font-size:0.9rem"><strong>Đáp án đúng:</strong> ${UI.inline(q.options[q.answer])}</div>
              </div>`;
            }).join("")}
        </div>
      </div>`;
  }

  function renderComingSoon(main, title, desc, badge) {
    main.innerHTML = `
      <div class="card empty-state view-enter" style="max-width:680px;margin:0 auto">
        <span class="chip chip-primary">${UI.esc(badge)}</span>
        <h1>${UI.esc(title)}</h1>
        <p class="muted">${UI.esc(desc)}</p>
        <div class="row">
          <a class="btn btn-primary" href="#/session">▶ Học tiếp</a>
          <a class="btn" href="#/quiz/mock20">⏱ Đề giả lập 20 câu</a>
          <a class="btn" href="#/">← Trang chủ</a>
        </div>
      </div>`;
  }

  function renderNotFound(main, rawHash) {
    main.innerHTML = `
      <div class="card empty-state view-enter" style="max-width:620px;margin:0 auto">
        <span class="chip chip-danger">404</span>
        <h1>Không tìm thấy trang</h1>
        <p class="muted">Đường dẫn <code class="mk-code">${UI.esc(rawHash)}</code> không tồn tại trong MKT Sprint 48h.</p>
        <a class="btn btn-primary" href="#/">← Về Trang chủ</a>
      </div>`;
  }

  function renderSettings(main) {
    const s = App.Store.get().settings;
    main.innerHTML = `
      <div class="stack view-enter" style="max-width:680px;margin:0 auto">
        <h1>Cài đặt</h1>
        <div class="card stack">
          <label class="row-between">
            <span><strong>Giờ thi</strong> (dùng tính đếm ngược &amp; trần SRS)</span>
            <input type="datetime-local" id="set-exam" class="btn btn-sm" value="${UI.esc(s.examAt)}"/>
          </label>
          <label class="row-between">
            <span><strong>Giao diện</strong></span>
            <button type="button" class="btn btn-sm" id="set-theme">${s.theme === "dark" ? "🌙 Tối (midnight)" : "☀ Sáng (giấy)"}</button>
          </label>
          <label class="row-between">
            <span><strong>Hỏi mức tự tin trước khi chọn đáp án</strong></span>
            <input type="checkbox" id="set-conf" class="sched-check" ${s.showConfidence ? "checked" : ""}/>
          </label>
          <label class="row-between">
            <span><strong>Giảm chuyển động</strong></span>
            <input type="checkbox" id="set-rm" class="sched-check" ${s.reducedMotion ? "checked" : ""}/>
          </label>
          <label class="row-between">
            <span><strong>Cỡ chữ</strong></span>
            <select id="set-fs" class="btn btn-sm">
              <option value="0.92" ${s.fontScale == 0.92 ? "selected" : ""}>Nhỏ</option>
              <option value="1" ${!s.fontScale || s.fontScale == 1 ? "selected" : ""}>Chuẩn</option>
              <option value="1.12" ${s.fontScale == 1.12 ? "selected" : ""}>Lớn</option>
            </select>
          </label>
          <label class="row-between">
            <span><strong>Âm thanh hiệu ứng</strong> (đúng, sai, bấm nút)</span>
            <input type="checkbox" id="set-sfx" class="sched-check" ${s.sfxOn !== false ? "checked" : ""}/>
          </label>
          <label class="row-between">
            <span><strong>Âm thanh Pomodoro</strong> (tắt mặc định)</span>
            <input type="checkbox" id="set-snd" class="sched-check" ${s.soundOn ? "checked" : ""}/>
          </label>
          <label class="row-between">
            <span><strong>Hiệu ứng ăn mừng (confetti)</strong></span>
            <input type="checkbox" id="set-cf" class="sched-check" ${s.confettiOn ? "checked" : ""}/>
          </label>
          <hr style="border:0;border-top:1px solid var(--border);margin:4px 0"/>
          <div class="row">
            <button type="button" class="btn" id="set-export">Xuất JSON sao lưu</button>
            <label class="btn" style="cursor:pointer">Nhập JSON<input type="file" id="set-import" accept=".json,application/json" hidden/></label>
            <button type="button" class="btn" style="color:var(--danger-text)" id="set-reset">Xoá tiến độ</button>
          </div>
        </div>
      </div>`;

    main.querySelector("#set-exam").addEventListener("change", e => {
      s.examAt = e.target.value; App.Store.saveNow(); UI.toast("Đã cập nhật giờ thi");
    });
    main.querySelector("#set-theme").addEventListener("click", () => { toggleTheme(); renderSettings(main); });
    main.querySelector("#set-conf").addEventListener("change", e => { s.showConfidence = e.target.checked; App.Store.saveNow(); });
    main.querySelector("#set-rm").addEventListener("change", e => { s.reducedMotion = e.target.checked; App.Store.saveNow(); applyThemeAndPrefs(); });
    main.querySelector("#set-fs").addEventListener("change", e => { s.fontScale = Number(e.target.value) || 1; App.Store.saveNow(); applyThemeAndPrefs(); });
    main.querySelector("#set-sfx").addEventListener("change", e => { s.sfxOn = e.target.checked; App.Store.saveNow(); });
    main.querySelector("#set-snd").addEventListener("change", e => { s.soundOn = e.target.checked; App.Store.saveNow(); });
    main.querySelector("#set-cf").addEventListener("change", e => { s.confettiOn = e.target.checked; App.Store.saveNow(); });
    main.querySelector("#set-export").addEventListener("click", () => {
      const blob = new Blob([App.Store.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mkt-sprint-backup-" + App.Store.todayStr() + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    main.querySelector("#set-import").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const fr = new FileReader();
      fr.onload = () => {
        try { App.Store.importJSON(fr.result); applyThemeAndPrefs(); UI.toast("Đã nhập dữ liệu thành công!"); renderSettings(main); }
        catch (err) { UI.toast("Lỗi nhập JSON: " + err.message); }
      };
      fr.readAsText(file);
    });
    main.querySelector("#set-reset").addEventListener("click", () => {
      if (confirm("Bạn chắc chắn muốn xoá toàn bộ tiến độ học tập? Hãy Xuất JSON trước nếu cần giữ.")) {
        App.Store.resetAll(); applyThemeAndPrefs(); UI.toast("Đã xoá toàn bộ tiến độ"); App.Router.go("#/");
      }
    });
    if (App.TutorAI && App.TutorAI.renderSettingsCard) {
      App.TutorAI.renderSettingsCard(main.querySelector(".stack"));
    }
  }

  function toggleTheme() {
    const s = App.Store.get().settings;
    s.theme = s.theme === "dark" ? "light" : "dark";
    App.Store.saveNow();
    applyThemeAndPrefs();
  }

  function onRoute(route) {
    const main = document.getElementById("main");
    App.Flashcards.clearKeys();
    App.Quiz.clearKeys();
    if (App.Quiz.clearMockTimer) App.Quiz.clearMockTimer();
    if (App.Essay && App.Essay.clearTimer) App.Essay.clearTimer();
    if (App.Mock && App.Mock.clearClock) App.Mock.clearClock();
    if (App.GiangVien && App.GiangVien.stopSpeak) App.GiangVien.stopSpeak();
    main.style.removeProperty("--ch");
    updateNav(route.name);

    if (route.name === "home") renderHome(main);
    else if (route.name === "ch") renderChapter(main, route.parts[0] || 1, route.parts[1]);
    else if (route.name === "cards") App.Flashcards.renderDeck(main, route.parts[0] || "due");
    else if (route.name === "quiz") App.Quiz.renderView(main, route.parts[0] || "mix");
    else if (route.name === "session") App.Session.render(main);
    else if (route.name === "errors") renderErrors(main);
    else if (route.name === "essay") App.Essay.render(main, route.parts[0]);
    else if (route.name === "cases") App.Cases.render(main);
    else if (route.name === "tutor") App.Tutor.render(main, route.query && route.query.q);
    else if (route.name === "calc") App.Calc.render(main, route.query && route.query.s);
    else if (route.name === "mock") App.Mock.render(main);
    else if (route.name === "sheet") App.Sheet.render(main);
    else if (route.name === "settings") renderSettings(main);
    else renderNotFound(main, route.raw || window.location.hash);
  }

  function boot() {
    applyThemeAndPrefs();
    document.getElementById("theme-toggle").addEventListener("click", () => {
      toggleTheme();
      const r = App.Router.parse();
      if (r.name === "home") renderHome(document.getElementById("main"));
    });
    window.addEventListener("resize", positionNavPill);
    if (App.Audio) App.Audio.mount();
    if (App.Voice) App.Voice.mount();
    if (App.Tutor) App.Tutor.mount();
    if (App.Focus) App.Focus.mount();
    if (App.Notes) App.Notes.mount();
    App.Router.init(onRoute);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window.App);
