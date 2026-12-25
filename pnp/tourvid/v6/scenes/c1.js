// MILESTONES: the watch list, built one lamp at a time as each result is named (the tour's #watch list, F6.1–F6.6).
// The list stays on the left; the right panel draws the result being named. All hollow (open) except VP ≠ VNP,
// amber (claimed, checked in Lean, human review under way: F0.10, F0.11). None is solid.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade, lamp, arrow, stroke, tick, cross, box, chip, power, gate, wire, circuit, watchList, PANEL, OPEN_RING } from './lib.js';

const PX = PANEL.x, PR = PANEL.x + PANEL.w;
const head = (g, text, a, color = C.fg, size = 80) => g.text(text, PX, 232, { size, font: 'title', weight: 700, color, align: 'left', alpha: a });
const sub = (g, text, a, y = 296) => g.text(text, PX, y, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: a });
const lbl = (g, text, x, y, a, o = {}) => g.text(text, x, y, { size: 28, font: 'sans', color: C.muted, alpha: a, ...o });

// one frame of the chapter: ground, the list with item i arriving, then the picture
const shot = (i, pic, opt = () => ({})) => (g, s) => {
  ground(g, { grid: 0.3 });
  watchList(g, s, i, { rp: seg(s.lt, 0.05, 0.5), ...opt(s) });
  pic(g, s, s.lt);
};

// ---- b1a: problems checkable in exponential time (NEXP) need big circuits: small ones fail (F6.1)
function nexp(g, s, t) {
  head(g, 'NEXP', fade(t, 0.4, 0.9));
  sub(g, 'problems checkable in exponential time', fade(t, 0.6, 1.2));
  const sa = fade(t, 2.0, 2.4);
  chip(g, 'THE GOAL: SHOW THIS', PR, 390 - 60, { color: C.amber, size: 28, align: 'right', alpha: sa });
  circuit(g, PX + 30, 450, 260, 170, 3, 3, { seed: 3, alpha: sa, p: seg(t, 2.0, 2.5) });
  cross(g, PX + 175, 535, 150, { p: seg(t, 2.7, 3.0), width: 9 });
  lbl(g, 'small circuits fail', PX + 175, 690, fade(t, 2.8, 3.1));
  circuit(g, PX + 400, 390, 580, 290, 9, 7, { seed: 11, alpha: fade(t, 2.9, 3.1), p: seg(t, 2.9, 3.9), cell: 20 });
  lbl(g, 'it needs big ones', PX + 690, 740, fade(t, 3.6, 3.9), { color: C.fg });
}

// ---- b1b: the next great step on Williams' road, still open as of Oct 7, 2026 (F6.1, F0.1; the road: F2.24, F2.28, F2.19)
const ROAD = [
  { x: PX + 110, top: '2011', a: 'NEXP', b: 'not in ACC⁰', st: 'checked', t: 5.0 },        // F2.24
  { x: PX + 360, top: '2018', a: 'NQP', b: 'not in ACC⁰', st: 'checked', t: 5.3 },         // F2.24
  { x: PX + 620, top: 'NEXT', a: 'NEXP', b: 'not in P/poly', st: 'open', t: 5.8, hot: true }, // F6.1
  { x: PX + 880, top: 'GOAL', a: 'NP not in P/poly', b: 'gives P ≠ NP', st: 'open', t: 6.3, far: true },  // F2.19
];
function road(g, s, t) {
  head(g, "WILLIAMS' ROAD", fade(t, 4.5, 5.0), C.fg, 72);
  const y = 480, rp = easeInOut(seg(t, 4.5, 5.4)), xe = lerp(PX + 30, PR - 20, rp);
  stroke(g, [[PX + 30, y], [Math.min(xe, ROAD[1].x), y]], { color: C.fg, width: 6 });
  if (xe > ROAD[1].x) stroke(g, [[ROAD[1].x, y], [xe, y]], { color: OPEN_RING, width: 4, dash: [14, 12] });
  for (const m of ROAD) {
    const a = fade(t, m.t, m.t + 0.4) * (m.far ? 0.6 : 1);
    if (m.hot) g.circle(m.x, y, 40, { color: C.amber, width: 3, glow: 0, alpha: fade(t, m.t + 0.2, m.t + 0.6) });
    lamp(g, m.x, y, 22, m.st, { alpha: a });
    g.text(m.top, m.x, y - 80, { size: 32, font: 'mono', weight: 700, color: m.hot ? C.amber : C.fg, alpha: a });
    g.text(m.a, m.x, y + 72, { size: 30, font: 'sans', weight: 700, color: C.fg, alpha: a });
    g.text(m.b, m.x, y + 110, { size: 28, font: 'sans', color: C.muted, alpha: a });
  }
  chip(g, 'OPEN AS OF OCT 7, 2026', ROAD[2].x, 700, { color: C.amber, size: 32, align: 'center', alpha: fade(t, 7.45, 7.85) });
}

// ---- b2: the next rungs of the circuit ladder: NP against ACC⁰ (counting gates), NEXP (problems checkable in
// exponential time) against TC⁰ (threshold gates)
const RUNGS = [
  { nm: 'AC⁰', st: 'proved 1981', done: 1 },                                              // F2.21
  { nm: 'AC⁰[p]', st: 'proved 1987', done: 1 },                                           // F2.23
  { nm: 'ACC⁰', sub: 'counting gates', st: 'NEXP 2011, NQP 2018', done: 0.5, next: 'next: NP', t: 2.2 },  // F2.24, F6.2
  { nm: 'TC⁰', sub: 'threshold gates', st: 'open', next: 'next: NEXP', t: 5.65 },   // keyed to "against threshold circuits"         // F2.25, F6.2
  { nm: 'NC¹', sub: 'formulas', st: 'open' },                                             // F2.26
  { nm: 'P/poly', sub: 'all small circuits', st: 'for NP: P ≠ NP' },                    // F2.19
];
function ladder(g, s, t) {
  head(g, 'THE CIRCUIT LADDER', fade(t, 0.2, 0.7), C.fg, 72);
  const r0 = PX + 30, r1 = PX + 230, ry = k => 800 - k * 90, la = fade(t, 0.2, 0.6);
  g.line(r0, 330, r0, 835, { color: C.muted, width: 5, glow: 0, alpha: la });
  g.line(r1, 330, r1, 835, { color: C.muted, width: 5, glow: 0, alpha: la });
  RUNGS.forEach((r, k) => {
    const y = ry(k), a = fade(t, 0.3 + k * 0.2, 0.6 + k * 0.2), hot = r.t ? fade(t, r.t, r.t + 0.4) : 0;
    if (hot > 0) box(g, r1 + 20, y - 39, PR - r1 - 10, 78, { stroke: C.amber, fill: 'rgba(255,181,71,0.07)', alpha: hot, width: 2.5 });
    const xm = r0 + (r1 - r0) * (r.done || 0);
    if (r.done) g.line(r0, y, xm, y, { color: C.fg, width: 7, glow: 0, alpha: a });
    if ((r.done || 0) < 1) stroke(g, [[xm, y], [r1, y]], { color: hot > 0 ? C.amber : OPEN_RING, width: 5, alpha: a, dash: [10, 10] });
    g.text(r.nm, r1 + 40, r.sub ? y - 15 : y, { size: 34, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: a });
    if (r.sub) g.text(r.sub, r1 + 40, y + 21, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: a });
    const sx = PX + 560;
    g.text(r.st, sx, r.next ? y - 15 : y, { size: 28, font: 'sans', color: r.done === 1 ? C.fg : C.muted, align: 'left', alpha: a });
    if (r.next) g.text(r.next, sx, y + 21, { size: 30, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: hot });
  });
}

// ---- b3: proofs that must be long: no superpolynomial lower bound for Frege proofs is known (F6.3, F2.37, F2.38)
const PROOF = [
  { nm: 'Resolution', st: 'proved 1985', done: true },                  // F2.37
  { nm: 'Bounded-depth Frege', st: 'proved 1988', done: true },         // F2.37
  { nm: 'Frege', st: 'none known', hot: true },                         // F2.38
  { nm: 'Extended Frege', st: 'none known' },                           // F2.38
];
function frege(g, s, t) {
  head(g, 'PROOFS THAT MUST BE LONG', fade(t, 0.2, 0.6), C.fg, 72);
  // a proof as a chain of steps, growing
  const n = Math.floor(seg(t, 0.4, 1.7) * 24), y = 330;
  for (let k = 0; k < n; k++) {
    const x = PX + 14 + k * 40;
    if (k) g.line(x - 14, y, x, y, { color: C.muted, width: 3, glow: 0 });
    box(g, x, y - 13, 26, 26, { stroke: C.fg, fill: '#111815', width: 2.5 });
  }
  const la = fade(t, 1.5, 1.9);
  stroke(g, [[PX + 14, y + 40], [PX + 14, y + 52], [PX + 14 + 23 * 40 + 26, y + 52], [PX + 14 + 23 * 40 + 26, y + 40]], { color: C.amber, width: 3, alpha: la });
  g.text('how long must it be?', PX + 480, y + 86, { size: 28, font: 'sans', color: C.amber, alpha: la });
  // the proof-system ladder
  const r0 = PX + 30, r1 = PX + 230, ry = k => 800 - k * 92, aa = fade(t, 1.9, 2.3);
  g.line(r0, 500, r0, 835, { color: C.muted, width: 5, glow: 0, alpha: aa });
  g.line(r1, 500, r1, 835, { color: C.muted, width: 5, glow: 0, alpha: aa });
  PROOF.forEach((r, k) => {
    const y = ry(k), a = fade(t, 2.0 + k * 0.35, 2.3 + k * 0.35), hot = r.hot ? fade(t, 5.0, 5.4) : 0;
    if (hot > 0) box(g, r1 + 20, y - 36, PR - r1 - 10, 72, { stroke: C.amber, fill: 'rgba(255,181,71,0.07)', alpha: hot, width: 2.5 });
    if (r.done) g.line(r0, y, r1, y, { color: C.fg, width: 7, glow: 0, alpha: a });
    else stroke(g, [[r0, y], [r1, y]], { color: hot > 0 ? C.amber : OPEN_RING, width: 5, alpha: a, dash: [10, 10] });
    g.text(r.nm, r1 + 40, y, { size: 32, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a });
    if (r.hot && t > 6.5) chip(g, 'NONE KNOWN', PR - 10, y, { color: C.amber, size: 30, align: 'right', alpha: fade(t, 6.5, 6.9) });
    else g.text(r.st, PR - 20, y, { size: 28, font: 'sans', color: r.done ? C.fg : C.muted, align: 'right', alpha: a });
  });
}

// ---- b4: is finding the smallest circuit for a function (MCSP) NP-hard? Nobody knows (F6.4, F2.32)
const MAJ = [0, 0, 0, 1, 0, 1, 1, 1];   // the function in the table: majority of three bits
function mcsp(g, s, t) {
  head(g, 'MCSP', fade(t, 0.3, 0.8));
  sub(g, 'find the smallest circuit for a function', fade(t, 0.5, 1.0) * (1 - fade(t, 4.7, 5.0)));
  const ma = fade(t, 4.8, 5.2);
  g.text('META-COMPLEXITY', PR, 222, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: ma });
  g.text('how hard is it to tell how hard a problem is?', PR, 272, { size: 28, font: 'sans', color: C.muted, align: 'right', alpha: ma });   // F2.32
  // the function, as a table
  g.text('a b c   f', PX + 20, 362, { size: 28, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: fade(t, 0.6, 1.0) });
  MAJ.forEach((f, i) => {
    const a = fade(t, 0.7 + i * 0.1, 1.0 + i * 0.1), bits = [(i >> 2) & 1, (i >> 1) & 1, i & 1].join(' ');
    g.text(`${bits}   ${f}`, PX + 20, 404 + i * 36, { size: 28, font: 'mono', color: f ? C.fg : C.muted, align: 'left', alpha: a });
  });
  arrow(g, PX + 250, 530, PX + 360, 530, { color: C.muted, width: 4, alpha: fade(t, 1.6, 1.9), p: seg(t, 1.6, 1.9) });
  // a circuit for it: three ANDs and an OR
  const ca = fade(t, 1.8, 2.3), ix = PX + 410, ax = PX + 600, ox = PX + 800, ys = [430, 530, 630];
  ['a', 'b', 'c'].forEach((v, k) => g.text(v, ix, ys[k], { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: ca }));
  [[0, 1], [0, 2], [1, 2]].forEach(([p, q], k) => {
    wire(g, ix + 20, ys[p], ax - 42, ys[k] - 12, { alpha: ca }); wire(g, ix + 20, ys[q], ax - 42, ys[k] + 12, { alpha: ca });
    wire(g, ax + 42, ys[k], ox - 42, 530 + (k - 1) * 14, { alpha: ca });
  });
  ys.forEach(y => gate(g, ax, y, 'AND', { alpha: ca }));
  gate(g, ox, 530, 'OR', { alpha: ca, w: 70 });
  g.line(ox + 35, 530, ox + 120, 530, { color: C.muted, width: 3, glow: 0, alpha: ca });
  g.dot(ox + 124, 530, 9, { color: C.fg, glow: 0, alpha: ca });
  g.text('the smallest?', ax + 100, 376, { size: 30, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 2.3, 2.7) });
  // the question
  const qa = fade(t, 2.6, 3.1);
  lamp(g, PX + 40, 770, 24, 'open', { alpha: qa });
  g.text('NP-hard?', PX + 86, 772, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: qa });
  chip(g, 'NOBODY KNOWS', PX + 380, 770, { color: C.amber, size: 32, alpha: fade(t, 3.75, 4.15) });
}

// ---- b5: VP ≠ VNP, claimed Nov 23: two proofs, checked in Lean, human review under way; does the method reach
// ordinary circuits? (F6.5, F0.10, F0.11)
function vp(g, s, t) {
  head(g, 'VP ≠ VNP', fade(t, 0.3, 0.8), C.amber);
  chip(g, 'CLAIMED NOV 23', PX + 340, 226, { color: C.amber, size: 30, alpha: fade(t, 0.8, 1.2) });
  const st = [
    { a: 'two proofs', b: 'posted Nov 23', t: 1.0 },          // F0.10
    { a: 'Lean', b: 'checked', t: 1.5 },                      // F0.10
    { a: 'human review', b: 'under way', t: 2.95, live: true },  // F0.11
  ];
  st.forEach((x, k) => {
    const bx = PX + k * 345, a = fade(t, x.t, x.t + 0.4);
    if (k) arrow(g, bx - 32, 400, bx - 6, 400, { color: C.muted, width: 4, head: 14, alpha: a });
    box(g, bx, 340, 310, 120, { stroke: x.live ? C.amber : C.rule, alpha: a, width: x.live ? 3 : 2.5 });
    g.text(x.a, bx + 70, 378, { size: 30, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a });
    g.text(x.b, bx + 70, 424, { size: 28, font: 'sans', color: x.live ? C.amber : C.muted, align: 'left', alpha: a });
    if (x.live) lamp(g, bx + 36, 400, 17, 'claimed', { alpha: a, T: s.T });
    else tick(g, bx + 36, 404, 32, { width: 5, alpha: a, p: seg(t, x.t + 0.2, x.t + 0.5) });
  });
  // algebraic circuits (+, ×) and ordinary circuits (AND, OR, NOT): does the method carry over?
  const la = fade(t, 5.9, 6.3), ra = fade(t, 6.5, 6.9), y0 = 640;
  const tree = (x, ops, a, w) => {
    const one = ops[1] === 'NOT';   // a NOT gate takes one input
    wire(g, x, y0 - 70, x + 120, y0 - 52, { alpha: a }); wire(g, x, y0 - 10, x + 120, y0 - 28, { alpha: a });
    if (one) wire(g, x, y0 + 40, x + 120, y0 + 40, { alpha: a });
    else { wire(g, x, y0 + 10, x + 120, y0 + 28, { alpha: a }); wire(g, x, y0 + 70, x + 120, y0 + 52, { alpha: a }); }
    wire(g, x + 120 + w / 2, y0 - 40, x + 250 - w / 2, y0 - 12, { alpha: a }); wire(g, x + 120 + w / 2, y0 + 40, x + 250 - w / 2, y0 + 12, { alpha: a });
    gate(g, x + 120, y0 - 40, ops[0], { alpha: a, w }); gate(g, x + 120, y0 + 40, ops[1], { alpha: a, w });
    gate(g, x + 250, y0, ops[2], { alpha: a, w });
    for (const yy of one ? [-70, -10, 40] : [-70, -10, 10, 70]) g.dot(x, y0 + yy, 6, { color: C.muted, glow: 0, alpha: a });
  };
  tree(PX + 20, ['×', '×', '+'], la, 60);
  lbl(g, 'algebraic circuits', PX + 170, 760, la);
  tree(PX + 620, ['AND', 'NOT', 'OR'], ra, 84);
  lbl(g, 'ordinary circuits', PX + 770, 760, ra, { color: C.fg });
  arrow(g, PX + 360, y0, PX + 560, y0, { color: C.amber, width: 4, dash: [12, 10], alpha: ra, p: seg(t, 6.5, 7.1) });
  g.text('?', PX + 460, y0 - 50, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 7.0, 7.3) });
}

// ---- b6: the Equal side: SAT faster than the claimed October method, or any NP-complete problem in polynomial
// time, which would settle it (F6.6, F0.7)
function sat(g, s, t) {
  head(g, 'THE EQUAL SIDE', fade(t, 0.1, 0.6), C.eq, 72);
  const y = 480, aa = fade(t, 1.2, 1.6);
  arrow(g, PX + 20, y, PR - 10, y, { color: C.muted, width: 4, alpha: aa, p: easeOut(seg(t, 1.2, 1.9)) });
  g.text('slower', PX + 20, y - 150, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: aa });
  g.text('faster', PR - 10, y - 150, { size: 28, font: 'sans', color: C.muted, align: 'right', alpha: aa });
  // brute force
  const ba = fade(t, 1.5, 1.9);
  g.line(PX + 70, y - 16, PX + 70, y + 16, { color: C.fg, width: 4, glow: 0, alpha: ba });
  power(g, '2', 'n', PX + 70, y - 62, { align: 'center', alpha: ba });
  lbl(g, 'brute force', PX + 70, y + 48, ba);
  // the October claim, still far from polynomial (F0.7)
  const ca = fade(t, 1.9, 2.4), cx = PX + 360;
  g.line(cx, y - 16, cx, y + 16, { color: C.amber, width: 4, glow: 0, alpha: ca });
  power(g, '2', 'O(n log log n / √log n)', cx, y - 62, { align: 'center', size: 40, esize: 28, color: C.amber, alpha: ca });
  lbl(g, 'claimed, Oct 2026', cx, y + 48, ca, { color: C.amber });
  // faster still: a marker moving right
  const fp = easeInOut(seg(t, 2.4, 3.3)), fa = fade(t, 2.4, 2.7);
  arrow(g, cx + 30, y + 110, cx + 30 + 260 * fp, y + 110, { color: C.eq, width: 4, dash: [10, 8], alpha: fa });
  g.text('faster still?', cx + 30, y + 156, { size: 28, font: 'sans', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 2.6, 3.0) });
  // polynomial time
  const pa = fade(t, 4.3, 4.8), px = PR - 110;
  lamp(g, px, y, 22, 'open', { alpha: pa, color: C.eq });
  power(g, 'n', 'k', px, y - 62, { align: 'center', color: C.eq, alpha: pa });
  g.text('polynomial', px, y + 48, { size: 28, font: 'sans', weight: 700, color: C.eq, alpha: pa });
  // the gap, and what reaching the end would mean
  const ga = fade(t, 4.8, 5.3);
  stroke(g, [[cx, 700], [cx, 714], [px, 714], [px, 700]], { color: C.muted, width: 3, alpha: ga });
  lbl(g, 'still far from polynomial', (cx + px) / 2, 750, ga);
  chip(g, 'WOULD SETTLE IT: P = NP', px + 40, 230, { color: C.eq, size: 30, align: 'right', alpha: fade(t, 6.25, 6.65) });
}

export default {
  id: 'c1',
  shots: {
    b1: [{ draw: shot(0, nexp), w: 4.4 }, { draw: shot(0, road), w: 5.6 }],
    b2: [shot(1, ladder)],
    b3: [shot(2, frege)],
    b4: [shot(3, mcsp)],
    b5: [shot(4, vp)],
    b6: [shot(5, sat, s => ({ legend: fade(s.lt, 7.7, 8.2), focus: 1 - fade(s.lt, 7.7, 8.2) }))],
  },
};
