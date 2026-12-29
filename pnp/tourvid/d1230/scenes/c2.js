// Why it is true: every such network, colored. Then the one that shows where three colors stop.
import { D, C, G, HUE, seg, easeOut, easeInOut, lerp, fade, ground, head, say, box, wall, fmt } from './lib.js';
function all(g, s) {
  const t = s.lt, hi = easeInOut(seg(t, s.dur - 2.6, s.dur - 1.9));
  ground(g, { grid: 0.2 });
  wall(g, { y: 116, upto: easeInOut(seg(t, 1.2, 5.2)), hi });
  g.text(fmt(G.graphs.length), 102, 800, { size: 100, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 3.6) });
  say(g, 'networks: every one with up to seven dots and no triangle', 262, 806, { size: 38, color: C.fg, alpha: fade(t, 3.6) * (1 - hi) });
  say(g, `${G.needs[3]} need all three colors. None needs a fourth`, 262, 806, { size: 38, color: C.fg, weight: 700, alpha: hi });
}
// The Grötzsch graph: a ring of five, five more joined to their neighbors, one in the middle
const Z = G.groetzsch, at = [...Array(11)].map((_, v) => { if (v === 10) return [600, 470]; const i = v % 5, a = -Math.PI / 2 + i * 2 * Math.PI / 5, R = v < 5 ? 330 : 165; return [600 + R * Math.cos(a), 480 + R * Math.sin(a)]; });
function eleven(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 1.3, 3.2)) * Z.e.length, col = s.dur - 2.4;
  ground(g, { grid: 0.25 });
  Z.e.forEach(([i, j], k) => { const q = Math.min(1, Math.max(0, p - k)); if (q > 0) g.line(...at[i], lerp(at[i][0], at[j][0], q), lerp(at[i][1], at[j][1], q), { color: '#7b8a84', width: 6, glow: 0 }); });
  at.forEach((xy, v) => { const on = fade(t, col + v * 0.08, col + v * 0.08 + 0.2), last = Z.c[v] === 3; g.dot(...xy, 26, { color: '#5d6a65', glow: 0, alpha: fade(t, 0.9, 1.2) }); g.dot(...xy, last ? 34 : 26, { color: HUE[Z.c[v]], glow: 0, alpha: on }); });
  const X = 1090;
  head(g, 'ELEVEN DOTS', X, 270, 120, { alpha: fade(t, 1.3) });
  say(g, `${Z.e.length} links, no triangle`, X, 380, { size: 46, color: C.fg, weight: 700, alpha: fade(t, 2.4) });
  say(g, 'Three colors fail.', X, 490, { size: 46, color: C.fg, weight: 700, alpha: fade(t, col) });
  g.dot(X + 20, 560, 18, { color: C.amber, glow: 0, alpha: fade(t, col + 0.8) }); say(g, 'needs a fourth', X + 56, 562, { size: 40, color: C.amber, weight: 700, alpha: fade(t, col + 0.8) });
  say(g, 'The Grötzsch graph: the smallest', X, 690, { size: 34, alpha: fade(t, col + 0.8) }); say(g, 'triangle-free network that needs four', X, 736, { size: 34, alpha: fade(t, col + 0.8) });
}
const STEPS = [['One lemma', 'Up to 7 dots, no triangle: 3 colors do'], ['is for a question', 'The smallest special network that needs four?'], ['which is for a question', 'Which networks can be colored fast?'], ['which is for', 'EQUAL: P = NP']];
function climb(g, s) {
  const t = s.lt, on = [0, 3.0, 4.6, 6.0], h = 132, gapY = 54, y0 = 756;
  ground(g, { grid: 0.25 });
  STEPS.forEach(([k, str], i) => {
    const a = i ? fade(t, on[i], on[i] + 0.35) : 1, y = y0 - i * (h + gapY) - 40, last = i === 3, x = 330, w = 1260, below = y + h + gapY;
    if (a < 1) box(g, x, y, w, h, 18, { stroke: '#33413a', width: 3, dash: [16, 14], a: 1 - a }); if (a <= 0) return;
    if (i) g.line(960, below, 960, lerp(below, y + h + 4, easeOut(seg(t, on[i] - 0.25, on[i] + 0.15))), { color: C.amber, width: 7, glow: 0 });
    box(g, x, y, w, h, 18, { fill: last ? C.eq : '#13202e', stroke: last ? null : C.eq, width: 4, a });
    g.text(k, x + 34, y + (last ? 26 : 36), { size: 28, font: 'mono', color: last ? '#04101d' : C.muted, align: 'left', alpha: a });
    g.text(str, x + 34, y + (last ? 90 : 89), { size: last ? 66 : 48, font: last ? 'title' : 'sans', weight: 700, color: last ? '#04101d' : C.fg, align: 'left', alpha: a });
  });
}
export default { id: 'c2', shots: { c1: [all], c2: [eleven], c3: [climb] } };
