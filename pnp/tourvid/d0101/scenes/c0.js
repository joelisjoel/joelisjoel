import { title, callout, ring, F, SMALL, small, ROAD, ALG, OCT, NOV, year, news, sides, head, say, fade, seg, easeInOut, floor, NOTRUTH, BAND, SUB, C, lerp } from './lib.js';
// frame one: the whole tug of war, with the two places the year's news lands (at Joel's request, Dec 30)
const mark = g => { const a = ring(g, ALG, F.HOME, { r: 22 }), b = ring(g, ROAD, F.HOME, { r: 22 });
  callout(g, a, 700, 300, 'NOVEMBER’S NEWS', 'an open question, answered?', { r: 22, to: [949, 290] }); callout(g, b, 700, 560, 'OCTOBER’S NEWS', 'one road closed, one opened?', { r: 22, to: [957, 532] }); };
// a1 (voice: "2026 unsolved" 1.1, "ends 2026" 3.7, "biggest news" 6.8, "on our map" 8.1, "see where" 9.3): the field steps back, the year runs under it, and two lines go up to it
function still(g, s) { const t = s.lt, p = easeInOut(seg(t, 5.8, 7.2)), cam = F.camMix(F.HOME, SMALL, p), a = fade(t, 0.8, 1.2) * (1 - fade(t, 5.5, 5.8));
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(1.6, 0.6, p) }, boost: 1.4 }); if (p < 0.02) sides(g); else small(g, p);
  head(g, t < 3.6 ? 'JANUARY: UNSOLVED' : 'DECEMBER: UNSOLVED', 960, BAND, 112, { alpha: a });
  if (t > 6.4) { year(g, { k: easeInOut(seg(t, 6.5, 7.5)), a: fade(t, 6.4, 6.7) }); news(g, OCT, ROAD, cam, 'SAT', { a: fade(t, 7.3, 7.6), join: fade(t, 8.0, 8.4), left: true }); news(g, NOV, ALG, cam, 'VP AND VNP', { a: fade(t, 7.6, 7.9), join: fade(t, 8.4, 8.8) }); }
  head(g, 'THE YEAR’S NEWS LANDS ON THE MAP', 960, 790, 92, { alpha: fade(t, 8.1, 8.5) }); }
export default { id: 'c0', shots: { t0: [title(mark)], a1: [still] } };
