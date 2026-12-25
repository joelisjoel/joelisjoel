// READING A CLAIM: ask who checked it (what Lean checks and what it doesn't, F0.11); Aaronson, Nov 20 (F0.20);
// Fortnow, June 10 (F0.19, paraphrased); and is it the question itself or a cousin? (VP ≠ VNP, F0.13)
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, quote, para } from '../../src/series.js';
import { fade, lamp, arrow, stroke, tick, cross, box, chip } from './lib.js';

// ---- c1: proof → formal statement (Lean checks this) → what the headline says (Lean does not check this) (F0.11)
const NODE = { y: 330, h: 270, w: 400, xs: [150, 760, 1370] };
const STEPS = Array.from({ length: 12 }, (_, k) => [k % 6, Math.floor(k / 6)]);
function whoChecked(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, { y, h, w, xs } = NODE, cy = y + h / 2;
  g.text('WHO CHECKED IT?', W / 2, 200, { size: 76, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 0.9, 1.4) });
  const a1 = fade(t, 2.1, 2.5), a2 = fade(t, 2.6, 3.0), a3 = fade(t, 4.95, 5.4);
  // the proof: a chain of steps
  box(g, xs[0], y, w, h, { stroke: C.rule, alpha: a1 });
  STEPS.forEach(([i, j], k) => {
    const x = xs[0] + 50 + i * 56, yy = y + 90 + j * 90, a = a1 * fade(t, 2.1 + k * 0.04, 2.3 + k * 0.04);
    if (i) g.line(x - 26, yy + 15, x, yy + 15, { color: C.muted, width: 3, glow: 0, alpha: a });
    box(g, x, yy, 30, 30, { stroke: C.fg, width: 2.5, alpha: a });
  });
  g.text('PROOF', xs[0] + w / 2, y + 44, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: a1 });
  // the formal statement: lines of a formal text, drawn as bars
  box(g, xs[1], y, w, h, { stroke: C.rule, alpha: a2 });
  g.text('FORMAL STATEMENT', xs[1] + w / 2, y + 44, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: a2 });
  [[0, 300], [30, 240], [30, 280], [0, 180]].forEach(([dx, bw], k) => box(g, xs[1] + 50 + dx, y + 96 + k * 38, bw, 14, { stroke: null, fill: C.muted, alpha: a2 * 0.6 }));
  // the headline: a big bar and text bars
  box(g, xs[2], y, w, h, { stroke: C.rule, alpha: a3 });
  g.text('THE HEADLINE', xs[2] + w / 2, y + 44, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: a3 });
  box(g, xs[2] + 50, y + 92, 300, 34, { stroke: null, fill: C.fg, alpha: a3 * 0.85 });
  [300, 300, 220].forEach((bw, k) => box(g, xs[2] + 50, y + 152 + k * 30, bw, 12, { stroke: null, fill: C.muted, alpha: a3 * 0.6 }));
  // Lean's check, proof → statement
  const x1 = xs[0] + w + 20, x2 = xs[1] - 20, ap = seg(t, 3.0, 3.6);
  arrow(g, x1, cy, x2, cy, { color: C.fg, width: 5, p: easeOut(ap), alpha: fade(t, 3.0, 3.2) });
  tick(g, (x1 + x2) / 2, cy - 64, 44, { width: 6, p: seg(t, 3.6, 4.0) });
  g.text('Lean checks', (x1 + x2) / 2, cy + 50, { size: 28, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 3.6, 4.0) });
  // the gap, statement → headline
  const x3 = xs[1] + w + 20, x4 = xs[2] - 20, gp = fade(t, 5.6, 6.1), gm = (x3 + x4) / 2;
  stroke(g, [[x3, cy], [gm - 30, cy]], { color: C.amber, width: 5, dash: [10, 10], alpha: gp });
  arrow(g, gm + 30, cy, x4, cy, { color: C.amber, width: 5, dash: [10, 10], alpha: gp });
  g.text('?', gm, cy - 64, { size: 72, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 6.1, 6.5) });
  g.text('not checked', gm, cy + 50, { size: 28, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 6.2, 6.6) });
  // what each box is
  g.text('the proof', xs[0] + w / 2, y + h + 50, { size: 32, font: 'sans', color: C.muted, alpha: a1 });
  g.text('what it proves, in Lean', xs[1] + w / 2, y + h + 50, { size: 32, font: 'sans', color: C.muted, alpha: a2 });
  g.text('what we are told it means', xs[2] + w / 2, y + h + 50, { size: 32, font: 'sans', color: C.muted, alpha: a3 });
}

// ---- c2: Aaronson, Nov 20, 2026 (F0.20), word for word
const SEAL = { x: 250, y: 440, r: 84 };
function aaronson(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, a = fade(t, 0.2, 0.7);
  g.circle(SEAL.x, SEAL.y, SEAL.r, { color: C.fg, width: 4, glow: 0, alpha: a });
  g.circle(SEAL.x, SEAL.y, SEAL.r - 14, { color: C.muted, width: 2, glow: 0, alpha: a });
  tick(g, SEAL.x, SEAL.y + 4, 64, { width: 8, alpha: a, p: seg(t, 0.4, 0.9) });
  g.text('LEAN', SEAL.x, SEAL.y + SEAL.r + 44, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: a });
  quote(g, 'so far, not one of the AI results with Lean certificates has needed to be retracted.', 'Scott Aaronson · Nov 20, 2026',
    { x: 470, y: 330, w: 1250, size: 58, p: seg(t, 1.0, 6.2) });
}

// ---- c3: Fortnow, June 10, 2026, paraphrased (F0.19): a P vs NP proof is unlikely to come through Lean, because
// complexity theory is messy to formalize. Commenters disagreed (F0.19).
const TANGLE = (() => {   // a scribble, fixed at load: complexity theory as it is written, informally
  const r = rng(19), pts = []; let x = 0, y = 0, a = 0;
  for (let k = 0; k < 140; k++) {
    a += (r() - 0.5) * 1.6; x += Math.cos(a) * 26; y += Math.sin(a) * 26;
    const d = Math.hypot(x, y); if (d > 170) { x *= 170 / d; y *= 170 / d; a += Math.PI * 0.7; }
    pts.push([x, y]);
  }
  return pts;
})();
function fortnow(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;   // "In June," 0–0.6 s; "Fortnow doubted" 0.7–1.4; "…through Lean at all" to 4.3; "because complexity theory is messy to formalize" 4.7–7.2
  g.text('June 10, 2026', 200, 290, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0.05, 0.45) });
  g.text('Lance Fortnow', 200, 220, { size: 76, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 0.65, 1.05) });
  g.text('doubted a proof of P vs NP would come through Lean', 200, 362, { size: 40, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 1.4, 2.0) });
  // Lean: a neat grid
  const la = fade(t, 2.6, 3.1), lx = 1260, ly = 470, cell = 46;
  box(g, lx - 20, ly - 20, 6 * cell + 40, 6 * cell + 40, { stroke: C.fg, alpha: la });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) box(g, lx + i * cell + 6, ly + j * cell + 6, cell - 12, cell - 12, { stroke: C.muted, fill: null, width: 2, alpha: la });
  g.text('Lean', lx + 3 * cell, ly + 6 * cell + 70, { size: 34, font: 'mono', weight: 700, color: C.fg, alpha: la });
  // complexity theory: a scribble
  const ta = fade(t, 4.7, 5.0), cx = 520, cy = 610;
  g.path(TANGLE.map(([x, y]) => [cx + x, cy + y * 0.8]), { color: C.neq, width: 3, glow: 0, alpha: ta * 0.9, progress: easeInOut(seg(t, 4.7, 6.1)) });
  g.text('complexity theory', cx, cy + 200, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 4.9, 5.3) });
  arrow(g, cx + 230, cy, lx - 60, cy, { color: C.amber, width: 5, dash: [12, 10], alpha: fade(t, 5.8, 6.1), p: seg(t, 5.8, 6.4) });
  g.text('messy to formalize', (cx + 230 + lx - 60) / 2, cy - 50, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 6.1, 6.5) });
  g.text('commenters disagreed', 200, 420, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 7.2, 7.6) });
}

// ---- c4: VP ≠ VNP is a cousin: it does not imply P ≠ NP, and no implication in that direction is known. The known
// link runs the other way: VP = VNP over a suitable field would give P/poly = NP/poly (F0.13), so
// P/poly ≠ NP/poly would give VP ≠ VNP. P/poly ≠ NP/poly is a Boolean statement stronger than P ≠ NP (F2.19).
function node(g, x, y, w, h, text, { color, alpha, size = 76, font = 'title', fill = '#111815' }) {
  box(g, x - w / 2, y - h / 2, w, h, { stroke: color, fill, width: 4, alpha });
  g.text(text, x, y + 2, { size, font, weight: 700, color: C.fg, alpha });
}
function cousin(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, VX = 470, QX = 1450, Y = 400, BY = 730;
  // the question itself, and the cousin
  const qa = fade(t, 1.0, 1.5), ca = fade(t, 2.4, 2.9);
  g.text('the question itself', QX, Y - 120, { size: 32, font: 'sans', color: C.muted, alpha: qa });
  node(g, QX, Y, 460, 140, 'P ≠ NP', { color: C.neq, alpha: qa });
  g.text('a cousin', VX, Y - 120, { size: 32, font: 'sans', color: C.muted, alpha: ca });
  const hot = fade(t, 3.7, 4.1);
  node(g, VX, Y, 460, 140, 'VP ≠ VNP', { color: hot > 0 ? C.amber : C.rule, alpha: ca, fill: hot > 0 ? 'rgba(255,181,71,0.07)' : '#111815' });
  g.text('algebraic circuits · claimed', VX, Y + 110, { size: 30, font: 'sans', color: C.amber, alpha: fade(t, 4.2, 4.6) });
  // does not imply: the arrow, crossed out
  const ax0 = VX + 250, ax1 = QX - 250;
  arrow(g, ax0, Y, ax1, Y, { color: C.fg, width: 5, dash: [14, 10], alpha: fade(t, 6.6, 6.8), p: easeOut(seg(t, 6.6, 7.3)) });
  cross(g, (ax0 + ax1) / 2, Y, 80, { p: seg(t, 7.5, 7.9), width: 10 });
  g.text('no implication known', (ax0 + ax1) / 2, Y + 90, { size: 30, font: 'sans', weight: 700, color: C.neq, alpha: fade(t, 9.3, 9.7) });
  // the known link runs the other way
  const ka = fade(t, 10.2, 10.6);
  node(g, QX, BY, 500, 110, 'P/poly ≠ NP/poly', { color: C.rule, alpha: ka, size: 40, font: 'mono' });
  g.text('stronger than P ≠ NP', QX, BY + 90, { size: 28, font: 'sans', color: C.muted, alpha: ka });
  const kp = seg(t, 10.4, 11.2);
  stroke(g, [[QX - 250, BY], [lerp(QX - 250, VX, clamp(kp * 1.4)), BY]], { color: C.fg, width: 5, alpha: ka });
  if (kp > 0.7) arrow(g, VX, BY, VX, Y + 150, { color: C.fg, width: 5, alpha: ka, p: seg(kp, 0.7, 1) });
  g.text('known: the other way', (VX + QX) / 2 - 60, BY - 34, { size: 30, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 11.0, 11.4) });
  g.text('over a suitable field', (VX + QX) / 2 - 60, BY + 34, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 11.2, 11.6) });
}

export default {
  id: 'c2',
  shots: {
    c1: [whoChecked],
    c2: [aaronson],
    c3: [fortnow],
    c4: [cousin],
  },
};
