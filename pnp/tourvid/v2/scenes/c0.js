import { F, C, NE, W, seg, easeInOut, lerp, fade, head, say, sides, chapterTitle, NOTRUTH, BAND, SUB } from './lib.js';
const LIT = new Set(NE);
// a1 (voice: "unsolved" 0.9, "most pick" 3.4, "2019 poll" 6): every answer to the poll, one dot each, under the side it picked
function poll(g, s) {
  const t = s.lt, k = easeInOut(seg(t, AT.poll, AT.poll + 1.8)); F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 1, '1': 1 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.7, 1.1) * (1 - fade(t, AT.poll - 0.5, AT.poll - 0.1)) });
  const dots = (n, cx, cols, col) => { for (let i = 0; i < n * k; i++) { const r = Math.floor(i / cols), m = Math.min(cols, n - r * cols); g.dot(cx + (i % cols - (m - 1) / 2) * 26, 738 + r * 26, 9.5, { color: col, glow: 0 }); } };
  dots(15, 480, 15, C.eq); dots(109, 1470, 25, C.neq); const a = fade(t, AT.pct, AT.pct + 0.4);
  head(g, '88%', 960, BAND, 118, { color: C.neq, alpha: a }); say(g, '124 answers, 2019', 960, SUB, { size: 28, color: C.muted, alpha: fade(t, AT.poll, AT.poll + 0.4) });
}
const AT = { poll: 5.7, pct: 7.4 };
// a2: the two questions of this chapter, over the side they are about
function ask(g, s) {
  const t = s.lt, k = fade(t, 0, 0.8); F.draw(g, { lit: LIT, dim: lerp(1, 0.22, k), a: { ...NOTRUTH, links: 1.8 }, boost: 1.45, ropeAlpha: 1 }); sides(g, 1, { eq: lerp(1, 0.4, k) });
  head(g, 'WHY SO SURE?', 500, BAND, 112, { alpha: fade(t, 0.9, 1.3) }); head(g, 'WHY NO PROOF?', 1420, BAND, 112, { color: C.amber, alpha: fade(t, 2.5, 2.9) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 2, title: 'Why most experts say not equal', lit: LIT, dim: 0.2 })], a1: [poll], a2: [ask] } };
