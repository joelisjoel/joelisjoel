// Shared pieces for video 5, "The champion lines": the eight lines (in the video's numbering), their tracks
// (best so far -> must beat -> would reach, as on the tour's champion cards in pnp/pages/tour.html #champs),
// the header for one line, and a few small drawing helpers. Colours come from each line's side in tour.json.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, clamp } from '../../src/ease.js';
import { TD, para, wrap } from '../../src/series.js';

// The eight lines, numbered as the narration names them. k is the key in TD.champions; the track texts are the
// tour's card texts, shortened. Fact ids (pnp/tour/RESEARCH.md) for every outside fact are in the comments.
export const LINES = [
  { k: 'williams', n: 1, name: "Williams' method", title: "Williams' algorithmic method",
    best: 'NQP has no small ACC⁰ circuits (2018), after NEXP (2011)',        // F2.24
    wall: 'Much faster SAT algorithms for stronger circuits',                // F2.28, card
    goal: 'NEXP first, then smaller classes; P ≠ NP at the far end' },       // card, F2.19
  { k: 'direct', n: 2, name: 'Direct circuit bounds', title: 'Direct circuit and formula bounds',
    best: '3.1n gates (2022); about n³ for formulas',                        // F2.27, F2.26
    wall: 'Natural proofs (1994)',                                           // F2.17
    goal: 'NP has no small circuits, so P ≠ NP' },                           // F2.19
  { k: 'gct', n: 3, name: 'Geometric complexity', title: 'Geometric complexity theory',
    best: 'Simplest obstructions ruled out (2016)',                          // F2.34 (the card's "best so far")
    wall: 'The 2016 no-go results; deep problems in representation theory', // F2.34, card
    goal: 'Permanent against determinant, then P ≠ NP' },                    // F2.33
  { k: 'alg', n: 4, name: 'Algebraic, then Boolean', title: 'Algebraic circuits, then Boolean',
    best: 'VP ≠ VNP, claimed Nov 23, 2026',                                  // F0.10
    wall: 'No known road from VP ≠ VNP to P ≠ NP',                           // F0.13
    goal: 'A Boolean version, closer to P ≠ NP' },                           // card, F6.5
  { k: 'pcx', n: 5, name: 'Proof complexity', title: 'Proof complexity',
    best: 'Bounded-depth Frege needs exponential size (1993–95)',            // F2.37
    wall: 'Counting gates, open 30+ years; then Frege',                      // F2.38
    goal: 'NP ≠ coNP, which gives P ≠ NP' },                                 // F2.36
  { k: 'meta', n: 6, name: 'Meta-complexity', title: 'Meta-complexity and magnification',
    best: 'Magnification (2018–19)',                                         // F2.30
    wall: 'The locality barrier (2020)',                                     // F2.31
    goal: 'NP has no small circuits, so P ≠ NP' },                           // F2.30, F2.19
  { k: 'fastalg', n: 7, name: 'Faster algorithms', title: 'Faster algorithms',
    best: '3-SAT faster, claimed Oct 2026; still far from polynomial',       // F0.7
    wall: 'No fast method for any NP-complete problem',                     // F2.7, F1.3
    goal: 'P = NP, but only if it reaches polynomial time' },                // card
  { k: 'exist', n: 8, name: 'Exists, but unknown', title: 'Exists, but unknown',
    best: 'Graph minors: fast tests proved to exist, never written down',    // F3.6
    wall: 'No argument of this kind is known for SAT',                       // card
    goal: 'P = NP, with no method anyone could use' },                       // card, F3.7
];
export const LINE = Object.fromEntries(LINES.map(L => [L.k, L]));

// Side and colour from the data (tour.json champions[k].side), never typed in.
export const sideOf = k => (TD.champions[k] || {}).side;
export const colOf = k => sideOf(k) === 'eq' ? C.eq : C.neq;
export const zoneOf = k => sideOf(k) === 'eq' ? C.eqZone : C.neqZone;
export const symOf = k => sideOf(k) === 'eq' ? 'P = NP' : 'P ≠ NP';

// Text that shrinks (not below 28 px) to fit maxW.
export function fitText(g, str, x, y, maxW, o = {}) {
  let size = o.size || 48;
  while (size > 28 && g.measure(str, { size, font: o.font || 'sans', weight: o.weight || 400, spacing: o.spacing || 0 }) > maxW) size -= 2;
  return g.text(str, x, y, { ...o, size });
}

// The line's header: number badge in its side's colour, its name, and which side it aims at.
export const HEAD_Y = 190;
export function header(g, L, a = 1, { y = HEAD_Y } = {}) {
  if (a <= 0) return;
  const col = colOf(L.k);
  g.circle(124, y, 44, { color: col, width: 4, glow: 0, alpha: a, fill: C.bg });
  g.text(String(L.n), 124, y + 4, { size: 60, font: 'title', weight: 700, color: col, alpha: a });
  const tag = 'FOR ' + symOf(L.k);
  const tw = g.measure(tag, { size: 34, font: 'mono', weight: 700 });
  g.text(tag, 1810, y + 2, { size: 34, font: 'mono', weight: 700, color: col, align: 'right', alpha: a });
  fitText(g, L.title.toUpperCase(), 196, y + 5, 1810 - tw - 60 - 196, { size: 80, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 1 });
}

// Amber hatched wall (the barrier a line must beat), centred at x, y.
export function wallGlyph(g, x, y, w, h, a = 1) {
  if (a <= 0) return;
  g.with(c => {
    c.globalAlpha *= a;
    c.fillStyle = '#3a2a0c'; c.fillRect(x - w / 2, y - h / 2, w, h);
    c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); c.clip();
    c.strokeStyle = C.amber; c.lineWidth = Math.max(3, w / 5);
    for (let d = -h; d < w + h; d += w / 1.6) { c.beginPath(); c.moveTo(x - w / 2 + d, y + h / 2); c.lineTo(x - w / 2 + d + h, y - h / 2); c.stroke(); }
  });
}

// Bars: solid fill, and a hatched fill for "open" steps.
export function hatchRect(g, x, y, w, h, color, a = 1) {
  if (a <= 0 || w <= 0) return;
  g.with(c => {
    c.globalAlpha *= a;
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = color; c.lineWidth = 3; c.globalAlpha *= 0.75;
    for (let d = 0; d < w + h; d += 7) { c.beginPath(); c.moveTo(x + d, y); c.lineTo(x + d - h * 0.0, y + h); c.stroke(); }
  });
}
export function fillRect(g, x, y, w, h, color, a = 1) {
  if (a <= 0 || w <= 0 || h <= 0) return;
  g.with(c => { c.globalAlpha *= a; c.fillStyle = color; c.fillRect(x, y, w, h); });
}
export function roundRect(g, x, y, w, h, r, { fill = null, stroke = null, width = 3, a = 1, dash = null } = {}) {
  if (a <= 0) return;
  g.with(c => {
    c.globalAlpha *= a;
    c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); }
  });
}
export function dashed(g, x1, y1, x2, y2, { color = C.muted, width = 3, a = 1, dash = [10, 12] } = {}) {
  if (a <= 0) return;
  g.with(c => { c.globalAlpha *= a; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); });
}
export function arrow(g, x1, y1, x2, y2, { color = C.fg, width = 4, a = 1, head = 18, p = 1 } = {}) {
  if (a <= 0 || p <= 0) return;
  const xe = x1 + (x2 - x1) * p, ye = y1 + (y2 - y1) * p, ang = Math.atan2(y2 - y1, x2 - x1);
  g.line(x1, y1, xe, ye, { color, width, glow: 0, alpha: a });
  g.path([[xe - head * Math.cos(ang - 0.45), ye - head * Math.sin(ang - 0.45)], [xe, ye], [xe - head * Math.cos(ang + 0.45), ye - head * Math.sin(ang + 0.45)]], { color, width, glow: 0, alpha: a });
}

// Base with a superscript (the fonts have no ⁿ): returns total width. align: left | center.
export function sup(g, base, exp, x, y, { size = 48, font = 'mono', weight = 700, color = C.fg, alpha = 1, align = 'left' } = {}) {
  const es = Math.round(size * 0.62);
  const bw = g.measure(base, { size, font, weight }), ew = g.measure(exp, { size: es, font, weight });
  const x0 = align === 'center' ? x - (bw + ew + 2) / 2 : align === 'right' ? x - bw - ew - 2 : x;
  g.text(base, x0, y, { size, font, weight, color, alpha, align: 'left' });
  g.text(exp, x0 + bw + 2, y - size * 0.38, { size: es, font, weight, color, alpha, align: 'left' });
  return bw + ew + 2;
}

// The track for one line, as on the tour's cards: a filled dot (best so far), an amber wall (must beat), a hollow ring
// (would reach). Solid up to the dot, faint to the wall, dashed past it: no line reaches its end.
// r = [best, wall, goal] reveals 0..1; a = overall alpha.
export const TX = [330, 960, 1590], TRACK_Y = 640;
const nb = str => str.replace(/ ([≠=]) /g, '\u00a0$1\u00a0');   // keep "P ≠ NP" on one row
// skel (0..1) shows the path, glyphs and labels before the texts arrive; by default each station shows with its text.
export function track(g, L, { y = TRACK_Y, r = [1, 1, 1], a = 1, hot = -1, skel = 0 } = {}) {
  if (a <= 0) return;
  const col = colOf(L.k), tr = r.map(v => easeOut(clamp(v))), sk = easeOut(clamp(skel));
  const [rb, rw, rg] = tr.map(v => Math.max(v, sk));
  // the path
  g.line(110, y, 110 + (TX[0] - 110) * rb, y, { color: col, width: 6, glow: 0, alpha: a });
  if (rw > 0) g.line(TX[0], y, TX[0] + (TX[1] - TX[0]) * rw, y, { color: col, width: 3, glow: 0, alpha: a * 0.45 });
  if (rg > 0) dashed(g, TX[1], y, TX[1] + (TX[2] - TX[1]) * rg, y, { color: C.muted, width: 3, a: a * 0.8 });
  // stations
  const labels = ['BEST SO FAR', 'MUST BEAT', 'WOULD REACH'], texts = [L.best, L.wall, L.goal];
  [rb, rw, rg].forEach((v, i) => {
    if (v <= 0) return;
    const x = TX[i], aa = a * v;
    if (i === 0) g.dot(x, y, 19 * (0.6 + 0.4 * v), { color: col, glow: 0, alpha: aa });
    if (i === 1) wallGlyph(g, x, y, 18, 62, aa);
    if (i === 2) g.circle(x, y, 18, { color: col, width: 5, glow: 0, alpha: aa, fill: C.bg });
    g.text(labels[i], x, y + 56, { size: 28, font: 'mono', weight: 700, color: hot === i ? C.amber : C.muted, alpha: aa, spacing: 2 });
    if (tr[i] > 0) para(g, nb(texts[i]), x - 255, y + 86, 510, { size: 32, font: 'sans', color: C.fg, align: 'center', lh: 1.25, alpha: a * tr[i] });
  });
}

// A quotation in the middle band. marks = false prints a paraphrase: no quotation marks, a muted rule.
// rev (0..1) reveals the rows one by one and whoA fades the speaker in; both default to timings from p.
export function quoteBlock(g, text, who, { x = 260, y = 300, w = 1400, size = 48, p = 1, a = 1, marks = true, weight = 700, whoColor = C.amber, note = '', rev = null, whoA = null } = {}) {
  if (a <= 0 || p <= 0) return y;
  // a '\n' in the text starts a new row (each part is wrapped on its own)
  const rows = (marks ? `“${text}”` : text).split('\n').flatMap(part => wrap(g, part, w, size, 'sans', weight)), lh = size * 1.25;
  const rv = (rev === null ? easeOut(seg(p, 0, 0.6)) : rev) * rows.length;
  rows.forEach((r, i) => { const al = clamp(rv - i) * a; if (al > 0) g.text(r, x, y + i * lh + size / 2, { size, font: 'sans', weight, color: C.fg, align: 'left', alpha: al }); });
  const bottom = y + rows.length * lh;
  g.with(c => { c.globalAlpha = a * easeOut(seg(p, 0, 0.25)); c.fillStyle = marks ? C.amber : C.muted; c.fillRect(x - 34, y - 6, 6, bottom - y + 12); });
  const wa = a * (whoA === null ? easeOut(seg(p, 0.3, 0.7)) : whoA);
  const ww = g.text(who, x, bottom + 40, { size: 32, font: 'mono', weight: 700, color: whoColor, align: 'left', alpha: wa });
  if (note) g.text(note, x + ww + 24, bottom + 40, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: wa });
  return bottom + 64;
}

// Small "chip" label: rounded box with text, centred at x.
export function chip(g, str, x, y, { color = C.fg, border = C.rule, fill = '#0d1311', size = 30, a = 1, font = 'mono', weight = 700 } = {}) {
  if (a <= 0) return 0;
  const w = g.measure(str, { size, font, weight }) + 40, h = size + 26;
  roundRect(g, x - w / 2, y - h / 2, w, h, 10, { fill, stroke: border, width: 2, a });
  g.text(str, x, y + 2, { size, font, weight, color, alpha: a });
  return w;
}

// Gates, drawn as real shapes (centre x, y; s = size).
export function andGate(g, x, y, s, { color = C.fg, a = 1, width = 3 } = {}) {
  g.with(c => {
    c.globalAlpha *= a; c.strokeStyle = color; c.lineWidth = width; c.fillStyle = C.bg;
    c.beginPath(); c.moveTo(x - s, y - s * 0.8); c.lineTo(x, y - s * 0.8); c.arc(x, y, s * 0.8, -Math.PI / 2, Math.PI / 2); c.lineTo(x - s, y + s * 0.8); c.closePath(); c.fill(); c.stroke();
  });
}
export function orGate(g, x, y, s, { color = C.fg, a = 1, width = 3 } = {}) {
  g.with(c => {
    c.globalAlpha *= a; c.strokeStyle = color; c.lineWidth = width; c.fillStyle = C.bg;
    c.beginPath(); c.moveTo(x - s, y - s * 0.8);
    c.quadraticCurveTo(x + s * 0.2, y - s * 0.8, x + s * 0.9, y);
    c.quadraticCurveTo(x + s * 0.2, y + s * 0.8, x - s, y + s * 0.8);
    c.quadraticCurveTo(x - s * 0.55, y, x - s, y - s * 0.8); c.closePath(); c.fill(); c.stroke();
  });
}
export function notGate(g, x, y, s, { color = C.fg, a = 1, width = 3 } = {}) {
  g.with(c => {
    c.globalAlpha *= a; c.strokeStyle = color; c.lineWidth = width; c.fillStyle = C.bg;
    c.beginPath(); c.moveTo(x - s * 0.7, y - s * 0.6); c.lineTo(x + s * 0.5, y); c.lineTo(x - s * 0.7, y + s * 0.6); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(x + s * 0.5 + 8, y, 7, 0, Math.PI * 2); c.fill(); c.stroke();
  });
}
// An arithmetic gate: a circle with + or ×.
export function opGate(g, x, y, r, op, { color = C.fg, a = 1 } = {}) {
  g.circle(x, y, r, { color, width: 3, glow: 0, alpha: a, fill: C.bg });
  g.text(op, x, y + 2, { size: r * 1.3, font: 'mono', weight: 700, color, alpha: a });
}

export { W, H, C };
