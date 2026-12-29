// Our own map: OpenGoat's stopped, so follow one real lemma up to its side.
import { D, C, W, seg, easeOut, easeInOut, clamp, lerp, fade, ground, head, say, box, pt, fmt } from './lib.js';
const X = D.example.lemmas[0], NX = 4;
// b1: a line of days; OpenGoat's map covers the first part of it
function stopped(g, s) {
  const t = s.lt, x0 = 160, x1 = 1760, d0 = 7, d1 = 29, at = d => lerp(x0, x1, (d - d0) / (d1 - d0)), stop = 13 + 7.27 / 24, y = 480, p = easeInOut(seg(t, 0, 1.6));
  ground(g, { grid: 0.25 });
  head(g, 'WHICH SIDE IS EACH TASK ON?', 160, 230, 110);
  g.line(at(d0), y, lerp(at(d0), at(stop), clamp(p * 1.05)), y, { color: C.tru, width: 16, glow: 0 });
  g.with(c => { c.globalAlpha = fade(t, 2.2, 2.7); c.strokeStyle = C.muted; c.lineWidth = 6; c.setLineDash([18, 16]); c.beginPath(); c.moveTo(at(stop) + 20, y); c.lineTo(at(d1), y); c.stroke(); });
  g.line(at(stop), y - 44, at(stop), y + 44, { color: C.amber, width: 8, glow: 0, alpha: fade(t, 2.0, 2.4) });
  for (const d of [7, 13, 17, 21, 25, 28]) g.text(`Dec ${d}`, at(d), y + 84, { size: 32, font: 'mono', color: C.muted, align: d === 7 ? 'left' : 'center' });
  say(g, 'OpenGoat\'s map', at(d0), y - 62, { size: 44, color: C.fg, weight: 700 });
  say(g, 'no change since', at(stop) + 30, y - 62, { size: 44, color: C.amber, weight: 700, alpha: fade(t, 2.3, 2.7) });
  const a = fade(t, s.dur - 2.1, s.dur - 1.6), q = easeInOut(seg(t, s.dur - 2.1, s.dur - 0.5));
  if (a > 0) { say(g, 'Our map, from OpenGoat\'s public log', at(stop), 706, { size: 44, color: C.fg, weight: 700, alpha: a }); g.line(at(stop), 772, lerp(at(stop), at(d1), q), 772, { color: C.amber, width: 16, glow: 0, alpha: a }); }
}
// the sum as a rectangle: step k adds a row and a column, 2k dots, so n steps fill n by n + 1
export function rect(g, x, y, P, r, n, { a = 1 } = {}) {
  for (let k = 1; k <= Math.ceil(n); k++) { const q = clamp(n - k + 1), col = k % 2 ? C.eq : '#a9d3ff'; for (let i = 0; i < k; i++) { g.dot(x + k * P, y + i * P, r, { color: col, glow: 0, alpha: a * q }); g.dot(x + i * P, y + (k - 1) * P, r, { color: col, glow: 0, alpha: a * q }); } }
}
function sum(g, s) {
  const t = s.lt, terms = [2, 4, 6, 8], on = [2.6, 3.15, 3.6, 4.05], n = on.reduce((m, o) => m + easeOut(seg(t, o, o + 0.3)), 0);
  ground(g, { grid: 0.25 });
  head(g, 'ONE LEMMA FROM YESTERDAY', 160, 200, 96);
  rect(g, 250, 372, 112, 42, n);
  let x = 960; terms.forEach((v, i) => { const a = fade(t, on[i], on[i] + 0.25); if (i) x += g.text('+', x, 400, { size: 96, font: 'title', weight: 700, color: C.muted, align: 'left', alpha: a }) + 26; x += g.text(String(v), x, 400, { size: 130, font: 'title', weight: 700, color: i % 2 ? '#a9d3ff' : C.eq, align: 'left', alpha: a }) + 26; });
  head(g, '= 20', 960, 540, 130, { alpha: fade(t, 4.9, 5.2) }); head(g, '= 4 × 5', 1240, 540, 130, { alpha: fade(t, 6.0, 6.3) });
  const b = fade(t, s.dur - 3.6, s.dur - 3.1); say(g, 'n even numbers always add up to n × (n + 1)', 960, 668, { size: 38, color: C.fg, weight: 700, alpha: b });
  say(g, `Marked proved ${pt(X.at, { month: 'short', day: 'numeric' })}, ${pt(X.at, { hour: 'numeric', minute: '2-digit' })} PT`, 960, 728, { size: 34, alpha: b });
}
// b3: what it is for, and what that is for, up to a side. Four real tasks, each naming the next
const STEPS = [['One lemma', 'Even numbers add up to n × (n + 1)'], ['is for a question', 'How tangled can some graphs get?'], ['which is for a question', 'Can they be colored fast with three colors?'], ['which is for', 'EQUAL: P = NP']];
function climb(g, s) {
  const t = s.lt, on = [0, 1.7, 5.2, s.dur - 2.0], h = 132, gapY = 54, y0 = 756;
  ground(g, { grid: 0.25 });
  STEPS.forEach(([k, str], i) => {
    const a = i ? fade(t, on[i], on[i] + 0.35) : 1, y = y0 - i * (h + gapY), last = i === 3, x = 330, w = 1260;
    if (a < 1) box(g, x, y, w, h, 18, { stroke: '#33413a', width: 3, dash: [16, 14], a: 1 - a }); if (a <= 0) return;
    if (i) { const p = easeOut(seg(t, on[i] - 0.25, on[i] + 0.15)); g.line(960, y0 - (i - 1) * (h + gapY), 960, lerp(y0 - (i - 1) * (h + gapY), y + h + 4, p), { color: C.amber, width: 7, glow: 0 }); }
    box(g, x, y, w, h, 18, { fill: last ? C.eq : '#13202e', stroke: last ? null : C.eq, width: 4, a });
    g.text(k, x + 34, y + (last ? 26 : 36), { size: 28, font: 'mono', color: last ? '#04101d' : C.muted, align: 'left', alpha: a });
    g.text(str, x + 34, y + (last ? 90 : 89), { size: last ? 66 : 48, font: last ? 'title' : 'sans', weight: 700, color: last ? '#04101d' : C.fg, align: 'left', alpha: a });
  });
}
export default { id: 'c1', shots: { b1: [stopped], b2: [sum], b3: [climb] } };
