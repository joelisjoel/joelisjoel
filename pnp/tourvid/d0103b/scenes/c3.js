import { F, C, D, SMALL, LIT, LIST, CH, DIM, LINKS, sides, small, glow, ring, callout, head, mono, go, fade, seg, easeInOut, lerp, fit, NOTRUTH, BAND, SUB } from './lib.js';
const at = F.at(CH, F.HOME), wide = (g, q, a = 1) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, DIM, q), a: { ...NOTRUTH, links: lerp(1.6, LINKS, q) }, boost: 1.5 }); glow(g, LIST, F.HOME, { a: q, r: 5 }); };
const tag = (g, a) => { if (a <= 0) return; ring(g, CH, F.HOME, { r: 22, a, width: 5 }); callout(g, at, 700, 330, 'X IS FORCED OFF', 'this chain, by December 12', { a, r: 22, to: [at[0] < 700 ? 420 : 980, 330], size: 60, w: 560 }); };
const band = (g, T, a, c = C.fg) => { if (a > 0) head(g, T, 960, BAND, fit(g, T, 104, 1640), { color: c, alpha: a }); };
// d1 (voice: "has been here before" 0.7, "December 12th" 2.8, "at least 20" 4.0, "two-choice clues" 5.8, "this very chain" 7.5)
function before(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 0.9)), cam = F.camMix(SMALL, F.HOME, z), q = fade(t, 3.9, 4.7); F.draw(g, { cam, lit: q > 0 ? LIT : null, dim: lerp(1, DIM, q), a: { ...NOTRUTH, links: lerp(1.6, LINKS, q) }, boost: 1.5 }); glow(g, LIST, cam, { a: q, r: 5 }); small(g, 1 - z); tag(g, fade(t, 7.2, 7.6));
  band(g, 'OPENGOAT HAS BEEN HERE BEFORE', fade(t, 0.6, 1.0) * (1 - fade(t, 3.6, 3.9))); band(g, `${LIST.length} CLAIMS ABOUT TWO-CHOICE CLUES`, fade(t, 4.2, 4.6)); mono(g, 'at least that many, on our map of December 12', 960, SUB, { size: 32, alpha: fade(t, 4.8, 5.2) }); }
// d2 (voice: "first steps" 0.6, "known for decades" 2.1, "doesn't say which side" 3.8)
function steps(g, s) { const t = s.lt; wide(g, 1); sides(g); tag(g, 1 - fade(t, 3.2, 3.6)); const o = 1 - fade(t, 0, 0.3); band(g, `${LIST.length} CLAIMS ABOUT TWO-CHOICE CLUES`, o); mono(g, 'at least that many, on our map of December 12', 960, SUB, { size: 32, alpha: o });
  band(g, 'FIRST STEPS, KNOWN FOR DECADES', fade(t, 0.5, 0.9) * (1 - fade(t, 3.2, 3.5))); band(g, 'WHICH SIDE ARE THEY FOR? THE TALK DOESN’T SAY', fade(t, 3.6, 4.0)); }
// d3 (voice: "public log" 1.0, "hasn't moved" 1.6, "December 29th" 2.5, "when it does" 4.1, "our rope will too" 4.9)
function log(g, s) { const t = s.lt, q = 1 - fade(t, 0, 0.8); F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, DIM, q), a: { ...NOTRUTH, links: lerp(1.6, LINKS, q) }, boost: 1.4, ropeAlpha: fade(t, 0.4, 1.0) }); glow(g, LIST, F.HOME, { a: q, r: 5 }); sides(g);
  band(g, 'WHICH SIDE ARE THEY FOR? THE TALK DOESN’T SAY', 1 - fade(t, 0, 0.3)); band(g, 'THE PUBLIC LOG STOPPED ON DECEMBER 29', fade(t, 0.9, 1.3) * (1 - fade(t, 3.6, 3.9))); band(g, 'WHEN IT MOVES, OUR ROPE MOVES', fade(t, 4.1, 4.5), C.amber); }
export default { id: 'c3', shots: { d1: [before], d2: [steps], d3: [log], e1: [go('how deep does one question go?', 4.8)] } };
