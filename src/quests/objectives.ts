// Objective placements: tea sparkles, lost opera props and the eight fortune lanterns.
export const TEA_LEAVES: [number, number][] =
  [[560, 560], [700, 480], [860, 560], [640, 700], [820, 720]];
export const PROPS = [
  { x: 2760, y: 900,  label: "花鼓鼓槌", icon: "🥁" },  // by Pobei Lake
  { x: 1230, y: 1160, label: "戏扇",     icon: "🪭" },  // at Sima Guang Memorial
  { x: 2380, y: 1010, label: "戏服头面", icon: "👑" },  // at Jingju Temple
];
export const LANTERNS: [number, number][] =
  [[1640, 1900], [1800, 1860], [1960, 1900], [1640, 2060],
   [1960, 2060], [1800, 2120], [1930, 1620], [2050, 1600]];
export const TEA_SHOP = { x: 1710, y: 1930 };
export const STAGE_RETURN = { x: 2050, y: 1540 };
export function currentTarget(stage: number, q: {
    teaTaken: boolean[]; propTaken: boolean[]; lanternLit: boolean[] }) {
  if (stage === 0) { const i = q.teaTaken.findIndex(t => !t);
    return i < 0 ? null : { x: TEA_LEAVES[i][0], y: TEA_LEAVES[i][1], label: "春茶" }; }
  if (stage === 1) return { ...TEA_SHOP, label: "县城茶铺" };
  if (stage === 2) { const i = q.propTaken.findIndex(t => !t);
    return i < 0 ? { ...STAGE_RETURN, label: "回花鼓戏台" }
                 : { x: PROPS[i].x, y: PROPS[i].y, label: PROPS[i].label }; }
  if (stage === 3) { const i = q.lanternLit.findIndex(t => !t);
    return i < 0 ? null : { x: LANTERNS[i][0], y: LANTERNS[i][1], label: "福灯" }; }
  return null;
}
