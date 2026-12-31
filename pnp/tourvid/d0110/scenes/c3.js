import { D, F, C, A, LIST, LIT, mark, ring, glow, sides, go, callout, head, say, fade, fit, NOTRUTH, BAND, SUB } from './lib.js';
const pick = u => F.at(u, F.HOME);
// d1 (voice: "both sides asked" 0.1, "not far" 2.6, "the proof of 1985" 3.4, "stops working" 5.5, "count is fixed" 6.5)
function open(g, s) { const t = s.lt, T = 'THE 1985 PROOF STOPS WORKING HERE', a = 1 - fade(t, 3.0, 3.3); F.draw(g, { lit: LIT, dim: 0.3, a: { ...NOTRUTH, links: 0.6 }, boost: 1.5 }); glow(g, LIST, F.HOME, { r: 4 }); sides(g);
  for (const [c, y, x, B] of [[A.eqask, 270, 790, 'EQUAL ASKED'], [A.neask, 560, 960, 'NOT EQUAL ASKED']]) { const u = mark(c), v = fade(t, 0.4, 0.8), p = pick(u); callout(g, p, x, y, B, 'how far has anyone got?', { a: v, r: 18, to: [x + (p[0] < x ? -100 : 100), y + (p[1] > y ? 58 : -58)], size: 52, w: 440 }); if (v > 0) ring(g, u, F.HOME, { r: 18, a: v, width: 4 }); }
  head(g, 'NOT FAR', 960, BAND, 112, { alpha: a * fade(t, 2.5, 2.8) }); head(g, T, 960, BAND, fit(g, T, 104, 1640), { color: C.amber, alpha: fade(t, 3.5, 3.9) }); say(g, 'when the count is fixed. Nobody has a new one', 960, SUB, { size: 34, color: C.muted, alpha: fade(t, 5.6, 6.0) }); head(g, 'BOTH SIDES ASKED', 960, BAND, 104, { alpha: fade(t, 0, 0.4) * (1 - fade(t, 2.1, 2.4)) }); }
export default { id: 'c3', shots: { d1: [open], e1: [go('how can a faster program prove a limit?', 4.4)] } };
