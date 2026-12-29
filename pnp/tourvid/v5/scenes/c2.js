// The lines for equal.
import { F, C, seg, easeInOut, fade, lerp, fmt, head, say, BAND, SUB, FAST, EXI } from './lib.js';
import { field, panel, zones, box, total, split } from './show.js';
const grow = (t, a, b) => easeInOut(seg(t, a, b));
// c1 (voice: "faster algorithm" 2.0, "SAT" 4.7, "every problem" 6.1, "a third" 8.5)
function faster(g, s) { const t = s.lt, k = fade(t, 8.3, 8.7); field(g, FAST, grow(t, 0.6, 4.4), k > 0.5 ? { spot: new Set(FAST.gone), dim: 0.09 } : {});
  panel(g, FAST, '1 · FOR EQUAL', 'A FASTER ALGORITHM', [['Solve one problem like SAT fast enough,', 3.3], ['and every problem in NP falls with it.', 5.8]], ['One fast method would settle it all', 'SAT is “NP-complete”: every problem', 6.4, 'in NP can be turned into it'], t, [0.3]);
  total(g, FAST, grow(t, 0.6, 4.4), fade(t, 0.6, 1.0) * (1 - fade(t, 8.0, 8.3))); head(g, fmt(FAST.gone.length), 960, BAND - 6, 118, { alpha: k }); say(g, `withdrawn, ${Math.round(100 * FAST.gone.length / FAST.n)}% of the line`, 960, SUB + 4, { color: C.muted, alpha: k }); }
// c2 (voice: "exists" 3.5, "nobody will ever find" 4.7, "few claims" 6.1, "almost none" 7.8)
function exists(g, s) { const t = s.lt, k = fade(t, 7.6, 8.0); field(g, EXI, grow(t, 0.6, 2.6)); zones(g, EXI, k); box(g, EXI, 0.805, 0.99, k);
  panel(g, EXI, '2 · FOR EQUAL', 'IT EXISTS, UNFOUND', [['A fast method exists,', 2.6], ['but nobody ever finds it.', 4.3]], ['“human beings will never|know such a value”', 'Donald Knuth, 2014, on how fast it would be', 4.7], t, [0.3]); total(g, EXI, grow(t, 6.0, 6.8), fade(t, 6.0, 6.3) * (1 - fade(t, 7.3, 7.6))); split(g, EXI, k); }
export default { id: 'c2', shots: { c1: [faster], c2: [exists] } };
