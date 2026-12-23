/* store.js — localStorage state manager (namespace: mkt9plus.v1) */
window.App = window.App || {};

(function (App) {
  const KEY = "mkt9plus.v1";

  function defaultState() {
    return {
      schemaVersion: 1,
      settings: {
        examAt: "2026-12-24T08:00",
        theme: "light",
        fontScale: 1,
        reducedMotion: false,
        showConfidence: true,
        soundOn: false,
        confettiOn: true
      },
      stats: { xp: 0, streak: 0, lastStudyDay: null, sessionsDone: 0 },
      scheduleTicks: {},
      chapters: {},
      cards: {},
      customCards: [],
      quiz: {
        attempts: [],
        wrongBook: {}
      },
      essays: { drafts: {}, history: [] },
      activeSession: null,
      distractions: [],
      highlights: {},
      exams: []
    };
  }

  function mergeDeep(base, saved) {
    const out = Object.assign({}, base, saved || {});
    out.settings = Object.assign({}, base.settings, (saved && saved.settings) || {});
    out.stats = Object.assign({}, base.stats, (saved && saved.stats) || {});
    out.scheduleTicks = (saved && saved.scheduleTicks) || {};
    out.chapters = (saved && saved.chapters) || {};
    out.cards = (saved && saved.cards) || {};
    out.customCards = Array.isArray(saved && saved.customCards) ? saved.customCards : [];
    out.quiz = {
      attempts: Array.isArray(saved && saved.quiz && saved.quiz.attempts) ? saved.quiz.attempts : [],
      wrongBook: (saved && saved.quiz && saved.quiz.wrongBook) || {}
    };
    out.essays = {
      drafts: (saved && saved.essays && saved.essays.drafts) || {},
      history: Array.isArray(saved && saved.essays && saved.essays.history) ? saved.essays.history : []
    };
    out.activeSession = (saved && saved.activeSession && Array.isArray(saved.activeSession.items)) ? saved.activeSession : null;
    out.distractions = Array.isArray(saved && saved.distractions) ? saved.distractions : [];
    out.highlights = (saved && saved.highlights && typeof saved.highlights === "object") ? saved.highlights : {};
    out.exams = Array.isArray(saved && saved.exams) ? saved.exams : [];
    out.schemaVersion = 1;
    return out;
  }

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  let state = defaultState();
  let saveTimer = null;

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = mergeDeep(defaultState(), JSON.parse(raw));
    } catch (e) {
      console.warn("Store load fallback:", e);
      state = defaultState();
    }
    return state;
  }

  function saveNow() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Store save failed:", e);
    }
  }

  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 120);
  }

  function bumpStreak() {
    const today = todayStr();
    const last = state.stats.lastStudyDay;
    if (last === today) return;
    if (last) {
      const diff = (new Date(today + "T00:00:00") - new Date(last + "T00:00:00")) / 86400000;
      state.stats.streak = diff === 1 ? state.stats.streak + 1 : 1;
    } else {
      state.stats.streak = 1;
    }
    state.stats.lastStudyDay = today;
  }

  function addXP(points) {
    state.stats.xp = (state.stats.xp || 0) + Math.max(0, points);
    bumpStreak();
    save();
  }

  function getChapterState(no) {
    if (!state.chapters[no]) {
      state.chapters[no] = { pretestDone: false, keyRead: [], bestQuiz: 0 };
    }
    return state.chapters[no];
  }

  function getAllCards() {
    const builtIn = [];
    MKT.chapters.forEach(c => c.cards.forEach(card => builtIn.push(card)));
    return builtIn.concat(state.customCards);
  }

  function getChapterMastery(no) {
    const ch = MKT.chapters.find(c => c.no === Number(no));
    if (!ch) return { pct: 0, cardsStrong: 0, cardsTotal: 0, quizAcc: 0, quizCount: 0, isMastered: false };
    const cards = ch.cards;
    let strong = 0;
    let weighted = 0;
    cards.forEach(c => {
      const s = state.cards[c.id];
      const box = s ? s.box : 0;
      if (box >= 3) strong++;
      weighted += Math.min(box, 3) / 3;
    });
    const cardPct = cards.length ? (weighted / cards.length) * 100 : 0;

    const chAttempts = state.quiz.attempts.filter(a => a.ch === ch.no);
    const recent = chAttempts.slice(-20);
    const quizAcc = recent.length ? (recent.filter(a => a.ok).length / recent.length) * 100 : 0;
    const quizPct = recent.length ? quizAcc : 0;

    const pct = Math.round(recent.length ? cardPct * 0.55 + quizPct * 0.45 : cardPct * 0.85);
    const cardStrongPct = cards.length ? (strong / cards.length) * 100 : 0;
    const isMastered = recent.length >= 4 && quizAcc >= 85 && cardStrongPct >= 70;
    return {
      pct: Math.min(100, pct),
      cardsStrong: strong,
      cardsTotal: cards.length,
      cardStrongPct: Math.round(cardStrongPct),
      quizAcc: Math.round(quizAcc),
      quizCount: chAttempts.length,
      isMastered
    };
  }

  function getReadiness() {
    if (!MKT.chapters.length) return 0;
    const chAvg = MKT.chapters.reduce((acc, c) => acc + getChapterMastery(c.no).pct, 0) / MKT.chapters.length;
    const eHist = (state.essays && state.essays.history) || [];
    const eAvg = eHist.length ? eHist.slice(-5).reduce((s, h) => s + (h.scorePct || 0), 0) / Math.min(5, eHist.length) : null;
    const mHist = (state.exams || []).filter(e => e.total10 != null);
    const mAvg = mHist.length ? mHist.slice(-3).reduce((s, e) => s + e.total10 * 10, 0) / Math.min(3, mHist.length) : null;
    if (eAvg === null && mAvg === null) return Math.round(chAvg);
    let w = 0.5, total = chAvg * 0.5;
    if (eAvg !== null) { w += 0.25; total += eAvg * 0.25; }
    if (mAvg !== null) { w += 0.25; total += mAvg * 0.25; }
    return Math.round(total / w);
  }

  function getWrongIds() {
    return Object.keys(state.quiz.wrongBook).filter(id => !state.quiz.wrongBook[id].resolved);
  }

  function addCustomCard(card) {
    const id = "u-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    const entry = Object.assign({ id, ch: 1, t: "qa", src: "user" }, card);
    state.customCards.push(entry);
    saveNow();
    return entry;
  }

  function recordQuizAttempt(q, ok, conf) {
    const now = Date.now();
    state.quiz.attempts.push({ id: q.id, ch: q.ch, lvl: q.lvl, ok: !!ok, conf: conf || "mid", at: now });
    if (state.quiz.attempts.length > 600) state.quiz.attempts = state.quiz.attempts.slice(-600);

    const wb = state.quiz.wrongBook;
    if (!ok) {
      const prev = wb[q.id] || { count: 0, confWrongCount: 0, lastAt: 0, resolved: false };
      prev.count += 1;
      if (conf === "high") prev.confWrongCount += 1;
      prev.lastAt = now;
      prev.resolved = false;
      wb[q.id] = prev;
      addXP(2);
    } else {
      if (wb[q.id] && !wb[q.id].resolved) {
        wb[q.id].resolved = true;
        wb[q.id].resolvedAt = now;
      }
      addXP(conf === "high" ? 10 : 7);
    }
    saveNow();
  }

  function getHoursUntilExam() {
    const target = new Date(state.settings.examAt || "2026-12-24T08:00").getTime();
    const diffH = (target - Date.now()) / 3600000;
    return Math.max(0.5, diffH);
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(text) {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object") throw new Error("JSON không hợp lệ");
    state = mergeDeep(defaultState(), parsed);
    saveNow();
    return state;
  }

  function resetAll() {
    state = defaultState();
    try { localStorage.removeItem(KEY); } catch (e) {}
    return state;
  }

  load();

  App.Store = {
    KEY,
    get: () => state,
    save,
    saveNow,
    todayStr,
    addXP,
    getChapterState,
    getAllCards,
    getChapterMastery,
    getReadiness,
    getWrongIds,
    addCustomCard,
    recordQuizAttempt,
    getHoursUntilExam,
    exportJSON,
    importJSON,
    resetAll
  };
})(window.App);
