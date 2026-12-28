// How far: the best published circuit bound against the powers it has to beat, and SAT on the Equal side.
import { C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade, arrow, power, lamp, chip } from './lib.js';
import { growth } from './growth.js';
import { map, FULL } from './map.js';

const N = 1000, fmt = n => Math.round(n).toLocaleString('en-US');   // the example size: 1,000 inputs
const d1 = (g, s) => {
  const t = s.lt, m = 1 - fade(t, 2.2, 2.7); ground(g, { grid: 0.25 });
  if (m > 0) g.with(c => { c.globalAlpha = m; map(g, FULL, { nexp: 1, true: 1, mcsp: 1, extra: 1, dim: 1, keep: ['circ', 'proofs', 'owf', 'dots'] }, s.T); });
  const a = fade(t, 2.5, 3.0); if (a <= 0) return;
  g.text('HOW MANY GATES?', 96, 170, { size: 66, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 1 });
  const b = { x: 120, y: 240, w: 900, h: 560 }, u = Math.log2(N), pow = [2, 3, 4, 5, 7];
  const { X, Y } = growth(g, b, { a, xs: u, hi: 34, powers: pow, proved: seg(t, 4.2, 6.2), fan: k => k === 2 ? seg(t, 9.0, 9.7) : k === 3 ? seg(t, 9.8, 10.5) : seg(t, 10.9 + k * 0.08, 11.6 + k * 0.08) });
  g.text('gates', b.x + 18, b.y + 6, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: a }); g.text('1,000 inputs', X(u), b.y + b.h + 34, { size: 30, font: 'sans', color: C.muted, align: 'right', alpha: a }); g.text('each axis doubles at even steps', b.x + b.w / 2 - 60, b.y + b.h + 34, { size: 28, font: 'sans', color: C.muted, alpha: a }); g.text('1', b.x, b.y + b.h + 34, { size: 30, font: 'sans', color: C.muted, alpha: a });
  const row = (y, big, small, col, al) => { g.text(big, 1218, y, { size: 74, font: 'title', weight: 700, color: col, align: 'left', alpha: al }); g.text(small, 1218, y + 56, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: al }); };
  g.text('AT 1,000 INPUTS', 1218, 216, { size: 30, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 5.0, 5.4) });
  row(640, fmt(3.1 * N), 'gates proved necessary (published 2022)', C.neq, fade(t, 5.4, 5.9)); row(496, fmt(N ** 2), 'n squared', C.fg, fade(t, 9.3, 9.8)); row(352, fmt(N ** 3), 'n cubed', C.fg, fade(t, 10.1, 10.6));
  g.text('and every power after', 1218, 276, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 11.6, 12.1) });
  g.text('an October 2026 preprint claims 3,500', 1218, 740, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 6.4, 6.9) });
};
const d2 = (g, s) => {   // in order of speed; the distances are not to scale, and the picture says so (F0.7)
  const t = s.lt, x0 = 200, x1 = 1720, y = 500; ground(g, { grid: 0.25 });
  g.text('3-SAT, SLOWEST TO FASTEST', 96, 200, { size: 66, font: 'title', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 0.2, 0.6), spacing: 1 });
  g.text('in order, not to scale', 96, 262, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 0.4, 0.8) });
  arrow(g, x0 - 60, y, x1 + 90, y, { color: C.muted, width: 5, p: easeOut(seg(t, 0.3, 1.0)), alpha: fade(t, 0.3, 0.5) });
  const stop = (x, base, exp, name, st, col, a) => { lamp(g, x, y, 24, st, { alpha: a, T: s.T, color: col }); power(g, base, exp, x, y - 92, { align: 'center', size: 56, esize: 34, color: col, alpha: a }); g.text(name, x, y + 76, { size: 36, font: 'sans', weight: 700, color: col, alpha: a }); };
  stop(330, '2', 'n', 'try everything', 'checked', C.fg, fade(t, 0.8, 1.2));
  const a2 = fade(t, 1.6, 2.1); stop(850, '2', 'O(n log log n / √log n)', 'claimed, October 2026', 'claimed', C.amber, a2);
  const a3 = fade(t, 5.9, 6.4); stop(1600, 'n', 'k', 'polynomial', 'open', C.eq, a3);
  g.text('this would give P = NP', 1600, y + 126, { size: 32, font: 'sans', color: C.muted, alpha: a3 });
  const gp = fade(t, 6.3, 6.9); g.line(880, 690, 1570, 690, { color: C.muted, width: 3, glow: 0, alpha: gp }); g.line(880, 672, 880, 708, { color: C.muted, width: 3, glow: 0, alpha: gp }); g.line(1570, 672, 1570, 708, { color: C.muted, width: 3, glow: 0, alpha: gp });
  g.text('nobody knows how to cross this gap', 1225, 742, { size: 34, font: 'sans', color: C.fg, alpha: gp });
};
export default { id: 'c3', shots: { d1: [d1], d2: [d2] } };
