// Where it stands: what experts expect, what the agents have logged, and where to go next.
import { W, C, seg, easeOut, easeInOut, clamp, lerp, fade, ground, ST, M, TWO, US, TITLES, NV, LEFT, fit, to, states, three, mark, box, ring, tick, head, say, fmt, idx, day } from './lib.js';

const POLL = TWO.poll;   // Gasarch's 2019 poll (RESEARCH.md F2.1)
function poll(g, s) {
  const t = s.lt, C0 = 16, P = 66, x0 = 780, y0 = 196, n = POLL.n * easeInOut(seg(t, 0.1, 2.6));
  ground(g, { grid: 0.25 });
  for (let i = 0; i < POLL.n; i++) { const a = clamp(n - i); if (a <= 0) continue; g.dot(x0 + (i % C0) * P, y0 + Math.floor(i / C0) * P, 25 * easeOut(a), { color: i < POLL.ne ? C.neq : C.eq, glow: 0 }); }
  g.text(`${Math.round(100 * POLL.ne / POLL.n)}%`, 96, 330, { size: 300, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 2.8, 3.2) });
  say(g, 'said not equal', 104, 500, { size: 48, color: C.fg, alpha: fade(t, 2.8, 3.2) });
  const l = (y, col, str, a) => { g.dot(120, y, 18, { color: col, glow: 0, alpha: a }); say(g, str, 156, y + 2, { size: 38, color: C.fg, alpha: a }); };
  l(610, C.neq, `${POLL.ne} not equal`, fade(t, 0.6, 1.0)); l(668, C.eq, `${POLL.eq} equal`, fade(t, 2.4, 2.8));
  say(g, 'One dot is one person who answered', 772, 786, { size: 38, alpha: fade(t, 0.3, 0.7) }); say(g, 'William Gasarch\'s poll, published in 2019', 772, 838, { size: 38, alpha: fade(t, 0.3, 0.7) });
}
// d2: OpenGoat's record, one dot for 100 lemmas, in order of status; beside it, the field meant for an answer
const PER = 100, now = TWO.record, N = Math.round(now.lemmas / PER), CK = Math.round(now.checked / PER), RF = Math.round(now.refuted / PER);
if (TWO.breakthrough) throw new Error('the breakthrough field is not empty');
function agents(g, s) {
  const t = s.lt, cols = 94, P = 11.6, x0 = 104, y0 = 330, p = lerp(0.01, 1, easeInOut(seg(t, 0, 5.6))), n = N * p;
  ground(g, { grid: 0.25 });
  head(g, 'OPENGOAT\'S AI AGENTS', 96, 176, 84);
  g.text(fmt(now.lemmas * p), 96, 264, { size: 84, font: 'title', weight: 700, color: C.amber, align: 'left' });
  say(g, `small steps (lemmas) on record, ${day(TWO.at)}`, 420, 268, { size: 36, color: C.fg });
  g.with(c => { for (const [a, b, col] of [[0, CK, C.tru], [CK, CK + RF, C.refuted], [CK + RF, N, '#5b6963']]) { c.fillStyle = col; c.beginPath(); for (let i = a; i < Math.min(b, n); i++) { const x = x0 + (i % cols) * P, y = y0 + Math.floor(i / cols) * P; c.moveTo(x + 4.3, y); c.arc(x, y, 4.3, 0, 7); } c.fill(); } });
  let kx = 104; const ka = fade(t, 0, 0.4);
  for (const [str, col] of [[`${fmt(now.checked)} checked`, C.tru], [`${fmt(now.refuted)} shown false`, C.refuted], ['the rest: not settled', '#7c8b84']]) { g.dot(kx, 868, 10, { color: col, glow: 0, alpha: ka }); kx += 24 + g.text(str, kx + 22, 870, { size: 30, font: 'sans', color: C.fg, align: 'left', alpha: ka }) + 40; }
  say(g, '1 dot = 100 lemmas', 1180, 870, { size: 30, alpha: ka });
  const a = fade(t, 7.4, 7.9), bx = 1300;
  g.line(1216, 580, lerp(1216, bx - 16, easeOut(seg(t, 7.2, 7.8))), 580, { color: C.amber, width: 5, glow: 0, alpha: a });
  box(g, bx, 400, 524, 300, 18, { stroke: C.amber, width: 5, dash: [18, 14], a });
  g.text('EMPTY', bx + 262, 520, { size: 150, font: 'title', weight: 700, color: C.amber, alpha: a });
  say(g, 'their record\'s field for', bx + 262, 616, { size: 34, align: 'center', alpha: a }); say(g, 'a breakthrough', bx + 262, 660, { size: 34, align: 'center', alpha: a });
}
// e1: back to the map, and on to the tour
function onward(g, s) {
  const t = s.lt, v = fit(US, 96, 112, 1000, 560), q = 1 + 0.05 * Math.sin(t * 2.4);
  ground(g, { grid: 0.25 });
  states(g, v, i => three(i)); mark(g, v, NV.v, '?', 96 * q); mark(g, v, idx('West Virginia'), '?', 42 * q);
  tick(g, 134, 742, 58, { color: C.fg, w: 11, p: easeOut(seg(t, 0.4, 0.9)) }); head(g, 'EASY TO CHECK', 196, 746, 76, { alpha: fade(t, 0.3, 0.7) });
  g.text('?', 134, 846, { size: 92, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 1.5, 1.9) }); head(g, 'EASY TO FIND', 196, 846, 76, { alpha: fade(t, 1.5, 1.9) });
  g.text('OPEN', 720, 798, { size: 150, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 2.3, 2.7), spacing: 4 });
  const h = fade(t, 3.6, 4.0); head(g, 'THE TOUR', 1200, 190, 84, { alpha: h });
  TITLES.forEach((n, k) => { const a = fade(t, 4.0 + k * 0.22, 4.3 + k * 0.22), y = 288 + k * 74; g.text(String(k), 1200, y, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a }); say(g, n, 1256, y + 2, { size: 42, weight: 700, color: C.fg, alpha: a }); });
  say(g, 'joelisjoel.org/pnp', 1200, 834, { size: 44, weight: 700, color: C.amber, alpha: fade(t, 5.8, 6.2) });
}
export default { id: 'c3', shots: { d1: [poll], d2: [agents], e1: [onward] } };
