// "Four tests", one and two: is there a road (F7.1, F7.2), and has a milestone fallen (F7.11, F7.3, section 6).
import { W, H, C, seg, easeOut, easeInOut, clamp, fade, lerp, ground, test, said, roundRect, dashed, rng } from './lib.js';
import { ITEMS, lamp, arrow } from '../../v6/scenes/lib.js';

// a small map-like graph that three colours can fill: nodes, links, colours (checked below: no link joins two alike)
const N = [[0, -150, 0], [142, -46, 1], [88, 122, 2], [-88, 122, 1], [-142, -46, 2], [0, -58, 1], [56, -18, 2], [34, 48, 0], [-34, 48, 2], [-56, -18, 0]];
const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5]].filter(([a, b]) => N[a][2] !== N[b][2]);
const INK = ['#7fd6a0', '#ffb547', '#c7a6ff'];
function graph(g, x, y, z, { a = 1, p = 1 } = {}) {
  E.forEach(([i, j]) => g.line(x + N[i][0] * z, y + N[i][1] * z, x + N[j][0] * z, y + N[j][1] * z, { color: C.muted, width: 3, glow: 0, alpha: a * 0.7 }));
  N.forEach(([nx, ny, c], i) => { const q = clamp(p * N.length - i); g.circle(x + nx * z, y + ny * z, 17 * Math.sqrt(z), { color: C.fg, width: 3, glow: 0, alpha: a, fill: C.bg }); if (q > 0) g.dot(x + nx * z, y + ny * z, 15 * Math.sqrt(z), { color: INK[c], alpha: a * q }); });
}
const RY = 500, P1 = 360, P2 = 960, P3 = 1560;
function road(g, { a1 = 1, a2 = 1, a3 = 1, r1 = 1, r2 = 1, col = 1, missing = 0, y = RY } = {}) {
  const box = (x, w, t1, t2, a, o = {}) => { roundRect(g, x - w / 2, y - 96, w, 192, 16, { fill: '#111815', stroke: o.stroke || C.eq, width: 4, a, dash: o.dash }); g.text(t1, x, y - 22, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 1 }); g.text(t2, x, y + 36, { size: 32, font: 'sans', color: C.muted, alpha: a }); };
  graph(g, P1 - 60, y, 0.95, { a: a1, p: col });
  arrow(g, P1 + 120, y, P2 - 232, y, { color: C.eq, width: 6, p: r1, alpha: a2 });
  box(P2, 430, 'ONE FAST RULE', 'right on every graph', a2, missing > 0.5 ? { stroke: C.amber, dash: [14, 12] } : {});
  arrow(g, P2 + 235, y, P3 - 160, y, { color: C.eq, width: 6, p: r2, alpha: a3 });
  roundRect(g, P3 - 145, y - 96, 290, 192, 96, { fill: C.bg, stroke: C.eq, width: 6, a: a3 }); g.text('P = NP', P3, y + 6, { size: 84, font: 'title', weight: 700, color: C.eq, alpha: a3 });
}
function isRoad(g, s) {   // d1
  const t = s.lt; ground(g, { grid: 0.3 });
  const four = fade(t, 1.7, 2.0) * (1 - seg(t, 2.7, 2.95));
  if (four > 0) ['A road?', 'A milestone?', 'A closing gap?', 'Honest corrections?'].forEach((q, i) => { const a = four * fade(t, 1.7 + i * 0.1, 1.95 + i * 0.1), y = 290 + i * 140; g.circle(560, y, 44, { color: C.amber, width: 4, glow: 0, alpha: a }); g.text(String(i + 1), 560, y + 4, { size: 58, font: 'title', weight: 700, color: C.amber, alpha: a }); g.text(q, 650, y + 4, { size: 82, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a }); });
  else if (t < 1.7) g.text('IS IT GETTING CLOSER?', W / 2, 500, { size: 150, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.1, 0.5) * (1 - seg(t, 1.45, 1.7)) });
  test(g, 1, 'IS THERE A ROAD?', { a: fade(t, 2.9, 3.2) });
  g.text('EQUAL SIDE', 200, 262, { size: 34, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 4.6, 5.0) });
  if (t > 4.7) road(g, { a1: fade(t, 4.8, 5.3), col: seg(t, 7.7, 9.0), a2: fade(t, 6.3, 6.7), r1: easeOut(seg(t, 7.8, 8.4)), a3: fade(t, 9.3, 9.7), r2: easeOut(seg(t, 9.2, 9.8)) });
}
function whole(g, s) {   // d2: the rule is the missing piece; their own words
  const t = s.lt, up = easeInOut(seg(t, 2.7, 3.3)); ground(g, { grid: 0.3 });
  test(g, 1, 'IS THERE A ROAD?', { res: 'DRAWN, NOT BUILT', ra: fade(t, 8.0, 8.5) });
  g.text('EQUAL SIDE', 200, 262, { size: 34, font: 'mono', weight: 700, color: C.eq, align: 'left' });
  road(g, { y: lerp(RY, 455, up), missing: t > 0.4 ? 1 : 0 });
  g.text('AS HARD AS THE QUESTION', P2, lerp(RY, 455, up) + 140, { size: 44, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 1.0, 1.5), spacing: 2 });
  said(g, 'We are not there, and we do not yet know it can be done.', 'OpenGoat · Dec 19, 2026', 330, 670, 1300, { size: 52, r: seg(t, 5.3, 7.4), wa: fade(t, 3.6, 4.1) });
}
// d2b: the other side's own words about one of its lines (F7.13): a road with nothing on it yet
function noMethod(g, s) {
  const t = s.lt; ground(g, { grid: 0.3 });
  test(g, 1, 'IS THERE A ROAD?', { res: 'DRAWN, NOT BUILT', ra: 1 });
  g.text('NOT EQUAL SIDE', 200, 262, { size: 34, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 0.3, 0.7) });
  const y = 420, box = (x, w, a1, a2, a) => { roundRect(g, x - w / 2, y - 96, w, 192, 16, { fill: '#111815', stroke: C.neq, width: 4, a }); g.text(a1, x, y - 22, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 1 }); g.text(a2, x, y + 36, { size: 32, font: 'sans', color: C.muted, alpha: a }); };
  box(410, 560, 'SPOTTING A CLIQUE', 'graphs with a set number of links', fade(t, 1.6, 2.0));
  dashed(g, 720, y, 1390, y, { color: C.neq, width: 6, a: fade(t, 1.9, 2.4), dash: [10, 26] }); g.text('?', 1056, y - 60, { size: 100, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 3.6, 4.0) });
  const a = fade(t, 1.9, 2.4); roundRect(g, P3 - 145, y - 96, 290, 192, 96, { fill: C.bg, stroke: C.neq, width: 6, a }); g.text('P ≠ NP', P3, y + 6, { size: 84, font: 'title', weight: 700, color: C.neq, alpha: a });
  said(g, 'Today: no method on record…', "OpenGoat's page for the line · read Dec 27, 2026", 330, 660, 1300, { size: 72, r: seg(t, 3.2, 4.9), wa: fade(t, 2.4, 2.9) });
}
// d3: the milestones experts name, all still unlit; then the 1985 limit, now checked by machine
function milestone(g, s) {
  const t = s.lt, sw = easeInOut(seg(t, 3.5, 4.1)); ground(g, { grid: 0.3 });
  test(g, 2, 'HAS IT REACHED A MILESTONE?', { a: fade(t, 0.1, 0.5), res: 'NONE FOUND', ra: fade(t, 2.6, 3.0) });
  if (sw < 1) ITEMS.forEach((it, i) => { const a = fade(t, 0.5 + i * 0.12, 0.8 + i * 0.12) * (1 - sw), y = 312 + i * 96; lamp(g, 240, y, 20, it.st, { alpha: a, T: s.T }); g.text(it.title, 296, y + 1, { size: 42, font: 'sans', weight: 700, color: it.side === 'eq' ? C.eq : C.fg, align: 'left', alpha: a }); g.text(it.st === 'claimed' ? 'claimed elsewhere' : 'open', 1824, y + 1, { size: 32, font: 'mono', color: it.st === 'claimed' ? C.amber : C.muted, align: 'right', alpha: a }); });
  if (sw > 0) {
    // the circuit: AND and OR gates only; a NOT gate crossed out
    const x0 = 220, y0 = 330, a = sw, r = rng(5), cols = 5, rows = 6, gx = i => x0 + i * 130, gy = j => y0 + j * 84, w = fade(t, 3.7, 5.1);
    for (let i = 1; i < cols; i++) for (let j = 0; j < rows; j++) for (let k = 0; k < 2; k++) { const f = Math.floor(r() * rows); g.line(gx(i - 1) + 34, gy(f), gx(i) - 34, gy(j), { color: C.muted, width: 2, glow: 0, alpha: a * 0.55 * clamp(w * cols - i + 1) }); }
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const al = a * clamp(w * cols - i), or = r() < 0.5; roundRect(g, gx(i) - 34, gy(j) - 23, 68, 46, 8, { fill: '#111815', stroke: C.neq, width: 3, a: al }); g.text(or ? 'OR' : 'AND', gx(i), gy(j) + 1, { size: 28, font: 'title', weight: 700, color: C.fg, alpha: al }); }
    const nx = 1000;
    g.text('CIRCUITS WITHOUT NOT GATES', nx, 356, { size: 60, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 6.9, 7.4), spacing: 1 });
    g.text('can’t find big cliques unless they grow', nx, 424, { size: 36, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 7.2, 7.7) });
    g.text('faster than any polynomial', nx, 470, { size: 36, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 7.2, 7.7) });
    // then and now, on one line of years
    const ty = 660, a1 = fade(t, 5.4, 5.9), a2 = fade(t, 8.7, 9.3), xs = [nx + 60, 1660];
    g.line(xs[0], ty, xs[1], ty, { color: C.rule, width: 5, glow: 0, alpha: Math.max(a1, a2) });
    g.dot(xs[1], ty, 16, { color: C.fg, alpha: a1 }); g.text('Dec 24, 2026', xs[1], ty - 56, { size: 36, font: 'mono', weight: 700, color: C.fg, alpha: a1 }); g.text('checked by machine', xs[1] - 20, ty + 52, { size: 32, font: 'sans', color: C.muted, alpha: a1 });
    g.dot(xs[0], ty, 16, { color: C.amber, alpha: a2 }); g.text('1985–87', xs[0], ty - 56, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: a2 }); g.text('first proved', xs[0], ty + 52, { size: 32, font: 'sans', color: C.muted, alpha: a2 });
  }
}
export default { id: 'c2', shots: { d1: [isRoad], d2: [whole], d2b: [noMethod], d3: [milestone] } };
