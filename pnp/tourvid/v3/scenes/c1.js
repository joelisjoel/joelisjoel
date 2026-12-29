// SURPRISES: problems that looked hard moved into P (linear programming 1979, primes 2002, graph isomorphism almost,
// 2015–17), holographic algorithms found more, and this autumn's claims made some methods faster; none crossed into the
// NP-complete problems. One map of problems, built across the chapter as a function of time, cut with close-ups.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { at, fin, box, token, tokenW, power, cross, tick, net } from './lib.js';

// ---- the map -------------------------------------------------------------------------------------------------------
const TL = { y: 205, x0: 210, x1: 1710, a: 1971, b: 2026 };          // timeline: 1971, P vs NP posed (F1.2), to 2026
const yx = y => lerp(TL.x0, TL.x1, (y - TL.a) / (TL.b - TL.a));
const Z = { top: 290, bot: 856, p: [80, 770], u: [790, 1180], wall: 1205, np: [1230, 1840] };
const ROW = [420, 500, 580, 660, 740, 820];
const UX = (Z.u[0] + Z.u[1]) / 2;   // tokens wait in the middle of "unsettled"
const PX = Z.p[0] + 30;             // and land at the left of "in P"

// When things happen, as [line id, seconds into the line] (keyed to the narration's words).
// Re-keyed Dec 25 to the re-voiced lines: b1 "Leonid Khachiyan" from 3.77, "linear programming" ~5.2, "polynomial
// time" ~9.0–9.87; b2 the names from 1.35, "a number is prime" ~4.5, "is in P" 5.0–5.66; b3 "In 2017" from 6.90, "another found an error"
// 8.34–9.44, "then confirmed the fix" from 9.72 (re-keyed Dec 28); b4 "three-SAT" 4.17, "three-sum" 5.28, "shortest paths" ~6.0, "None" 7.41.
const EV = {
  lpIn: ['b1', 4.6], lpGo: ['b1', 10.55], y79: ['b1', 2.4], lpWho: ['b1', 3.8],
  y02: ['b2', 0.15], prIn: ['b2', 3.9], prWho: ['b2', 1.34], prGo: ['b2', 5.0],
  y15: ['b3', 0.1], giIn: ['b3', 0.4], giGo: ['b3', 1.9], y17: ['b3', 7.0], helf: ['b3', 8.3], giErr: ['b3', 8.9], giFix: ['b3', 9.8],
  hoIn: ['b3b', 4.75], hoGo: ['b3b', 5.1], hoQ: ['b3b', 6.65], hoOpen: ['b3b', 8.9],
  y26: ['b4', 0.2], sat: ['b4', 4.2], s3: ['b4', 5.3], sp: ['b4', 6.05], none: ['b4', 7.45],
};
const ev = (s, k) => at(s, EV[k][0]) + EV[k][1];
const lineOf = (s, id) => s.chapter.lines.find(l => l.id === id);

// The NP-complete side, there from the start: SAT (Cook 1971, F1.2), three-colouring (Garey, Johnson, Stockmeyer 1976,
// C4b), 3-SAT (named in the narration), and "tens of thousands" more (F1.6).
const NPC = [['SAT', 0], ['3-COLORING', 1], ['3-SAT', 2]];

function timeline(g, s, T) {
  const a = 1;
  g.line(TL.x0 - 30, TL.y, TL.x1 + 30, TL.y, { color: C.rule, width: 3, glow: 0, alpha: a });
  // the cursor walks to each year as it is named
  const steps = [[ev(s, 'y79'), 1979], [ev(s, 'y02'), 2002], [ev(s, 'y15'), 2015], [ev(s, 'y17'), 2017], [ev(s, 'y26'), 2026]];
  let yr = 1971;
  for (const [t0, y] of steps) yr = lerp(yr, y, easeInOut(seg(T, t0, t0 + 0.7)));
  const hide = 1 - fin(T, at(s, 'b3b') - 0.2, 0.3) + fin(T, ev(s, 'y26') - 0.4, 0.3);   // holographic algorithms carry no date here
  const marks = [[1971, at(s, 'b1')], [1979, ev(s, 'y79') + 0.5], [2002, ev(s, 'y02') + 0.5], [2015, ev(s, 'y15') + 0.5], [2026, ev(s, 'y26') + 0.5]];
  for (const [y, t0] of marks) {
    const on = fin(T, t0, 0.3);
    g.line(yx(y), TL.y - 12, yx(y), TL.y + 12, { color: C.muted, width: 3, glow: 0, alpha: 0.4 + 0.6 * on });
    g.text(String(y), yx(y), TL.y + 40, { size: 28, font: 'mono', weight: 700, color: C.muted, alpha: on });
  }
  g.dot(yx(yr), TL.y, 11, { color: C.amber, glow: 0, alpha: clamp(hide) });
  // what the cursor is pointing at, above the line
  const notes = [
    [at(s, 'b1') + 0.5, ev(s, 'y79') - 0.1, 'P vs NP posed', C.muted, 1971],   // F1.2
    [ev(s, 'lpWho'), at(s, 'b2'), 'Khachiyan · ellipsoid method', C.fg, 1979],                    // F3.3
    [ev(s, 'prWho'), at(s, 'b3'), 'Kayal · Saxena · Agrawal', C.fg, 2002],                       // F3.4
    [ev(s, 'y15') + 0.4, ev(s, 'y17') - 0.1, 'László Babai · Dec 2015', C.fg, 2015],                       // F3.5
    [ev(s, 'helf'), ev(s, 'giFix'), 'error found by Harald Helfgott · Jan 2017', C.neq, 2017],     // F3.5
    [ev(s, 'giFix'), at(s, 'b3b') - 0.1, 'fix · Jan 9, 2017 · confirmed', C.eq, 2017],             // F3.5: Babai's fix, which Helfgott confirmed
    [ev(s, 'y26') + 0.4, at(s, 'b4') + 99, 'autumn 2026 · claimed', C.amber, 2026],                 // F0.7, F0.9
  ];
  for (const [t0, t1, txt, col, y] of notes) {
    const al = fin(T, t0, 0.3) * (1 - fin(T, t1, 0.2));
    if (al <= 0) continue;
    const w = g.measure(txt, { size: 32, font: 'mono', weight: 700 });
    const x = clamp(yx(y), 98 + w / 2, W - 98 - w / 2);
    g.text(txt, x, TL.y - 46, { size: 32, font: 'mono', weight: 700, color: col, alpha: al });
  }
}

function zones(g, s, T) {
  const [p0, p1] = Z.p, [u0, u1] = Z.u, [n0, n1] = Z.np, hgt = Z.bot - Z.top;
  box(g, p0, Z.top, p1 - p0, hgt, { fill: C.eqZone, r: 6 });
  box(g, u0, Z.top, u1 - u0, hgt, { fill: C.field, r: 6 });
  box(g, n0, Z.top, n1 - n0, hgt, { fill: C.neqZone, r: 6 });
  g.text('IN P', p0 + 24, 336, { size: 48, font: 'title', weight: 700, color: C.eq, align: 'left' });
  g.text('fast method known', p0 + 140, 338, { size: 28, font: 'mono', color: C.muted, align: 'left' });
  g.text('UNSETTLED', UX, 338, { size: 30, font: 'mono', weight: 700, color: C.muted });
  g.text('NP-COMPLETE', n0 + 24, 336, { size: 48, font: 'title', weight: 700, color: C.neq, align: 'left' });
  // the boundary none of these surprises crossed
  const pulse = fin(T, ev(s, 'none'), 0.4) * (0.6 + 0.4 * Math.cos((T - ev(s, 'none')) * 5));
  g.line(Z.wall, Z.top, Z.wall, Z.bot, { color: C.neq, width: 8, glow: 0 });
  if (pulse > 0) g.line(Z.wall, Z.top, Z.wall, Z.bot, { color: C.amber, width: 8, glow: 0, alpha: pulse });
  // NP-complete problems, with "tens of thousands" more (F1.6)
  for (const [nm, r] of NPC) {
    const hot = nm === '3-SAT' ? fin(T, ev(s, 'sat'), 0.3) : 0;
    token(g, nm, n0 + 24, ROW[r], { color: hot ? C.amber : C.neq, stroke: hot ? C.amber : 'rgba(255,95,100,0.45)', fill: C.bg });
  }
  g.text('+ tens of thousands more', n0 + 24, ROW[3], { size: 28, font: 'mono', color: C.muted, align: 'left' });
}

// A token that waits in "unsettled" and moves into P at its time.
function mover(g, T, label, row, tIn, tGo, { tag = '', dashed = false, back = null, straddle = false } = {}) {
  const a = fin(T, tIn, 0.35);
  if (a <= 0) return null;
  const w = tokenW(g, label), xu = UX - w / 2;
  const to = straddle ? (Z.p[1] + Z.u[0]) / 2 - w / 2 : PX;   // "almost": on the edge of P, not in it
  let f = easeInOut(seg(T, tGo, tGo + 0.9));
  if (back) f *= 1 - easeInOut(seg(T, back[0], back[0] + 0.5)) * (1 - easeInOut(seg(T, back[1], back[1] + 0.6)));
  const x = lerp(xu, to, f), y = ROW[row];
  const err = back ? fin(T, back[0], 0.2) * (1 - fin(T, back[1], 0.3)) : 0;
  const col = err > 0.5 ? C.neq : f > 0.98 ? C.eq : C.fg;
  token(g, label, x, y, { color: col, stroke: err > 0.5 ? C.neq : f > 0.5 ? C.eq : C.muted, fill: C.bg, alpha: a, dash: dashed ? [10, 8] : null, width: 3 });
  if (err > 0) cross(g, x + w + 26, y, 14, { color: C.neq, width: 5, alpha: err });
  if (tag) g.text(tag, to + w + 20, y + 2, { size: 28, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: seg(f, 0.95, 1) * (1 - Math.min(1, err * 6)) });   // the tag clears for the cross
  return { x, y, w, f };
}

function map(g, s) {
  const T = s.T;
  ground(g, { grid: 0.35 });
  timeline(g, s, T);
  zones(g, s, T);
  mover(g, T, 'LINEAR PROGRAMMING', 0, ev(s, 'lpIn'), ev(s, 'lpGo'), { tag: '1979' });                     // F3.3
  mover(g, T, 'PRIMES', 1, ev(s, 'prIn'), ev(s, 'prGo'), { tag: '2002' });                                     // F3.4
  mover(g, T, 'GRAPH ISOMORPHISM', 2, ev(s, 'giIn'), ev(s, 'giGo'), { tag: 'almost', dashed: true, straddle: true, back: [ev(s, 'giErr'), ev(s, 'giFix')] });   // F3.5 quasi-polynomial
  const ho = mover(g, T, 'LOOKED HARD', 3, ev(s, 'hoIn'), ev(s, 'hoGo'), { tag: 'holographic' });             // F3.14
  if (ho && ho.f > 0.98) {
    // can holographic algorithms ever reach an NP-complete problem? Open (F3.14)
    const q = easeOut(seg(T, ev(s, 'hoQ'), ev(s, 'hoQ') + 0.9)), x0 = PX + ho.w + 220, x1 = Z.wall - 92;
    if (q > 0) g.with(c => {
      c.strokeStyle = C.amber; c.lineWidth = 4; c.setLineDash([12, 10]); c.globalAlpha = 0.9;
      c.beginPath(); c.moveTo(x0, ho.y); c.lineTo(lerp(x0, x1, q), ho.y); c.stroke();
    });
    const qa = fin(T, ev(s, 'hoQ') + 0.8, 0.3);
    g.circle(Z.wall - 52, ho.y, 34, { color: C.amber, width: 3, glow: 0, alpha: qa, fill: C.bg });
    g.text('?', Z.wall - 52, ho.y + 2, { size: 52, font: 'title', weight: 700, color: C.amber, alpha: qa });
    g.text('still open', (x0 + x1) / 2, ho.y + 42, { size: 30, font: 'mono', weight: 700, color: C.amber, alpha: fin(T, ev(s, 'hoOpen')) });
  }
  // autumn 2026: claimed faster methods (F0.9: 3SUM in n^1.9992, all-pairs shortest paths in n^2.9995; F0.7: 3-SAT
  // faster, still far from polynomial)
  const a3 = fin(T, ev(s, 's3')), a4 = fin(T, ev(s, 'sp'));
  for (const [lab, r, ex, a] of [['3SUM', 4, '1.9992', a3], ['SHORTEST PATHS', 5, '2.9995', a4]]) {
    if (a <= 0) continue;
    const w = token(g, lab, PX, ROW[r], { color: C.eq, stroke: C.eq, fill: C.bg, alpha: a, width: 3 });
    const pw = power(g, 'n', ex, PX + w + 20, ROW[r] + 4, { size: 34, color: C.fg, alpha: a });
    g.text('claimed', PX + w + 40 + pw, ROW[r] + 2, { size: 28, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a });
  }
  const as = fin(T, ev(s, 'sat'));
  if (as > 0) {
    const x = Z.np[0] + 24 + tokenW(g, '3-SAT') + 16;
    g.text('faster, claimed', x, ROW[2] - 16, { size: 28, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: as });
    g.text('still far from polynomial', x, ROW[2] + 20, { size: 28, font: 'mono', color: C.fg, align: 'left', alpha: as });
  }
  const an = fin(T, ev(s, 'none') + 0.3);
  if (an > 0) {
    box(g, Z.np[0] + 14, ROW[5] - 40, 560, 80, { fill: C.bg, stroke: C.amber, width: 3, r: 8, alpha: an });
    g.text('none has crossed', Z.np[0] + 14 + 280, ROW[5] + 2, { size: 40, font: 'title', weight: 700, color: C.amber, alpha: an, spacing: 2 });
  }
}

// ---- close-ups -----------------------------------------------------------------------------------------------------
// b1: linear programming: constraints cut out a region, the best plan sits at a corner; Khachiyan's ellipsoid method
// (1979) closes in on it in polynomial time, though it is slow in practice (F3.3).
const POLY = [[640, 720], [470, 520], [560, 330], [860, 260], [1060, 420], [1000, 690]];
const BEST = 3;
const ELL = [[800, 490, 470, 360, 0.2], [830, 420, 340, 250, 0.35], [850, 350, 220, 160, 0.5], [858, 300, 130, 92, 0.6], [860, 276, 70, 46, 0.6], [860, 264, 30, 20, 0.6]];
function lp(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  // the constraint lines, each an edge of the region extended
  POLY.forEach((p, i) => {
    const q = POLY[(i + 1) % POLY.length], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const a = fin(t, 5.4 + i * 0.1, 0.3);
    g.line(p[0] - ux * 170, p[1] - uy * 170, q[0] + ux * 170, q[1] + uy * 170, { color: C.muted, width: 2, glow: 0, alpha: 0.6 * a });
  });
  g.path(POLY, { color: C.eq, width: 4, glow: 0, closed: true, fill: 'rgba(77,163,255,0.14)', alpha: fin(t, 6.3, 0.4), progress: seg(t, 6.3, 6.9) });
  const [bx, by] = POLY[BEST];
  // the ellipsoids, each smaller, closing in on the best corner
  const k = seg(t, 8.05, 9.3) * ELL.length;
  ELL.forEach(([x, y, rx, ry, rot], i) => {
    const a = clamp(k - i);
    if (a <= 0) return;
    const cur = i === Math.min(ELL.length - 1, Math.floor(k));
    g.with(c => { c.globalAlpha = a * (cur ? 1 : 0.35); c.strokeStyle = C.amber; c.lineWidth = cur ? 4 : 2; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.stroke(); });
  });
  g.dot(bx, by, 13, { color: C.amber, glow: 0, alpha: fin(t, 7.1) });
  g.text('best plan', bx + 30, by - 34, { size: 30, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 7.1) });
  const X = 1250;
  g.text('LINEAR PROGRAMMING', X, 330, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left' });
  g.text('scheduling · shipping', X, 392, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 6.4) });
  g.text('ELLIPSOID METHOD', X, 520, { size: 44, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 8.05), spacing: 2 });
  g.text('Khachiyan, 1979', X, 572, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 8.2) });
  g.text('polynomial time', X, 656, { size: 40, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fin(t, 8.9) });
  g.text('slow in practice', X, 712, { size: 32, font: 'sans', color: C.fg, align: 'left', alpha: fin(t, 9.2) });
}

// b3: graph isomorphism: two networks that are the same network in disguise. The scrambled drawing straightens out into
// the first one (the Petersen graph; any network would do). Babai, Dec 2015: quasi-polynomial time (F3.5).
const PET_E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5]];
const petersen = (cx, cy, R1 = 210, R2 = 100) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i % 5) * 2 * Math.PI / 5, R = i < 5 ? R1 : R2;
  return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
});
// the disguise: the same nodes placed round a circle in a shuffled order
const SHUF = [0, 7, 3, 5, 9, 1, 8, 4, 6, 2];
const disguise = (cx, cy, R = 220) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + SHUF.indexOf(i) * 2 * Math.PI / 10;
  return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
});
function iso(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt, cy = 530, L = petersen(520, cy), A = disguise(1400, cy), B = petersen(1400, cy);
  const m = easeInOut(seg(t, 5.1, 6.5));
  const R = A.map((p, i) => [lerp(p[0], B[i][0], m), lerp(p[1], B[i][1], m)]);
  const same = fin(t, 6.5, 0.3);
  net(g, L, PET_E, { color: same ? C.eq : C.fg, edge: C.muted, progress: seg(t, 3.1, 4.0), alpha: fin(t, 3.0, 0.2) });
  net(g, R, PET_E, { color: same ? C.eq : C.fg, edge: C.muted, progress: seg(t, 3.5, 4.4), alpha: fin(t, 3.4, 0.2) });
  g.text('GRAPH ISOMORPHISM', W / 2, 180, { size: 60, font: 'title', weight: 700, color: C.fg });
  g.text('are these the same network?', W / 2, 238, { size: 32, font: 'sans', color: C.muted, alpha: fin(t, 3.9) * (1 - same) });
  g.text('yes: the same network in disguise', W / 2, 238, { size: 32, font: 'sans', weight: 700, color: C.eq, alpha: same });
  g.text('?', W / 2, cy, { size: 120, font: 'title', weight: 700, color: C.amber, alpha: fin(t, 4.2) * (1 - same) });
  g.text('=', W / 2, cy, { size: 120, font: 'title', weight: 700, color: C.eq, alpha: same });
  g.text('László Babai, 2015: far faster · quasi-polynomial time', W / 2, 840, { size: 30, font: 'mono', color: C.muted, alpha: fin(t, 3.2) });
}

// b3b: Valiant's holographic algorithms, built from matchgates (F3.14), drawn as a grid of nodes paired off in different
// ways (an illustration, not a claim about how matchgates work). They found "accidental" fast methods (F3.14).
const GX = 6, GY = 4, GS = 120, G0 = [340, 380];
const gnode = (c, r) => [G0[0] + c * GS, G0[1] + r * GS];
const MATCH = [
  (c, r) => c % 2 === 0 ? [c + 1, r] : null,                 // all side by side
  (c, r) => r % 2 === 0 ? [c, r + 1] : null,                 // all one above the other
  (c, r) => r < 2 ? (r === 0 ? [c, 1] : null) : (c % 2 === 0 ? [c + 1, r] : null),
];
function holo(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  for (let r = 0; r < GY; r++) for (let c = 0; c < GX; c++) {
    if (c + 1 < GX) g.line(...gnode(c, r), ...gnode(c + 1, r), { color: C.rule, width: 3, glow: 0, alpha: fin(t, 0.1) });
    if (r + 1 < GY) g.line(...gnode(c, r), ...gnode(c, r + 1), { color: C.rule, width: 3, glow: 0, alpha: fin(t, 0.1) });
  }
  // cycle through three ways of pairing every node with a neighbour
  const ph = Math.max(0, t - 0.8) / 1.2, k = Math.floor(ph) % MATCH.length, f = clamp((ph % 1) * 4) * clamp((1 - ph % 1) * 6);
  const a0 = fin(t, 0.8, 0.3);
  for (let r = 0; r < GY; r++) for (let c = 0; c < GX; c++) {
    const q = MATCH[k](c, r);
    if (!q) continue;
    const [x1, y1] = gnode(c, r), [x2, y2] = gnode(...q);
    g.line(x1, y1, x2, y2, { color: C.eq, width: 16, glow: 0, alpha: a0 * (t < 2 ? 1 : f) });
  }
  for (let r = 0; r < GY; r++) for (let c = 0; c < GX; c++) g.dot(...gnode(c, r), 12, { color: C.fg, glow: 0, alpha: fin(t, 0.1) });
  const X = 1170;
  g.text('HOLOGRAPHIC', X, 360, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left' });
  g.text('ALGORITHMS', X, 424, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left' });
  g.text('Leslie Valiant', X, 488, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 0.4) });
  g.text('built from matchgates', X, 600, { size: 32, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fin(t, 1.6) });
  g.text('“accidental” fast methods', X, 730, { size: 36, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 3.5) });
}

export default {
  id: 'c1',
  shots: {
    b1: [{ draw: map, w: 5.3 }, { draw: lp, w: 5.2 }, { draw: map, w: 1.0 }],
    b2: [map],
    b3: [{ draw: map, w: 3.0 }, { draw: iso, w: 4.0 }, { draw: map, w: 7.0 }],
    b3b: [{ draw: holo, w: 4.7 }, { draw: map, w: 6.8 }],
    b4: [map],
  },
};
