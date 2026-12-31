// Jan 9: a search with three labels, and the short list of hard cases. data/d0109.json (pipeline/daily_rare.py).
// The whole field stays on screen; the search tree sits under it. White = kept, dark = dropped, the letter = the branch's label.
import { D, F, C, SMALL, NOTRUTH, small, fade, head, mono, W } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = { '-1': F.S['-1'], 1: F.S['1'] }; export const mark = c => { const u = S[c.side][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIST = [...D.lit['-1'].map(k => S['-1'][k]), ...D.lit['1'].map(k => S['1'][k])], LIT = new Set(LIST), A = D.claims;
export const TX = 200, TW = 1000, TY = 580, ROW = 64, R = 21, WORDS = 1520;   // the tree on the left, the words on the right
const T = D.tree, KEEP = D.keep.map(k => new Set(k)); export const node = (d, i) => [TX + TW * (i + 0.5) / (1 << d), TY + d * ROW];
if (T.length !== 5 || T[4].length !== 16) throw new Error('the tree');
// rows = how many rows have grown (0..5); letters, drop = 0..5, the row each has reached
export function tree(g, { a = 1, rows = 5, letters = 0, drop = 0 } = {}) { if (a <= 0) return; const cut = (d, i) => KEEP[d].has(i) ? 0 : Math.min(1, Math.max(0, drop - d)), on = d => Math.min(1, Math.max(0, rows - d));
  for (let d = 1; d < 5; d++) for (let i = 0; i < 1 << d; i++) { const v = on(d); if (v <= 0) continue; const p = node(d - 1, i >> 1), q = node(d, i), e = [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v]; g.line(p[0], p[1], e[0], e[1], { color: C.muted, width: 3, glow: 0, alpha: a * (0.75 - 0.6 * cut(d, i)) }); }
  for (let d = 0; d < 5; d++) for (let i = 0; i < 1 << d; i++) { const v = on(d); if (v <= 0) continue; const [x, y] = node(d, i), k = cut(d, i), l = Math.min(1, Math.max(0, letters - d));
    g.with(c => { c.globalAlpha *= a * v; c.fillStyle = '#0b0f0e'; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.globalAlpha *= 1 - 0.86 * k; c.fillStyle = C.fg; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.globalAlpha = a * v; c.strokeStyle = '#7f8d88'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); });
    if (l > 0) mono(g, T[d][i], x, y + 1, { size: 28, color: k > 0.5 ? C.muted : '#0b0f0e', alpha: a * v * l }); } }
export const stage = (g, { dim = 0.5 } = {}) => { F.draw(g, { cam: SMALL, lit: LIT, dim, a: { ...NOTRUTH, links: 1.2 }, boost: 1.5 }); small(g); };
