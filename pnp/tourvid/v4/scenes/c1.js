// Equal needs one program from the list.
import { F, C, EQ, BLUE, COLS, ROWS, list, card, seg, easeInOut, lerp, fade, head, say, floor, NOTRUTH, BAND, SUB } from './lib.js';
const PX = 1064, LIT = new Set(EQ), T1 = 5.3, STEP = 0.45;   // the frame moves down the list one program at a time, from the word "one" on
const at = (t, from) => from + Math.max(0, Math.floor((t - T1) / STEP));
const B1 = 11.5, B2 = 5.5, END1 = at(B1 - 1e-6, 0), END2 = END1 + Math.floor(B2 / STEP);
function stage(g, t, first) { const cam = first ? F.camMix(F.HOME, BLUE, easeInOut(seg(t, 0, 1.4))) : BLUE; F.draw(g, { cam, lit: LIT, dim: 0.3, a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 0.75, '1': first ? lerp(1, 0.45, seg(t, 0, 1.4)) : 0.45 }, boost: 1.4 }); floor(g, first ? seg(t, 0.4, 1.2) : 1); }
// b1 (voice: "zeros and ones" 1.5, "a list of them all" 3.4, "one of them" 5.3, "is enough" 5.9, "three-coloring" 8.0, "fast" 8.9, "every time" 9.5)
function one(g, s) {
  const t = s.lt, i = at(t, 0); stage(g, t, true); card(g, PX, 'EQUAL NEEDS', 'ONE PROGRAM', fade(t, 0.9), C.eq); list(g, PX, { a: fade(t, 1.4), shown: seg(t, 1.4, 4.6) * COLS * ROWS, mark: k => t >= T1 && k === i ? 1 : 0 });
  head(g, 'A LIST OF EVERY PROGRAM', 960, BAND, 104, { alpha: fade(t, 2.8, 3.2) * (1 - fade(t, 5.2, 5.5)) }); head(g, 'ONE OF THEM IS ENOUGH', 960, BAND, 104, { color: C.eq, alpha: fade(t, 5.7, 6.1) });
  say(g, 'every string of zeros and ones, shortest first', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.8) * (1 - fade(t, 8.0, 8.3)) }); say(g, 'if it solves three-coloring, fast, every time', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 8.4) });
}
// b2 (voice: "overnight" 1.0, "finds the method" 2.3, "proves that it works" 3.7)
function overnight(g, s) {
  const t = s.lt, i = END1 + Math.floor(t / STEP); stage(g, t); card(g, PX, 'EQUAL NEEDS', 'ONE PROGRAM', 1, C.eq); list(g, PX, { mark: k => k === i ? 1 : 0 });
  head(g, 'IT COULD COME OVERNIGHT', 960, BAND, 104, { color: C.eq, alpha: fade(t, 0.8, 1.2) }); say(g, 'find it, and prove that it works', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.2) });
}
// b3 (voice: "fail overnight" 0.4, "one map" 2.0, "goes wrong" 3.0, "finished" 4.2): the program looked at is struck out
function fail(g, s) {
  const t = s.lt, out = t >= 4.1; stage(g, t); card(g, PX, 'EQUAL NEEDS', 'ONE PROGRAM', 1, C.eq); list(g, PX, { mark: k => k === END2 ? (out ? 2 : 1) : 0, strike: C.amber });
  head(g, 'IT CAN FAIL OVERNIGHT, TOO', 960, BAND, 104, { alpha: fade(t, 0.3, 0.7) }); say(g, 'one map where it goes wrong, and that program is out', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.0) });
}
if (END2 >= COLS * ROWS) throw new Error('the frame runs off the list');
export default { id: 'c1', shots: { b1: [one], b2: [overnight], b3: [fail] } };
