import { D, stage, small, pyramid, states, count, head, say, mono, fade, seg, lerp, clamp, C } from './lib.js';
// b1 (voice: "same puzzle" 0.9, "a pyramid" 2.2, "a pebble on a stone" 4.5, "only when both" 5.6, "the bottom row" 8.4): the rule, shown once
function rule(g, s) { const t = s.lt, pr = fade(t, 6.2, 6.5), up = fade(t, 7.0, 7.4), z = fade(t, 8.1, 8.4), low = fade(t, 8.5, 8.8);
  stage(g, { tie: fade(t, 0.3, 1.5) }); small(g);
  pyramid(g, { show: t - 1.3, hot: (r, c) => r === 1 && c === 1 ? fade(t, 4.5, 4.9) * (1 - z) : r === 0 ? (c === 1 || c === 2 ? fade(t, 5.6, 6.0) * (1 - z) : 0) + low : 0, pebbles: (r, c) => (r === 0 && (c === 1 || c === 2) ? pr : r === 1 && c === 1 ? up : 0) * (1 - z) });
  head(g, 'THE SAME PUZZLE', 960, 700, 110, { color: C.amber, alpha: fade(t, 0.2, 0.5) * (1 - fade(t, 1.0, 1.25)) });
  head(g, `${D.stones} STONES`, 420, 700, 84, { alpha: fade(t, 2.9, 3.3) * (1 - fade(t, 4.0, 4.3)) });
  const a = fade(t, 4.4, 4.8) * (1 - z); head(g, 'BOTH STONES UNDER IT', 420, 690, 62, { alpha: a }); mono(g, 'must hold pebbles', 420, 750, { size: 30, color: C.amber, alpha: a });
  head(g, 'BOTTOM ROW:', 1510, 672, 62, { alpha: low }); head(g, 'ALWAYS FREE', 1510, 734, 62, { alpha: low }); }
// b2 (voice: "how few" 2.1, silence from 4.1): the question, and time to think
function ask(g, s) { const t = s.lt, q = fade(t, 2.0, 2.4); stage(g); small(g); pyramid(g, { hot: (r) => r === 3 ? q : 0 });
  head(g, 'PICK UP ANY PEBBLE,', 420, 672, 62, { alpha: fade(t, 0.2, 0.6) }); head(g, 'ANY TIME', 420, 734, 62, { alpha: fade(t, 0.2, 0.6) });
  head(g, 'HOW FEW TO', 1510, 672, 62, { alpha: q, color: C.amber }); head(g, 'REACH THE TOP?', 1510, 734, 62, { alpha: q, color: C.amber }); }
// b3 (voice: "five" 0.1, "with four" 0.7, "taller pyramids" 2.5, "one pebble more" 4.6): a shortest play, move by move
const moves = (t, t0, t1) => clamp((t - t0) / (t1 - t0)) * D.play.length;
function five(g, s) { const t = s.lt, n = moves(t, 0.3, 5.9), S = states[Math.min(Math.floor(n + 0.4), D.play.length)], r = fade(t, 4.55, 4.9), o = 1 - fade(t, 4.2, 4.5); stage(g); small(g); pyramid(g, { n });
  count(g, 420, S.now, 'pebbles in use'); head(g, 'FIVE', 1510, 676, 150, { color: C.amber, alpha: o }); mono(g, 'four can’t reach the top', 1510, 790, { size: 30, alpha: fade(t, 0.7, 1.1) * o });
  head(g, 'ROWS + 1', 1510, 676, 130, { color: C.amber, alpha: r }); mono(g, 'at any height', 1510, 790, { size: 30, alpha: r }); }
// b4 (voice: "one result" 1.3, "in memory" 3.0, "how much" 5.0): the same play, read as a computer's memory
function memory(g, s) { const t = s.lt, n = moves(t, 0.9, 6.6), S = states[Math.min(Math.floor(n + 0.4), D.play.length)], a = fade(t, 0.2, 0.6); stage(g); small(g); pyramid(g, { n });
  for (let i = 0; i < D.fewest; i++) g.with(c => { c.globalAlpha = a; c.beginPath(); c.roundRect(252 + i * 70, 640, 58, 84, 8); c.fillStyle = i < S.now ? C.amber : '#18201d'; c.fill(); c.strokeStyle = i < S.now ? C.amber : '#8d9a95'; c.lineWidth = 3; c.stroke(); });
  mono(g, 'one pebble = one result in memory', 421, 780, { size: 28, alpha: a }); const q = fade(t, 4.8, 5.2); head(g, 'HOW MUCH MUST', 1510, 672, 62, { color: C.amber, alpha: q }); head(g, 'IT REMEMBER?', 1510, 734, 62, { color: C.amber, alpha: q }); }
export default { id: 'c1', shots: { b1: [rule], b2: [ask], b3: [five], b4: [memory] } };
