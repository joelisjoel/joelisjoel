// The people: which claims cite published work, whose, and on which side.
import { W, H, C, F, D, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, head, say, mono, plate, sides, set, BAND, SUB, CUT, NOTRUTH } from './lib.js';
const CITE = ['-1', '1'].flatMap(s => D.cite[s].map(([k, y]) => ({ u: F.S[s][k], y }))).sort((a, b) => a.y - b.y), [Y0, Y1] = D.years, NC = D.cites['-1'] + D.cites['1'];
// c1: the claims that cite someone, lit in the order of the work they cite, oldest first
function cited(g, s) {
  const t = s.lt, y = lerp(Y0, Y1 + 1, Math.pow(easeInOut(seg(t, 0.8, 6.6)), 0.55)), on = CITE.filter(c => c.y <= y), all = t > 6.7, lit = new Set((all ? CITE : on).map(c => c.u));
  F.draw(g, { lit, dim: lerp(1, 0.1, fade(t, 0, 0.8)), a: { ...NOTRUTH, links: 0.5 }, boost: 1.6 });
  sides(g);
  head(g, String(Math.min(Y1, Math.floor(y))), 520, BAND, 136, { alpha: fade(t, 0.8, 1.2) }); say(g, 'year of the work a claim cites', 520, SUB, { color: C.muted, alpha: fade(t, 0.8, 1.2) });
  head(g, fmt(all ? NC : on.length), 1400, BAND, 136, { color: C.amber, alpha: fade(t, 0.8, 1.2) }); say(g, 'claims that cite published work', 1400, SUB, { color: C.muted, alpha: fade(t, 0.8, 1.2) });
}
// c2: every researcher cited by 35 or more claims. Across: the share of those claims that are red. Down: most cited first.
const P = D.people.map((p, i) => { const n = p.eq.length + p.ne.length; return { ...p, n, share: p.ne.length / n, y: 190 + i * 27.4, x: lerp(380, 1540, p.ne.length / n), eqU: set('-1', p.eq), neU: set('1', p.ne) }; });
const COOK = P.find(p => p.name === 'Cook'), LIT = new Set(P.flatMap(p => [...p.eqU, ...p.neU]));
function names(g, s) {
  const t = s.lt, k = fade(t, 5.0, 5.5) * (1 - fade(t, 9.3, 9.8));   // Cook while the voice is on Cook, then everyone, held
  F.draw(g, { lit: LIT, dim: 0.07, a: { ...NOTRUTH, links: 0, zones: 0.6, all: lerp(0.85, 0.3, k) }, boost: 1.4 });
  P.forEach((p, i) => { const a = fade(t, 0.4 + i * 0.06, 0.9 + i * 0.06), me = p === COOK, al = (me ? lerp(0.22, 0.95, k) : lerp(0.22, 0.035, k)) * a;
    g.with(c => { c.lineWidth = me ? 1.4 + 0.8 * k : 1.3; c.globalAlpha = al; for (const [us, col] of [[p.eqU, C.eq], [p.neU, C.neq]]) { c.strokeStyle = col; c.beginPath(); for (const u of us) { c.moveTo(p.x, p.y); c.lineTo(lerp(p.x, u.x, a), lerp(p.y, u.y, a)); } c.stroke(); } }); });
  P.forEach((p, i) => { const a = fade(t, 0.4 + i * 0.06, 0.8 + i * 0.06), me = p === COOK, w = g.measure(p.name, { size: 30, font: 'sans', weight: 700 }), sz = me ? lerp(30, 46, k) : 30;
    plate(g, p.x - w / 2 - 8, p.y - 14, w + 16, 28, { a: 0.72 * a * (me ? 1 : 1 - 0.7 * k), fill: C.bg });
    g.text(p.name, p.x, p.y + 1, { size: sz, font: 'sans', weight: 700, color: me && k > 0.5 ? C.amber : C.fg, alpha: a * (me ? 1 : lerp(1, 0.28, k)) }); });
  const b = fade(t, 2.4, 2.8);
  mono(g, '◄ CITED BY BLUE', 380, 146, { color: C.eq, size: 32, alpha: b }); mono(g, 'CITED BY RED ►', 1540, 146, { color: C.neq, size: 32, alpha: fade(t, 3.2, 3.6) }); mono(g, 'BOTH', 960, 146, { color: C.fg, size: 32, alpha: fade(t, 4.0, 4.4) });
  if (k > 0) { plate(g, 150, 430, 470, 176, { a: k, edge: C.amber }); head(g, 'STEPHEN COOK', 184, 480, 62, { align: 'left', alpha: k });
    g.text(`${COOK.eq.length} blue claims`, 184, 532, { size: 30, font: 'sans', color: C.eq, align: 'left', weight: 700, alpha: k }); g.text(`${COOK.ne.length} red claims`, 184, 574, { size: 30, font: 'sans', color: C.neq, align: 'left', weight: 700, alpha: k }); }
}
// c3: one idea, and every claim on its line
const W3 = set('1', D.ideas.williams), WS = new Set(W3);
function idea(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0.3, 1.4)), cam = F.camMix(F.HOME, { x: 1150, y: 448, z: 1.22 }, p), q = seg(t, 2.0, 5.6), lit = q < 1 ? new Set(W3.slice(0, Math.ceil(W3.length * easeInOut(q)))) : WS;
  F.draw(g, { cam, lit, dim: lerp(0.5, 0.09, p), side: { '-1': lerp(1, 0.5, p) }, a: { ...NOTRUTH, links: 1.4 }, boost: 1.6 });
  plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a: p });
  const a = fade(t, 1.0, 1.4);
  plate(g, 96, 250, 760, 330, { a: 0.95 * a, edge: C.neq }); head(g, 'RYAN WILLIAMS’ IDEA', 140, 316, 80, { align: 'left', alpha: a });
  say(g, 'Find a faster program for one problem,', 140, 402, { align: 'left', size: 36, alpha: fade(t, 2.2, 2.6) });
  say(g, 'and it proves a limit on another:', 140, 454, { align: 'left', size: 36, alpha: fade(t, 3.4, 3.8) });
  say(g, 'no small circuit can solve it.', 140, 506, { align: 'left', size: 36, alpha: fade(t, 4.0, 4.4), color: C.amber });
  head(g, fmt(lit.size), 1290, BAND, 132, { color: C.neq, alpha: fade(t, 2.0, 2.4) }); say(g, 'claims on this line', 1290, SUB, { color: C.muted, alpha: fade(t, 2.0, 2.4) });
}
export default { id: 'c2', shots: { c1: [cited], c2: [names], c3: [idea] } };
