// Character rendering: the returning-home youth with straw hat and tea basket.
export interface PersonStyle { body: string; hat: "straw" | "cap" | "bun" | "none"; }
export const PLAYER_STYLE: PersonStyle = { body: "#1f8a70", hat: "straw" };
export const NPCS = [
  { x: 1860, y: 1960, name: "茶铺老板", body: "#b5542d", hat: "cap" },
  { x: 760,  y: 790,  name: "采茶阿婆", body: "#7a4a8c", hat: "straw" },
  { x: 2140, y: 1560, name: "花鼓演员", body: "#d6336c", hat: "bun" },
  { x: 2540, y: 1210, name: "净居寺僧人", body: "#c77b2a", hat: "none" },
  { x: 2780, y: 960,  name: "湖边渔翁", body: "#3a7ca5", hat: "straw" },
  { x: 1210, y: 1330, name: "祠堂先生", body: "#44546a", hat: "cap" },
  { x: 1720, y: 2040, name: "卖灯姑娘", body: "#e4572e", hat: "bun" },
] as const;
// drawPerson(ctx, proj, x, y, style, face, walkPhase, moving, isPlayer)
// is implemented in the inlined runtime (game/index.html) with the same
// proportions: shadow, swinging legs/arms, basket + red scarf for the player.
export const PERSON_HEIGHT = 84; // world units, head to feet incl. hat
