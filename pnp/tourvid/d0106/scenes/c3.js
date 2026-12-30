import { D, F, C, LIT, SMALL, NOTRUTH, sides, small, glow, head, say, fade, fit, seg, easeInOut, lerp, BAND, SUB, go } from './lib.js';
// d1 (voice: "to prove equal" 1.6, "one fast method" 2.7, "to prove not equal" 5.4, "every method" 7.7): back to the whole field
function why(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 1.3)), cam = F.camMix(SMALL, F.HOME, z), a = fade(t, 1.8, 2.2), b = fade(t, 5.6, 6.0);
  F.draw(g, { cam, lit: LIT, dim: lerp(0.55, 0.16, z), a: { ...NOTRUTH, links: lerp(1, 0.3, z) }, boost: 1.5 }); glow(g, [...LIT], cam, { a: z, r: 3.4 }); if (z < 1) small(g, 1 - z); else sides(g);
  head(g, 'EQUAL: ONE IS ENOUGH', 500, BAND, 84, { color: C.eq, alpha: a }); say(g, 'one fast method for one hard puzzle', 500, SUB - 8, { size: 34, alpha: fade(t, 3.4, 3.8) }); head(g, 'NOT EQUAL: RULE OUT ALL', 1390, BAND, 84, { color: C.neq, alpha: b }); say(g, 'every method there could be', 1390, SUB - 8, { size: 34, alpha: fade(t, 7.3, 7.7) }); }
// d2 (voice: "none of these" 0.1, "finding one" 2.3, "there isn't one" 3.9)
function open(g, s) { const t = s.lt, q = fade(t, 2.2, 3.4), n = fade(t, 2.4, 2.8); F.draw(g, { lit: q < 1 ? LIT : null, dim: lerp(0.16, 1, q), a: { ...NOTRUTH, links: lerp(0.3, 1.6, q) }, boost: 1.5 }); glow(g, [...LIT], F.HOME, { a: 1 - q, r: 3.4 }); sides(g);
  head(g, 'NONE OF THESE IS THAT METHOD', 960, BAND, 100, { alpha: fade(t, 0.2, 0.6) * (1 - fade(t, 2.0, 2.3)) }); const T = 'IS THERE ONE? THAT’S P VS NP'; head(g, T, 960, BAND, fit(g, T, 112, 1640), { color: C.amber, alpha: n }); }
export default { id: 'c3', shots: { d1: [why], d2: [open], e1: [go('is there a fastest program?', 4.5)] } };
