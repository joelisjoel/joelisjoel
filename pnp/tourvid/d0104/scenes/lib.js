// Jan 4: the longest chain of questions on the map, followed down the field. data/d0104.json (pipeline/daily_deep.py); RESEARCH.md F10.15.
import { D, F, C, W, H, plate, ring, head, say, mono, lerp, clamp, seg, easeInOut, NOTRUTH } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const N = F.S['1']; export const P = D.steps.map(s => N[s.k]), ROAD = D.road.at.map(x => N[x.k]);
D.steps.forEach((s, i) => { if (P[i].fcat !== s.cat) throw new Error('the field and the data disagree at step ' + (i + 1)); });
export const view = (x, y, sx, sy, z) => ({ x: x - (sx - W / 2) / z, y: y - (sy - H / 2) / z, z });   // the camera that puts a place on the field at a point on screen
export const ONE = view(P[0].x, P[0].y, 960, 300, 3.2), EDGE = 500;       // step 1 above its explanation
export const NEST = view(1186, 448.5, 960, 405, 26);                      // steps 2 to 20: one smudge on the whole field, a path up close
export const GAME = view(P[20].x, P[20].y, 960, 300, 3.2);                // step 21 above the game it asks about
export const ROADS = view(P[0].x, P[0].y, 360, 330, 2.3);                 // step 1 at the left, the claims that answered it at the right
export const stage = (g, cam, lit, { dim = 0.45, links = 0.8 } = {}) => F.draw(g, { cam, lit, dim, a: { ...NOTRUTH, links }, boost: 1.5 });
export const under = (g, y, a = 1) => plate(g, 0, y, W, H - y, { fill: C.bg, a });
// The chain up to step n (a fraction draws part of the next leg), through each step's own place on the field
export function path(g, cam, n = 22, { a = 1, width = 4, r = 0, color = () => C.amber, from = 1 } = {}) { if (a <= 0) return; const Q = P.map(u => F.at(u, cam));
  for (let i = from; i < Math.min(P.length, Math.ceil(n)); i++) { const k = clamp(n - i), [x0, y0] = Q[i - 1], [x1, y1] = Q[i]; g.line(x0, y0, lerp(x0, x1, k), lerp(y0, y1, k), { color: color(i + 1), width, glow: 0, alpha: a }); }
  if (r) Q.forEach(([x, y], i) => { if (i + 1 >= from && i + 1 <= n + 1e-6) g.dot(x, y, r, { color: color(i + 1), glow: 0, alpha: a }); }); }
export const tag = (g, x, y, big, sub, { a = 1, size = 54, align = 'left', color = C.fg } = {}) => { if (a <= 0) return; const w = Math.max(g.measure(big, { size, font: 'title', weight: 700 }), g.measure(sub, { size: 28, font: 'mono', weight: 700 })) + 40, x0 = align === 'left' ? x - 20 : align === 'right' ? x - w + 20 : x - w / 2;
  plate(g, x0, y - 40, w, 108, { a, fill: 'rgba(9,12,11,0.9)' }); head(g, big, x, y, size, { align, alpha: a, color }); mono(g, sub, x, y + 44, { size: 28, align, color: C.amber, alpha: a }); };
