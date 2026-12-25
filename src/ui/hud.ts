// HUD: quest log panel, region pill, controls hint, toasts and edge quest marker.
import { QUESTS } from "../quests/quest-chain";
export interface Toast { msg: string; sub: string; until: number; }
export class Toasts {
  items: Toast[] = [];
  push(msg: string, sub: string, now: number) {
    this.items.push({ msg, sub, until: now + 4.2 });
    if (this.items.length > 3) this.items.shift();
  }
  active(now: number): Toast[] {
    this.items = this.items.filter(t => t.until > now);
    return this.items;
  }
}
export function questPanelText(stage: number) {
  return stage < 4 ? QUESTS[stage]
    : { title: "🏮 主线完成 · 自由探索", obj: "集齐地标图鉴，逛遍光山", hint: "" };
}
export const CONTROLS_HINT =
  "WASD / 方向键 / 点击移动 · Shift 疾跑 · N 昼夜 · C 图鉴";
// The quest marker is clamped into a margin rect below the quest panel so it
// is always on screen, with label + distance in metres (world units / 6).
export function clampMarker(sx: number, sy: number, w: number, h: number) {
  return [Math.max(64, Math.min(w - 64, sx)),
          Math.max(156, Math.min(h - 64, sy))] as const;
}
