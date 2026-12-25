// Nature rendering palettes: trees, lake, tea terraces and meadow detail.
export const TREE_COLORS = {
  leaf:    ["#3f9e57", "#54b368", "#2e8a4a"],
  blossom: ["#ffb7c9", "#ff9fb6", "#ffd3de"],
  pine:    ["#2e7d4f", "#35945e"],
};
export const TEA_TERRACE_BANDS =
  ["#2e8a4a", "#3da35a", "#4fb466", "#63c473", "#7bd381", "#97e28d"];
export function lakeStops(night: number): [string, string] {
  return night > 0.5 ? ["#2c4a7c", "#1d3560"] : ["#7fd4f2", "#3fa8d8"];
}
export const FLOWER_COLORS = ["#ff8fab", "#ffd166", "#ffffff", "#c77dff"];
export const ROAD_EDGE = "#c9a86a", ROAD_SURFACE = "#ecd9ac";
export const PLAZA = "#e8d3a8";
