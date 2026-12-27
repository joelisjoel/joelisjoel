// Opening: the heap of lemmas beside the question. Frame one is the finished title card and the thumbnail (house rule, Dec 27).
import { W, H, C, seg, easeOut, easeInOut, fade, lerp, TD, RD, NOW, fmt, ground, heap, heapKey, knot, gap, FULL, PER } from './lib.js';

function title(g, s) {
  const t = s.t, k = easeInOut(seg(t, 0, s.dur)), out = seg(t, s.dur - 0.35, s.dur), z = 0.9 + 0.03 * k;
  ground(g, { grid: 0.3 });
  heap(g, FULL, 600, 652, { z });
  gap(g, 1010, 390, 1240, 390, { label: '' });
  g.text('?', 1125, 322, { size: 120, font: 'title', weight: 700, color: C.amber });
  knot(g, 1500 + 8 * Math.sin(t * 2.1) * easeOut(seg(t, 0, 1.2)), 390, 1.08);
  g.text('Is OpenGoat getting closer?', W / 2, 744, { size: 144, font: 'title', weight: 700, color: C.fg });
  g.text('P VS NP  ·  A REVIEW OF THE APPROACH', W / 2, 858, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 3 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
}
// a1: the count climbs on "more than 400,000"; the question stays where it is
function count(g, s) {
  const t = s.lt, p = 0.03 + 0.97 * easeInOut(seg(t, 0, 3.7)), n = FULL * p;
  ground(g, { grid: 0.3 });
  heap(g, n, 620, 796, { z: 1.0 });
  g.text(fmt(RD.now.lemmas * p), 1430, 210, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0, 0.3) });
  g.text(`lemmas on OpenGoat's record, ${NOW}`, 1430, 312, { size: 36, font: 'sans', color: C.muted, alpha: fade(t, 0.1, 0.5) });
  g.text(`${fmt(RD.now.checked)} checked`, 1430, 400, { size: 72, font: 'title', weight: 700, color: C.tru, alpha: fade(t, 6.4, 7.0), spacing: 1 });
  heapKey(g, 110, 846, fade(t, 3.0, 3.6));
  g.text(`1 dot = ${PER} lemmas`, 700, 846, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.0, 3.6) });
  knot(g, 1575, 690, 0.95, { a: fade(t, 5.2, 5.8) });
  gap(g, 1090, 690, 1330, 690, { p: easeOut(seg(t, 9.6, 10.6)), a: fade(t, 9.6, 9.9), label: 'CLOSER?' });
}
export default { id: 'c0', shots: { t0: [title], a1: [count] } };
