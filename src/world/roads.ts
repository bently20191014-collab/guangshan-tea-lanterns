// Road network: polylines connecting every landmark into one traversable world.
export type Pt = [number, number];
export const ROADS: Pt[][] = [
  [[760, 820], [980, 1080], [1150, 1260]],                  // tea terraces -> Sima Guang
  [[1150, 1260], [1500, 1400], [2050, 1500]],               // Sima Guang -> opera stage
  [[2050, 1500], [2300, 1320], [2470, 1130]],               // stage -> Jingju Temple
  [[2470, 1130], [2720, 940], [2820, 820]],                 // temple -> Pobei Lake shore
  [[1800, 1980], [1930, 1760], [2050, 1500]],               // town -> stage
  [[1800, 1980], [1520, 1680], [1150, 1260]],               // town -> Sima Guang
  [[1800, 2240], [1800, 1980]],                             // south gate -> town plaza
  [[2050, 1500], [2350, 1700], [2680, 1900], [3050, 2050]], // east lane to rice paddies
];
export function distToSeg(px: number, py: number, [x1, y1]: Pt, [x2, y2]: Pt): number {
  const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L));
  return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t));
}
export function distToRoads(x: number, y: number): number {
  let m = Infinity;
  for (const r of ROADS) for (let i = 0; i < r.length - 1; i++)
    m = Math.min(m, distToSeg(x, y, r[i], r[i + 1]));
  return m;
}
