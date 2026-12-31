/* ============================================================
   audio.js — Procedural Web Audio API Joyful Sound Engine
   Zero external audio files; gracefully muted until enabled.
   ============================================================ */
(function (global) {
  "use strict";

  let ctx = null;
  let enabled = false;
  let noiseBuffer = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (!noiseBuffer && ctx) {
      const sr = ctx.sampleRate;
      noiseBuffer = ctx.createBuffer(1, sr * 1.2, sr);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctx;
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (enabled) {
      ensureContext();
      playChime(523.25, 0.25, 0.14);
      setTimeout(() => playChime(659.25, 0.3, 0.12), 70);
      setTimeout(() => playChime(783.99, 0.42, 0.14), 140);
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function playChime(freq, duration = 0.55, volume = 0.16, type = "triangle") {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const overtone = ac.createOscillator();
    const gain = ac.createGain();
    const overGain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    overGain.gain.setValueAtTime(0.0001, now);
    overGain.gain.exponentialRampToValueAtTime(volume * 0.26, now + 0.012);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  function playFireworkPop(big = false) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac || !noiseBuffer) return;

    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(big ? 620 : 980, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + (big ? 0.55 : 0.34));
    filter.Q.setValueAtTime(1.1, now);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(big ? 0.2 : 0.12, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (big ? 0.62 : 0.38));

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(now);
    src.stop(now + (big ? 0.66 : 0.42));

    // Tiny sparkling harmonic twinkle after burst
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const pick = scale[Math.floor(Math.random() * scale.length)];
    playChime(pick * (big ? 1 : 1.25), 0.32, 0.055, "sine");
  }

  function playConfetti() {
    if (!enabled) return;
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      setTimeout(() => playChime(f, 0.26, 0.075, "sine"), idx * 38);
    });
  }

  function playFortuneFanfare() {
    if (!enabled) return;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => {
      setTimeout(() => playChime(f, 0.68, 0.11, "triangle"), idx * 55);
    });
  }

  function playLaunchWhoosh() {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.36);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  function playSoftTick() {
    if (!enabled) return;
    playChime(920, 0.06, 0.04, "sine");
  }

  global.JoyAudio = {
    setEnabled,
    isEnabled,
    playChime,
    playFireworkPop,
    playConfetti,
    playFortuneFanfare,
    playLaunchWhoosh,
    playSoftTick,
  };
})(window);
