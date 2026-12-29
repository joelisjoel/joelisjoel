// The ladder: Not equal's claims by the kind of circuit they name, weakest at the bottom.
import { glow, F, C, RUNG, RED, card, seg, easeInOut, clamp, lerp, fade, fmt, head, say, mono, plate, floor, NOTRUTH, BAND, SUB } from './lib.js';
const LAD = [['shallow', 'Shallow circuits', 'beaten, 1980s'], ['monotone', 'No NOT gates', 'beaten, 1980s'], ['counting', 'Circuits that count', 'in part, 1987–2011'], ['majority', 'Majority gates', 'open'], ['formula', 'Formulas', 'open'], ['ordinary', 'Ordinary circuits', 'open']];
const ALL = LAD.flatMap(([k]) => RUNG[k].u), UNIQ = new Set(ALL);
// on: which rungs are lit (indexes); shown: how many rungs of the ladder are drawn
function ladder(g, on, shown, st) {
  const u = on.flatMap(i => RUNG[LAD[i][0]].u); F.draw(g, { cam: RED, lit: new Set(u), dim: 0.1, a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 0.45 }, boost: 1.4 }); glow(g, u, RED, { r: 5 }); floor(g);
  plate(g, 96, 150, 760, 520, { a: 0.97, edge: C.neq }); mono(g, 'THE LADDER OF CIRCUITS', 144, 196, { align: 'left', size: 32, color: C.neq }); mono(g, 'AT LEAST', 816, 196, { align: 'right', size: 28 });
  LAD.forEach(([k, name, how], i) => { const y = 630 - i * 74, a = clamp(shown - i), me = on.includes(i); if (a <= 0) return;
    g.with(c => { c.globalAlpha = a * (me ? 0.3 : 0.1); c.fillStyle = C.neq; c.fillRect(130, y - 34, 700, 66); });
    say(g, name, 150, y, { align: 'left', size: 34, weight: 700, alpha: a * (me ? 1 : 0.55) }); say(g, how, 500, y, { align: 'left', size: 26, color: st > i ? (how === 'open' ? C.fg : C.amber) : C.muted, alpha: st > i ? a : 0 }); head(g, fmt(RUNG[k].n), 810, y, 58, { align: 'right', alpha: a * (me ? 1 : 0.55) }); });
}
// c1 (voice: "climb a ladder" 2.3, "from weak ones" 4.4, "name each rung" 7.9)
function rungs(g, s) { const t = s.lt, n = lerp(0, 6, clamp((t - 2.2) / 4.6)), top = Math.min(5, Math.floor(n)); ladder(g, t > 7.4 ? [0, 1, 2, 3, 4, 5] : n > 0 ? [top] : [], n, 0); say(g, 'bright = Not equal’s claims that name this kind of circuit (10,174 of 12,332 read)', 960, SUB, { color: C.muted, alpha: fade(t, 2.4) }); head(g, 'SURE IS NOT PROVED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 0.3) }); }
const foot = (g, a, big, small) => { head(g, big, 960, BAND, 100, { color: C.amber, alpha: a }); say(g, small, 960, SUB, { color: C.muted, alpha: a }); };
function low(g, s) { const t = s.lt; ladder(g, t < 2.6 ? [0, 1] : t < 4.0 ? [0] : [1], 6, t < 3.0 ? 0 : t < 4.6 ? 1 : 2); foot(g, fade(t, 1.0), 'BEATEN IN THE 1980S', 'weak circuits that provably can’t do some easy-looking jobs'); }
function count(g, s) { const t = s.lt; ladder(g, [2], 6, t < 1.6 ? 2 : 3); foot(g, fade(t, 3.6), 'BUT ONLY FAR ABOVE NP', 'Ryan Williams, 2011: problems far bigger than any in NP'); }
function topRung(g, s) { const t = s.lt; ladder(g, [5], 6, 6); head(g, '~3n', 600, BAND - 6, 118, { alpha: fade(t, 2.4) }); say(g, 'gates: the best proven limit, for n inputs', 600, SUB + 4, { color: C.muted, alpha: fade(t, 2.4) }); head(g, 'n², n³, n¹⁰⁰…', 1360, BAND - 6, 100, { color: C.amber, alpha: fade(t, 5.4) }); say(g, 'what a proof has to beat', 1360, SUB + 4, { color: C.muted, alpha: fade(t, 5.4) }); }
export default { id: 'c2', shots: { c1: [rungs], c2: [low], c3: [count], c4: [topRung] } };
