/* tutor-ai.js — Việc 3 (Tầng AI): Google AI Studio / Gemini REST client.
   Khoá lưu localStorage RIÊNG (mkt9plus.aiKey), KHÔNG đưa vào Store/exportJSON/code/log. */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const KEY_STORE = "mkt9plus.aiKey";
  const MODEL_STORE = "mkt9plus.aiModel";
  const MODELS_CACHE = "mkt9plus.aiModels";
  const BASE = "https://generativelanguage.googleapis.com/v1beta";

  const SYSTEM_INSTRUCTION =
    "Bạn là giảng viên Marketing căn bản, trả lời tiếng Việt. Dựa trên TÀI LIỆU được cung cấp; kiến thức ngoài tài liệu ghi rõ (ngoài slide); không chắc thì nói không chắc. Cấu trúc: 1) trả lời thẳng một câu; 2) giảng từng ý bằng lời đời thường; 3) một ví dụ Việt Nam; 4) mẹo nhớ; 5) bẫy đề thi. Dưới 250 từ trừ khi được bảo giảng kỹ.";

  function getKey() {
    try { return (localStorage.getItem(KEY_STORE) || "").trim(); } catch (_) { return ""; }
  }
  function setKey(k) {
    try {
      const clean = String(k || "").trim();
      if (clean) localStorage.setItem(KEY_STORE, clean);
      else localStorage.removeItem(KEY_STORE);
    } catch (_) {}
  }
  function getModel() {
    try { return (localStorage.getItem(MODEL_STORE) || "").trim(); } catch (_) { return ""; }
  }
  function setModel(m) {
    try {
      const clean = String(m || "").trim();
      if (clean) localStorage.setItem(MODEL_STORE, clean);
      else localStorage.removeItem(MODEL_STORE);
    } catch (_) {}
  }
  function getCachedModels() {
    try {
      const arr = JSON.parse(localStorage.getItem(MODELS_CACHE) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function setCachedModels(arr) {
    try { localStorage.setItem(MODELS_CACHE, JSON.stringify(arr || [])); } catch (_) {}
  }

  /* Sort models so newest standard "flash" generateContent model is chosen automatically (never hardcoded!) */
  function scoreModel(name) {
    const id = String(name || "").toLowerCase();
    let s = 0;
    if (id.includes("flash")) s += 1000;
    if (id.includes("image") || id.includes("tts") || id.includes("audio") || id.includes("live") || id.includes("embed")) s -= 800;
    if (id.includes("lite")) s -= 40;
    if (id.includes("preview") || id.includes("exp")) s -= 15;
    if (id.includes("latest")) s += 10;
    const ver = id.match(/(\d+(?:\.\d+)?)/);
    if (ver) s += parseFloat(ver[1]) * 100;
    return s;
  }

  function friendlyHttpError(status) {
    if (status === 400 || status === 401 || status === 403) return "Khoá API không hợp lệ hoặc chưa đủ quyền.";
    if (status === 429) return "Đã hết lượt miễn phí / gọi quá nhanh (429).";
    if (status >= 500) return "Máy chủ Gemini đang bận (" + status + ").";
    return "Lỗi gọi AI (HTTP " + status + ").";
  }

  async function listModels(apiKey) {
    const key = (apiKey != null ? String(apiKey) : getKey()).trim();
    if (!key) throw new Error("Bạn chưa dán khoá Google AI Studio.");
    let res;
    try {
      res = await fetch(BASE + "/models", {
        method: "GET",
        headers: { "x-goog-api-key": key }
      });
    } catch (_) {
      const fileHint = window.location.protocol === "file:"
        ? " Trình duyệt có thể chặn mạng từ file:// — hãy mở bằng MO_APP_GIONG_NOI.bat."
        : "";
      throw new Error("Không kết nối được tới Gemini (mất mạng hoặc bị chặn)." + fileHint);
    }
    if (!res.ok) throw new Error(friendlyHttpError(res.status));
    const data = await res.json();
    const list = (data && Array.isArray(data.models) ? data.models : [])
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map(m => ({
        name: String(m.name || "").replace(/^models\//, ""),
        display: m.displayName || String(m.name || "").replace(/^models\//, "")
      }))
      .filter(m => m.name);
    if (!list.length) throw new Error("Không tìm thấy model hỗ trợ generateContent cho khoá này.");
    list.sort((a, b) => scoreModel(b.name) - scoreModel(a.name));
    setCachedModels(list);
    return list;
  }

  async function ensureModel(key) {
    let m = getModel();
    const cached = getCachedModels();
    if (m && (!cached.length || cached.some(x => x.name === m))) return m;
    const list = await listModels(key);
    m = list[0].name;
    setModel(m);
    return m;
  }

  async function askAI(params) {
    const key = getKey();
    if (!key) return { ok: false, noKey: true, reason: "Chưa cấu hình khoá AI." };
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { ok: false, reason: "Đang offline — không có kết nối mạng." };
    }
    try {
      const model = await ensureModel(key);
      const { question, topBlocks, allBlockTitles, history, includeCV } = params;

      const docLines = topBlocks.map((b, idx) => {
        const lines = [`[${idx + 1}] ${b.title}`];
        b.items.forEach((it, j) => {
          lines.push("- " + it);
          if (b.g && b.g[j]) lines.push("  (Giảng: " + b.g[j] + ")");
        });
        if (includeCV && b.cv) lines.push("  (Áp dụng Cương Vực: " + b.cv + ")");
        return lines.join("\n");
      }).join("\n\n");

      const ctxText =
        "DANH SÁCH TÊN TẤT CẢ KHỐI:\n" + allBlockTitles.join(" | ") +
        "\n\nTÀI LIỆU (6 khối khớp nhất):\n" + docLines;

      const contents = [];
      (history || []).slice(-6).forEach(m => {
        if (!m || !m.text) return;
        contents.push({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: String(m.text).slice(0, 1400) }]
        });
      });
      // Ensure user turn contains grounded context + current question
      contents.push({
        role: "user",
        parts: [{ text: ctxText + "\n\nCÂU HỎI CỦA SINH VIÊN:\n" + question }]
      });

      /* Máy chủ quá tải (429/5xx) hoặc model không dùng được (404): thử lại rồi đổi sang model flash khác */
      const body = JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: { temperature: 0.4 }
      });
      const backups = getCachedModels().map(x => x.name)
        .filter(n => n !== model && /flash/i.test(n) && !/image|tts|audio|live|embed/i.test(n));
      const lite = backups.find(n => /lite/i.test(n));
      const tries = [model, model, lite, ...backups.filter(n => n !== lite).slice(0, 2)].filter(Boolean);
      let res = null, used = model;
      for (let t = 0; t < tries.length; t++) {
        used = tries[t];
        if (t) await new Promise(r => setTimeout(r, 1200));
        res = await fetch(`${BASE}/models/${encodeURIComponent(used)}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body
        });
        if (res.ok || !(res.status === 404 || res.status === 429 || res.status >= 500)) break;
      }

      if (!res.ok) {
        return { ok: false, reason: friendlyHttpError(res.status) + " Đã thử lại nhiều model, bạn đợi 1 phút rồi hỏi lại." };
      }
      const data = await res.json();
      const cand = data && data.candidates && data.candidates[0];
      const parts = cand && cand.content && cand.content.parts;
      const text = Array.isArray(parts) ? parts.map(p => p.text || "").join("").trim() : "";
      if (!text) return { ok: false, reason: "AI không trả về nội dung." };
      return { ok: true, text, model: used };
    } catch (err) {
      const fileHint = window.location.protocol === "file:"
        ? " (Nếu đang mở từ file:// bị chặn CORS, hãy dùng MO_APP_GIONG_NOI.bat)."
        : "";
      return { ok: false, reason: (err && err.message ? err.message : "Lỗi mạng khi gọi AI.") + fileHint };
    }
  }

  function renderSettingsCard(container) {
    const curKey = getKey();
    const curModel = getModel();
    const models = getCachedModels();

    const card = document.createElement("div");
    card.className = "card stack";
    card.style.marginTop = "12px";
    card.innerHTML = `
      <div class="row-between">
        <div>
          <h3>🤖 Trợ lý giảng viên AI (Google AI Studio)</h3>
          <div class="soft" style="font-size:0.8rem">Không bắt buộc. Khi chưa có khoá hoặc mất mạng, bot tự dùng tầng <strong>Offline</strong>. Khoá chỉ lưu riêng trên máy này, <strong>không</strong> xuất vào JSON sao lưu.</div>
        </div>
        <span class="chip ${curKey ? "chip-lime" : ""}" id="ai-st-chip">${curKey ? "Đã lưu khoá" : "Đang dùng Offline"}</span>
      </div>
      <div class="stack" style="gap:6px">
        <label for="ai-key-in" style="font-size:0.86rem;font-weight:700">Google AI Studio API Key</label>
        <div class="row" style="flex-wrap:nowrap;gap:8px">
          <input type="password" id="ai-key-in" class="btn btn-sm" autocomplete="off" style="flex:1;text-align:left;min-width:0;font-weight:400" placeholder="Dán khoá API vào đây..." value="${UI.esc(curKey)}"/>
          <button type="button" class="btn btn-primary btn-sm" id="ai-test-btn">Kiểm tra</button>
          <button type="button" class="btn btn-ghost btn-sm" id="ai-clear-btn">Xoá khoá</button>
        </div>
      </div>
      <div class="row-between" style="gap:8px">
        <label for="ai-model-sel" style="font-size:0.86rem;font-weight:700">Model Gemini</label>
        <select id="ai-model-sel" class="btn btn-sm" style="max-width:100%" ${models.length ? "" : "disabled"}>
          ${models.length
            ? models.map(m => `<option value="${UI.esc(m.name)}" ${m.name === curModel ? "selected" : ""}>${UI.esc(m.display || m.name)} (${UI.esc(m.name)})</option>`).join("")
            : `<option value="">Bấm "Kiểm tra" để tải danh sách model</option>`}
        </select>
      </div>
      <div class="soft" id="ai-msg" style="font-size:0.8rem"></div>`;

    container.appendChild(card);

    const keyIn = card.querySelector("#ai-key-in");
    const testBtn = card.querySelector("#ai-test-btn");
    const clearBtn = card.querySelector("#ai-clear-btn");
    const sel = card.querySelector("#ai-model-sel");
    const msg = card.querySelector("#ai-msg");
    const chip = card.querySelector("#ai-st-chip");

    testBtn.addEventListener("click", async () => {
      const k = keyIn.value.trim();
      if (!k) { msg.textContent = "Bạn hãy dán API key trước."; return; }
      testBtn.disabled = true;
      testBtn.textContent = "Đang kiểm tra...";
      msg.textContent = "Đang lấy danh sách model từ Gemini...";
      try {
        const list = await listModels(k);
        setKey(k);
        const picked = getModel() && list.some(x => x.name === getModel()) ? getModel() : list[0].name;
        setModel(picked);
        sel.disabled = false;
        sel.innerHTML = list.map(m => `<option value="${UI.esc(m.name)}" ${m.name === picked ? "selected" : ""}>${UI.esc(m.display || m.name)} (${UI.esc(m.name)})</option>`).join("");
        chip.textContent = "Đã kết nối AI";
        chip.className = "chip chip-lime";
        msg.textContent = `Kết nối thành công! Tìm thấy ${list.length} model. Đang chọn mặc định: ${picked}`;
      } catch (err) {
        msg.textContent = err && err.message ? err.message : "Kiểm tra thất bại.";
        chip.textContent = "Chưa kết nối";
        chip.className = "chip chip-danger";
      } finally {
        testBtn.disabled = false;
        testBtn.textContent = "Kiểm tra";
      }
    });

    sel.addEventListener("change", () => {
      if (sel.value) { setModel(sel.value); UI.toast("Đã đổi model: " + sel.value); }
    });

    clearBtn.addEventListener("click", () => {
      setKey(""); setModel(""); setCachedModels([]);
      keyIn.value = "";
      sel.disabled = true;
      sel.innerHTML = `<option value="">Bấm "Kiểm tra" để tải danh sách model</option>`;
      chip.textContent = "Đang dùng Offline";
      chip.className = "chip";
      msg.textContent = "Đã xoá khoá AI khỏi trình duyệt này.";
    });
  }

  App.TutorAI = { getKey, getModel, hasKey: () => !!getKey(), listModels, askAI, renderSettingsCard, SYSTEM_INSTRUCTION };
})(window.App);
