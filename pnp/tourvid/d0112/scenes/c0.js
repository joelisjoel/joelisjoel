import { F, C, A, LIST, LIT, DIM, LINKS, title, mark, ring, glow, sides, callout, head, say, fade, fit, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const U = [mark(A[1]), mark(A[3])], at = F.at(U[1], F.HOME);
export const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, DIM, q), a: { ...NOTRUTH, links: lerp(1.6, LINKS, q) }, boost: 1.5 }); glow(g, LIST, F.HOME, { a: q }); sides(g); };
export const tag = (g, a) => { callout(g, at, 1160, 330, '7 IS ENOUGH, 6 NEVER IS', 'a finished question on this map', { a, r: 22, to: [1450, 330], size: 60, w: 580 }); if (a > 0) ring(g, U[1], F.HOME, { r: 22, a, width: 5 }); };
const cover = title(g => { F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); glow(g, LIST); sides(g); tag(g, 1); });
// a1 (voice: "still open" 0.8, "finished answer look like" 2.8, "a small one" 4.7, "our map" 5.5, "OpenGoat's AI agents" 6.3)
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = fade(t, 4.6, 5.4); lit(g, q); tag(g, Math.max(back, fade(t, 5.0, 5.4)));
  head(g, 'P VS NP: STILL OPEN', 960, BAND, 104, { alpha: fade(t, 0.5, 0.9) * (1 - fade(t, 1.8, 2.1)) }); const T = 'WHAT WOULD A FINISHED ANSWER LOOK LIKE?'; head(g, T, 960, BAND, fit(g, T, 104, 1640), { alpha: fade(t, 2.2, 2.6) * (1 - fade(t, 4.3, 4.6)) });
  const b = fade(t, 4.8, 5.2); head(g, `${LIST.length} CLAIMS ABOUT MULTIPLYING GRIDS`, 960, BAND, fit(g, `${LIST.length} CLAIMS ABOUT MULTIPLYING GRIDS`, 104, 1640), { alpha: b }); say(g, 'at least that many, filed by OpenGoat’s AI agents by December 12', 960, SUB, { color: C.muted, alpha: b * fade(t, 6.0, 6.4) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet] } };
