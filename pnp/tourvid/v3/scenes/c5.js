import { F, fade, head, sides, closing, NOTRUTH, BAND } from './lib.js';
function ends(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g); head(g, 'SERIOUS REASONS, NO PROOF', 960, BAND - 4, 104, { alpha: fade(t, 0.2) }); }
export default { id: 'c5', shots: { f1: [ends], g1: [closing('Overnight, or the long haul?', 4.7, 'EXPLORE EVERY CLAIM')] } };
