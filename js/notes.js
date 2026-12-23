/* notes.js — Việc 1: Sổ nảy ý cố định bên phải (desktop >=1200px) / bottom sheet (nhỏ hơn).
   Dùng lại mảng distractions trong App.Store để giữ nguyên dữ liệu cũ. */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let isOpen = false;
  let activeTag = "idea"; // "idea" | "misc"
  let keyBound = false;

  function pageLabel() {
    const raw = (window.location.hash || "#/").replace(/^#\/?/, "");
    const parts = raw.split("?")[0].split("/").filter(Boolean);
    if (!parts.length) return "Trang chủ";
    const head = parts[0];
    if (head === "ch") return "C" + (parts[1] || "1");
    if (head === "cards") return parts[1] && parts[1].startsWith("ch:") ? "Thẻ C" + parts[1].slice(3) : "Thẻ";
    if (head === "quiz") return parts[1] && parts[1].startsWith("ch:") ? "Quiz C" + parts[1].slice(3) : "Quiz";
    const map = {
      essay: "Tự luận", cases: "4 Case", tutor: "Bot", calc: "Tính toán",
      mock: "Thi thử", sheet: "A4", errors: "Sổ lỗi", session: "Phiên học", settings: "Cài đặt"
    };
    return map[head] || head;
  }

  function fmtTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function getList() {
    const st = App.Store.get();
    if (!Array.isArray(st.distractions)) st.distractions = [];
    return st.distractions;
  }

  function copyText(str) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(
        () => UI.toast("Đã chép tất cả ghi chú!"),
        () => fallbackCopy(str)
      );
      return;
    }
    fallbackCopy(str);
  }

  function fallbackCopy(str) {
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.style.cssText = "position:fixed;top:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); UI.toast("Đã chép tất cả ghi chú!"); }
    catch (_) { UI.toast("Không chép tự động được — hãy chọn và Ctrl+C."); }
    ta.remove();
  }

  function setOpen(next, focusInput) {
    const panel = document.getElementById("notes-panel");
    const fabBtn = document.getElementById("notes-fab-btn");
    if (!panel) return;
    isOpen = !!next;
    panel.hidden = !isOpen;
    document.body.classList.toggle("is-notes-open", isOpen);
    if (fabBtn) {
      fabBtn.setAttribute("aria-expanded", String(isOpen));
      fabBtn.innerHTML = isOpen ? "📝 Ẩn sổ" : `📝 Sổ${getList().filter(n => !n.done).length ? ` (${getList().filter(n => !n.done).length})` : ""}`;
    }
    if (isOpen) {
      renderPanel();
      if (focusInput) {
        const ta = document.getElementById("notes-input");
        if (ta) setTimeout(() => ta.focus(), 40);
      }
    }
  }

  function refreshFabBadge() {
    const fabBtn = document.getElementById("notes-fab-btn");
    if (!fabBtn) return;
    const count = getList().filter(n => !n.done).length;
    fabBtn.innerHTML = isOpen ? "📝 Ẩn sổ" : `📝 Sổ${count ? ` (${count})` : ""}`;
  }

  function saveNote(keepFocus) {
    const ta = document.getElementById("notes-input");
    if (!ta) return;
    const val = ta.value.trim();
    if (!val) { if (keepFocus) ta.focus(); return; }
    const list = getList();
    list.push({
      id: "n-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 5),
      text: val,
      at: Date.now(),
      page: pageLabel(),
      tag: activeTag,
      done: false
    });
    App.Store.saveNow();
    ta.value = "";
    renderList();
    refreshFabBadge();
    if (keepFocus) ta.focus();
  }

  function renderList() {
    const wrap = document.getElementById("notes-list");
    if (!wrap) return;
    const list = getList();
    if (!list.length) {
      wrap.innerHTML = `<div class="soft" style="font-size:0.8rem;text-align:center;padding:18px 8px">
        Chưa có ghi chú nào.<br/>Nhấn <code class="mk-code">N</code> bất kỳ lúc nào để nảy ý nhanh!
      </div>`;
      return;
    }
    // Newest first, keeping real index for mutations
    const rows = list.map((n, idx) => ({ n, idx })).reverse();
    wrap.innerHTML = rows.map(({ n, idx }) => {
      const tag = n.tag === "idea" ? "idea" : "misc";
      const tagLbl = tag === "idea" ? "💡 Ý tưởng" : "🌀 Linh tinh";
      const pg = n.page ? `<span class="chip" style="padding:1px 6px;font-size:0.68rem">${UI.esc(n.page)}</span>` : "";
      return `<div class="note-item ${n.done ? "is-done" : ""}" data-idx="${idx}">
        <div class="note-text">${UI.esc(n.text)}</div>
        <div class="note-meta">
          <div class="row" style="gap:4px">
            <button type="button" class="note-tag ${tag === "idea" ? "is-idea" : "is-misc"}" data-act="tag" title="Đổi nhãn">${tagLbl}</button>
            ${pg}
            <span>${fmtTime(n.at)}</span>
          </div>
          <div class="note-actions">
            <button type="button" class="note-icon-btn" data-act="done" title="${n.done ? "Bỏ đánh dấu xong" : "Đánh dấu xong"}">${n.done ? "↩" : "✓"}</button>
            <button type="button" class="note-icon-btn is-del" data-act="del" title="Xoá ghi chú">🗑</button>
          </div>
        </div>
      </div>`;
    }).join("");

    wrap.querySelectorAll(".note-item").forEach(el => {
      const idx = Number(el.dataset.idx);
      const listRef = getList();
      el.querySelector('[data-act="tag"]').addEventListener("click", () => {
        if (!listRef[idx]) return;
        listRef[idx].tag = listRef[idx].tag === "idea" ? "misc" : "idea";
        App.Store.saveNow();
        renderList();
      });
      el.querySelector('[data-act="done"]').addEventListener("click", () => {
        if (!listRef[idx]) return;
        listRef[idx].done = !listRef[idx].done;
        App.Store.saveNow();
        renderList();
        refreshFabBadge();
      });
      el.querySelector('[data-act="del"]').addEventListener("click", () => {
        if (!listRef[idx]) return;
        listRef.splice(idx, 1);
        App.Store.saveNow();
        renderList();
        refreshFabBadge();
      });
    });
  }

  function renderPanel() {
    const panel = document.getElementById("notes-panel");
    if (!panel) return;
    if (!panel.dataset.built) {
      panel.dataset.built = "1";
      panel.innerHTML = `
        <div class="row-between" style="flex:0 0 auto">
          <div>
            <strong style="font-size:0.94rem">📝 Sổ nảy ý</strong>
            <div class="soft" style="font-size:0.7rem">Phím <code class="mk-code">N</code> mở nhanh · Enter lưu</div>
          </div>
          <div class="row" style="gap:4px">
            <button type="button" class="btn btn-ghost btn-sm" id="notes-copy" style="padding:4px 8px;font-size:0.74rem;min-height:30px">Chép tất cả</button>
            <button type="button" class="btn btn-ghost btn-sm" id="notes-close" aria-label="Thu gọn sổ" style="padding:4px 8px;min-height:30px">✕</button>
          </div>
        </div>
        <div class="notes-list" id="notes-list"></div>
        <div class="stack" style="gap:6px;flex:0 0 auto;border-top:1px solid var(--border);padding-top:8px">
          <div class="row" style="gap:5px">
            <button type="button" class="notes-tag-pick ${activeTag === "idea" ? "is-active" : ""}" data-pick-tag="idea">💡 Ý tưởng</button>
            <button type="button" class="notes-tag-pick ${activeTag === "misc" ? "is-active" : ""}" data-pick-tag="misc">🌀 Linh tinh</button>
            <span class="soft" id="notes-cur-page" style="margin-left:auto;font-size:0.7rem"></span>
          </div>
          <textarea id="notes-input" class="notes-input" rows="2" placeholder="Ghi nhanh rồi học tiếp... (Enter lưu, Shift+Enter xuống dòng)"></textarea>
          <div class="row-between" style="gap:6px">
            <span class="soft" style="font-size:0.7rem">Lưu tự động · giữ cả khi khoá</span>
            <button type="button" class="btn btn-primary btn-sm" id="notes-save" style="min-height:30px;padding:4px 12px">Lưu</button>
          </div>
        </div>`;

      // Prevent typing inside Sổ from triggering flashcards/quiz/global shortcuts
      panel.addEventListener("keydown", e => {
        e.stopPropagation();
      });

      panel.querySelector("#notes-close").addEventListener("click", () => setOpen(false));
      panel.querySelector("#notes-save").addEventListener("click", () => saveNote(true));
      panel.querySelector("#notes-copy").addEventListener("click", () => {
        const list = getList();
        if (!list.length) { UI.toast("Sổ chưa có ghi chú nào."); return; }
        const txt = list.map(n => {
          const tag = n.tag === "idea" ? "💡 Ý tưởng" : "🌀 Linh tinh";
          const mark = n.done ? "[Xong] " : "";
          const pg = n.page ? ` [${n.page}]` : "";
          return `- ${mark}${tag}${pg} (${fmtTime(n.at)}): ${n.text}`;
        }).join("\n");
        copyText(txt);
      });

      panel.querySelectorAll("[data-pick-tag]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeTag = btn.dataset.pickTag;
          panel.querySelectorAll("[data-pick-tag]").forEach(b => b.classList.toggle("is-active", b.dataset.pickTag === activeTag));
          const ta = panel.querySelector("#notes-input");
          if (ta) ta.focus();
        });
      });

      const ta = panel.querySelector("#notes-input");
      ta.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          saveNote(true);
        } else if (e.key === "Escape") {
          ta.blur();
        }
      });
    }

    const pgEl = panel.querySelector("#notes-cur-page");
    if (pgEl) pgEl.textContent = "Đang ở: " + pageLabel();
    renderList();
  }

  function bindGlobalKey() {
    if (keyBound) return;
    keyBound = true;
    document.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== "n" && e.key !== "N") return;
      const t = e.target;
      const tag = t && t.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
      e.preventDefault();
      setOpen(true, true);
    });
    window.addEventListener("hashchange", () => {
      const pgEl = document.getElementById("notes-cur-page");
      if (pgEl) pgEl.textContent = "Đang ở: " + pageLabel();
    });
  }

  function mount() {
    if (document.getElementById("notes-fab")) return;
    const fab = document.createElement("div");
    fab.id = "notes-fab";
    fab.className = "notes-fab no-print";
    fab.innerHTML = `<button type="button" class="btn btn-sm" id="notes-fab-btn" aria-expanded="false" style="box-shadow:var(--shadow-md)">📝 Sổ</button>`;
    document.body.appendChild(fab);

    const panel = document.createElement("aside");
    panel.id = "notes-panel";
    panel.className = "notes-panel no-print";
    panel.setAttribute("aria-label", "Sổ nảy ý");
    panel.hidden = true;
    document.body.appendChild(panel);

    fab.querySelector("#notes-fab-btn").addEventListener("click", () => {
      setOpen(!isOpen, !isOpen);
    });
    refreshFabBadge();
    bindGlobalKey();
  }

  App.Notes = {
    mount,
    open: (forceFocus) => setOpen(true, !!forceFocus),
    close: () => setOpen(false),
    toggle: () => setOpen(!isOpen, !isOpen),
    isOpen: () => isOpen,
    refresh: () => { if (isOpen) renderList(); refreshFabBadge(); }
  };
})(window.App);
