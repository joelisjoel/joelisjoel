// NP and P, and the puzzles that haven't budged.
import { F, C, NEAR, BLUE, SIX, COLORING, boxes, near, frame, glow, fmt, under, seg, easeInOut, lerp, fade, head, BAND } from './lib.js';
// c1 (voice: "NP and P" 1.4, "In NP" 2.3, "quick to check" 3.9, "In P" 4.9, "quick to find" 5.7, "primes" 7.5, "in P" 8.7)
function two(g, s) {
  const t = s.lt; near(g, SIX); boxes(g, { a: fade(t, 0, 0.25), b: fade(t, 4.8), prime: t < 2.9 ? -1 : seg(t, 7.4, 8.8) });
  head(g, 'NP: QUICK TO CHECK', 960, BAND, 104, { alpha: fade(t, 2.3, 2.7) * (1 - fade(t, 4.6, 4.9)) }); head(g, 'P: QUICK TO FIND, TOO', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.0, 5.4) });
  under(g, 'quick: the work grows like n² or n³, not like 2ⁿ', fade(t, 3.6));
}
// c2 (voice: "haven't budged" 1.8, "three-coloring a map" 3.0, "stand or fall together" 5.2, "for one" 7.6, "for all" 8.9)
const LIT = new Set(COLORING);
function hard(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(NEAR, BLUE, k); F.draw(g, { cam, lit: LIT, dim: lerp(0.42, 0.3, k), a: { truth: 0, links: 1.4 * k }, side: { '-1': 1, '1': 0.45 }, boost: lerp(1.2, 1.4, k) }); glow(g, COLORING, cam, { r: 2.6, a: fade(t, 1.4, 2.2) }); frame(g, 1);
  boxes(g, { prime: 1, hard: seg(t, 1.8, 4.2) * 0.9 + (t > 4.2 ? 0.1 : 0), tie: easeInOut(seg(t, 5.2, 6.4)) });
  head(g, 'THE HARDEST HAVEN’T BUDGED', 960, BAND, 104, { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 4.7, 5.0)) }); head(g, 'THEY STAND OR FALL TOGETHER', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.1, 5.5) });
  under(g, `lit: Equal’s claims that mention coloring, at least ${fmt(COLORING.length)}`, fade(t, 3.0));
}
export default { id: 'c2', shots: { c1: [two], c2: [hard] } };
