// Jan 10: circuits without NOT, a party of six, and the bridge. data/d0110.json (pipeline/daily_not.py).
// The whole field stays on screen; the party sits under it. One dot = one person, one line = two friends, thick amber = a pair.
import { D, F, C, SMALL, NOTRUTH, small, fit, head, say } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = { '-1': F.S['-1'], 1: F.S['1'] }; export const mark = c => { const u = S[c.side][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIST = [...D.lit['-1'].map(k => S['-1'][k]), ...D.lit['1'].map(k => S['1'][k])], LIT = new Set(LIST), A = D.claims, P = D.party;
const PX = 560, PY = 712, RX = 250, RY = 124, at = [[-1, 0], [-0.45, -1], [-0.45, 1], [-1.62, 0], [0.75, -0.8], [0.75, 0.8]].map(([x, y]) => [PX + x * RX * 0.8, PY + y * RY]);   // a layout where no line hides a dot
const key = e => e.join('-');
// edges = [[a, b, 0..1 drawn]], pairs = [[a, b]], pa = 0..1
export function party(g, edges, { a = 1, pairs = [], pa = 0, alone = [], la = 0 } = {}) { if (a <= 0) return; const on = new Set(pairs.map(key));
  for (const [i, j, v = 1, hot = 0] of edges) { if (v <= 0) continue; const p = at[i], q = at[j], w = on.has(key([i, j])) ? pa : 0; g.line(p[0], p[1], p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, { color: hot ? C.fg : '#8d9b96', width: 4, glow: 0, alpha: a }); if (w > 0) g.line(p[0], p[1], p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, { color: C.amber, width: 11, glow: 0, alpha: a * w }); }
  at.forEach(([x, y], i) => { g.with(c => { c.globalAlpha *= a; c.fillStyle = C.fg; c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); if (alone.includes(i) && la > 0) { c.globalAlpha = a * la; c.strokeStyle = C.amber; c.lineWidth = 4; c.setLineDash([9, 7]); c.beginPath(); c.arc(x, y, 31, 0, 7); c.stroke(); } }); }); }
export const WX = 1330, words = (g, T, al, { y = 660, c = C.fg, size = 88, sub = null, sa = al } = {}) => { if (al > 0) head(g, T, WX, y, fit(g, T, size, 940), { color: c, alpha: al }); if (sub) say(g, sub, WX, y + 72, { size: 33, color: C.muted, alpha: sa }); };
export const stage = g => { F.draw(g, { cam: SMALL, lit: LIT, dim: 0.5, a: { ...NOTRUTH, links: 1.2 }, boost: 1.5 }); small(g); };
