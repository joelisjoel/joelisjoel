import { glow, F, C, seg, easeInOut, lerp, fade, fmt, head, say, sides, chapterTitle, NOTRUTH, BAND, SUB, WIL, DIR, ALG, PCX, META, FAST, EXI } from './lib.js';
const ALL = [WIL, DIR, ALG, PCX, META, FAST, EXI], LIT = new Set(ALL.flatMap(l => l.u));
// a1 (voice: "unsolved" 1.0, "experts" 2.5, "lines of attack" 5.3): the field, then only the claims on those lines
function open(g, s) {
  const t = s.lt, k = fade(t, 4.8, 5.8); F.draw(g, { lit: LIT, dim: lerp(1, 0.1, k), a: { ...NOTRUTH, links: lerp(1.6, 0.9, k) }, boost: 1.4 }); glow(g, LIT, F.HOME, { a: k, r: 2.4 }); F.rope(g); sides(g);
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 4.6, 5.0)) }); head(g, 'THE SAME FEW LINES OF ATTACK', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.1, 5.5) });
}
// a2: every claim again, with the count
function map(g, s) {
  const t = s.lt, n = F.S['-1'].length + F.S['1'].length; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, `${fmt(n)} CLAIMS`, 960, BAND, 120, { alpha: fade(t, 1.8, 2.2) }); say(g, 'one dot = one claim, from OpenGoat’s record of December 12', 960, SUB, { color: C.muted, alpha: fade(t, 1.8, 2.2) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 5, title: 'Each side’s best shot', lit: LIT, dim: 0.16 })], a1: [open], a2: [map] } };
