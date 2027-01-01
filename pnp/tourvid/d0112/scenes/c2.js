import { D, C, A, stage, line, head, mono, fade, seg, easeInOut, lerp } from './lib.js';
// The number line: how many multiplications two 2 by 2 grids need, 3 to 9. A method closes in from the right, a limit from the left.
const X = n => 300 + (n - 3) * 230, Y = 646, H = 52, lo0 = X(3) - 60, hi0 = X(9) + 60;
const wall = (g, x0, x1, a) => { if (a > 0 && x1 > x0) g.with(k => { k.globalAlpha *= a; k.fillStyle = C.rule; k.fillRect(x0, Y - H, x1 - x0, H * 2); }); };
function axis(g, lo, hi, a, glow = 0) { wall(g, lo0, lo, a); wall(g, hi, hi0, a); g.line(lo0, Y + H, hi0, Y + H, { color: C.muted, width: 3, glow: 0, alpha: a });
  if (lo > lo0) g.line(lo, Y - H - 14, lo, Y + H, { color: C.fg, width: 6, glow: 0, alpha: a }); if (hi < hi0) g.line(hi, Y - H - 14, hi, Y + H, { color: C.fg, width: 6, glow: 0, alpha: a });
  for (let n = 3; n <= 9; n++) { const out = X(n) < lo || X(n) > hi, q = n === 7 ? glow : 0; head(g, `${n}`, X(n), Y, lerp(64, 96, q), { color: q > 0.5 ? C.amber : out ? C.muted : C.fg, alpha: a * (out ? 0.55 : 1) }); } }
const NAMES = ['8 is enough', '7 is enough', 'At least 4', 'At least 7'], IN = [4.1, 5.0, 6.3, 7.6];   // when the voice says each
const HI = [X(8) + 115, X(7) + 115], LO = [X(4) - 115, X(7) - 115];
// c1 (voice: "One night in December" 0.1, "on the map" 2.6, "Eight" 4.2, "Seven" 5.1, "at least four" 6.4, "at least seven" 7.7)
function close(g, s) { const t = s.lt, k = IN.filter(x => t >= x).length - 1, m = (i, a, b) => lerp(a, b, easeInOut(seg(t, IN[i], IN[i] + 0.45))); stage(g, k >= 0 ? A[k] : null, k >= 0 ? fade(t, IN[k], IN[k] + 0.2) : 0);
  const hi = t < IN[1] ? m(0, hi0, HI[0]) : m(1, HI[0], HI[1]), lo = t < IN[3] ? m(2, lo0, LO[0]) : m(3, LO[0], LO[1]); axis(g, lo, hi, fade(t, 0.4, 0.9));
  mono(g, 'How many multiplications?', X(3) - 60, 562, { size: 30, align: 'left', alpha: fade(t, 0.8, 1.2) }); if (k >= 0) mono(g, `December 9, ${A[k].clock}`, X(9) + 60, 562, { size: 30, align: 'right', color: C.amber });
  line(g, 'OpenGoat’s agents close in', fade(t, 0.9, 1.3) * (1 - fade(t, 3.8, 4.0))); if (k >= 0) line(g, NAMES[k], fade(t, IN[k], IN[k] + 0.2)); }
// c2 (voice: "a method from above" 0.2, "a limit from below" 1.4, "no gap left" 3.0, "finished looks like" 5.0)
function done(g, s) { const t = s.lt; stage(g, A[3], 1 - fade(t, 0, 0.4)); axis(g, LO[1], HI[1], 1, fade(t, 2.8, 3.4)); mono(g, 'How many multiplications?', X(3) - 60, 562, { size: 30, align: 'left', alpha: 1 - fade(t, 1.2, 1.5) }); mono(g, `December 9, ${A[3].clock}`, X(9) + 60, 562, { size: 30, align: 'right', color: C.amber, alpha: 1 - fade(t, 0, 0.2) });
  mono(g, '← a method', X(8) + 115, 562, { size: 32, color: C.fg, alpha: fade(t, 0.3, 0.7) }); mono(g, 'a limit →', X(5), 562, { size: 32, color: C.fg, alpha: fade(t, 1.5, 1.9) });
  line(g, 'At least 7', 1 - fade(t, 0, 0.3)); line(g, `No gap left, after ${D.took} minutes`, fade(t, 2.8, 3.2) * (1 - fade(t, 4.4, 4.7))); line(g, 'That’s a finished answer: 7', fade(t, 4.8, 5.2), C.amber); }
export default { id: 'c2', shots: { c1: [close], c2: [done] } };
