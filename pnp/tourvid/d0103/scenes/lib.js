// Jan 3: one claim on the field, from filed to proved. data/d0103.json (pipeline/daily_claim.py). The field stays in view: whatever explains it sits under it.
import { D, F, C, W, H, plate, ring, top, clamp, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = F.S[D.side]; export const U = S[D.claim.k], Q = S[D.question.k], DEPS = D.question.deps.map(k => S[k]);
if (U.fcat !== 'endzone' || Q.fcat !== 'field' || !DEPS.includes(U)) throw new Error('the field and the task page disagree');
export const DONE = new Set(['-1', '1'].flatMap(s => F.S[s].filter(u => u.fcat === 'endzone' || u.fcat === 'stands')));
if (DONE.size !== D.results.eq + D.results.ne) throw new Error('the field and the count of results disagree');
const view = (u, sx, sy, z) => ({ x: u.x - (sx - W / 2) / z, y: u.y - (sy - H / 2) / z, z });   // the camera that puts a claim at a point on screen
export const NEAR = view(U, 960, 430, 2.7);                              // the claim in the middle of a full-height field
export const TALL = view(U, 960, 345, 2.7), LOW = 604;                   // the same, a little higher: the field stays the main picture above LOW, with a slim row under it
export const STRIP = view(U, 960, 300, 2.7), EDGE = 500;                 // higher still, only for the circuit and its gates (c1, c2)
export const WEB = view(Q, 560, 330, 2.0);                               // the open question on the left, the claims it rests on at the right
export const under = (g, y, a = 1) => plate(g, 0, y, W, H - y, { fill: C.bg, a });
export const tie = (g, a = 1, r = 40, cam = STRIP, edge = EDGE) => { const [x, y] = ring(g, U, cam, { r }); g.line(x, y + r, x, edge + 26, { color: C.amber, width: 3, glow: 0, alpha: a }); };   // from the claim down to what explains it
export const odd = p => p.reduce((a, b) => a + b, 0) % 2 === 1;
export function sw(g, x, y, w, on, { a = 1 } = {}) {                    // one switch, w wide; on 0..1 while it moves
  const h = w * 0.54, k = clamp(on), kx = lerp(x - w / 2 + h / 2, x + w / 2 - h / 2, k);
  g.with(c => { c.globalAlpha *= a; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = k > 0.5 ? C.amber : '#1c2421'; c.fill(); c.strokeStyle = k > 0.5 ? C.amber : '#5d6a65'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.arc(kx, y, h * 0.34, 0, 7); c.fillStyle = k > 0.5 ? C.bg : '#8d9a95'; c.fill(); });
}
