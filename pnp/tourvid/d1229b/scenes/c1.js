// Equal's biggest circle: what the question asks, and that it is still open.
import { field, discs, D, F, C, TOP, sides, floor, leader, card, plate, head, say, mono, fade, fmt, seg, lerp, easeInOut, BAND, SUB, rad } from './lib.js';
const HOT = new Set([TOP]), CAM = { x: TOP.u.x + 290, y: TOP.u.y - 12, z: 1.9 }, at = cam => F.at(TOP.u, cam);
const share = 100 * TOP.n / D.total.eq;
// c1 (voice: "one question" 1.4, "26,000" 2.9, "a third" 5.5)
function biggest(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.2, 2.0)), cam = F.camMix(F.HOME, CAM, p); field(g, cam, { dim: lerp(0.6, 0.3, p) }); discs(g, cam, { hot: HOT, dim: lerp(1, 0.35, p) }); sides(g, 1 - p); floor(g, p); plate(g, 0, 0, 1920, 100, { fill: C.bg, a: p });
  const [x, y] = at(cam), a = fade(t, 2.7, 3.1); plate(g, 900, 250, 800, 330, { edge: C.eq, a }); head(g, fmt(Math.round(TOP.n / 1000) * 1000), 1300, 380, 230, { color: C.eq, alpha: a }); say(g, 'new tasks for this one question', 1300, 520, { size: 42, alpha: a }); leader(g, [x, y], [900, 480], { r: rad(TOP.n, cam.z), a });
  head(g, 'A THIRD OF EQUAL’S NEW WORK', 960, BAND, 112, { color: C.amber, alpha: fade(t, 5.2, 5.6) }); say(g, `${fmt(TOP.n)} of ${fmt(D.total.eq)} tasks, ${share.toFixed(0)}%`, 960, SUB, { color: C.muted, alpha: fade(t, 5.6, 6.0) }); }
// c2 (voice: "list of colors" 2.4, "match one color" 4.3, "crossed out" 5.8, "at most twice" 8.5). The list is an example, made up to show the rule: letters stand for the three colors.
const ROWS = [['B', 0], ['A', 1], ['B', 0], ['?', 0], ['C', 1]];
function rule(g, s) { const t = s.lt; field(g, CAM, { dim: 0.3 }); discs(g, CAM, { hot: HOT, dim: 0.35 }); floor(g); plate(g, 0, 0, 1920, 100, { fill: C.bg }); const [x, y] = at(CAM), a = fade(t, 0.2, 0.7), X = 900; plate(g, X, 214, 880, 470, { edge: C.eq, a }); leader(g, [x, y], [X, 500], { r: rad(TOP.n, CAM.z), a });
  mono(g, 'STILL OPEN, FOR EQUAL', X + 40, 256, { align: 'left', size: 30, color: C.eq, alpha: a }); say(g, 'the color to match', X + 40, 330, { align: 'left', size: 36, alpha: fade(t, 4.2, 4.6) }); chip(g, X + 420, 330, 'B', fade(t, 4.2, 4.6), C.amber);
  ROWS.forEach(([k, out], i) => { const y0 = 404 + i * 58, b = fade(t, 2.2 + i * 0.16, 2.6 + i * 0.16), q = out ? fade(t, 5.7 + i * 0.1, 6.0 + i * 0.1) : 0, ok = out ? q : fade(t, 4.6 + i * 0.1, 4.9 + i * 0.1); mono(g, `row ${i + 1}`, X + 40, y0, { align: 'left', size: 30, alpha: b }); chip(g, X + 190, y0, k, b * (1 - 0.6 * q));
    if (q > 0) g.line(X + 150, y0, lerp(X + 150, X + 390, q), y0, { color: C.fg, width: 5, glow: 0 }); say(g, out ? 'crossed out: fine' : k === '?' ? 'one may have no color' : 'matches', X + 420, y0, { align: 'left', size: 34, color: k === '?' ? C.muted : C.fg, alpha: ok }); });
  head(g, 'CAN A TINY PROGRAM CHECK THIS LIST?', 960, BAND, 100, { alpha: fade(t, 1.0, 1.4) * (1 - fade(t, 6.8, 7.1)) }); head(g, 'READING EACH BIT AT MOST TWICE', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.7, 8.1) }); say(g, 'for a list of any length. The letters are an example', 960, SUB, { color: C.muted, alpha: fade(t, 7.7, 8.1) }); }
function chip(g, x, y, k, a, edge = '#8b9992') { if (a <= 0) return; g.with(c => { c.globalAlpha = a; c.strokeStyle = edge; c.lineWidth = 4; c.setLineDash(k === '?' ? [8, 7] : []); c.beginPath(); c.roundRect(x - 34, y - 23, 68, 46, 10); c.stroke(); }); mono(g, k, x, y + 1, { size: 32, color: C.fg, alpha: a }); }
// c3 (voice: "still open" 1.6)
function open(g, s) { const t = s.lt; rule(g, { lt: 60 }); plate(g, 0, 712, 1920, 200, { fill: C.bg }); head(g, 'STILL OPEN', 960, BAND, 124, { color: C.amber, alpha: fade(t, 1.3, 1.6) }); say(g, 'no proof and no counterexample yet', 960, SUB, { color: C.muted, alpha: fade(t, 1.6, 2.0) }); }
export default { id: 'c1', shots: { c1: [biggest], c2: [rule], c3: [open] } };
