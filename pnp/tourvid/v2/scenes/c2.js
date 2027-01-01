// The ladder: Not equal's claims by the kind of circuit they name, weakest at the bottom.
import { glow, F, C, RUNG, READ, RED, card, seg, easeInOut, clamp, lerp, fade, fmt, head, say, mono, plate, floor, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const LAD = [['shallow', 'Shallow circuits', 'beaten, 1980s'], ['monotone', 'No NOT gates', 'beaten, 1980s'], ['counting', 'Circuits that count', 'in part, 1987–2011'], ['majority', 'Majority gates', 'open for NP'], ['formula', 'Formulas', 'open for NP'], ['ordinary', 'Ordinary circuits', 'open for NP']];
const ALL = LAD.flatMap(([k]) => RUNG[k].u), UNIQ = new Set(ALL);
// on: which rungs are lit (indexes); shown: how many rungs of the ladder are drawn
function ladder(g, on, shown, st) {
  const u = on.flatMap(i => RUNG[LAD[i][0]].u); F.draw(g, { cam: RED, lit: new Set(u), dim: 0.1, a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 0.45 }, boost: 1.4 }); glow(g, u, RED, { r: 5 }); floor(g);
  plate(g, 96, 150, 760, 520, { a: 0.97, edge: C.neq }); mono(g, 'THE LADDER OF CIRCUITS', 144, 196, { align: 'left', size: 32, color: C.neq }); mono(g, 'AT LEAST', 816, 196, { align: 'right', size: 28 });
  LAD.forEach(([k, name, how], i) => { const y = 630 - i * 74, a = clamp(shown - i), me = on.includes(i); if (a <= 0) return;
    g.with(c => { c.globalAlpha = a * (me ? 0.3 : 0.1); c.fillStyle = C.neq; c.fillRect(130, y - 34, 700, 66); });
    say(g, name, 150, y, { align: 'left', size: 34, weight: 700, alpha: a * (me ? 1 : 0.55) }); say(g, how, 500, y, { align: 'left', size: 26, color: st > i ? (how.startsWith('open') ? C.fg : C.amber) : C.muted, alpha: st > i ? a : 0 }); head(g, fmt(RUNG[k].n), 810, y, 58, { align: 'right', alpha: a * (me ? 1 : 0.55) }); });
}
// c1 (voice: "climbs a ladder" 2.6, "from weak ones" 4.4, "here are the claims" 6.5)
function rungs(g, s) { const t = s.lt, n = lerp(0, 6, clamp((t - 2.4) / 3.8)), top = Math.min(5, Math.floor(n)); ladder(g, t > 6.6 ? [0, 1, 2, 3, 4, 5] : n > 0 ? [top] : [], n, 0); say(g, 'bright = Not equal’s claims that name this kind of circuit (' + READ + ')', 960, SUB, { color: C.muted, alpha: fade(t, 2.4) }); head(g, 'SURE IS NOT PROVED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 0.3) }); }
const foot = (g, a, big, small) => { head(g, big, 960, BAND, 100, { color: C.amber, alpha: a }); say(g, small, 960, SUB, { color: C.muted, alpha: a }); };
function low(g, s) { const t = s.lt; ladder(g, t < 2.6 ? [0, 1] : t < 4.0 ? [0] : [1], 6, t < 3.0 ? 0 : t < 4.6 ? 1 : 2); foot(g, fade(t, 1.0), 'BEATEN IN THE 1980S', 'weak circuits that provably can’t do some easy-looking jobs'); }
function count(g, s) { const t = s.lt; ladder(g, [2], 6, t < 1.6 ? 2 : 3); foot(g, fade(t, 3.6), 'BUT ONLY FAR ABOVE NP', 'Ryan Williams, 2011: problems far bigger than any in NP'); }
// c3b (voice: "two papers" 1.1, "the next two rungs" 2.1, "the same catch" 3.5): RESEARCH.md F0.23
function december(g, s) { const t = s.lt; ladder(g, t < 0.9 ? [2] : [3, 4], 6, t < 0.9 ? 3 : 6); foot(g, fade(t, 1.0), 'CLAIMED, BUT FAR ABOVE NP', 'two papers made with AI; we’ve found no word that experts have finished checking'); }
// c4 (voice: "three gates" 4.2, "In November" 5.9, "grows faster" 8.1, "any polynomial" 10.5): F2.27, F0.25, F6.11. The third column is what a proof along this road needs, so it is in amber.
function power(g, base, up, x, y, size, o) { const w = g.measure(base, { size, font: 'title', weight: 700 }), v = g.measure(up, { size: size * 0.6, font: 'title', weight: 700 }), x0 = x - (w + v + 4) / 2; head(g, base, x0, y, size, { ...o, align: 'left' }); head(g, up, x0 + w + 4, y - size * 0.32, size * 0.6, { ...o, align: 'left' }); }
function topRung(g, s) {
  const t = s.lt, a = fade(t, 3.4), b = fade(t, 6.8), c = fade(t, 9.6), Y = BAND + 34, L = SUB + 16; ladder(g, [5], 6, 6);
  mono(g, 'GATES NEEDED BY A PROBLEM IN NP, FOR n INPUTS', 960, CUT + 27, { size: 28, color: C.fg, alpha: fade(t, 1.0) });
  head(g, '~3n', 340, Y, 76, { alpha: a }); say(g, 'best published limit', 340, L, { size: 30, color: C.muted, alpha: a });
  power(g, 'n × (log n)', 'c', 900, Y, 76, { alpha: b }); say(g, 'claimed, November 2026 (c above 0)', 900, L, { size: 30, color: C.muted, alpha: b });
  head(g, 'n², n³, n¹⁰⁰…', 1540, Y, 76, { color: C.amber, alpha: c }); say(g, 'what this road has to beat', 1540, L, { size: 30, color: C.muted, alpha: c });
}
export default { id: 'c2', shots: { c1: [rungs], c2: [low], c3: [count], c3b: [december], c4: [topRung] } };
