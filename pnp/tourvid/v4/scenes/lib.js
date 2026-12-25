// Shared drawing for video 4, "How the styles differ": the method (a machine of gates), the wall (bricks), the
// barrier (amber hatching), the staircase of circuit classes, marks and labels. Pure functions of their arguments.
import { W, H, C, FONT } from '../../src/tokens.js';
import { clamp, seg, easeOut, easeInOut, rng, lerp } from '../../src/ease.js';
import { TD } from '../../src/series.js';

export const fade = (lt, a, d = 0.4) => easeOut(seg(lt, a, a + d));
export const out = (lt, a, d = 0.3) => 1 - seg(lt, a, a + d);

// Mix two #rrggbb colours.
export function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), m = A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t)));
  return `rgb(${m[0]},${m[1]},${m[2]})`;
}

export function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function box(g, x, y, w, h, { stroke = C.fg, fill = null, width = 3, r = 14, alpha = 1, dash = null } = {}) {
  if (alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; rr(c, x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { if (dash) c.setLineDash(dash); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  });
}

export function arrow(g, x1, y1, x2, y2, { color = C.amber, width = 6, head = 24, p = 1, alpha = 1, dash = null } = {}) {
  if (p <= 0 || alpha <= 0) return;
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1);
  g.with(c => {
    c.globalAlpha *= alpha; c.strokeStyle = color; c.fillStyle = color; c.lineWidth = width; c.lineCap = 'round';
    if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x - Math.cos(a) * head * 0.6, y - Math.sin(a) * head * 0.6); c.stroke();
    c.setLineDash([]);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a - 0.45) * head, y - Math.sin(a - 0.45) * head);
    c.lineTo(x - Math.cos(a + 0.45) * head, y - Math.sin(a + 0.45) * head); c.closePath(); c.fill();
  });
}

export function check(g, x, y, s, { color = C.tru, width = 6, p = 1, alpha = 1 } = {}) {
  g.path([[x - s * 0.5, y], [x - s * 0.15, y + s * 0.36], [x + s * 0.5, y - s * 0.4]], { color, width, glow: 0, progress: p, alpha });
}
export function cross(g, x, y, s, { color = C.neq, width = 7, p = 1, alpha = 1 } = {}) {
  const h = s / 2;
  g.line(x - h, y - h, lerp(x - h, x + h, clamp(p * 2)), lerp(y - h, y + h, clamp(p * 2)), { color, width, glow: 0, alpha });
  if (p > 0.5) g.line(x + h, y - h, lerp(x + h, x - h, clamp(p * 2 - 1)), lerp(y - h, y + h, clamp(p * 2 - 1)), { color, width, glow: 0, alpha });
}

// A clock face whose hand turns with t (seconds): "too slow".
export function clock(g, x, y, r, { color = C.neq, t = 0, alpha = 1 } = {}) {
  g.circle(x, y, r, { color, width: 4, glow: 0, alpha });
  const a = -Math.PI / 2 + t * 5;
  g.line(x, y, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, { color, width: 4, glow: 0, alpha });
  g.line(x, y, x, y - r * 0.5, { color, width: 4, glow: 0, alpha });
}

// --- the method: a machine with three input wires, three logic gates and one output -------------------------------
function gateShape(c, kind, x, y, w, h) {   // x,y = left-middle of the gate
  c.beginPath();
  if (kind === 'and') { c.moveTo(x, y - h / 2); c.lineTo(x + w * 0.5, y - h / 2); c.arc(x + w * 0.5, y, h / 2, -Math.PI / 2, Math.PI / 2); c.lineTo(x, y + h / 2); c.closePath(); }
  else { c.moveTo(x, y - h / 2); c.quadraticCurveTo(x + w * 0.7, y - h / 2, x + w, y); c.quadraticCurveTo(x + w * 0.7, y + h / 2, x, y + h / 2); c.quadraticCurveTo(x + w * 0.25, y, x, y - h / 2); c.closePath(); }
}
export function machine(g, cx, cy, { w = 360, h = 240, p = 1, color = C.eq, fill = C.eqZone, alpha = 1, seed = 1, fail = 0, crack = 0, wires = true } = {}) {
  if (alpha <= 0 || p <= 0) return;
  const R = rng(seed * 977 + 13), kinds = [0, 1, 2].map(() => R() < 0.5 ? 'and' : 'or'), jit = [0, 1, 2].map(() => (R() - 0.5) * 0.12);
  const draw = (col) => {
    const x0 = cx - w / 2, y0 = cy - h / 2, gw = w * 0.2, gh = h * 0.24;
    const G = [[cx - w * 0.2, cy - h * (0.2 + jit[0])], [cx - w * 0.2, cy + h * (0.2 + jit[1])], [cx + w * 0.12, cy + h * jit[2]]];
    const ins = [cy - h * 0.3, cy, cy + h * 0.3];
    // the box
    const pf = seg(p, 0, 0.45);
    if (pf > 0) {
      g.with(c => { c.globalAlpha *= alpha * pf; c.fillStyle = fill; c.fillRect(x0, y0, w, h); });
      g.path([[x0 + 18, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h], [x0, y0], [x0 + 18, y0]], { color: col, width: 4, glow: 0, alpha, progress: pf });
    }
    // wires
    const pw = seg(p, 0.6, 1);
    if (wires && pw > 0) {
      const lw = Math.max(2.5, w / 120), wa = alpha * 0.9;
      const ws = [
        [[x0 - w * 0.12, ins[0]], [G[0][0] - w * 0.06, ins[0]], [G[0][0] - w * 0.06, G[0][1] - gh * 0.25], [G[0][0], G[0][1] - gh * 0.25]],
        [[x0 - w * 0.12, ins[1]], [G[0][0] - w * 0.1, ins[1]], [G[0][0] - w * 0.1, G[0][1] + gh * 0.25], [G[0][0], G[0][1] + gh * 0.25]],
        [[G[0][0] - w * 0.1, ins[1]], [G[0][0] - w * 0.1, G[1][1] - gh * 0.25], [G[1][0], G[1][1] - gh * 0.25]],
        [[x0 - w * 0.12, ins[2]], [G[1][0] - w * 0.06, ins[2]], [G[1][0] - w * 0.06, G[1][1] + gh * 0.25], [G[1][0], G[1][1] + gh * 0.25]],
        [[G[0][0] + gw, G[0][1]], [G[2][0] - w * 0.06, G[0][1]], [G[2][0] - w * 0.06, G[2][1] - gh * 0.25], [G[2][0], G[2][1] - gh * 0.25]],
        [[G[1][0] + gw, G[1][1]], [G[2][0] - w * 0.06, G[1][1]], [G[2][0] - w * 0.06, G[2][1] + gh * 0.25], [G[2][0], G[2][1] + gh * 0.25]],
        [[G[2][0] + gw, G[2][1]], [x0 + w + w * 0.12, G[2][1]]],
      ];
      ws.forEach(pts => g.path(pts, { color: col, width: lw, glow: 0, alpha: wa, progress: pw }));
    }
    // gates drop in
    G.forEach(([gx, gy], k) => {
      const pk = easeOut(seg(p, 0.3 + k * 0.1, 0.62 + k * 0.1));
      if (pk <= 0) return;
      g.with(c => { c.globalAlpha *= alpha * pk; gateShape(c, kinds[k], gx, gy - (1 - pk) * h * 0.3, gw, gh); c.fillStyle = fill; c.fill(); c.strokeStyle = col; c.lineWidth = Math.max(3, w / 90); c.stroke(); });
    });
    if (fail > 0) g.with(c => { c.globalAlpha *= alpha * fail; c.fillStyle = 'rgba(255,95,100,0.18)'; c.fillRect(x0, y0, w, h); c.strokeStyle = C.neq; c.lineWidth = 5; c.strokeRect(x0, y0, w, h); });
  };
  if (crack <= 0) return draw(color);
  // cracked: two halves drift apart along a jagged line, greyed
  const col = mix(color.startsWith('#') ? color : C.eq, '#5d6a63', crack), jag = [];
  for (let k = 0; k <= 8; k++) jag.push([cx + (k % 2 ? 14 : -14), cy - h / 2 - 30 + k * (h + 60) / 8]);
  for (const side of [-1, 1]) g.with(c => {
    c.beginPath(); c.moveTo(cx + side * w, cy - h); jag.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(cx + side * w, cy + h); c.closePath(); c.clip();
    c.translate(side * crack * 16, crack * 6); c.translate(cx, cy); c.rotate(side * crack * 0.03); c.translate(-cx, -cy);
    draw(col);
  });
  g.path(jag, { color: C.neq, width: 4, glow: 0, alpha: alpha * clamp(crack * 3) * (1 - crack * 0.5) });
}

// --- the wall: bricks laid row by row from the bottom --------------------------------------------------------------
export function wall(g, x, y, w, h, { p = 1, rows = 8, color = C.neq, fill = C.neqZone, alpha = 1, width = 2.5 } = {}) {
  if (p <= 0 || alpha <= 0) return;
  const bh = h / rows, bw = bh * 2.1, cols = Math.ceil(w / bw) + 1, N = rows * cols;
  g.with(c => {
    c.globalAlpha *= alpha; c.beginPath(); c.rect(x - 2, y - 80, w + 4, h + 82); c.clip();
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      const order = r * cols + i, pb = easeOut(seg(p, order / N * 0.8, order / N * 0.8 + 0.2));
      if (pb <= 0) continue;
      const bx = x + i * bw - (r % 2 ? bw / 2 : 0), by = y + h - (r + 1) * bh - (1 - pb) * 50;
      const L = Math.max(x, bx), R = Math.min(x + w, bx + bw); if (R - L < 4) continue;
      c.globalAlpha = alpha * pb; c.fillStyle = fill; c.fillRect(L + 2, by + 2, R - L - 4, bh - 4);
      c.strokeStyle = color; c.lineWidth = width; c.strokeRect(L + 2, by + 2, R - L - 4, bh - 4);
    }
  });
}

// --- a barrier: an amber hatched band (the tour's barrier mark) ----------------------------------------------------
export function hatch(g, x, y, w, h, { color = C.amber, alpha = 1, p = 1, step = 20, gap = null, tint = 'rgba(255,181,71,0.12)' } = {}) {
  if (p <= 0 || alpha <= 0) return;
  g.with(c => {
    c.globalAlpha *= alpha; c.beginPath(); c.rect(x, y, w * clamp(p), h);
    if (gap) { c.rect(gap[0] + gap[1], y, -gap[1], h); }   // a gap [x, width] (counter-clockwise rect cuts it out)
    c.clip('evenodd');
    c.fillStyle = tint; c.fillRect(x, y, w, h);
    c.strokeStyle = color; c.lineWidth = step * 0.42;
    c.beginPath(); for (let k = -h; k < w + h; k += step) { c.moveTo(x + k, y + h); c.lineTo(x + k + h, y); } c.stroke();
  });
}

// --- the staircase of circuit classes that Not equal has climbed (years: F2.21, F2.23, F2.24) -----------------------
export const STEPS = [
  { k: 'AC⁰', y: '1981–86' },    // F2.21: Furst–Saxe–Sipser 1981, Ajtai 1983, Håstad 1986
  { k: 'AC⁰[p]', y: '1987' },    // F2.23: Razborov, Smolensky 1987
  { k: 'ACC⁰', y: '2011' },      // F2.24: Williams 2011 (for NEXP)
];
// Draws the steps; p reveals them one by one. Returns the centre-top point of each step.
export function stairs(g, { x0 = 200, ground: gy = 780, sw = 250, dh = 120, p = 1, alpha = 1, hi = -1, hiA = 0, labels = 1 } = {}) {
  const tops = STEPS.map((_, i) => [x0 + i * sw + sw / 2, gy - (i + 1) * dh]);
  g.line(x0 - 140, gy, x0 + 3 * sw + 900, gy, { color: '#5d6a63', width: 3, glow: 0, alpha });
  STEPS.forEach((st, i) => {
    const a = easeOut(seg(p, i / 3, (i + 1) / 3)) * alpha; if (a <= 0) return;
    const x = x0 + i * sw, top = tops[i][1], lift = (1 - a) * 30, on = i === hi ? hiA : 0;
    g.with(c => { c.globalAlpha *= a; c.fillStyle = on ? `rgba(255,181,71,${0.16 + 0.2 * on})` : 'rgba(255,95,100,0.16)'; c.fillRect(x, top + lift, sw - 6, gy - top - lift); c.strokeStyle = on ? mix(C.neq, C.amber, on) : C.neq; c.lineWidth = 3; c.strokeRect(x, top + lift, sw - 6, gy - top - lift); });
    if (labels) {
      g.text(st.k, x + 18, top + 40 + lift, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: a * labels });
      g.text(st.y, x + 18, top + 84 + lift, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: a * labels });
    }
  });
  return tops;
}
export function climber(g, x, y, { r = 20, alpha = 1, color = C.neq } = {}) {
  g.with(c => { c.globalAlpha *= alpha; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = color; c.fill(); c.strokeStyle = C.bg; c.lineWidth = 4; c.stroke(); });
}

// --- OpenGoat's own news, as their report (TD.news.styles) ----------------------------------------------------------
export const NEWS = Object.fromEntries(((TD.news || {}).styles || []).map(n => [n.id, n]));
export const newsDay = id => NEWS[id] ? new Date(NEWS[id].published_at).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }) : '';
export function report(g, id, a, { y = 150 } = {}) {
  if (a <= 0) return;
  g.text(`OpenGoat · ${newsDay(id)}`, W / 2, y, { size: 72, font: 'title', weight: 700, color: C.fg, alpha: a });
  g.text('their report · not checked by us', W / 2, y + 62, { size: 30, font: 'mono', color: C.muted, alpha: a });
}

// Words for small numbers, to read "at most sixteen dots" out of the report's own title.
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export function numberIn(text, re) { const m = re.exec(text || ''); if (!m) return null; const n = NUMW.indexOf(m[1].toLowerCase()); return n >= 0 ? n : (isFinite(+m[1]) ? +m[1] : null); }

// The rate of steps shown false per side: refuted ÷ (proved + refuted), per 100 (C7).
const rateOf = c => (c.refuted || 0) / (((c.proved || 0) + (c.refuted || 0)) || 1) * 100;
export const RATE = { eq: rateOf(TD.sides.eq.counts), ne: rateOf(TD.sides.ne.counts) };

// Words revealed one at a time, each segment in its own colour. segs: [{ text, color, at, dur }] (seconds in lt).
export function rich(g, segs, x, y, maxW, lt, { size = 54, font = 'sans', weight = 700, lh = 1.3, align = 'left' } = {}) {
  const words = [];
  segs.forEach(s => { const ws = s.text.split(' ').filter(Boolean); ws.forEach((w, i) => words.push({ w, color: s.color || C.fg, at: s.at + (s.dur || 0) * i / Math.max(1, ws.length) })); });
  const sp = g.measure(' ', { size, font, weight }), rows = [[]]; let rw = 0;
  for (const wd of words) {
    wd.wid = g.measure(wd.w, { size, font, weight });
    if (rw && rw + sp + wd.wid > maxW) { rows.push([]); rw = 0; }
    rows.at(-1).push(wd); rw += (rw ? sp : 0) + wd.wid;
  }
  rows.forEach((row, k) => {
    const tot = row.reduce((a, w) => a + w.wid, 0) + sp * (row.length - 1);
    let cx = align === 'center' ? x + (maxW - tot) / 2 : x;
    for (const wd of row) { g.text(wd.w, cx, y + k * size * lh, { size, font, weight, color: wd.color, align: 'left', alpha: easeOut(seg(lt, wd.at, wd.at + 0.3)) }); cx += wd.wid + sp; }
  });
  return y + rows.length * size * lh;
}

// An input: a card with a short bit string. state: 'wait' (muted), 'ok' (pale), 'bad' (red).
export function card(g, x, y, bits, { s = 120, state = 'wait', alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const col = state === 'bad' ? C.neq : state === 'ok' ? C.tru : '#5d6a63';
  box(g, x - s / 2, y - s / 2, s, s, { stroke: col, fill: state === 'bad' ? 'rgba(255,95,100,0.16)' : C.bg, width: state === 'bad' ? 5 : 3, r: 12, alpha });
  g.text(bits, x, y + 2, { size: Math.round(s * 0.25), font: 'mono', weight: 700, color: state === 'wait' ? C.muted : col, alpha });
}
export function bitsOf(R, n = 5) { let b = ''; for (let i = 0; i < n; i++) b += R() < 0.5 ? '0' : '1'; return b; }
