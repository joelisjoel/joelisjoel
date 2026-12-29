import { F, C, EQ, fade, lerp, head, sides, chapterTitle, NOTRUTH, BAND } from './lib.js';
const LIT = new Set(EQ);
// a1 (voice: "unsolved" 0.9, "not equal" 3.1, "why take equal" 4.2, "three reasons" 6.4, "one catch" 7.6)
function ask(g, s) {
  const t = s.lt, k = fade(t, 3.9, 4.7); F.draw(g, { lit: LIT, dim: lerp(1, 0.22, k), a: { ...NOTRUTH, links: 1.8 }, boost: 1.45, ropeAlpha: 1 }); sides(g, 1, { ne: lerp(1, 0.4, k) });
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.7, 1.1) * (1 - fade(t, 3.6, 3.9)) }); head(g, 'WHY TAKE EQUAL SERIOUSLY?', 960, BAND, 104, { alpha: fade(t, 4.0, 4.4) * (1 - fade(t, 5.9, 6.2)) });
  head(g, 'THREE REASONS', 500, BAND, 112, { color: C.eq, alpha: fade(t, 6.2, 6.6) }); head(g, 'ONE CATCH', 1420, BAND, 112, { color: C.amber, alpha: fade(t, 7.5, 7.9) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 3, title: 'Why take equal seriously?', lit: LIT, dim: 0.2 })], a1: [ask] } };
