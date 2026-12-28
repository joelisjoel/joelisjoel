// The surprise: the next landmark is true if P = NP, so it answers nothing by itself (F6.8). And one more that wouldn't (F6.9).
import { W, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade, lamp, stroke } from './lib.js';
import { map, verdict, legend, FULL, mixCam, at, BOX } from './map.js';

const NEAR = { x: 1500 + (960 - 350) / 1.1, y: 270 + (500 - 330) / 1.1, z: 1.1 };   // the landmark's box at the upper left
// Williams' road: what each stop shows can't be done by the circuits named (F2.24, F6.1, F2.19)
const ROAD = [['2011', 'NEXP', 'not in ACC⁰', 1, 2.4], ['2018', 'NQP', 'not in ACC⁰', 1, 2.7], ['NEXT', 'NEXP', 'needs big circuits', 0, 3.2], ['GOAL', 'NP', 'needs big circuits', 0, 6.4]];
const c1 = (g, s) => {
  const t = s.lt, e = easeInOut(seg(t, 0, 1.4)), k = 1 - fade(t, 0, 0.45); ground(g, { grid: 0.25 });
  map(g, mixCam({ x: 1978, y: 640, z: 0.82 }, NEAR, e), { dots: 0, eq: 0, ne: k, circ: k, proofs: k, owf: k, ways: [k, k, k], nexp: fade(t, 0.5, 1.1), hot: { nexp: fade(t, 1.4, 1.8) } }, s.T);
  const n = fade(t, 4.0, 4.5);
  g.text('NEXP: problems whose', 100, 520, { size: 36, font: 'sans', color: C.fg, align: 'left', alpha: n });
  g.text('answers can be checked', 100, 570, { size: 36, font: 'sans', color: C.fg, align: 'left', alpha: n });
  g.text('in exponential time', 100, 620, { size: 36, font: 'sans', color: C.fg, align: 'left', alpha: n });
  g.text("WILLIAMS' ROAD", 740, 250, { size: 62, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 1.7, 2.1) });
  const X = i => 840 + i * 280, y = 490, p = seg(t, 1.9, 3.4);
  stroke(g, [[740, y], [lerp(740, X(1), clamp(p * 2)), y]], { color: C.tru, width: 6 }); if (p > 0.5) stroke(g, [[X(1), y], [lerp(X(1), X(3), clamp(p * 2 - 1)), y]], { color: C.muted, width: 5, dash: [14, 12] });
  ROAD.forEach(([top, a, b, ok, at0], i) => { const al = fade(t, at0, at0 + 0.4), hot = i === 2 ? fade(t, 3.4, 3.8) : 0;
    if (hot) g.circle(X(i), y, 42, { color: C.amber, width: 4, glow: 0, alpha: hot }); g.dot(X(i), y, 24, { color: C.bg, glow: 0, alpha: al }); lamp(g, X(i), y, 24, ok ? 'checked' : 'open', { alpha: al });
    g.text(top, X(i), y - 86, { size: 36, font: 'mono', weight: 700, color: i === 2 ? C.amber : C.fg, alpha: al }); g.text(a, X(i), y + 80, { size: 36, font: 'sans', weight: 700, color: C.fg, alpha: al }); g.text(b, X(i), y + 124, { size: 30, font: 'sans', color: C.muted, alpha: al }); });
  g.text('ACC⁰: small, shallow circuits', 740, 716, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.8, 3.2) }); g.text('with counting gates', 740, 756, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.8, 3.2) });
  verdict(g, 'OPEN', X(2), 720, fade(t, 7.8, 8.2));
};
const c2 = (g, s) => {
  const t = s.lt, e = easeInOut(seg(t, 0, 1.0)), k = fade(t, 0.65, 1.15); ground(g, { grid: 0.25 });
  map(g, mixCam(NEAR, FULL, e), { dots: k, eq: k, ne: k, circ: k, proofs: k, owf: k, ways: [k, k, k], nexp: 1, hot: { nexp: 1 }, true: seg(t, 2.0, 3.5), dim: k, keep: ['nexp', 'eq'], litEq: fade(t, 1.9, 2.3) }, s.T);
  g.text('already true, if P = NP', 912, 176, { size: 36, font: 'sans', weight: 700, color: C.eq, alpha: fade(t, 3.2, 3.7) });
};

// Every function of three inputs that at most one gate can compute (any two-input gate), as its row of eight outputs,
// against parity ("is the number of 1s odd?"). Computed here; the red cells are where each one disagrees with parity.
const FUN = (() => {
  const bit = (r, i) => r >> i & 1, set = new Map(), add = f => { const m = [...Array(8).keys()].reduce((a, r) => a | f(r) << r, 0); if (!set.has(m)) set.set(m, 1); };
  add(() => 0); add(() => 1); for (let i = 0; i < 3; i++) add(r => bit(r, i));
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) for (let op = 0; op < 16; op++) add(r => op >> (bit(r, i) | bit(r, j) << 1) & 1);
  const parity = [...Array(8).keys()].reduce((a, r) => a | (bit(r, 0) ^ bit(r, 1) ^ bit(r, 2)) << r, 0), rows = [...set.keys()];
  if (rows.length !== 38 || rows.includes(parity)) throw new Error('functions: ' + rows.length); return { rows, parity };
})();
const strip = (g, m, x, y, w, { a = 1, bad = 0, col = C.tru } = {}) => { for (let r = 0; r < 8; r++) { const on = m >> r & 1, miss = bad > 0 && on !== (FUN.parity >> r & 1), c = miss ? C.neq : col;
  g.with(k => { k.globalAlpha *= a * (miss ? 1 : bad ? 0.45 : 0.9); k.strokeStyle = k.fillStyle = c; k.lineWidth = Math.max(2, w * 0.09); const q = w * 0.8; k.beginPath(); k.rect(x + r * w, y - q / 2, q, q); on ? k.fill() : 0; k.stroke(); }); } };
const c3 = (g, s) => {
  const t = s.lt; ground(g, { grid: 0.25 });
  g.text('IF P = NP, SEARCHING IS EASY', 960, 160, { size: 66, font: 'title', weight: 700, color: C.eq, alpha: fade(t, 0, 0.35), spacing: 1 });
  const a = fade(t, 1.6, 2.1); strip(g, FUN.parity, 1120, 268, 46, { a, col: C.fg });
  g.text('Wanted: is the number of 1s odd?', 1080, 270, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'right', alpha: a });
  const n = seg(t, 3.4, 7.2) * 39;
  FUN.rows.forEach((m, i) => { const x = 208 + (i % 8) * 192, y = 384 + Math.floor(i / 8) * 76; strip(g, m, x, y, 19, { a: fade(t, 2.1 + i * 0.02, 2.5 + i * 0.02), bad: clamp(n - i) > 0 ? 1 : 0 }); });
  g.text('all 38 functions one gate can make from 3 inputs, as 8 answers each', 960, 766, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 2.4, 2.8) * (1 - fade(t, 7.3, 7.6)) });
  g.text('All 38 miss. It needs more than one gate.', 960, 766, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 7.5, 7.9) });
  g.text('The same search, at full size, finds a function that needs big circuits.', 960, 826, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 8.3, 8.8) });
};
const REST = { nexp: 1, true: 1 };
const c4 = (g, s) => {
  const t = s.lt; ground(g, { grid: 0.25 });
  map(g, FULL, { ...REST, dim: 1 - fade(t, 4.2, 4.8), keep: ['nexp', 'eq', 'ne'], hot: { nexp: 1 } }, s.T);
  g.text('true, if P = NP', 912, 134, { size: 36, font: 'sans', weight: 700, color: C.eq, alpha: fade(t, 0.1, 0.4) });
  g.text('open, if P ≠ NP', 912, 182, { size: 36, font: 'sans', weight: 700, color: C.neq, alpha: fade(t, 0.8, 1.2) });
  verdict(g, 'NO ARROW TO AN ANSWER', 900, 370, fade(t, 3.3, 3.7));
};
const c5 = (g, s) => {
  const t = s.lt; ground(g, { grid: 0.25 });
  map(g, FULL, { ...REST, mcsp: fade(t, 0.9, 1.4), hot: { mcsp: 1 - fade(t, 8, 8.5) }, extra: seg(t, 3.9, 6.2), dim: fade(t, 0.2, 0.8), keep: ['mcsp', 'dots', 'eq'] }, s.T);
  g.text('a 22nd dot', 552, 834, { size: 34, font: 'sans', weight: 700, color: C.eq, align: 'right', alpha: fade(t, 5.3, 5.7) });
  verdict(g, 'NO ARROW TO AN ANSWER', 900, 814, fade(t, 6.4, 6.8));
};
export default { id: 'c2', shots: { c1: [c1], c2: [c2], c3: [c3], c4: [c4], c5: [c5] } };
