// Jan 5: one puzzle proved on both sides of the map, and every claim that names a work both sides use. data/d0105.json (pipeline/daily_same.py).
// The whole field stays on screen while the puzzle sits under it, tied by a line to each of its two marks.
import { D, F, C, W, H, SMALL, fade, plate, ring, head, mono, clamp, lerp, seg, easeInOut } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const P = D.puzzle, mark = (s, c) => { const u = F.S[s][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const EQ = mark('-1', P.eq.floor), NE = mark('1', P.ne.floor);
export const LIT = new Set([...D.lit.eq.map(k => F.S['-1'][k]), ...D.lit.ne.map(k => F.S['1'][k])]);
const view = (u, sx, sy, z) => ({ x: u.x - (sx - W / 2) / z, y: u.y - (sy - H / 2) / z, z });   // the camera that puts a claim at a point on screen
export const NEARNE = view(NE, 1240, 400, 2.3), NEAREQ = view(EQ, 680, 400, 2.3);
// the pyramid: stone (r, c) is c-th from the left in row r from the bottom
const R = D.rows, PX = 96, PY = 84, Y0 = 826; export const STONES = []; for (let r = 0; r < R; r++) for (let c = 0; c < R - r; c++) STONES.push([r, c]);
if (STONES.length !== D.stones) throw new Error('stones');
export const spot = (r, c, x = 960) => [x + (c - (R - 1 - r) / 2) * PX, Y0 - r * PY];
export const key = (r, c) => `${r},${c}`;
// after n moves of the shortest play: which stones hold pebbles, the count, and the most so far
export const states = (() => { const on = new Set(), out = [{ on: new Set(), now: 0, most: 0 }]; for (const [r, c] of D.play) { const k = key(r, c); if (on.has(k)) on.delete(k); else { if (r && !(on.has(key(r - 1, c)) && on.has(key(r - 1, c + 1)))) throw new Error('an illegal move'); on.add(k); } out.push({ on: new Set(on), now: on.size, most: Math.max(out.at(-1).most, on.size) }); } return out; })();
if (states.at(-1).most !== D.fewest || !states.at(-1).on.has(key(R - 1, 0))) throw new Error('the play');
// n: how many moves have been made (a fraction = the next one on its way)
export function pyramid(g, { a = 1, n = 0, show = 99, hot = null, pebbles = null, x = 960 } = {}) {
  if (a <= 0) return; const S = states[Math.min(Math.floor(n), D.play.length)], mv = D.play[Math.floor(n)], f = easeInOut(clamp((n - Math.floor(n)) / 0.6));
  for (const [r, c] of STONES) if (r) for (const d of [0, 1]) { const [x0, y0] = spot(r, c, x), [x1, y1] = spot(r - 1, c + d, x), L = Math.hypot(x1 - x0, y1 - y0), k = 34 / L, v = fade(show, r * 0.35, r * 0.35 + 0.3); g.line(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, x1 - (x1 - x0) * k, y1 - (y1 - y0) * k, { color: '#5d6a65', width: 3, glow: 0, alpha: a * v }); }
  for (const [r, c] of STONES) { const [px, py] = spot(r, c, x), k = key(r, c), v = a * fade(show, r * 0.35, r * 0.35 + 0.3), h = hot ? hot(r, c) : 0; if (v <= 0) continue;
    const held = pebbles ? pebbles(r, c) : mv && key(...mv) === k ? (S.on.has(k) ? 1 - f : f) : S.on.has(k) ? 1 : 0;
    g.with(q => { q.globalAlpha = v; q.beginPath(); q.arc(px, py, 34, 0, 7); q.fillStyle = '#18201d'; q.fill(); q.strokeStyle = h > 0 ? C.fg : '#8d9a95'; q.lineWidth = lerp(3, 6, h); q.stroke();
      if (held > 0) { q.globalAlpha = v * Math.min(1, held * 1.6); q.beginPath(); q.arc(px, py - (1 - held) * 26, 23, 0, 7); q.fillStyle = C.amber; q.fill(); } }); }
}
// the field from further back, both marks ringed, and a line from each down to the puzzle
export function stage(g, { a = 1, tie = 1, all = 1 } = {}) {
  F.draw(g, { cam: SMALL, a: { truth: 0, links: 1.6, all }, boost: 1.5 }); if (a <= 0) return;
  for (const [u, s] of [[EQ, -1], [NE, 1]]) { const [x, y] = ring(g, u, SMALL, { r: 22, a }), to = [960 + s * 42, 566], d = Math.hypot(to[0] - x, to[1] - y), p = tie; if (p > 0) g.line(x + (to[0] - x) * 22 / d, y + (to[1] - y) * 22 / d, x + (to[0] - x) * p, y + (to[1] - y) * p, { color: C.amber, width: 4, glow: 0, alpha: a * 0.9 }); }
}
export const count = (g, x, n, label, { a = 1, color = C.fg } = {}) => { head(g, String(n), x, 700, 170, { alpha: a, color }); mono(g, label, x, 806, { size: 30, alpha: a }); };
