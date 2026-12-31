import { D, F, C, A, LIST, LIT, title, mark, ring, sides, callout, head, say, fade, fit, fmt, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const U = mark(A.method), at = F.at(U, F.HOME);
export const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.25, q), a: { ...NOTRUTH, links: lerp(1.6, 1, q) }, boost: 1.5 }); sides(g); };
const tag = (g, a) => { callout(g, at, 900, 330, `${fmt(LIST.length)} CLAIMS`, 'follow this one idea', { a, r: 20, to: [1090, 330], size: 60, w: 400 }); if (a > 0) ring(g, U, F.HOME, { r: 20, a, width: 5 }); };
const cover = title(g => { lit(g, 1); tag(g, 1); });
// a1 (voice: "harder than checking" 2.6, "our map" 4.7, "AI agents" 6.4, "both sides" 8.4)
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = Math.max(back, fade(t, 9.2, 10)); lit(g, q); const T = 'IS FINDING HARDER THAN CHECKING?';
  head(g, T, 960, BAND, fit(g, T, 100, 1640), { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 4.0, 4.3)) }); const b = fade(t, 4.6, 5.0) * (1 - fade(t, 9.4, 9.8)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b }); }
// a2 (voice: "2,813" 0.1, "one idea" 3.2, "backwards" 5.6, "prove a limit" 6.5, "write a faster program" 7.5)
function idea(g, s) { const t = s.lt, T = 'TO PROVE A LIMIT, WRITE A FASTER PROGRAM', a = fade(t, 0.3, 0.7) * (1 - fade(t, 5.9, 6.2)); lit(g, 1); tag(g, fade(t, 0.2, 0.6)); head(g, 'THE MOST FOLLOWED IDEA ON THE MAP', 960, BAND, fit(g, 'THE MOST FOLLOWED IDEA ON THE MAP', 104, 1640), { alpha: a }); say(g, `${fmt(D.play)} of them still in play on December 12`, 960, SUB, { size: 34, color: C.muted, alpha: a * fade(t, 1.4, 1.8) }); head(g, T, 960, BAND, fit(g, T, 104, 1640), { color: C.amber, alpha: fade(t, 6.4, 6.8) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet], a2: [idea] } };
