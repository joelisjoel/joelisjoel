import { back, board, go, head, say, mono, fade, C, BAND, SUB } from './lib.js';
// d1 (voice: "don't agree" 1.9, "one now feels" 2.9, "not far" 4.2, "another" 4.9, "fifty years" 7.1)
function near(g, s) { const t = s.lt, a = fade(t, 2.7, 3.1), b = fade(t, 4.8, 5.2); back(g); board(g);
  mono(g, 'SCOTT AARONSON, NOVEMBER 25, 2026', 230, 286, { align: 'left', size: 30, color: C.amber, alpha: a }); say(g, '“I now feel in my bones, for the first time ever,', 230, 344, { align: 'left', size: 42, weight: 700, alpha: a }); say(g, 'that a proof of P ≠ NP is not far.”', 230, 398, { align: 'left', size: 42, weight: 700, alpha: a });
  mono(g, 'LANCE FORTNOW, 2019', 230, 500, { align: 'left', size: 30, color: C.amber, alpha: b }); say(g, '“It’s a Poisson distribution so I’ll always say', 230, 558, { align: 'left', size: 42, weight: 700, alpha: b }); say(g, '50 years in the future.”', 230, 612, { align: 'left', size: 42, weight: 700, alpha: b });
  head(g, 'IS AN ANSWER NEAR?', 960, BAND, 112, { alpha: fade(t, 0.2, 0.6) * (1 - fade(t, 7.0, 7.3)) }); head(g, 'EXPERTS DON’T AGREE', 960, BAND, 112, { color: C.amber, alpha: fade(t, 7.4, 7.8) }); }
export default { id: 'c3', shots: { d1: [near], e1: [go('which ideas get the most work?', 4.7)] } };
