import { F, C, seg, easeInOut, fade, head, say, plate, sides, closing, NOTRUTH, BAND, SUB } from './lib.js';
// e1 (voice: "2019 poll" 1.1, "84" 2.7, "before 2100" 5.2, "Shor" 7.4): 124 answers, one dot each
function when(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 1.0, 2.6)) * 124, a = fade(t, 2.6, 3.0), b = fade(t, 7.0, 7.4);
  F.draw(g, { a: { ...NOTRUTH, links: 0.4, all: 0.3 }, boost: 1.35 }); sides(g); plate(g, 96, 236, 900, 430, { a: 0.95 }); plate(g, 1060, 236, 764, 430, { a: 0.95 * b, edge: C.amber });
  for (let i = 0; i < k; i++) { const x = 146 + (i % 20) * 42, y = 286 + Math.floor(i / 20) * 40; g.dot(x, y, 13, { color: i < 84 && a > 0.5 ? C.amber : '#5d6a65', glow: 0 }); }
  say(g, 'one dot = one answer to the 2019 poll', 140, 570, { align: 'left', size: 30, color: C.muted, alpha: fade(t, 1.2) }); head(g, '84 OF 124: BEFORE 2100', 140, 630, 72, { align: 'left', color: C.amber, alpha: a });
  ['“I think nobody can', 'see more than 30 years', 'in the future.”'].forEach((r, i) => say(g, r, 1110, 326 + i * 66, { align: 'left', size: 50, weight: 700, alpha: b })); say(g, 'Peter Shor, 2019', 1110, 580, { align: 'left', size: 34, color: C.muted, alpha: b });
  head(g, 'NOBODY KNOWS WHEN', 960, BAND, 104, { alpha: fade(t, 8.2, 8.6) });
}
export default { id: 'c4', shots: { e1: [when], f1: [closing('What would answer it?', 4.6)] } };
