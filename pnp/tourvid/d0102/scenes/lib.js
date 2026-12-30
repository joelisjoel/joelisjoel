// Jan 2: whose ideas are on this map? The published work the claims name, by year. data/d0102.json (pipeline/daily_ideas.py); outside facts from tour/RESEARCH.md F10.14.
import { D, F, C, W, H, plate, head, mono, say, fit, small, SMALL, NOTRUTH, ring, leader, glow, lerp, clamp, seg, easeInOut, fmt } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const E = F.S['-1'], N = F.S['1'], S = { eq: E, ne: N };
const at = (s, m) => { const u = S[s][m.k]; if (u.fcat !== m.cat) throw new Error('the field and the data disagree: ' + m.id); return u; };
export const CITE = ['eq', 'ne'].flatMap(s => D.cite[s].map(([k, y]) => ({ u: S[s][k], y, s }))), ALL = new Set(CITE.map(c => c.u));   // every claim that names a work with its year
export const SUMQ = at('eq', D.sum), UNDER = D.sum.deps.map(k => E[k]), FER = D.fermat.under.map(k => E[k]), LFKN = D.lfkn.map(k => E[k]), F0 = at('eq', D.fermat);
export const PUD = D.pudlak.at.map(k => N[k]), CUTQ = at('ne', D.pudlak.q), NIS = [...D.nisan.eq.map(k => E[k]), ...D.nisan.ne.map(k => N[k])];
export const OLD = new Set([F0, ...FER]);   // everything that names Fermat, 1640
// cameras: Equal's column of claims with Fermat's own claim beside it; the question they serve; Not equal's 62
export const CC = { x: 278, y: 417, z: 7 }, CQ = { x: 515, y: 466, z: 2.7 }, CP = { x: 1520, y: 400, z: 2.85 };
export const stage = (g, cam, lit, { dim = 0.3, links = 1.5, hot = null, a = 0.9, r = 2.6 } = {}) => { F.draw(g, { cam, lit, dim, a: { ...NOTRUTH, links }, boost: 1.6 }); if (hot) glow(g, hot, cam, { a, r }); };
// The decades under the field when it stands back: Equal's claims up, Not equal's down, one scale. `r` = the years the axis shows
export const AX = { x0: 230, x1: 1690, y0: 616, y1: 646, k: 0.42 }, WIDE = [1640, 2030], NEAR = [1930, 2030];
export const xy = (y, r = WIDE) => lerp(AX.x0, AX.x1, (y - r[0]) / (r[1] - r[0]));
const BINS = {}; for (const c of CITE) { const d = Math.floor(c.y / 10) * 10; (BINS[d] ??= { eq: 0, ne: 0 })[c.s]++; }
export const bin = BINS;
export function decades(g, { to = 2030, r = WIDE, a = 1, ticks = [1640, 1700, 1800, 1900, 2000] } = {}) {
  g.with(c => { c.beginPath(); c.rect(AX.x0 - 1, 0, AX.x1 - AX.x0 + 2, H); c.clip(); c.globalAlpha = a;
    for (const [d, n] of Object.entries(BINS)) { const p = clamp((to - d) / 10, 0, 1), x = xy(+d, r), w = xy(+d + 10, r) - x - 3; if (p <= 0) continue; c.fillStyle = C.eq; c.fillRect(x + 1.5, AX.y0 - n.eq * AX.k * p, w, n.eq * AX.k * p); c.fillStyle = C.neq; c.fillRect(x + 1.5, AX.y1, w, n.ne * AX.k * p); } });
  g.line(AX.x0, AX.y0, AX.x1, AX.y0, { color: '#4a5a53', width: 2, glow: 0, alpha: a }); g.line(AX.x0, AX.y1, AX.x1, AX.y1, { color: '#4a5a53', width: 2, glow: 0, alpha: a });
  for (const y of ticks) { const x = xy(y, r); if (x >= AX.x0 - 1 && x <= AX.x1 - 30) mono(g, String(y), x + 4, (AX.y0 + AX.y1) / 2 + 1, { size: 26, align: 'left', alpha: a, color: C.fg }); } }
// The field from further back, with its side names
export const far = (g, lit, o = {}) => { F.draw(g, { cam: SMALL, lit, dim: 0.22, a: { ...NOTRUTH, links: 0.35 }, boost: 1.5, ...o }); small(g); };
// One dot for each claim, in an even column, joined to its own place in the crowded one
export function pulled(g, list, cam, x, y0, dy, { p = 1, a = 1, r = 6 } = {}) { list.forEach((u, i) => { const [ux, uy] = F.at(u, cam), X = lerp(ux, x, p), Y = lerp(uy, y0 + i * dy, p); g.line(ux, uy, X, Y, { color: C.eq, width: 1.6, glow: 0, alpha: 0.5 * a * p }); g.dot(X, Y, r, { color: C.eq, glow: 0, alpha: a }); }); }
export const tag = (g, x, y, big, sub, { a = 1, size = 50, align = 'left', color = C.fg } = {}) => { if (a <= 0) return; const w = Math.max(g.measure(big, { size, font: 'title', weight: 700 }), g.measure(sub, { size: 28, font: 'mono', weight: 700 })) + 40, x0 = align === 'left' ? x - 20 : align === 'right' ? x - w + 20 : x - w / 2;
  plate(g, x0, y - 40, w, 108, { a, fill: 'rgba(9,12,11,0.9)' }); head(g, big, x, y, size, { align, alpha: a, color }); mono(g, sub, x, y + 44, { size: 28, align, color: C.amber, alpha: a }); };
