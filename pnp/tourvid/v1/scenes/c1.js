// Prime numbers: checked quickly since 1975, found quickly since 2002.
import { F, C, NEAR, PX, PW, EVEN, DIV, LUCAS, PRATT, S101, RULE, CONV, card, row, right, near, frame, mark, under, pow, plate, seg, easeInOut, lerp, fade, head, say, mono, BAND } from './lib.js';
const N = 91, TRY = [2, 3, 5, 7], [A, B] = [7, 13]; if (A * B !== N || TRY.slice(0, 3).some(d => N % d === 0) || N % 7) throw new Error('91');
// b1 (voice: "91" 0.3, "prime?" 1.4, "try divisors" 2.3, "7" 4.8, "13" 5.4, "at a glance" 6.7, "It isn't" 7.6)
function ninetyone(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(F.HOME, NEAR, k); F.draw(g, { cam, lit: new Set([DIV]), dim: lerp(1, 0.42, k), a: { ...EVEN, links: 1 - k }, boost: lerp(1.45, 1.2, k) }); frame(g, seg(t, 0.8, 1.6));
  mark(g, DIV, fade(t, 6.0)); card(g, 'PICK A NUMBER', 'IS 91 PRIME?', fade(t, 0.9));
  TRY.forEach((d, i) => { const q = fade(t, 2.3 + i * 0.42, 2.5 + i * 0.42), y = 358 + i * 58; row(g, `91 ÷ ${d}`, y, q, { font: 'mono', weight: 700 }); right(g, N % d ? `leaves ${N % d}` : 'leaves 0', y, q, { color: N % d ? C.muted : C.amber }); });
  head(g, `${A} × ${B} = ${N}`, PX + 48, 634, 108, { align: 'left', color: C.amber, alpha: fade(t, 4.7, 5.0) });
  head(g, 'FINDING: KEEP TRYING', 960, BAND, 104, { alpha: fade(t, 2.2, 2.5) * (1 - fade(t, 4.3, 4.6)) }); head(g, 'CHECKING: ONE LOOK', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.9, 6.2) });
  under(g, 'framed: a proved claim, “a composite has a short certificate, a proper divisor”', fade(t, 6.2));
}
// b2 (voice: "short proofs" 0.6, "101" 2.5, "three sums" 3.7, "you're sure" 4.6, "1975" 5.4, "every prime" 8.8)
const P = 101, WIT = 2, SUMS = [[100, '2¹⁰⁰'], [50, '2⁵⁰'], [20, '2²⁰']].map(([e, s]) => [s, pow(WIT, e, P)]); if (SUMS[0][1] !== 1 || SUMS[1][1] === 1 || SUMS[2][1] === 1) throw new Error('101');
function short(g, s) {
  const t = s.lt; near(g, [S101, LUCAS, PRATT]); mark(g, S101, fade(t, 2.5)); mark(g, LUCAS, fade(t, 8.6)); mark(g, PRATT, fade(t, 8.6)); card(g, 'A SHORT PROOF', '101 IS PRIME', fade(t, 0.3));
  SUMS.forEach(([e, r], i) => { const q = fade(t, 3.6 + i * 0.4, 3.85 + i * 0.4), y = 366 + i * 72; row(g, `${e} ÷ 101`, y, q, { size: 44, weight: 700 }); right(g, i ? `leaves ${r}, not 1` : `leaves ${r}`, y, q, { color: C.amber }); });
  row(g, '100 = 2 × 2 × 5 × 5, so 50 and 20 are', 586, fade(t, 4.9), { size: 32, color: C.muted }); row(g, 'the only other powers to try', 628, fade(t, 4.9), { size: 32, color: C.muted });
  head(g, 'PRIMES HAVE SHORT PROOFS, TOO', 960, BAND, 104, { alpha: fade(t, 0.5, 0.9) * (1 - fade(t, 5.0, 5.3)) }); head(g, '1975: EVERY PRIME HAS ONE', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.4, 5.8) });
  under(g, 'framed: the claim for 101, proved again on OpenGoat', fade(t, 2.7) * (1 - fade(t, 8.2, 8.5))); under(g, 'framed: the claims for 101, for this kind of proof, and for every prime (Vaughan Pratt, 1975)', fade(t, 8.7));
}
// b3 (voice: "from scratch" 1.4, "27 more years" 2.6, "sure method" 4.8, "2002" 7.2, "found one" 9.5). One year = the same width.
function caught(g, s) {
  const t = s.lt, x0 = PX + 60, x1 = PX + PW - 100, Y = 470, k = seg(t, 2.4, 7.4), yr = 1975 + Math.floor(27 * k + 1e-9), x = lerp(x0, x1, k), done = fade(t, 7.3, 7.7); near(g, [RULE, CONV]); mark(g, RULE, fade(t, 8.2)); mark(g, CONV, fade(t, 8.2));
  card(g, 'FROM SCRATCH', 'IS IT PRIME?', fade(t, 0.3)); g.line(x0, Y, x1, Y, { color: C.muted, width: 4, glow: 0, alpha: 0.5 * fade(t, 0.6) }); if (k > 0) g.line(x0, Y, x, Y, { color: C.amber, width: 12, glow: 0 });
  for (let i = 0; i <= 27; i++) g.line(x0 + (x1 - x0) * i / 27, Y - 12, x0 + (x1 - x0) * i / 27, Y + 12, { color: C.muted, width: 2, glow: 0, alpha: 0.6 * fade(t, 0.6) });
  const a0 = fade(t, 0.6); mono(g, '1975', x0 - 12, Y - 54, { align: 'left', size: 40, color: C.fg, alpha: a0 }); say(g, 'quick to check', x0 - 12, Y + 60, { align: 'left', size: 34, alpha: a0 });
  if (k > 0.2 && k < 0.86) mono(g, String(yr), x, Y - 54, { size: 40, color: C.amber }); mono(g, '2002', x1 + 48, Y - 54, { align: 'right', size: 40, color: C.fg, alpha: done }); say(g, 'quick to find', x1 + 48, Y + 60, { align: 'right', size: 34, weight: 700, color: C.amber, alpha: done });
  say(g, 'Agrawal, Kayal and Saxena', x1 + 48, Y + 112, { align: 'right', size: 32, color: C.muted, alpha: done });
  head(g, 'NO SURE METHOD, PROVED FAST', 960, BAND, 104, { alpha: fade(t, 4.0, 4.4) * (1 - fade(t, 6.8, 7.1)) }); head(g, '2002: FINDING CAUGHT UP', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.3, 7.7) });
  under(g, 'framed: two steps behind that test, proved again on OpenGoat', fade(t, 8.4));
}
export default { id: 'c1', shots: { b1: [ninetyone], b2: [short], b3: [caught] } };
