import { F, C, sides, head, say, fade, go, NOTRUTH, BAND, SUB } from './lib.js';
// d1 (voice: "who's right" 1.0, "as open as it was" 3.0)
function open(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, 'P VS NP: AS OPEN AS IT WAS', 960, BAND, 112, { alpha: fade(t, 1.9, 2.3) }); say(g, 'the knot leans by pull, our score of effort, not by proof', 960, SUB, { color: C.muted, alpha: fade(t, 2.6, 3.0) }); }
export default { id: 'c3', shots: { d1: [open], e1: [go('what happens when an idea is wrong?', 4.4)] } };
