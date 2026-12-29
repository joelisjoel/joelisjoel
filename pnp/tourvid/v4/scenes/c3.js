// What experts expect, and this fall's news.
import { glow, F, C, SAT, ALG, UNDER, W, seg, easeInOut, lerp, fade, fmt, head, say, mono, plate, sides, NOTRUTH, BAND, SUB } from './lib.js';
const LIT = new Set([...UNDER.eq, ...UNDER.ne]), ON = new Set([...SAT, ...ALG]), X = 566, WW = 620;
// d1 (voice: "Bill Gasarch" 1.6, "most believe" 3.9, "Not equal is true" 5.4, "If equal is true" 6.5, "tomorrow" 8.2, "if it isn't" 9.2, "the long haul" 10.6)
function poll(g, s) {
  const t = s.lt; F.draw(g, { lit: LIT, dim: 0.3, a: { ...NOTRUTH, links: 1.4 }, side: { '-1': 0.6, '1': 0.6 }, boost: 1.4 }); sides(g); const a = fade(t, 1.5); plate(g, X, 212, WW, 462, { a: 0.97 * a, edge: C.amber });
  mono(g, 'WHAT MOST BELIEVE', X + 44, 258, { align: 'left', size: 32, color: C.amber, alpha: a });
  [['P ≠ NP', 'their best guess', 5.4, C.neq], ['IF P = NP', 'it could be known tomorrow', 6.5, C.eq], ['IF P ≠ NP', '“we are in for the long haul”', 9.0, C.neq]].forEach(([k, v, w, col], i) => { const b = fade(t, w), y = 330 + i * 124; head(g, k, X + 44, y, 76, { align: 'left', color: col, alpha: b }); say(g, v, X + 44, y + 52, { align: 'left', size: 36, weight: 700, alpha: b }); });
  head(g, 'EXPERTS FEEL THE DIFFERENCE', 960, BAND, 104, { alpha: fade(t, 0.3, 0.7) * (1 - fade(t, 3.4, 3.7)) }); head(g, 'THREE BELIEFS AT ONCE', 960, BAND, 104, { alpha: fade(t, 3.9, 4.3) }); say(g, 'Bill Gasarch, who runs the P vs NP poll, 2019', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.4) });
}
// d2 (voice: "both kinds" 0.8, "October" 2.8, "faster method" 4.9, "November" 6.9, "a limit" 9.3, "algebra" 10.3, "Neither one" 11.2)
function news(g, s) {
  const t = s.lt, o = fade(t, 2.7, 3.2), n = fade(t, 6.8, 7.3), z = fade(t, 11.0, 11.3), y = fade(t, 11.3, 11.7); F.draw(g, { lit: ON, dim: lerp(0.3, 0.12, fade(t, 0, 1)), a: { ...NOTRUTH, links: 1.4 }, boost: 1.4 }); glow(g, SAT, F.HOME, { r: 6, a: o }); glow(g, ALG, F.HOME, { r: 3.6, a: n }); sides(g);
  head(g, 'THIS FALL, NEWS OF BOTH KINDS', 960, BAND, 104, { alpha: fade(t, 0.5, 0.9) * (1 - fade(t, 2.3, 2.6)) });
  const lab = (x, h, r1, r2, col, a) => { head(g, h, x, BAND - 30, 84, { color: col, alpha: a * (1 - z) }); say(g, r1, x, 796, { size: 34, weight: 700, alpha: a * (1 - z) }); say(g, r2, x, SUB, { size: 28, color: C.muted, alpha: a }); };
  lab(480, 'OCTOBER', 'a faster method for 3-SAT, claimed', `lit: ${fmt(SAT.length)} claims, at least, that mention SAT`, C.eq, o); lab(1440, 'NOVEMBER', 'VP ≠ VNP, claimed; experts still checking', `lit: ${fmt(ALG.length)} claims on the algebra version`, C.neq, n);
  head(g, 'NEITHER ANSWERS P VS NP', 960, BAND, 104, { color: C.amber, alpha: y });
}
export default { id: 'c3', shots: { d1: [poll], d2: [news] } };
