// Tiny WebAudio synth: collect plucks and a quest fanfare, no audio assets.
export class Synth {
  private ac: AudioContext | null = null;
  unlock() {
    if (!this.ac) { try { this.ac = new AudioContext(); } catch { /* no audio */ } }
    if (this.ac?.state === "suspended") void this.ac.resume();
  }
  pluck(freq: number, dur = 0.35) {
    if (!this.ac) return;
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = "triangle"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, this.ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ac.currentTime + dur);
    o.connect(g).connect(this.ac.destination);
    o.start(); o.stop(this.ac.currentTime + dur);
  }
  collect(step: number) { this.pluck(880 + step * 60); }
  fanfare() { [523, 659, 784, 1047].forEach((f, i) =>
    setTimeout(() => this.pluck(f, 0.5), i * 110)); }
}
