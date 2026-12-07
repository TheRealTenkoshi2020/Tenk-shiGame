export class AudioBus {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  unlock() {
    if (!this.ctx) {
      const ctx = new AudioContext();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();
      this.musicGain.connect(master);
      this.sfxGain.connect(master);

      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const rain = ctx.createBufferSource();
      rain.buffer = buf;
      rain.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 700;
      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.16;
      rain.connect(filter);
      filter.connect(rainGain);
      rainGain.connect(this.musicGain);
      rain.start();

      const bed = ctx.createGain();
      bed.gain.value = 0.045;
      bed.connect(this.musicGain);
      for (const freq of [55, 82, 110]) {
        const osc = ctx.createOscillator();
        osc.type = freq === 82 ? "triangle" : "sine";
        osc.frequency.value = freq;
        osc.connect(bed);
        osc.start();
      }
    }
    void this.ctx.resume();
  }

  setVolumes(music: number, sfx: number) {
    if (!this.musicGain || !this.sfxGain) return;
    this.musicGain.gain.value = music;
    this.sfxGain.gain.value = sfx;
  }

  private tone(freq: number, dur: number, type: OscillatorType, gain: number, slide = 0) {
    if (!this.ctx || !this.sfxGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(48, freq + slide), t + dur);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(amp);
    amp.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  attack() {
    this.tone(210, 0.09, "square", 0.045, 160);
  }
  hit() {
    this.tone(130, 0.09, "sawtooth", 0.05, -70);
  }
  hurt() {
    this.tone(88, 0.18, "triangle", 0.06, -30);
  }
  dodge() {
    this.tone(480, 0.09, "sine", 0.035, 220);
  }
  pulse() {
    this.tone(680, 0.12, "sine", 0.04, -320);
  }
  chime() {
    this.tone(740, 0.18, "sine", 0.04, 80);
    this.tone(990, 0.22, "triangle", 0.02, 40);
  }
  guard() {
    this.tone(160, 0.08, "square", 0.03, 20);
  }
  manifest() {
    this.tone(220, 0.35, "sine", 0.05, 300);
    this.tone(440, 0.4, "triangle", 0.03, 120);
  }
}
