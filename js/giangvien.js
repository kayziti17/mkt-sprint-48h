/* giangvien.js — Việc 2: Giảng ngay tại chỗ (Tab Ý chính + Tab Giải thích dễ hiểu accordion theo khối) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;
  let speakSeq = 0;

  function getGV(chNo, blockIdx) {
    const map = (window.MKT && window.MKT.giangVien) || {};
    return map[chNo + "." + blockIdx] || null;
  }

  function stripMd(s) {
    return String(s || "").replace(/\*\*|\*|`|!!|\[\[|\]\]/g, "");
  }

  function speakBlocks(blocks, startIdx, onState) {
    if (!("speechSynthesis" in window)) {
      UI.toast("Trình duyệt này chưa hỗ trợ đọc thành tiếng.");
      return;
    }
    window.speechSynthesis.cancel();
    const mySeq = ++speakSeq;
    let i = startIdx || 0;
    function next() {
      if (mySeq !== speakSeq) return;
      if (i >= blocks.length) {
        if (onState) onState(-1);
        return;
      }
      const b = blocks[i];
      if (onState) onState(i);
      const u = new SpeechSynthesisUtterance(stripMd(b.text));
      u.lang = "vi-VN";
      u.rate = 1.0;
      u.onend = () => { i++; next(); };
      u.onerror = () => { if (onState) onState(-1); };
      window.speechSynthesis.speak(u);
    }
    next();
  }

  function stopSpeak() {
    speakSeq++;
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function renderKeyTab(body, ch, cs, state) {
    const openKeyIdx = state.openKeyIdx;
    body.innerHTML = `<div class="stack" style="gap:10px">
      ${ch.key.map((k, i) => {
        const gv = getGV(ch.no, i);
        const hasG = gv && Array.isArray(gv.g) && gv.g.length > 0;
        return `<div class="acc-item" data-open="${openKeyIdx === i}" data-ki="${i}">
          <button type="button" class="acc-head" aria-expanded="${openKeyIdx === i}">
            <span>${cs.keyRead.includes(i) ? "✔ " : ""}${UI.inline(k.h)}</span>
            <span class="acc-chevron">${UI.icon("chev")}</span>
          </button>
          <div class="acc-body-wrap"><div class="acc-body"><div class="acc-inner">
            ${hasG ? `<div class="row-between" style="margin-bottom:8px">
              <span class="soft" style="font-size:0.78rem">Bấm <strong>Giảng ▾</strong> dưới từng dòng để xem giải thích đời thường</span>
              <button type="button" class="gv-btn" data-gv-all="${i}">Giảng cả khối</button>
            </div>` : ""}
            <ul class="key-list">${k.items.map((it, j) => {
              const gText = hasG && gv.g[j] ? gv.g[j] : "";
              return `<li class="gv-key-item">
                <div class="gv-key-row">
                  <div>${UI.inline(it)}</div>
                  ${gText ? `<button type="button" class="gv-btn" aria-expanded="false" data-gv-item="${i}-${j}">Giảng ▾</button>` : ""}
                </div>
                ${gText ? `<div class="gv-explain-box" id="gv-ex-${i}-${j}" hidden>${UI.inline(gText)}</div>` : ""}
              </li>`;
            }).join("")}</ul>
            ${gv && gv.cv ? `<details class="gv-cv-box">
              <summary><span>🎮 Áp dụng vào Cương Vực</span></summary>
              <div class="gv-cv-body">${UI.inline(gv.cv)}</div>
            </details>` : ""}
            <div class="row" style="margin-top:12px">
              <button type="button" class="btn btn-ch btn-sm" data-mark-read="${i}">Tôi nhớ rồi → làm thẻ</button>
            </div>
          </div></div></div>
        </div>`;
      }).join("")}
    </div>`;

    body.querySelectorAll(".acc-head").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc-item");
        const i = Number(item.dataset.ki);
        state.openKeyIdx = state.openKeyIdx === i ? -1 : i;
        body.querySelectorAll(".acc-item").forEach(el => {
          const isOpen = Number(el.dataset.ki) === state.openKeyIdx;
          el.dataset.open = String(isOpen);
          el.querySelector(".acc-head").setAttribute("aria-expanded", String(isOpen));
        });
      });
    });

    body.querySelectorAll("[data-gv-item]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.gvItem;
        const box = body.querySelector("#gv-ex-" + id);
        if (!box) return;
        const willOpen = box.hidden;
        box.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.textContent = willOpen ? "Ẩn giảng ▴" : "Giảng ▾";
      });
    });

    body.querySelectorAll("[data-gv-all]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ki = btn.dataset.gvAll;
        const boxes = Array.from(body.querySelectorAll(`[id^="gv-ex-${ki}-"]`));
        const anyClosed = boxes.some(b => b.hidden);
        boxes.forEach(b => {
          b.hidden = !anyClosed;
          const bId = b.id.replace("gv-ex-", "");
          const tBtn = body.querySelector(`[data-gv-item="${bId}"]`);
          if (tBtn) {
            tBtn.setAttribute("aria-expanded", String(anyClosed));
            tBtn.textContent = anyClosed ? "Ẩn giảng ▴" : "Giảng ▾";
          }
        });
        btn.textContent = anyClosed ? "Thu gọn giảng" : "Giảng cả khối";
      });
    });

    body.querySelectorAll("[data-mark-read]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.markRead);
        if (!cs.keyRead.includes(i)) { cs.keyRead.push(i); App.Store.addXP(5); App.Store.saveNow(); }
        if (state.goCards) state.goCards();
      });
    });
  }

  function renderExplainTab(body, ch, state) {
    const origMap = (window.MKT && window.MKT.originalExplain) || {};
    const paras = Array.isArray(origMap[ch.no]) && origMap[ch.no].length
      ? origMap[ch.no]
      : (Array.isArray(ch.plainSummary) && ch.plainSummary.length ? ch.plainSummary : [ch.hook]);
    let openIdx = typeof state.openExIdx === "number" ? state.openExIdx : -1;
    const speakProseList = [{ text: paras.join(" ") }];
    const speakList = ch.key.map((k, i) => {
      const gv = getGV(ch.no, i);
      const parts = [k.h];
      k.items.forEach((it, j) => {
        parts.push(it);
        if (gv && gv.g && gv.g[j]) parts.push(gv.g[j]);
      });
      return { text: parts.join(". ") };
    });

    body.innerHTML = `<div class="stack" style="gap:14px">
      <div class="card stack hl-prose-card">
        <div class="row-between" style="gap:8px">
          <span class="chip chip-primary">📖 Giải thích dễ hiểu · đọc mượt theo đoạn</span>
          <div class="row" style="gap:6px">
            <button type="button" class="btn btn-sm" id="ex-speak-prose">🔊 Đọc cho tôi nghe</button>
            <button type="button" class="btn btn-ghost btn-sm" id="ex-speak-stop" hidden>⏹ Dừng</button>
          </div>
        </div>
        <div id="hl-toolbar"></div>
        <div class="hl-prose prose" id="hl-prose-area">
          ${paras.map((p, i) => `<p data-hl-key="ch${ch.no}:p${i}">${UI.inline(p)}</p>`).join("")}
        </div>
        <div id="hl-notes-list"></div>
      </div>

      <details class="card gv-more-details">
        <summary>
          <span><strong>📚 Xem thêm: Giảng sâu từng khối (${ch.key.length} khối)</strong></span>
          <span class="soft" style="font-size:0.78rem">có mục lục &amp; hộp Cương Vực</span>
        </summary>
        <div class="stack" style="gap:10px;margin-top:12px">
          <div class="gv-toc">
            ${ch.key.map((k, i) => `<button type="button" class="gv-toc-btn" data-toc="${i}">${i + 1}. ${UI.esc(stripMd(k.h))}</button>`).join("")}
          </div>
          <div class="stack" style="gap:10px" id="gv-ex-list">
            ${ch.key.map((k, i) => {
              const gv = getGV(ch.no, i);
              return `<div class="acc-item" id="gv-blk-${i}" data-open="${openIdx === i}" data-ki="${i}">
                <button type="button" class="acc-head" aria-expanded="${openIdx === i}">
                  <span>${i + 1}. ${UI.inline(k.h)}</span>
                  <span class="acc-chevron">${UI.icon("chev")}</span>
                </button>
                <div class="acc-body-wrap"><div class="acc-body"><div class="acc-inner">
                  <div class="row-between" style="margin-bottom:6px">
                    <span class="soft" style="font-size:0.76rem">Khối ${ch.no}.${i} · ${k.items.length} ý</span>
                    <button type="button" class="gv-btn" data-speak-blk="${i}">🔊 Đọc khối này</button>
                  </div>
                  <div>
                    ${k.items.map((it, j) => {
                      const gText = gv && gv.g && gv.g[j] ? gv.g[j] : "";
                      return `<div class="gv-pair">
                        <div class="gv-pair-orig"><strong>${UI.inline(stripMd(it))}</strong></div>
                        ${gText ? `<div class="gv-pair-lec">${UI.inline(gText)}</div>` : ""}
                      </div>`;
                    }).join("")}
                  </div>
                  ${gv && gv.cv ? `<details class="gv-cv-box">
                    <summary><span>🎮 Áp dụng vào Cương Vực</span></summary>
                    <div class="gv-cv-body">${UI.inline(gv.cv)}</div>
                  </details>` : ""}
                </div></div></div>
              </div>`;
            }).join("")}
          </div>
        </div>
      </details>

      <div class="row" style="margin-top:2px">
        <button class="btn btn-ch" id="ex-next">Xem Bản đồ chương →</button>
        <a class="btn" href="#/tutor?q=${encodeURIComponent("Giải thích kỹ hơn chương " + ch.no + " " + ch.short)}">💬 Hỏi thêm Trợ lý MKT</a>
      </div>
    </div>`;

    if (App.Highlighter && App.Highlighter.attach) {
      App.Highlighter.attach(
        body.querySelector("#hl-prose-area"),
        body.querySelector("#hl-toolbar"),
        body.querySelector("#hl-notes-list"),
        "ch" + ch.no
      );
    }

    const setOpenBlk = i => {
      openIdx = i;
      state.openExIdx = i;
      body.querySelectorAll("#gv-ex-list .acc-item").forEach(el => {
        const isOpen = Number(el.dataset.ki) === openIdx;
        el.dataset.open = String(isOpen);
        el.querySelector(".acc-head").setAttribute("aria-expanded", String(isOpen));
      });
    };

    body.querySelectorAll("#gv-ex-list .acc-head").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.closest(".acc-item").dataset.ki);
        setOpenBlk(openIdx === i ? -1 : i);
      });
    });

    body.querySelectorAll("[data-toc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.toc);
        setOpenBlk(i);
        const target = body.querySelector("#gv-blk-" + i);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const speakProseBtn = body.querySelector("#ex-speak-prose");
    const stopBtn = body.querySelector("#ex-speak-stop");
    const updateStopUI = active => {
      if (stopBtn) stopBtn.hidden = !active;
      if (speakProseBtn) speakProseBtn.textContent = active ? "🔊 Đang đọc..." : "🔊 Đọc cho tôi nghe";
    };

    if (speakProseBtn) speakProseBtn.addEventListener("click", () => speakBlocks(speakProseList, 0, idx => updateStopUI(idx >= 0)));
    if (stopBtn) stopBtn.addEventListener("click", () => { stopSpeak(); updateStopUI(false); });
    body.querySelectorAll("[data-speak-blk]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.speakBlk);
        speakBlocks([speakList[i]], 0, idx => updateStopUI(idx >= 0));
      });
    });

    body.querySelector("#ex-next").addEventListener("click", () => { stopSpeak(); if (state.goMap) state.goMap(); });
  }

  App.GiangVien = { renderKeyTab, renderExplainTab, getGV, stopSpeak };
})(window.App);
