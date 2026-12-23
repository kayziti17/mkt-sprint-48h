/* srs.js — Compressed Leitner Spaced Repetition (48h sprint mode) */
window.App = window.App || {};

(function (App) {
  // Hours per Leitner box: 1 -> 10m, 2 -> 1h, 3 -> 5h, 4 -> 20h, 5 -> 40h
  const BOX_HOURS = { 0: 0, 1: 10 / 60, 2: 1, 3: 5, 4: 20, 5: 40 };

  function capHours() {
    return Math.max(0.25, App.Store.getHoursUntilExam() / 3);
  }

  function intervalLabel(box, grade) {
    const h = previewHours(box, grade);
    if (h < 1) return Math.max(1, Math.round(h * 60)) + " phút";
    return (h >= 10 ? Math.round(h) : Math.round(h * 10) / 10) + " giờ";
  }

  function previewHours(currentBox, grade) {
    let nextBox = currentBox || 0;
    let rawH = BOX_HOURS[1];
    if (grade === "again") {
      nextBox = 1;
      rawH = 10 / 60;
    } else if (grade === "hard") {
      nextBox = Math.max(1, currentBox || 1);
      rawH = Math.max(10 / 60, (BOX_HOURS[nextBox] || 1) * 0.5);
    } else if (grade === "good") {
      nextBox = Math.min(5, (currentBox || 0) + 1);
      rawH = BOX_HOURS[nextBox];
    } else if (grade === "easy") {
      nextBox = Math.min(5, (currentBox || 0) + 2);
      rawH = BOX_HOURS[nextBox];
    }
    return Math.min(rawH, capHours());
  }

  function getCardState(cardId) {
    const map = App.Store.get().cards;
    return map[cardId] || { box: 0, dueAt: 0, lapses: 0, lastSeen: 0, red: false };
  }

  function review(cardId, grade) {
    const store = App.Store;
    const state = store.get();
    const prev = getCardState(cardId);
    let box = prev.box;
    let lapses = prev.lapses || 0;

    if (grade === "again") {
      box = 1;
      lapses += 1;
      store.addXP(2);
    } else if (grade === "hard") {
      box = Math.max(1, prev.box || 1);
      store.addXP(4);
    } else if (grade === "good") {
      box = Math.min(5, (prev.box || 0) + 1);
      store.addXP(7);
    } else if (grade === "easy") {
      box = Math.min(5, (prev.box || 0) + 2);
      store.addXP(10);
    }

    const hours = previewHours(prev.box, grade);
    const now = Date.now();
    state.cards[cardId] = {
      box,
      dueAt: now + hours * 3600000,
      lapses,
      lastSeen: now,
      red: lapses >= 2
    };
    store.saveNow();
    return state.cards[cardId];
  }

  function getDueCards(limit) {
    const now = Date.now();
    const all = App.Store.getAllCards();
    const due = all.filter(c => {
      const s = App.Store.get().cards[c.id];
      return s && s.dueAt <= now;
    });
    // Red cards first, then oldest dueAt
    due.sort((a, b) => {
      const sa = getCardState(a.id), sb = getCardState(b.id);
      if (sa.red !== sb.red) return sa.red ? -1 : 1;
      return sa.dueAt - sb.dueAt;
    });
    return limit ? due.slice(0, limit) : due;
  }

  function getNewCards(limit) {
    const stateCards = App.Store.get().cards;
    const fresh = App.Store.getAllCards().filter(c => !stateCards[c.id]);
    return limit ? fresh.slice(0, limit) : fresh;
  }

  function getRedCards() {
    return App.Store.getAllCards().filter(c => getCardState(c.id).red);
  }

  function getDueCount() {
    return getDueCards().length;
  }

  App.SRS = { BOX_HOURS, getCardState, intervalLabel, review, getDueCards, getNewCards, getRedCards, getDueCount };
})(window.App);
