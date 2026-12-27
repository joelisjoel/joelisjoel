// The verdict: the four results together, what staying the course would build, and what to watch for.
import { W, H, C, seg, easeOut, easeInOut, clamp, fade, lerp, ground, roundRect, dashed, heap, knot, gap, said, FULL } from './lib.js';

const RES = [['A road?', 'Drawn, not built', 0], ['A milestone?', 'None found', 0], ['A closing gap?', 'Not shown', 0], ['Honest corrections?', 'Mostly', 1]];
function verdict(g, s) {   // g1: the work is steady; the question is no closer that we can show
  const t = s.lt; ground(g, { grid: 0.3 });
  RES.forEach(([q, r, ok], i) => { const y = 180 + i * 104, a = fade(t, 0.15 + i * 0.12, 0.5 + i * 0.12), hot = ok ? fade(t, 4.4, 4.9) : fade(t, 5.7, 6.2); g.circle(136, y, 34, { color: C.amber, width: 4, glow: 0, alpha: a, fill: C.bg }); g.text(String(i + 1), 136, y + 3, { size: 46, font: 'title', weight: 700, color: C.amber, alpha: a }); g.text(q, 196, y + 3, { size: 62, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a }); g.text(r.toUpperCase(), 1824, y + 3, { size: 62, font: 'title', weight: 700, color: ok ? C.green : C.amber, align: 'right', alpha: a * (0.45 + 0.55 * hot), spacing: 1 }); g.line(96, y + 52, 1824, y + 52, { color: C.rule, width: 2, glow: 0, alpha: a }); });
  const a1 = fade(t, 1.9, 2.4), a2 = fade(t, 7.0, 7.5);
  roundRect(g, 96, 610, 840, 230, 18, { stroke: C.green, width: 5, fill: 'rgba(127,214,160,0.08)', a: a1 }); g.text('STEADY', 516, 690, { size: 110, font: 'title', weight: 700, color: C.green, alpha: a1, spacing: 3 }); g.text('at checking, and at saying what doesn’t count', 516, 784, { size: 34, font: 'sans', color: C.fg, alpha: fade(t, 2.7, 3.2) });
  roundRect(g, 984, 610, 840, 230, 18, { stroke: C.amber, width: 5, fill: 'rgba(255,181,71,0.08)', a: a2 }); g.text('CLOSER?', 1404, 690, { size: 110, font: 'title', weight: 700, color: C.amber, alpha: a2, spacing: 3 }); g.text('nothing we found shows it', 1404, 784, { size: 38, font: 'sans', color: C.fg, alpha: fade(t, 7.6, 8.1) });
}
// g2: courses of checked facts laid like a foundation; the keystone above them is missing
function library(g, s) {
  const t = s.lt, p = seg(t, 0, 4.2), rows = 5, y0 = 846, bh = 56; ground(g, { grid: 0.3 });
  for (let r = 0; r < rows; r++) { const n = 14 - r, bw = 118, x0 = W / 2 - n * bw / 2; for (let i = 0; i < n; i++) { const k = r * 14 + i, a = easeOut(clamp(p * (rows * 14 + 8) - k)); if (a <= 0) continue; roundRect(g, x0 + i * bw + 4, y0 - (r + 1) * bh + 4 - (1 - a) * 30, bw - 8, bh - 8, 6, { fill: '#1a231f', stroke: C.tru, width: 3, a }); } }
  const la = fade(t, 2.4, 2.9); roundRect(g, W / 2 - 500, y0 - 3 * bh - 8, 1000, bh + 16, 12, { fill: C.bg, stroke: C.tru, width: 4, a: la }); g.text('A GROWING LIBRARY OF CHECKED FACTS', W / 2, y0 - 2.5 * bh + 3, { size: 58, font: 'title', weight: 700, color: C.fg, alpha: la, spacing: 2 });
  const a = fade(t, 4.6, 5.1), top = y0 - rows * bh; roundRect(g, W / 2 - 330, top - 146, 660, 128, 16, { stroke: C.amber, width: 5, dash: [18, 14], a }); g.text(t < 8.6 ? 'A BREAKTHROUGH?' : 'STILL MISSING', W / 2, top - 78, { size: 76, font: 'title', weight: 700, color: C.amber, alpha: a, spacing: 3 });
  dashed(g, W / 2, top - 156, W / 2, 330, { color: C.amber, width: 4, a: a * 0.8 });
  const q = seg(t, 8.9, 10.2); said(g, 'a method that survives negation', 'OpenGoat · Dec 24, 2026', 340, 170, 1300, { size: 76, r: q > 0 ? 1 : 0, a: easeOut(q * 3), wa: fade(t, 7.7, 8.2) });
}
function watch(g, s) {   // g3
  const t = s.lt; ground(g, { grid: 0.3 });
  heap(g, FULL, 560, 850, { z: 0.53, a: 0.45 }); knot(g, 1440, 700, 1, { a: 0.9 });
  g.text("DON'T WATCH THE COUNT.", W / 2, 260, { size: 140, font: 'title', weight: 700, color: C.muted, alpha: fade(t, 0.1, 0.5) });
  g.text('WATCH FOR THE METHOD.', W / 2, 410, { size: 140, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 1.6, 2.0) });
}
export default { id: 'c5', shots: { g1: [verdict], g2: [library], g3: [watch] } };
