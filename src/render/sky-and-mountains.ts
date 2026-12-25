// Sky and horizon: gradient, sun/moon, stars and three parallax Dasu ranges.
export interface RangeLayer { base: number; amp: number; color: string; par: number; seed: number; }
export function rangeLayers(horizon: number, night: number): RangeLayer[] {
  const n = night > 0.5;
  return [
    { base: horizon + 6,  amp: horizon * 0.74, color: n ? "#33406e" : "#74b3c6", par: 0.05, seed: 3 },
    { base: horizon + 14, amp: horizon * 0.56, color: n ? "#27335c" : "#48997a", par: 0.10, seed: 7 },
    { base: horizon + 26, amp: horizon * 0.38, color: n ? "#1d2749" : "#3d8a63", par: 0.16, seed: 11 },
  ];
}
export function ridgeY(layer: RangeLayer, screenX: number, camX: number): number {
  const wx = screenX + camX * layer.par;
  return layer.base
    - Math.abs(Math.sin(wx * 0.004 + layer.seed)) * layer.amp
    - Math.abs(Math.sin(wx * 0.013 + layer.seed * 2)) * layer.amp * 0.35;
}
export function skyStops(night: number): [string, string, string] {
  return night > 0.5 ? ["#16224d", "#2b3a6e", "#4a4470"]
                     : ["#6ec1ee", "#bfe6f7", "#fdf0d0"];
}
