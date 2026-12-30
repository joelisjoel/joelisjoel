import { F, C, sides, plate, head, say, fade, seg, lerp, easeInOut, closing, fit, NOTRUTH, BAND, SUB } from './lib.js';
// d1 (voice: "one count" 0.4, "for equal" 2.0, "every input" 4.1, "for not equal" 5.1, "every method" 7.6)
function need(g, s) { const t = s.lt, e = fade(t, 2.0, 2.4), n = fade(t, 5.1, 5.5); F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, side: { '-1': lerp(1, 0.35, n), '1': lerp(1, 0.35, e * (1 - n)) }, boost: 1.4 }); sides(g);
  head(g, 'WHAT WOULD SETTLE IT?', 960, BAND, 112, { color: C.amber, alpha: fade(t, 0.4, 0.8) * (1 - fade(t, 1.7, 2.0)) }); head(g, 'ONE FAST METHOD', 480, BAND, 100, { color: C.eq, alpha: e }); say(g, 'fast on every input', 480, SUB, { size: 36, alpha: fade(t, 3.5, 3.9) }); head(g, 'ONE ARGUMENT', 1440, BAND, 100, { color: C.neq, alpha: n }); say(g, 'covering every method there could ever be', 1440, SUB, { size: 36, alpha: fade(t, 7.0, 7.4) }); }
// d2 (voice: "that score" 0.9, "zero" 1.6, "zero" 2.2)
function zero(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); sides(g); head(g, '0', 480, 806, 190, { color: C.eq, alpha: fade(t, 1.5, 1.8) }); head(g, '0', 1440, 806, 190, { color: C.neq, alpha: fade(t, 2.1, 2.4) }); head(g, 'ACCEPTED PROOFS', 960, BAND, 112, { alpha: fade(t, 0.8, 1.2) }); }
// d3 (voice: "2019 poll" 2.0, "88 percent" 3.6, "forecast" 5.9, "not a score" 6.7): every answer to the poll, one dot each, under the side it picked
function poll(g, s) { const t = s.lt, k = easeInOut(seg(t, 1.9, 3.6)), q = fade(t, 5.7, 6.1); F.draw(g, { a: { ...NOTRUTH, links: 1.6, all: 1 }, boost: 1.4 }); sides(g);
  const dots = (n, cx, cols, col) => { for (let i = 0; i < n * k; i++) { const r = Math.floor(i / cols), m = Math.min(cols, n - r * cols); g.dot(cx + (i % cols - (m - 1) / 2) * 26, 738 + r * 26, 9.5, { color: col, glow: 0 }); } }; dots(15, 480, 15, C.eq); dots(109, 1470, 25, C.neq);
  head(g, '88%', 960, BAND, 118, { color: C.neq, alpha: fade(t, 3.5, 3.9) * (1 - q) }); say(g, '124 answers, 2019', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.0, 2.4) });
  head(g, 'A FORECAST,', 960, BAND - 28, 60, { color: C.amber, alpha: q }); head(g, 'NOT A SCORE', 960, BAND + 28, 60, { color: C.amber, alpha: q }); }
export default { id: 'c3', shots: { d1: [need], d2: [zero], d3: [poll], e1: [closing('Is finding harder than checking?', 4.6, 'EXPLORE EVERY CLAIM')] } };
