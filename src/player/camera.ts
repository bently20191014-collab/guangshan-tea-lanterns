// Camera: oblique 2.5D projection with a deadzone follow and lookahead.
import { WORLD } from "../world/landmarks";
export class Camera {
  x: number; y: number; scale = 1; w = 1280; h = 720;
  constructor(x: number, y: number) { this.x = x; this.y = y; }
  resize(w: number, h: number) {
    this.w = w; this.h = h;
    this.scale = Math.max(0.55, Math.min(1.25, Math.min(w / 1240, h / 700)));
  }
  horizonY(): number {
    return this.h * 0.30 - Math.max(-this.h * 0.05,
      Math.min(this.h * 0.10, (this.y - 1500) * 0.012));
  }
  proj(x: number, y: number): [number, number] {
    return [this.w / 2 + (x - this.x) * this.scale,
            this.h * 0.62 + (y - this.y) * this.scale * 0.55];
  }
  unproj(sx: number, sy: number): [number, number] {
    return [this.x + (sx - this.w / 2) / this.scale,
            this.y + (sy - this.h * 0.62) / (this.scale * 0.55)];
  }
  follow(p: { x: number; y: number; vx: number; vy: number }, dt: number) {
    const DZ = 175, k = 1 - Math.pow(0.001, dt);
    const tx = Math.max(this.x - DZ, Math.min(this.x + DZ, p.x + p.vx * 0.35));
    const ty = Math.max(this.y - DZ, Math.min(this.y + DZ, p.y + p.vy * 0.3));
    this.x += (Math.max(520, Math.min(WORLD.w - 520, tx)) - this.x) * k;
    this.y += (Math.max(470, Math.min(WORLD.h - 330, ty)) - this.y) * k;
  }
}
