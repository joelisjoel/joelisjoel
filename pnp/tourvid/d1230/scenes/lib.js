// Dec 30: one lemma from filed to proved. data/d1230.json (pipeline/daily_lemma.py) and data/trifree.json (_gen/trifree.py).
import { C } from './kit.js';
export * from './kit.js';
export const G = await (await fetch('../data/trifree.json', { cache: 'no-store' })).json();
export const HUE = ['#7fd6a0', '#b9a2ff', '#eef1ef', C.amber];   // the three colors, and the fourth; never the sides' blue and red
// One network inside a circle of radius R: its dots around the ring in the order with the fewest crossings, the first at the top.
export const place = (q, x, y, R) => { const n = q.n, at = []; q.o.forEach((v, i) => { const a = -Math.PI / 2 + i / n * 2 * Math.PI; at[v] = n === 1 ? [x, y] : [x + R * Math.cos(a), y + R * Math.sin(a)]; }); return at; };
export function net(g, q, x, y, R, { r = 5, w = 2, a = 1, links = 1, color = 1, line = '#7b8a84' } = {}) {   // links, color: how many are drawn, 0..1
  if (a <= 0) return; const at = place(q, x, y, R), m = links * q.e.length;
  g.with(c => { c.globalAlpha *= a; c.strokeStyle = line; c.lineWidth = w; c.lineCap = 'round'; c.beginPath();
    q.e.forEach(([i, j], k) => { const p = Math.min(1, Math.max(0, m - k)); if (p > 0) { c.moveTo(...at[i]); c.lineTo(at[i][0] + (at[j][0] - at[i][0]) * p, at[i][1] + (at[j][1] - at[i][1]) * p); } }); c.stroke();
    at.forEach(([px, py], v) => { c.beginPath(); c.arc(px, py, r, 0, 7); c.fillStyle = v < color * q.n ? HUE[q.c[v]] : '#5d6a65'; c.fill(); }); });
}
// The wall: all 172, one small drawing each, in rows of 22, from one dot to seven, fewest links first.
export const WALL = { cols: 22, P: 78 };
export function wall(g, { P = WALL.P, x = 960 - WALL.cols * P / 2, y = 110, upto = 1, hi = 0, a = 1 } = {}) {   // hi 0..1: those that don't need three colors fade
  G.graphs.forEach((q, i) => { const on = Math.min(1, Math.max(0, upto * (G.graphs.length + 12) - i) / 12); if (on > 0) net(g, q, x + (i % WALL.cols + 0.5) * P, y + (Math.floor(i / WALL.cols) + 0.5) * P, P * 0.36, { r: P * 0.075, w: P * 0.026, a: a * on * (q.k === 3 ? 1 : 1 - 0.8 * hi) }); });
}
