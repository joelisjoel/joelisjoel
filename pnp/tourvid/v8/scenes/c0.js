// Opening: the heap of lemmas beside the question. Frame one is the finished title card and the thumbnail (house rule, Dec 27).
import { W, H, C, seg, easeOut, easeInOut, fade, lerp, TD, RD, NOW, fmt, ground, heap, heapKey, knot, gap, FULL, PER } from './lib.js';

function title(g, s) {
  const t = s.t, k = easeInOut(seg(t, 0, s.dur)), out = seg(t, s.dur - 0.35, s.dur), z = 0.97 + 0.03 * k;
  ground(g, { grid: 0.3 });
  heap(g, FULL, 600, 700, { z });
  gap(g, 1010, 420, 1240, 420, { label: '' });
  g.text('?', 1125, 352, { size: 120, font: 'title', weight: 700, color: C.amber });
  knot(g, 1500 + 8 * Math.sin(t * 2.1) * easeOut(seg(t, 0, 1.2)), 420, 1.08);
  g.text('Is OpenGoat getting closer?', W / 2, 826, { size: 150, font: 'title', weight: 700, color: C.fg });
  g.text('P VS NP  ·  A REVIEW OF THE APPROACH', W / 2, 936, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 3 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
}
// a1: the count climbs on "more than 400,000"; the question stays where it is
function count(g, s) {
  const t = s.lt, p = 0.03 + 0.97 * easeInOut(seg(t, 0, 3.7)), n = FULL * p;
  ground(g, { grid: 0.3 });
  heap(g, n, 620, 820, { z: 1.04 });
  g.text(fmt(RD.now.lemmas * p), 1430, 210, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0, 0.3) });
  g.text(`lemmas on OpenGoat's record, ${NOW}`, 1430, 312, { size: 36, font: 'sans', color: C.muted, alpha: fade(t, 0.1, 0.5) });
  g.text(`${fmt(RD.now.checked)} checked`, 1430, 400, { size: 72, font: 'title', weight: 700, color: C.tru, alpha: fade(t, 6.4, 7.0), spacing: 1 });
  heapKey(g, 110, 874, fade(t, 3.0, 3.6));
  g.text(`1 dot = ${PER} lemmas`, 700, 874, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.0, 3.6) });
  knot(g, 1575, 690, 0.95, { a: fade(t, 5.2, 5.8) });
  gap(g, 1090, 690, 1330, 690, { p: easeOut(seg(t, 9.6, 10.6)), a: fade(t, 9.6, 9.9), label: 'CLOSER?' });
}
// a2: what the review looks at
function plan(g, s) {
  const t = s.lt;
  ground(g, { grid: 0.3 });
  g.text('A REVIEW OF THE APPROACH', 310, 150, { size: 44, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0, 0.3), spacing: 3 }); g.line(310, 192, lerp(310, 1610, easeOut(seg(t, 0, 0.8))), 192, { color: C.rule, width: 4, glow: 0 });
  [['WHERE THE EFFORT GOES', 'eight lines of attack', 1.6], ['WHAT IT HAS REACHED', 'four tests', 2.7], ['WHAT IT MAY BE MISSING', 'three blind spots', 4.0]].forEach(([a, b, at], i) => {
    const y = 320 + i * 190, al = fade(t, at, at + 0.4), x = 420 - 40 * (1 - al);
    g.text(String(i + 1), x - 110, y + 4, { size: 130, font: 'title', weight: 700, color: C.amber, alpha: al });
    g.text(a, x, y - 14, { size: 92, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: al, spacing: 1 });
    g.text(b, x + 2, y + 54, { size: 38, font: 'sans', color: C.muted, align: 'left', alpha: al });
  });
}
export default { id: 'c0', shots: { t0: [title], a1: [count], a2: [plan] } };
