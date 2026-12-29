// Jan 2: every task settled since Sunday, boxed by the question it serves. data/d0102.json (pipeline/daily_branches.py).
import { D, F, C, sides, plate, NOTRUTH, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
export const E = D.sides.eq, Q = D.sides.ne;
const X0 = 48, X1 = 1872, Y0 = 196, HH = 506, GAP = 26, per = (X1 - X0 - GAP) * HH / (E.n + Q.n);   // px² a task, the same on both sides
export const TASK = per;
// Squarified boxes: sizes biggest first, laid from the corner nearest the middle line; `flip` mirrors them for Equal
function boxes(sizes, w, x0, flip) { let x = 0, y = 0, W = w, H = HH, i = 0; const out = [];
  while (i < sizes.length) { const wide = W >= H, side = wide ? H : W; let row = [], sum = 0, worst = Infinity;
    for (;;) { const v = sizes[i + row.length]; if (v === undefined) break; const s2 = (sum + v) * per, r = [...row, v], big = r[0] * per, small = v * per, q = Math.max(side * side * big / (s2 * s2), s2 * s2 / (side * side * small)); if (row.length && q > worst) break; row = r; sum += v; worst = q; }
    const th = sum * per / side; let at = 0;
    for (const v of row) { const len = v * per / th; out.push(wide ? [x, y + at, th, len, v] : [x + at, y, len, th, v]); at += len; }
    if (wide) { x += th; W -= th; } else { y += th; H -= th; } i += row.length; }
  return out.map(([a, b, c, d, v]) => [flip ? x0 + w - a - c : x0 + a, Y0 + b, c, d, v]); }
const wE = E.n * per / HH, wQ = Q.n * per / HH;
export const BE = boxes(E.sizes, wE, X0, true), BQ = boxes(Q.sizes, wQ, X1 - wQ, false);
const area = b => b.reduce((a, o) => a + o[2] * o[3], 0);
for (const [b, o, x0, x1] of [[BE, E, X0, X0 + wE], [BQ, Q, X1 - wQ, X1]]) if (b.length !== o.groups || Math.abs(area(b) / per - o.n) > 1 || b.some(q => q[0] < x0 - 1 || q[0] + q[2] > x1 + 1 || q[1] + q[3] > Y0 + HH + 1)) throw new Error('the boxes do not add up');
// The boxes, both sides; grow 0..1 brings them in by size; onE, onQ = how many of each side's biggest stay in full light, or [from, to] by size; k = how far the rest has dimmed
export function map(g, { a = 1, grow = 1, onE = E.groups, onQ = Q.groups, k = 0, ring = 0 } = {}) {
  g.with(c => { for (const [b, col, on] of [[BE, C.eq, onE], [BQ, C.neq, onQ]]) { const n = Math.ceil(b.length * grow), [from, to] = Array.isArray(on) ? on : [0, on];
    for (const lit of [1, 0]) { c.fillStyle = col; c.globalAlpha = a * (lit ? 0.92 : lerp(0.92, 0.2, k)); c.beginPath(); for (let i = 0; i < n; i++) { if ((i >= from && i < to) !== !!lit) continue; const [x, y, w, h] = b[i], m = Math.min(1.4, w * 0.1, h * 0.1); c.rect(x + m, y + m, w - 2 * m, h - 2 * m); } c.fill(); } } });
  if (ring > 0) g.with(c => { c.globalAlpha = ring; c.strokeStyle = C.amber; c.lineWidth = 5; for (const [b, on] of [[BE, onE], [BQ, onQ]]) if (on <= 5) for (let i = 0; i < on; i++) c.strokeRect(b[i][0] + 2.5, b[i][1] + 2.5, b[i][2] - 5, b[i][3] - 5); }); }
export const ground = (g, a = 1) => { F.draw(g, { a: { ...NOTRUTH, links: 1.6 * a, all: a }, boost: 1.4, ropeAlpha: a }); };
