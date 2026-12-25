// Minimap: whole-world overview with roads, landmark labels, player and quest star.
import { WORLD, LANDMARKS, LM } from "../world/landmarks";
import { ROADS } from "../world/roads";
export interface MinimapLayout { mx: number; my: number; mw: number; mh: number; }
export function minimapLayout(viewW: number): MinimapLayout {
  const mw = Math.min(252, viewW * 0.26);
  return { mx: viewW - mw - 16, my: 16, mw, mh: mw * WORLD.h / WORLD.w };
}
export function worldToMinimap(l: MinimapLayout, x: number, y: number): [number, number] {
  return [l.mx + x / WORLD.w * l.mw, l.my + y / WORLD.h * l.mh];
}
// Drawing order in the runtime: parchment frame, meadow gradient, lake + tea
// hill + town blobs, cream roads, landmark dots with Chinese labels, pulsing
// gold quest star (always visible), red player dot with halo.
export const MINIMAP_BLOBS = [
  { at: LM.lake, rx: 430, ry: 225, color: "#6fc3e8" },
  { at: LM.tea,  rx: 330, ry: 240, color: "#3d8a52" },
  { at: LM.town, rx: 360, ry: 300, color: "#ecd9ac" },
];
export { LANDMARKS, ROADS };
