// Dec 29: every task added since OpenGoat's own map stopped, by side (data/d1229.json, from pipeline/daily_map.py).
import { D, C, clamp } from './kit.js';
export * from './kit.js';
export const COLS = D.cols, NC = COLS.length;
const nice = [1, 2, 5, 10, 20, 25, 50, 100];
// The picture: time left to right, one column = two hours; Equal up, Not equal down, Truth in its own row beneath.
export function pile(g, { x = 96, w = 1728, mid = 420, half = 270, gap = 26, truth = null, upto = NC, a = 1, labels = true, dim = 0 } = {}) {   // dim 0..1: tasks that share their description fade, and the one-of-a-kind ones stay bright, nearest the middle
  const P = w / NC, rows = Math.floor(half / P), top = Math.max(...COLS.map(c => Math.max(c[0], c[1]))), per = nice.find(u => top / u <= rows), r = P * 0.4;
  g.with(c => { c.globalAlpha *= a; for (const [k, col] of [[0, C.eq], [1, C.neq], [2, C.tru]]) {
    if (k === 2 && truth === null) continue;
    for (const part of dim > 0 ? [0, 1] : [2]) { c.save(); c.globalAlpha *= part === 1 ? 1 - 0.78 * dim : 1; c.fillStyle = col; c.beginPath();
    COLS.forEach((v, i) => { const q = clamp(upto - i); if (q <= 0) return; const all = Math.round(v[k] / per) * q, solo = Math.min(all, Math.round((v[k] - D.again[i][k]) / per)), n = part === 0 ? solo : all, from = part === 1 ? solo : 0, cx = x + (i + 0.5) * P; for (let j = from; j < n; j++) { const cy = k === 0 ? mid - gap - (j + 0.5) * P : k === 1 ? mid + gap + (j + 0.5) * P : truth - (j + 0.5) * P; c.moveTo(cx + r, cy); c.arc(cx, cy, r, 0, 7); } });
    c.fill(); c.restore(); } } });
  if (labels) for (let d = 13; d <= 28; d += 3) { const at = Date.UTC(2026, 11, d, 8) / 1000, i = Math.max(0, (at - D.from) / D.step); g.text(`Dec ${d}`, x + i * P + (d === 13 ? 0 : 0), mid + 2, { size: 28, font: 'mono', color: C.muted, align: d === 13 ? 'left' : 'center', alpha: a }); }
  return per;
}
