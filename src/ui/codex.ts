// Landmark codex: six collectible entries unlocked by walking near each landmark.
import { LANDMARKS } from "../world/landmarks";
export function checkDiscovery(x: number, y: number,
    discovered: Record<string, boolean>): string[] {
  const fresh: string[] = [];
  for (const l of LANDMARKS)
    if (!discovered[l.id] && Math.hypot(x - l.x, y - l.y) < l.r) {
      discovered[l.id] = true; fresh.push(l.id);
    }
  return fresh;
}
export function codexCount(discovered: Record<string, boolean>): number {
  return Object.keys(discovered).length;
}
export const CODEX_TITLE = "光山地标图鉴";
export { LANDMARKS };
