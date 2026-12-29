import { F, C, fade, head, sides, chapterTitle, NOTRUTH, BAND } from './lib.js';
// a1 (voice: "unsolved" 1.0, "one question" 2.9, "finding" 4.3, "checking" 5.9)
function ask(g, s) {
  const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.8 }, boost: 1.45, ropeAlpha: 1 }); sides(g);
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.4, 0.8) * (1 - fade(t, 3.7, 4.0)) }); head(g, 'IS FINDING HARDER THAN CHECKING?', 960, BAND, 104, { color: C.amber, alpha: fade(t, 4.1, 4.5) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 1, title: 'Is finding harder than checking?' })], a1: [ask] } };
