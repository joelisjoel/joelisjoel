// Four counts of the same argument. The marks being counted are lit; the box at the top takes the color of the bigger number.
import { N, F, C, sides, plate, say, mono, fade, seg, lerp, easeInOut, easeOut, NOTRUTH, tally, score, lean, back, RESULT, OPEN } from './lib.js';
const HOMEA = { ...NOTRUTH, links: 0 };
// b1 (voice: "claims" 0.6, "filed" 1.7, "equal has more" 3.8)
function filed(g, s) { const t = s.lt; F.draw(g, { a: HOMEA, boost: 1.4 }); sides(g); tally(g, 1, fade(t, 3.8, 4.1)); score(g, 0, fade(t, 0.3, 0.7), easeOut(seg(t, 0.4, 2.8))); }
// b2 (voice: "came back with a result" 1.1, "not equal" 3.1): claims with a result, in the end zones and the stands
function result(g, s) { const t = s.lt, k = fade(t, 0.6, 1.4); F.draw(g, { lit: RESULT, dim: lerp(1, 0.12, k), a: HOMEA, boost: 1.4 }); sides(g); tally(g, 2, fade(t, 3.0, 3.3)); score(g, 1, fade(t, 0.3, 0.7), easeOut(seg(t, 0.4, 2.4)), { note: 'result = proved or answered; claims shown false aren’t in it' }); }
// b3 (voice: "settled" 0.9, "paused" 3.2, "equal again" 4.3): OpenGoat's public log, one bar an hour, both sides on one scale
const X0 = 190, X1 = 1730, MID = 624, BW = (X1 - X0) / N.hours.length, PX = 62 / Math.max(...N.hours.flat()), hs = (N.stop - N.from) / 3600;
function settled(g, s) {
  const t = s.lt, u = lerp(0, hs, easeInOut(seg(t, 0.3, 3.3))), q = fade(t, 3.2, 3.6), full = u >= hs, p = easeInOut(seg(t, 0, 1.0)); back(g, p); plate(g, 130, 510, 1660, 196, { a: p }); tally(g, 3, fade(t, 4.2, 4.5), lerp(152, 122, p));
  g.with(c => { for (const [i, col, d] of [[0, C.eq, -1], [1, C.neq, 1]]) { c.fillStyle = col; N.hours.forEach((v, h) => { const k = full ? 1 : Math.max(0, Math.min(1, u - h)); if (k > 0 && v[i]) c.fillRect(X0 + h * BW + 1.5, d < 0 ? MID - 2 - v[i] * PX * k : MID + 2, BW - 3, v[i] * PX * k); }); } });
  g.line(X0, MID, X1, MID, { color: '#7b8a84', width: 2, glow: 0, alpha: p }); ['SUN, DEC 27', 'MON, DEC 28', 'TUE, DEC 29'].forEach((d, i) => { const x = X0 + i * 24 * BW; g.line(x, 524, x, 698, { color: '#3a4540', width: 2, glow: 0, alpha: p }); mono(g, d, x + 14, 538, { align: 'left', size: 28, alpha: p }); });
  const x = X0 + hs * BW; g.line(x, 562, x, 690, { color: C.amber, width: 5, glow: 0, alpha: q }); mono(g, 'paused', x + 16, 584, { align: 'left', size: 34, color: C.amber, alpha: q });
  const n = [0, 1].map(i => N.hours.reduce((a, v, h) => a + v[i] * (full ? 1 : Math.max(0, Math.min(1, u - h))), 0)); score(g, 2, fade(t, 0.2, 0.5), 1, { set: { '-1': n[0], '1': n[1] }, note: 'one bar = one hour of OpenGoat’s public log, Pacific time' });
}
// b4 (voice: "still open" 0.8, "promising" 1.8, "our knot" 3.6, "not equal" 5.4): the open claims, and the knot at its true place
function pull(g, s) { const t = s.lt, k = fade(t, 0.3, 1.1), q = fade(t, 3.2, 3.7); F.draw(g, { lit: OPEN, dim: lerp(1, 0.12, k), a: { ...NOTRUTH, links: 1.6 }, boost: 1.5, ropeAlpha: q }); lean(g, F.knotX(), F.ROPE.y + 58, q); sides(g); tally(g, 4, fade(t, 5.3, 5.6)); score(g, 3, fade(t, 1.4, 1.8), easeOut(seg(t, 1.4, 3.2)), { note: 'our own score. 115 to 32 if every claim with no closing date had closed' }); }
export default { id: 'c1', shots: { b1: [filed], b2: [result], b3: [settled], b4: [pull] } };
