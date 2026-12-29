// Every task added since December 13, by side; then what is in the pile.
import { D, C, W, NC, pile, seg, easeOut, easeInOut, clamp, lerp, fade, ground, head, say, box, pt, fmt } from './lib.js';
const T = D.total, EVERY = Object.values(T).reduce((a, b) => a + b), X = [...D.example.lemmas].sort((a, b) => a.start - b.start);
function went(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0.4, Math.min(8, s.dur - 3))), k = 1520;
  ground(g, { grid: 0.25 });
  const per = pile(g, { x: 96, w: 1370, mid: 400, half: 268, truth: 836, upto: NC * p });
  const sum = i => { let n = 0; D.cols.forEach((c, j) => { n += c[i] * clamp(NC * p - j); }); return p >= 1 ? n : n; };
  [['EQUAL', 0, 220, C.eq], ['NOT EQUAL', 1, 520, C.neq], ['RE-CHECKS', 2, 770, C.tru]].forEach(([w, i, y, col]) => { g.text(fmt(sum(i)), k, y, { size: 104, font: 'title', weight: 700, color: col, align: 'left' }); g.text(w, k, y + 78, { size: 44, font: 'title', weight: 700, color: C.fg, align: 'left' }); });
  say(g, `${fmt(Math.round(EVERY / 1000) * 1000)} tasks added since Dec 13. One dot = ${per}. One column = 2 hours`, 96, 876, { size: 28 });
}
// c2: the lemma and its near copies, each a real task, in the order of their first number
function copies(g, s) {
  const t = s.lt, y0 = 300, dy = 92, first = Math.min(...X.map(e => e.at));
  ground(g, { grid: 0.25 });
  head(g, 'THE SAME LEMMA, OTHER NUMBERS', 160, 190, 96);
  X.forEach((e, i) => {
    const a = fade(t, i ? 1.9 + i * 0.42 : 0, i ? 2.2 + i * 0.42 : 0.01), y = y0 + i * dy; if (a <= 0) return;
    let x = 160; [0, 1, 2, 3].forEach(j => { if (j) x += g.text('+', x, y, { size: 52, font: 'title', weight: 700, color: C.muted, align: 'left', alpha: a }) + 16; x += g.text(String(e.start + 2 * j), x, y, { size: 68, font: 'title', weight: 700, color: i ? C.fg : C.eq, align: 'left', alpha: a }) + 16; });
    g.text('+ …', x, y, { size: 52, font: 'title', weight: 700, color: C.muted, align: 'left', alpha: a });
    g.text(`= n × (n + ${e.plus})`, 860, y, { size: 68, font: 'title', weight: 700, color: i ? C.fg : C.eq, align: 'left', alpha: a });
    g.text(`proved ${pt(e.at, { hour: 'numeric', minute: '2-digit', second: '2-digit' })}`, 1760, y, { size: 36, font: 'mono', color: C.muted, align: 'right', alpha: a });
  });
}
// c2b: 11 x 7 x 11 cases of one question. Blocks = double score; across = threshold; down = pairs
const CELLS = D.cases.cells, TASKS = [...CELLS].filter(x => x !== '.').length, DONE = [...CELLS].filter(x => x === 'p').length;
function cases(g, s) {
  const t = s.lt, P = 25, B = 11 * P, gx = 40, gy = 34, x0 = 96, y0 = 262, p = easeInOut(seg(t, 0.5, s.dur - 2.2));
  ground(g, { grid: 0.25 });
  head(g, 'ONE QUESTION, 847 CASES', 96, 190, 96);
  const order = []; for (let k = 0; k < 847; k++) order.push(k);
  g.with(c => { for (const k of order) {
    const a = Math.floor(k / 77), b = Math.floor(k / 11) % 7, h = k % 11, x = x0 + (b % 4) * (B + gx) + h * P, y = y0 + Math.floor(b / 4) * (B + gy) + a * P, on = CELLS[k];
    c.globalAlpha = 1; c.strokeStyle = '#5a3336'; c.lineWidth = 2; c.strokeRect(x + 3, y + 3, P - 7, P - 7);
    const q = clamp(847 * p - k); if (on === '.' || q <= 0) continue;
    c.globalAlpha = q; c.fillStyle = on === 'p' ? C.neq : on === 'r' ? C.refuted : C.amber; c.fillRect(x + 2, y + 2, P - 5, P - 5);
  } });
  const n = [...CELLS].slice(0, Math.floor(847 * p)).filter(x => x !== '.').length, tx = x0 + 3 * (B + gx) + 10, ty = y0 + B + gy;
  g.text(String(n), tx, ty + 70, { size: 150, font: 'title', weight: 700, color: C.neq, align: 'left' });
  say(g, 'became tasks', tx, ty + 170, { size: 40, color: C.fg, weight: 700 });
  say(g, `${DONE} are proved`, tx, ty + 222, { size: 34 });
  const kx = x0 + 4 * (B + gx) - 6; say(g, 'One square = one case', kx, y0 + 30, { size: 32, color: C.fg }); say(g, 'Hollow = no task', kx, y0 + 76, { size: 32 }); say(g, 'Amber = not settled yet', kx, y0 + 122, { size: 32, color: C.amber });
  say(g, 'Seven blocks:', kx, y0 + 196, { size: 32 }); say(g, 'one per score, 3 to 9', kx, y0 + 240, { size: 32 });
}
// c2c: the same pile; what shares its wording fades
function alike(g, s) {
  const t = s.lt, d = easeInOut(seg(t, 0.6, 2.4)), all = D.repeats.tasks, every = Object.values(T).reduce((a, b) => a + b);
  ground(g, { grid: 0.25 });
  pile(g, { x: 96, w: 1370, mid: 400, half: 268, truth: 836, dim: d });
  g.text(`${Math.round(100 * all / every)}%`, 1520, 300, { size: 200, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 1.2) });
  ['read just like', 'another task,', 'except for', 'the numbers'].forEach((r, i) => say(g, r, 1520, 440 + i * 50, { size: 40, color: C.fg, alpha: fade(t, 1.4) }));
  say(g, 'Bright = one of a kind. Dim = reads like another', 96, 876, { size: 28 });
}
function close(g, s) {
  const t = s.lt, b = s.dur - 3.6;
  ground(g, { grid: 0.25 });
  pile(g, { mid: 412, half: 268, a: lerp(0.9, 0.16, easeOut(seg(t, 0, 0.8))), labels: false });
  g.text('A BIGGER PILE', 960, 300, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.2, 0.6) });
  g.text('ISN\'T A BETTER CHANCE', 960, 470, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.7, 1.1) });
  say(g, 'Tomorrow', 960, 640, { size: 44, align: 'center', color: C.amber, weight: 700, alpha: fade(t, b) }); say(g, 'How does one lemma get proved?', 960, 714, { size: 64, align: 'center', color: C.fg, weight: 700, alpha: fade(t, b) });
}
export default { id: 'c2', shots: { c1: [went], c2: [copies], c2b: [cases], c2c: [alike], c3: [close] } };
