/* highlighter.js — Highlight & text note ngay trên đoạn "Giải thích dễ hiểu" (lưu localStorage mkt9plus.v1) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  const COLORS = [
    { id: "yellow", label: "Vàng", dot: "#F59E0B" },
    { id: "green", label: "Xanh", dot: "#10B981" },
    { id: "pink", label: "Hồng", dot: "#EC4899" }
  ];

  let activeColor = "yellow";
  let popEl = null;
  let globalBound = false;
  let activeCtx = null; // { root, listEl, prefix, applyAll, renderList }

  function getBucket(key) {
    const st = App.Store.get();
    if (!st.highlights || typeof st.highlights !== "object") st.highlights = {};
    if (!Array.isArray(st.highlights[key])) st.highlights[key] = [];
    return st.highlights[key];
  }

  function removePop() {
    if (popEl) { popEl.remove(); popEl = null; }
  }

  function ensureGlobalHandlers() {
    if (globalBound) return;
    globalBound = true;
    document.addEventListener("mousedown", e => {
      if (!popEl) return;
      if (popEl.contains(e.target)) return;
      if (e.target.closest && e.target.closest(".hl-span")) return;
      removePop();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && popEl) removePop();
    });
    window.addEventListener("hashchange", removePop);
  }

  function placePop(el, rect) {
    document.body.appendChild(el);
    const pw = Math.min(310, window.innerWidth - 16);
    el.style.maxWidth = pw + "px";
    const r = rect || { left: window.innerWidth / 2 - 100, top: 140, bottom: 170, width: 200 };
    const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
    const belowTop = r.bottom + 8;
    const aboveTop = Math.max(8, r.top - (el.offsetHeight || 52) - 8);
    el.style.left = left + "px";
    el.style.top = (belowTop + (el.offsetHeight || 110) < window.innerHeight - 10 ? belowTop : aboveTop) + "px";
  }

  /* Compute plain-text character offset of (node, offset) inside container */
  function getCharOffset(container, node, offset) {
    const range = document.createRange();
    range.setStart(container, 0);
    range.setEnd(node, offset);
    return range.toString().length;
  }

  /* Wrap character range [start, end) inside container without breaking existing inline HTML */
  function wrapRange(container, item) {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let pos = 0;
    let cur;
    while ((cur = walker.nextNode())) {
      const len = cur.nodeValue.length;
      if (len > 0) {
        const nStart = pos;
        const nEnd = pos + len;
        if (nEnd > item.start && nStart < item.end) {
          nodes.push({ node: cur, start: Math.max(0, item.start - nStart), end: Math.min(len, item.end - nStart) });
        }
        pos = nEnd;
      }
    }
    if (!nodes.length) return;
    // Apply backwards so earlier indices stay valid
    for (let i = nodes.length - 1; i >= 0; i--) {
      const seg = nodes[i];
      try {
        const r = document.createRange();
        r.setStart(seg.node, seg.start);
        r.setEnd(seg.node, seg.end);
        const mark = document.createElement("mark");
        mark.className = "hl-span hl-" + (item.color || "yellow");
        mark.dataset.hlId = item.id;
        mark.dataset.hlKey = item.key;
        if (item.note) {
          mark.dataset.hasNote = "true";
          mark.title = item.note;
        }
        if (i === nodes.length - 1 && item.note) mark.dataset.noteEnd = "true";
        r.surroundContents(mark);
      } catch (_) {}
    }
  }

  function applyToParagraph(pEl, key) {
    if (!pEl.dataset.origHtml) pEl.dataset.origHtml = pEl.innerHTML;
    else pEl.innerHTML = pEl.dataset.origHtml;

    const items = getBucket(key).slice().sort((a, b) => b.start - a.start);
    items.forEach(item => {
      if (item.end > item.start) wrapRange(pEl, Object.assign({ key }, item));
    });
  }

  function openNoteEditor(item, key, rect, onChanged) {
    removePop();
    const el = document.createElement("div");
    el.className = "hl-pop hl-editor no-print";
    el.innerHTML = `
      <div class="row-between" style="gap:6px">
        <div class="row" style="gap:5px">
          ${COLORS.map(c => `<button type="button" class="hl-dot ${item.color === c.id ? "is-active" : ""}" style="--dot:${c.dot}" data-c="${c.id}" title="Đổi màu ${c.label}" aria-label="Màu ${c.label}"></button>`).join("")}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="hl-close" style="min-height:26px;padding:2px 6px">✕</button>
      </div>
      <div class="soft hl-quote">“${UI.esc(item.text.length > 90 ? item.text.slice(0, 90) + "…" : item.text)}”</div>
      <textarea id="hl-note-in" class="hl-note-input" rows="2" placeholder="Viết ghi chú của bạn cho đoạn này...">${UI.esc(item.note || "")}</textarea>
      <div class="row-between" style="gap:6px">
        <button type="button" class="btn btn-ghost btn-sm" id="hl-del" style="color:var(--danger-text);min-height:28px;padding:3px 8px">Xoá</button>
        <button type="button" class="btn btn-primary btn-sm" id="hl-save" style="min-height:28px;padding:3px 12px">Lưu ghi chú</button>
      </div>`;

    el.addEventListener("keydown", e => e.stopPropagation());
    popEl = el;
    placePop(el, rect);

    const ta = el.querySelector("#hl-note-in");
    if (ta) setTimeout(() => ta.focus(), 30);

    el.querySelector("#hl-close").addEventListener("click", removePop);
    el.querySelectorAll("[data-c]").forEach(btn => {
      btn.addEventListener("click", () => {
        item.color = btn.dataset.c;
        activeColor = item.color;
        App.Store.saveNow();
        el.querySelectorAll("[data-c]").forEach(x => x.classList.toggle("is-active", x.dataset.c === item.color));
        if (onChanged) onChanged();
      });
    });
    el.querySelector("#hl-save").addEventListener("click", () => {
      item.note = (ta ? ta.value : "").trim();
      App.Store.saveNow();
      removePop();
      if (onChanged) onChanged();
      UI.toast(item.note ? "Đã lưu ghi chú!" : "Đã cập nhật highlight.");
    });
    el.querySelector("#hl-del").addEventListener("click", () => {
      const arr = getBucket(key);
      const idx = arr.findIndex(x => x.id === item.id);
      if (idx >= 0) arr.splice(idx, 1);
      App.Store.saveNow();
      removePop();
      if (onChanged) onChanged();
      UI.toast("Đã xoá highlight.");
    });
    ta.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        el.querySelector("#hl-save").click();
      }
    });
  }

  function showSelectionPop(selInfo, onChanged) {
    removePop();
    const el = document.createElement("div");
    el.className = "hl-pop no-print";
    el.innerHTML = `
      <div class="row" style="gap:6px;flex-wrap:nowrap">
        ${COLORS.map(c => `<button type="button" class="hl-dot" style="--dot:${c.dot}" data-pick="${c.id}" title="Tô ${c.label}" aria-label="Tô ${c.label}"></button>`).join("")}
        <button type="button" class="btn btn-primary btn-sm" id="hl-add-note" style="min-height:28px;padding:3px 10px;white-space:nowrap">📝 Ghi chú</button>
      </div>`;

    el.addEventListener("mousedown", e => e.preventDefault()); // keep text selection visible until click
    el.addEventListener("keydown", e => e.stopPropagation());
    popEl = el;
    placePop(el, selInfo.rect);

    function commit(color, openEditor) {
      const arr = getBucket(selInfo.key);
      // Avoid overlapping spans so offset re-application stays rock solid
      const overlaps = arr.some(x => selInfo.start < x.end && selInfo.end > x.start);
      if (overlaps) {
        UI.toast("Đoạn này đang trùng highlight cũ — hãy bấm vào đoạn cũ để sửa/xoá.");
        removePop();
        return;
      }
      const item = {
        id: "h-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 5),
        start: selInfo.start,
        end: selInfo.end,
        text: selInfo.text,
        color: color || activeColor,
        note: "",
        at: Date.now()
      };
      activeColor = item.color;
      arr.push(item);
      App.Store.saveNow();
      try { window.getSelection().removeAllRanges(); } catch (_) {}
      if (onChanged) onChanged();
      if (openEditor) {
        openNoteEditor(item, selInfo.key, selInfo.rect, onChanged);
      } else {
        removePop();
        UI.toast("Đã highlight!");
      }
    }

    el.querySelectorAll("[data-pick]").forEach(btn => {
      btn.addEventListener("click", () => commit(btn.dataset.pick, false));
    });
    el.querySelector("#hl-add-note").addEventListener("click", () => commit(activeColor, true));
  }

  function renderNotesList(listEl, prefix, root, refresh) {
    if (!listEl) return;
    const st = App.Store.get();
    const keys = Object.keys(st.highlights || {}).filter(k => k.startsWith(prefix + ":"));
    const all = [];
    keys.forEach(k => {
      (st.highlights[k] || []).forEach(item => all.push({ key: k, item }));
    });
    all.sort((a, b) => (a.item.at || 0) - (b.item.at || 0));

    if (!all.length) {
      listEl.innerHTML = `<div class="soft" style="font-size:0.8rem">Chưa có highlight nào. Hãy <strong>bôi đen</strong> một câu trong đoạn giải thích ở trên để tô màu hoặc gắn ghi chú!</div>`;
      return;
    }

    listEl.innerHTML = `
      <details class="hl-list-wrap" open>
        <summary><strong>📌 Highlight &amp; ghi chú của chương này (${all.length})</strong></summary>
        <div class="stack" style="gap:7px;margin-top:8px">
          ${all.map(({ key, item }) => {
            const cObj = COLORS.find(c => c.id === item.color) || COLORS[0];
            return `<div class="hl-list-item" data-lk="${UI.esc(key)}" data-lid="${UI.esc(item.id)}">
              <div class="hl-list-bar" style="background:${cObj.dot}"></div>
              <div class="stack" style="gap:3px;flex:1;min-width:0">
                <button type="button" class="hl-jump-txt" data-jump="${UI.esc(item.id)}">“${UI.esc(item.text)}”</button>
                ${item.note ? `<div class="hl-list-note">📝 ${UI.esc(item.note)}</div>` : ""}
              </div>
              <div class="row" style="gap:2px;flex:0 0 auto">
                <button type="button" class="note-icon-btn" data-edit="${UI.esc(item.id)}" title="Sửa ghi chú">✎</button>
                <button type="button" class="note-icon-btn is-del" data-rm="${UI.esc(item.id)}" title="Xoá">🗑</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </details>`;

    listEl.querySelectorAll(".hl-list-item").forEach(row => {
      const key = row.dataset.lk;
      const id = row.dataset.lid;
      const findItem = () => getBucket(key).find(x => x.id === id);

      row.querySelector("[data-jump]").addEventListener("click", () => {
        const mark = root.querySelector(`.hl-span[data-hl-id="${id}"]`);
        if (mark) {
          mark.scrollIntoView({ behavior: "smooth", block: "center" });
          root.querySelectorAll(`.hl-span[data-hl-id="${id}"]`).forEach(m => {
            m.classList.remove("hl-flash");
            void m.offsetWidth;
            m.classList.add("hl-flash");
          });
        }
      });
      row.querySelector("[data-edit]").addEventListener("click", () => {
        const it = findItem();
        if (!it) return;
        const mark = root.querySelector(`.hl-span[data-hl-id="${id}"]`);
        const rect = mark ? mark.getBoundingClientRect() : row.getBoundingClientRect();
        openNoteEditor(it, key, rect, refresh);
      });
      row.querySelector("[data-rm]").addEventListener("click", () => {
        const arr = getBucket(key);
        const idx = arr.findIndex(x => x.id === id);
        if (idx >= 0) arr.splice(idx, 1);
        App.Store.saveNow();
        refresh();
        UI.toast("Đã xoá highlight.");
      });
    });
  }

  function attach(root, toolbarEl, listEl, prefix) {
    ensureGlobalHandlers();
    removePop();

    const pEls = Array.from(root.querySelectorAll("[data-hl-key]"));
    function refresh() {
      pEls.forEach(p => applyToParagraph(p, p.dataset.hlKey));
      renderNotesList(listEl, prefix, root, refresh);
      if (toolbarEl) {
        toolbarEl.querySelectorAll("[data-hl-clr]").forEach(b => b.classList.toggle("is-active", b.dataset.hlClr === activeColor));
      }
    }

    if (toolbarEl) {
      toolbarEl.innerHTML = `
        <div class="hl-toolbar">
          <span class="soft" style="font-size:0.78rem">Highlight mặc định:</span>
          ${COLORS.map(c => `<button type="button" class="hl-dot ${activeColor === c.id ? "is-active" : ""}" style="--dot:${c.dot}" data-hl-clr="${c.id}" title="Màu ${c.label}" aria-label="Chọn màu ${c.label}"></button>`).join("")}
          <span class="soft" style="font-size:0.76rem">· Bôi đen câu bất kỳ để <strong>tô màu</strong> hoặc <strong>gắn ghi chú</strong></span>
        </div>`;
      toolbarEl.querySelectorAll("[data-hl-clr]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeColor = btn.dataset.hlClr;
          toolbarEl.querySelectorAll("[data-hl-clr]").forEach(b => b.classList.toggle("is-active", b.dataset.hlClr === activeColor));
        });
      });
    }

    refresh();

    // Detect text selection release (mouse + touch)
    const handleSelect = () => {
      setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return;
        const text = sel.toString().trim();
        if (!text) return;
        const range = sel.getRangeAt(0);
        const startP = (range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement).closest("[data-hl-key]");
        const endP = (range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement).closest("[data-hl-key]");
        if (!startP || !endP || startP !== endP || !root.contains(startP)) return;

        const key = startP.dataset.hlKey;
        const start = getCharOffset(startP, range.startContainer, range.startOffset);
        const end = getCharOffset(startP, range.endContainer, range.endOffset);
        if (end <= start) return;
        const fullText = startP.textContent.slice(start, end);
        const rect = range.getBoundingClientRect();
        showSelectionPop({ key, start, end, text: fullText, rect }, refresh);
      }, 20);
    };
    root.addEventListener("mouseup", handleSelect);
    root.addEventListener("touchend", handleSelect);

    // Clicking an existing highlight opens the note editor
    root.addEventListener("click", e => {
      const mark = e.target.closest && e.target.closest(".hl-span");
      if (!mark) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return; // user is making a new selection
      const key = mark.dataset.hlKey;
      const id = mark.dataset.hlId;
      const item = getBucket(key).find(x => x.id === id);
      if (!item) return;
      openNoteEditor(item, key, mark.getBoundingClientRect(), refresh);
    });

    activeCtx = { root, listEl, prefix, refresh };
  }

  App.Highlighter = { attach, removePop };
})(window.App);
