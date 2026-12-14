class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicEnabled = true;
    this.hapticsEnabled = true;
    this._bgmTimer = null;
    this._bgmStep = 0;
    this._unlocked = false;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stopMusic();
        } else if (this._unlocked) {
          this.startMusicIfAllowed();
        }
      });
    }
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._unlocked = true;
    return this.ctx;
  }

  unlockFromGesture() {
    this._unlocked = true;
    if (!this.muted && this.musicEnabled) {
      this.startMusicIfAllowed();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.stopMusic();
    } else if (this._unlocked && this.musicEnabled) {
      this.startMusicIfAllowed();
    }
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (!this.musicEnabled) {
      this.stopMusic();
    } else if (this._unlocked && !this.muted) {
      this.startMusicIfAllowed();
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

  startMusicIfAllowed() {
    if (this.muted || !this.musicEnabled || this._bgmTimer || typeof window === 'undefined') return;
    if (typeof document !== 'undefined' && document.hidden) return;

    // Gentle cozy marimba-style pentatonic loop (C4 major pentatonic)
    const melody = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0, 440.0, 392.0, 329.63, 293.66];
    const bass = [130.81, 0, 164.81, 0, 196.0, 0, 146.83, 0, 174.61, 0, 196.0, 0];

    const tick = () => {
      if (this.muted || !this.musicEnabled || (typeof document !== 'undefined' && document.hidden)) {
        this.stopMusic();
        return;
      }
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const idx = this._bgmStep % melody.length;
      const note = melody[idx];
      const sub = bass[idx];
      this._bgmStep++;

      if (note > 0) {
        this._playSoftNote(ctx, note, 0.34, 'sine', 0.018);
      }
      if (sub > 0) {
        this._playSoftNote(ctx, sub, 0.45, 'triangle', 0.012);
      }
    };

    this._bgmTimer = window.setInterval(tick, 520);
  }

  stopMusic() {
    if (this._bgmTimer && typeof window !== 'undefined') {
      window.clearInterval(this._bgmTimer);
      this._bgmTimer = null;
    }
  }

  _playSoftNote(ctx, freq, duration, type, volume) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTone(freq, duration = 0.08, type = 'sine', volume = 0.09, delay = 0, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.musicEnabled && !this._bgmTimer) {
      this.startMusicIfAllowed();
    }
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
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.vibrate(10);
    this.playTone(540, 0.055, 'triangle', 0.08);
  }

  playPop() {
    this.vibrate(16);
    this.playTone(390, 0.09, 'sine', 0.1, 0, 760);
  }

  playClink() {
    this.vibrate(12);
    this.playTone(1040, 0.11, 'triangle', 0.08, 0, 880);
  }

  playBuzz() {
    this.vibrate([32, 26, 32]);
    this.playTone(170, 0.14, 'sawtooth', 0.065, 0, 120);
    this.playTone(140, 0.16, 'sawtooth', 0.065, 0.11, 100);
  }

  playSpark() {
    this.vibrate(14);
    this.playTone(880, 0.09, 'square', 0.04, 0, 440);
  }

  playHint() {
    this.vibrate(18);
    this.playTone(660, 0.1, 'sine', 0.09);
    this.playTone(990, 0.16, 'sine', 0.09, 0.07);
  }

  playVictory() {
    this.vibrate([18, 35, 25, 35, 45]);
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.32, i % 2 === 0 ? 'triangle' : 'sine', 0.1, i * 0.065);
    });
  }
}

export const soundEngine = new SoundEngine();
