import { D, F, C, U, DONE, ring, sides, head, say, fade, fmt, lerp, NOTRUTH, BAND, SUB, go } from './lib.js';
// d1 (voice: "light up" 0.2, "a result" 3.0, "about 20,000" 3.6, "a small fact" 6.0, "no number" 7.2): everything on the map that got as far as this one
function many(g, s) { const t = s.lt, q = fade(t, 0.6, 2.2), n = fade(t, 7.2, 7.6), a = fade(t, 3.2, 3.6) * (1 - fade(t, 6.9, 7.2));
  F.draw(g, { lit: q > 0 ? DONE : null, dim: lerp(1, 0.2, q), a: { ...NOTRUTH, links: lerp(1.4, 0.4, q) }, boost: 1.5 }); sides(g); ring(g, U, F.HOME, { r: 24 });
  head(g, `${fmt(D.results.eq + D.results.ne)} CLAIMS WITH A RESULT`, 960, BAND, 104, { alpha: a }); say(g, `Equal ${fmt(D.results.eq)}, Not equal ${fmt(D.results.ne)}, by December 12`, 960, SUB, { color: C.muted, alpha: a });
  head(g, 'NO COUNT ANSWERS THE QUESTION', 960, BAND, 104, { color: C.amber, alpha: n }); }
export default { id: 'c3', shots: { d1: [many], e1: [go('how deep does one question go?', 4.8)] } };
