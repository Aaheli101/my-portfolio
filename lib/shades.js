// electric indigo → neon fuchsia → lime, blended into 64 steps.
// [position, r, g, b]: pink to lime is kept short so very little orange shows.
const STOPS = [[0, 29, 29, 29], [0.5, 120, 120, 120], [1, 29, 29, 29]]; // black & white trial: carbon -> grey -> carbon
export const SHADES = Array.from({ length: 64 }, (_, i) => {
  const p = i / 63;
  const k = Math.max(0, STOPS.findIndex((s) => s[0] >= p) - 1);
  const [from, to] = [STOPS[k], STOPS[k + 1]];
  const f = (p - from[0]) / (to[0] - from[0]);
  return `rgb(${[1, 2, 3].map((n) => Math.round(from[n] + (to[n] - from[n]) * f)).join(',')})`;
});
