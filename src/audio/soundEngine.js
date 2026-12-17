class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.musicEnabled = true;
    this.hapticsEnabled = true;
    this._bgmTimer = null;
    this._bgmStep = 0;
    this._mood = 'lobby';
    this._unlocked = false;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopMusic();
        } else if (this._unlocked && !this.muted && this.musicEnabled) {
          this.ensureContext();
          this.startMusicIfAllowed(true);
        }
      });
    }
  }

  isRunning() {
    return Boolean(this.ctx && this.ctx.state === 'running');
  }

  ensureContext() {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.005;
        comp.release.value = 0.12;
        comp.connect(this.ctx.destination);
        this.master = comp;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this._unlocked && !this.muted && this.musicEnabled && !this._bgmTimer) {
            this.startMusicIfAllowed(true);
          }
        })
        .catch(() => {});
    }
    return this.ctx;
  }

  unlockFromGesture() {
    this._unlocked = true;
    const ctx = this.ensureContext();
    if (!this.muted && this.musicEnabled) {
      this.startMusicIfAllowed(true);
    }
    return Boolean(ctx && ctx.state === 'running');
  }

  setMusicMood(mood = 'lobby') {
    const clean = ['lobby', 'play', 'duel'].includes(mood) ? mood : 'lobby';
    if (this._mood === clean) return;
    this._mood = clean;
    if (this._bgmTimer) {
      this.stopMusic();
      this.startMusicIfAllowed(false);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.stopMusic();
    } else if (this._unlocked) {
      this.ensureContext();
      if (this.musicEnabled) this.startMusicIfAllowed(true);
    }
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (!this.musicEnabled) {
      this.stopMusic();
    } else if (this._unlocked && !this.muted) {
      this.ensureContext();
      this.startMusicIfAllowed(true);
    }
  }

  setHapticsEnabled(enabled) {
    this.hapticsEnabled = Boolean(enabled);
  }

  vibrate(pattern) {
    if (!this.hapticsEnabled || typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate(pattern);
    } catch {}
  }

  startMusicIfAllowed(playImmediate = false) {
    if (this.muted || !this.musicEnabled || this._bgmTimer || typeof window === 'undefined') return;
    if (typeof document !== 'undefined' && document.hidden) return;

    // 3 lively royalty-free procedural grooves tailored by scene mood
    const grooves = {
      lobby: {
        stepMs: 380,
        lead: [523.25, 0, 659.25, 587.33, 523.25, 0, 392.0, 440.0, 523.25, 0, 659.25, 783.99, 659.25, 587.33, 440.0, 392.0],
        bass: [130.81, 0, 196.0, 0, 164.81, 0, 196.0, 0, 174.61, 0, 196.0, 0, 146.83, 0, 196.0, 0],
        leadVol: 0.048,
        bassVol: 0.045
      },
      play: {
        stepMs: 360,
        lead: [392.0, 523.25, 0, 659.25, 587.33, 523.25, 440.0, 0, 392.0, 493.88, 587.33, 0, 659.25, 587.33, 523.25, 0],
        bass: [130.81, 0, 130.81, 196.0, 146.83, 0, 146.83, 196.0, 164.81, 0, 164.81, 220.0, 146.83, 0, 196.0, 0],
        leadVol: 0.042,
        bassVol: 0.038
      },
      duel: {
        stepMs: 280,
        lead: [523.25, 659.25, 783.99, 0, 659.25, 783.99, 880.0, 0, 783.99, 659.25, 587.33, 659.25, 523.25, 0, 783.99, 0],
        bass: [130.81, 130.81, 196.0, 130.81, 146.83, 146.83, 220.0, 146.83, 164.81, 164.81, 246.94, 164.81, 196.0, 196.0, 293.66, 196.0],
        leadVol: 0.052,
        bassVol: 0.05
      }
    };

    const g = grooves[this._mood] || grooves.lobby;

    const tick = () => {
      if (this.muted || !this.musicEnabled || (typeof document !== 'undefined' && document.hidden)) {
        this.stopMusic();
        return;
      }
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const idx = this._bgmStep % g.lead.length;
      const note = g.lead[idx];
      const sub = g.bass[idx];
      this._bgmStep++;

      if (note > 0) {
        this._playSoftNote(ctx, note, 0.28, 'sine', g.leadVol);
        this._playSoftNote(ctx, note * 1.5, 0.16, 'triangle', g.leadVol * 0.22);
      }
      if (sub > 0) {
        this._playSoftNote(ctx, sub, 0.32, 'triangle', g.bassVol);
      }
      if (idx % 2 === 1) {
        this._playTickHat(ctx, idx % 4 === 3 ? 0.016 : 0.008);
      }
    };

    if (playImmediate) tick();
    this._bgmTimer = window.setInterval(tick, g.stepMs);
  }

  stopMusic() {
    if (this._bgmTimer && typeof window !== 'undefined') {
      window.clearInterval(this._bgmTimer);
      this._bgmTimer = null;
    }
  }

  _playSoftNote(ctx, freq, duration, type, volume) {
    const dest = this.master || ctx.destination;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _playTickHat(ctx, volume = 0.012) {
    const dest = this.master || ctx.destination;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(3200, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.03);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  playTone(freq, duration = 0.08, type = 'sine', volume = 0.1, delay = 0, slideTo = null) {
    this._unlocked = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.musicEnabled && !this._bgmTimer) {
      this.startMusicIfAllowed(false);
    }
    const dest = this.master || ctx.destination;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.vibrate(10);
    this.playTone(580, 0.055, 'triangle', 0.1);
  }

  playPop() {
    this.vibrate(16);
    this.playTone(420, 0.09, 'sine', 0.12, 0, 820);
  }

  playCoin() {
    this.vibrate([12, 20, 16]);
    this.playTone(1046.5, 0.09, 'sine', 0.11, 0);
    this.playTone(1318.5, 0.18, 'triangle', 0.11, 0.07);
  }

  playClink() {
    this.vibrate(12);
    this.playTone(1080, 0.11, 'triangle', 0.1, 0, 880);
  }

  playBuzz() {
    this.vibrate([32, 26, 32]);
    this.playTone(170, 0.14, 'sawtooth', 0.08, 0, 120);
    this.playTone(140, 0.16, 'sawtooth', 0.08, 0.11, 100);
  }

  playSpark() {
    this.vibrate(14);
    this.playTone(880, 0.09, 'square', 0.055, 0, 440);
  }

  playHint() {
    this.vibrate(18);
    this.playTone(660, 0.1, 'sine', 0.1);
    this.playTone(990, 0.16, 'sine', 0.1, 0.07);
  }

  playVictory() {
    this.vibrate([18, 35, 25, 35, 45]);
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.34, i % 2 === 0 ? 'triangle' : 'sine', 0.12, i * 0.062);
    });
  }

  playCombo(streak = 2) {
    const base = 523.25 * Math.pow(1.06, Math.min(8, streak));
    this.vibrate([14, 18, 22]);
    this.playTone(base, 0.16, 'triangle', 0.11, 0);
    this.playTone(base * 1.25, 0.22, 'sine', 0.11, 0.055);
  }
}

export const soundEngine = new SoundEngine();
if (typeof window !== 'undefined') {
  window.__cgSoundEngine = soundEngine;
}
