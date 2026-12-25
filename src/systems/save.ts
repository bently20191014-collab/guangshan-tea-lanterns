// Local save: quest stage and codex discoveries in localStorage (best effort).
const KEY = "guangshan-save";
export interface SaveData { stage: number; discovered: Record<string, boolean>; }
export function save(data: SaveData): void {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* file:// */ }
}
export function load(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) as SaveData : null;
  } catch { return null; }
}
