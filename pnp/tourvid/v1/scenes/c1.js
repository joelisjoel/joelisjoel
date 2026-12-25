// Chapter 1, "P and NP": P inside NP, what "quick" means, Cook and Levin, everything funnels into SAT, Karp's 21
// and the tens of thousands since, one key for every lock.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, fmt } from '../../src/series.js';
import { toggle, tick, rrect, ln, arrow, pow, row, key, lock, lockPath, layer, fade } from './lib.js';

// b1: check vs find is the gap; NP (quick to check) holds P (quick to find); are they the same circle?   (F1.1)
const NP = { x: 960, y: 500, r: 330 }, PC = { x: 960, y: 625, r: 165 };
function sets(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  // the gap, carried over from the puzzle: checking is quick, finding is the question
  const ga = fade(t, 0.15, 0.3) * (1 - fade(t, 1.55, 0.35));
  if (ga > 0) {
    g.text('CHECK', 640, 470, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: ga });
    tick(g, 640, 580, 64, { color: C.green, width: 10, alpha: ga });
    g.text('FIND', 1280, 470, { size: 120, font: 'title', weight: 700, color: C.amber, alpha: ga });
    g.text('?', 1280, 590, { size: 90, font: 'title', weight: 700, color: C.amber, alpha: ga });
    ln(g, 800, 470, 1130, 470, { color: C.muted, width: 3, alpha: ga, dash: [10, 10] });
  }
  // NP, then P inside it
  const pn = easeInOut(seg(t, 1.85, 2.7));
  if (pn > 0) {
    g.circle(NP.x, NP.y, NP.r, { color: C.tru, width: 4, glow: 0, progress: pn, fill: pn >= 1 ? 'rgba(214,221,217,0.04)' : null });
    const a = fade(t, 2.0);
    g.text('NP', NP.x, 252, { size: 100, font: 'title', weight: 700, color: C.tru, alpha: a });
    g.text('quick to check', NP.x, 322, { size: 38, font: 'sans', color: C.muted, alpha: fade(t, 3.6) });
  }
  const pp = easeInOut(seg(t, 4.95, 5.6));
  if (pp > 0) {
    g.circle(PC.x, PC.y, PC.r, { color: C.fg, width: 4, glow: 0, progress: pp, fill: pp >= 1 ? 'rgba(238,241,239,0.07)' : null });
    const a = fade(t, 5.1);
    g.text('P', PC.x, 600, { size: 100, font: 'title', weight: 700, color: C.fg, alpha: a });
    g.text('quick to find', PC.x, 668, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 6.7) });
  }
  // the open question: does P fill NP?
  const q = easeInOut(seg(t, 7.45, 8.6));
  if (q > 0) {
    const r = lerp(PC.r, NP.r, q), y = lerp(PC.y, NP.y, q);
    g.with(c => { c.setLineDash([14, 12]); g.circle(NP.x, y, r, { color: C.amber, width: 4, glow: 0, alpha: 0.9 }); });
    g.text('P = NP ?', 1560, 500, { size: 96, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 7.5) });
    g.text('the same circle?', 1560, 580, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 7.9) });
  }
}

// b2: quick means polynomial: no faster than n² or n³, against 2ⁿ, which leaves the frame. Then our 1,000 switches.  (F1.1)
const PL = { x0: 300, y0: 800, x1: 1500, y1: 170, nmax: 20, vmax: 8000 };
const px = n => PL.x0 + n / PL.nmax * (PL.x1 - PL.x0), py = v => PL.y0 - v / PL.vmax * (PL.y0 - PL.y1);
const DIGITS_2_1000 = (2n ** 1000n).toString().length;   // 302
function curve(g, f, upto, color, width = 6) {
  const pts = [];
  for (let n = 0; n <= upto + 1e-9; n += 0.1) { const y = py(f(n)); pts.push([px(n), y]); if (y < -40) break; }
  if (pts.length > 1) g.path(pts, { color, width, glow: 0 });
  return pts.at(-1);
}
function growth(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt, ax = easeOut(seg(t, 0.05, 0.8));
  arrow(g, PL.x0, PL.y0, PL.x0 + (PL.x1 + 70 - PL.x0) * ax, PL.y0, { color: C.muted, width: 3, head: 16 });
  arrow(g, PL.x0, PL.y0, PL.x0, PL.y0 - (PL.y0 - PL.y1 + 50) * ax, { color: C.muted, width: 3, head: 16 });
  g.text('input size  n', PL.x1 + 70, PL.y0 + 44, { size: 32, font: 'mono', color: C.muted, align: 'right', alpha: fade(t, 0.5) });
  g.text('steps', PL.x0 + 24, PL.y1 - 24, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: fade(t, 0.5) });
  // "a fixed power of the input"
  const fa = fade(t, 4.1) * (1 - fade(t, 7.75, 0.3));
  if (fa > 0) {
    pow(g, 'n', 'k', 380, 290, { size: 110, color: C.fg, expColor: C.amber, alpha: fa, align: 'left' });
    g.text('k fixed: 2, 3, …', 380, 380, { size: 34, font: 'mono', color: C.muted, align: 'left', alpha: fa });
  }
  // the race
  const n2 = PL.nmax * easeInOut(seg(t, 5.85, 7.0)), n3 = PL.nmax * easeInOut(seg(t, 6.85, 7.9)), ne = PL.nmax * easeIn2(seg(t, 7.8, 8.7));
  if (n2 > 0) { const e = curve(g, n => n * n, n2, C.tru, 5); if (n2 > 4) g.text('n²', e[0] + 18, e[1] - 6, { size: 54, font: 'title', weight: 700, color: C.tru, align: 'left' }); }
  if (n3 > 0) { const e = curve(g, n => n ** 3, n3, C.fg, 6); if (n3 > 4) g.text('n³', e[0] + 18, Math.max(e[1], PL.y1 + 10) - 6, { size: 54, font: 'title', weight: 700, color: C.fg, align: 'left' }); }
  if (ne > 0) {
    const e = curve(g, n => 2 ** n, ne, C.amber, 7);
    const lx = e[1] > 230 ? e[0] + 20 : px(Math.log2(PL.vmax * 0.92)) + 28;
    if (ne > 6) pow(g, '2', 'n', lx, Math.max(e[1], 230), { size: 64, color: C.amber, align: 'left' });
  }
  // what that means for the puzzle: n = 1,000
  const ra = fade(t, 8.75, 0.35);
  if (ra > 0) {
    g.text(`n = ${fmt(1000)} switches`, 380, 270, { size: 42, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: ra });
    g.text(`n³ = ${fmt(1000 ** 3)}`, 380, 340, { size: 42, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: ra });
    const w = pow(g, '2', 'n', 380, 412, { size: 50, font: 'mono', color: C.amber, alpha: fade(t, 9.2, 0.35), align: 'left' });
    g.text(`: a ${DIGITS_2_1000}-digit number`, 380 + w + 4, 412, { size: 42, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 9.2, 0.35) });
  }
}
const easeIn2 = x => x * x;

// b3: our puzzle is SAT; Cook 1971 and Levin 1973, independently.   (F1.2, F1.4)
const SATL = { x: 520, y: 470, s: 330 };
function satLock(g, x, y, s, { a = 1, hot = 0, switches = 0, p = 1 } = {}) {
  if (p > 0) lock(g, x, y, s, { color: hot > 0 ? C.amber : C.tru, alpha: a * p, width: 5, hole: switches <= 0, fill: C.field });
  if (switches > 0) for (let i = 0; i < 5; i++) {
    const on = [1, 0, 1, 1, 0][i];
    toggle(g, x - 120 + i * 60, y + 6, on, { w: 34, h: 62, alpha: a * clamp(switches * 5 - i) });
  }
}
function cook(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  const hot = easeOut(seg(t, 5.0, 5.5));
  satLock(g, SATL.x, SATL.y, SATL.s, { p: easeOut(seg(t, 0.7, 1.4)), switches: seg(t, 0.15, 0.8), hot });
  if (hot > 0) g.circle(SATL.x, SATL.y + 20, 230 + 40 * seg(t, 5.0, 5.8), { color: C.amber, width: 3, glow: 0, alpha: 0.6 * (1 - seg(t, 5.0, 5.8)) });
  g.text('SAT', SATL.x, 700, { size: 120, font: 'title', weight: 700, color: hot > 0 ? C.amber : C.fg, alpha: fade(t, 1.7, 0.3) });
  // the two discoveries, as a short timeline
  const X = 1010;
  const a1 = fade(t, 2.65, 0.3), a2 = fade(t, 6.8, 0.3);
  ln(g, X - 46, 300, X - 46, 300 + 270 * easeInOut(seg(t, 6.45, 6.95)), { color: C.rule, width: 4 });
  g.dot(X - 46, 300, 10, { color: C.amber, glow: 0, alpha: a1 });
  g.text('1971', X, 300, { size: 64, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a1 });
  g.text('Stephen Cook', X, 376, { size: 60, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 3.0, 0.3) });
  g.text('“The complexity of theorem-proving procedures”', X, 436, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.8) });
  g.dot(X - 46, 570, 10, { color: C.amber, glow: 0, alpha: a2 });
  g.text('1973', X, 570, { size: 64, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a2 });
  const lw = g.text('Leonid Levin', X, 646, { size: 60, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 7.0, 0.3) });
  g.text('· independently', X + lw + 20, 650, { size: 40, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 8.6) });
  g.text('“Universal sequential search problems”', X, 706, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 7.8) });
}

// b4: every NP problem quickly translates into SAT; a fast key for SAT opens all of NP; SAT is NP-complete.   (F1.3)
const NPB = { x: 560, y: 505, r: 300 }, SB = { x: 1450, y: 500, s: 220 };
const ENTRY = [SB.x - SB.s / 2 - 6, SB.y + 10];
const NODES = (() => {
  const R = rng(41), out = [];
  for (let k = 0; out.length < 30 && k < 4000; k++) {
    const a = R() * Math.PI * 2, d = Math.sqrt(R()) * (NPB.r - 34);
    const x = NPB.x + Math.cos(a) * d, y = NPB.y + Math.sin(a) * d;
    if (y < 330 && Math.abs(x - NPB.x) < 150) continue;   // room for the NP label
    if (out.some(o => Math.hypot(o.x - x, o.y - y) < 74)) continue;
    out.push({ x, y, ph: R() });
  }
  const far = Math.max(...out.map(o => Math.hypot(o.x - ENTRY[0], o.y - ENTRY[1])));
  out.forEach(o => { o.d = Math.hypot(o.x - ENTRY[0], o.y - ENTRY[1]) / far; });
  return out;
})();
function funnel(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  g.circle(NPB.x, NPB.y, NPB.r, { color: C.tru, width: 4, glow: 0, alpha: fade(t, 0, 0.3), fill: 'rgba(214,221,217,0.03)' });
  g.text('NP', NPB.x, 270, { size: 90, font: 'title', weight: 700, color: C.tru, alpha: fade(t, 0, 0.3) });
  const wave = seg(t, 5.2, 7.1);
  NODES.forEach((o, i) => {
    const pa = easeOut(seg(t, 0.2 + i * 0.07, 0.7 + i * 0.07));
    // translation line, node to SAT
    ln(g, o.x, o.y, ENTRY[0], ENTRY[1], { color: C.muted, width: 2, alpha: 0.45 * pa, p: pa });
    // a translated instance travelling into SAT
    if (t > 0.7 && t < 4.8) {
      const f = ((t * 0.55 + o.ph) % 1);
      g.dot(lerp(o.x, ENTRY[0], f), lerp(o.y, ENTRY[1], f), 5, { color: C.tru, glow: 0, alpha: 0.8 * pa * (1 - seg(t, 4.4, 4.8)) });
    }
    // the answer travelling back once SAT is fast
    const li = clamp((wave - 0.55 * o.d) / 0.45);
    if (li > 0) ln(g, ENTRY[0], ENTRY[1], lerp(ENTRY[0], o.x, li), lerp(ENTRY[1], o.y, li), { color: C.eq, width: 3, alpha: 0.8 });
    const lit = li >= 0.999;
    g.dot(o.x, o.y, 13, { color: lit ? C.eq : C.field, glow: 0, alpha: pa });
    g.circle(o.x, o.y, 13, { color: lit ? C.eq : C.tru, width: 3, glow: 0, alpha: pa });
  });
  g.text('quickly translated', 1110, 366, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: fade(t, 1.6) * (1 - fade(t, 5.0, 0.3)) });
  // SAT, the key, the stamp
  const opened = seg(t, 4.9, 5.3);
  lock(g, SB.x, SB.y, SB.s, { color: opened > 0 ? C.eq : C.tru, width: 5, open: opened, alpha: fade(t, 0, 0.3) });
  const kp = easeOut(seg(t, 3.65, 4.6));
  if (kp > 0) key(g, lerp(W + 260, SB.x + 4, kp), SB.y - SB.s * 0.37 + SB.s * 0.74 * 0.4, 150, { rot: Math.PI, color: C.amber, width: 9 });
  g.text('a fast method', 1700, 360, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 4.0) });
  g.text('SAT', SB.x, 690, { size: 90, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0, 0.3) });
  const st = backOut(seg(t, 8.2, 8.7));
  if (st > 0) {
    const w = 360 * st;
    rrect(g, SB.x - w / 2, 745, w, 76, 8, { stroke: C.amber, width: 4 });
    g.text('NP-complete', SB.x, 784, { size: 56 * st, font: 'title', weight: 700, color: C.amber });
  }
}

// b5: Karp 1972: 21 problems; today tens of thousands, from airline scheduling to Sudoku.   (F1.5, F1.6)
const KC = { x: 960, y: 470, r: 290 };
const KARP = Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 21; return { x: KC.x + Math.cos(a) * KC.r, y: KC.y + Math.sin(a) * KC.r }; });
// F1.6: Aaronson's list, "from theorem proving to graph coloring to airline scheduling …". Sudoku per RESEARCH.md C11:
// generalized Sudoku is NP-complete; Super Mario Bros. (generalized) is PSPACE-complete, so it is not used.
const NAMED = [
  { x: 290, y: 712, s: 'airline scheduling', at: 6.65, side: 1 },
  { x: 300, y: 250, s: 'theorem proving', at: 7.0, side: 1 },
  { x: 1630, y: 250, s: 'graph coloring', at: 7.3, side: -1 },
  { x: 1640, y: 712, s: 'Sudoku', at: 7.85, side: -1 },
];
const TOPLABEL = { x: 960, y: 104 };
const FIELD = layer(c => {
  const R = rng(1972);
  let n = 0;
  while (n < 26000) {
    const x = 30 + R() * (W - 60), y = 40 + R() * 830, big = R() < 0.06;
    if (Math.hypot(x - KC.x, y - KC.y) < KC.r + 40) continue;
    c.globalAlpha = big ? 0.85 : 0.5; c.fillStyle = big ? C.tru : C.muted;
    c.beginPath(); c.arc(x, y, big ? 2.4 : 1.6, 0, Math.PI * 2); c.fill();
    n++;
  }
});
// a label on a dark plate, so it never sits on top of dots
function plateText(g, str, x, y, { size, font = 'sans', weight = 700, color = C.fg, align = 'center', alpha = 1 }) {
  const w = g.measure(str, { size, font, weight }), pad = size * 0.4;
  const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  rrect(g, left - pad, y - size * 0.75, w + pad * 2, size * 1.5, 10, { fill: 'rgba(9,12,11,0.92)', alpha });
  g.text(str, x, y, { size, font, weight, color, align, alpha });
}
function karp(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  // the field of known NP-complete problems, spreading out from SAT
  const fr = easeOut(seg(t, 4.7, 6.4));
  if (fr > 0) g.with(c => { c.beginPath(); c.arc(KC.x, KC.y, lerp(KC.r, 1250, fr), 0, Math.PI * 2); c.clip(); c.drawImage(FIELD, 0, 0); });
  // Karp's 21, one by one
  const shown = Math.floor(clamp(seg(t, 1.75, 3.85)) * 21 + 1e-6);
  KARP.forEach((o, i) => {
    const a = clamp(seg(t, 1.75, 3.85) * 21 - i);
    if (a <= 0) return;
    ln(g, KC.x, KC.y, o.x, o.y, { color: C.muted, width: 2, alpha: 0.4 * a });
    g.dot(o.x, o.y, 15, { color: C.tru, glow: 0, alpha: a });
  });
  lock(g, KC.x, KC.y + 10, 130, { color: C.tru, width: 4, alpha: fade(t, 0, 0.3) });
  g.text('SAT', KC.x, KC.y + 116, { size: 50, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0, 0.3) });
  // the 1972 card: fades as the field spreads under it
  const ca = 1 - fade(t, 4.5, 0.4);
  if (ca > 0) {
    g.text('1972', 130, 290, { size: 60, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0.3) * ca });
    g.text('Richard Karp', 130, 362, { size: 54, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 0.75) * ca });
    if (shown > 0) g.text(String(shown), 130, 500, { size: 170, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: ca });
    g.text('famous problems', 130, 600, { size: 34, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.0) * ca });
    g.text('NP-complete too', 130, 646, { size: 34, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.4) * ca });
  }
  plateText(g, 'tens of thousands', TOPLABEL.x, TOPLABEL.y, { size: 84, font: 'title', color: C.amber, alpha: fade(t, 5.4) });
  NAMED.forEach(n => {
    const a = fade(t, n.at, 0.3);
    if (a <= 0) return;
    rrect(g, n.x - 30, n.y - 30, 60, 60, 30, { fill: 'rgba(9,12,11,0.92)', alpha: a });
    g.dot(n.x, n.y, 9, { color: C.amber, glow: 0, alpha: a });
    g.circle(n.x, n.y, 18 + 10 * (1 - easeOut(seg(t, n.at, n.at + 0.4))), { color: C.amber, width: 3, glow: 0, alpha: a });
    plateText(g, n.s, n.x + n.side * 44, n.y, { size: 46, color: C.fg, align: n.side > 0 ? 'left' : 'right', alpha: a });
  });
}

// b6: they stand or fall together: one key in the SAT lock opens every lock wired to it.
const B6 = { x: 400, y: 480, s: 200 };
const LOCKS = (() => {
  const R = rng(7), out = [], cols = 17, rows = 10;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = 790 + i * (1010 / (cols - 1)) + (R() - 0.5) * 22, y = 190 + j * (600 / (rows - 1)) + (R() - 0.5) * 22;
    out.push({ x, y, wired: R() < 0.26, d: Math.hypot(x - B6.x, y - B6.y) });
  }
  return out;
})();
const lockField = open => layer(c => {
  for (const o of LOCKS) if (o.wired) {
    c.globalAlpha = open ? 0.5 : 0.7; c.strokeStyle = open ? C.eq : C.rule; c.lineWidth = 2;
    c.beginPath(); c.moveTo(B6.x + B6.s / 2, B6.y + 10); c.lineTo(o.x, o.y); c.stroke();
  }
  c.globalAlpha = 1;
  for (const o of LOCKS) lockPath(c, o.x, o.y + 4, 30, { color: open ? C.eq : '#5d6a63', fill: open ? C.eqZone : C.field, open: open ? 1 : 0, width: 2.5, hole: false });
});
const CLOSED = lockField(false), OPEN = lockField(true);
function oneKey(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  const fa = fade(t, 0, 0.5);
  g.with(c => { c.globalAlpha = fa; c.drawImage(CLOSED, 0, 0); });
  const wave = easeIn2(seg(t, 2.75, 3.9));
  if (wave > 0) g.with(c => { c.beginPath(); c.arc(B6.x, B6.y, wave * 1650, 0, Math.PI * 2); c.clip(); c.drawImage(OPEN, 0, 0); });
  const turned = seg(t, 2.4, 2.85);
  lock(g, B6.x, B6.y, B6.s, { color: turned >= 1 ? C.eq : C.tru, width: 5, open: seg(t, 2.7, 2.95) });
  g.text('SAT', B6.x, B6.y + 150, { size: 64, font: 'title', weight: 700, color: C.fg });
  // the key slides in and turns half a turn about its shaft
  const kp = easeOut(seg(t, 1.65, 2.3));
  if (kp > 0) {
    const hy = B6.y - B6.s * 0.37 + B6.s * 0.74 * 0.4, tipX = lerp(-60, B6.x + 6, kp), sy = Math.cos(Math.PI * easeInOut(turned));
    g.with(c => { c.translate(0, hy); c.scale(1, sy); c.translate(0, -hy); key(g, tipX, hy, 150, { color: C.amber, width: 9 }); });
  }
  g.text('one key', B6.x - 90, 250, { size: 44, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 1.9) });
  g.text('every lock', 1295, 120, { size: 44, font: 'mono', weight: 700, color: C.eq, alpha: fade(t, 2.9) });
}

export default {
  id: 'c1',
  shots: {
    b1: [sets],
    b2: [growth],
    b3: [cook],
    b4: [funnel],
    b5: [karp],
    b6: [oneKey],
  },
};
