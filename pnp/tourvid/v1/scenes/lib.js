// Drawing helpers for video 1 ("Two kinds of proof"): switches, keys, locks, walls, logic gates, braces, ticks.
// Everything draws flat (no shadowBlur) so a frame stays cheap. Shapes take their geometry in screen pixels.
import { W, H, C } from '../../src/tokens.js';
import { clamp, seg } from '../../src/ease.js';

// An offscreen canvas built once at module load (cached dot fields, lock fields: not frame state).
export function layer(draw, w = W, h = H) {
  const cv = new OffscreenCanvas(w, h), c = cv.getContext('2d');
  draw(c); return cv;
}

export function rrect(g, x, y, w, h, r, { fill = null, stroke = null, width = 2, alpha = 1, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha;
    c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); }
  });
}

// A straight line, optionally dashed, drawn up to progress p.
export function ln(g, x1, y1, x2, y2, { color = C.fg, width = 3, alpha = 1, dash = null, p = 1, cap = 'round' } = {}) {
  if (alpha <= 0 || p <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineCap = cap;
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + (x2 - x1) * clamp(p), y1 + (y2 - y1) * clamp(p)); c.stroke();
  });
}

// Arrow from (x1,y1) to (x2,y2), drawn up to progress p, head at the end.
export function arrow(g, x1, y1, x2, y2, { color = C.fg, width = 4, alpha = 1, head = 18, p = 1, dash = null } = {}) {
  if (alpha <= 0 || p <= 0) return;
  const ex = x1 + (x2 - x1) * clamp(p), ey = y1 + (y2 - y1) * clamp(p), a = Math.atan2(y2 - y1, x2 - x1);
  ln(g, x1, y1, ex - Math.cos(a) * head * 0.6, ey - Math.sin(a) * head * 0.6, { color, width, alpha, dash });
  g.with(c => {
    c.globalAlpha *= alpha; c.fillStyle = color; c.beginPath();
    c.moveTo(ex, ey);
    c.lineTo(ex - Math.cos(a - 0.45) * head, ey - Math.sin(a - 0.45) * head);
    c.lineTo(ex - Math.cos(a + 0.45) * head, ey - Math.sin(a + 0.45) * head);
    c.closePath(); c.fill();
  });
}

// A check mark centred at (x,y), size s, drawn up to p.
export function tick(g, x, y, s, { color = C.green, width = 6, alpha = 1, p = 1 } = {}) {
  if (alpha <= 0 || p <= 0) return;
  const pts = [[x - s * 0.45, y], [x - s * 0.12, y + s * 0.32], [x + s * 0.48, y - s * 0.36]];
  g.path(pts, { color, width, glow: 0, alpha, progress: p });
}
export function cross(g, x, y, s, { color = C.refuted, width = 6, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ln(g, x - s / 2, y - s / 2, x + s / 2, y + s / 2, { color, width, alpha });
  ln(g, x + s / 2, y - s / 2, x - s / 2, y + s / 2, { color, width, alpha });
}

// base^exp as text (the fonts lack most superscript letters). align: left | center | right. Returns width.
export function pow(g, base, exp, x, y, { size = 80, font = 'title', weight = 700, color = C.fg, expColor = null, alpha = 1, align = 'center' } = {}) {
  const es = size * 0.55;
  const bw = g.measure(base, { size, font, weight }), ew = g.measure(exp, { size: es, font, weight });
  const w = bw + ew + size * 0.04;
  const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  g.text(base, left, y, { size, font, weight, color, alpha, align: 'left' });
  g.text(exp, left + bw + size * 0.04, y - size * 0.36, { size: es, font, weight, color: expColor || color, alpha, align: 'left' });
  return w;
}

// Text pieces in a row, each { s, color, font, size, weight }, centred (or left) at x. Returns total width.
export function row(g, parts, x, y, { size = 48, font = 'sans', weight = 400, color = C.fg, alpha = 1, align = 'center', gap = 0 } = {}) {
  const ps = parts.map(p => typeof p === 'string' ? { s: p } : p);
  const ws = ps.map(p => g.measure(p.s, { size: p.size || size, font: p.font || font, weight: p.weight ?? weight }));
  const tot = ws.reduce((a, b) => a + b, 0) + gap * (ps.length - 1);
  let cx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  ps.forEach((p, i) => {
    g.text(p.s, cx, y + (p.dy || 0), { size: p.size || size, font: p.font || font, weight: p.weight ?? weight, color: p.color || color, alpha: alpha * (p.alpha ?? 1), align: 'left' });
    cx += ws[i] + gap;
  });
  return tot;
}

// "A ⊄ B": the not-subset sign drawn as a path (the series fonts do not carry it).
export function notSub(g, a, b, x, y, { size = 64, font = 'title', weight = 700, color = C.fg, opColor = null, alpha = 1, align = 'center' } = {}) {
  const sw = size * 0.62, gap = size * 0.22;
  const aw = g.measure(a, { size, font, weight }), bw = g.measure(b, { size, font, weight });
  const tot = aw + bw + sw + gap * 2;
  const left = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  g.text(a, left, y, { size, font, weight, color, alpha, align: 'left' });
  const ox = left + aw + gap, r = sw * 0.42, oc = opColor || color;
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = oc; c.lineWidth = Math.max(3, size * 0.07); c.lineCap = 'round';
    c.beginPath(); c.moveTo(ox + sw, y - r); c.lineTo(ox + r, y - r); c.arc(ox + r, y, r, -Math.PI / 2, Math.PI / 2, true); c.lineTo(ox + sw, y + r); c.stroke();
    c.beginPath(); c.moveTo(ox + sw * 0.78, y - r * 1.55); c.lineTo(ox + sw * 0.22, y + r * 1.55); c.stroke();
  });
  g.text(b, ox + sw + gap, y, { size, font, weight, color, alpha, align: 'left' });
  return tot;
}

// A toggle switch centred at (x,y): a track with the knob up (on) or down (off). k 0..1 animates between.
export function toggle(g, x, y, k, { w = 52, h = 96, alpha = 1, edge = C.muted, hot = null } = {}) {
  if (alpha <= 0) return;
  rrect(g, x - w / 2, y - h / 2, w, h, w / 2, { fill: C.field, stroke: hot || edge, width: hot ? 4 : 2, alpha });
  const r = w * 0.36, ky = y + (h / 2 - w / 2) * (1 - 2 * clamp(k));
  g.dot(x, ky, r, { color: k > 0.5 ? C.fg : C.muted, glow: 0, alpha: alpha * (0.55 + 0.45 * clamp(k)) });
}

// A key whose shaft tip is at (x,y), pointing along angle rot (0 = right). L: shaft length. build 0..1 draws it
// bow first, then shaft, then bits. bits: lengths (fractions of L) of the teeth hanging below the shaft.
export function key(g, x, y, L, { color = C.amber, alpha = 1, rot = 0, bits = [0.34, 0.22, 0.3], width = 6, dash = null, build = 1 } = {}) {
  if (alpha <= 0 || build <= 0) return;
  const R = L * 0.26;
  g.with(c => {
    c.translate(x, y); c.rotate(rot); c.globalAlpha *= alpha;
    c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
    if (dash) c.setLineDash(dash);
    const pb = seg(build, 0, 0.4), ps = seg(build, 0.4, 0.7), pt = seg(build, 0.7, 1);
    if (pb > 0) { c.beginPath(); c.arc(-L - R, 0, R, 0, Math.PI * 2 * pb); c.stroke(); }
    if (ps > 0) { c.beginPath(); c.moveTo(-L, 0); c.lineTo(-L + L * ps, 0); c.stroke(); }
    bits.forEach((b, i) => {
      const p = seg(pt, i / bits.length, (i + 1) / bits.length); if (p <= 0) return;
      const bx = -L * (0.1 + i * 0.17);
      c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx, b * L * p); c.stroke();
    });
  });
}

// A padlock: body centred at (x, y), width s. open 0..1 lifts the shackle. hole: draw a keyhole.
export function lock(g, x, y, s, { color = C.muted, fill = C.field, open = 0, alpha = 1, width = 3, hole = true, holeColor = null } = {}) {
  if (alpha <= 0) return;
  lockPath(g.ctx, x, y, s, { color, fill, open, alpha, width, hole, holeColor });
}
export function lockPath(c, x, y, s, { color = C.muted, fill = C.field, open = 0, alpha = 1, width = 3, hole = true, holeColor = null } = {}) {
  c.save(); c.globalAlpha *= alpha;
  const bh = s * 0.74, bt = y - bh / 2, r = s * 0.3, leg = s * 0.2, lift = s * 0.22 * clamp(open);
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - r, bt); c.lineTo(x - r, bt - leg - lift);
  c.arc(x, bt - leg - lift, r, Math.PI, 0);
  c.lineTo(x + r, open > 0.05 ? bt - lift * 0.9 : bt);
  c.stroke();
  c.beginPath(); c.roundRect(x - s / 2, bt, s, bh, s * 0.12);
  c.fillStyle = fill; c.fill(); c.stroke();
  if (hole) {
    c.fillStyle = holeColor || color;
    c.beginPath(); c.arc(x, bt + bh * 0.4, s * 0.075, 0, Math.PI * 2); c.fill();
    c.fillRect(x - s * 0.03, bt + bh * 0.4, s * 0.06, bh * 0.3);
  }
  c.restore();
}

// A brick wall filling (x, y, w, h), built bottom row first as p goes 0..1. dash: outline only (a wall not yet built).
export function wall(g, x, y, w, h, { rows = 10, p = 1, fill = C.neqZone, stroke = C.neq, alpha = 1, dash = null, width = 2 } = {}) {
  if (alpha <= 0 || p <= 0) return;
  const bh = h / rows, bw = bh * 2, cols = Math.ceil(w / bw) + 1, n = rows * cols;
  g.with(c => {
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.lineWidth = width; c.strokeStyle = stroke; if (dash) c.setLineDash(dash);
    let k = 0;
    for (let j = 0; j < rows; j++) {
      const yy = y + h - (j + 1) * bh, off = j % 2 ? -bw / 2 : 0;
      for (let i = 0; i < cols; i++, k++) {
        const a = clamp(p * n - k); if (a <= 0) continue;
        c.globalAlpha = alpha * a;
        const bx = x + off + i * bw;
        if (!dash) { c.fillStyle = fill; c.fillRect(bx + 2, yy + 2, bw - 4, bh - 4); }
        c.strokeRect(bx + 2, yy + 2, bw - 4, bh - 4);
      }
    }
  });
}

// Logic gates, centred at (x,y), height s. Returns the input and output ports.
export function gate(g, type, x, y, s, { color = C.fg, fill = C.field, alpha = 1, width = 4 } = {}) {
  const h = s / 2;
  const ports = type === 'NOT'
    ? { in: [[x - h, y]], out: [x + s * 0.3 + s * 0.16, y] }
    : type === 'OR'
      ? { in: [[x - h * 0.78, y - s / 4], [x - h * 0.78, y + s / 4]], out: [x + h + s * 0.12, y] }
      : { in: [[x - h, y - s / 4], [x - h, y + s / 4]], out: [x + h, y] };
  if (alpha <= 0) return ports;
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineJoin = 'round'; c.fillStyle = fill;
    c.beginPath();
    if (type === 'AND') {
      c.moveTo(x - h, y - h); c.lineTo(x, y - h); c.arc(x, y, h, -Math.PI / 2, Math.PI / 2); c.lineTo(x - h, y + h); c.closePath();
    } else if (type === 'OR') {
      c.moveTo(x - h, y - h);
      c.quadraticCurveTo(x + s * 0.15, y - h, x + h + s * 0.12, y);
      c.quadraticCurveTo(x + s * 0.15, y + h, x - h, y + h);
      c.quadraticCurveTo(x - h * 0.45, y, x - h, y - h);
    } else {
      c.moveTo(x - h, y - s * 0.4); c.lineTo(x + s * 0.3, y); c.lineTo(x - h, y + s * 0.4); c.closePath();
    }
    c.fill(); c.stroke();
    if (type === 'NOT') { c.beginPath(); c.arc(x + s * 0.3 + s * 0.08, y, s * 0.08, 0, Math.PI * 2); c.fill(); c.stroke(); }
  });
  return ports;
}

// A wire as a right-angled path from a to b (out horizontally, across at xm, in horizontally), drawn up to p.
export function wire(g, a, b, { xm = null, color = C.muted, width = 4, alpha = 1, p = 1 } = {}) {
  const m = xm ?? (a[0] + b[0]) / 2;
  g.path([a, [m, a[1]], [m, b[1]], b], { color, width, glow: 0, alpha, progress: p });
}

// Curly brace. Horizontal from x1 to x2 at y; dir 1 = tip points down, -1 = up. d: depth.
export function braceH(g, x1, x2, y, { dir = 1, d = 26, color = C.amber, width = 4, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const m = (x1 + x2) / 2, q = d / 2 * dir, e = Math.min(d, (x2 - x1) / 4);
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y);
    c.quadraticCurveTo(x1, y + q, x1 + e, y + q); c.lineTo(m - e, y + q); c.quadraticCurveTo(m, y + q, m, y + d * dir);
    c.quadraticCurveTo(m, y + q, m + e, y + q); c.lineTo(x2 - e, y + q); c.quadraticCurveTo(x2, y + q, x2, y);
    c.stroke();
  });
}
// Vertical brace from y1 to y2 at x; dir 1 = tip points right.
export function braceV(g, y1, y2, x, { dir = 1, d = 26, color = C.amber, width = 4, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const m = (y1 + y2) / 2, q = d / 2 * dir, e = Math.min(d, (y2 - y1) / 4);
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y1);
    c.quadraticCurveTo(x + q, y1, x + q, y1 + e); c.lineTo(x + q, m - e); c.quadraticCurveTo(x + q, m, x + d * dir, m);
    c.quadraticCurveTo(x + q, m, x + q, m + e); c.lineTo(x + q, y2 - e); c.quadraticCurveTo(x + q, y2, x, y2);
    c.stroke();
  });
}

// Fade helper: in over [a, a+d], out over [b-d2, b].
export const fade = (t, a, d = 0.4) => clamp((t - a) / d);
