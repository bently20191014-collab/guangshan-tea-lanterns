// The six Guangshan landmarks and their world positions, names and codex blurbs.
export const WORLD = { w: 3600, h: 2600 };
export interface Landmark { id: string; name: string; en: string;
  x: number; y: number; r: number; icon: string; blurb: string; }
export const LANDMARKS: Landmark[] = [
  { id: "tea",    name: "大苏山茶园", en: "Dasu Tea Terraces",   x: 720,  y: 620,  r: 330, icon: "🍵", blurb: "光山绿茶，云雾里采春。" },
  { id: "lake",   name: "泼陂湖",     en: "Pobei Lake",          x: 2980, y: 720,  r: 330, icon: "🌊", blurb: "湖光山色，渔舟唱晚。" },
  { id: "temple", name: "净居寺",     en: "Jingju Temple",       x: 2470, y: 1130, r: 250, icon: "🛕", blurb: "同根三异树，千年古刹。" },
  { id: "sima",   name: "司马光祠",   en: "Sima Guang Memorial", x: 1150, y: 1260, r: 250, icon: "🏺", blurb: "砸缸救友，警枕书斋。" },
  { id: "stage",  name: "花鼓戏台",   en: "Huagu Opera Stage",   x: 2050, y: 1500, r: 250, icon: "🎭", blurb: "光山花鼓戏，锣鼓喧天。" },
  { id: "town",   name: "光山县城",   en: "Guangshan Town",      x: 1800, y: 1980, r: 360, icon: "🏮", blurb: "茶铺灯市，返乡的起点。" },
];
export const LM: Record<string, Landmark> = Object.fromEntries(LANDMARKS.map(l => [l.id, l]));
export function nearestLandmark(x: number, y: number): Landmark {
  return LANDMARKS.reduce((a, b) =>
    Math.hypot(x - a.x, y - a.y) < Math.hypot(x - b.x, y - b.y) ? a : b);
}
