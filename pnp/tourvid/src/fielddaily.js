// The daily videos from Dec 30 on, staged on the tug of war field (src/tugfield.js): the title card, the rope since Sunday, the closing shot
// and the end card, plus the helpers of the two-minute video. Every mark is data; the field is on screen in every shot.
import { D, N, V, box, pt } from './daily.js';
import { W, H, C, LOOK, F, balance, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, BAND, SUB, NOTRUTH, head, say, mono, fit, plate, sides } from './fieldkit.js';
import { fieldEnd } from './fieldend.js';
export * from './fieldkit.js';
export { D, N, V, box, pt };

// The title card, finished on frame one: the whole field, the day's mark and its question.
export const title = (extra = () => {}) => ({ draw(g, s) {
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); sides(g); extra(g, s);
  if (LOOK.on) { const { size, rows } = balance(g, N.title, 112, 1560); rows.forEach((r, i) => head(g, r, 960, rows.length > 1 ? 780 + i * size : 826, size)); mono(g, `P vs NP daily  ·  ${N.day}`, 960, 984, { size: 32, color: C.accent }); return; }
  const T = N.title.toUpperCase();
  head(g, T, 960, 806, fit(g, T, 140, 1660)); mono(g, `P VS NP DAILY  ·  ${N.day.toUpperCase()}`, 960, 908, { size: 36, color: C.amber, spacing: 3 });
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
export const go = (tomorrow, when, word = 'TOMORROW') => (g, s) => { const t = s.lt;
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  const q = fade(t, when, when + 0.4), a = fade(t, 0.2, 0.6) * (1 - fade(t, when - 0.4, when));
  head(g, 'EXPLORE EVERY CLAIM', 960, BAND - 4, 104, { alpha: a }); if (q > 0) { const T = `${word}: ${tomorrow.toUpperCase()}`; head(g, T, 960, BAND - 4, fit(g, T, 92, 1640), { alpha: q }); }
  mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 46, color: C.amber, alpha: fade(t, 1.4, 1.8) }); };
export const end = (tomorrow, word = 'Tomorrow') => fieldEnd({ kicker: `P vs NP daily · ${N.day}`, title: N.title, next: tomorrow && `${word}: ${tomorrow}`, record: pt(D.to ? D.to - 1 : Date.parse(D.record) / 1000, { month: 'short', day: 'numeric', year: 'numeric' }) });
// The field from further back, whole, with its side names above it, so a card or a log can sit under it; p = 0 is the home view
export const SMALL = { x: 960, y: 754, z: 0.64 };
export const small = (g, p = 1) => { const y = lerp(150, 122, p), dx = 480 * lerp(1, SMALL.z, p); head(g, 'P = NP', 960 - dx, y, lerp(62, 54, p), { color: C.eq }); head(g, 'P ≠ NP', 960 + dx, y, lerp(62, 54, p), { color: C.neq }); };
