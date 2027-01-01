import { F, C, sides, head, mono, fade, NOTRUTH, BAND, SUB } from './lib.js';
// e1 (voice: "explore every claim" 0.1, the address 2.4)
function out(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: fade(t, 0, 0.6) }); sides(g); head(g, 'Explore every claim', 960, BAND - 2, 66, { alpha: fade(t, 0.2, 0.6) }); mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 38, color: C.accent, alpha: fade(t, 1.4, 1.8) }); }
export default { id: 'c4', shots: { e1: [out] } };
