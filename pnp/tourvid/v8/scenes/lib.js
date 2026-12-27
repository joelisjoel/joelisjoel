// Shared pieces for the review video (v8), "Is OpenGoat getting closer?": the heap of lemmas and the gap beside it, the
// eight lines' table, the test header and the quotation. Numbers come from tour.json (TD) and data/review.json (RD).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp, rng } from '../../src/ease.js';
import { TD, fmt, ground, para, wrap } from '../../src/series.js';
import { LINES, LINE, colOf, sideOf, roundRect, dashed, fillRect, fitText } from '../../v5/scenes/lib.js';
export { W, H, C, seg, easeOut, easeInOut, clamp, lerp, rng, TD, fmt, ground, para, wrap, LINES, LINE, colOf, sideOf, roundRect, dashed, fillRect, fitText };

export const RD = await (await fetch('../data/review.json', { cache: 'no-store' })).json();
export const fade = (t, a, b) => easeOut(seg(t, a, b));
export const CH = TD.champions;
export const proved = k => (CH[k].counts && CH[k].counts.proved) || 0;
const day = d => new Date(d.length < 17 ? d + 'Z' : d).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });
export const NOW = day(RD.now.at.replace(/(T\d\d)(\d\d)$/, '$1:$2')), THEN = day(RD.then.moved);   // Pacific days, as on the site
export const MAP = new Date(TD.map.changed_at).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });

// ---- the heap: one dot is PER lemmas, bright = checked, pink = shown false, grey = the rest, in the record's own shares.
// Dots are in the order the heap grows (each layer over the last), so heap(n) is a smaller heap of the same shape.
export const PER = 100, FULL = Math.round(RD.now.lemmas / PER);
// the scale at which a heap of this shape first covers a dot (dx columns out, h of the peak's height up)
const size = (dx, h) => { let lo = 0, hi = 3; for (let q = 0; q < 24; q++) { const m = (lo + hi) / 2; if (m * Math.exp(-Math.pow(dx / (33 * m), 2)) < h) lo = m; else hi = m; } return hi; };
const PITCH = 8.6, HEAP = (() => {
  const r = rng(27), cols = 121, prof = i => Math.exp(-Math.pow((i - 60) / 33, 2)) * (0.93 + 0.14 * r()), hs = Array.from({ length: cols }, (_, i) => prof(i)), sum = hs.reduce((a, b) => a + b, 0), k = FULL * 1.02 / sum, out = [];
  hs.forEach((h, i) => { const n = Math.round(h * k); for (let j = 0; j < n; j++) out.push({ x: (i - 60) * PITCH + (r() - 0.5) * 3, y: -(j + 0.5) * PITCH + (r() - 0.5) * 3, o: size(i - 60, (j + 0.5) / k), r: r() }); });
  out.sort((a, b) => a.o - b.o); return out.slice(0, FULL);
})();
const kind = (d, rec) => d.r < rec.refuted / rec.lemmas ? 2 : d.r < (rec.refuted + rec.checked) / rec.lemmas ? 1 : 0;
export function heap(g, n, x, y, { a = 1, z = 1, rec = RD.now } = {}) {
  if (a <= 0) return;
  const m = Math.min(HEAP.length, Math.round(n));
  g.with(c => {
    for (const [k, col, al] of [[0, C.muted, 0.45], [1, C.tru, 0.95], [2, C.refuted, 0.95]]) {
      c.globalAlpha = a * al; c.fillStyle = col; c.beginPath();
      for (let i = 0; i < m; i++) { const d = HEAP[i]; if (kind(d, rec) !== k) continue; const px = x + d.x * z, py = y + d.y * z; c.moveTo(px + 3.1 * z, py); c.arc(px, py, 3.1 * z, 0, 7); }
      c.fill();
    }
  });
  g.line(x - 560 * z, y + 4, x + 560 * z, y + 4, { color: C.rule, width: 3, glow: 0, alpha: a });
}
export function heapKey(g, x, y, a = 1) {
  let px = x;
  for (const [t, col] of [['checked', C.tru], ['shown false', C.refuted], ['not settled', C.muted]]) { g.dot(px, y, 8, { color: col, alpha: a }); px += 20 + g.text(t, px + 20, y + 1, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: a }) + 34; }
}
// the question, as the knot on the rope
export function knot(g, x, y, z = 1, { a = 1, text = 'P=NP?', sub = '' } = {}) {
  roundRect(g, x - 230 * z, y - 84 * z, 460 * z, 168 * z, 84 * z, { fill: 'rgba(9,12,11,0.96)', stroke: C.amber, width: 6 * Math.max(0.6, z), a });
  g.text(text, x, y + 9 * z, { size: 142 * z, font: 'title', weight: 700, color: C.fg, spacing: 3, alpha: a });
}
// the gap nobody can measure: a dashed amber line with a question mark on it
export function gap(g, x1, y1, x2, y2, { a = 1, p = 1, label = 'HOW FAR? NOBODY KNOWS' } = {}) {
  const x = lerp(x1, x2, p), y = lerp(y1, y2, p), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  dashed(g, x1, y1, x, y, { color: C.amber, width: 5, a, dash: [4, 18] });
  if (label && p > 0.6) g.text(label, mx, my - 40, { size: 34, font: 'title', weight: 700, color: C.amber, alpha: a * seg(p, 0.6, 1), spacing: 2 });
}

// ---- a test's header: its number, its question, and its result when it's in
export function test(g, n, q, { a = 1, res = '', ra = 0, col = C.amber } = {}) {
  g.circle(136, 186, 40, { color: C.amber, width: 4, glow: 0, alpha: a, fill: C.bg });
  g.text(String(n), 136, 190, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: a });
  g.text(q, 200, 191, { size: 74, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 1 });
  if (res && ra > 0) { const w = g.measure(res, { size: 44, font: 'title', weight: 700, spacing: 2 }) + 56; roundRect(g, 1824 - w, 152, w, 70, 10, { fill: 'rgba(255,181,71,0.12)', stroke: col, width: 3, a: ra }); g.text(res, 1824 - w / 2 + 1, 191, { size: 44, font: 'title', weight: 700, color: col, alpha: ra, spacing: 2 }); }
}
// a quotation, word for word, with who said it and when
export function said(g, text, who, x, y, w, { size = 54, r = 1, wa = 1, a = 1 } = {}) {
  const rows = wrap(g, `“${text}”`, w, size, 'sans', 700), lh = size * 1.24;
  rows.forEach((t, i) => g.text(t, x, y + i * lh + size / 2, { size, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a * easeOut(clamp(r * rows.length - i)) }));
  const b = y + rows.length * lh;
  g.with(c => { c.globalAlpha = a * easeOut(clamp(r * 3)); c.fillStyle = C.amber; c.fillRect(x - 34, y - 2, 6, b - y + 4); });
  g.text(who, x, b + 36, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a * wa });
  return b + 60;
}
