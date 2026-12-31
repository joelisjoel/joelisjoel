// Jan 8: a magic helper, the hide-and-seek game and two made-up worlds. data/d0108.json (pipeline/daily_helper.py).
// The whole field stays on screen; the boxes sit under it. Grey = closed, dark = opened and empty, amber = the prize.
import { D, F, C, SMALL, NOTRUTH, small, fade, head, mono, lerp, W } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = { '-1': F.S['-1'], 1: F.S['1'] }; export const mark = c => { const u = S[c.side][c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIST = [...D.lit['-1'].map(k => S['-1'][k]), ...D.lit['1'].map(k => S['1'][k])], LIT = new Set(LIST), A = D.claims;
export const SHUT = '#4f5e59', OPEN = '#0b0f0e', EDGE = '#7f8d88';
const N = D.game.boxes, B = 82, P = 98, X0 = W / 2 - (N * P - (P - B)) / 2, Y = 556; export const name = i => i.toString(2).padStart(4, '0'), bx = i => X0 + i * P + B / 2, BY = Y;
if (N !== 16 || D.game.looks.includes(D.game.hide)) throw new Error('the game');
// open[i] = 0..1 how far box i is open; prize = [box, 0..1]; hot = [box, 0..1] its name lit
export function boxes(g, { a = 1, open = {}, prize = [0, 0], hot = [0, 0], from = 1 } = {}) {
  for (let i = 0; i < N; i++) { const v = a * Math.min(1, Math.max(0, from * N - i)); if (v <= 0) continue; const o = open[i] ?? 0, x = X0 + i * P, z = prize[0] === i ? prize[1] : 0;
    g.with(c => { c.globalAlpha *= v; c.fillStyle = SHUT; c.fillRect(x, Y, B, B); if (o > 0) { c.globalAlpha = v * o; c.fillStyle = OPEN; c.fillRect(x, Y, B, B); } c.globalAlpha = v; c.strokeStyle = EDGE; c.lineWidth = 3; c.strokeRect(x + 1.5, Y + 1.5, B - 3, B - 3); if (z > 0) { c.globalAlpha = v * z; c.fillStyle = C.amber; c.fillRect(x + 22, Y + 22, B - 44, B - 44); } });
    const h = hot[0] === i ? hot[1] : 0; mono(g, name(i), x + B / 2, Y + B + 30, { size: 30, color: C.muted, alpha: v * (1 - h) }); if (h > 0) mono(g, name(i), x + B / 2, Y + B + 30, { size: 30, color: C.amber, alpha: v * h }); }
}
export const stage = (g, { dim = 0.5, a = 1 } = {}) => { F.draw(g, { cam: SMALL, lit: LIT, dim, a: { ...NOTRUTH, links: 1.2 }, boost: 1.5 }); small(g); };
