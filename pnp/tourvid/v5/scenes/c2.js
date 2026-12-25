// Chapter 2, "For equal": the two lines aimed at P = NP, in the same frame as chapter 1 (header, middle picture,
// track). 7: faster algorithms, aimed at SAT and so at every NP problem at once (F1.3). 8: a fast method proved to
// exist but never found, the path Knuth expects (F3.7), as graph minors do for other problems (F3.6).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { LINE, header, track, quoteBlock, roundRect, dashed } from './lib.js';

const fadeIn = (t, a, b) => easeOut(seg(t, a, b));
const FAST = LINE.fastalg, EXIST = LINE.exist;

// SAT at the hub: every NP problem translates into it (F1.3), so one fast method for SAT is one for all of them.
const SPOKES = 22;
function hub(g, t, a) {
  const cx = 960, cy = 418, rx = 600, ry = 112;
  for (let i = 0; i < SPOKES; i++) {
    const ang = (i / SPOKES) * Math.PI * 2 + 0.07, x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
    const p = seg(t, 2.1 + i * 0.06, 2.6 + i * 0.06);
    if (p <= 0) continue;
    g.line(lerp(x, cx, 0), lerp(y, cy, 0), lerp(x, cx, easeOut(p) * 0.88), lerp(y, cy, easeOut(p) * 0.88), { color: C.eq, width: 2, glow: 0, alpha: a * 0.45 });
    g.dot(x, y, 10, { color: C.eq, glow: 0, alpha: a * easeOut(p) });
  }
  const ha = fadeIn(t, 1.0, 1.5) * a;
  g.circle(cx, cy, 66 * (0.7 + 0.3 * backOut(seg(t, 1.0, 1.5))), { color: C.eq, width: 5, glow: 0, alpha: ha, fill: C.eqZone });
  g.text('SAT', cx, cy + 4, { size: 60, font: 'title', weight: 700, color: C.eq, alpha: ha });
  g.text('every NP problem translates into SAT', cx, 572, { size: 30, font: 'mono', color: C.muted, alpha: fadeIn(t, 3.0, 3.5) * a });
}
function fast(g, s) {
  ground(g);
  const t = s.lt;
  header(g, FAST, fadeIn(t, 0.1, 0.6));
  hub(g, t, 1);
  track(g, FAST, { r: [seg(t, 1.0, 1.5), seg(t, 1.5, 2.0), seg(t, 2.0, 2.5)] });
}

// Exists, but unknown: the method's box is proved to hold something, and nobody can open it.
function box(g, t, a) {
  const x = 150, y = 300, w = 520, h = 190;
  const ba = fadeIn(t, 4.8, 5.3) * a;
  g.with(c => { c.globalAlpha = ba; c.fillStyle = C.eqZone; c.beginPath(); c.roundRect(x, y, w, h, 16); c.fill(); });
  roundRect(g, x, y, w, h, 16, { stroke: C.eq, width: 4, a: ba, dash: [16, 12] });
  g.text('A FAST METHOD', x + w / 2, y + 48, { size: 34, font: 'mono', weight: 700, color: C.eq, alpha: ba, spacing: 2 });
  g.text('?', x + w / 2, y + 128, { size: 110, font: 'title', weight: 700, color: C.fg, alpha: ba });
  g.text('proved to exist,', x + w / 2, y + h + 42, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: fadeIn(t, 8.4, 8.9) * a });
  g.text('never found', x + w / 2, y + h + 86, { size: 34, font: 'sans', weight: 700, color: C.amber, alpha: fadeIn(t, 9.4, 9.9) * a });
}
function exist(g, s) {
  ground(g);
  const t = s.lt;
  header(g, EXIST);
  box(g, t, 1);
  // Knuth, 2014 (F3.7)
  quoteBlock(g, 'Such a proof will almost surely be nonconstructive.', 'DONALD KNUTH · 2014',
    { x: 830, y: 330, w: 930, size: 50, p: t > 5.5 ? 1 : 0, rev: seg(t, 5.6, 7.6), whoA: fadeIn(t, 6.2, 6.8) });
  track(g, EXIST, { r: [seg(t, 5.3, 5.8), seg(t, 5.9, 6.4), seg(t, 6.5, 7.0)] });
}

export default {
  id: 'c2',
  shots: {
    c1: [{ draw: fast, w: 4.5 }, { draw: exist, w: 7.5 }],
  },
};
