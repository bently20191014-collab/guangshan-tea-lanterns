// Deterministic scatter of trees, flowers and grass (seeded, same world each load).
import { WORLD, LANDMARKS, LM } from "./landmarks";
import { distToRoads } from "./roads";
export function mulberry32(a: number) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export interface Tree { x: number; y: number; s: number; kind: "leaf" | "pine" | "blossom"; }
export function scatterTrees(count = 340): Tree[] {
  const rng = mulberry32(20261225), trees: Tree[] = [];
  let guard = 0;
  while (trees.length < count && guard++ < 6000) {
    const x = 80 + rng() * (WORLD.w - 160), y = 180 + rng() * (WORLD.h - 300);
    if (distToRoads(x, y) < 70) continue;
    if (Math.hypot(x - LM.lake.x, y - LM.lake.y) < 430) continue;
    if (Math.hypot(x - LM.tea.x, y - LM.tea.y) < 350) continue;
    if (Math.abs(x - LM.town.x) < 400 && Math.abs(y - LM.town.y) < 330) continue;
    if (LANDMARKS.some(l => Math.hypot(x - l.x, y - l.y) < 150)) continue;
    trees.push({ x, y, s: 0.75 + rng() * 0.7,
      kind: rng() < 0.16 ? "blossom" : rng() < 0.3 ? "pine" : "leaf" });
  }
  return trees;
}
