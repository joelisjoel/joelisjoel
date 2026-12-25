// Helpers for video 3 ("The case for equal"): small drawing pieces the four chapters share.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, clamp } from '../../src/ease.js';

// Absolute start (seconds) of a line in the shot's chapter, so a picture that spans several lines stays one function
// of time: an event at `at(s, 'b2') + 3.9` happens 3.9 s into line b2.
export const at = (s, id) => s.chapter.lines.find(l => l.id === id).start;
// Fade in over d seconds from a.
export const fin = (t, a, d = 0.45) => easeOut(seg(t, a, a + d));

// A rounded box: fill and/or stroke, optional dash.
export function box(g, x, y, w, h, { fill = null, stroke = null, width = 2, r = 10, alpha = 1, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); }
  });
}

// A problem token: a labelled pill. Returns its width. x is the left edge, y the centre.
export function token(g, label, x, y, { color = C.fg, fill = C.bg, stroke = C.rule, size = 30, alpha = 1, dash = null, h = 60, width = 2 } = {}) {
  const w = g.measure(label, { size, font: 'mono', weight: 700 }) + 44;
  if (alpha <= 0) return w;
  box(g, x, y - h / 2, w, h, { fill, stroke, alpha, dash, r: h / 2, width });
  g.text(label, x + w / 2, y + 2, { size, font: 'mono', weight: 700, color, alpha });
  return w;
}
export const tokenW = (g, label, size = 30) => g.measure(label, { size, font: 'mono', weight: 700 }) + 44;

// n with a raised exponent (both at least 28 px). Left-aligned at x. Returns the width.
export function power(g, base, exp, x, y, { size = 34, color = C.fg, alpha = 1, font = 'mono', weight = 700 } = {}) {
  const es = Math.max(28, Math.round(size * 0.62));
  const bw = g.text(base, x, y, { size, font, weight, color, alpha, align: 'left' });
  const ew = g.text(exp, x + bw + 2, y - size * 0.42, { size: es, font, weight, color, alpha, align: 'left' });
  return bw + 2 + ew;
}

// An x mark and a tick.
export function cross(g, x, y, r, { color = C.refuted, width = 4, alpha = 1 } = {}) {
  g.line(x - r, y - r, x + r, y + r, { color, width, glow: 0, alpha });
  g.line(x - r, y + r, x + r, y - r, { color, width, glow: 0, alpha });
}
export function tick(g, x, y, r, { color = C.eq, width = 5, alpha = 1, progress = 1 } = {}) {
  g.path([[x - r, y], [x - r * 0.3, y + r * 0.7], [x + r, y - r * 0.8]], { color, width, glow: 0, alpha, progress });
}

// A tombstone standing on y (its base), w wide, h tall.
export function tomb(g, x, y, w, h, { fill = '#121815', stroke = C.muted, width = 2, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const r = w / 2;
  g.with(c => {
    c.globalAlpha *= alpha;
    c.beginPath(); c.moveTo(x - r, y); c.lineTo(x - r, y - h + r); c.arc(x, y - h + r, r, Math.PI, 0); c.lineTo(x + r, y); c.closePath();
    c.fillStyle = fill; c.fill(); c.strokeStyle = stroke; c.lineWidth = width; c.stroke();
  });
}

// A network: nodes [[x,y],...], edges [[i,j],...]; progress draws the edges in order.
export function net(g, nodes, edges, { color = C.eq, edge = C.muted, r = 12, width = 3, alpha = 1, progress = 1, nodeAlpha = 1 } = {}) {
  const k = edges.length * clamp(progress);
  edges.forEach(([i, j], n) => {
    const f = clamp(k - n); if (f <= 0) return;
    const [x1, y1] = nodes[i], [x2, y2] = nodes[j];
    g.line(x1, y1, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, { color: edge, width, glow: 0, alpha });
  });
  nodes.forEach(([x, y]) => g.dot(x, y, r, { color, glow: 0, alpha: alpha * nodeAlpha }));
}

// A strike-through line across a text of width w centred at x.
export function strike(g, x, y, w, p, { color = C.neq, width = 4, alpha = 1 } = {}) {
  if (p <= 0) return;
  g.line(x - w / 2 - 8, y, x - w / 2 - 8 + (w + 16) * easeOut(p), y, { color, width, glow: 0, alpha });
}

export { W, H, C };
