// Retro 16-bit Arcade Chiptune Web Audio Synthesizer (zero external assets required)
class ArcadeAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmMode = null;
    this.introTrack = new Audio('./assets/intro_music.m4a?v=33');
    this.introTrack.preload = 'auto';
    this.introTrack.volume = 0.78;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBgm();
      this.stopIntroMusic();
    } else {
      this.ensureContext();
      this.playClick();
      if (this.bgmMode) this.startBgm(this.bgmMode);
    }
    return this.enabled;
  }

  playIntroMusic() {
    if (!this.enabled || !this.introTrack) return;
    try {
      this.introTrack.pause();
      this.introTrack.currentTime = 0;
      const p = this.introTrack.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_e) {}
  }

  stopIntroMusic() {
    if (!this.introTrack) return;
    try {
      this.introTrack.pause();
      this.introTrack.currentTime = 0;
    } catch (_e) {}
  }

  tone(freq, dur, type = 'square', vol = 0.08, delay = 0, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  noise(dur, vol = 0.07, delay = 0, highpass = 600) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = highpass;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  playHover() {
    this.tone(680, 0.04, 'square', 0.035, 0, 820);
  }

  playClick() {
    this.tone(520, 0.055, 'square', 0.06, 0);
    this.tone(780, 0.08, 'square', 0.065, 0.045);
  }

  playStart() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.tone(n, 0.11, 'square', 0.075, i * 0.055));
    this.tone(1046.5, 0.24, 'triangle', 0.08, 0.22);
  }

  playChapterEnter() {
    const seq = [392, 523.25, 659.25, 783.99, 659.25, 1046.5];
    seq.forEach((n, i) => this.tone(n, 0.09, 'square', 0.07, i * 0.055));
  }

  playLocked() {
    this.tone(210, 0.09, 'sawtooth', 0.07, 0, 150);
    this.tone(155, 0.13, 'sawtooth', 0.07, 0.08, 110);
  }

  playSelectToggle(selected) {
    if (selected) {
      this.tone(587.33, 0.06, 'square', 0.065, 0);
      this.tone(880, 0.09, 'square', 0.075, 0.045);
    } else {
      this.tone(420, 0.06, 'triangle', 0.06, 0, 290);
      this.tone(260, 0.08, 'square', 0.045, 0.045, 190);
    }
  }

  playHit(hpLeft) {
    // Punchy beat-'em-up slap + hurt sound
    this.noise(0.09, 0.12, 0, 420);
    this.tone(240, 0.11, 'sawtooth', 0.1, 0, 75);
    this.tone(420, 0.08, 'square', 0.07, 0.03, 180);
    if (hpLeft === 0) {
      // Dramatic arcade K.O. tumble
      this.tone(360, 0.12, 'square', 0.085, 0.09, 240);
      this.tone(240, 0.14, 'square', 0.085, 0.2, 140);
      this.tone(150, 0.26, 'sawtooth', 0.08, 0.32, 62);
    } else if (hpLeft === 1) {
      // Low HP warning beep
      this.tone(880, 0.07, 'square', 0.05, 0.14);
    }
  }

  playBarRattle() {
    this.noise(0.05, 0.028, 0, 1800);
    this.tone(310, 0.045, 'triangle', 0.025, 0, 260);
  }

  playRpsBeat() {
    this.tone(440, 0.045, 'triangle', 0.035, 0, 520);
  }

  playRpsReveal() {
    this.tone(660, 0.06, 'square', 0.045, 0);
    this.tone(990, 0.09, 'square', 0.045, 0.05);
  }

  playHeal() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((n, i) => this.tone(n, 0.1, 'triangle', 0.075, i * 0.045));
  }

  playLightningZap() {
    this.ensureContext();
    this.noise(0.16, 0.16, 0, 2200);
    this.noise(0.28, 0.11, 0.04, 340);
    this.tone(1280, 0.06, 'sawtooth', 0.09, 0, 260);
    this.tone(860, 0.09, 'square', 0.07, 0.03, 140);
    this.tone(130, 0.28, 'triangle', 0.11, 0.05, 42);
  }

  playVortexSuck(idx = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const base = 540 + idx * 45;
    this.tone(base, 0.24, 'sine', 0.055, 0, 140);
    this.tone(base * 1.5, 0.18, 'triangle', 0.035, 0.03, 210);
  }

  playBlackHoleOpen() {
    this.ensureContext();
    this.noise(0.32, 0.08, 0, 320);
    this.tone(95, 0.55, 'sawtooth', 0.075, 0, 210);
    this.tone(180, 0.45, 'triangle', 0.065, 0.08, 420);
    this.tone(360, 0.3, 'sine', 0.04, 0.18, 680);
  }

  playVortexClose() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    this.noise(0.16, 0.07, 0, 900);
    this.tone(720, 0.26, 'sawtooth', 0.055, 0, 110);
  }

  playMenuReveal() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const chord = [261.63, 329.63, 392.0, 523.25];
    chord.forEach((n, i) => this.tone(n, 0.35, 'triangle', 0.045, i * 0.07));
  }

  playCardDeal() {
    const notes = [440, 554.37, 659.25, 783.99, 880];
    notes.forEach((n, i) => {
      this.noise(0.035, 0.04, i * 0.07, 1600);
      this.tone(n, 0.07, 'triangle', 0.055, i * 0.07);
    });
  }

  playCardFlip() {
    this.noise(0.045, 0.05, 0, 1900);
    this.tone(520, 0.06, 'square', 0.045, 0, 780);
  }

  playCardShuffle() {
    for (let i = 0; i < 4; i++) {
      this.noise(0.03, 0.045, i * 0.06, 1500);
      this.tone(360 + i * 55, 0.04, 'triangle', 0.04, i * 0.06);
    }
  }

  playCardReveal() {
    const seq = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    seq.forEach((n, i) => this.tone(n, 0.14, 'square', 0.065, i * 0.055));
    this.tone(1046.5, 0.28, 'triangle', 0.075, 0.26);
  }

  playRescueOpen() {
    // Padlock snap + iron gate swing + joyful freedom fanfare!
    this.noise(0.08, 0.09, 0, 1400);
    this.tone(880, 0.07, 'square', 0.06, 0, 1240);
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((n, i) => this.tone(n, 0.16, 'triangle', 0.08, 0.12 + i * 0.08));
  }

  playVictoryFanfare() {
    const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5, 1567.98];
    seq.forEach((n, i) => this.tone(n, 0.18, 'square', 0.065, i * 0.085));
  }

  playConstellationIgnite(stageLevel = 1) {
    // Slow, lush cosmic arpeggio matching the 6x-longer (~5.2s) Orion starlight awakening!
    const base = stageLevel >= 3
      ? [392, 493.88, 523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98]
      : stageLevel === 2
        ? [329.63, 440, 554.37, 659.25, 880, 1108.73, 1318.51]
        : [293.66, 392, 493.88, 587.33, 783.99, 987.77];
    base.forEach((f, i) => {
      const t0 = i * 0.36;
      this.tone(f, 0.85, 'triangle', 0.075, t0);
      this.tone(f * 2, 0.55, 'sine', 0.032, t0 + 0.06);
    });
  }

  startBgm(mode) {
    this.bgmMode = mode;
    this.stopBgm(false);
    if (!this.enabled) return;

    const menuBass = [130.8, 130.8, 155.56, 174.61, 130.8, 196.0, 174.61, 155.56];
    const menuLead = [523.25, 0, 622.25, 698.46, 783.99, 0, 698.46, 622.25];
    const ch1Bass  = [110.0, 110.0, 130.8, 146.8, 110.0, 164.8, 146.8, 130.8];
    const ch1Lead  = [440.0, 523.25, 0, 587.33, 659.25, 0, 587.33, 523.25];

    const tempoMs = mode === 'chapter1' ? 235 : 260;
    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const idx = this.bgmStep % 8;
      const bass = (mode === 'chapter1' ? ch1Bass : menuBass)[idx];
      const lead = (mode === 'chapter1' ? ch1Lead : menuLead)[idx];
      if (bass) this.tone(bass, 0.14, 'triangle', 0.028, 0);
      if (lead && this.bgmStep % 2 === 0) this.tone(lead, 0.1, 'square', 0.015, 0.02);
      this.bgmStep++;
    }, tempoMs);
  }

  stopBgm(clearMode = true) {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (clearMode) this.bgmMode = null;
  }
}

export const audio = new ArcadeAudio();
