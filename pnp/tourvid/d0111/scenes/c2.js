import { D, F, C, A, LIT, SMALL, mark, ring, sides, small, callout, head, say, fade, fit, seg, easeInOut, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const pick = u => F.at(u, F.HOME), M = mark(A.method), N = mark(A.next);
const wide = (g, z) => { F.draw(g, { cam: F.camMix(SMALL, F.HOME, z), lit: new Set([...LIT, N]), dim: lerp(0.35, 0.25, z), a: { ...NOTRUTH, links: lerp(1.2, 1, z) }, boost: 1.5 }); if (z < 1) small(g, 1 - z); else sides(g); };
const big = (g, T, a, c = C.fg) => { if (a > 0) head(g, T, 960, BAND, fit(g, T, 104, 1640), { alpha: a, color: c }); }, sub = (g, T, a) => say(g, T, 960, SUB, { size: 34, color: C.muted, alpha: a });
const call = (g, u, x, y, T, S, a, w) => { const p = pick(u); callout(g, p, x, y, T, S, { a, r: 20, to: [x + (p[0] > x ? w / 2 : -w / 2), y], size: 54, w }); if (a > 0) ring(g, u, F.HOME, { r: 20, a, width: 5 }); };
// c1 (voice: "2011" 0.2, "slightly faster search" 3.0, "one kind of circuit" 4.5, "a real proof" 5.8)
function did(g, s) { const t = s.lt; wide(g, easeInOut(seg(t, 0, 1.1))); call(g, M, 860, 330, 'THE METHOD', 'on OpenGoat’s record', fade(t, 1.2, 1.6), 400); big(g, 'RYAN WILLIAMS, 2011', fade(t, 0.3, 0.7) * (1 - fade(t, 2.5, 2.8))); big(g, 'A FASTER SEARCH, A PROVED LIMIT', fade(t, 2.9, 3.3), C.amber); sub(g, 'small circuits of one kind, ACC⁰, can’t solve every problem in NEXP', fade(t, 4.4, 4.8)); }
// c2 (voice: "late in December" 0.1, "two papers claimed" 1.2, "majority votes" 4.1, "no word" 5.3)
function late(g, s) { const t = s.lt; wide(g, 1); call(g, N, 740, 270, 'CAN SUCH CIRCUITS SOLVE NP?', 'an open question on the map', fade(t, 3.4, 3.8), 640); big(g, 'CLAIMED: A LIMIT FOR THE NEXT KIND', fade(t, 0.3, 0.7), C.fg); sub(g, 'two papers made with AI, December 25 and 26. No word yet of a check by experts', fade(t, 1.2, 1.6)); }
// c3 (voice: "the catch" 0.1, "far beyond NP" 2.6, "bringing one down" 3.9, "open" 5.7)
function far(g, s) { const t = s.lt; wide(g, 1); call(g, N, 740, 270, 'CAN SUCH CIRCUITS SOLVE NP?', 'an open question on the map', 1, 640); big(g, 'BOTH LIMITS: FAR BEYOND NP', fade(t, 0.3, 0.7) * (1 - fade(t, 3.5, 3.8))); big(g, 'BRINGING ONE DOWN TO NP: STILL OPEN', fade(t, 3.9, 4.3), C.amber); }
export default { id: 'c2', shots: { c1: [did], c2: [late], c3: [far] } };
