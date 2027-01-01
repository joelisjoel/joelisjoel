import { F, C, fade, head, sides, closing, NOTRUTH, BAND } from './lib.js';
function ends(g, s) {
  const t = s.lt, a = fade(t, 0.2) * (1 - fade(t, 1.9, 2.1)), b = fade(t, 2.1);
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, 'STRONG EVIDENCE, NO PROOF', 960, BAND - 4, 104, { alpha: a }); head(g, 'A MAP OF WHERE IT’S STUCK', 960, BAND - 4, 104, { alpha: b, color: C.amber });
}
export default { id: 'c4', shots: { e1: [ends], f1: [closing('Why take equal seriously?', 4.1, 'EXPLORE EVERY CLAIM')] } };
