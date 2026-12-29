// Reason 3: Levin's program. The schedule is worked out here from OpenGoat's own rule (RESEARCH.md F10.6): round k runs program j for 2^(k-j) steps.
import { glow, ring, F, C, G, MARK, BLUE, PX, card, row, seg, easeInOut, clamp, lerp, fade, fmt, head, say, mono, floor, plate, NOTRUTH, BAND, SUB } from './lib.js';
const N = 8, FIFTH = 4, NEED = 8, turn = (k, j) => 2 ** (k - j), len = k => 2 ** (k + 1) - 1;   // rounds and programs counted from 0
const DONE = Array.from({ length: N }, (_, k) => k).find(k => k >= FIFTH && turn(k, FIFTH) >= NEED), TOTAL = Array.from({ length: DONE + 1 }, (_, k) => len(k)).reduce((a, b) => a + b);
if (DONE !== N - 1 || TOTAL !== 502) throw new Error('the worked example changed');
const X0 = PX + 48, UNIT = 664 / len(N - 1), Y0 = 340, HH = 40, LEV = G.levin.eq.u, LIT = new Set(LEV);
function stage(g, t, first = false) { F.draw(g, { cam: BLUE, lit: LIT, dim: first ? lerp(0.5, 0.24, fade(t, 0, 1)) : 0.24, a: { ...NOTRUTH, links: 1.4 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, LEV, BLUE, { r: 4 }); floor(g); }
// n rounds shown; on: the program picked out (or null); hot: 0..1, the fifth program in amber
function schedule(g, { n = N, on = null, k = 0, hot = 0, a = 1 } = {}) {
  for (let r = 0; r < Math.min(N, Math.ceil(n)); r++) { const y = Y0 + r * HH, grown = clamp(n - r); let x = X0;
    for (let j = 0; j <= r; j++) { const w = turn(r, j) * UNIT, lit = on === null ? 1 : j === on ? 1 : lerp(1, 0.25, k), base = Math.max(0.16, 0.95 * 0.68 ** j), gap = w > 4 ? 2 : 0.4;
      const x1 = Math.min(x + w - gap, X0 + len(r) * UNIT * grown); if (x1 > x) g.with(c => { c.globalAlpha = a * (j === FIFTH && hot > 0 ? lerp(base, 1, hot) : base * lit * lerp(1, 0.45, hot)); c.fillStyle = j === FIFTH && hot > 0.5 ? C.amber : C.eq; c.fillRect(x, y, x1 - x, HH - 6); }); x += w; } }
}
const inside = (g, j, s, a) => { let x = X0; for (let i = 0; i < j; i++) x += turn(N - 1, i) * UNIT; say(g, s, x + turn(N - 1, j) * UNIT / 2, Y0 + (N - 1) * HH + 18, { size: 28, weight: 700, color: C.bg, alpha: a }); };
// d1 (voice: "1973" 2.2, "one program" 5.3, "every possible" 6.5, "half" 8.0, "quarter" 9.9, "and so on" 11.2)
function levin(g, s) {
  const t = s.lt, h = fade(t, 7.8, 8.1), q = fade(t, 9.7, 10.0), all = fade(t, 11.1, 11.5); stage(g, t, true); card(g, 'REASON 3', 'LEVIN’S PROGRAM, 1973', fade(t, 0.8));
  schedule(g, { n: seg(t, 4.6, 7.6) * N, on: q > 0 ? 1 : 0, k: h * (1 - all) }); inside(g, 0, 'half', h); inside(g, 1, '¼', q); say(g, 'one row = one round', X0 + 664, Y0 + 18, { align: 'right', size: 30, color: C.muted, alpha: fade(t, 5.2) }); say(g, 'width = steps', X0 + 664, Y0 + 58, { align: 'right', size: 30, color: C.muted, alpha: fade(t, 5.2) });
  head(g, 'THE STRANGEST REASON', 960, BAND, 104, { alpha: fade(t, 0.5) * (1 - fade(t, 4.9, 5.2)) }); head(g, 'EVERY PROGRAM GETS A TURN', 960, BAND, 104, { alpha: fade(t, 5.3, 5.7) }); say(g, 'each round is twice as long, and lets in one more program', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 5.6) });
}
// d2 (voice: "fast" 0.9, "so is Levin's" 1.5, "if P = NP" 2.6, "already written" 4.8, "can't prove" 6.3)
function written(g, s) {
  const t = s.lt, hot = fade(t, 0.6, 1.0); stage(g, t); card(g, 'REASON 3', 'LEVIN’S PROGRAM, 1973', 1); schedule(g, { hot }); say(g, 'Say the fifth program', X0 + 664, Y0 + 18, { align: 'right', size: 34, weight: 700, color: C.amber, alpha: hot }); say(g, 'is the fast one', X0 + 664, Y0 + 62, { align: 'right', size: 34, weight: 700, color: C.amber, alpha: hot });
  head(g, 'IF P = NP, IT’S ALREADY WRITTEN', 960, BAND, 104, { color: C.eq, alpha: fade(t, 2.6, 3.0) * (1 - fade(t, 5.7, 6.0)) }); head(g, 'WE CAN’T PROVE THAT IT’S FAST', 960, BAND, 104, { color: C.amber, alpha: fade(t, 6.0, 6.4) });
}
// d2b: one worked case. The fifth program needs NEED steps; its first turn that long is in the last round shown.
function slower(g, s) {
  const t = s.lt, a = fade(t, AT.fifth), b = fade(t, AT.under), y = Y0 + DONE * HH; let x = X0; for (let i = 0; i < FIFTH; i++) x += turn(DONE, i) * UNIT; const w = turn(DONE, FIFTH) * UNIT;
  stage(g, t); card(g, 'REASON 3', 'LEVIN’S PROGRAM, 1973', 1); schedule(g, { hot: 1 });
  if (a > 0) { g.with(c => { c.globalAlpha = a; c.strokeStyle = C.fg; c.lineWidth = 4; c.strokeRect(x - 4, y - 4, w + 6, HH + 2); }); g.line(x + w / 2, y - 6, x + w / 2, Y0 + 4.2 * HH, { color: C.fg, width: 3, glow: 0, alpha: a }); }
  say(g, `Needs ${NEED} steps? Its turn`, X0 + 664, Y0 + 2 * HH + 6, { align: 'right', size: 34, weight: 700, color: C.amber, alpha: a }); say(g, `that long comes here`, X0 + 664, Y0 + 3 * HH + 10, { align: 'right', size: 34, weight: 700, color: C.amber, alpha: a });
  head(g, 'SLOWER, BUT NOT HOPELESSLY', 960, BAND, 104, { alpha: fade(t, 0.5) * (1 - fade(t, AT.fifth - 0.3, AT.fifth)) }); head(g, `${fmt(TOTAL)} STEPS INSTEAD OF ${NEED}`, 960, BAND, 104, { alpha: a * (1 - fade(t, AT.under - 0.3, AT.under)) }); head(g, 'UNDER 128 TIMES, ON ANY MAP', 960, BAND, 104, { color: C.eq, alpha: b });
  say(g, 'counting the steps it runs; switching and checking add more, but stay polynomial', 960, SUB, { size: 30, color: C.muted, alpha: a });
}
const AT = { fifth: 3.2, under: 6.4 };
// d3 (voice: "built it" 1.3, "December 9" 3.2, "every part" 4.3, "what's missing" 6.3): the two proofs, up close in the stands
const NEAR = { x: 262, y: 322, z: 4.6 };
function built(g, s) {
  const t = s.lt, cam = F.camMix(BLUE, NEAR, easeInOut(seg(t, 0, 1.6))); F.draw(g, { cam, lit: LIT, dim: 0.16, a: { ...NOTRUTH, links: 0.8 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, LEV, cam, { r: 4 }); floor(g);
  [[MARK.clock, '1', 1.6], [MARK.machine, '2', 4.0]].forEach(([u, n, w]) => { const a = fade(t, w), [x, y] = ring(g, u, cam, { r: 20, a }); plate(g, x + 26, y - 21, 40, 42, { a: 0.95 * a }); head(g, n, x + 46, y + 2, 48, { color: C.amber, alpha: a }); });
  card(g, 'FOR THREE-COLORING', 'BUILT AND CHECKED', fade(t, 0.3)); const item = (n, s1, s2, y, a, col) => { head(g, n, X0, y, 64, { align: 'left', color: col, alpha: a }); say(g, s1, X0 + 56, y - 18, { align: 'left', size: 38, weight: 700, alpha: a }); say(g, s2, X0 + 56, y + 28, { align: 'left', size: 32, color: col, alpha: a }); };
  item('1', 'If it’s fast, then P = NP', 'proved December 8', 386, fade(t, 1.6), C.eq); item('2', 'It keeps up with every program', 'proved in parts, by December 9', 490, fade(t, 4.0), C.eq); item('3', 'It’s fast', 'open: nobody has proved it', 594, fade(t, 6.2), C.amber);
  head(g, 'P = NP, RESTING ON ONE MACHINE', 960, BAND, 104, { alpha: fade(t, 4.6, 5.0) * (1 - fade(t, 6.2, 6.5)) }); head(g, 'MISSING: PROOF THAT IT’S FAST', 960, BAND, 104, { color: C.amber, alpha: fade(t, 6.5, 6.9) }); say(g, 'ringed: OpenGoat’s two proofs, checked in Lean; a known construction, not new math', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.8) });
}
// d4 (voice: "Knuth believes" 0.9, "a fast method exists" 3.9, "whether or not" 5.5)
function knuth(g, s) {
  const t = s.lt, cam = F.camMix(NEAR, BLUE, easeInOut(seg(t, 0, 1.2))); F.draw(g, { cam, lit: LIT, dim: 0.14, a: { ...NOTRUTH, links: 1.4 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, LEV, cam, { r: 4 }); floor(g);
  card(g, 'WHO THINKS SO?', 'DONALD KNUTH', fade(t, 0.3)); ['“only a question about the', 'existence of a polynomial', 'time algorithm, not about', 'the knowledge of one”'].forEach((r, i) => say(g, r, X0, 386 + i * 58, { align: 'left', size: 46, weight: 700, color: C.amber, alpha: fade(t, 2.2) })); say(g, 'on P vs NP, in the 2019 poll', X0, 624, { align: 'left', size: 32, color: C.muted, alpha: fade(t, 2.2) });
  head(g, 'IT EXISTS, KNOWN OR NOT', 960, BAND, 104, { alpha: fade(t, 3.8, 4.2) }); say(g, `bright: ${fmt(G.levin.eq.n)} claims on Levin’s search and methods that exist but aren’t known`, 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.2) });
}
export default { id: 'c3', shots: { d1: [levin], d2: [written], d2b: [slower], d3: [built], d4: [knuth] } };
