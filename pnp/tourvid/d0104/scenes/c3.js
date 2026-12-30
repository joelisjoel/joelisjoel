// Back up: another road answered step 1, and the steps between were no longer needed.
import { D, F, C, P, ROAD, GAME, ROADS, EDGE, stage, under, path, tag, ring, callout, top, sides, head, say, mono, fade, seg, lerp, easeInOut, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const LIT = new Set([...P, ...ROAD]);
// d1 (voice: "climb back up" 0.7, "never had to" 1.9, "another road" 4.0, "17" 4.9, "all proved" 6.5, "yes" 7.5)
function road(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.8)), cam = F.camMix(GAME, ROADS, p), k = easeInOut(seg(t, 3.4, 5.6)); stage(g, cam, t > 1 ? LIT : null, { dim: 0.28, links: 0.6 }); path(g, cam, 22, { width: 4, r: 4, a: lerp(1, 0.55, k) });
  if (k > 0) { const [x0, y0] = F.at(P[0], cam); for (const u of ROAD) { const [x, y] = F.at(u, cam); g.line(x0, y0, lerp(x0, x, k), lerp(y0, y, k), { color: C.fg, width: 2.4, glow: 0, alpha: 0.75 }); if (k >= 1) g.dot(x, y, 8, { color: C.fg, glow: 0 }); } }
  under(g, lerp(EDGE, CUT, p)); top(g); ring(g, P[0], cam, { r: 34, a: fade(t, 1.6, 2.0) }); tag(g, 200, 200, 'STEP 1', t < 7.3 ? 'still waiting' : 'answered December 15', { a: fade(t, 1.8, 2.2) });
  const a = fade(t, 3.6, 4.0) * (1 - fade(t, 7.2, 7.5)), b = fade(t, 7.5, 7.9); head(g, 'ANSWERED BY ANOTHER ROAD', 960, BAND, 108, { alpha: a }); say(g, `${D.road.n} smaller claims, all proved. ${ROAD.length} of them are on this map`, 960, SUB, { color: C.muted, alpha: a });
  head(g, 'YES: AN EASIER TABLE CAN PASS', 960, BAND, 108, { color: C.amber, alpha: b }); say(g, 'so those counts alone can’t pick out the hardest tables', 960, SUB, { color: C.muted, alpha: b }); }
// d2 (voice: "19 steps" 0.2, "moot" 1.9, "no longer needed" 2.4, "a deep chain" 3.6, "a search" 5.3)
function moot(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.5)), cam = F.camMix(ROADS, F.HOME, p), m = fade(t, 1.8, 2.4); stage(g, cam, LIT, { dim: lerp(0.28, 0.4, p), links: 0.6 }); const gray = i => i > 1 && i < 22 && m > 0 ? '#7b8a84' : C.amber;
  path(g, cam, 22, { width: 4, r: 3, color: gray }); { const [x0, y0] = F.at(P[0], cam); for (const u of ROAD) { const [x, y] = F.at(u, cam); g.line(x0, y0, x, y, { color: C.fg, width: 2, glow: 0, alpha: 0.6 * (1 - 0.5 * p) }); } } under(g, CUT, 1 - p); top(g, 1 - p); sides(g, p); ring(g, P[0], cam, { r: lerp(34, 22, p) });
  if (p >= 1) { const a = ring(g, P[10], F.HOME, { r: 30, color: C.fg, a: m }); callout(g, a, 740, 520, '19 STEPS: MOOT', 'marked no longer needed', { r: 30, a: m, to: [960, 500] }); }
  head(g, 'DEEP ISN’T CLOSE. IT’S A SEARCH', 960, BAND, 108, { color: C.amber, alpha: fade(t, 3.6, 4.0) }); }
// e1 (voice: "still open" 1.5, "explore" 2.6, the address 5.0)
function out(g, s) { const t = s.lt, a = fade(t, 0.2, 0.6) * (1 - fade(t, 2.3, 2.6)), b = fade(t, 2.6, 3.0); F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: fade(t, 0, 0.6) }); sides(g);
  head(g, 'P VS NP IS STILL OPEN', 960, BAND - 4, 108, { alpha: a }); head(g, 'EXPLORE EVERY CLAIM', 960, BAND - 4, 104, { alpha: b }); mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 46, color: C.amber, alpha: fade(t, 3.6, 4.0) }); }
export default { id: 'c3', shots: { d1: [road], d2: [moot], e1: [out] } };
