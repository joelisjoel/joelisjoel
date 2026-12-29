// The catch.
import { glow, ring, F, C, G, EQ, MARK, BLUE, card, row, seg, easeInOut, lerp, fade, fmt, head, say, floor, sides, NOTRUTH, BAND, SUB } from './lib.js';
const LP = G.lp.eq, ALL = new Set(EQ);
// e1 (voice: "the catch" 0.4, "over thirteen thousand" 2.0, "not one" 4.4, "fast method" 5.5): every claim on Equal's side, lit
function catchIt(g, s) {
  const t = s.lt, cam = F.camMix(BLUE, F.HOME, easeInOut(seg(t, 0, 1.2))), a = fade(t, 1.6, 2.4); F.draw(g, { cam, lit: ALL, dim: lerp(0.5, 0.3, a), a: { ...NOTRUTH, links: 1.4 }, side: { '-1': 1, '1': lerp(0.45, 0.3, a) }, boost: 1.4 }); floor(g, 1 - seg(t, 0, 0.9)); sides(g, fade(t, 0.9, 1.4));
  head(g, 'THE CATCH', 960, BAND, 118, { color: C.amber, alpha: fade(t, 0.3) * (1 - fade(t, 1.7, 2.0)) }); head(g, `${fmt(EQ.length)} CLAIMS`, 960, BAND, 104, { color: C.eq, alpha: fade(t, 2.0, 2.4) * (1 - fade(t, 4.3, 4.5)) }); head(g, 'NO FAST METHOD YET', 960, BAND, 104, { color: C.amber, alpha: fade(t, 4.5, 4.9) });
  say(g, 'lit: every claim on Equal’s side by Dec 12; a fast method for three-coloring would settle P vs NP', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.4, 2.9) });
}
// e2 (voice: "closed" 1.3, "fast to solve" 3.1, "many tried" 4.3, "traveling salesman" 5.5, "2012" 8.2, "impossible" 10.2)
function closed(g, s) {
  const t = s.lt, cam = F.camMix(F.HOME, BLUE, easeInOut(seg(t, 0, 1.2))); F.draw(g, { cam, lit: new Set(LP.u), dim: 0.24, a: { ...NOTRUTH, links: 1.6 }, side: { '1': lerp(1, 0.45, seg(t, 0, 1.2)) }, boost: 1.4 }); glow(g, LP.u, cam, { r: 6 }); ring(g, MARK.lp, cam, { r: 24, a: fade(t, 1.0) }); floor(g, seg(t, 0.3, 1.0));
  card(g, 'CLOSED IN 2012', 'THE LINEAR PROGRAM', fade(t, 0.5), C.amber); row(g, 'It’s fast to solve. So write a hard problem,', 376, fade(t, 2.9)); row(g, 'the traveling salesman, as a small one?', 430, fade(t, 4.8));
  row(g, 'No small one can describe it.', 530, fade(t, 9.4), { size: 46, weight: 700, color: C.amber }); row(g, 'Fiorini, Massar, Pokutta, Tiwary, de Wolf', 598, fade(t, 9.4), { size: 32, color: C.muted });
  head(g, 'ONE ROUTE, CLOSED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 1.1) }); say(g, `bright: ${fmt(LP.n)} claims, at least, study this route; ringed: the question they start from`, 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.5) });
}
export default { id: 'c4', shots: { e1: [catchIt], e2: [closed] } };
