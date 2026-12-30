import { D, F, C, OR, CLAUSE, LIT, SMALL, stage, small, puzzle, dot, INK, ONE, TWO, head, say, mono, fade, seg, easeInOut, lerp, glow, NOTRUTH, ring } from './lib.js';
const E = D.or.edges, T = D.or.table, works = i => T[i].color, L = 420, R = 1510;
const names = (g, a, top = a) => { mono(g, 'must be yes', 1010, 574, { size: 28, align: 'left', alpha: top }); mono(g, 'input', 716, 820, { size: 28, align: 'right', alpha: a }); mono(g, 'input', 1204, 820, { size: 28, align: 'left', alpha: a }); };
// the key: what each color stands for
const key = (g, a, y, n) => { [[1, 'YES', y], [0, 'NO', n], [2, 'THIRD COLOR', 1]].forEach(([c, w, v], i) => { const Y = 626 + i * 84; dot(g, 1400, Y, 32, c, { a }); g.text(w, 1456, Y + 4, { size: 62, font: 'title', weight: 700, align: 'left', color: C.fg, alpha: a * v }); }); };
// b1 (voice: "dots" 1.3, "lines" 2.5, "three colors" 3.3, "can't match" 4.7, "green" 5.9, "white" 7.1): the field steps back, one coloring claim opens up
function rule(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 1.0)), cam = F.camMix(F.HOME, SMALL, z), q = 1 - z;
  if (z < 1) { F.draw(g, { cam, lit: LIT, dim: lerp(0.16, 1, z), a: { ...NOTRUTH, links: lerp(0.3, 1.6, z) }, boost: 1.5 }); glow(g, [...LIT], cam, { a: q, r: 3.4 }); ring(g, OR, cam, { r: 22, a: z }); } else stage(g, OR, { tie: fade(t, 1.0, 1.6) }); small(g, z);
  const c = fade(t, 3.4, 3.8), sol = works(1); puzzle(g, ONE, E, ONE.map((_, i) => c > 0.5 ? sol[i] : null), { a: fade(t, 1.0, 1.4), show: t - 1.9, r: 34 });
  head(g, 'JOINED DOTS', L, 672, 62, { alpha: fade(t, 4.2, 4.6) }); head(g, 'CAN’T MATCH', L, 734, 62, { alpha: fade(t, 4.2, 4.6) });
  key(g, c, fade(t, 5.9, 6.2), fade(t, 7.1, 7.4)); }
// b2 (voice: "the top" 0.6, "the bottom" 2.5, "no" 3.5, "the middle" 5.2, silence from 6.0): time to try it
function ask(g, s) { const t = s.lt, q = fade(t, 4.6, 5.0), top = fade(t, 0.5, 0.8), low = fade(t, 2.3, 2.7); stage(g, OR); small(g); const prev = works(1), c = t < 0.4 ? prev : [low > 0 ? 0 : null, low > 0 ? 0 : null, null, null, 1];
  puzzle(g, ONE, E, c, { hot: [0, 0, q, q, top * (1 - low)] }); names(g, low, top);
  head(g, 'CAN YOU COLOR', L, 672, 62, { color: C.amber, alpha: q }); head(g, 'THE MIDDLE TWO?', L, 734, 62, { color: C.amber, alpha: q });
  key(g, 1, 1, 1); }
// the four cases, one line each, as they are tried
const ROWS = [['no', 'no'], ['yes', 'no'], ['no', 'yes'], ['yes', 'yes']];
const row = (g, i, a) => { const y = 604 + i * 62, ok = T[i].color !== null; if (a <= 0) return; mono(g, `${ROWS[i][0]} + ${ROWS[i][1]}`, 1440, y, { size: 34, align: 'left', alpha: a }); head(g, ok ? 'WORKS' : 'STUCK', 1740, y, 50, { alpha: a, color: ok ? INK[1] : C.amber }); };
// b3 (voice: "you can't" 0.1, "turn either one" 1.0, "it works" 2.4, "a switch" 4.4, "or" 6.1)
function flip(g, s) { const t = s.lt, i = t < 1.6 ? 0 : t < 2.9 ? 1 : t < 4.1 ? 2 : 3, c = i ? works(i) : [0, 0, 2, 2, 1]; stage(g, OR); small(g); const st = [0, 1.7, 2.9, 4.1][i], f = fade(t, st + 0.25, st + 0.5);
  puzzle(g, ONE, E, c.map((v, j) => (j === 2 || j === 3) && i && f < 0.5 ? null : v), { bad: i ? [] : [[2, 3]], badA: 0.6 + 0.4 * Math.cos(t * 9) ** 2 }); names(g, 1);
  ROWS.forEach((_, j) => row(g, j, j ? fade(t, [0, 1.95, 3.15, 4.35][j], [0, 2.25, 3.45, 4.65][j]) : fade(t, 0.1, 0.4)));
  const o = fade(t, 4.4, 4.8), r = fade(t, 6.05, 6.3), was = 1 - fade(t, 5.7, 5.95); head(g, 'FIVE DOTS =', L, 672, 62, { alpha: o }); head(g, 'ONE SWITCH', L, 734, 62, { alpha: o * was }); head(g, '“OR”', L, 744, 84, { color: C.amber, alpha: r }); }
// b4 (voice: "chain" 0.1, "any logic puzzle" 2.7, "one fast way" 4.3, "them all" 5.9): two switches in a chain, another claim on the map
function chain(g, s) { const t = s.lt, p = fade(t, 0, 0.6), q = fade(t, 4.2, 4.6), n = fade(t, 1.8, 2.3); stage(g, CLAUSE, { to: [652, 606], tie: p }); small(g);
  puzzle(g, TWO, D.chain.edges, D.chain.color.map((c, i) => [0, 1, 5, 8].includes(i) || n > 0.5 ? c : null), { a: p, r: 28, show: t * 2 });
  mono(g, 'must be yes', 1000, 548, { size: 28, align: 'left', alpha: p }); for (const [x, y, k] of [[516, 834, 'right'], [844, 834, 'left'], [1272, 734, 'left']]) mono(g, 'input', x, y, { size: 28, align: k, alpha: p });
  const a = fade(t, 0.5, 0.9) * (1 - q); head(g, 'WORKS IF ANY', R + 90, 632, 62, { alpha: a }); head(g, 'INPUT SAYS YES', R + 90, 694, 62, { alpha: a }); head(g, 'ONE FAST WAY', R + 90, 632, 62, { color: C.amber, alpha: q }); head(g, 'WOULD SOLVE ALL', R + 90, 694, 62, { color: C.amber, alpha: q });
  mono(g, 'coloring: one of Richard Karp’s 21 hard puzzles, 1972', 1824, 826, { size: 26, align: 'right', alpha: fade(t, 2.6, 3.0) }); }
export default { id: 'c1', shots: { b1: [rule], b2: [ask], b3: [flip], b4: [chain] } };
