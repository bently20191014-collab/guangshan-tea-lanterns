// Day-night cycle with manual toggle (N) and a forced night for the lantern finale.
export class DayNight {
  time = 0.32;          // 0..1 across a 6-minute cycle
  night = 0;            // smoothed 0 (day) .. 1 (night)
  nightTarget = 0;
  toggle() { this.nightTarget = this.nightTarget > 0.5 ? 0 : 1; }
  update(dt: number, stage: number) {
    this.time = (this.time + dt / 360) % 1;
    const want = stage >= 3 ? 1 : this.nightTarget;
    this.night += (want - this.night) * (1 - Math.pow(0.01, dt));
  }
  get isNight() { return this.night > 0.5; }
  overlayAlpha() { return 0.40 * this.night; }   // deep-blue veil
  windowsLit() { return this.night > 0.35; }
}
