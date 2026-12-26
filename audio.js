// Retro 16-bit Arcade Chiptune Web Audio Synthesizer (zero external assets required)
class ArcadeAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmMode = null;
    this.introTrack = new Audio('./assets/intro_music.m4a?v=34');
    this.introTrack.preload = 'auto';
    this.introTrack.volume = 0.78;
    this.npcVoiceTrack = new Audio('./assets/npc_danh_chot_intro.mp3?v=140');
    this.npcVoiceTrack.preload = 'auto';
    this.npcVoiceTrack.volume = 0.96;
    this.npcVoicePlaying = false;
    this.npcVoiceTrack.addEventListener('ended', () => { this.npcVoicePlaying = false; });
    this.npcVoiceTrack.addEventListener('pause', () => { this.npcVoicePlaying = false; });

    this.stage1NpcVoiceTrack = new Audio('./assets/npc_stage1_intro.mp3?v=140');
    this.stage1NpcVoiceTrack.preload = 'auto';
    this.stage1NpcVoiceTrack.volume = 0.96;
    this.stage1GoddessVoiceTrack = new Audio('./assets/npc_giang_leu_nhi_stage1.mp3?v=140');
    this.stage1GoddessVoiceTrack.preload = 'auto';
    this.stage1GoddessVoiceTrack.volume = 0.98;
    this.stage1GoddessOutro1Track = new Audio('./assets/npc_giang_leu_nhi_outro1.mp3?v=140');
    this.stage1GoddessOutro1Track.preload = 'auto';
    this.stage1GoddessOutro1Track.volume = 0.98;
    this.stage1GoddessOutro2Track = new Audio('./assets/npc_giang_leu_nhi_outro2.mp3?v=140');
    this.stage1GoddessOutro2Track.preload = 'auto';
    this.stage1GoddessOutro2Track.volume = 0.98;
    this.stage1NpcOutroTrack = new Audio('./assets/npc_stage1_outro.mp3?v=140');
    this.stage1NpcOutroTrack.preload = 'auto';
    this.stage1NpcOutroTrack.volume = 0.96;
    this.stage2Intro1Track = new Audio('./assets/npc_stage2_intro1.mp3?v=140');
    this.stage2Intro1Track.preload = 'auto';
    this.stage2Intro1Track.volume = 0.96;
    this.stage2TribalTrack = new Audio('./assets/npc_tribal_woman_gibberish.mp3?v=140');
    this.stage2TribalTrack.preload = 'auto';
    this.stage2TribalTrack.volume = 0.96;
    this.stage2Intro2Track = new Audio('./assets/npc_stage2_intro2.mp3?v=140');
    this.stage2Intro2Track.preload = 'auto';
    this.stage2Intro2Track.volume = 0.96;
    this.stage2NpcOutroTrack = new Audio('./assets/npc_stage2_outro.mp3?v=140');
    this.stage2NpcOutroTrack.preload = 'auto';
    this.stage2NpcOutroTrack.volume = 0.96;
    this.stage2Outro1Track = new Audio('./assets/npc_stage2_outro1.mp3?v=143');
    this.stage2Outro1Track.preload = 'auto';
    this.stage2Outro1Track.volume = 0.96;
    this.stage2TribalVnTrack = new Audio('./assets/npc_tribal_woman_vn.mp3?v=143');
    this.stage2TribalVnTrack.preload = 'auto';
    this.stage2TribalVnTrack.volume = 0.96;
    this.stage2Outro2Track = new Audio('./assets/npc_stage2_outro2.mp3?v=143');
    this.stage2Outro2Track.preload = 'auto';
    this.stage2Outro2Track.volume = 0.96;
    this.stage3TeamLineTrack = new Audio('./assets/npc_stage3_team_line.mp3?v=140');
    this.stage3TeamLineTrack.preload = 'auto';
    this.stage3TeamLineTrack.volume = 0.96;
    this.stage3ShamanForgetTrack = new Audio('./assets/npc_stage3_shaman_forget.mp3?v=140');
    this.stage3ShamanForgetTrack.preload = 'auto';
    this.stage3ShamanForgetTrack.volume = 0.98;
    this.stage4TeamLineTrack = new Audio('./assets/npc_stage4_team_line.mp3?v=140');
    this.stage4TeamLineTrack.preload = 'auto';
    this.stage4TeamLineTrack.volume = 0.96;
    this.stage3NpcOutroTrack = new Audio('./assets/npc_stage3_outro.mp3?v=140');
    this.stage3NpcOutroTrack.preload = 'auto';
    this.stage3NpcOutroTrack.volume = 0.96;
    this.stageNpcClips = {
      stage1_intro: this.stage1NpcVoiceTrack,
      stage1_goddess: this.stage1GoddessVoiceTrack,
      stage1_goddess_outro1: this.stage1GoddessOutro1Track,
      stage1_goddess_outro2: this.stage1GoddessOutro2Track,
      stage1_outro: this.stage1NpcOutroTrack,
      stage2_intro1: this.stage2Intro1Track,
      stage2_tribal: this.stage2TribalTrack,
      stage2_intro2: this.stage2Intro2Track,
      stage2_outro: this.stage2NpcOutroTrack,
      stage2_outro1: this.stage2Outro1Track,
      stage2_tribal_vn: this.stage2TribalVnTrack,
      stage2_outro2: this.stage2Outro2Track,
      stage3_team_line: this.stage3TeamLineTrack,
      stage3_shaman_forget: this.stage3ShamanForgetTrack,
      stage4_team_line: this.stage4TeamLineTrack,
      stage3_outro: this.stage3NpcOutroTrack,
    };
    this.activeStageNpcTrack = null;
    this.stage1NpcVoicePlaying = false;
    Object.values(this.stageNpcClips).forEach((trk) => {
      trk.addEventListener('ended', () => {
        if (this.activeStageNpcTrack === trk) this.stage1NpcVoicePlaying = false;
      });
      trk.addEventListener('pause', () => {
        if (this.activeStageNpcTrack === trk) this.stage1NpcVoicePlaying = false;
      });
    });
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
      this.stopNpcIntroVoice();
      this.stopStage1NpcVoice();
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

  playNpcIntroVoice() {
    if (!this.enabled || !this.npcVoiceTrack) return;
    try {
      this.stopBgm(false);
      this.npcVoiceTrack.pause();
      this.npcVoiceTrack.currentTime = 0;
      this.npcVoicePlaying = true;
      const p = this.npcVoiceTrack.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { this.npcVoicePlaying = false; });
      }
    } catch (_e) {
      this.npcVoicePlaying = false;
    }
  }

  stopNpcIntroVoice() {
    this.npcVoicePlaying = false;
    if (!this.npcVoiceTrack) return;
    try {
      this.npcVoiceTrack.pause();
      this.npcVoiceTrack.currentTime = 0;
    } catch (_e) {}
  }

  isNpcVoicePlaying() {
    return !!(this.npcVoicePlaying && this.npcVoiceTrack && !this.npcVoiceTrack.paused && !this.npcVoiceTrack.ended);
  }

  playNpcClip(key) {
    if (!this.enabled) return;
    const trk = this.stageNpcClips && this.stageNpcClips[key];
    if (!trk) return;
    try {
      this.stopBgm(false);
      this.stopNpcIntroVoice();
      this.stopStage1NpcVoice();
      this.activeStageNpcTrack = trk;
      trk.currentTime = 0;
      this.stage1NpcVoicePlaying = true;
      const p = trk.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { this.stage1NpcVoicePlaying = false; });
      }
    } catch (_e) {
      this.stage1NpcVoicePlaying = false;
    }
  }

  playStage1NpcVoice() {
    this.playNpcClip('stage1_intro');
  }

  stopStage1NpcVoice() {
    this.stage1NpcVoicePlaying = false;
    this.activeStageNpcTrack = null;
    if (!this.stageNpcClips) return;
    Object.values(this.stageNpcClips).forEach((trk) => {
      try {
        trk.pause();
        trk.currentTime = 0;
      } catch (_e) {}
    });
  }

  isStage1NpcVoicePlaying() {
    const trk = this.activeStageNpcTrack;
    return !!(this.stage1NpcVoicePlaying && trk && !trk.paused && !trk.ended);
  }

  playPokemonEvolveTick(isAlt = false, progress = 0) {
    this.ensureContext();
    const base = isAlt ? 659.25 : 493.88;
    const lift = 1 + progress * 0.42;
    this.tone(base * lift, 0.075, 'triangle', 0.065, 0);
    this.tone(base * lift * 1.5, 0.065, 'sine', 0.04, 0.02);
  }

  playItemGetFanfare() {
    this.ensureContext();
    // Classic retro RPG Item Get / Evolution Complete fanfare!
    const seq = [
      { f: 523.25, t: 0.00, d: 0.11 },
      { f: 659.25, t: 0.10, d: 0.11 },
      { f: 783.99, t: 0.20, d: 0.11 },
      { f: 1046.5, t: 0.31, d: 0.22 },
      { f: 880.00, t: 0.50, d: 0.12 },
      { f: 1046.5, t: 0.62, d: 0.48 },
    ];
    seq.forEach((n) => {
      this.tone(n.f, n.d, 'square', 0.065, n.t);
      this.tone(n.f * 0.5, n.d, 'triangle', 0.07, n.t);
    });
    this.tone(1318.5, 0.45, 'sine', 0.055, 0.62);
    this.tone(1567.98, 0.45, 'triangle', 0.05, 0.65);
  }

  playJeepDrive() {
    this.ensureContext();
    // Chunky retro engine rumble + off-road rev
    this.tone(72, 0.45, 'sawtooth', 0.06, 0, 128);
    this.tone(110, 0.55, 'triangle', 0.055, 0.35, 165);
    this.noise(0.55, 0.045, 0.1, 380);
    this.tone(145, 0.65, 'sawtooth', 0.05, 0.85, 86);
  }

  playJeepBrake() {
    this.ensureContext();
    // Dirt tire skid + suspension thud!
    this.noise(0.32, 0.095, 0, 950);
    this.tone(240, 0.24, 'sawtooth', 0.055, 0, 62);
    this.tone(95, 0.14, 'triangle', 0.08, 0.24, 46);
  }

  playGoddessSummon() {
    this.ensureContext();
    // Dramatic tribal thunder rumble + eerie mystical shimmer for Thần đảo Giàng Lếu Nhi!
    this.noise(0.45, 0.11, 0, 220);
    this.tone(118, 0.65, 'sawtooth', 0.065, 0, 52);
    this.tone(587.33, 0.22, 'sine', 0.055, 0.06, 880);
    this.tone(698.46, 0.28, 'triangle', 0.05, 0.14, 1046.5);
    this.tone(932.33, 0.42, 'sine', 0.045, 0.22, 622.25);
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

  playShieldBlock() {
    this.ensureContext();
    // Crisp Hi-Bit crystalline energy shield activation + lightning deflection chime
    this.tone(587.33, 0.12, 'triangle', 0.09, 0, 880);
    this.tone(880, 0.15, 'sine', 0.085, 0.04, 1318.5);
    this.tone(1174.66, 0.18, 'triangle', 0.08, 0.08, 1760);
    this.tone(1567.98, 0.24, 'sine', 0.07, 0.12);
    this.tone(2093.0, 0.28, 'triangle', 0.055, 0.16);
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
