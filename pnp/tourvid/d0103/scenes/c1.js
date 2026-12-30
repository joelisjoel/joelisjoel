// Its story: what it says, its morning in OpenGoat's log, and the question it helps hold up.
import { D, F, C, W, U, Q, DEPS, NEAR, TALL, LOW, WEB, odd, sw, ring, leader, under, tie, top, floor, plate, head, say, mono, fade, seg, easeOut, easeInOut, lerp, fmt, pt, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const near = (g, p = 1) => { F.draw(g, { cam: p < 1 ? F.camMix(NEAR, TALL, p) : TALL, a: { ...NOTRUTH, links: 0.6, all: 0.8 }, boost: 1.4 }); under(g, lerp(CUT, LOW, p)); top(g); }, hang = (g, a = 1) => tie(g, a, 40, TALL, LOW);
// b1 (voice: "count" 1.8, "odd" 3.8, "even" 4.3, "flip any switch" 5.9): seven switches, then one flip after another
const P0 = [1, 0, 1, 1, 0, 1, 0], FLIPS = [[5.95, 1], [6.75, 5], [7.55, 0], [8.2, 6]];
function lemma(g, s) {
  const t = s.lt, q = easeInOut(seg(t, 0, 0.7)), k0 = fade(t, 0.4, 0.8), p = [...P0], x = i => 960 + (i - 3) * 156, y = 690; near(g, q); if (q < 1) ring(g, U, F.camMix(NEAR, TALL, q), { r: 40 }); else hang(g, k0);
  let hot = -1; for (const [at, i] of FLIPS) if (t >= at) { p[i] = 1 - p[i]; hot = t < at + 0.7 ? i : -1; }
  p.forEach((v, i) => { const f = FLIPS.filter(q => q[1] === i && t >= q[0]).at(-1), k = f ? easeOut(seg(t, f[0], f[0] + 0.2)) : 1; sw(g, x(i), y, 120, f ? lerp(1 - v, v, k) : v, { a: k0 }); if (i === hot) g.line(x(i) - 58, y + 52, x(i) + 58, y + 52, { color: C.fg, width: 5, glow: 0 }); });
  const n = p.reduce((a, b) => a + b, 0), c = fade(t, 1.8, 2.2), o = fade(t, 3.7, 4.1); head(g, `${n} ON`, 236, y, 112, { alpha: c }); head(g, odd(p) ? 'ODD' : 'EVEN', 1684, y, 112, { color: C.amber, alpha: o });
  head(g, 'FLIP ANY SWITCH, AND THE ANSWER CHANGES', 960, 812, 80, { alpha: fade(t, 5.9, 6.3) });
}
// b2, b3: Dec 11, 7:15 to 7:45am Pacific, to scale. Amber: held by someone
const E = D.claim.events, T = D.claim.tries, filed = E[0].at, done = T[2][1], T0 = Math.floor(filed / 900) * 900, xt = at => lerp(180, 1740, (at - T0) / 1800), AX = 798;
const hm = at => pt(at, { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
const axis = (g, now, a = 1) => a > 0 && g.with(c => { c.globalAlpha *= a; ticks(g, now); });
function ticks(g, now) {
  g.line(xt(T0), AX, xt(T0 + 1800), AX, { color: '#33413a', width: 8, glow: 0 }); g.line(xt(filed), AX, xt(Math.max(filed, now)), AX, { color: '#7b8a84', width: 8, glow: 0 });
  for (let m = 0; m <= 30; m += 5) { const at = T0 + m * 60; g.line(xt(at), AX + 12, xt(at), AX + 26, { color: C.muted, width: 3, glow: 0 }); say(g, hm(at), xt(at), AX + 50, { size: 28, color: C.muted }); }
  for (const [a, b] of T) if (now > a) g.line(xt(a), AX, xt(Math.min(b, now)), AX, { color: C.amber, width: 24, glow: 0, cap: 'butt' });
}
const status = (g, str, sub, a = 1, col = C.fg) => { head(g, str, 178, 676, 92, { color: col, alpha: a, align: 'left' }); say(g, sub, 1742, 682, { size: 36, color: C.muted, alpha: a, align: 'right' }); };
const tag = (g, str, at, dy, a, al = 'center') => { g.line(xt(at), AX - 14, xt(at), AX - dy + 18, { color: C.muted, width: 2, glow: 0, alpha: a }); say(g, str, xt(at) + (al === 'left' ? -4 : 0), AX - dy, { size: 30, weight: 700, alpha: a, align: al }); };
const KEYS = [[0.3, filed], [3.7, filed], [4.0, T[0][0]], [4.9, T[0][1]], [5.6, T[1][0] - 1], [5.7, T[1][0]], [6.7, T[1][1]], [7.3, T[1][1]]];
const run = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], easeInOut(seg(t, K[i - 1][0], K[i][0]))); return K.at(-1)[1]; };
function morning(g, s) {
  const t = s.lt, now = run(KEYS, t); near(g); hang(g);
  const st = t < 3.8 ? ['FILED', 'December 11, 2026, 7:17am Pacific'] : t < 4.9 ? ['PICKED UP', `first try, ${hm(T[0][0])}`] : t < 5.6 ? ['PUT BACK', 'after 65 seconds'] : t < 6.7 ? ['PICKED UP', `second try, ${hm(T[1][0])}`] : ['PUT BACK', 'after 5 seconds'];
  status(g, ...st); axis(g, now); tag(g, 'filed', filed, 52, fade(t, 0.3, 0.7), 'right'); tag(g, 'put back', T[0][1], 52, fade(t, 4.9, 5.2)); tag(g, 'put back', T[1][1], 52, fade(t, 6.7, 7.0), 'left');
}
// b3 (voice: "a proof comes in" 1.2, "22 minutes" 2.3, "Lean" 5.4, "Proved" 6.9)
const LEAN = (() => { const w = D.claim.lean.split(' '), out = ['']; for (const x of w) { if ((out.at(-1) + ' ' + x).length > 66) out.push(x); else out[out.length - 1] = (out.at(-1) + ' ' + x).trim(); } return out; })();
function proof(g, s) {
  const t = s.lt, now = run([[0.1, T[1][1]], [0.4, T[2][0]], [1.8, done]], t), l = fade(t, 4.4, 4.8), v = fade(t, 6.8, 7.0), r = 1 - fade(t, 4.1, 4.4); near(g); hang(g);
  if (l < 1) status(g, t < 1.8 ? 'PICKED UP' : 'A PROOF COMES IN', t < 1.8 ? `third try, ${hm(T[2][0])}` : `${Math.floor((done - filed) / 60)} minutes after it was filed`, r);
  axis(g, now, r); tag(g, 'filed', filed, 52, r, 'right'); tag(g, 'proof', done, 52, fade(t, 1.8, 2.1) * r);
  if (l > 0) { say(g, 'The lemma, as Lean reads it', 960, 664, { size: 34, weight: 700, color: C.muted, alpha: l }); LEAN.forEach((r, i) => g.text(r, 960, 722 + i * 46, { size: 34, font: 'mono', color: C.fg, alpha: l })); }
  if (v > 0) { const [x, y] = F.at(U, TALL); g.line(x + 40, y, x + 96, y, { color: C.amber, width: 4, glow: 0, alpha: v }); g.with(c => { c.globalAlpha = v; c.fillStyle = C.amber; c.beginPath(); c.roundRect(x + 96, y - 48, 330, 96, 48); c.fill(); }); head(g, 'PROVED', x + 261, y + 3, 72, { color: C.bg, alpha: v }); }
}
// b4 (voice: "51 other" 0.7, "holding up" 2.9, "one open question" 3.6): the open question and every proved claim it rests on, pulled out of their stack to be counted
const LIT = new Set([Q, ...DEPS]), ROW = [...DEPS].sort((a, b) => a.y - b.y || a.x - b.x), CX = 1180, CY = i => 142 + i * 10.4;
function web(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.2)), cam = F.camMix(TALL, WEB, p), k = easeInOut(seg(t, 1.0, 2.6)), h = easeInOut(seg(t, 2.6, 3.8)), a = fade(t, 3.5, 3.9);
  F.draw(g, { cam, lit: LIT, dim: lerp(0.8, 0.3, p), a: { ...NOTRUTH, links: 0.5 }, boost: 1.6 }); under(g, lerp(LOW, CUT, p)); top(g); const [qx, qy] = F.at(Q, cam);
  if (k > 0) ROW.forEach((d, i) => { const [x, y] = F.at(d, cam), X = lerp(x, CX, k), Y = lerp(y, CY(i), k), me = d === U, col = me ? C.amber : C.neq; g.line(x, y, X, Y, { color: col, width: me ? 3 : 1.5, glow: 0, alpha: 0.5 }); if (h > 0) g.line(X, Y, lerp(X, qx, h), lerp(Y, qy, h), { color: col, width: me ? 3 : 1.5, glow: 0, alpha: 0.6 }); g.dot(X, Y, me ? 7 : 4.4, { color: col, glow: 0 }); });
  ring(g, U, cam, { r: lerp(40, 22, p) }); if (a > 0) { ring(g, Q, cam, { r: 32, a, color: C.fg }); const y = qy + 128; plate(g, 116, y - 44, 660, 156, { a, fill: 'rgba(9,12,11,0.9)' }); head(g, 'ONE OPEN QUESTION', 140, y, 56, { align: 'left', alpha: a }); say(g, 'If a rule has a simple formula, how', 140, y + 48, { align: 'left', size: 32, alpha: a }); say(g, 'easily can flips change its answer?', 140, y + 88, { align: 'left', size: 32, alpha: a }); }
  head(g, `IT RESTS ON ${fmt(DEPS.length)} PROVED LEMMAS`, 960, BAND, 104, { alpha: fade(t, 0.7, 1.1) }); say(g, `${DEPS.length - 1} others, and ours in amber`, 960, SUB, { color: C.amber, alpha: fade(t, 0.7, 1.1) });
}
export default { id: 'c1', shots: { b1: [lemma], b2: [morning], b3: [proof], b4: [web] } };
