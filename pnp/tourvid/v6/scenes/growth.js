// Gates against inputs, both on doubling scales, so every power of n is a straight line. All curves are computed.
//   fan(k)  0..1: the line for n^k is drawn · curve 0..1: n^(log n), one curve that passes every power · proved 0..1: 3.1 gates per input
import { C } from '../../src/tokens.js';
import { clamp, easeOut } from '../../src/ease.js';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function growth(g, b, { a = 1, fan = () => 1, curve = 0, proved = 0, hi = 40, xs = 7, powers = [1, 2, 3, 4, 5], labels = 30 } = {}) {
  const X = u => b.x + b.w * u / xs, Y = v => b.y + b.h * (1 - v / hi);   // u = log2(inputs), v = log2(gates)
  g.line(b.x, b.y, b.x, b.y + b.h, { color: C.muted, width: 3, glow: 0, alpha: a }); g.line(b.x, b.y + b.h, b.x + b.w, b.y + b.h, { color: C.muted, width: 3, glow: 0, alpha: a });
  for (const k of powers) { const p = clamp(fan(k)); if (p <= 0) continue; const ue = Math.min(xs, hi / k) * easeOut(p);
    g.line(X(0), Y(0), X(ue), Y(k * ue), { color: C.tru, width: 3.5, glow: 0, alpha: a * 0.75 });
    if (p > 0.8) g.text(k === 1 ? 'n' : 'n' + [...String(k)].map(d => SUP[d]).join(''), X(Math.min(xs, hi / k)) + 14, Y(k * Math.min(xs, hi / k)), { size: labels, font: 'mono', weight: 700, color: C.tru, align: 'left', alpha: a * clamp((p - 0.8) * 5) }); }
  if (proved > 0) { const ue = xs * easeOut(proved), l = Math.log2(3.1); g.line(X(0), Y(l), X(ue), Y(l + ue), { color: C.neq, width: 9, glow: 0, alpha: a }); }
  if (curve > 0) { const ue = Math.min(xs, Math.sqrt(hi)) * easeOut(curve), pts = []; for (let i = 0; i <= 60; i++) { const u = ue * i / 60; pts.push([X(u), Y(u * u)]); } g.path(pts, { color: C.neq, width: 8, glow: 0, alpha: a });
    g.text('needed', X(ue) - 16, Y(ue * ue) + 6, { size: labels, font: 'sans', weight: 700, color: C.neq, align: 'right', alpha: a * clamp((curve - 0.7) * 4) }); }
  return { X, Y };
}
