class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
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
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  playTone(freq, duration = 0.08, type = 'sine', volume = 0.09, delay = 0, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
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
    this.playTone(540, 0.055, 'triangle', 0.08);
  }

  playPop() {
    this.playTone(390, 0.09, 'sine', 0.1, 0, 760);
  }

  playClink() {
    this.playTone(1040, 0.11, 'triangle', 0.08, 0, 880);
  }

  playBuzz() {
    this.playTone(170, 0.14, 'sawtooth', 0.065, 0, 120);
    this.playTone(140, 0.16, 'sawtooth', 0.065, 0.11, 100);
  }

  playSpark() {
    this.playTone(880, 0.09, 'square', 0.04, 0, 440);
  }

  playHint() {
    this.playTone(660, 0.1, 'sine', 0.09);
    this.playTone(990, 0.16, 'sine', 0.09, 0.07);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.32, i % 2 === 0 ? 'triangle' : 'sine', 0.1, i * 0.065);
    });
  }
}

export const soundEngine = new SoundEngine();
