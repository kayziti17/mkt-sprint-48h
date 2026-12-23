/* essay.js — Phòng tự luận (E1 Chao Xian 1.1/1.2, E2, E3 S1–S3, Eold O1–O6) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let timerId = null;

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function ensureEssayStore() {
    const st = App.Store.get();
    if (!st.essays) st.essays = { drafts: {}, history: [] };
    if (!st.essays.drafts) st.essays.drafts = {};
    if (!Array.isArray(st.essays.history)) st.essays.history = [];
    return st.essays;
  }

  function getBestRubricPct(essayKey) {
    const list = ensureEssayStore().history.filter(h => h.key === essayKey);
    if (!list.length) return null;
    return Math.max(...list.map(h => h.scorePct || 0));
  }

  function getConfig(id) {
    const E = MKT.essays;
    const tb = (MKT.meta.exam && MKT.meta.exam.timeBox) || { e1: 14, e2: 14, e3: 16 };
    if (id === "e1-11") return {
      id, key: "E1-1.1", short: "E1 · 1.1", title: "Câu 1a · Bảng 4 nhóm yếu tố (1,2đ)",
      color: E.E1.color, mins: tb.e1, officialAsk: [E.E1.officialAsk[0]], approach: E.E1.approach,
      skeleton: E.E1.skeleton1, rubric: E.E1.rubric.slice(0, 6), brandProfile: E.E1.brandProfile,
      models: E.E1.models.filter(m => m.part === "1.1"), presets: ["Kem chống nắng", "Chao Xian (lẩu bò tươi Triều Châu)", "Mỹ phẩm (son môi / serum)", "Nhập tự do"]
    };
    if (id === "e1-12") return {
      id, key: "E1-1.2", short: "E1 · 1.2", title: "Câu 1b · Quy trình mua 5 bước (0,8đ)",
      color: E.E1.color, mins: tb.e1, officialAsk: [E.E1.officialAsk[1]], approach: E.E1.approach,
      skeleton: E.E1.skeleton2, rubric: E.E1.rubric.slice(6), brandProfile: E.E1.brandProfile,
      models: E.E1.models.filter(m => m.part === "1.2"), presets: ["Kem chống nắng", "Chao Xian (lẩu bò tươi Triều Châu)", "Nhập tự do"]
    };
    if (id === "e2") return {
      id, key: "E2", short: "E2 · Bể bơi", title: E.E2.title,
      color: E.E2.color, mins: tb.e2, officialAsk: E.E2.officialAsk, approach: E.E2.approach,
      skeleton: E.E2.skeleton, rubric: E.E2.rubric, models: E.E2.models, presets: [E.E2.models[0].product].concat(E.E2.practice)
    };
    if (id === "e3") return {
      id, key: "E3", short: "E3 · 4P + tính toán", title: E.E3.title,
      color: E.E3.color, mins: tb.e3, officialAsk: E.E3.officialAsk, approach: E.E3.approach,
      skeleton: E.E3.skeleton, rubric: E.E3.rubric, models: E.E3.models, scenarios: E.E3.scenarios
    };
    return null;
  }

  function convertModelToCards(cfg, model) {
    if (!model || !Array.isArray(model.md)) return 0;
    const ch = cfg.key.startsWith("E1") ? 4 : cfg.key === "E2" ? 6 : 7;
    const lines = model.md.filter(l => l.trim().length > 24 && !l.trim().startsWith("|---")).slice(0, 4);
    lines.forEach((line, i) => {
      App.Store.addCustomCard({
        ch,
        f: `[Tự luận ${cfg.short} · ${model.product}] Nhớ lại ý trọng tâm #${i + 1}?`,
        b: line
      });
    });
    return lines.length;
  }

  function renderRubricHTML(rubric, checkedArr, prefix) {
    return rubric.map((r, i) => {
      const ck = checkedArr && checkedArr.includes(i) ? "checked" : "";
      return `<label class="rubric-item">
        <input type="checkbox" data-ri="${i}" data-pref="${prefix || "rb"}" ${ck}/>
        <span>${UI.inline(r)}</span>
      </label>`;
    }).join("");
  }

  function renderList(container) {
    clearTimer();
    const E = MKT.essays;
    const tb = (MKT.meta.exam && MKT.meta.exam.timeBox) || { e1: 14, e2: 14, e3: 16 };
    const cards = [
      { id: "e1-11", color: E.E1.color, tag: "Kem chống nắng · Chao Xian", title: "Câu 1a · Bảng 4 nhóm yếu tố (1,2đ)", desc: "Mỗi nhóm: khái niệm, 1 yếu tố cụ thể, ảnh hưởng tới việc mua.", best: getBestRubricPct("E1-1.1") },
      { id: "e1-12", color: E.E1.color, tag: "Kem chống nắng · Chao Xian", title: "Câu 1b · Quy trình mua 5 bước (0,8đ)", desc: "Mỗi bước: nội dung 1 dòng và hành động của khách.", best: getBestRubricPct("E1-1.2") },
      { id: "e2", color: E.E2.color, tag: `~${tb.e2} phút · Ch6 STDP`, title: E.E2.title, desc: E.E2.officialAsk[0], best: getBestRubricPct("E2") },
      { id: "e3", color: E.E3.color, tag: `~${tb.e3} phút · 4P + Tính toán`, title: E.E3.title, desc: E.E3.officialAsk[0], best: getBestRubricPct("E3") },
      { id: "old", color: E.Eold.color, tag: "6 đề · Ngân hàng 2023", title: E.Eold.title, desc: E.Eold.note, best: null }
    ];
    const hist = ensureEssayStore().history.slice(-6).reverse();

    container.innerHTML = `
      <div class="stack-lg view-enter">
        <div class="row-between">
          <div>
            <h1>Phòng tự luận (6/10 điểm)</h1>
            <p class="muted">Luyện đúng quy trình: <strong>Đọc khung → Điền khung → Viết trắng bấm giờ → So sánh &amp; tự chấm rubric</strong>.</p>
          </div>
          <div class="row">
            <a class="btn" href="#/phan-tich">📘 Phân tích đề kỳ trước</a>
            <a class="btn" href="#/calc">Phòng tính toán →</a>
            <a class="btn btn-primary" href="#/mock">⏱ Thi thử 60'</a>
          </div>
        </div>

        <div class="essay-grid">
          ${cards.map(c => `
            <div class="card card-interactive essay-card" style="--ch:${c.color}">
              <div class="row-between">
                <span class="chip chip-ch"><span class="dot"></span>${UI.esc(c.tag)}</span>
                ${c.best !== null ? `<span class="chip ${c.best >= 85 ? "chip-success" : "chip-warn"}">Cao nhất: ${c.best}%</span>` : `<span class="chip">Chưa chấm</span>`}
              </div>
              <h3>${UI.esc(c.title)}</h3>
              <p class="soft" style="font-size:0.88rem;flex:1">${UI.inline(c.desc)}</p>
              <div class="row">
                <a class="btn btn-ch btn-sm" href="#/essay/${c.id}">Luyện ngay →</a>
                ${c.id === "e3" ? `<a class="btn btn-sm" href="#/calc?s=S1">Tính toán S1</a>` : ""}
              </div>
            </div>`).join("")}
        </div>

        ${hist.length ? `<div class="card stack">
          <h3>Lịch sử tự chấm gần đây</h3>
          <div class="mk-table-wrap"><table class="mk-table"><thead><tr><th>Bài</th><th>Chế độ</th><th>Sản phẩm / Kịch bản</th><th>Rubric</th><th>Thời gian</th></tr></thead>
          <tbody>${hist.map(h => `<tr>
            <td><strong>${UI.esc(h.key)}</strong></td>
            <td>${UI.esc(h.mode || "Viết")}</td>
            <td>${UI.esc(h.product || "")}</td>
            <td><span class="chip ${h.scorePct >= 85 ? "chip-success" : "chip-warn"}">${h.scorePct}%</span></td>
            <td class="soft" style="font-size:0.8rem">${new Date(h.at).toLocaleString("vi-VN")}</td>
          </tr>`).join("")}</tbody></table></div>
        </div>` : ""}
      </div>`;
  }

  function renderOld(container) {
    clearTimer();
    const Eold = MKT.essays.Eold;
    const drafts = ensureEssayStore().drafts;
    container.innerHTML = `
      <div class="stack view-enter" style="--ch:${Eold.color}">
        <div class="row-between">
          <a class="btn btn-ghost btn-sm" href="#/essay">← Danh sách tự luận</a>
          <span class="chip chip-ch"><span class="dot"></span>Ngân hàng đề 2023</span>
        </div>
        <div class="card">
          <h1>${UI.esc(Eold.title)}</h1>
          <p class="muted" style="margin-top:6px">${UI.inline(Eold.note)}</p>
        </div>
        ${Eold.items.map(it => {
          const dk = "Eold-" + it.id;
          return `<div class="card stack">
            <div class="row-between">
              <span class="chip chip-primary">${it.id} · Chương ${it.ch.join(", ")}</span>
            </div>
            <h3>${UI.inline(it.ask)}</h3>
            <details><summary class="btn btn-sm" style="display:inline-flex">Xem ý chính cần đạt (${it.key.length})</summary>
              <ul class="key-list" style="margin-top:10px">${it.key.map(k => `<li>${UI.inline(k)}</li>`).join("")}</ul>
            </details>
            <textarea class="essay-textarea essay-textarea-sm" data-old="${dk}" placeholder="Viết nhanh dàn ý 10 phút cho câu ${it.id}... (tự lưu)">${UI.esc(drafts[dk] || "")}</textarea>
          </div>`;
        }).join("")}
      </div>`;
    container.querySelectorAll("[data-old]").forEach(ta => {
      ta.addEventListener("input", () => { drafts[ta.dataset.old] = ta.value; App.Store.save(); });
    });
  }

  function renderDetail(container, id) {
    clearTimer();
    if (id === "old") { renderOld(container); return; }
    const cfg = getConfig(id);
    if (!cfg) { renderList(container); return; }

    const es = ensureEssayStore();
    let tab = "read";
    let preset = cfg.presets ? cfg.presets[0] : (cfg.scenarios ? cfg.scenarios[0].id : "default");
    let customProd = "";
    let handwrite = false;
    let secLeft = cfg.mins * 60;
    let running = false;
    let submittedBlank = false;
    let lastChecked = [];

    function draftPrefix() {
      return cfg.key + "::" + (preset === "Nhập tự do" ? (customProd || "tu-do") : preset);
    }

    function getSkelText() {
      const p = draftPrefix();
      return cfg.skeleton.map(s => `[${s.label}]\n${es.drafts[p + "::" + s.id] || ""}`).join("\n\n");
    }

    function getActiveModel() {
      if (cfg.key === "E3") return cfg.models.find(m => m.sid === preset) || cfg.models[0];
      if (!cfg.models.length) return null;
      const lower = String(preset).toLowerCase();
      const found = cfg.models.find(m => m.product.toLowerCase().includes(lower.split(" ")[0]));
      return found || cfg.models[0];
    }

    function fmt(s) {
      const neg = s < 0;
      const a = Math.abs(s);
      return (neg ? "−" : "") + String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0");
    }

    function startStopTimer(btn) {
      if (running) { running = false; clearTimer(); btn.textContent = "Tiếp tục"; return; }
      running = true;
      btn.textContent = "Tạm dừng";
      timerId = setInterval(() => {
        secLeft--;
        const pill = container.querySelector("#es-clock");
        if (pill) {
          pill.textContent = (secLeft < 0 ? "⚠ Quá giờ " : "⏱ ") + fmt(secLeft);
          pill.classList.toggle("is-over", secLeft < 0);
        }
      }, 1000);
    }

    function draw() {
      clearTimer(); running = false;
      container.style.setProperty("--ch", cfg.color);
      const best = getBestRubricPct(cfg.key);

      const selectorBar = cfg.scenarios
        ? `<div class="row" style="margin-bottom:8px">
            <span class="soft" style="font-size:0.84rem;font-weight:700">Kịch bản:</span>
            ${cfg.scenarios.map(s => `<button type="button" class="btn btn-sm ${preset === s.id ? "btn-ch" : ""}" data-pre="${s.id}">${s.id} · ${UI.esc(s.name.split(" (")[0])}</button>`).join("")}
            <a class="btn btn-sm" href="#/calc?s=${encodeURIComponent(preset)}">Sang Phòng tính toán (${preset}) →</a>
          </div>
          <div class="brand-profile" style="border-color:var(--ch);background:var(--ch-soft)">
            <strong>Đề ${preset}:</strong> ${UI.esc(cfg.scenarios.find(s => s.id === preset).brief)}<br/>
            <strong>Tính toán:</strong> ${UI.esc(cfg.scenarios.find(s => s.id === preset).calc)}
          </div>`
        : cfg.presets
          ? `<div class="row" style="margin-bottom:8px">
              <span class="soft" style="font-size:0.84rem;font-weight:700">Sản phẩm:</span>
              ${cfg.presets.map(p => `<button type="button" class="btn btn-sm ${preset === p ? "btn-ch" : ""}" data-pre="${UI.esc(p)}">${UI.esc(p.split(" (")[0])}</button>`).join("")}
            </div>
            ${preset === "Nhập tự do" ? `<input class="btn btn-sm" id="es-custom-prod" style="text-align:left;width:min(100%,340px);margin-bottom:8px" placeholder="Nhập tên sản phẩm / dịch vụ của bạn..." value="${UI.esc(customProd)}"/>` : ""}`
          : "";

      const tabs = [
        { id: "read", lbl: "1 · Đọc khung" },
        { id: "fill", lbl: "2 · Điền khung" },
        { id: "blank", lbl: `3 · Viết trắng (${cfg.mins}')` },
        { id: "compare", lbl: "4 · So sánh & Rubric" }
      ];

      container.innerHTML = `
        <div class="stack view-enter" style="--ch:${cfg.color}">
          <div class="row-between">
            <a class="btn btn-ghost btn-sm" href="#/essay">← Danh sách tự luận</a>
            <div class="row">
              <span class="chip chip-ch"><span class="dot"></span>${cfg.short}</span>
              ${best !== null ? `<span class="chip chip-success">Cao nhất: ${best}%</span>` : ""}
            </div>
          </div>

          <div class="card stack" style="gap:10px">
            <h1>${UI.esc(cfg.title)}</h1>
            ${selectorBar}
          </div>

          <div class="tabs" role="tablist">
            ${tabs.map(t => `<button class="tab-btn" role="tab" data-etab="${t.id}" aria-selected="${tab === t.id}">${t.lbl}</button>`).join("")}
          </div>

          <div id="es-body"></div>
        </div>`;

      container.querySelectorAll("[data-pre]").forEach(b => b.addEventListener("click", () => { preset = b.dataset.pre; draw(); }));
      const cp = container.querySelector("#es-custom-prod");
      if (cp) cp.addEventListener("input", () => { customProd = cp.value; });
      container.querySelectorAll("[data-etab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.etab; draw(); }));

      const body = container.querySelector("#es-body");
      const activeModel = getActiveModel();

      if (tab === "read") {
        body.innerHTML = `<div class="stack">
          <div class="card stack"><h3>Đề yêu cầu</h3>${cfg.officialAsk.map(a => `<p>${UI.inline(a)}</p>`).join("")}</div>
          ${cfg.brandProfile && String(preset).includes("Chao Xian") ? `<div class="brand-profile stack" style="gap:4px">
            <strong>✔ Hồ sơ ${UI.esc(cfg.brandProfile.name)}</strong>
            ${cfg.brandProfile.facts.map(f => `<div>• ${UI.inline(f)}</div>`).join("")}
            <div class="soft" style="margin-top:4px">${cfg.brandProfile.assumptions.map(a => `<em>${UI.inline(a)}</em>`).join(" ")}</div>
          </div>` : ""}
          <div class="card stack"><h3>Cách làm trong 30 giây</h3>${cfg.approach.map(a => `<p>${UI.inline(a)}</p>`).join("")}</div>
          <div class="card stack"><h3>Khung bài (skeleton)</h3>
            ${cfg.skeleton.map((s, i) => `<div class="skel-step"><strong>${i + 1}. ${UI.esc(s.label)}</strong><div class="soft" style="font-size:0.88rem">${UI.inline(s.hint)}</div></div>`).join("")}
          </div>
          <div class="card stack"><h3>Rubric tự chấm (${cfg.rubric.length} tiêu chí)</h3>
            <ul class="key-list">${cfg.rubric.map(r => `<li>${UI.inline(r)}</li>`).join("")}</ul>
            <div class="row">
              <button class="btn btn-ch" id="es-go-fill">Bắt đầu điền khung →</button>
              ${activeModel ? `<button class="btn" id="es-to-cards">+ Chuyển mẫu sang thẻ nhớ</button>` : ""}
            </div>
          </div>
        </div>`;
        body.querySelector("#es-go-fill").addEventListener("click", () => { tab = "fill"; draw(); });
        const tc = body.querySelector("#es-to-cards");
        if (tc) tc.addEventListener("click", () => {
          const n = convertModelToCards(cfg, activeModel);
          UI.toast(`Đã thêm ${n} thẻ nhớ từ bài mẫu vào SRS!`);
        });
      } else if (tab === "fill") {
        const pfx = draftPrefix();
        body.innerHTML = `<div class="stack">
          ${cfg.skeleton.map((s, i) => {
            const k = pfx + "::" + s.id;
            return `<div class="skel-step">
              <div class="row-between"><strong>${i + 1}. ${UI.esc(s.label)}</strong><span class="soft" style="font-size:0.75rem">Tự lưu</span></div>
              <details><summary class="soft" style="cursor:pointer;font-size:0.84rem">Xem gợi ý bước này</summary>
                <div class="skel-hint" style="margin-top:6px">${UI.inline(s.hint)}</div></details>
              <textarea class="essay-textarea essay-textarea-sm" data-dk="${UI.esc(k)}" placeholder="Viết ý của bạn cho mục này...">${UI.esc(es.drafts[k] || "")}</textarea>
            </div>`;
          }).join("")}
          <div class="row">
            <button class="btn btn-ch" id="es-fill-compare">So sánh với bài mẫu →</button>
            <button class="btn" id="es-fill-blank">Thử viết trắng bấm giờ (${cfg.mins}')</button>
          </div>
        </div>`;
        body.querySelectorAll("[data-dk]").forEach(ta => {
          ta.addEventListener("input", () => { es.drafts[ta.dataset.dk] = ta.value; App.Store.save(); });
        });
        body.querySelector("#es-fill-compare").addEventListener("click", () => { tab = "compare"; draw(); });
        body.querySelector("#es-fill-blank").addEventListener("click", () => { tab = "blank"; draw(); });
      } else if (tab === "blank") {
        const blankKey = draftPrefix() + "::BLANK";
        body.innerHTML = `<div class="stack">
          <div class="sticky-timer-bar">
            <div class="row">
              <span class="timer-pill ${secLeft < 0 ? "is-over" : ""}" id="es-clock">⏱ ${fmt(secLeft)}</span>
              <button type="button" class="btn btn-primary btn-sm" id="es-tbtn">Bắt đầu</button>
              <button type="button" class="btn btn-sm" id="es-treset">Đặt lại</button>
            </div>
            <div class="row">
              <button type="button" class="btn btn-sm ${handwrite ? "btn-ch" : ""}" id="es-hw">${handwrite ? "Đang: Viết tay" : "Chế độ viết tay"}</button>
              <button type="button" class="btn btn-ch btn-sm" id="es-submit">Nộp &amp; mở rubric</button>
            </div>
          </div>
          ${handwrite
            ? `<div class="handwrite-box stack"><h3>✍ Chế độ viết tay trên giấy A4</h3><p class="muted">Đã ẩn gợi ý và ô nhập. Bấm <strong>Bắt đầu</strong>, viết ra giấy đúng ${cfg.mins} phút, xong bấm <strong>Nộp &amp; mở rubric</strong> để tự chấm.</p></div>`
            : `<textarea class="essay-textarea" id="es-blank-ta" placeholder="Viết toàn bộ bài trả lời từ trí nhớ (không có gợi ý)...">${UI.esc(es.drafts[blankKey] || "")}</textarea>`}
          ${submittedBlank ? `<div class="card stack"><h3>Đã nộp! Chuyển sang tự chấm rubric</h3>
            <button class="btn btn-ch" id="es-open-cmp">Mở So sánh &amp; Rubric →</button></div>` : ""}
        </div>`;
        const ta = body.querySelector("#es-blank-ta");
        if (ta) ta.addEventListener("input", () => { es.drafts[blankKey] = ta.value; App.Store.save(); });
        body.querySelector("#es-tbtn").addEventListener("click", e => startStopTimer(e.currentTarget));
        body.querySelector("#es-treset").addEventListener("click", () => { clearTimer(); running = false; secLeft = cfg.mins * 60; draw(); });
        body.querySelector("#es-hw").addEventListener("click", () => { handwrite = !handwrite; draw(); });
        body.querySelector("#es-submit").addEventListener("click", () => {
          clearTimer(); running = false; submittedBlank = true; tab = "compare"; draw();
        });
      } else if (tab === "compare") {
        const blankTxt = es.drafts[draftPrefix() + "::BLANK"] || "";
        const mine = blankTxt.trim() ? blankTxt : getSkelText();
        const mineHtml = mine.trim() ? UI.md(mine) : `<p class="soft">Bạn chưa nhập bài viết — có thể viết tay trên giấy rồi tự chấm checklist bên dưới.</p>`;
        const modelHtml = activeModel ? `<div class="chip chip-primary" style="margin-bottom:8px">${UI.esc(activeModel.product)}</div>${UI.md(activeModel.md)}` : `<p class="soft">Chưa có bài mẫu cho mục này.</p>`;
        const pct = cfg.rubric.length ? Math.round((lastChecked.length / cfg.rubric.length) * 100) : 0;

        body.innerHTML = `<div class="stack">
          <div class="compare-grid">
            <div class="compare-pane stack" style="gap:8px"><h3 style="color:var(--primary)">Bài của tôi</h3>${mineHtml}</div>
            <div class="compare-pane stack" style="gap:8px"><h3 style="color:var(--ch)">Bài mẫu chuẩn</h3>${modelHtml}</div>
          </div>
          <div class="card stack">
            <div class="row-between">
              <h3>Tự chấm Rubric (${cfg.rubric.length} ý)</h3>
              <span class="chip ${pct >= 85 ? "chip-success" : "chip-warn"}" id="es-rb-pct">Đạt: ${pct}%</span>
            </div>
            <div class="stack" style="gap:6px" id="es-rb-list">${renderRubricHTML(cfg.rubric, lastChecked, "rb")}</div>
            <div class="row">
              <button class="btn btn-ch" id="es-save-rb">Lưu điểm tự chấm</button>
              ${activeModel ? `<button class="btn" id="es-to-cards2">+ Chuyển mẫu sang thẻ nhớ</button>` : ""}
            </div>
          </div>
        </div>`;

        function recalc() {
          lastChecked = Array.from(body.querySelectorAll("#es-rb-list input:checked")).map(el => Number(el.dataset.ri));
          const p = cfg.rubric.length ? Math.round((lastChecked.length / cfg.rubric.length) * 100) : 0;
          const badge = body.querySelector("#es-rb-pct");
          badge.textContent = "Đạt: " + p + "%";
          badge.className = "chip " + (p >= 85 ? "chip-success" : "chip-warn");
          return p;
        }
        body.querySelectorAll("#es-rb-list input").forEach(cb => cb.addEventListener("change", recalc));
        body.querySelector("#es-save-rb").addEventListener("click", () => {
          const scorePct = recalc();
          es.history.push({ id: cfg.id, key: cfg.key, mode: blankTxt.trim() ? "Viết trắng" : (handwrite ? "Viết tay" : "Điền khung"), product: preset, scorePct, at: Date.now() });
          App.Store.addXP(scorePct >= 85 ? 25 : 12);
          App.Store.saveNow();
          if (scorePct >= 85) UI.confetti();
          UI.toast(`Đã lưu kết quả tự chấm ${scorePct}%!`);
        });
        const tc2 = body.querySelector("#es-to-cards2");
        if (tc2) tc2.addEventListener("click", () => {
          const n = convertModelToCards(cfg, activeModel);
          UI.toast(`Đã thêm ${n} thẻ nhớ từ bài mẫu!`);
        });
      }
    }

    draw();
  }

  function render(container, subId) {
    if (subId) renderDetail(container, subId);
    else renderList(container);
  }

  App.Essay = { render, clearTimer, renderRubricHTML, getBestRubricPct };
})(window.App);
