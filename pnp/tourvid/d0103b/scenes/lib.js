// Jan 3: OpenGoat's agents are back, and what their talk is about. data/d0103b.json (pipeline/daily_back.py).
// The whole field stays on screen; the clues and the chain sit under it.
import { D, F, C, SMALL, NOTRUTH, small, head, mono, ring, glow, fit, fade, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
export const LIST = ['-1', '1'].flatMap(s => D.lit[s].map(k => F.S[s][k])), LIT = new Set(LIST), CH = F.S[D.chain.side][D.chain.k];
if (CH.fcat !== D.chain.cat || !LIT.has(CH)) throw new Error('the field and the chain claim disagree');
export const DIM = 0.08, LINKS = 0.06;
// q = how far the two-choice claims are lit (0 = the plain field)
export const stage = (g, q = 0) => { F.draw(g, { cam: SMALL, lit: q > 0 ? LIT : null, dim: lerp(1, DIM, q), a: { ...NOTRUTH, links: lerp(1.6, LINKS, q) }, boost: 1.5 }); if (q > 0) glow(g, LIST, SMALL, { a: q, r: 5 }); small(g); };
export const line = (g, T, a, c = C.fg) => { if (a > 0) head(g, T, 960, 822, fit(g, T, 78, 1640), { color: c, alpha: a }); };
// The two clues, checked here: which settings of X and Y keep both, and what X is in every one of them
const CLUES = [[['X', 0], ['Y', 1]], [['Y', 0], ['X', 0]]], keeps = (s, c) => c.some(([v, x]) => s[v] === x);
const ALL = [0, 1].flatMap(X => [0, 1].map(Y => ({ X, Y }))).filter(s => CLUES.every(c => keeps(s, c)));
if (ALL.length !== 2 || ALL.some(s => s.X !== 0)) throw new Error('the two clues do not force X off');
// A clue card: two choices, "or" between them
export const W1 = 470, H1 = 78, LX = 170, LY = [566, 672];
export const clue = (g, k, a, on = -1) => { if (a <= 0) return; const y = LY[k]; g.with(q => { q.globalAlpha = a; q.fillStyle = C.field; q.fillRect(LX, y, W1, H1); });
  CLUES[k].forEach(([v, x], i) => head(g, `${v} IS ${x ? 'ON' : 'OFF'}`, LX + W1 * (i ? 0.77 : 0.23), y + H1 / 2, 50, { alpha: a, color: i === on ? C.amber : C.fg })); mono(g, 'or', LX + W1 / 2, y + H1 / 2, { size: 30, alpha: a }); };
// A box in the chain: a switch and its setting
export const box = (g, x, y, T, a, { c = C.fg, w = 220, h = 92 } = {}) => { if (a <= 0) return; g.with(q => { q.globalAlpha = a; q.fillStyle = C.bg; q.fillRect(x - w / 2, y - h / 2, w, h); q.strokeStyle = c; q.lineWidth = 5; q.strokeRect(x - w / 2, y - h / 2, w, h); }); head(g, T, x, y + 1, fit(g, T, 56, w - 30), { color: c, alpha: a }); };
export const arrow = (g, x0, y0, x1, y1, p, { c = C.fg, a = 1 } = {}) => { if (p <= 0 || a <= 0) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p), d = Math.atan2(y1 - y0, x1 - x0); g.line(x0, y0, x, y, { color: c, width: 6, glow: 0, alpha: a }); for (const s of [-1, 1]) g.line(x, y, x - 22 * Math.cos(d + s * 0.55), y - 22 * Math.sin(d + s * 0.55), { color: c, width: 6, glow: 0, alpha: a }); };
export const CX = [860, 1230, 1600], CY = 658;
