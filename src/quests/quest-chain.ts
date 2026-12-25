// Main quest chain: pick tea -> deliver to town -> recover props -> light lanterns.
import { TEA_LEAVES, PROPS, LANTERNS, TEA_SHOP, STAGE_RETURN } from "./objectives";
export const QUESTS = [
  { title: "第一章 · 采春茶",   obj: "去大苏山茶园，采 5 篓春茶",       hint: "沿西北山路走，小地图金星指路" },
  { title: "第二章 · 送茶进城", obj: "把春茶送到光山县城茶铺",         hint: "茶铺在县城广场东侧" },
  { title: "第三章 · 找回行头", obj: "帮花鼓戏班找回 3 件道具，再回戏台", hint: "鼓槌在湖边，戏扇在司马光祠，头面在净居寺" },
  { title: "第四章 · 点亮福灯", obj: "夜幕降临，点亮 8 盏福灯迎新年",   hint: "走到灯下即可点亮" },
];
export class QuestChain {
  tea = 0; props = 0; lit = 0;
  teaTaken = TEA_LEAVES.map(() => false);
  propTaken = PROPS.map(() => false);
  lanternLit = LANTERNS.map(() => false);
  update(p: { x: number; y: number }, state: { stage: number; won: boolean }) {
    const near = (x: number, y: number, r: number) => Math.hypot(p.x - x, p.y - y) < r;
    if (state.stage === 0) TEA_LEAVES.forEach((L, i) => {
      if (!this.teaTaken[i] && near(L[0], L[1], 62)) {
        this.teaTaken[i] = true; if (++this.tea >= 5) state.stage = 1; } });
    else if (state.stage === 1 && near(TEA_SHOP.x, TEA_SHOP.y, 95)) state.stage = 2;
    else if (state.stage === 2) {
      PROPS.forEach((pr, i) => { if (!this.propTaken[i] && near(pr.x, pr.y, 62)) {
        this.propTaken[i] = true; this.props++; } });
      if (this.props >= 3 && near(STAGE_RETURN.x, STAGE_RETURN.y, 120)) state.stage = 3;
    } else if (state.stage === 3) LANTERNS.forEach((L, i) => {
      if (!this.lanternLit[i] && near(L[0], L[1], 70)) {
        this.lanternLit[i] = true;
        if (++this.lit >= 8) { state.stage = 4; state.won = true; } } });
  }
  progress(stage: number): string {
    return ["春茶 " + this.tea + " / 5", "送茶进城",
      "道具 " + this.props + " / 3" + (this.props >= 3 ? " · 回戏台" : ""),
      "福灯 " + this.lit + " / 8"][stage] || "主线完成";
  }
}
