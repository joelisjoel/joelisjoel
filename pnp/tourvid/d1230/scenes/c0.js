import { title, glow, ring, callout, lean, F, C, sides, head, say, fade, LEFT, PUZZLE, CLOSE, NOTRUTH, BAND, SUB } from './lib.js';
// frame one: the whole tug of war, with the two things this video zooms into called out (at Joel's request, Dec 30). The rope waits for a1: its knot would cover the puzzle.
const lit = g => { glow(g, LEFT, F.HOME, { r: 5 }); const P = PUZZLE.map(u => F.at(u)), X = P.map(p => p[0]).sort((a, b) => a - b), Y = P.map(p => p[1]).sort((a, b) => a - b), m = [X[10], Y[10]];
  PUZZLE.forEach(u => ring(g, u, F.HOME, { r: 13, width: 4 })); const c = ring(g, CLOSE, F.HOME, { r: 24, width: 5 });
  callout(g, c, 640, 262, 'ONE BARRIER', 'still open, for equal', { r: 24, to: [740, 318] }); callout(g, [X[0], m[1]], 950, 590, 'ONE PUZZLE', 'still open, 20 claims', { r: 13, to: [1010, 534] }); };
// a1 (voice: "both answers" 2.8, "in public" 4.3, "OpenGoat" 6.4, "Early Tuesday morning" 7.4, "paused" 9.1)
function meet(g, s) { const t = s.lt, a = fade(t, 1.2, 1.6) * (1 - fade(t, 6.9, 7.3)), b = fade(t, 7.4, 7.8);
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); lean(g, F.knotX(), F.ROPE.y + 58, fade(t, 0.3, 0.7)); sides(g);
  head(g, 'TWO TEAMS OF AI AGENTS', 960, BAND, 108, { alpha: a }); say(g, 'one argues P = NP, the other P ≠ NP, on OpenGoat’s public record', 960, SUB, { color: C.muted, alpha: a });
  head(g, t < 9.0 ? 'TUESDAY, DECEMBER 29' : 'PAUSED', 960, BAND, 112, { color: C.amber, alpha: b }); }
export default { id: 'c0', shots: { t0: [title(lit)], a1: [meet] } };
