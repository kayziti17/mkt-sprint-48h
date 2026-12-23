/* audio.js — Sóng âm thanh & nhạc không lời sôi nổi (100% offline Web Audio API + Canvas visualizer) */
window.App = window.App || {};

(function (App) {
  const UI = App.UI;

  // Midi note -> Hz
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  const TRACKS = {
    upbeat: {
      id: "upbeat", label: "⚡ Hào hứng", bpm: 122, desc: "Nhịp pop-synth tươi sáng, truyền năng lượng tích cực",
      chords: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]], // C G Am F
      bass: [36, 43, 45, 41],
      melody: [72, 0, 74, 76, 0, 79, 76, 0, 74, 0, 72, 69, 0, 72, 0, 0],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat:  [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      arpStyle: "bright"
    },
    sprint: {
      id: "sprint", label: "🚀 Tăng tốc", bpm: 128, desc: "House-focus giàu động lực cho làm đề & quiz nhanh",
      chords: [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]], // Am F C G
      bass: [45, 41, 36, 43],
      melody: [69, 0, 72, 0, 76, 0, 74, 72, 69, 0, 72, 76, 79, 0, 76, 0],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat:  [0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      arpStyle: "drive"
    },
    sunny: {
      id: "sunny", label: "☀ Nắng mai", bpm: 108, desc: "Giai điệu ấm áp, vui tươi, dễ tập trung học lâu",
      chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], // Fmaj7 Em7 Dm7 Cmaj7
      bass: [41, 40, 38, 36],
      melody: [72, 0, 0, 76, 0, 74, 0, 72, 69, 0, 72, 0, 0, 74, 0, 0],
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      hat:  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      arpStyle: "warm"
    },
    village: {
      id: "village", label: "🌾 Làng Việt", bpm: 76, desc: "Không gian sông nước, ngũ cung Việt (mô phỏng đàn tranh, sáo trúc, mõ tre)",
      chords: [[50, 57, 62], [53, 60, 65], [55, 62, 67], [57, 60, 64]], // D5 F5 G5 Am (ngũ cung Hò-Xự-Xang-Xê-Cống)
      bass: [38, 41, 43, 45],
      melody: [74, 0, 72, 69, 0, 67, 69, 0, 72, 0, 74, 0, 77, 74, 0, 69],
      kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      hat:  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      clap: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      arpStyle: "village"
    }
  };

  let ctx = null, masterGain = null, analyser = null, noiseBuf = null;
  let riverSrc = null, riverGain = null, riverLfo = null;
  let playing = false, open = false, step = 0, bar = 0, nextTime = 0, schedId = null, rafId = null;

  function prefs() {
    const s = App.Store.get().settings;
    if (!s.musicMode || !TRACKS[s.musicMode]) s.musicMode = "upbeat";
    if (typeof s.musicVol !== "number") s.musicVol = 0.45;
    return s;
  }

  function initCtx() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error("Trình duyệt không hỗ trợ Web Audio API");
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 4;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 5200;
    masterGain = ctx.createGain();
    masterGain.gain.value = prefs().musicVol * 0.55;
    analyser = ctx.createAnalyser();
    analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.78;

    lp.connect(comp); comp.connect(masterGain); masterGain.connect(analyser); analyser.connect(ctx.destination);

    // Pre-generate short white noise buffer for hats/claps
    const len = ctx.sampleRate * 0.25;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  function playKick(t, gainAmt) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(145, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gainAmt, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(g); g.connect(masterGain);
    o.start(t); o.stop(t + 0.26);
  }

  function playHat(t, bright) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = bright ? 6800 : 5200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(bright ? 0.13 : 0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    src.connect(hp); hp.connect(g); g.connect(masterGain);
    src.start(t); src.stop(t + 0.07);
  }

  function playClap(t) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    src.connect(bp); bp.connect(g); g.connect(masterGain);
    src.start(t); src.stop(t + 0.13);
  }

  function playTone(t, freq, dur, type, vol, cutoff) {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    f.type = "lowpass"; f.frequency.setValueAtTime(cutoff || 2400, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(400, (cutoff || 2400) * 0.45), t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f); f.connect(g); g.connect(masterGain);
    o.start(t); o.stop(t + dur + 0.02);
  }

  /* Vietnamese ancient-village soundscape helpers */
  function startRiver() {
    if (riverSrc || !ctx) return;
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const out = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025; // warm brown-ish water noise
      out[i] = last * 2.2;
    }
    riverSrc = ctx.createBufferSource();
    riverSrc.buffer = buf; riverSrc.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = 520; bp.Q.value = 0.6;
    riverGain = ctx.createGain();
    riverGain.gain.setValueAtTime(0.001, ctx.currentTime);
    riverGain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 1.1);
    // Gentle breeze swell
    riverLfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    riverLfo.frequency.value = 0.14; lfoGain.gain.value = 180;
    riverLfo.connect(lfoGain); lfoGain.connect(bp.frequency);
    riverSrc.connect(bp); bp.connect(riverGain); riverGain.connect(masterGain);
    riverSrc.start(); riverLfo.start();
  }

  function stopRiver() {
    if (!riverSrc) return;
    try {
      if (riverGain && ctx) {
        riverGain.gain.cancelScheduledValues(ctx.currentTime);
        riverGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      }
      const s = riverSrc, l = riverLfo;
      setTimeout(() => { try { s.stop(); l.stop(); } catch (_) {} }, 350);
    } catch (_) {}
    riverSrc = null; riverGain = null; riverLfo = null;
  }

  function playBambooPluck(t, freq, dur, vol, bend) {
    // Dan tranh-like gentle plucked string + harmonic sparkle
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o1.type = "triangle"; o2.type = "sine";
    if (bend) {
      o1.frequency.setValueAtTime(freq * 0.96, t);
      o1.frequency.exponentialRampToValueAtTime(freq, t + 0.09);
      o2.frequency.setValueAtTime(freq * 2 * 0.96, t);
      o2.frequency.exponentialRampToValueAtTime(freq * 2, t + 0.09);
    } else {
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 2, t);
    }
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(masterGain);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
  }

  function playWoodKnock(t) {
    // Soft mo tre / bamboo percussion
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(620, t);
    o.frequency.exponentialRampToValueAtTime(340, t + 0.05);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    o.connect(g); g.connect(masterGain);
    o.start(t); o.stop(t + 0.09);
  }

  function playBird(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    const base = 2400 + Math.random() * 600;
    o.frequency.setValueAtTime(base, t);
    o.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.07);
    o.frequency.exponentialRampToValueAtTime(base * 0.95, t + 0.14);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.025, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.16);
    o.connect(g); g.connect(masterGain);
    o.start(t); o.stop(t + 0.18);
  }

  function scheduleStep(tr, s, t, stepDur) {
    const ci = bar % tr.chords.length;
    const chord = tr.chords[ci];
    const bassNote = tr.bass[ci];

    // Special serene Vietnamese village soundscape mode
    if (tr.arpStyle === "village") {
      if (s === 0) playKick(t, 0.22); // soft distant drum
      if (s === 4 || s === 12) playWoodKnock(t); // gentle mo tre
      if (s === 0) chord.forEach(n => playTone(t, hz(n), stepDur * 15, "sine", 0.04, 1400)); // airy flute pad
      if (s === 0 || s === 6 || s === 10) {
        const pn = chord[(s + bar) % chord.length] + 12;
        playBambooPluck(t, hz(pn), stepDur * 6.5, 0.065, s === 6 && bar % 2 === 1);
      }
      const m = tr.melody[s];
      if (m && (bar % 2 === 0 || s % 4 === 0)) {
        playBambooPluck(t, hz(m), stepDur * 5.2, 0.078, s === 2 || s === 13);
      }
      if (s === 14 && bar % 3 === 1) playBird(t);
      return;
    }

    // Drums
    if (tr.kick[s]) playKick(t, tr.id === "sunny" ? 0.42 : 0.58);
    if (tr.hat[s]) playHat(t, s % 4 === 2);
    if (tr.clap[s]) playClap(t);

    // Warm chord stab / pad on step 0 & off-beat bounce
    if (s === 0) {
      chord.forEach(n => playTone(t, hz(n), stepDur * 14, tr.arpStyle === "warm" ? "sine" : "triangle", 0.065, 1900));
    } else if (tr.arpStyle === "bright" && (s === 6 || s === 12)) {
      chord.slice(0, 3).forEach(n => playTone(t, hz(n), stepDur * 2.4, "triangle", 0.05, 2200));
    }

    // Bouncy bassline
    if (s % 4 === 0) playTone(t, hz(bassNote), stepDur * 2.8, "sawtooth", 0.14, 520);
    else if (tr.arpStyle === "drive" && s % 2 === 0) playTone(t, hz(bassNote + 12), stepDur * 1.1, "triangle", 0.09, 900);
    else if (s === 10) playTone(t, hz(bassNote + 7), stepDur * 1.4, "triangle", 0.1, 780);

    // Sparkly upbeat arpeggio (no lyrics, keeps energy flowing)
    if (tr.arpStyle === "drive" || s % 2 === 0) {
      const arpNote = chord[s % chord.length] + (s % 8 >= 4 ? 12 : 0);
      playTone(t, hz(arpNote), stepDur * (tr.arpStyle === "warm" ? 2.5 : 1.3), "triangle", tr.arpStyle === "drive" ? 0.06 : 0.045, 3200);
    }

    // Catchy bright bell / marimba motif (bars 1 & 3 variation)
    const mNote = tr.melody[s];
    if (mNote && (bar % 2 === 1 || tr.id === "sunny")) {
      const shift = bar % 4 === 3 ? 2 : 0;
      playTone(t, hz(mNote + shift), stepDur * 2.8, "sine", 0.08, 4200);
    }
  }

  function scheduler() {
    if (!playing || !ctx) return;
    const tr = TRACKS[prefs().musicMode];
    const stepDur = 60 / tr.bpm / 4;
    while (nextTime < ctx.currentTime + 0.14) {
      scheduleStep(tr, step, nextTime, stepDur);
      nextTime += stepDur;
      step++;
      if (step >= 16) { step = 0; bar++; }
    }
    schedId = setTimeout(scheduler, 25);
  }

  function start() {
    try {
      initCtx();
      if (ctx.state === "suspended") ctx.resume();
    } catch (e) {
      UI.toast("Không khởi tạo được âm thanh: " + e.message);
      return;
    }
    playing = true;
    nextTime = ctx.currentTime + 0.05;
    if (prefs().musicMode === "village") startRiver(); else stopRiver();
    scheduler();
    updateButtons();
    startViz();
  }

  function stop() {
    playing = false;
    clearTimeout(schedId);
    stopRiver();
    updateButtons();
    startViz(); // draw resting wave once
  }

  function togglePlay() {
    if (playing) stop(); else start();
  }

  function setTrack(id) {
    if (!TRACKS[id]) return;
    prefs().musicMode = id;
    App.Store.saveNow();
    step = 0; bar = 0;
    if (playing) {
      nextTime = ctx.currentTime + 0.05;
      if (id === "village") startRiver(); else stopRiver();
    }
    renderPanel();
  }

  function setVolume(v) {
    const clamped = Math.max(0, Math.min(1, Number(v)));
    prefs().musicVol = clamped;
    App.Store.save();
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(clamped * 0.55, ctx.currentTime, 0.04);
    const lbl = document.getElementById("au-vol-lbl");
    if (lbl) lbl.textContent = Math.round(clamped * 100) + "%";
  }

  function drawViz() {
    const canvas = document.getElementById("au-canvas");
    if (!canvas) { rafId = null; return; }
    const c = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    c.clearRect(0, 0, w, h);

    const grad = c.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, "#5B4BFF");
    grad.addColorStop(0.55, "#12B886");
    grad.addColorStop(1, "#D7F34A");

    const bars = 28;
    const bw = w / bars;
    if (playing && analyser && !UI.isReducedMotion()) {
      const freq = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(freq);
      const time = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(time);

      for (let i = 0; i < bars; i++) {
        const idx = Math.floor((i / bars) * (freq.length * 0.72));
        const val = freq[idx] / 255;
        const bh = Math.max(4, val * (h - 10));
        c.fillStyle = grad;
        c.globalAlpha = 0.88;
        c.beginPath();
        c.roundRect ? c.roundRect(i * bw + 1.5, h - bh, bw - 3, bh, 3) : c.rect(i * bw + 1.5, h - bh, bw - 3, bh);
        c.fill();
      }
      // Subtle glowing waveform ribbon
      c.globalAlpha = 0.75;
      c.strokeStyle = document.documentElement.dataset.theme === "dark" ? "#F4F4FB" : "#14142B";
      c.lineWidth = 1.6;
      c.beginPath();
      for (let i = 0; i < time.length; i++) {
        const x = (i / (time.length - 1)) * w;
        const y = h * 0.45 + ((time[i] - 128) / 128) * (h * 0.34);
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.globalAlpha = 1;
      rafId = requestAnimationFrame(drawViz);
    } else {
      // Calm resting wave bars
      for (let i = 0; i < bars; i++) {
        const bh = 6 + Math.sin(i * 0.55) * 3.5 + (playing ? 6 : 0);
        c.fillStyle = grad;
        c.globalAlpha = playing ? 0.65 : 0.32;
        c.fillRect(i * bw + 1.5, h - bh, bw - 3, bh);
      }
      c.globalAlpha = 1;
      rafId = null;
    }
  }

  function startViz() {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(drawViz);
  }

  function updateButtons() {
    const topBtn = document.getElementById("music-toggle");
    if (topBtn) {
      topBtn.classList.toggle("is-playing", playing);
      topBtn.setAttribute("aria-pressed", String(playing || open));
      topBtn.setAttribute("aria-label", playing ? "Đang phát sóng nhạc học — bấm để mở điều khiển" : "Mở sóng nhạc không lời sôi nổi");
    }
    const playBtn = document.getElementById("au-play");
    if (playBtn) playBtn.textContent = playing ? "⏸ Tạm dừng" : "▶ Bật sóng nhạc";
    const status = document.getElementById("au-status");
    if (status) status.textContent = playing ? "Đang phát · Không lời" : "Đang tắt";
  }

  function renderPanel() {
    const panel = document.getElementById("audio-panel");
    if (!panel || panel.hidden) return;
    const p = prefs();
    const tr = TRACKS[p.musicMode];
    panel.innerHTML = `<div class="stack" style="gap:10px">
      <div class="row-between">
        <div>
          <strong>🎧 Sóng nhạc học sôi nổi</strong>
          <div class="soft" style="font-size:0.74rem" id="au-status">${playing ? "Đang phát · Không lời" : "Đang tắt"}</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="au-close" aria-label="Đóng">✕</button>
      </div>
      <div class="au-viz-wrap">
        <canvas id="au-canvas" width="290" height="72" aria-label="Biểu đồ sóng âm thanh theo nhạc"></canvas>
      </div>
      <div class="row" style="gap:6px;display:grid;grid-template-columns:1fr 1fr">
        ${Object.values(TRACKS).map(t => `<button type="button" class="btn btn-sm ${p.musicMode === t.id ? "btn-primary" : ""}" data-tr="${t.id}" style="padding:6px 8px;font-size:0.78rem">${t.label}</button>`).join("")}
      </div>
      <div class="soft" style="font-size:0.78rem">${UI.esc(tr.bpm)} BPM · ${UI.esc(tr.desc)}</div>
      <div class="row-between" style="gap:10px;flex-wrap:nowrap">
        <span class="soft" style="font-size:0.78rem;white-space:nowrap">Âm lượng <strong id="au-vol-lbl">${Math.round(p.musicVol * 100)}%</strong></span>
        <input type="range" id="au-vol" min="0" max="1" step="0.05" value="${p.musicVol}" style="flex:1;accent-color:var(--primary)" aria-label="Âm lượng nhạc"/>
      </div>
      <button type="button" class="btn btn-primary" id="au-play" style="width:100%">${playing ? "⏸ Tạm dừng" : "▶ Bật sóng nhạc"}</button>
    </div>`;

    panel.querySelector("#au-close").addEventListener("click", () => { open = false; panel.hidden = true; updateButtons(); });
    panel.querySelector("#au-play").addEventListener("click", togglePlay);
    panel.querySelectorAll("[data-tr]").forEach(b => b.addEventListener("click", () => setTrack(b.dataset.tr)));
    panel.querySelector("#au-vol").addEventListener("input", e => setVolume(e.target.value));
    startViz();
  }

  function closePanel() {
    open = false;
    const panel = document.getElementById("audio-panel");
    if (panel) panel.hidden = true;
    updateButtons();
  }

  function mount() {
    if (document.getElementById("audio-panel")) return;
    const panel = document.createElement("div");
    panel.id = "audio-panel";
    panel.className = "audio-panel no-print";
    panel.hidden = true;
    document.body.appendChild(panel);

    const topBtn = document.getElementById("music-toggle");
    if (topBtn) {
      topBtn.innerHTML = `<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
      topBtn.addEventListener("click", () => {
        if (App.Voice && App.Voice.closePanel) App.Voice.closePanel();
        open = !open;
        panel.hidden = !open;
        if (open) renderPanel();
        updateButtons();
      });
    }
    updateButtons();
  }

  App.Audio = { mount, closePanel, togglePlay, start, stop, setTrack, setVolume, isPlaying: () => playing, TRACKS };
})(window.App);
