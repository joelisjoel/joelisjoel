// Dec 30: one claim on the field, from filed to proved. data/d1230.json (pipeline/daily_claim.py).
import { D, F, C, W, clamp, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = F.S[D.side]; export const U = S[D.claim.k], Q = S[D.question.k], DEPS = D.question.deps.map(k => S[k]);
if (U.fcat !== 'endzone' || Q.fcat !== 'field' || !DEPS.includes(U)) throw new Error('the field and the task page disagree');
export const NEAR = { x: 1408, y: 463, z: 2.6 };                        // the claim, on the right third of the frame
export const WEB = { x: 1330, y: 400, z: 2.2 };                         // the open question and the proved claims it rests on
export const odd = p => p.reduce((a, b) => a + b, 0) % 2 === 1;
export function sw(g, x, y, w, on, { a = 1 } = {}) {                    // one switch, w wide; on 0..1 while it moves
  const h = w * 0.54, k = clamp(on), kx = lerp(x - w / 2 + h / 2, x + w / 2 - h / 2, k);
  g.with(c => { c.globalAlpha *= a; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = k > 0.5 ? C.amber : '#1c2421'; c.fill(); c.strokeStyle = k > 0.5 ? C.amber : '#5d6a65'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.arc(kx, y, h * 0.34, 0, 7); c.fillStyle = k > 0.5 ? C.bg : '#8d9a95'; c.fill(); });
}
