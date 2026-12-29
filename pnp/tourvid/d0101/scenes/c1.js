// The year on one line, January to December, with what moved next door.
import { D, C, AX, EV, day, back, board, head, say, mono, fade, seg, easeInOut, lerp, BAND, SUB } from './lib.js';
const MON = 'JFMAMJJASOND'.split(''), MX = MON.map((m, i) => [m, day(`2026-${String(i + 1).padStart(2, '0')}-01`)]);
// k: how far the line is drawn; on: which event is lit; shown: how many are up
export function year(g, { k = 1, shown = 4, on = -1, a = 1 } = {}) {
  board(g, a); const xe = lerp(AX.x0, AX.x1, k); g.line(AX.x0, AX.y, xe, AX.y, { color: C.fg, width: 5, glow: 0, alpha: a });
  MX.forEach(([m, x], i) => { if (x > xe) return; g.line(x, AX.y - 10, x, AX.y + 10, { color: '#7b8a84', width: 2, glow: 0, alpha: a }); mono(g, m, (x + (MX[i + 1]?.[1] ?? AX.x1)) / 2, AX.y + 38, { size: 26, alpha: a }); });
  EV.forEach((e, i) => { if (i >= shown || i === 2 && on !== 2) return; const h = i === on, c = h ? C.amber : '#7b8a84'; g.line(e.x, AX.y - 44, e.x, AX.y + 6, { color: c, width: h ? 7 : 4, glow: 0, alpha: a }); g.dot(e.x, AX.y - 50, h ? 13 : 8, { color: c, glow: 0, alpha: a }); });
}
const card = (g, i, when, big, small, a) => { const x = 230; mono(g, when, x, 286, { align: 'left', size: 34, color: C.amber, alpha: a }); head(g, big, x, 362, 84, { align: 'left', alpha: a }); small.forEach((q, j) => say(g, q, x, 440 + j * 50, { align: 'left', size: 38, alpha: a })); };
// b1 (voice: "the year" 0.4, "October" 1.2, "two old records" 2.0, "sped up" 6.6, "half a century" 8.6)
function oct(g, s) { const t = s.lt, a = fade(t, 1.9, 2.3); back(g); year(g, { k: easeInOut(seg(t, 0.1, 1.2)), shown: t > 1.2 ? 1 : 0, on: 0 }); card(g, 0, 'OCTOBER 5', 'TWO OLD RECORDS FALL', ['Virginia Vassilevska Williams and Josh Alman,', 'with a key idea from an Anthropic model'], a);
  head(g, 'STOOD STILL FOR HALF A CENTURY', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.6, 8.0) }); say(g, 'shortest paths between all pairs, and three numbers that add to zero', 960, SUB, { color: C.muted, alpha: fade(t, 6.6, 7.0) }); }
// b2 (voice: "two AI labs claimed" 1.2, "SAT" 3.6, "faster than many experts" 6.7, "nowhere near fast enough" 9.5)
function sat(g, s) { const t = s.lt, a = fade(t, 1.0, 1.4); back(g); year(g, { shown: t > 0.4 ? 2 : 1, on: t > 0.4 ? 1 : 0 }); card(g, 1, 'LATE OCTOBER', 'CLAIMED: A FASTER WAY TO SOLVE SAT', ['OpenAI and Anthropic, each in a preprint'], a);
  head(g, 'NOWHERE NEAR FAST ENOUGH', 960, BAND, 104, { color: C.amber, alpha: fade(t, 9.4, 9.8) }); say(g, 'to settle P vs NP it would have to be fast on every input', 960, SUB, { color: C.muted, alpha: fade(t, 9.4, 9.8) }); }
// b3 (voice: "November" 0.4, "claimed" 2.1, "a cousin" 3.3, "even if it holds" 6.2, "stays open" 8.3)
function vp(g, s) { const t = s.lt, a = fade(t, 1.3, 1.7); back(g); year(g, { shown: t > 0.5 ? 4 : 2, on: t > 0.5 ? 3 : 1 }); card(g, 3, 'NOVEMBER 23', 'CLAIMED: VP IS NOT VNP', ['P vs NP’s cousin, about formulas', 'no word yet that experts have finished checking'], a);
  head(g, 'P VS NP STAYS OPEN', 960, BAND, 112, { color: C.amber, alpha: fade(t, 7.6, 8.0) }); }
export default { id: 'c1', shots: { b1: [oct], b2: [sat], b3: [vp] } };
