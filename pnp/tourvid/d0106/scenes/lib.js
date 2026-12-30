// Jan 6: why Equal's side has so much coloring. A coloring puzzle can act as a switch, and the agents worked through the small ones. data/d0106.json (pipeline/daily_color.py).
// The whole field stays on screen while the puzzle sits under it, tied by a line to its claim.
import { D, F, C, W, H, SMALL, fade, ring, head, mono, clamp, lerp, seg, easeInOut } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const EQ = F.S['-1'], mark = c => { const u = EQ[c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIT = new Set([...D.lit.eq.map(k => F.S['-1'][k]), ...D.lit.ne.map(k => F.S['1'][k])]);
export const OR = mark(D.claims.or), CLAUSE = mark(D.claims.clause), GAD = D.gadgets.map(g => mark({ k: g.k, cat: 'endzone' }));
// Three colors that belong to neither side, each with its letter (as on Dec 31): 0 no, 1 yes, 2 the third
export const INK = ['#f3f5f4', '#3fbf7f', '#a88bff'], LET = ['N', 'Y', '3'];
export function dot(g, x, y, r, c, { a = 1, hot = 0, letter = true } = {}) { if (a <= 0) return; g.with(k => { k.globalAlpha *= a; k.beginPath(); k.arc(x, y, r, 0, 7); k.fillStyle = c == null ? '#18201d' : INK[c]; k.fill(); k.strokeStyle = hot > 0 ? C.amber : c == null ? '#8d9a95' : INK[c]; k.lineWidth = lerp(3, 7, hot); k.stroke(); }); if (c != null && letter) g.text(LET[c], x, y + r * 0.06, { size: r * 1.05, font: 'title', weight: 700, color: '#0b100e', alpha: a }); }
// a puzzle: places, lines, and a color for each dot (null = not colored yet); a line whose two dots match, or that has no color left, is drawn thick in amber
export function puzzle(g, at, edges, col, { a = 1, r = 34, show = 99, hot = [], bad = [], badA = 1 } = {}) {
  edges.forEach(([i, j], n) => { const [x0, y0] = at[i], [x1, y1] = at[j], b = bad.some(([p, q]) => p === i && q === j); g.line(x0, y0, x1, y1, { color: b ? C.amber : '#5d6a65', width: b ? lerp(4, 12, badA) : 4, glow: 0, alpha: a * fade(show, n * 0.2, n * 0.2 + 0.3) }); });
  at.forEach(([x, y], i) => dot(g, x, y, r, col[i], { a, hot: hot[i] ?? 0 }));
}
// the switch: 0 and 1 the inputs, 2 and 3 the middle, 4 the top. The chain: 0 1 5 the inputs, 2 3 6 7 the middles, 4 the first one's top, 8 the top
export const ONE = [[770, 816], [1150, 816], [880, 706], [1040, 706], [960, 586]];
export const TWO = [[560, 830], [800, 830], [600, 730], [760, 730], [680, 630], [1230, 730], [800, 610], [1010, 640], [960, 560]];
export function stage(g, u, { a = 1, tie = 1, to = [921, 572] } = {}) {
  F.draw(g, { cam: SMALL, a: { truth: 0, links: 1.6 }, boost: 1.5 }); if (a <= 0) return;
  const [x, y] = ring(g, u, SMALL, { r: 22, a }), d = Math.hypot(to[0] - x, to[1] - y); if (tie > 0) g.line(x + (to[0] - x) * 22 / d, y + (to[1] - y) * 22 / d, x + (to[0] - x) * tie, y + (to[1] - y) * tie, { color: C.amber, width: 4, glow: 0, alpha: a * 0.9 });
}
// the gadgets, each drawn with its two ends left and right. The dots between take the places that cross the fewest lines
const SPOTS = { 2: [], 3: [[0.5, 0]], 4: [[0.5, 0], [0.5, 1]], 5: [[0.5, 0], [0.26, 1], [0.74, 1]] }, ENDS = [[0, 0.44], [1, 0.44]];
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const cross = (p, q, r, s) => { const o = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); return o(p, q, r) * o(p, q, s) < 0 && o(r, s, p) * o(r, s, q) < 0; };
const place = G => { let best; for (const p of perms(SPOTS[G.n])) { const at = [...ENDS, ...p]; let n = 0; G.edges.forEach(([a, b], i) => G.edges.slice(i + 1).forEach(([c, d]) => { if (new Set([a, b, c, d]).size === 4 && cross(at[a], at[b], at[c], at[d])) n++; })); if (!best || n < best[0]) best = [n, at]; } return best[1]; };
// the piece we found no claim for starts the last row of its group, next to its label
const KINDS = [['match', 2], ['differ', 8], ['either', 6], ['none', 3]], CW = 84, RH = 64, GAP = 44, X0 = 96, Y0 = 610; export const GROUPS = []; let x = X0;
for (const [kind, cols] of KINDS) { const L = [...D.gadgets.filter(q => q.kind === kind), ...D.missing.filter(q => q.kind === kind).map(q => ({ ...q, gone: true }))].map((q, i, all) => all.some(v => v.gone) ? (i < 9 ? q : i === 9 ? all.at(-1) : all[i - 1]) : q).map((q, i) => ({ ...q, at: place(q), x: x + (i % cols) * CW, y: Y0 + Math.floor(i / cols) * RH })); GROUPS.push({ kind, n: L.filter(q => !q.gone).length, L, x0: x, x1: x + cols * CW }); x += cols * CW + GAP; }
if (GROUPS.reduce((n, q) => n + q.L.length, 0) !== D.full || x - GAP > 1824.5) throw new Error('the gadgets');
export function gadget(g, q, { a = 1 } = {}) {
  const w = CW - 34, h = RH - 26, p = q.at.map(([u, v]) => [q.x + 17 + u * w, q.y + 13 + v * h]), dead = q.kind === 'none';
  if (q.gone) g.with(k => { k.globalAlpha *= a; k.setLineDash([6, 5]); k.strokeStyle = C.amber; k.lineWidth = 2.5; k.beginPath(); k.roundRect(q.x + 3, q.y + 1, CW - 6, RH - 4, 8); k.stroke(); });
  for (const [i, j] of q.edges) g.line(...p[i], ...p[j], { color: dead ? '#59635f' : '#8d9a95', width: 2.4, glow: 0, alpha: a });
  p.forEach(([u, v], i) => { const end = i < 2, r = end ? 9 : 5; g.with(k => { k.globalAlpha *= a; k.beginPath(); k.arc(u, v, r, 0, 7); k.fillStyle = dead ? '#0c100f' : !end ? '#c4ccc8' : i === 0 || q.kind !== 'differ' ? INK[1] : INK[0]; k.fill(); if (dead) { k.strokeStyle = '#8d9a95'; k.lineWidth = 2; k.stroke(); }
    if (end && i === 1 && q.kind === 'either') { k.beginPath(); k.arc(u, v, r, -Math.PI / 2, Math.PI / 2); k.fillStyle = INK[0]; k.fill(); } }); });
}
