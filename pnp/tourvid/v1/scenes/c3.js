// The checklist: could three-coloring fall the way primes did?
import { F, C, NEAR, BLUE, PX, PW, SIX, COLORING, CONV, RULE, card, row, right, near, frame, mark, under, choose, closing, plate, sides, seg, easeInOut, lerp, fade, head, say, mono, NOTRUTH, BAND } from './lib.js';
// d1 (voice: "asked" 1.8, "three-coloring" 2.6, "primes did" 3.9, "six pieces" 5.4, "equal's side" 8.0)
const NAMES = ['A divisor proves “not prime”', 'Primes obey a rule', 'Every prime has a short proof', 'The short proof for 101', 'Those short proofs are right', 'Only primes obey the rule'];
function six(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0, 2.0)), cam = F.camMix(BLUE, NEAR, k); F.draw(g, { cam, lit: new Set(SIX), dim: lerp(0.3, 0.42, k), a: { truth: 0, links: 1.4 * (1 - k) }, side: { '-1': 1, '1': lerp(0.45, 1, k) }, boost: lerp(1.4, 1.2, k) }); frame(g);
  card(g, 'PROVED AGAIN, DEC 10', 'THE PRIMES STORY', fade(t, 4.4)); SIX.forEach((u, i) => { const q = fade(t, 5.1 + i * 0.3, 5.35 + i * 0.3); mark(g, u, q, { n: String(i + 1) }); mono(g, String(i + 1), PX + 48, 350 + i * 56, { align: 'left', size: 36, color: C.amber, alpha: q }); row(g, NAMES[i], 350 + i * 56, q, { size: 36, dx: 50 }); });
  head(g, 'COULD COLORING FALL THE SAME WAY?', 960, BAND, 104, { color: C.amber, alpha: fade(t, 1.8, 2.2) * (1 - fade(t, 4.7, 5.0)) }); head(g, 'SIX CLAIMS, ALL PROVED', 960, BAND, 104, { alpha: fade(t, 5.1, 5.5) });
  under(g, 'framed: the six, in the stands on Equal’s side', fade(t, 7.4));
}
// d2 (voice: "checklist" 1.1, "each thing" 3.5, "December 10th" 5.0, "something missing" 7.2, "a rule" 8.9, "test" 9.7, "without being told" 9.9, "for coloring" 11.6, "didn't find one" 12.5)
const HAVE = [['a “yes” is quick to check', 'yes', 'yes'], ['a “no” is quick to check', 'yes', 'nobody knows'], ['a rule to test, no answer needed', 'yes', 'not found']];
const T7 = choose(7), T9 = choose(9); if (T7.some(c => c % 7) || !T9.some(c => c % 9)) throw new Error('the rule');
function checklist(g, s) {
  const t = s.lt, rule = fade(t, 8.7, 9.1); near(g, SIX); mark(g, RULE, rule); mark(g, CONV, rule);
  plate(g, 900, 150, 924, 552, { a: 0.97 * fade(t, 0.5), edge: C.amber }); const a = fade(t, 0.8), X = 944; head(g, 'WHAT MADE PRIMES FALL', X, 206, 72, { align: 'left', alpha: a }); mono(g, 'primes', 1524, 276, { size: 32, color: C.amber, alpha: a }); mono(g, 'coloring', 1712, 276, { size: 32, color: C.eq, alpha: a });
  HAVE.forEach(([n, p, c], i) => { const q = fade(t, [1.6, 2.8, 7.1][i]), y = 334 + i * 60; say(g, n, X, y, { align: 'left', size: 32, alpha: q }); say(g, p, 1524, y, { size: 32, weight: 700, color: C.amber, alpha: q }); say(g, c, 1712, y, { size: c === 'yes' ? 32 : 28, weight: 700, color: c === 'yes' ? C.eq : C.fg, alpha: i === 2 ? fade(t, 12.4) : q }); });
  if (rule > 0) { g.line(X, 500, 1780, 500, { color: C.muted, width: 2, glow: 0, alpha: 0.6 * rule }); const line = (n, list, y, q, ok) => { mono(g, `${n}:`, X, y, { align: 'left', size: 34, color: C.amber, alpha: q }); let x = X + 70; list.forEach(c => { const bad = c % n; mono(g, String(c), x, y, { align: 'left', size: 34, color: bad ? C.muted : C.fg, alpha: q }); const w = g.measure(String(c), { size: 34, font: 'mono', weight: 700 }); if (bad && q > 0) g.line(x - 2, y, x + w + 2, y, { color: C.muted, width: 3, glow: 0, alpha: q }); x += w + 22; }); say(g, ok, 1780, y, { align: 'right', size: 32, weight: 700, color: C.amber, alpha: q }); };
    say(g, 'Rule: n divides the inside of row n of Pascal’s triangle', X, 542, { align: 'left', size: 28, color: C.muted, alpha: rule }); line(7, T7, 598, fade(t, 9.4), 'prime'); line(9, T9, 652, fade(t, 9.9), 'not prime'); }
  head(g, 'WHAT DOES COLORING LACK?', 960, BAND, 104, { alpha: fade(t, 3.0, 3.4) * (1 - fade(t, 6.8, 7.1)) }); head(g, 'ONE THING IS MISSING', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.2, 7.6) });
  under(g, 'from OpenGoat’s checklist of 34 rows and its closing note, Dec 10', fade(t, 5.0) * (1 - fade(t, 9.0, 9.2)) + fade(t, 11.8, 12.0)); under(g, 'framed: the rule, proved both ways. The 2002 test checks a version of it, fast', fade(t, 9.3, 9.5) * (1 - fade(t, 11.5, 11.7)));
}
// e1 (voice: "Equal" 0.1, "some way in" 1.0, "Not equal" 2.1, "nothing to find" 3.3)
function both(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0, 1.4)), cam = F.camMix(NEAR, F.HOME, k); F.draw(g, { cam, a: { ...NOTRUTH, links: 1.8 * k }, boost: lerp(1.2, 1.45, k), ropeAlpha: seg(t, 1.0, 1.5) }); frame(g, 1 - seg(t, 0.2, 1.0)); sides(g, fade(t, 1.0));
  head(g, 'THERE’S A WAY IN', 480, BAND, 92, { color: C.eq, alpha: fade(t, 0.9, 1.3) }); head(g, 'NOTHING TO FIND', 1440, BAND, 92, { color: C.neq, alpha: fade(t, 2.9, 3.3) });
}
export default { id: 'c3', shots: { d1: [six], d2: [checklist], e1: [both], f1: [closing('Why most experts say not equal', 4.6)] } };
