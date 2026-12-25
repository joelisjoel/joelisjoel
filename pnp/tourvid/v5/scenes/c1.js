// Chapter 1, "For not equal": the six lines aimed at P ≠ NP, one shot each as it is named. Every line shot has the
// same frame: the header (number, name, side), a picture of the idea in the middle band (y 270-560), and the line's
// track at the bottom (best so far -> must beat -> would reach, from the tour's cards). Quotes take the middle band.
// Reveal times are seconds into the line (s.lt), measured from the pauses in v5/audio/vo_medi/<id>.wav.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { LINE, colOf, header, track, quoteBlock, wallGlyph, dashed, arrow, roundRect, fillRect, hatchRect, chip, sup,
  andGate, orGate, notGate, opGate, TX } from './lib.js';

const fadeIn = (t, a, b) => easeOut(seg(t, a, b));
const window_ = (t, a, b, f = 0.35) => easeOut(seg(t, a, a + f)) * (1 - seg(t, b - f, b));   // in at a, out by b
const reveal3 = (t, t0, dt = 0.6) => [seg(t, t0, t0 + 0.5), seg(t, t0 + dt, t0 + dt + 0.5), seg(t, t0 + 2 * dt, t0 + 2 * dt + 0.5)];

// ---------- 1. Williams' algorithmic method ----------
const WIL = LINE.williams;
// The bridge (F2.28): a faster algorithm for circuit satisfiability becomes a lower bound.
function bridge(g, t, a) {
  if (a <= 0) return;
  const l = fadeIn(t, 2.2, 2.7) * a, ar = seg(t, 3.0, 3.6), r = fadeIn(t, 3.5, 4.0) * a;
  roundRect(g, 300, 330, 540, 160, 14, { fill: '#0d1311', stroke: C.fg, width: 3, a: l });
  g.text('FASTER ALGORITHM', 570, 385, { size: 54, font: 'title', weight: 700, color: C.fg, alpha: l, spacing: 1 });
  g.text('circuit SAT, beating brute force', 570, 445, { size: 30, font: 'sans', color: C.muted, alpha: l });
  arrow(g, 870, 410, 1050, 410, { color: C.amber, width: 5, a, p: ar, head: 22 });
  roundRect(g, 1080, 330, 540, 160, 14, { fill: C.neqZone, stroke: C.neq, width: 3, a: r });
  g.text('LOWER BOUND', 1350, 385, { size: 54, font: 'title', weight: 700, color: C.neq, alpha: r, spacing: 1 });
  g.text('no small circuits of that class', 1350, 445, { size: 30, font: 'sans', color: C.fg, alpha: r });  // "of that class": a lower bound is for one class of circuits (Quality, Dec 25)
}
// How far its best result reaches (F2.24): NEXP (2011) and NQP (2018) have no small ACC⁰ circuits; NP is open.
function nested(g, t, a) {
  if (a <= 0) return;
  const cx = 900, cy = 418;
  const box = (w, h, o) => roundRect(g, cx - w / 2, cy - h / 2, w, h, 22, o);
  const a1 = fadeIn(t, 5.0, 5.5) * a, a2 = fadeIn(t, 5.3, 5.8) * a, a3 = fadeIn(t, 5.7, 6.2) * a, hot = fadeIn(t, 6.1, 6.7) * a;
  box(940, 280, { fill: C.bg, stroke: C.neq, width: 3, a: a1 });
  box(720, 214, { fill: '#2a1416', stroke: C.neq, width: 3, a: a2 });
  fillRect(g, cx - 360 + 3, cy - 107 + 3, 714, 208, 'rgba(255,95,100,0.10)', hot);
  box(330, 128, { fill: C.bg, stroke: C.fg, width: 3, a: a3 });
  roundRect(g, cx - 150, cy - 34, 110, 68, 14, { fill: C.bg, stroke: C.muted, width: 2, a: a3 });
  g.text('P', cx - 95, cy + 2, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: a3 });
  g.text('NP', cx + 60, cy - 20, { size: 40, font: 'mono', weight: 700, color: C.fg, alpha: a3 });
  g.text('open', cx + 60, cy + 26, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: fadeIn(t, 6.9, 7.4) * a });
  g.text('NEXP', cx - 415, cy + 2, { size: 34, font: 'mono', weight: 700, color: C.neq, alpha: a1 });
  g.text('NQP', cx - 263, cy + 2, { size: 34, font: 'mono', weight: 700, color: C.neq, alpha: a2 });
  // the annotation, right of the classes
  const ax = 1400;
  g.text('no small ACC⁰', ax, cy - 60, { size: 36, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: hot });
  g.text('circuits: proved', ax, cy - 14, { size: 36, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: hot });
  g.text('NEXP 2011 · NQP 2018', ax, cy + 40, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: hot });
  g.text('far bigger than NP', ax, cy + 84, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: hot });
}
function williams(g, s) {
  ground(g);
  const t = s.lt;
  header(g, WIL, fadeIn(t, 0.1, 0.6));
  bridge(g, t, 1 - seg(t, 4.55, 4.95));
  nested(g, t, 1);
  track(g, WIL, { r: reveal3(t, 5.0, 0.9), skel: seg(t, 0.8, 1.6), hot: t > 5.0 && t < 6.4 ? 0 : -1 });
}

// b2: Lipton, 2012 (F5.4), over line 1's frame
function lipton(g, s) {
  ground(g);
  const t = s.lt;
  header(g, WIL);
  quoteBlock(g, 'The approach based on upper bounds, as used by Ryan Williams, seems to me to be the best chance.', 'RICHARD LIPTON · 2012',
    { x: 260, y: 300, w: 1420, size: 50, rev: seg(t, 2.3, 7.2), whoA: fadeIn(t, 0.2, 0.8) });
  track(g, WIL, { a: 0.4 });
}

// ---------- 2. Direct circuit and formula bounds ----------
const DIR = LINE.direct;
// The circuit ladder (F2.21-F2.27): proved for NP on the low rungs, only for huge problems on ACC⁰, open above.
const RUNGS = [['AC⁰', 'p'], ['AC⁰[p]', 'p'], ['ACC⁰', 'h'], ['TC⁰', 'o'], ['formulas', 'o'], ['all circuits', 'o']];
function ladder(g, t, a) {
  if (a <= 0) return;
  RUNGS.forEach(([nm, st], i) => {
    const x = 250 + i * 284, y = 512 - i * 42, w = 250, h = 62;
    const ap = fadeIn(t, 0.9 + i * 0.25, 1.3 + i * 0.25) * a, lit = fadeIn(t, 2.2 + i * 0.25, 2.6 + i * 0.25) * a;
    if (ap <= 0) return;
    roundRect(g, x - w / 2, y - h / 2, w, h, 10, { fill: C.bg, stroke: st === 'o' ? C.muted : C.neq, width: 3, a: ap });
    if (st === 'p') roundRect(g, x - w / 2, y - h / 2, w, h, 10, { fill: C.neq, a: lit });
    if (st === 'h') hatchRect(g, x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6, C.neq, lit * 0.6);
    g.text(nm, x, y + 2, { size: 34, font: 'sans', weight: 700, color: st === 'p' && lit > 0.5 ? C.bg : st === 'o' ? C.muted : C.fg, alpha: ap });
  });
  const la = fadeIn(t, 2.6, 3.1) * a;
  g.text('proved', 250 + 142, 580, { size: 28, font: 'mono', weight: 700, color: C.neq, alpha: la });
  g.text('huge problems only', 250 + 2 * 284, 538, { size: 28, font: 'mono', color: C.muted, alpha: la });
  g.text('open', 250 + 4 * 284, 450, { size: 28, font: 'mono', weight: 700, color: C.muted, alpha: la });
}
function direct(g, s) {
  ground(g);
  const t = s.lt;
  header(g, DIR);
  // b3 wav: "...rung by rung." ends 3.28; "Timothy Gowers, in the 2012 poll," 3.79-6.05; "called a direct attack..." 6.2-8.45
  ladder(g, t, 1 - seg(t, 3.3, 3.8));
  // Gowers, 2012 poll (F5.6): named on "Timothy Gowers", words revealed on "called a direct attack..."
  quoteBlock(g, 'A direct attack on proving circuit complexity lower bounds is still the best way to go.', 'TIMOTHY GOWERS · 2012 POLL',
    { x: 260, y: 300, w: 1420, size: 50, p: t > 3.75 ? 1 : 0, rev: seg(t, 6.1, 8.3), whoA: fadeIn(t, 3.8, 4.3) });
  track(g, DIR, { r: reveal3(t, 1.0) });
}

// ---------- 3. Geometric complexity theory ----------
const GCT = LINE.gct;
// GCT's aim (F2.33): the permanent is no small determinant, using algebraic geometry and symmetry.
function cells(g, x, y, n, cell, color, a, entry = '') {
  g.with(c => {
    c.globalAlpha *= a; c.strokeStyle = color; c.lineWidth = 2;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c.strokeRect(x + j * cell + 2, y + i * cell + 2, cell - 4, cell - 4);
  });
  if (entry) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.text(entry, x + j * cell + cell / 2, y + i * cell + cell / 2 + 1, { size: cell * 0.5, font: 'mono', weight: 700, color, alpha: a });
}
function permdet(g, t, a) {
  if (a <= 0) return;
  // b4 wav: "uses algebraic geometry" from 4.91, "symmetry" ~6.4, "permanent" ~7.4, "is no small determinant" 8.05-9.32
  chip(g, 'ALGEBRAIC GEOMETRY', 700, 318, { a: fadeIn(t, 5.1, 5.6) * a, color: C.fg });
  chip(g, 'SYMMETRY', 1180, 318, { a: fadeIn(t, 6.4, 6.9) * a, color: C.fg });
  const pa = fadeIn(t, 7.3, 7.8) * a, na = fadeIn(t, 8.05, 8.5) * a, da = fadeIn(t, 8.45, 9.0) * a;
  cells(g, 520, 372, 3, 46, C.fg, pa, 'x');
  g.text('permanent', 589, 556, { size: 32, font: 'mono', weight: 700, color: C.fg, alpha: pa });
  g.text('≠', 900, 445, { size: 120, font: 'title', weight: 700, color: C.neq, alpha: na });
  g.text('GOAL', 900, 368, { size: 28, font: 'mono', weight: 700, color: C.amber, alpha: na });
  cells(g, 1100, 368, 7, 22, C.muted, da);
  g.text('small determinant', 1177, 556, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: da });
}
// GCT's founders and first paper (F2.33), under the title, each name on its spoken word
// (b4 wav: "founded by Ketan Mulmuley" ~2.4-3.5, "and Milind Sohoni" ~3.6-4.58)
function founders(g, t) {
  const f = { size: 32, font: 'mono', weight: 700 };
  let x = 198;
  for (const [str, color, t0] of [['Mulmuley', C.fg, 2.6], [' & Sohoni', C.fg, 3.75], [' · 2001', C.muted, 4.3]]) {
    g.text(str, x, 258, { ...f, color, align: 'left', alpha: fadeIn(t, t0, t0 + 0.4) });
    x += g.measure(str, f);
  }
}
function gct(g, s) {
  ground(g);
  const t = s.lt;
  header(g, GCT);
  founders(g, t);
  permdet(g, t, 1 - seg(t, 9.35, 9.7));
  // Mulmuley, co-founder, 2012 poll (F5.5, F2.33): named on "Mulmuley, in the 2012 poll" (9.72), words on "the technique will be GCT" (11.94-13.4)
  quoteBlock(g, 'The technique will be Geometric complexity theory (GCT).', 'KETAN MULMULEY · CO-FOUNDER · 2012 POLL',
    { x: 260, y: 336, w: 1420, size: 56, p: t > 9.7 ? 1 : 0, rev: seg(t, 11.9, 13.3), whoA: fadeIn(t, 9.75, 10.25) });
  track(g, GCT, { r: reveal3(t, 0.9) });
}

// b5: GCT's two setbacks. Its simplest obstructions were ruled out in 2016, other kinds still possible (F2.34); this
// year's VP ≠ VNP proofs used compression and diagonalization, not GCT (F0.10, F0.14).
function gctRoads(g, s) {
  ground(g);
  const t = s.lt, red = C.neq;
  header(g, GCT);
  const y1 = 400, x0 = 170, xw = 900, xg = 1660;
  // road 1: GCT, since 2001 (F2.33)
  const r1 = easeOut(seg(t, 0, 0.8));
  g.text('GCT · 2001', x0, y1 - 52, { size: 32, font: 'mono', weight: 700, color: red, align: 'left', alpha: r1 });
  g.line(x0, y1, lerp(x0, xw - 16, r1), y1, { color: red, width: 7, glow: 0 });
  const wa = easeOut(seg(t, 1.4, 2.0));
  wallGlyph(g, xw, y1, 24, 100 * backOut(seg(t, 1.4, 2.0)), wa);
  g.text('2016 · simplest obstructions ruled out', xw, y1 - 82, { size: 34, font: 'sans', weight: 700, color: C.amber, alpha: easeOut(seg(t, 1.7, 2.3)) });
  const da = easeOut(seg(t, 2.3, 3.0));
  dashed(g, xw + 20, y1, lerp(xw + 20, xg - 22, da), y1, { color: C.muted, width: 3, a: 0.8 });
  g.circle(xg, y1, 20, { color: red, width: 5, glow: 0, alpha: da, fill: C.bg });
  g.text('other kinds still possible', (xw + xg) / 2, y1 + 50, { size: 30, font: 'sans', color: C.muted, alpha: easeOut(seg(t, 2.5, 3.1)) });
  g.text('permanent vs determinant', xg + 20, y1 - 52, { size: 30, font: 'sans', color: C.fg, align: 'right', alpha: da });
  // road 2: this year's algebraic breakthrough, by another way
  // b5 wav: "and this year's claimed algebraic breakthrough" 3.37-~5.3, "came without it" ~5.4-6.28
  const y2 = 650, xn = 1240, r2 = easeInOut(seg(t, 3.4, 4.6));
  g.text('compression, then diagonalization', x0, y2 - 50, { size: 32, font: 'sans', color: C.fg, align: 'left', alpha: easeOut(seg(t, 3.4, 3.9)) });
  g.line(x0, y2, lerp(x0, xn, r2), y2, { color: C.tru, width: 7, glow: 0 });
  const na = easeOut(seg(t, 4.4, 4.9));
  g.dot(xn, y2, 22 * backOut(seg(t, 4.4, 4.9)), { color: C.tru, glow: 0, alpha: na });
  g.text('VP ≠ VNP', xn + 44, y2 - 8, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: na });
  g.text('claimed Nov 23, 2026', xn + 46, y2 + 46, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: na });
  chip(g, 'WITHOUT GCT', 700, y2 + 74, { a: easeOut(seg(t, 5.45, 5.95)), color: C.amber, border: C.amber, size: 32 });
}

// ---------- 4. Algebraic circuits, then Boolean ----------
const ALG = LINE.alg;
// An algebraic circuit (+ and × gates on numbers) beside an ordinary one (AND, OR, NOT on bits).
function algCircuit(g, cx, a) {
  if (a <= 0) return;
  const xs = [cx - 110, cx, cx + 110], yi = 488, y1 = 410, y2 = 330;
  const w = (x1, y1_, x2, y2_) => g.line(x1, y1_, x2, y2_, { color: C.muted, width: 2.5, glow: 0, alpha: a });
  w(xs[0], yi - 18, cx - 60, y1 + 26); w(xs[1], yi - 18, cx - 60, y1 + 26); w(xs[1], yi - 18, cx + 60, y1 + 26); w(xs[2], yi - 18, cx + 60, y1 + 26);
  w(cx - 60, y1 - 26, cx, y2 + 26); w(cx + 60, y1 - 26, cx, y2 + 26); w(cx, y2 - 26, cx, 288);
  opGate(g, cx - 60, y1, 26, '×', { a }); opGate(g, cx + 60, y1, 26, '×', { a }); opGate(g, cx, y2, 26, '+', { a });
  ['x', 'y', 'z'].forEach((v, i) => g.text(v, xs[i], yi + 4, { size: 36, font: 'mono', weight: 700, color: C.fg, alpha: a }));
}
// gates drawn pointing up: rotate the canvas around each gate
const up = (g, x, y, fn) => g.with(c => { c.translate(x, y); c.rotate(-Math.PI / 2); c.translate(-x, -y); fn(); });
function boolCircuit(g, cx, a) {
  if (a <= 0) return;
  const xs = [cx - 110, cx, cx + 110], yi = 488, y1 = 410, y2 = 326, s1 = 28;
  const w = (x1, y1_, x2, y2_) => g.line(x1, y1_, x2, y2_, { color: C.muted, width: 2.5, glow: 0, alpha: a });
  const xa = cx - 55;
  w(xs[0], yi - 18, xa - 12, y1 + s1); w(xs[1], yi - 18, xa + 12, y1 + s1);      // into AND
  w(xs[2], yi - 18, xs[2], y1 + 21);                                                // into NOT
  w(xa, y1 - s1 * 0.8, cx - 12, y2 + 28); w(xs[2], y1 - 30, cx + 12, y2 + 28);    // into OR
  w(cx, y2 - 27, cx, 288);
  up(g, xa, y1, () => andGate(g, xa, y1, s1, { a }));
  up(g, xs[2], y1, () => notGate(g, xs[2], y1, 30, { a }));
  up(g, cx, y2, () => orGate(g, cx, y2, 30, { a }));
  ['0', '1', '1'].forEach((b, i) => g.text(b, xs[i], yi + 4, { size: 36, font: 'mono', weight: 700, color: C.fg, alpha: a }));
}
function algebraic(g, s) {
  ground(g);
  const t = s.lt;
  header(g, ALG);
  const la = fadeIn(t, 0.8, 1.4), ra = fadeIn(t, 1.8, 2.4);
  algCircuit(g, 600, la);
  g.text('+  ×  on numbers', 600, 548, { size: 30, font: 'mono', color: C.muted, alpha: la * (1 - seg(t, 3.3, 3.6)) });
  boolCircuit(g, 1340, ra);
  g.text('AND  OR  NOT  on bits', 1340, 548, { size: 30, font: 'mono', color: C.muted, alpha: ra * (1 - seg(t, 4.2, 4.5)) });
  g.text('ALGEBRAIC', 380, 330, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'right', alpha: la });
  g.text('ORDINARY', 1560, 330, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: ra });
  // the bridge between them: does the method carry over?
  const q = fadeIn(t, 8.9, 9.4);
  dashed(g, 830, 410, 1100, 410, { color: q > 0 ? C.amber : C.muted, width: 4, a: ra });
  arrow(g, 1080, 410, 1110, 410, { color: q > 0 ? C.amber : C.muted, width: 4, a: ra, head: 18 });
  g.text('?', 965, 360, { size: 90, font: 'title', weight: 700, color: C.amber, alpha: q });
  // its status (F0.10, F0.11): claimed, checked in Lean, human review under way
  const va = fadeIn(t, 3.4, 3.9);
  g.text('VP ≠ VNP', 380, 400, { size: 52, font: 'title', weight: 700, color: C.neq, align: 'right', alpha: va });
  let x = 150;
  [['CLAIMED NOV 23, 2026', 4.5, C.fg], ['CHECKED IN LEAN', 5.8, C.fg], ['HUMAN REVIEW UNDER WAY', 7.3, C.amber]].forEach(([str, t0, col]) => {
    const w = g.measure(str, { size: 28, font: 'mono', weight: 700 }) + 40;
    chip(g, str, x + w / 2, 548, { size: 28, a: fadeIn(t, t0, t0 + 0.4), color: col, border: col === C.amber ? C.amber : C.rule });
    x += w + 20;
  });
  track(g, ALG, { r: [seg(t, 3.4, 3.9), seg(t, 9.0, 9.5), seg(t, 9.8, 10.3)] });
}

// ---------- 5. Proof complexity ----------
const PCX = LINE.pcx;
// A true statement whose every proof is huge (F2.36, F2.37: the pigeonhole principle needs exponential resolution
// proofs): the proof's steps multiply until they fill the band.
function proofBlowup(g, t, a) {
  if (a <= 0) return;
  const ba = fadeIn(t, 1.7, 2.2) * a;
  roundRect(g, 110, 470, 300, 130, 12, { fill: '#0d1311', stroke: C.tru, width: 3, a: ba });
  g.text('TRUE', 260, 515, { size: 44, font: 'title', weight: 700, color: C.tru, alpha: ba });
  g.text('statement', 260, 560, { size: 30, font: 'sans', color: C.muted, alpha: ba });
  // its shortest proof, step by step: the steps double until they fill the frame
  const cols = 44, rows = 17, cell = 30, x0 = 470, y0 = 280, mid = 8;
  const order = [mid]; for (let k = 1; k <= mid; k++) order.push(mid - k, mid + k);
  const n = Math.min(cols * rows, Math.round(Math.pow(2, 9.6 * seg(t, 2.1, 4.2))) - 1);
  g.with(c => {
    c.globalAlpha *= a * 0.55; c.fillStyle = C.tru;
    for (let i = 0; i < n; i++) { const row = order[Math.floor(i / cols)], col = i % cols; c.fillRect(x0 + col * cell, y0 + row * cell, cell - 8, cell - 8); }
  });
  if (n > 0) g.line(410, 535, x0, y0 + mid * cell + 11, { color: C.muted, width: 2.5, glow: 0, alpha: a });
  const la = fadeIn(t, 3.7, 4.2) * a;
  g.text('THE AIM', 260, 640, { size: 30, font: 'mono', weight: 700, color: C.muted, alpha: la, spacing: 3 });
  g.text('EVERY PROOF', 260, 686, { size: 50, font: 'title', weight: 700, color: C.amber, alpha: la, spacing: 2 });
  g.text('IS HUGE', 260, 742, { size: 50, font: 'title', weight: 700, color: C.amber, alpha: la, spacing: 2 });
}
// The proof systems (F2.37, F2.38): lower bounds proved for the weak ones, open from counting gates up.
const SYS = [['resolution', 'p'], ['bounded-depth Frege', 'p'], ['with counting gates', 'o'], ['Frege', 'f'], ['Extended Frege', 'o']];
function systems(g, t, a) {
  if (a <= 0) return;
  SYS.forEach(([nm, st], i) => {
    const x = 140 + i * 330, y = 350, w = 300, h = 110, ap = fadeIn(t, 5.2 + i * 0.1, 5.6 + i * 0.1) * a;
    const lit = st === 'p' ? fadeIn(t, 5.5 + i * 0.4, 5.9 + i * 0.4) * a : 0;
    const hot = st === 'f' ? fadeIn(t, 7.7, 8.2) * a : 0;
    roundRect(g, x, y, w, h, 12, { fill: C.bg, stroke: hot > 0.5 ? C.amber : st === 'p' ? C.neq : C.muted, width: hot > 0.5 ? 5 : 3, a: ap });
    roundRect(g, x, y, w, h, 12, { fill: C.neq, a: lit });
    const words = nm.split(' '), two = nm.length > 14;
    const l1 = two ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : nm, l2 = two ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';
    const tc = lit > 0.5 ? C.bg : st === 'p' ? C.fg : C.muted;
    g.text(l1, x + w / 2, y + h / 2 + (two ? -18 : 2), { size: 32, font: 'sans', weight: 700, color: tc, alpha: ap });
    if (two) g.text(l2, x + w / 2, y + h / 2 + 22, { size: 32, font: 'sans', weight: 700, color: tc, alpha: ap });
    if (i < SYS.length - 1) arrow(g, x + w + 4, y + h / 2, x + w + 26, y + h / 2, { color: C.muted, width: 3, a: ap * 0.7, head: 10 });
  });
  g.text('weaker', 290, 318, { size: 28, font: 'mono', color: C.muted, alpha: fadeIn(t, 5.5, 6.0) * a });
  g.text('stronger', 1610, 318, { size: 28, font: 'mono', color: C.muted, alpha: fadeIn(t, 5.5, 6.0) * a });
  g.text('proved', 140 + 315, 505, { size: 32, font: 'mono', weight: 700, color: C.neq, alpha: fadeIn(t, 5.8, 6.3) * a });
  g.text('open', 140 + 2 * 330 + 480, 505, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: fadeIn(t, 7.0, 7.5) * a });
  g.text('ordinary step-by-step proofs', 140 + 3 * 330 + 150, 318, { size: 28, font: 'sans', weight: 700, color: C.amber, alpha: fadeIn(t, 7.8, 8.3) * a });
}
function proofcx(g, s) {
  ground(g);
  const t = s.lt;
  header(g, PCX);
  proofBlowup(g, t, 1 - seg(t, 4.8, 5.15));
  systems(g, t, 1);
  track(g, PCX, { r: [seg(t, 5.4, 5.9), seg(t, 7.1, 7.6), seg(t, 8.4, 8.9)] });
}

// ---------- 6. Meta-complexity and hardness magnification ----------
const META = LINE.meta;
// Magnification (F2.30): a lower bound barely above linear, for the right problem, would give a superpolynomial one.
function magnify(g, t, a) {
  const lens = fadeIn(t, 0.9, 1.5) * a, la = fadeIn(t, 3.2, 3.7) * a, rays = seg(t, 3.9, 4.9), ra = fadeIn(t, 5.0, 5.6) * a;
  const lx = 860, ly = 405, R = 92;
  // rays from the small bound through the lens to the big one
  if (rays > 0) {
    const ex = lerp(lx, 1200, rays);
    for (const dy of [-1, 1]) {
      g.line(500, ly, lx, ly + dy * R * 0.75, { color: C.amber, width: 2, glow: 0, alpha: a * 0.6 });
      g.line(lx, ly + dy * R * 0.75, ex, ly + dy * lerp(R * 0.75, 112, rays), { color: C.amber, width: 2, glow: 0, alpha: a * 0.6 });
    }
  }
  g.circle(lx, ly, R, { color: C.fg, width: 6, glow: 0, alpha: lens, fill: 'rgba(238,241,239,0.04)' });
  g.line(lx + R * 0.7, ly + R * 0.7, lx + R * 1.25, ly + R * 1.25, { color: C.fg, width: 12, glow: 0, alpha: lens });
  sup(g, 'N', '1+ε', 420, ly + 8, { size: 44, font: 'mono', color: C.fg, alpha: la, align: 'center' });
  g.text('tiny lower bound', 420, ly + 70, { size: 30, font: 'sans', color: C.muted, alpha: la });
  g.text('SUPERPOLYNOMIAL', 1530, ly - 12, { size: 82, font: 'title', weight: 700, color: C.neq, alpha: ra });
  g.text('a huge lower bound', 1530, ly + 58, { size: 30, font: 'sans', color: C.fg, alpha: ra });
}
function meta(g, s) {
  ground(g);
  const t = s.lt;
  header(g, META);
  magnify(g, t, 1);
  track(g, META, { r: reveal3(t, 1.0) });
}

export default {
  id: 'c1',
  shots: {
    b1: [williams],
    b2: [lipton],
    b3: [direct],
    b4: [gct],
    b5: [gctRoads],
    b6: [algebraic],
    b7: [proofcx],
    b8: [meta],
  },
};
