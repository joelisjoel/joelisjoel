// The public log, hour by hour, and where it stops.
import { D, F, C, SMALL, small, plate, head, say, mono, fade, fmt, seg, lerp, easeInOut, NOTRUTH, BAND, SUB, pt } from './lib.js';
const X0 = 190, X1 = 1730, MID = 624, BW = (X1 - X0) / D.hours.length, top = Math.max(...D.hours.flat()), PX = 62 / top, xh = h => X0 + h * BW, hs = (D.stop - D.from) / 3600;
// The camera steps back, so the whole field stays in view above the log (at Joel's request, Dec 30: the visualization is the hero, not the chart)
const back = (g, p = 1) => { F.draw(g, { cam: F.camMix(F.HOME, SMALL, p), a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); small(g, p); plate(g, 130, 510, 1660, 196, { a: p }); };
function chart(g, upto, a = 1) {
  g.with(c => { c.globalAlpha = a; for (const [i, col, d] of [[0, C.eq, -1], [1, C.neq, 1]]) { c.fillStyle = col; D.hours.forEach((v, h) => { const k = Math.max(0, Math.min(1, upto - h)); if (k > 0 && v[i]) c.fillRect(xh(h) + 1.5, d < 0 ? MID - 2 - v[i] * PX * k : MID + 2, BW - 3, v[i] * PX * k); }); } });
  g.line(X0, MID, X1, MID, { color: '#7b8a84', width: 2, glow: 0, alpha: a });
  for (let d = 0; d <= 3; d++) { const x = xh(d * 24); g.line(x, 524, x, 698, { color: '#3a4540', width: 2, glow: 0, alpha: a }); if (d < 3) mono(g, pt(D.from + d * 86400, { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase(), x + 14, 536, { align: 'left', size: 24, alpha: a }); } }
// b1 (voice: "hour by hour" 2.2, "Blue" 3.1, "red" 4.8, "the last one" 6.1, "2:51" 7.1)
function bars(g, s) { const t = s.lt, u = lerp(0, hs, easeInOut(seg(t, 0.4, 5.8))), q = fade(t, 7.0, 7.4), n = [0, 1].map(i => D.hours.reduce((a, v, h) => a + v[i] * Math.max(0, Math.min(1, u - h + (u >= hs ? 1 : 0))), 0)); back(g, easeInOut(seg(t, 0, 1.2))); chart(g, u >= hs ? D.hours.length : u, fade(t, 0.5, 1.0));
  const x = xh(hs); g.line(x, 540, x, 690, { color: C.amber, width: 5, glow: 0, alpha: q }); mono(g, '2:51 AM', x + 16, 584, { align: 'left', size: 34, color: C.amber, alpha: q });
  head(g, fmt(n[0]), 480, BAND, 120, { color: C.eq }); head(g, fmt(n[1]), 1440, BAND, 120, { color: C.neq }); say(g, 'settled for equal, since Sunday', 480, SUB, { color: C.muted, size: 30 }); say(g, 'settled for not equal, since Sunday', 1440, SUB, { color: C.muted, size: 30 });
  const e = fade(t, 3.4, 3.8); say(g, 'settled = the task got its result', 960, BAND - 24, { color: C.muted, size: 30, alpha: e }); say(g, 'work done, not who is right', 960, BAND + 18, { color: C.muted, size: 30, alpha: e }); }
// b2 (voice: "paused" 2.8, "nothing is lost" 4.7): the notice, in its own words
const [, QUOTE] = /(New tasks and checks are paused while we rebuild, and nothing is lost\.)/.exec(D.notice);
function note(g, s) { const t = s.lt, a = fade(t, 0.1, 0.6), [l1, l2] = [QUOTE.slice(0, 31), QUOTE.slice(32)], x = xh(hs); back(g); chart(g, D.hours.length, 1 - a); g.line(x, 540, x, 690, { color: C.amber, width: 5, glow: 0, alpha: 1 - a });
  if (`${l1} ${l2}` !== QUOTE) throw new Error('b2: the quote no longer splits where the lines break');
  say(g, `“${l1}`, 960, 552, { size: 56, weight: 700, alpha: a }); say(g, `${l2}”`, 960, 618, { size: 56, weight: 700, alpha: a });
  mono(g, 'OpenGoat’s notice, December 29', 960, 680, { size: 28, color: C.amber, alpha: a }); head(g, 'PAUSED', 960, BAND, 120, { color: C.amber, alpha: fade(t, 2.7, 3.1) }); }
export default { id: 'c1', shots: { b1: [bars], b2: [note] } };
