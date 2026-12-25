// Buildings: whitewashed town houses and shops with tiled roofs and shop signs.
export interface Building { x: number; y: number; w: number; h: number;
  roof: string; sign: string; }
export const BUILDINGS: Building[] = [
  { x: 1560, y: 1880, w: 120, h: 86, roof: "#5b6b7a", sign: "客栈" },
  { x: 1710, y: 1850, w: 110, h: 78, roof: "#8a4b3a", sign: "茶铺" },
  { x: 1880, y: 1850, w: 118, h: 92, roof: "#5b6b7a", sign: "书局" },
  { x: 2030, y: 1880, w: 108, h: 80, roof: "#7a5c3e", sign: "面馆" },
  { x: 1660, y: 2100, w: 112, h: 82, roof: "#5b6b7a", sign: "杂货" },
  { x: 1940, y: 2100, w: 112, h: 84, roof: "#8a4b3a", sign: "灯笼坊" },
  { x: 2240, y: 1620, w: 88,  h: 62, roof: "#7a5c3e", sign: "茶馆" },
  { x: 700,  y: 980,  w: 88,  h: 60, roof: "#8a4b3a", sign: "茶农家" },
  // plus unlabelled houses filling the town and village clusters (runtime list)
];
// Landmark structures drawn by dedicated routines in the runtime:
// Jingju Temple (golden double-eave hall, 5-storey pagoda, three-trees),
// Sima Guang Memorial (hall, the famous vat and stone, stele),
// Huagu opera stage (red curtain, performers, drums, bunting),
// town gate （光山县城 paifang) and the terraced tea hill with summit flag.
export const WALL = "#fff6e3", SIDE_WALL = "#d9c9a8", DOOR = "#7a4a2b";
export function windowColor(night: number): string {
  return night > 0.35 ? "#ffd166" : "#a8d4e8";
}
