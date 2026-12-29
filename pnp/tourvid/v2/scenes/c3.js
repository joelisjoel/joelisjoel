// Chapter 3, "The barriers": three walls in front of a proof of P ≠ NP (relativization 1975, natural proofs 1994,
// algebrization 2008), where natural proofs bites on the ladder, the twist (November's VP ≠ VNP proofs go around that
// wall, claimed), what that doesn't imply, and the Not equal side in OpenGoat's record.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, rng } from '../../src/ease.js';
import { ground, TD, fmt, MAP_DAY } from '../../src/series.js';
import { fade, header, box, dashed, head, cross, tick, wall, ladder, token, rungY, LAD, LADX, NP_WALL_Y, gauge, hatch } from './lib.js';

// ------------------------------------------------------------------ the road and its three walls
const WALLS = [
  { name: 'RELATIVIZATION', year: '1975', who: 'Baker, Gill, Solovay' },   // F2.16
  { name: 'NATURAL PROOFS', year: '1994', who: 'Razborov, Rudich' },       // F2.17
  { name: 'ALGEBRIZATION', year: '2008', who: 'Aaronson, Wigderson' },     // F2.18
];
const WX = [560, 900, 1240];
// k 0..1: from the big road (d1) to the band along the top (d2–d4). rise: walls raised 0..1 each; named: walls labelled;
// focus: the wall being explained.
function road(g, { k = 0, rise = [1, 1, 1], named = 0, focus = -1, attempt = 0, a = 1 }) {
  const ry = 640 + (300 - 640) * k, wh = 380 + (170 - 380) * k, ww = 80 + (50 - 80) * k;
  g.line(160, ry, 1640, ry, { color: C.muted, width: 4, glow: 0, alpha: a });
  // the goal
  box(g, 1650, ry - 36, 170, 72, { r: 12, stroke: C.neq, width: 3, fill: C.bg, alpha: a });
  g.text('P ≠ NP', 1735, ry + 2, { size: 46, font: 'title', weight: 700, color: C.neq, alpha: a });
  WX.forEach((x, i) => {
    const dim = focus >= 0 && focus !== i ? 0.55 : 1;
    wall(g, x - ww / 2, ry - wh, ww, wh, { p: rise[i], alpha: a * dim, hi: focus === i ? 1 : 0, brick: 30 - 8 * k });
    if (i < named) {
      const lx = x + ww / 2 + 16, ly = ry - wh / 2;
      g.text(WALLS[i].name, lx, ly - 20, { size: 38, font: 'title', weight: 700, color: focus === i ? C.amber : C.fg, align: 'left', alpha: a * dim });
      g.text(WALLS[i].year, lx, ly + 22, { size: 30, font: 'mono', weight: 700, color: focus === i ? C.amber : C.muted, align: 'left', alpha: a * dim });
    }
  });
  // a proof attempt runs at the first wall and stops there
  if (attempt > 0) {
    const x0 = 190, xe = x0 + (WX[0] - 70 - x0) * easeOut(attempt), y = ry - 60 * (1 - k * 0.5);
    g.line(x0, y, xe, y, { color: C.neq, width: 6, glow: 0, alpha: a });
    head(g, xe + 6, y, 0, { color: C.neq, size: 24, alpha: a });
    g.text('proof attempt', x0, y - 40, { size: 30, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: a * fade(attempt, 0.2, 0.6) });
  }
}
const toBand = s => easeInOut(seg(s.lt, 0, 0.7));

// d1: "Why so stuck?" 0–0.8 · "Three barriers, each a theorem about proofs themselves." 1.0–3.7
function three(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'THREE BARRIERS', fade(t, 1.0, 1.5), 170);
  g.text('each one a theorem about proofs', W / 2, 228, { size: 38, font: 'sans', color: C.muted, alpha: fade(t, 2.2, 2.8) });
  road(g, { rise: [seg(t, 1.0, 1.6), seg(t, 1.4, 2.0), seg(t, 1.8, 2.4)], attempt: seg(t, 2.6, 3.6), a: fade(t, 0, 0.4) });
}

// d2: "Relativization, 1975:" 0–2.4 · "an argument that works the same in every world with a magic helper cannot settle it."
// 2.9–7.2. F2.16: worlds with a free oracle where P = NP, others where P ≠ NP.
function helperIcon(g, x, y, a, col) {
  box(g, x - 34, y - 34, 68, 68, { r: 14, stroke: col, width: 4, fill: C.bg, alpha: a });
  g.with(c => { c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 9 : 24, an = -Math.PI / 2 + i * Math.PI / 4; c.lineTo(x + r * Math.cos(an), y + r * Math.sin(an)); } c.closePath(); c.fill(); });
}
function card(g, x, y, a) {   // a page of argument
  box(g, x - 60, y - 75, 120, 150, { r: 10, stroke: C.fg, width: 4, fill: C.bg, alpha: a });
  for (let i = 0; i < 5; i++) g.line(x - 36, y - 45 + i * 22, x + (i === 4 ? 0 : 36), y - 45 + i * 22, { color: C.muted, width: 4, glow: 0, alpha: a });
}
function relativize(g, s) {
  ground(g);
  const t = s.lt;
  road(g, { k: toBand(s), named: 1, focus: 0 });
  const worlds = [{ x: 250, col: C.eq, res: 'P = NP', name: 'helper A' }, { x: 1170, col: C.neq, res: 'P ≠ NP', name: 'helper B' }];
  worlds.forEach((w, i) => {
    const a = fade(t, 3.5 + i * 0.2, 4.0 + i * 0.2);
    box(g, w.x, 440, 500, 400, { r: 20, stroke: w.col, width: 3, fill: i ? 'rgba(255,95,100,0.06)' : 'rgba(77,163,255,0.06)', alpha: a });
    g.text('a world with', w.x + 250, 490, { size: 30, font: 'sans', color: C.muted, alpha: a });
    const ha = fade(t, 4.9 + i * 0.15, 5.3 + i * 0.15);
    helperIcon(g, w.x + 120, 580, ha, w.col);
    g.text('a magic helper', w.x + 170, 582, { size: 30, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: ha });
    g.text(w.res, w.x + 250, 740, { size: 88, font: 'title', weight: 700, color: w.col, alpha: fade(t, 5.4 + i * 0.25, 5.8 + i * 0.25) });
  });
  const ca = fade(t, 2.9, 3.3);
  card(g, 960, 640, ca);
  g.text('one argument', 960, 520, { size: 32, font: 'sans', weight: 700, color: C.fg, alpha: ca });
  const ar = easeOut(seg(t, 3.6, 4.2));
  if (ar > 0) for (const d of [-1, 1]) { const x0 = 960 + d * 70, x1 = 960 + d * 70 + d * 120 * ar; g.line(x0, 640, x1, 640, { color: C.fg, width: 4, glow: 0 }); if (ar > 0.9) head(g, x1 + d * 4, 640, d > 0 ? 0 : Math.PI, { color: C.fg, size: 20 }); }
  cross(g, 960, 640, 56, { p: seg(t, 6.3, 6.8) });
  g.text('can’t settle it', 960, 760, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 6.6, 7.0) });
}

// d3 A: "Natural proofs, 1994:" 0–2.0 · "if strong encryption exists," 2.4–3.9 · "a proof that spots an easy-to-test property
// shared by most functions" 4.0–7.5. F2.17: such a property would also catch encryption's look-alikes.
// A grid of functions of four yes-or-no inputs (their 16 answers as barcodes, inputs in counting order). 21 are arbitrary, fixed by a
// seed. The three locked ones are worked out from circuits of three or four gates (SMALL), and they are as unlike any plain sum of their
// inputs as a function of four inputs can be ("bent"): made simply, but patternless to an easy look. The property tested is a real one: 5 to 11 of the 16 answers are yes.
// 60,502 of all 65,536 such functions have it (92%), so most functions share it and it is easy to test.
const GRID = { cols: 8, rows: 3, x0: 300, y0: 450, cw: 150, ch: 84, gap: 20 };
const SMALL = { 3: (a, b, c, d) => (a & b) ^ (c & d), 13: (a, b, c, d) => (a & c) ^ (b & d) ^ a, 21: (a, b, c, d) => (a & d) ^ (b & c) ^ b };
const CELLS = (() => {
  const r = rng(1994), out = [];
  for (let i = 0; i < GRID.cols * GRID.rows; i++) {
    const by = SMALL[i], bits = Array.from({ length: 16 }, (_, n) => { const q = r() < 0.5 ? 1 : 0; return by ? by(n >> 3 & 1, n >> 2 & 1, n >> 1 & 1, n & 1) : q; });
    const yes = bits.reduce((a, b) => a + b); out.push({ i, bits, locked: !!by, pass: yes >= 5 && yes <= 11 });
  }
  return out;
})();
const cellXY = i => [GRID.x0 + (i % GRID.cols) * (GRID.cw + GRID.gap), GRID.y0 + Math.floor(i / GRID.cols) * (GRID.ch + GRID.gap)];
function lock(g, x, y, a, col = C.amber) {
  g.with(c => { c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(x, y - 10, 11, Math.PI, 0); c.stroke(); c.fillStyle = col; c.fillRect(x - 16, y - 10, 32, 24); });
}
function natural(g, s) {
  ground(g);
  const t = s.lt;
  road(g, { k: 1, named: 2, focus: 1 });
  const sweep = seg(t, 4.3, 6.2), sx = GRID.x0 - 20 + sweep * (GRID.cols * (GRID.cw + GRID.gap) + 20);
  const la = fade(t, 2.4, 2.9);
  CELLS.forEach(c => {
    const [x, y] = cellXY(c.i), a = fade(t, 0.4 + c.i * 0.02, 0.8 + c.i * 0.02);
    const tested = sweep > 0 && sx > x + GRID.cw / 2, ok = tested && c.pass;
    box(g, x, y, GRID.cw, GRID.ch, { r: 8, fill: 'rgba(238,241,239,0.04)', stroke: ok ? C.amber : C.line, width: ok ? 4 : 2, alpha: a });
    g.with(ctx => { ctx.globalAlpha = a * (tested && !c.pass ? 0.35 : 0.85); ctx.fillStyle = C.tru; c.bits.forEach((b, k) => { if (b) ctx.fillRect(x + 12 + k * 8, y + 14, 6, GRID.ch - 28); }); });
    if (c.locked && la > 0) { box(g, x + GRID.cw - 40, y - 32, 44, 44, { r: 10, fill: C.bg, alpha: la }); lock(g, x + GRID.cw - 18, y - 8, la); }
  });
  if (sweep > 0 && sweep < 1) g.line(sx, GRID.y0 - 24, sx, GRID.y0 + GRID.rows * (GRID.ch + GRID.gap) + 4, { color: C.amber, width: 5, glow: 0 });
  g.text('functions', GRID.x0, GRID.y0 - 50, { size: 32, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: fade(t, 0.4, 0.9) });
  g.text('locked: made by small circuits, look random', GRID.x0 + 1340, GRID.y0 - 50, { size: 30, font: 'sans', weight: 700, color: C.amber, align: 'right', alpha: la });
  const by = GRID.y0 + GRID.rows * (GRID.ch + GRID.gap) + 40;
  g.text('easy test: 5 to 11 of 16 bars. Most functions pass', GRID.x0, by, { size: 34, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 4.2, 4.7) });
  g.text('the locked ones pass too', GRID.x0 + 1340, by, { size: 34, font: 'sans', weight: 700, color: C.fg, align: 'right', alpha: fade(t, 6.4, 6.9) });
}
// d3 B: "cannot separate NP from small circuits." 7.8–10.1. Where the wall stands on the ladder: from TC0 up, since TC0
// circuits can compute codes that look random if factoring is as hard as believed (F2.39, Naor–Reingold).
function onLadder(g, s) {
  ground(g);
  const t = s.lt;
  ladder(g, { lit: { ac0: 1, ac0p: 1 }, part: 1, chips: 1 });
  token(g, 'NP', rungY('ac0p'), { x: LADX - 50 });
  const drop = easeOut(seg(t, 7.8, 8.4)), wy = NP_WALL_Y - 18 - (1 - drop) * 400;
  wall(g, LAD.x0 - 40, wy, 1040 - LAD.x0 + 40, 36, { p: 1, alpha: drop, hi: 1, brick: 26 });
  const px = 1460;
  g.text('NATURAL PROOFS', px, 380, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 8.2, 8.7) });
  g.text('stop here, from TC⁰ up', px, 440, { size: 36, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 8.5, 9.0) });
  lock(g, px, 560, fade(t, 9.0, 9.5));
  g.text('TC⁰ circuits can build codes', px, 640, { size: 32, font: 'sans', color: C.fg, alpha: fade(t, 9.1, 9.6) });
  g.text('that look random', px, 682, { size: 32, font: 'sans', color: C.fg, alpha: fade(t, 9.1, 9.6) });
  g.text('if factoring is as hard as believed', px, 740, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 9.4, 9.9) });
}

// d4: "Algebrization, 2008:" 0–1.9 · "even the algebraic tricks behind some famous results fall short." 2.2–5.8.
// F2.18: the algebraic tricks that proved IP = PSPACE can't settle P vs NP.
function algebrize(g, s) {
  ground(g);
  const t = s.lt;
  road(g, { k: 1, named: 3, focus: 2 });
  const ca = fade(t, 2.2, 2.7);
  box(g, 260, 470, 420, 300, { r: 20, stroke: C.fg, width: 3, alpha: ca });
  g.text('algebraic tricks', 470, 520, { size: 36, font: 'sans', weight: 700, color: C.fg, alpha: ca });
  // a polynomial, as a picture
  g.line(320, 720, 620, 720, { color: C.muted, width: 3, glow: 0, alpha: ca }); g.line(340, 740, 340, 570, { color: C.muted, width: 3, glow: 0, alpha: ca });
  const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40, v = 0.55 + 1.6 * (u - 0.2) * (u - 0.55) * (u - 0.95); P.push([350 + 260 * u, 720 - 140 * v]); }
  g.path(P, { color: C.amber, width: 5, glow: 0, alpha: ca, progress: seg(t, 2.4, 3.2) });
  // a famous result reached
  const a1 = easeOut(seg(t, 3.3, 4.0));
  if (a1 > 0) { g.line(700, 560, 700 + 360 * a1, 500 - 0 * a1, { color: C.fg, width: 5, glow: 0 }); if (a1 > 0.95) head(g, 1064, 500, -0.17, { color: C.fg, size: 22 }); }
  const ra = fade(t, 3.5, 4.0);
  box(g, 1090, 440, 520, 110, { r: 14, stroke: C.tru, width: 3, alpha: ra });
  g.text('IP = PSPACE', 1310, 497, { size: 56, font: 'title', weight: 700, color: C.tru, alpha: ra });
  tick(g, 1560, 495, 20, { color: C.tru, p: seg(t, 4.0, 4.4) });
  g.text('a famous result', 1350, 590, { size: 30, font: 'sans', color: C.muted, alpha: fade(t, 3.8, 4.3) });
  // P vs NP: the arrow falls short
  const a2 = easeOut(seg(t, 4.6, 5.4)), x2 = 700 + 300 * a2, droop = 60 * easeInOut(seg(t, 5.2, 5.7));
  if (a2 > 0) { g.path([[700, 680], [x2 - 40, 700 + droop * 0.4], [x2, 700 + droop]], { color: C.fg, width: 5, glow: 0 }); }
  const pa = fade(t, 4.5, 5.0);
  box(g, 1090, 650, 520, 110, { r: 14, stroke: C.neq, width: 3, alpha: pa });
  g.text('P vs NP', 1310, 707, { size: 56, font: 'title', weight: 700, color: C.fg, alpha: pa });
  cross(g, x2 + 10, 700 + droop, 22, { p: seg(t, 5.5, 5.9) });
  g.text('falls short', 860, 830, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 5.6, 6.0) });
}

// d5, re-voiced line, measured: "Here is the twist." 0–1.0 · "November's claimed proofs of VP ≠ VNP" 1.15–4.78 ·
// "use a compression step" 4.98–6.07 · "and then diagonalization," 6.2–7.47 ·
// "which Aaronson says should let them evade the natural proofs barrier." 7.87–10.96.
// F0.10 (two proofs, Nov 23, 2026, with Lean), F0.11 (no human check yet), F0.14 (compression, then diagonalization).
const NW = { x: 1170, w: 100, top: 330, bot: 770 };
function twist(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'THE TWIST', fade(t, 0.1, 0.6));
  // the natural proofs wall
  const wa = fade(t, 0.2, 0.7), hi = fade(t, 7.9, 8.4);
  wall(g, NW.x - NW.w / 2, NW.top, NW.w, NW.bot - NW.top, { alpha: wa, hi, brick: 30 });
  g.text('NATURAL PROOFS', NW.x, NW.bot + 44, { size: 40, font: 'title', weight: 700, color: hi > 0 ? C.amber : C.fg, alpha: wa });
  // the claim
  const ca = fade(t, 1.2, 1.7);
  box(g, 110, 330, 510, 330, { r: 20, stroke: C.neq, width: 3, fill: 'rgba(255,95,100,0.05)', alpha: ca });
  g.text('VP ≠ VNP', 365, 400, { size: 80, font: 'title', weight: 700, color: C.neq, alpha: ca });
  g.text('circuits of plus and times', 365, 462, { size: 30, font: 'sans', color: C.muted, alpha: fade(t, 1.8, 2.3) });
  g.text('claimed · Nov 2026', 365, 530, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 2.3, 2.8) });
  g.text('Lean-checked', 365, 578, { size: 30, font: 'sans', color: C.fg, alpha: fade(t, 2.8, 3.3) });
  g.text('human review under way', 365, 620, { size: 30, font: 'sans', color: C.fg, alpha: fade(t, 3.2, 3.7) });
  // the route: compression, then diagonalization, then over the wall
  const p1 = easeInOut(seg(t, 4.9, 5.4));
  if (p1 > 0) g.line(620, 495, 620 + 100 * p1, 495, { color: C.neq, width: 6, glow: 0 });
  const fa = fade(t, 5.1, 5.6);   // compression: a wide band squeezed narrow
  g.path([[720, 430], [840, 470], [840, 520], [720, 560]], { color: C.fg, width: 4, glow: 0, alpha: fa, closed: true, fill: 'rgba(238,241,239,0.08)' });
  g.text('1 compression', 780, 392, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: fa });
  const p2 = easeInOut(seg(t, 6.0, 6.4));
  if (p2 > 0) g.line(840, 495, 840 + 50 * p2, 495, { color: C.neq, width: 6, glow: 0 });
  const da = fade(t, 6.4, 7.0), gx0 = 895, gy0 = 440, gc = 22;   // diagonalization: a grid with its diagonal flipped
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) box(g, gx0 + j * gc, gy0 + i * gc, gc - 3, gc - 3, { r: 3, fill: i === j ? C.amber : 'rgba(214,221,217,0.35)', alpha: da });
  g.text('2 diagonalization', 935, 600, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: da });
  const arc = [];
  for (let i = 0; i <= 50; i++) { const u = i / 50, x = 1010 + (1460 - 1010) * u, y = 495 - Math.sin(Math.PI * u) * 245 - (u < 0.5 ? 0 : 0); arc.push([x, y]); }
  const p3 = easeInOut(seg(t, 8.1, 9.7));
  if (p3 > 0) { g.path(arc, { color: C.neq, width: 6, glow: 0, progress: p3 }); if (p3 >= 1) head(g, 1466, 499, 0.9, { color: C.neq, size: 26 }); }
  const ea = fade(t, 9.7, 10.3);
  g.text('should evade it', 1500, 560, { size: 44, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: ea });
  g.text('Scott Aaronson', 1500, 610, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: ea });
}

// d6 A, re-voiced line, measured: "They do not imply P ≠ NP," 0–2.39 ("They do not imply" 0–1.52). F0.13: no implication from VP ≠ VNP to P ≠ NP is known. Two ladders, two tops,
// no bridge: the Boolean ladder (NP still at 1987) and the algebraic one (top claimed).
function noBridge(g, s) {
  ground(g);
  const t = s.lt, a = fade(t, 0, 0.3);
  const lad = (cx, dotted, col, a) => {
    for (const x of [cx - 80, cx + 80]) { if (dotted) dashed(g, x, 800, x, 330, { color: col, width: 5, alpha: a, dash: [6, 10] }); else g.line(x, 800, x, 330, { color: col, width: 6, glow: 0, alpha: a }); }
    for (let i = 0; i < 5; i++) { const y = 750 - i * 95; if (dotted) dashed(g, cx - 80, y, cx + 80, y, { color: col, width: 4, alpha: a, dash: [6, 10] }); else g.line(cx - 80, y, cx + 80, y, { color: i < 2 ? C.neq : C.muted, width: i < 2 ? 8 : 4, glow: 0, alpha: a }); }
  };
  lad(560, false, C.tru, a);
  token(g, 'NP', 750 - 95, { alpha: a });
  box(g, 430, 196, 260, 72, { r: 12, stroke: C.neq, width: 3, fill: C.bg, alpha: a });
  g.text('P ≠ NP', 560, 234, { size: 50, font: 'title', weight: 700, color: C.neq, alpha: a });
  g.text('ordinary circuits', 560, 850, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: a });
  lad(1360, true, C.amber, a);
  box(g, 1210, 196, 300, 72, { r: 12, stroke: C.amber, width: 3, fill: 'rgba(255,181,71,0.12)', alpha: a });
  g.text('VP ≠ VNP', 1360, 234, { size: 50, font: 'title', weight: 700, color: C.amber, alpha: a });
  g.text('claimed', 1360, 300, { size: 30, font: 'mono', weight: 700, color: C.amber, alpha: a });
  g.text('plus-and-times circuits', 1360, 850, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: a });
  const ar = easeOut(seg(t, 0.4, 1.1));
  if (ar > 0) { dashed(g, 1200, 232, 1200 - (1200 - 710) * ar, 232, { color: C.fg, width: 5, dash: [14, 10] }); if (ar > 0.95) head(g, 704, 232, Math.PI, { color: C.fg, size: 24 }); }
  cross(g, 955, 232, 30, { p: seg(t, 0.9, 1.4) });
  g.text('does not imply', 955, 310, { size: 40, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 1.0, 1.5) });
}
// d6 B: "but afterwards Aaronson's confidence rose back to 96 percent." 2.76–6.51 (F2.15). 95 → 96 on "96" (5.32–6.01).
// The gauge's title names Aaronson; no pronouns on screen.
function backUp(g, s) {
  ground(g);
  const t = s.lt, k = easeInOut(seg(t, 5.3, 5.9)), v = 95 + k;
  gauge(g, {
    v, a: fade(s.t, 0, 0.35),
    ghosts: [{ v: 97, a: 0.7 }, ...(k > 0 ? [{ v: 95, a: fade(t, 5.3, 5.6), label: 'after the 3-SAT claim', row: 0 }] : [])],
    ev: k > 0 ? 'after VP ≠ VNP' : 'after the 3-SAT claim', evA: k > 0 ? fade(t, 5.8, 6.3) : 1, evRow: k > 0 ? 1 : 0,
  });
}

// d7, re-voiced line, measured: "In OpenGoat's record," 0–1.23 · "Not equal has eighty lines and nearly fifteen thousand
// checked steps." 1.44–4.95 · "About one in a hundred of its settled steps was shown false." 5.42–8.24
// (the end card that follows names the next chapter)
// Every number from tour.json (TD.sides.ne). Settled = proved + shown false.
const NE = TD.sides.ne, PROVED = NE.counts.proved || 0, FALSE = NE.counts.refuted || 0, SETTLED = PROVED + FALSE;
const SHARE = FALSE / SETTLED, PER100 = Math.max(1, Math.round(100 * SHARE));
function record(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'IN OPENGOAT’S RECORD', fade(t, 0.1, 0.6), 140);
  g.text(`counts for each side, by ${MAP_DAY}`, W / 2, 192, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 0.3, 0.8) });
  g.text('Not equal', 520, 300, { size: 64, font: 'title', weight: 700, color: C.neq, alpha: fade(t, 1.3, 1.8) });
  const l = fade(t, 2.0, 2.6), p = fade(t, 3.2, 3.8);
  g.text(String(NE.lines_total), 520, 450, { size: 150, font: 'title', weight: 700, color: C.fg, alpha: l });
  g.text('lines of argument', 520, 535, { size: 34, font: 'sans', color: C.muted, alpha: l });
  g.text(fmt(PROVED * easeOut(seg(t, 3.2, 4.4))), 520, 680, { size: 150, font: 'title', weight: 700, color: C.fg, alpha: p });
  g.text('steps proved and checked in Lean', 520, 790, { size: 34, font: 'sans', color: C.muted, alpha: p });
  g.text('counts measure effort, not proof', 520, 850, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 4.4, 5.0) });
  // a hundred settled steps: proved, and the share shown false
  const cs = 40, gp = 5, wx0 = 1120, wy0 = 290, n = 100;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / 10), c = i % 10, x = wx0 + c * (cs + gp), y = wy0 + r * (cs + gp);
    const isFalse = i >= n - PER100, a = fade(t, 5.2 + r * 0.08, 5.5 + r * 0.08);
    if (isFalse) {
      const fa = fade(t, 6.1, 6.5);
      box(g, x, y, cs, cs, { r: 6, fill: C.bg, stroke: fa > 0 ? C.amber : C.neq, width: 3, alpha: a });
      if (fa > 0) cross(g, x + cs / 2, y + cs / 2, 12, { width: 5, p: fa });
    } else box(g, x, y, cs, cs, { r: 6, fill: 'rgba(255,95,100,0.75)', alpha: a });
  }
  const la = fade(t, 6.4, 6.9);
  g.text(`about ${PER100} in 100 shown false`, wx0 + 5 * (cs + gp) - gp / 2, wy0 + 10 * (cs + gp) + 44, { size: 38, font: 'sans', weight: 700, color: C.amber, alpha: la });
  g.text(`${fmt(FALSE)} of ${fmt(SETTLED)} settled steps · ${(100 * SHARE).toFixed(1)}%`, wx0 + 5 * (cs + gp) - gp / 2, wy0 + 10 * (cs + gp) + 94, { size: 28, font: 'mono', color: C.muted, alpha: la });
  g.text('each square: 1% of settled steps', wx0 + 5 * (cs + gp) - gp / 2, wy0 - 40, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 5.2, 5.7) });
}

export default {
  id: 'c3',
  shots: {
    d1: [three],
    d2: [relativize],
    d3: [{ draw: natural, w: 7.6 }, { draw: onLadder, w: 3.9 }],
    d4: [algebrize],
    d5: [twist],
    d6: [{ draw: noBridge, w: 2.7 }, { draw: backUp, w: 5.3 }],   // cut at 2.7 s, as "but afterwards" starts (2.76)
    d7: [record],
  },
};
