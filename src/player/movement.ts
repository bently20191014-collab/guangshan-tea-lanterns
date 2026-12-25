// Player movement: WASD/arrows or click-to-move, with run modifier and soft accel.
import { WORLD } from "../world/landmarks";
export interface Player { x: number; y: number; vx: number; vy: number;
  face: 1 | -1; moving: boolean; walk: number; target: { x: number; y: number } | null; }
export const WALK_SPEED = 265, RUN_SPEED = 430;
export function createPlayer(x: number, y: number): Player {
  return { x, y, vx: 0, vy: 0, face: 1, moving: false, walk: 0, target: null };
}
export function stepMovement(p: Player,
    input: { mx: number; my: number; run: boolean }, dt: number): void {
  let { mx, my } = input;
  if (mx || my) p.target = null;
  else if (p.target) {
    const dx = p.target.x - p.x, dy = p.target.y - p.y, d = Math.hypot(dx, dy);
    if (d < 14) p.target = null; else { mx = dx / d; my = dy / d; }
  }
  const sp = input.run ? RUN_SPEED : WALK_SPEED, m = Math.hypot(mx, my) || 1;
  const k = 1 - Math.pow(0.0001, dt);
  p.vx += (mx / m * sp * (mx || my ? 1 : 0) - p.vx) * k;
  p.vy += (my / m * sp * (mx || my ? 1 : 0) - p.vy) * k;
  p.x = Math.max(60, Math.min(WORLD.w - 60, p.x + p.vx * dt));
  p.y = Math.max(140, Math.min(WORLD.h - 60, p.y + p.vy * dt));
  p.moving = Math.hypot(p.vx, p.vy) > 24;
  if (p.moving) { p.walk += dt * Math.hypot(p.vx, p.vy) * 0.045;
    if (Math.abs(p.vx) > 18) p.face = p.vx > 0 ? 1 : -1; }
}
