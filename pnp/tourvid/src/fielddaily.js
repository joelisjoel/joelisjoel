// The daily videos from Dec 30 on, staged on the tug of war field (src/tugfield.js): the title card, the rope since Sunday, the closing shot
// and the end card, plus the helpers of the two-minute video. Every mark is data; the field is on screen in every shot.
import { W, H, C, D, N, V, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, box, pt } from './daily.js';
import * as F from './tugfield.js';
import { fieldEnd } from './fieldend.js';
export { W, H, C, D, N, V, F, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, box, pt };
export const BAND = 770, SUB = 846, CUT = 710, NOTRUTH = { truth: 0 };   // as in v9/scenes/lib.js: one line of words under the field, its small label, and where a zoomed field ends
export const head = (g, s, x, y, size, o = {}) => g.text(s, x, y, { size, font: 'title', weight: 700, color: C.fg, ...o });
export const say = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 32, font: 'sans', color: C.fg, ...o });
export const mono = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 28, font: 'mono', weight: 700, color: C.muted, ...o });
export const plate = (g, x, y, w, h, { a = 1, edge = null, fill = 'rgba(9,12,11,0.92)' } = {}) => { if (a > 0) g.with(c => { c.globalAlpha = a; c.fillStyle = fill; c.fillRect(x, y, w, h); if (edge) { c.fillStyle = edge; c.fillRect(x, y, 6, h); } }); };
export const floor = (g, a = 1) => plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a });   // under a zoomed field
export function sides(g, a = 1, y = 150) { head(g, 'P = NP', 480, y, 62, { color: C.eq, alpha: a }); head(g, 'P ≠ NP', 1440, y, 62, { color: C.neq, alpha: a }); }
export function ring(g, u, cam, { r = 26, a = 1, width = 5 } = {}) { const [x, y] = F.at(u, cam); if (a > 0) g.with(c => { c.globalAlpha = a; c.strokeStyle = C.amber; c.lineWidth = width; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }); return [x, y]; }

// The title card, finished on frame one: the whole field, the day's mark and its question.
export const title = (extra = () => {}) => ({ draw(g, s) {
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); sides(g); extra(g, s);
  const T = N.title.toUpperCase(), size = Math.min(140, 140 * 1660 / g.measure(T, { size: 140, font: 'title', weight: 700 }));
  head(g, T, 960, 806, size); mono(g, `P VS NP DAILY  ·  ${N.day.toUpperCase()}`, 960, 908, { size: 36, color: C.amber, spacing: 3 });
} });

// Settled since midnight, Dec 27 (Pacific): exact counts, and a rope whose knot sits at each side's share. The field stands behind.
export function rope(g, s, { days, last = null, at = 99 } = {}) {
  const R = D.rope, t = s.lt, p = easeInOut(seg(t, 0.2, 2.2)), share = R.ne / (R.eq + R.ne), y = 610, x0 = 260, x1 = 1660, kx = lerp(x0, x1, lerp(0.5, share, p)), q = fade(t, at);
  F.draw(g, { a: { ...NOTRUTH, links: 0.35, all: 0.3 }, boost: 1.35 }); sides(g);
  plate(g, 200, 236, 1520, 440, { a: 0.9 });
  head(g, 'SETTLED SINCE SUNDAY', 960, 296, 72);
  head(g, fmt(R.eq * p), 560, 440, 170, { color: C.eq }); head(g, fmt(R.ne * p), 1360, 440, 170, { color: C.neq });
  g.line(x0, y, x1, y, { color: C.amber, width: 6, glow: 0 }); g.line(960, y - 26, 960, y + 26, { color: C.muted, width: 3, glow: 0 }); g.dot(kx, y, 22, { color: C.amber, glow: 0 });
  say(g, `tasks settled, ${days}, Pacific`, 960, 540, { color: C.muted, size: 30 });
  if (last) head(g, last, 960, BAND, 92, { color: C.amber, alpha: q }); say(g, 'the knot sits at each side’s share of the count', 960, SUB, { color: C.muted, size: 30 });
}
// The closing shot: the whole field, where to find it, and tomorrow's question.
export const go = (tomorrow, when) => (g, s) => { const t = s.lt;
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  const q = fade(t, when, when + 0.4), a = fade(t, 0.2, 0.6) * (1 - fade(t, when - 0.4, when));
  head(g, 'EXPLORE EVERY CLAIM', 960, BAND - 4, 104, { alpha: a }); if (q > 0) { const T = `TOMORROW: ${tomorrow.toUpperCase()}`; head(g, T, 960, BAND - 4, Math.min(92, 92 * 1640 / g.measure(T, { size: 92, font: 'title', weight: 700 })), { alpha: q }); }
  mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 46, color: C.amber, alpha: fade(t, 1.4, 1.8) }); };
export const end = tomorrow => fieldEnd({ kicker: `P vs NP daily · ${N.day}`, title: N.title, next: `Tomorrow: ${tomorrow}`, record: pt(D.to - 1, { month: 'short', day: 'numeric', year: 'numeric' }) });
