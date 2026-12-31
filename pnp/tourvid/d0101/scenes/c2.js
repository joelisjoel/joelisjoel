// November: a claim next door that would answer one of the map's open questions. December: a claim one step short of another.
import { D, F, C, glow, ALG, GOTHER, GALG, GTC, TCQ, CR, CA, CT, tag, ring, floor, top, head, say, fade, seg, easeInOut, lerp, fit, NOTRUTH, BAND, SUB } from './lib.js';
// c1 (voice: "November" 0.2, "claimed to settle" 1.8, "a cousin" 2.7, "about arithmetic" 4.4, "broad questions" 6.7, "exactly that" 7.9, "if they're right" 9.0, "yes" 10.6)
function cousin(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.8)), cam = F.camMix(CR, CA, p); F.draw(g, { cam, lit: p > 0.5 ? GALG : GOTHER, dim: 0.34, a: { ...NOTRUTH, links: 1.8 }, boost: 1.7 }); glow(g, [...GALG], cam, { a: 0.9 * seg(p, 0.5, 1), r: 2.6 }); floor(g); top(g);
  const [x, y] = ring(g, ALG, cam, { r: 34, a: fade(t, 1.0, 1.4) }), q = fade(t, 6.5, 6.9); tag(g, x - 64, y + 6, 'IS VP DIFFERENT FROM VNP?', 'an open question on the map', { a: q, align: 'right' });
  const a = fade(t, 1.8, 2.2) * (1 - fade(t, 8.6, 8.9)), b = fade(t, 9.0, 9.4); head(g, 'CLAIMED: VP IS NOT VNP', 960, BAND, 112, { alpha: a }); say(g, 'OpenAI and Anthropic, November 23. P vs NP’s cousin, about arithmetic', 960, SUB, { color: C.muted, alpha: a });
  head(g, 'IF IT HOLDS, THE ANSWER IS YES', 960, BAND, 104, { color: C.amber, alpha: b }); say(g, 'the Complexity blog’s result of the year. No word yet of a finished check by people (December 30)', 960, SUB, { color: C.muted, alpha: b }); }
const T2 = 9.0, T3 = 11.6;
// c2 (the voice's marks are set from words.py)
function limit(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.4)), cam = F.camMix(CA, CT, p); F.draw(g, { cam, lit: p > 0.5 ? GTC : GALG, dim: 0.34, a: { ...NOTRUTH, links: 1.8 }, boost: 1.7 }); glow(g, [...GTC], cam, { a: 0.9 * seg(p, 0.5, 1), r: 2.6 }); floor(g); top(g);
  const [x, y] = ring(g, TCQ, cam, { r: 34, a: fade(t, 1.0, 1.4) }); tag(g, x - 64, y + 6, 'CAN SUCH CIRCUITS SOLVE NP?', 'an open question on the map', { a: fade(t, T3, T3 + 0.4), align: 'right' });
  const a = fade(t, 1.8, 2.2) * (1 - fade(t, T2 - 0.4, T2)), b = fade(t, T2, T2 + 0.4), M = 'CLAIMED: A LIMIT ON SMALL CIRCUITS'; head(g, M, 960, BAND, fit(g, M, 108, 1640), { alpha: a }); say(g, 'two papers made with AI, December 25 and 26. No word yet of a check by experts (December 30)', 960, SUB, { color: C.muted, alpha: a });
  const N = 'ONLY FOR PROBLEMS FAR BEYOND NP'; head(g, N, 960, BAND, fit(g, N, 108, 1640), { color: C.amber, alpha: b }); say(g, 'shallow circuits built from gates that take a majority vote', 960, SUB, { color: C.muted, alpha: b }); }
export default { id: 'c2', shots: { c1: [cousin], c2: [limit] } };
