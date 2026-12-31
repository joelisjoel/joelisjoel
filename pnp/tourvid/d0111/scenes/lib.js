// Jan 11: a job that can't be rushed, and a search a little too fast. data/d0111.json (pipeline/daily_method.py).
// The whole field stays on screen; the bars sit under it. Longer = more steps; only their order means something.
import { D, F, C, SMALL, NOTRUTH, small, head, mono, fit } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = { 1: F.S['1'] }; export const mark = c => { const u = S[c.side][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIST = D.lit['1'].map(k => S['1'][k]), LIT = new Set(LIST), A = D.claims;
export const X0 = 200, LIM = 1500, Y1 = 616, Y2 = 730, BH = 34, GUESS = 100, FULL = LIM - X0, NEAR = FULL - 110;
export const bar = (g, x, y, w, c, a = 1) => { if (w > 0 && a > 0) g.with(k => { k.globalAlpha *= a; k.fillStyle = c; k.fillRect(x, y, w, BH); }); };
export const tag = (g, T, y, a, c = C.fg) => head(g, T, X0, y, fit(g, T, 42, 1180), { align: 'left', color: c, alpha: a });
export const limit = (g, a) => { if (a <= 0) return; for (let y = 588; y < 772; y += 18) g.line(LIM, y, LIM, Math.min(y + 10, 772), { color: C.amber, width: 5, glow: 0, alpha: a }); mono(g, 'speed limit', LIM + 22, 612, { size: 30, align: 'left', color: C.amber, alpha: a }); mono(g, 'proved', LIM + 22, 650, { size: 28, align: 'left', color: C.muted, alpha: a }); };
export const line = (g, T, a, c = C.fg) => { if (a > 0) head(g, T, 960, 822, fit(g, T, 78, 1640), { color: c, alpha: a }); };
export const stage = g => { F.draw(g, { cam: SMALL, lit: LIT, dim: 0.35, a: { ...NOTRUTH, links: 1.2 }, boost: 1.5 }); small(g); };
