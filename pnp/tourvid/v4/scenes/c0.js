import { F, C, UNDER, fade, lerp, head, sides, chapterTitle, NOTRUTH, BAND } from './lib.js';
const LIT = new Set([...UNDER.eq, ...UNDER.ne]);
// a1 (voice: "unsolved" 1.1, "two answers" 2.6, "very different ways" 4.1)
function ask(g, s) {
  const t = s.lt, k = fade(t, 2.4, 3.2); F.draw(g, { lit: LIT, dim: lerp(1, 0.3, k), a: { ...NOTRUTH, links: 1.8 }, boost: 1.45, ropeAlpha: 1 }); sides(g);
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.5, 0.9) * (1 - fade(t, 2.3, 2.6)) }); head(g, 'TWO ANSWERS, TWO KINDS OF WORK', 960, BAND, 104, { alpha: fade(t, 2.7, 3.1) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 4, title: 'Overnight, or the long haul?', lit: LIT, dim: 0.2 })], a1: [ask] } };
