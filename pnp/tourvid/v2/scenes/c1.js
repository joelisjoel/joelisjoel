// The evidence.
import { glow, F, C, FAST, BLUE, RED, card, sans, seg, easeInOut, clamp, lerp, fade, fmt, head, say, mono, plate, floor, sides, NOTRUTH, BAND, SUB } from './lib.js';
const row = (g, s, x, y, a, o = {}) => say(g, s, x, y, { align: 'left', size: 40, alpha: a, ...o });
// b1: the claims on this map that hunt for a fast method, too
function search(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 1.0, 5.2)), on = FAST.slice(0, Math.ceil(FAST.length * k)); F.draw(g, { cam: BLUE, lit: new Set(on), dim: lerp(0.5, 0.09, fade(t, 0, 1)), a: { ...NOTRUTH, links: 2.2 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, on, BLUE); floor(g);
  const x = 1064, a = fade(t, 0.3); card(g, x, 'REASON 1', 'THE LONG SEARCH', a, C.fg); row(g, 'Half a century of looking for one fast', x + 48, 376, fade(t, 1.6), { size: sans(g, 'Half a century of looking for one fast', 40, 664) }); row(g, 'method for the hardest problems in NP.', x + 48, 430, fade(t, 3.4), { size: sans(g, 'method for the hardest problems in NP.', 40, 664) });
  row(g, 'Nobody has found one.', x + 48, 540, fade(t, 7.1), { size: 50, weight: 700, color: C.amber });
  head(g, fmt(on.length), 960, BAND - 6, 118, { color: C.eq, alpha: fade(t, 1.0) }); say(g, 'claims on this map hunt for one, too', 960, SUB + 4, { color: C.muted, alpha: fade(t, 1.0) });
}
// b2: Set Cover, where the best method and the best hardness proof meet (F2.8). Across: how close to the best answer a fast method is sure to get.
function fence(g, s) {
  const t = s.lt, X0 = 220, X1 = 1700, M = 960, p = easeInOut(seg(t, 4.2, 5.4)), q = easeInOut(seg(t, 5.7, 6.9)), z = fade(t, 7.1, 7.5);
  F.draw(g, { a: { ...NOTRUTH, links: 1.2, all: 0.6 }, boost: 1.4 }); plate(g, 96, 150, 1728, 520, { a: 0.86 });
  mono(g, 'REASON 2', 144, 200, { align: 'left', size: 32, color: C.fg, alpha: fade(t, 0.2) }); head(g, 'A STRANGE COINCIDENCE', 144, 280, 104, { align: 'left', alpha: fade(t, 0.3) });
  row(g, 'Set Cover: pick the fewest sets that cover everything', 144, 366, fade(t, 2.0), { color: C.muted, size: 34 });
  g.with(c => { c.fillStyle = C.eq; c.fillRect(X1 - (X1 - M) * p, 440, (X1 - M) * p, 56); c.fillStyle = C.neq; c.fillRect(X0, 440, (M - X0) * q, 56); });
  say(g, 'a fast method always gets this close', X1, 536, { align: 'right', size: 34, color: C.eq, weight: 700, alpha: fade(t, 4.4) }); say(g, 'any closer is as hard as all of NP', X0, 536, { align: 'left', size: 34, color: C.neq, weight: 700, alpha: fade(t, 5.8) });
  say(g, '◄ closer to the best answer', X0, 412, { align: 'left', size: 28, color: C.muted, alpha: fade(t, 3.4) }); g.line(M, 416, M, 520, { color: C.amber, width: 8, glow: 0, alpha: z }); say(g, 'both stop here: about ln n times the best', M, 612, { size: 40, weight: 700, color: C.amber, alpha: z });
  head(g, 'IF P = NP, WHY WOULD THEY MEET?', 960, BAND, 96, { alpha: fade(t, 8.9, 9.3) });
}
// b3: one expert's stated confidence, on a scale from 90% to 100% (F2.15)
const PT = [['before', 97, 0.6], ['after a claimed', 95, AT_()[0]], ['after claimed proofs', 96, AT_()[1]]], SUBL = ['October', '3-SAT method', 'of VP ≠ VNP'];
function AT_() { return [6.2, 10.1]; }
function sure(g, s) {
  const t = s.lt, y = v => lerp(610, 270, (v - 90) / 10), x = i => 620 + i * 460; F.draw(g, { a: { ...NOTRUTH, links: 1.2, all: 0.6 }, boost: 1.4 }); plate(g, 96, 150, 1728, 520, { a: 0.86 });
  mono(g, 'HOW SURE IS SCOTT AARONSON OF P ≠ NP?', 144, 200, { align: 'left', size: 32, color: C.fg, alpha: fade(t, 0.2) });
  for (const v of [90, 95, 100]) { g.line(300, y(v), 1760, y(v), { color: C.muted, width: 1.5, glow: 0, alpha: 0.45 }); mono(g, v + '%', 270, y(v), { align: 'right', size: 30 }); }
  PT.forEach(([l, v, w], i) => { const a = fade(t, w, w + 0.4); if (i) { const k = easeInOut(seg(t, w - 0.6, w + 0.2)); if (k > 0) g.line(x(i - 1), y(PT[i - 1][1]), lerp(x(i - 1), x(i), k), lerp(y(PT[i - 1][1]), y(v), k), { color: C.neq, width: 6, glow: 0 }); }
    g.dot(x(i), y(v), 15 * a, { color: C.neq, glow: 0 }); head(g, v + '%', x(i), y(v) - 62, 82, { alpha: a }); say(g, l, x(i), y(v) + 50, { size: 32, alpha: a }); say(g, SUBL[i], x(i), y(v) + 90, { size: 32, alpha: a }); });
  head(g, 'SURE CAN MOVE', 960, BAND, 104, { color: C.amber, alpha: fade(t, 10.8, 11.2) });
}
export default { id: 'c1', shots: { b1: [search], b2: [fence], b3: [sure] } };
