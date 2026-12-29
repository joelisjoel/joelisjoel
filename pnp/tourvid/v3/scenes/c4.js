// The catch.
import { glow, ring, white, F, C, G, Q, MARK, BLUE, card, row, seg, easeInOut, lerp, fade, fmt, head, say, floor, sides, NOTRUTH, BAND, SUB } from './lib.js';
const RE = G.refuted.eq, RN = G.refuted.ne, ALL = new Set([...RE.u, ...RN.u]), LP = G.lp.eq;
// e1 (voice: "the catch" 0.4, "shown false" 2.1, "516" 3.8, "against 74" 5.7)
function shownFalse(g, s) {
  const t = s.lt, cam = F.camMix(BLUE, F.HOME, easeInOut(seg(t, 0, 1.2))), a = fade(t, 1.8, 2.3), b = fade(t, 5.4, 5.8); F.draw(g, { cam, lit: ALL, dim: lerp(0.5, 0.2, a), a: { ...NOTRUTH, links: 1.2 }, boost: 1.4 }); white(g, RE.u, cam, a, 6); white(g, RN.u, cam, a, 6); floor(g, 1 - seg(t, 0, 0.9)); sides(g, fade(t, 0.9, 1.4));
  head(g, 'THE CATCH', 960, BAND, 118, { color: C.amber, alpha: fade(t, 0.3) * (1 - fade(t, 3.3, 3.6)) });
  head(g, fmt(RE.n), 480, BAND - 6, 118, { color: C.eq, alpha: fade(t, 3.6, 4.0) }); say(g, `shown false, of ${fmt(Q.of['-1'])}`, 480, SUB, { size: 32, color: C.muted, alpha: fade(t, 3.6, 4.0) }); head(g, fmt(RN.n), 1440, BAND - 6, 118, { color: C.neq, alpha: b }); say(g, `shown false, of ${fmt(Q.of['1'])}`, 1440, SUB, { size: 32, color: C.muted, alpha: b });
  say(g, 'white = shown false', 960, BAND - 24, { size: 32, weight: 700, alpha: fade(t, 3.8, 4.2) }); say(g, 'not a sign of who is right', 960, BAND + 22, { size: 32, color: C.muted, alpha: fade(t, 6.6, 7.0) });
}
// e2 (voice: "closed" 1.3, "fast to solve" 3.1, "many tried" 4.3, "traveling salesman" 5.5, "2012" 8.2, "impossible" 10.2)
function closed(g, s) {
  const t = s.lt, cam = F.camMix(F.HOME, BLUE, easeInOut(seg(t, 0, 1.2))); F.draw(g, { cam, lit: new Set(LP.u), dim: 0.24, a: { ...NOTRUTH, links: 1.6 }, side: { '1': lerp(1, 0.45, seg(t, 0, 1.2)) }, boost: 1.4 }); glow(g, LP.u, cam, { r: 6 }); ring(g, MARK.lp, cam, { r: 24, a: fade(t, 1.0) }); floor(g, seg(t, 0.3, 1.0));
  card(g, 'CLOSED IN 2012', 'THE LINEAR PROGRAM', fade(t, 0.5), C.amber); row(g, 'It’s fast to solve. So write a hard problem,', 376, fade(t, 2.9)); row(g, 'the traveling salesman, as a small one?', 430, fade(t, 4.8));
  row(g, 'No small one can describe it.', 530, fade(t, 9.4), { size: 46, weight: 700, color: C.amber }); row(g, 'Fiorini, Massar, Pokutta, Tiwary, de Wolf', 598, fade(t, 9.4), { size: 32, color: C.muted });
  head(g, 'ONE ROUTE, CLOSED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 1.1) }); say(g, `bright: ${fmt(LP.n)} claims, at least, study this route; ringed: the question they start from`, 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.5) });
}
export default { id: 'c4', shots: { e1: [shownFalse], e2: [closed] } };
