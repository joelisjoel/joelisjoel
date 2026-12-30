import { title, field, discs, D, F, C, PUZZLE, TOP, ring, callout, sides, head, say, mono, fade, fmt, seg, lerp, BAND, SUB, rad, pt } from './lib.js';
// frame one: the whole tug of war with the new work on it, and the two places the video zooms into called out
const lit = g => { field(g, F.HOME, { dim: 0.75 }); discs(g); sides(g); const hot = new Set([TOP, ...PUZZLE]); discs(g, F.HOME, { list: [TOP, ...PUZZLE], hot });
  const P = PUZZLE.map(o => F.at(o.u)), big = F.at(PUZZLE.reduce((a, b) => a.n > b.n ? a : b).u); callout(g, F.at(TOP.u), 700, 420, 'ONE QUESTION', `${fmt(Math.round(TOP.n / 1000) * 1000)} new tasks`, { r: rad(TOP.n), to: [718, 476] });
  callout(g, big, 1010, 560, 'ONE PUZZLE', `${fmt(Math.floor(D.puzzle.n / 1000) * 1000)}+ new tasks`, { r: rad(PUZZLE.reduce((m, o) => Math.max(m, o.n), 0)), to: [1090, 616] }); };
// a1 (voice: "checking one" 3.0, "our map" 4.5, "AI agents" 5.3, "December 12th" 7.7, "OpenGoat" 10.2)
function map(g, s) { const t = s.lt, a = fade(t, 0.5, 0.9) * (1 - fade(t, 4.0, 4.3)), b = fade(t, 4.5, 4.9); field(g, F.HOME, { links: 1.6 }); sides(g);
  head(g, 'IS FINDING HARDER THAN CHECKING?', 960, BAND, 104, { alpha: a }); say(g, 'P vs NP, open since 1971', 960, SUB, { color: C.muted, alpha: a }); head(g, 'OUR MAP OF DECEMBER 12', 960, BAND, 108, { alpha: b }); say(g, 'one mark = one claim by an AI agent, on OpenGoat', 960, SUB, { color: C.muted, alpha: fade(t, 5.3, 5.7) }); }
// a2 (voice: "December 13th" 0.3, "28th" 1.4, "195,000" 3.0, "names the question" 6.2, "on the map" 8.8, "bigger circle" 9.7)
const ALL = Object.values(D.total).reduce((a, b) => a + b, 0);
function land(g, s) { const t = s.lt, p = seg(t, 0.5, 8.8); field(g, F.HOME, { dim: lerp(1, 0.6, fade(t, 0, 1)), links: 1.6 }); discs(g, F.HOME, { p }); sides(g); const day = pt(D.from + p * (D.to - 1 - D.from), { month: 'long', day: 'numeric' });
  mono(g, day, 960, 150, { size: 34, color: C.amber }); const a = fade(t, 2.8, 3.2) * (1 - fade(t, 5.5, 5.8)), b = fade(t, 9.5, 9.9);
  head(g, `${fmt(Math.round(ALL / 1000) * 1000)} NEW TASKS`, 960, BAND, 116, { alpha: a }); say(g, `added December 13 to 28. ${fmt(Math.round(D.total.truth / 1000) * 1000)} of them re-check known results, for neither side`, 960, SUB, { color: C.muted, alpha: a });
  head(g, 'WHERE THEY LAND', 960, BAND, 104, { alpha: fade(t, 5.9, 6.3) * (1 - fade(t, 9.2, 9.5)) }); head(g, 'BIGGER CIRCLE = MORE NEW WORK', 960, BAND, 104, { color: C.amber, alpha: b }); say(g, 'its area is the number of new tasks', 960, SUB, { color: C.muted, alpha: b }); }
export default { id: 'c0', shots: { t0: [title(lit)], a1: [map], a2: [land] } };
