// Its story: what it says, its morning in OpenGoat's log, and the question it helps hold up.
import { D, F, C, W, U, Q, DEPS, NEAR, WEB, odd, sw, ring, floor, plate, head, say, mono, fade, seg, easeOut, easeInOut, lerp, fmt, pt, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const near = (g, o = {}) => { F.draw(g, { cam: NEAR, a: { ...NOTRUTH, links: 0.5, all: 0.6 }, boost: 1.4, ...o }); floor(g); };
const tie = (g, x, y, a) => { const [ux, uy] = F.at(U, NEAR), d = Math.hypot(ux - x, uy - y); g.line(x, y, ux - (ux - x) / d * 40, uy - (uy - y) / d * 40, { color: C.amber, width: 3, glow: 0, alpha: a }); ring(g, U, NEAR, { r: 40 }); };
// b1 (voice: "count" 1.8, "odd" 3.8, "even" 4.3, "flip any switch" 5.9): seven switches, then one flip after another
const P0 = [1, 0, 1, 1, 0, 1, 0], FLIPS = [[5.95, 1], [6.75, 5], [7.55, 0], [8.2, 6]];
function lemma(g, s) {
  const t = s.lt, p = [...P0], x = i => 210 + i * 146, y = 372; near(g); tie(g, 1180, 430, fade(t, 0.1, 0.5)); plate(g, 96, 214, 1084, 452, { edge: C.amber });
  let hot = -1; for (const [at, i] of FLIPS) if (t >= at) { p[i] = 1 - p[i]; hot = t < at + 0.7 ? i : -1; }
  mono(g, 'THE LEMMA', 140, 262, { align: 'left', size: 32, color: C.amber });
  p.forEach((v, i) => { const f = FLIPS.filter(q => q[1] === i && t >= q[0]).at(-1), k = f ? easeOut(seg(t, f[0], f[0] + 0.2)) : 1; sw(g, x(i), y, 112, f ? lerp(1 - v, v, k) : v); if (i === hot) g.line(x(i) - 56, y + 52, x(i) + 56, y + 52, { color: C.fg, width: 5, glow: 0 }); });
  const n = p.reduce((a, b) => a + b, 0), c = fade(t, 1.8, 2.2), o = fade(t, 3.7, 4.1); head(g, `${n} ON`, 400, 548, 150, { alpha: c }); head(g, odd(p) ? 'ODD' : 'EVEN', 880, 548, 150, { color: C.amber, alpha: o });
  head(g, 'FLIP ONE SWITCH, AND THE ANSWER CHANGES', 960, BAND, 88, { alpha: fade(t, 5.9, 6.3) });
}
// b2, b3: Dec 11, 7:15 to 7:45am Pacific, to scale. Amber: held by someone
const E = D.claim.events, T = D.claim.tries, filed = E[0].at, done = T[2][1], T0 = Math.floor(filed / 900) * 900, xt = at => lerp(180, 1740, (at - T0) / 1800), AX = 800;
const hm = at => pt(at, { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
function axis(g, now) {
  g.line(xt(T0), AX, xt(T0 + 1800), AX, { color: '#33413a', width: 8, glow: 0 }); g.line(xt(filed), AX, xt(Math.max(filed, now)), AX, { color: '#7b8a84', width: 8, glow: 0 });
  for (let m = 0; m <= 30; m += 5) { const at = T0 + m * 60; g.line(xt(at), AX + 12, xt(at), AX + 26, { color: C.muted, width: 3, glow: 0 }); say(g, hm(at), xt(at), AX + 48, { size: 28, color: C.muted }); }
  for (const [a, b] of T) if (now > a) g.line(xt(a), AX, xt(Math.min(b, now)), AX, { color: C.amber, width: 24, glow: 0, cap: 'butt' });
}
const status = (g, str, sub, a = 1, col = C.fg) => { plate(g, 96, 270, 1000, 300, { edge: C.amber, a }); head(g, str, 146, 376, str.length > 12 ? 124 : 150, { align: 'left', color: col, alpha: a }); say(g, sub, 146, 500, { align: 'left', size: 42, color: C.muted, alpha: a }); };
const tag = (g, str, at, dy, a, al = 'center') => { g.line(xt(at), AX - 14, xt(at), AX - dy + 18, { color: C.muted, width: 2, glow: 0, alpha: a }); say(g, str, xt(at) + (al === 'left' ? -4 : 0), AX - dy, { size: 30, weight: 700, alpha: a, align: al }); };
const KEYS = [[0.3, filed], [3.7, filed], [4.0, T[0][0]], [4.9, T[0][1]], [5.6, T[1][0] - 1], [5.7, T[1][0]], [6.7, T[1][1]], [7.3, T[1][1]]];
const run = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], easeInOut(seg(t, K[i - 1][0], K[i][0]))); return K.at(-1)[1]; };
function morning(g, s) {
  const t = s.lt, now = run(KEYS, t); near(g); tie(g, 1096, 420, 1);
  const st = t < 3.8 ? ['FILED', 'December 11, 2026, 7:17am Pacific'] : t < 4.9 ? ['PICKED UP', `first try, ${hm(T[0][0])}`] : t < 5.6 ? ['PUT BACK', 'after 65 seconds'] : t < 6.7 ? ['PICKED UP', `second try, ${hm(T[1][0])}`] : ['PUT BACK', 'after 5 seconds'];
  status(g, ...st); axis(g, now); tag(g, 'filed', filed, 52, fade(t, 0.3, 0.7), 'right'); tag(g, 'put back', T[0][1], 52, fade(t, 4.9, 5.2)); tag(g, 'put back', T[1][1], 52, fade(t, 6.7, 7.0), 'left');
}
// b3 (voice: "a proof comes in" 1.2, "22 minutes" 2.3, "Lean" 5.4, "Proved" 6.9)
const LEAN = (() => { const w = D.claim.lean.split(' '), out = ['']; for (const x of w) { if ((out.at(-1) + ' ' + x).length > 54) out.push(x); else out[out.length - 1] = (out.at(-1) + ' ' + x).trim(); } return out; })();
function proof(g, s) {
  const t = s.lt, now = run([[0.1, T[1][1]], [0.4, T[2][0]], [1.8, done]], t), l = fade(t, 4.4, 4.8), v = fade(t, 6.8, 7.0); near(g); tie(g, 1096, 420, 1);
  if (l < 1) status(g, t < 1.8 ? 'PICKED UP' : 'A PROOF COMES IN', t < 1.8 ? `third try, ${hm(T[2][0])}` : `${Math.floor((done - filed) / 60)} minutes after it was filed`, 1 - l);
  axis(g, now); tag(g, 'filed', filed, 52, 1, 'right'); tag(g, 'proof', done, 52, fade(t, 1.8, 2.1));
  if (l > 0) { plate(g, 96, 214, 1084, 452, { edge: C.amber, a: l }); say(g, 'The lemma, as Lean reads it', 140, 262, { align: 'left', size: 34, weight: 700, color: C.muted, alpha: l });
    LEAN.forEach((r, i) => g.text(r, 140, 322 + i * 44, { size: 30, font: 'mono', color: C.fg, align: 'left', alpha: l * (v > 0 ? lerp(1, 0.55, v) : 1) }));
    if (v > 0) { g.with(c => { c.globalAlpha = v; c.fillStyle = C.amber; c.beginPath(); c.roundRect(770, 550, 370, 96, 48); c.fill(); }); head(g, 'PROVED', 955, 601, 72, { color: C.bg, alpha: v }); } }
}
// b4 (voice: "51 other" 0.7, "one open question" 3.6): the open question and every proved claim it rests on
const LIT = new Set([Q, ...DEPS]);
function web(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.2)), cam = F.camMix(NEAR, WEB, p), k = easeInOut(seg(t, 0.7, 3.2)), [qx, qy] = F.at(Q, cam), a = fade(t, 3.5, 3.9);
  F.draw(g, { cam, lit: LIT, dim: lerp(0.6, 0.12, p), side: { '-1': 0.5 }, a: { ...NOTRUTH, links: 0.5 }, boost: 1.6 }); 
  g.with(c => { c.strokeStyle = C.neq; c.lineWidth = 2.2; c.globalAlpha = 0.75; c.beginPath(); DEPS.slice(0, Math.ceil(k * DEPS.length)).forEach(d => { const [x, y] = F.at(d, cam); c.moveTo(x, y); c.lineTo(lerp(x, qx, easeOut(seg(t, 2.4, 3.6))), lerp(y, qy, easeOut(seg(t, 2.4, 3.6)))); }); c.stroke(); });
  floor(g); ring(g, U, cam, { r: lerp(40, 22, p) }); if (a > 0) g.with(c => { c.globalAlpha = a; c.strokeStyle = C.fg; c.lineWidth = 5; c.beginPath(); c.arc(qx, qy, 30, 0, 7); c.stroke(); });
  plate(g, 96, 214, 660, 452, { a, edge: C.neq }); mono(g, 'AN OPEN QUESTION', 140, 262, { align: 'left', size: 32, color: C.neq, alpha: a });
  ['If a rule has a simple', 'formula, how easily can', 'flips change its answer?'].forEach((r, i) => say(g, r, 140, 326 + i * 54, { align: 'left', size: 44, weight: 700, alpha: a }));
  // the same claims, counted out: on the field they stand almost on top of each other
  DEPS.forEach((d, i) => { const x = 156 + (i % 13) * 44, y = 508 + Math.floor(i / 13) * 38, o = fade(t, 3.9 + i * 0.02, 4.1 + i * 0.02); g.dot(x, y, 10, { color: C.neq, glow: 0, alpha: o }); if (d === U && o > 0) g.with(c => { c.globalAlpha = o; c.strokeStyle = C.amber; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke(); }); });
  head(g, `IT RESTS ON ${fmt(DEPS.length)} PROVED LEMMAS`, 960, BAND, 104, { alpha: fade(t, 0.7, 1.1) }); say(g, 'the ring marks ours', 960, SUB, { color: C.amber, alpha: fade(t, 0.7, 1.1) });
}
export default { id: 'c1', shots: { b1: [lemma], b2: [morning], b3: [proof], b4: [web] } };
