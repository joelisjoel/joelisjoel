// Jan 12: a method and a limit that meet, and the gap P vs NP still has. data/d0112.json (pipeline/daily_close.py).
// The whole field stays on screen; the sums, the number line and the long scale sit under it.
import { D, F, C, SMALL, NOTRUTH, small, head, mono, ring, glow, fit, fade } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
export const S = { 1: F.S['1'], '-1': F.S['-1'] }, LIST = [...D.lit['1'].map(k => S['1'][k]), ...D.lit['-1'].map(k => S['-1'][k])], LIT = new Set(LIST), A = D.steps, G = D.gap;
export const mark = c => { const u = S[c.side][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const BAND = 744, SUB = 798;   // the headline and its small line end above the caption band (y 810)
export const DIM = 0.45, LINKS = 0.7;
export const stage = (g, on = null, a = 1) => { F.draw(g, { cam: SMALL, lit: LIT, dim: DIM, a: { ...NOTRUTH, links: LINKS }, boost: 1.5 }); glow(g, LIST, SMALL); small(g); if (on) ring(g, mark(on), SMALL, { r: 16, a, width: 5 }); };
export const line = (g, T, a, c = C.fg) => { if (a > 0) head(g, T, 960, 766, fit(g, T, 66, 1640), { color: c, alpha: a }); };
// Two 2 by 2 grids, multiplied both ways. The numbers are an example; everything else is worked out here.
const [P, Q] = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], [[a, b], [c, d]] = P, [[e, f], [h, i]] = Q, neg = x => (x < 0 ? `−${-x}` : `${x}`);
export const R = [[a * e + b * h, a * f + b * i], [c * e + d * h, c * f + d * i]];
export const SCHOOL = [[a, e], [b, h], [a, f], [b, i], [c, e], [d, h], [c, f], [d, i]].map(([x, y]) => [`${x} × ${y}`, neg(x * y)]);
const M = [[a + d, e + i, `(${a}+${d}) × (${e}+${i})`], [c + d, e, `(${c}+${d}) × ${e}`], [a, f - i, `${a} × (${f}−${i})`], [d, h - e, `${d} × (${h}−${e})`], [a + b, i, `(${a}+${b}) × ${i}`], [c - a, e + f, `(${c}−${a}) × (${e}+${f})`], [b - d, h + i, `(${b}−${d}) × (${h}+${i})`]], m = M.map(([x, y]) => x * y);
export const SEVEN = M.map(([x, y, T]) => [T, neg(x * y)]);
{ const s = [[m[0] + m[3] - m[4] + m[6], m[2] + m[4]], [m[1] + m[3], m[0] - m[1] + m[2] + m[5]]]; if (JSON.stringify(s) !== JSON.stringify(R)) throw new Error('the seven products do not give the four answers'); }
export const GX = 170, GY = 560, CELL = 78;
const grid = (g, x, V, a, col, show = 4) => { if (a <= 0) return; for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const X = x + k * CELL, Y = GY + r * CELL; g.with(q => { q.globalAlpha = a; q.strokeStyle = C.muted; q.lineWidth = 3; q.strokeRect(X, Y, CELL - 8, CELL - 8); }); if (r * 2 + k < show) head(g, `${V[r][k]}`, X + CELL / 2 - 4, Y + CELL / 2 - 1, 52, { color: col, alpha: a }); } };
export const grids = (g, a = 1, res = 0) => { grid(g, GX, P, a, C.fg); head(g, '×', GX + 184, GY + 74, 60, { alpha: a }); grid(g, GX + 214, Q, a, C.fg); head(g, '=', GX + 398, GY + 74, 60, { alpha: a }); grid(g, GX + 430, R, a, C.amber, res); };
// the products, one box each; the last one can be marked as the one that is always needed
export const chips = (g, L, { n = L.length, a = 1, need = 0 } = {}) => { if (a <= 0) return; const x0 = 806, w = 236, h = 74; L.forEach(([T], k) => { const q = Math.min(1, Math.max(0, n - k)) * a; if (q <= 0) return; const x = x0 + (k % 4) * (w + 12), y = GY + Math.floor(k / 4) * (h + 4);
  g.with(u => { u.globalAlpha = q; u.fillStyle = C.field; u.fillRect(x, y, w, h); }); head(g, T, x + w / 2, y + h / 2, fit(g, T, 48, w - 24), { color: C.fg, alpha: q });
  if (need > 0 && k === L.length - 1) g.with(u => { u.globalAlpha = q * need; u.strokeStyle = C.amber; u.lineWidth = 5; u.strokeRect(x + 2, y + 2, w - 4, h - 4); }); }); };
