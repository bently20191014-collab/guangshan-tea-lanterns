// Terrain zones: meadow, rice paddies, lake basin and the tea-terrace hill.
import { LM } from "./landmarks";
export interface Paddy { x: number; y: number; w: number; h: number; water: boolean; }
export const PADDIES: Paddy[] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
  PADDIES.push({ x: 2620 + c * 215, y: 1980 + r * 165, w: 195, h: 145, water: (r + c) % 2 === 0 });
export const LAKE = { x: LM.lake.x, y: LM.lake.y, rx: 430, ry: 225 };
export const TEA_HILL = { x: LM.tea.x, y: LM.tea.y + 120, rx: 352, ry: 128, terraces: 6 };
export function inLake(x: number, y: number): boolean {
  const dx = (x - LAKE.x) / LAKE.rx, dy = (y - LAKE.y) / LAKE.ry;
  return dx * dx + dy * dy < 1;
}
export function groundColor(night: number): [string, string, string] {
  return night > 0.5 ? ["#2e5d43", "#27503a", "#1e4030"]
                     : ["#79c26a", "#5fae57", "#4c9a4e"];
}
