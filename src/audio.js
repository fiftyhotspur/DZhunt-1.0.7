class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicMuted = false;
    this.ambienceMode = 'street'; // 'street' | 'karantika' | 'superette' | 'tabac' | 'cyber'
    this.ambienceRunning = false;
    this.ambienceGain = null;
    this.noiseFilter = null;
    this.noiseGain = null;
    this.musicTimer = null;
    this.noteStep = 0;
    this.feverMode = false;
    this.tauntUrls = [
      './assets/audio/taunt.ogg',
      './assets/audio/taunt2.mp3',
      './assets/audio/taunt3.mp3',
      './assets/audio/taunt4.mp3',
      './assets/audio/taunt5.mp3',
    ];
    this.tauntBuffers = [null, null, null, null, null];
    this.tauntUrl = this.tauntUrls[0];
    this.tauntLoading = false;
  }

  getTauntCount() {
    return this.tauntUrls.length;
  }

  _loadTauntBuffer() {
    if (!this.ctx || this.tauntLoading) return;
    this.tauntLoading = true;
    this.tauntUrls.forEach((url, idx) => {
      fetch(url)
        .then((r) => r.arrayBuffer())
        .then((ab) => this.ctx.decodeAudioData(ab))
        .then((decoded) => {
          this.tauntBuffers[idx] = decoded;
        })
        .catch(() => {});
    });
  }

  updateListener(pos, forward, up) {
    if (!this.ctx || !this.ctx.listener) return;
    const l = this.ctx.listener;
    if (l.positionX) {
      l.positionX.value = pos.x;
      l.positionY.value = pos.y;
      l.positionZ.value = pos.z;
      l.forwardX.value = forward.x;
      l.forwardY.value = forward.y;
      l.forwardZ.value = forward.z;
      l.upX.value = up.x;
      l.upY.value = up.y;
      l.upZ.value = up.z;
    } else if (l.setPosition && l.setOrientation) {
      l.setPosition(pos.x, pos.y, pos.z);
      l.setOrientation(forward.x, forward.y, forward.z, up.x, up.y, up.z);
    }
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.ambienceRunning) {
      this._startAmbience();
    }
    this._loadTauntBuffer();
  }

  toggleMute() {
    this.muted = !this.muted;
    this._syncAmbienceGain();
    return this.muted;
  }

  toggleMusic() {
    this.musicMuted = !this.musicMuted;
    this._syncAmbienceGain();
    return this.musicMuted;
  }

  _syncAmbienceGain() {
    if (this.ambienceGain && this.ctx) {
      const silent = this.muted || this.musicMuted;
      this.ambienceGain.gain.setTargetAtTime(
        silent ? 0 : 1,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  setAmbienceMode(mode) {
    this.ambienceMode =
      mode === 'karantika' ? 'karantika'
      : mode === 'superette' ? 'superette'
      : mode === 'tabac' ? 'tabac'
      : mode === 'cyber' ? 'cyber'
      : mode === 'billard' ? 'billard'
      : mode === 'jeux' ? 'jeux'
      : mode === 'hafaf' ? 'hafaf'
      : mode === 'ghaba' ? 'ghaba'
      : mode === 'swamp' ? 'swamp'
      : 'street';
    if (!this.ctx || !this.noiseFilter || !this.noiseGain) return;
    const now = this.ctx.currentTime;
    if (this.ambienceMode === 'karantika') {
      this.noiseFilter.type = 'bandpass';
      this.noiseFilter.frequency.setTargetAtTime(1450, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.8, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.018, now, 0.35);
    } else if (this.ambienceMode === 'superette') {
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(340, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(1.1, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.014, now, 0.35);
    } else if (this.ambienceMode === 'tabac') {
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(420, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.9, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.015, now, 0.35);
    } else if (this.ambienceMode === 'cyber') {
      this.noiseFilter.type = 'bandpass';
      this.noiseFilter.frequency.setTargetAtTime(280, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(1.2, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.02, now, 0.35);
    } else if (this.ambienceMode === 'billard') {
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(380, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.8, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.017, now, 0.35);
    } else if (this.ambienceMode === 'jeux') {
      this.noiseFilter.type = 'bandpass';
      this.noiseFilter.frequency.setTargetAtTime(320, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(1.0, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.019, now, 0.35);
    } else if (this.ambienceMode === 'hafaf') {
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(460, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.7, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.015, now, 0.35);
    } else if (this.ambienceMode === 'ghaba') {
      this.noiseFilter.type = 'bandpass';
      this.noiseFilter.frequency.setTargetAtTime(680, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.55, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.028, now, 0.35);
    } else if (this.ambienceMode === 'swamp') {
      // Low eerie marsh breeze / water hush
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(390, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.95, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.03, now, 0.35);
    } else {
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.setTargetAtTime(520, now, 0.35);
      this.noiseFilter.Q.setTargetAtTime(0.6, now, 0.35);
      this.noiseGain.gain.setTargetAtTime(0.024, now, 0.35);
    }
  }

  setFeverMode(active) {
    const next = Boolean(active);
    if (this.feverMode === next) return;
    this.feverMode = next;
    if (this.ambienceRunning) {
      this._restartMusicLoop();
    }
  }

  _restartMusicLoop() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    const streetNotes = [293.66, 311.13, 369.99, 392.0, 440.0, 392.0, 369.99, 311.13];
    const shopNotes = [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63];
    const interval = this.feverMode ? 480 : 920;

    this.musicTimer = setInterval(() => {
      if (this.muted || this.musicMuted || !this.ctx || this.ctx.state !== 'running') return;
      const scale = this.ambienceMode === 'karantika' ? shopNotes : streetNotes;
      const freq = scale[this.noteStep % scale.length];
      const isAccent = this.noteStep % 4 === 0;
      this.noteStep += 1;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = this.feverMode ? 'triangle' : this.ambienceMode === 'karantika' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(this.feverMode ? freq * 1.12 : freq, now);

      const peak = this.feverMode ? (isAccent ? 0.04 : 0.026) : (isAccent ? 0.028 : 0.017);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (this.feverMode ? 0.45 : 1.15));

      osc.connect(gain);
      gain.connect(this.ambienceGain);
      osc.start(now);
      osc.stop(now + (this.feverMode ? 0.48 : 1.2));
    }, interval);
  }

  _startAmbience() {
    if (!this.ctx || this.ambienceRunning) return;
    this.ambienceRunning = true;

    const ctx = this.ctx;
    this.ambienceGain = ctx.createGain();
    this.ambienceGain.gain.value = (this.muted || this.musicMuted) ? 0 : 1;
    this.ambienceGain.connect(ctx.destination);

    // Subtle looping soft noise bed (breeze / fountain on street, gentle sizzle in Karantika Shop)
    const bufLen = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.8;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = buf;
    noiseSrc.loop = true;

    this.noiseFilter = ctx.createBiquadFilter();
    this.noiseGain = ctx.createGain();
    this.noiseGain.gain.value = 0.0;

    noiseSrc.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.ambienceGain);
    noiseSrc.start();

    this.setAmbienceMode(this.ambienceMode);
    this._restartMusicLoop();
  }

  _ready() {
    if (this.muted) return null;
    this.unlock();
    return this.ctx;
  }

  _tone(freq, endFreq, duration, type = 'sine', gainVal = 0.14, delay = 0) {
    const ctx = this._ready();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this._tone(640, 420, 0.055, 'triangle', 0.08);
  }

  disguise() {
    this._tone(260, 620, 0.13, 'sine', 0.14);
    this._tone(520, 880, 0.11, 'triangle', 0.1, 0.05);
  }

  lock(isLocked) {
    if (isLocked) {
      this._tone(480, 320, 0.07, 'square', 0.06);
    } else {
      this._tone(340, 560, 0.07, 'triangle', 0.07);
    }
  }

  jump() {
    this._tone(170, 340, 0.11, 'sine', 0.08);
  }

  shoot() {
    const ctx = this._ready();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Crisp gunpowder crack (bandpass-filtered white noise burst)
    const bufLen = Math.floor(ctx.sampleRate * 0.22);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.18);
    filter.Q.value = 0.9;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.42, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // 2. Punchy rifle bass thump
    this._tone(190, 52, 0.16, 'triangle', 0.28, 0);
    // 3. Subtle metallic bolt snap echo
    this._tone(980, 620, 0.045, 'square', 0.045, 0.09);
  }

  miss() {
    this._tone(160, 95, 0.13, 'triangle', 0.11);
  }

  tag() {
    this._tone(440, 880, 0.12, 'triangle', 0.16);
    this._tone(660, 1175, 0.16, 'sine', 0.14, 0.08);
    this._tone(880, 1320, 0.22, 'sine', 0.12, 0.16);
  }

  tick() {
    this._tone(780, 740, 0.05, 'sine', 0.07);
  }

  huntStart() {
    if (this.muted) return;
    try {
      const clip = new Audio('./assets/audio/hunt_start.mp3');
      clip.volume = 0.9;
      clip.play().catch(() => this._synthHuntStart());
    } catch {
      this._synthHuntStart();
    }
  }

  _synthHuntStart() {
    this._tone(330, 330, 0.16, 'sawtooth', 0.09, 0);
    this._tone(440, 440, 0.16, 'sawtooth', 0.09, 0.15);
    this._tone(554.37, 554.37, 0.34, 'triangle', 0.14, 0.3);
  }

  roundWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, n, 0.22, 'triangle', 0.12, i * 0.1));
  }

  roundLose() {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((n, i) => this._tone(n, n * 0.96, 0.24, 'sine', 0.11, i * 0.11));
  }

  hunterLose() {
    if (this.muted) return;
    try {
      const clip = new Audio('./assets/audio/hunter_lose.mp3');
      clip.volume = 0.9;
      clip.play().catch(() => this.roundLose());
    } catch {
      this.roundLose();
    }
  }

  hunterWin() {
    if (this.muted) return;
    try {
      const clip = new Audio('./assets/audio/hunter_win.mp3');
      clip.volume = 0.9;
      clip.play().catch(() => this.roundWin());
    } catch {
      this.roundWin();
    }
  }

  pickRandomTauntIndex(disableRude = false) {
    const start = disableRude && this.tauntUrls.length > 1 ? 1 : 0;
    return start + Math.floor(Math.random() * (this.tauntUrls.length - start));
  }

  whistle(worldPos = null, tauntIdx = null) {
    if (this.muted) return;
    this.unlock();

    const idx = typeof tauntIdx === 'number'
      ? Math.abs(tauntIdx) % this.tauntUrls.length
      : Math.floor(Math.random() * this.tauntUrls.length);
    const chosenBuf = this.tauntBuffers[idx];
    const chosenUrl = this.tauntUrls[idx];

    // True 3D spatial (proximity + left/right directional) taunt audio via PannerNode!
    if (this.ctx && chosenBuf) {
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = chosenBuf;

        const gain = this.ctx.createGain();
        gain.gain.value = 1.0;

        if (worldPos && this.ctx.createPanner) {
          const panner = this.ctx.createPanner();
          panner.panningModel = 'HRTF';
          panner.distanceModel = 'exponential';
          panner.refDistance = 3.2;
          panner.maxDistance = 42;
          panner.rolloffFactor = 1.45;
          if (panner.positionX) {
            panner.positionX.value = worldPos.x;
            panner.positionY.value = worldPos.y + 0.7;
            panner.positionZ.value = worldPos.z;
          } else if (panner.setPosition) {
            panner.setPosition(worldPos.x, worldPos.y + 0.7, worldPos.z);
          }
          src.connect(panner);
          panner.connect(gain);
        } else {
          src.connect(gain);
        }

        gain.connect(this.ctx.destination);
        src.start();
        return;
      } catch {
        // fall through to HTMLAudio fallback
      }
    }

    try {
      const clip = new Audio(chosenUrl);
      clip.volume = 0.85;
      clip.play().catch(() => this._synthWhistle());
    } catch {
      this._synthWhistle();
    }
  }

  _synthWhistle() {
    // Fallback playful two-note whistle
    this._tone(980, 1420, 0.14, 'sine', 0.13, 0);
    this._tone(1420, 1180, 0.12, 'sine', 0.12, 0.14);
    this._tone(1180, 1660, 0.22, 'sine', 0.14, 0.26);
  }

  hurt() {
    this._tone(140, 62, 0.18, 'sawtooth', 0.12, 0);
  }

  death() {
    // Dramatic impact boom + descending "eliminated" chime
    this._tone(160, 42, 0.42, 'sawtooth', 0.16, 0);
    this._tone(95, 36, 0.55, 'triangle', 0.18, 0.04);
    this._tone(523.25, 493.88, 0.16, 'triangle', 0.11, 0.16);
    this._tone(440.0, 392.0, 0.18, 'triangle', 0.11, 0.32);
    this._tone(349.23, 261.63, 0.44, 'sine', 0.13, 0.5);
  }

  finalKill() {
    // Cinematic slow-motion bass drop + dramatic riser ring
    this._tone(130, 32, 1.35, 'sawtooth', 0.22, 0);
    this._tone(80, 28, 1.5, 'sine', 0.25, 0.04);
    this._tone(659.25, 523.25, 0.45, 'triangle', 0.12, 0.22);
    this._tone(523.25, 392.0, 0.9, 'sine', 0.14, 0.65);
  }

  step() {
    this._tone(110 + Math.random() * 25, 65, 0.045, 'triangle', 0.032);
  }
}

export const sfx = new SoundFX();
