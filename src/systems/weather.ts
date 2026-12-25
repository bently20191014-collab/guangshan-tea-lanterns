// Ambient weather: drifting clouds, cloud shadows, mountain mist and falling petals.
export interface Cloud { x: number; y: number; rx: number; }
export function clouds(t: number, camX: number, viewW: number): Cloud[] {
  const out: Cloud[] = [];
  for (let i = 0; i < 7; i++)
    out.push({ x: ((i * 331 + t * 7 - camX * 0.06) % (viewW + 320)) - 160,
               y: 26 + (i % 3) * 34 + ((i * 47) % 20), rx: 58 });
  return out;
}
export function cloudShadows(t: number, horizon: number, viewW: number) {
  return Array.from({ length: 5 }, (_, i) => ({
    x: ((i * 457 + t * 16) % (viewW + 420)) - 210,
    y: horizon + 90 + i * 95, rx: 150, ry: 34 }));
}
export function petals(t: number, viewW: number, viewH: number) {
  return Array.from({ length: 26 }, (_, i) => ({
    x: ((i * 173 + t * (14 + (i % 5) * 4)) % (viewW + 40)) - 20,
    y: (i * 97 + t * (9 + (i % 3) * 5)) % (viewH * 0.75),
    rot: t + i }));
}
export const MIST_ALPHA = 0.5; // band over the Dasu ranges and tea terraces
