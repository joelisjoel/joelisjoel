// Shared pieces for video 2, "The case for not equal": small type helpers, the circuit ladder (c2, c3), circuit gates,
// brick walls (the barriers), and Aaronson's confidence gauge (c1 b2, c3 d6). Pure drawing: no state between frames.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';

export const fade = (t, a, b) => easeOut(seg(t, a, b));
export const mix = (a, b, k) => a + (b - a) * k;

// Hex colour lerp, for a word that changes side.
export function blend(c1, c2, k) {
  const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join('');
}

// A section header: amber mono caps, letter-spaced, centred.
export function header(g, text, a, y = 150, x = W / 2) {
  if (a <= 0) return;
  g.text(text, x, y, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: a, spacing: 5 });
}

// Base with a raised exponent (the fonts have no superscript n or k). Returns the width.
export function sup(g, base, exp, x, y, { size = 64, esize = 34, font = 'mono', weight = 700, color = C.fg, ecolor = null, alpha = 1, align = 'left' } = {}) {
  const bw = g.measure(base, { size, font, weight }), ew = g.measure(exp, { size: esize, font, weight }), w = bw + 6 + ew;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  g.text(base, x0, y, { size, font, weight, color, alpha, align: 'left' });
  g.text(exp, x0 + bw + 6, y - size * 0.4, { size: esize, font, weight, color: ecolor || color, alpha, align: 'left' });
  return w;
}

// A cross and a tick drawn as strokes (the fonts lack a ballot X). p 0..1 draws them.
export function cross(g, x, y, r, { color = C.amber, width = 9, alpha = 1, p = 1 } = {}) {
  const a = clamp(p * 2), b = clamp(p * 2 - 1);
  if (a > 0) g.line(x - r, y - r, x - r + 2 * r * a, y - r + 2 * r * a, { color, width, glow: 0, alpha });
  if (b > 0) g.line(x + r, y - r, x + r - 2 * r * b, y - r + 2 * r * b, { color, width, glow: 0, alpha });
}
export function tick(g, x, y, r, { color = C.fg, width = 8, alpha = 1, p = 1 } = {}) {
  g.path([[x - r, y], [x - r * 0.3, y + r * 0.7], [x + r, y - r * 0.8]], { color, width, glow: 0, alpha, progress: p });
}

// Rounded box (filled and/or stroked).
export function box(g, x, y, w, h, { r = 14, fill = null, stroke = null, width = 3, alpha = 1, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); }
  });
}

// A dashed line.
export function dashed(g, x1, y1, x2, y2, { color = C.muted, width = 3, alpha = 1, dash = [10, 10] } = {}) {
  g.with(c => { c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); });
}

// An arrow head at (x, y) pointing along angle ang.
export function head(g, x, y, ang, { size = 22, color = C.fg, alpha = 1 } = {}) {
  g.with(c => {
    c.globalAlpha *= alpha; c.fillStyle = color; c.beginPath();
    c.moveTo(x, y); c.lineTo(x - size * Math.cos(ang - 0.45), y - size * Math.sin(ang - 0.45));
    c.lineTo(x - size * Math.cos(ang + 0.45), y - size * Math.sin(ang + 0.45)); c.closePath(); c.fill();
  });
}

// Diagonal hatching inside a rectangle (partly-proved rungs, the storyboard's "drawn hatched").
export function hatch(g, x, y, w, h, { color = C.amber, alpha = 1, step = 14, width = 2 } = {}) {
  g.with(c => {
    c.globalAlpha *= alpha; c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = color; c.lineWidth = width; c.beginPath();
    for (let k = -h; k < w; k += step) { c.moveTo(x + k, y + h); c.lineTo(x + k + h, y); }
    c.stroke();
  });
}

// ---------------------------------------------------------------- barriers
// A brick wall, x/y its top-left. p 0..1 raises it from the ground; hi 0..1 rings it amber.
export function wall(g, x, y, w, h, { p = 1, alpha = 1, hi = 0, brick = 30 } = {}) {
  if (p <= 0 || alpha <= 0) return;
  const hh = h * easeOut(p), top = y + h - hh;
  g.with(c => {
    c.globalAlpha *= alpha;
    c.beginPath(); c.rect(x, top, w, hh); c.clip();
    c.fillStyle = '#2b2820'; c.fillRect(x, top, w, hh);
    c.strokeStyle = 'rgba(214,221,217,0.35)'; c.lineWidth = 2; c.beginPath();
    const bh = brick * 0.55;
    for (let r = 0, yy = y + h; yy > top - bh; r++, yy -= bh) {
      c.moveTo(x, yy); c.lineTo(x + w, yy);
      for (let xx = x + (r % 2 ? brick / 2 : 0); xx < x + w; xx += brick) { c.moveTo(xx, yy); c.lineTo(xx, yy - bh); }
    }
    c.stroke();
  });
  g.rect(x, top, w, hh, { color: hi > 0 ? C.amber : C.tru, width: hi > 0 ? 3 + 2 * hi : 2, glow: 0, alpha: alpha * (hi > 0 ? 0.5 + 0.5 * hi : 0.6) });
}

// ---------------------------------------------------------------- circuits
// One gate, pointing up (inputs below, output above). kind: and | or | not | mod | maj.
export function gate(g, kind, x, y, { w = 84, h = 70, color = C.fg, alpha = 1, label = null, fill = C.bg } = {}) {
  if (alpha <= 0) return;
  const l = x - w / 2, r = x + w / 2, b = y + h / 2, t = y - h / 2;
  g.with(c => {
    c.globalAlpha *= alpha; c.lineWidth = 4; c.strokeStyle = color; c.fillStyle = fill; c.lineJoin = 'round';
    c.beginPath();
    if (kind === 'and') { c.moveTo(l, b); c.lineTo(l, y); c.arc(x, y, w / 2, Math.PI, 0); c.lineTo(r, b); c.closePath(); }
    else if (kind === 'or') { c.moveTo(l, b); c.quadraticCurveTo(x, b - h * 0.3, r, b); c.quadraticCurveTo(r, t + h * 0.25, x, t); c.quadraticCurveTo(l, t + h * 0.25, l, b); c.closePath(); }
    else if (kind === 'not') { c.moveTo(l + 8, b); c.lineTo(r - 8, b); c.lineTo(x, t + 12); c.closePath(); }
    else c.roundRect(l, t, w, h, 10);
    c.fill(); c.stroke();
    if (kind === 'not') { c.beginPath(); c.arc(x, t + 5, 7, 0, Math.PI * 2); c.fill(); c.stroke(); }
  });
  const txt = label || { and: 'AND', or: 'OR', not: 'NOT', mod: 'MOD p', maj: 'MAJ' }[kind];
  if (kind !== 'not') g.text(txt, x, y + (kind === 'and' ? 8 : kind === 'or' ? 10 : 2), { size: 28, font: 'mono', weight: 700, color, alpha });
}

// A wire with a right-angle-free bend: straight line, drawn progressively.
export function wire(g, x1, y1, x2, y2, { color = C.muted, width = 3, alpha = 1, p = 1 } = {}) {
  if (p <= 0) return;
  g.line(x1, y1, x1 + (x2 - x1) * clamp(p), y1 + (y2 - y1) * clamp(p), { color, width, glow: 0, alpha });
}

// An input bit: a small square with 0/1.
export function bit(g, x, y, v, { alpha = 1, on = C.fg } = {}) {
  box(g, x - 26, y - 26, 52, 52, { r: 8, fill: v ? 'rgba(238,241,239,0.12)' : null, stroke: v ? on : C.muted, width: 3, alpha });
  g.text(String(v), x, y + 2, { size: 32, font: 'mono', weight: 700, color: v ? on : C.muted, alpha });
}

// ---------------------------------------------------------------- the circuit ladder
// Rungs bottom to top, as in the tour (pnp/pages/tour.html #ladder): years and states from RESEARCH.md.
export const RUNGS = [
  { k: 'ac0',   name: 'AC⁰',    what: 'shallow',        year: '1981–86', state: 'done' },  // F2.21 Furst–Saxe–Sipser, Ajtai, Yao, Håstad
  { k: 'ac0p',  name: 'AC⁰[p]', what: '+ mod p gates',  year: '1987',    state: 'done' },  // F2.23 Razborov, Smolensky
  { k: 'acc',   name: 'ACC⁰',   what: 'any modulus',    year: '2011',    state: 'part' },  // F2.24 Williams (NEXP), 2018 NQP
  { k: 'tc0',   name: 'TC⁰',    what: 'majority gates', year: null,      state: 'open' },  // F2.25
  { k: 'nc1',   name: 'NC¹',    what: 'formulas',       year: null,      state: 'open' },  // F2.26
  { k: 'ppoly', name: 'P/poly', what: 'all circuits',   year: null,      state: 'open' },  // F2.19, F2.27
];
export const LAD = { x0: 350, x1: 550, ys: [780, 685, 590, 495, 400, 305], top: 250, bottom: 835, goalY: 178, lx: 592 };
export const rungY = k => LAD.ys[RUNGS.findIndex(r => r.k === k)];
export const LADX = (LAD.x0 + LAD.x1) / 2;
// between ACC0 and TC0: where natural proofs bite (F2.39)
export const NP_WALL_Y = (rungY('acc') + rungY('tc0')) / 2;

// ladder(g, o): o.build 0..1 draws rails then rungs bottom-up; o.lit {k: 0..1} lights proved rungs red;
// o.part 0..1 shows ACC0 as partly proved (hatched amber); o.hi a rung key to ring in amber; o.goal 0..1 the
// P ≠ NP flag at the top; o.chips 0..1 the year / status after each name.
export function ladder(g, o = {}) {
  const { build = 1, lit = {}, part = 0, hi = null, goal = 1, alpha = 1, labels = 1, chips = 1 } = o;
  const { x0, x1, ys, top, bottom, lx } = LAD;
  const rail = easeInOut(seg(build, 0, 0.35));
  for (const x of [x0, x1]) g.line(x, bottom, x, bottom - (bottom - top) * rail, { color: C.tru, width: 6, glow: 0, alpha: alpha * 0.8 });
  RUNGS.forEach((r, i) => {
    const y = ys[i], a = fade(build, 0.3 + i * 0.1, 0.42 + i * 0.1) * alpha;
    if (a <= 0) return;
    const L = clamp(lit[r.k] || 0), isPart = r.k === 'acc' && part > 0;
    // the rung itself: dashed grey when open, solid red when proved, hatched amber when partly proved
    if (L > 0) g.line(x0, y, x0 + (x1 - x0) * easeOut(L), y, { color: C.neq, width: 10, glow: 0, alpha: a });
    if (L < 1) dashed(g, x0 + (x1 - x0) * easeOut(L), y, x1, y, { color: C.muted, width: 4, alpha: a * 0.8, dash: [12, 10] });
    if (isPart) { hatch(g, x0, y - 9, (x1 - x0) * easeOut(part), 18, { color: C.amber, alpha: a, step: 12, width: 3 }); }
    if (hi === r.k) box(g, x0 - 16, y - 34, x1 - x0 + 32, 68, { r: 12, stroke: C.amber, width: 4, alpha: a });
    if (!labels) return;
    const col = L > 0.5 ? C.fg : isPart ? C.amber : C.muted;
    const nw = g.text(r.name, lx, y + 1, { size: 46, font: 'title', weight: 700, color: col, align: 'left', alpha: a * labels });
    // chip after the name: the year when proved, "not for NP" when partly, "open" and what the rung adds otherwise
    let chip = `open · ${r.what}`, cc = C.muted, cf = 'sans', cw = 400;
    if (L > 0.5) { chip = r.year; cc = C.neq; cf = 'mono'; cw = 700; }
    else if (isPart) { chip = '2011 · not for NP'; cc = C.amber; cf = 'mono'; cw = 700; }   // F2.24
    if (chips) g.text(chip, lx + nw + 18, y + 4, { size: 30, font: cf, weight: cw, color: cc, align: 'left', alpha: a * labels * chips });
  });
  // the goal above the top rung: SAT needs huge circuits, which would prove P ≠ NP (F2.19)
  const ga = fade(build, 0.85, 1) * goal * alpha;
  if (ga > 0) {
    box(g, LADX - 120, LAD.goalY - 34, 240, 68, { r: 12, stroke: C.neq, width: 3, alpha: ga, fill: C.bg });
    g.text('P ≠ NP', LADX, LAD.goalY + 3, { size: 48, font: 'title', weight: 700, color: C.neq, alpha: ga });
    g.text('goal: SAT needs huge circuits', lx + 10, LAD.goalY + 2, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: ga * labels });
    dashed(g, LADX, LAD.goalY + 34, LADX, top, { color: C.neq, width: 3, alpha: ga * 0.6, dash: [6, 8] });
  }
}

// A token on the ladder: a disc (or pill) standing on rung height y. label "NP" or "NEXP".
export function token(g, label, y, { color = C.neq, alpha = 1, x = LADX, fill = null } = {}) {
  if (alpha <= 0) return;
  const w = Math.max(64, g.measure(label, { size: 30, font: 'mono', weight: 700 }) + 30), h = 56, cy = y - h / 2 - 8;
  box(g, x - w / 2, cy - h / 2, w, h, { r: h / 2, fill: fill || C.bg, stroke: color, width: 4, alpha });
  g.text(label, x, cy + 2, { size: 30, font: 'mono', weight: 700, color, alpha });
}

// ---------------------------------------------------------------- Aaronson's confidence (F2.15)
// A zoomed track from 90% to 100%. v: the value now; ghosts: [{v, label}] earlier values; ev: event label under v.
export const GZ = { x0: 360, x1: 1560, y: 600, lo: 90, hi: 100 };
export const gx = v => GZ.x0 + (v - GZ.lo) / (GZ.hi - GZ.lo) * (GZ.x1 - GZ.x0);
export function gauge(g, { v, a = 1, ghosts = [], ev = null, evA = 1, evRow = 0 }) {
  if (a <= 0) return;
  g.text('Scott Aaronson’s confidence that P ≠ NP', W / 2, 230, { size: 44, font: 'sans', weight: 700, color: C.fg, alpha: a });
  g.line(GZ.x0, GZ.y, GZ.x1, GZ.y, { color: C.muted, width: 4, glow: 0, alpha: a });
  for (let k = GZ.lo; k <= GZ.hi; k++) {
    const x = gx(k), major = k % 5 === 0;
    g.line(x, GZ.y - (major ? 18 : 10), x, GZ.y + (major ? 18 : 10), { color: C.muted, width: 3, glow: 0, alpha: a });
    if (major) g.text(`${k}%`, x, GZ.y + 52, { size: 30, font: 'mono', color: C.muted, alpha: a });
  }
  for (const gh of ghosts) {
    const x = gx(gh.v);
    g.circle(x, GZ.y, 13, { color: C.refuted, width: 3, glow: 0, alpha: a * (gh.a ?? 1) });
    g.text(String(gh.v), x, GZ.y - 46, { size: 32, font: 'mono', weight: 700, color: C.refuted, alpha: a * (gh.a ?? 1) });
    if (gh.label) g.text(gh.label, x + (gh.dx || 0), GZ.y + 110 + (gh.row || 0) * 52, { size: 32, font: 'sans', color: C.muted, alpha: a * (gh.a ?? 1), align: gh.align || 'center' });
  }
  const x = gx(v);
  g.text(`${Math.round(v)}%`, x, GZ.y - 170, { size: 150, font: 'title', weight: 700, color: C.neq, alpha: a });
  g.with(c => { c.globalAlpha *= a; c.fillStyle = C.neq; c.beginPath(); c.moveTo(x, GZ.y - 14); c.lineTo(x - 18, GZ.y - 50); c.lineTo(x + 18, GZ.y - 50); c.closePath(); c.fill(); });
  g.dot(x, GZ.y, 14, { color: C.neq, glow: 0, alpha: a });
  if (ev && evA > 0) g.text(ev, x + (evRow ? 0 : 0), GZ.y + 110 + evRow * 52, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: a * evA });
}
