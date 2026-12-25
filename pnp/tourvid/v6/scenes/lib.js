// Shared drawing for video 6 ("What to watch"): the watch-list lamps, arrows, ticks, crosses, chips, boxes, small
// circuits and the watch list itself. Everything is a pure function of its arguments.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, clamp, rng } from '../../src/ease.js';
import { wrap } from '../../src/series.js';

export const fade = (t, a, b) => easeOut(seg(t, a, b));
export const OPEN_RING = '#7d8a83';   // a hollow lamp's ring (the page's #5d6a63, lifted for video)

// A watch-list lamp, as on the tour page: hollow = open, amber = claimed and under review (it breathes, 2.4 s),
// solid = checked and accepted. T is absolute video time, for the breathing.
export function lamp(g, x, y, r, state, { alpha = 1, T = 0, color = null } = {}) {
  if (alpha <= 0) return;
  const w = Math.max(3, r * 0.2);
  if (state === 'claimed') {
    const b = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(T * 2 * Math.PI / 2.4));
    g.circle(x, y, r, { color: C.amber, width: w, glow: 0, alpha });
    g.dot(x, y, r * 0.46, { color: C.amber, glow: 0, alpha: alpha * b });
  } else if (state === 'checked') {
    g.dot(x, y, r, { color: color || C.fg, glow: 0, alpha });
  } else {
    g.circle(x, y, r, { color: color || OPEN_RING, width: w, glow: 0, alpha });
  }
}

// A straight arrow. dash: [on, off] for a dashed shaft; p 0..1 draws it out from the tail.
export function arrow(g, x1, y1, x2, y2, { color = C.fg, width = 4, alpha = 1, head = 20, dash = null, p = 1 } = {}) {
  if (alpha <= 0 || p <= 0) return;
  const xe = x1 + (x2 - x1) * p, ye = y1 + (y2 - y1) * p, an = Math.atan2(y2 - y1, x2 - x1);
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(xe - Math.cos(an) * head * 0.4, ye - Math.sin(an) * head * 0.4); c.stroke();
    c.setLineDash([]);
    c.fillStyle = color; c.beginPath();
    c.moveTo(xe, ye);
    c.lineTo(xe - Math.cos(an - 0.45) * head, ye - Math.sin(an - 0.45) * head);
    c.lineTo(xe - Math.cos(an + 0.45) * head, ye - Math.sin(an + 0.45) * head);
    c.closePath(); c.fill();
  });
}

// A dashed or solid polyline (no head).
export function stroke(g, pts, { color = C.fg, width = 3, alpha = 1, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  });
}

// A tick (checked) and a cross (not, or failed), drawn as strokes; p 0..1 draws them out.
export function tick(g, x, y, s, { color = C.fg, width = 6, alpha = 1, p = 1 } = {}) {
  g.path([[x - s * 0.5, y], [x - s * 0.15, y + s * 0.35], [x + s * 0.55, y - s * 0.45]], { color, width, glow: 0, alpha, progress: p });
}
export function cross(g, x, y, s, { color = C.neq, width = 7, alpha = 1, p = 1 } = {}) {
  const a = clamp(p * 2), b = clamp(p * 2 - 1);
  if (a > 0) g.line(x - s / 2, y - s / 2, x - s / 2 + s * a, y - s / 2 + s * a, { color, width, glow: 0, alpha });
  if (b > 0) g.line(x + s / 2, y - s / 2, x + s / 2 - s * b, y - s / 2 + s * b, { color, width, glow: 0, alpha });
}

// A filled, outlined box.
export function box(g, x, y, w, h, { stroke: sc = C.rule, fill = '#111815', alpha = 1, width = 3, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha;
    if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
    if (sc) { c.strokeStyle = sc; c.lineWidth = width; if (dash) c.setLineDash(dash); c.strokeRect(x, y, w, h); }
  });
}

// A status chip: text in a thin outlined box. Returns its width.
export function chip(g, text, x, y, { color = C.amber, size = 30, align = 'left', alpha = 1, font = 'mono', weight = 700, fill = 'rgba(9,12,11,0.9)', pad = 16 } = {}) {
  const tw = g.measure(text, { size, font, weight }), w = tw + pad * 2, h = size * 1.6;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  box(g, x0, y - h / 2, w, h, { stroke: color, fill, alpha, width: 2.5 });
  g.text(text, x0 + pad, y + 1, { size, font, weight, color, align: 'left', alpha });
  return w;
}

// Text with a small raised exponent: base at `size`, exponent at `esize`. align 'left' | 'center'.
export function power(g, base, exp, x, y, { size = 44, esize = 28, font = 'mono', weight = 700, color = C.fg, alpha = 1, align = 'left' } = {}) {
  const bw = g.measure(base, { size, font, weight }), ew = g.measure(exp, { size: esize, font, weight });
  const x0 = align === 'center' ? x - (bw + ew + 4) / 2 : x;
  g.text(base, x0, y, { size, font, weight, color, align: 'left', alpha });
  g.text(exp, x0 + bw + 4, y - size * 0.42, { size: esize, font, weight, color, align: 'left', alpha });
  return bw + ew + 4;
}

// A logic or arithmetic gate: a small box with its operation written in it.
export function gate(g, x, y, label, { w = 84, h = 54, color = C.fg, alpha = 1, size = 28 } = {}) {
  box(g, x - w / 2, y - h / 2, w, h, { stroke: color, fill: '#111815', alpha, width: 3 });
  g.text(label, x, y + 1, { size, font: 'mono', weight: 700, color, alpha });
}
export const wire = (g, x1, y1, x2, y2, { color = C.muted, alpha = 1, width = 3 } = {}) => {
  const mx = (x1 + x2) / 2;
  stroke(g, [[x1, y1], [mx, y1], [mx, y2], [x2, y2]], { color, width, alpha });
};

// A generic circuit as a grid of gates: cols x rows of small squares, each wired to two gates of the previous column,
// all feeding one output at the right. Built once per (cols, rows, seed) and cached as plain geometry.
const CIRC = new Map();
function circuitGeom(cols, rows, seed) {
  const key = `${cols}x${rows}:${seed}`;
  if (CIRC.has(key)) return CIRC.get(key);
  const r = rng(seed), wires = [];
  for (let i = 1; i < cols; i++) for (let j = 0; j < rows; j++) {
    const a = Math.floor(r() * rows), b = Math.floor(r() * rows);
    wires.push([i - 1, a, i, j]); if (b !== a) wires.push([i - 1, b, i, j]);
  }
  const geom = { wires }; CIRC.set(key, geom); return geom;
}
export function circuit(g, x, y, w, h, cols, rows, { seed = 7, color = C.fg, wireColor = C.muted, alpha = 1, p = 1, cell = 22 } = {}) {
  if (alpha <= 0) return;
  const { wires } = circuitGeom(cols, rows, seed);
  const gx = i => x + 30 + (w - 90) * (cols > 1 ? i / (cols - 1) : 0.5), gy = j => y + h * (rows > 1 ? j / (rows - 1) : 0.5);
  const shown = i => clamp(p * (cols + 1) - i);
  // inputs at the left
  for (let j = 0; j < rows; j++) g.dot(x, gy(j), 6, { color: wireColor, glow: 0, alpha });
  for (let j = 0; j < rows; j++) stroke(g, [[x, gy(j)], [gx(0) - cell / 2, gy(j)]], { color: wireColor, width: 2, alpha: alpha * shown(0) });
  g.with(c => {
    c.strokeStyle = wireColor; c.lineWidth = 2;
    for (const [i0, j0, i1, j1] of wires) {
      const a = shown(i1); if (a <= 0) continue;
      c.globalAlpha = alpha * a; c.beginPath(); c.moveTo(gx(i0) + cell / 2, gy(j0)); c.lineTo(gx(i1) - cell / 2, gy(j1)); c.stroke();
    }
  });
  const ox = x + w, oy = y + h / 2, oa = clamp(p * (cols + 1) - cols);
  for (let j = 0; j < rows; j++) if (oa > 0) stroke(g, [[gx(cols - 1) + cell / 2, gy(j)], [ox - 14, oy]], { color: wireColor, width: 2, alpha: alpha * oa });
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const a = shown(i); if (a <= 0) continue;
    box(g, gx(i) - cell / 2, gy(j) - cell / 2, cell, cell, { stroke: color, fill: '#111815', width: 2.5, alpha: alpha * a });
  }
  if (oa > 0) g.dot(ox, oy, 10, { color, glow: 0, alpha: alpha * oa });
}

// ---- the watch list (chapter c1), in the tour's wording and with its statuses (pnp/pages/tour.html #watch)
export const ITEMS = [
  { title: 'No small circuits for NEXP', st: 'open' },                                  // F6.1, F0.1
  { title: 'The next rungs of the ladder', st: 'open' },                                // F6.2
  { title: 'A strong lower bound for Frege proofs', st: 'open' },                       // F6.3
  { title: 'Finding the smallest circuit shown NP-hard', st: 'open' },                  // F6.4
  { title: 'VP ≠ VNP confirmed, then carried to ordinary circuits', st: 'claimed' },    // F6.5, F0.10, F0.11
  { title: 'SAT faster still, or any NP-complete problem in polynomial time', st: 'open', side: 'eq' },  // F6.6
];
export const LIST = { x: 92, y: 262, step: 100, w: 560, size: 30 };
export const PANEL = { x: 840, y: 160, w: 1000, h: 700 };

// The list as it stands while item `cur` is named: rows before it shown, row `cur` arriving with progress `rp`,
// later rows not yet there. `legend` 0..1 adds the key at the bottom. `focus` 0..1 dims the other rows.
export function watchList(g, s, cur, { rp = 1, legend = 0, focus = 1, head = 1 } = {}) {
  const L = LIST;
  g.text('THE WATCH LIST', L.x, 182, { size: 48, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: head, spacing: 2 });
  g.line(L.x, 216, L.x + L.w + 80, 216, { color: C.rule, width: 2, glow: 0, alpha: head });
  ITEMS.forEach((it, i) => {
    if (i > cur) return;
    const a = i === cur ? easeOut(rp) : 1, y = L.y + i * L.step, dx = (1 - a) * -40;
    const dim = i === cur ? 1 : 1 - 0.5 * focus;
    g.text(String(i + 1), L.x + dx, y, { size: 30, font: 'mono', weight: 700, color: i === cur ? C.amber : C.muted, align: 'left', alpha: a * dim });
    lamp(g, L.x + 58 + dx, y, 17, it.st, { alpha: a * dim, T: s.T, color: it.side === 'eq' ? C.eq : null });
    const rows = wrap(g, it.title, L.w, L.size, 'sans', 700);
    const lh = L.size * 1.18, top = y - (rows.length - 1) * lh / 2;
    rows.forEach((r, k) => g.text(r, L.x + 96 + dx, top + k * lh, { size: L.size, font: 'sans', weight: 700, color: it.side === 'eq' ? C.eq : C.fg, align: 'left', alpha: a * dim }));
  });
  if (legend > 0) {
    const y = L.y + 6 * L.step - 14; let x = L.x;
    for (const [st, nm] of [['open', 'open'], ['claimed', 'claimed'], ['checked', 'checked: none yet']]) {
      lamp(g, x + 14, y, 14, st, { alpha: legend, T: s.T });
      x += 38 + g.text(nm, x + 38, y, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: legend }) + 34;
    }
  }
  // the divider between the list and the picture
  g.line(PANEL.x - 50, 160, PANEL.x - 50, 800, { color: C.rule, width: 2, glow: 0, alpha: head });
}

// Dates as the series shows them (series.js RECORD_DAY): Pacific time, e.g. "Dec 13".
export const pday = (iso, year = false) => new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', ...(year ? { year: 'numeric' } : {}) });
