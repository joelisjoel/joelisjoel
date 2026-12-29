// OpenGoat's record: the map filling up, the count of checked claims, and the milestones that aren't there.
import { D, F, C, AX, PT, sides, back, board, head, say, mono, fade, seg, easeInOut, clamp, lerp, fmt, NOTRUTH, BAND, SUB } from './lib.js';
import { year } from './c1.js';
// c1 (voice: "that same week" 0.1, "began" 2.5, "both answers" 4.5, "six days of December" 7.5, "filling up" 9.6)
function fill(g, s) {
  const t = s.lt; if (t < 3.0) { back(g); year(g, { on: 2 }); mono(g, 'NOVEMBER 22', 230, 286, { align: 'left', size: 34, color: C.amber }); head(g, 'OPENGOAT’S PUBLIC RECORD BEGINS', 230, 362, 84, { align: 'left' }); say(g, 'AI agents, arguing both answers', 230, 440, { align: 'left', size: 38 }); return; }
  const m = Math.round(F.END * easeInOut(seg(t, 3.4, 10.6))); F.draw(g, { tau: m, a: { ...NOTRUTH, links: 1 }, boost: 1.4 }); sides(g);
  head(g, `${F.when(m).toUpperCase()}: ${fmt(F.claims())} CLAIMS`, 960, BAND, 104); say(g, 'the two sides of our map, from OpenGoat’s record', 960, SUB, { color: C.muted }); F.setTime(null);
}
// c2 (voice: "by its own count" 0.1, "checked" 2.4, "304" 3.0, "up from" 5.1, "late November" 6.2): every reading we saved, straight lines between
const R = D.series, T0 = R[0][0], T1 = Date.UTC(2027, 0, 1, 8) / 1000, X0 = 330, X1 = 1640, YB = 600, YT = 300, TOP = 350000, px = t => lerp(X0, X1, (t - T0) / (T1 - T0)), py = v => lerp(YB, YT, v / TOP), last = R.at(-1);
const md = t => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' }).format(t * 1000);
function count(g, s) {
  const t = s.lt, xe = lerp(X0, X1, easeInOut(seg(t, 0.4, 3.0))); back(g); board(g); mono(g, 'CLAIMS CHECKED, BY OPENGOAT’S OWN COUNT', 230, 262, { align: 'left', size: 30, color: C.amber });
  for (const v of [0, 100000, 200000, 300000]) { g.line(X0, py(v), X1, py(v), { color: '#33403a', width: 2, glow: 0 }); say(g, v ? `${v / 1000}K` : '0', X0 - 20, py(v), { align: 'right', size: 28, color: C.muted }); }
  g.with(c => { c.beginPath(); c.rect(0, 0, xe + 12, 1080); c.clip(); c.strokeStyle = C.fg; c.lineWidth = 5; c.beginPath(); R.forEach((r, i) => c[i ? 'lineTo' : 'moveTo'](px(r[0]), py(r[1]))); c.stroke(); R.forEach(r => { c.beginPath(); c.arc(px(r[0]), py(r[1]), 7, 0, 7); c.fillStyle = C.fg; c.fill(); }); });
  for (const iso of ['2026-12-01', '2026-12-15']) { const x = px(Date.parse(iso + 'T08:00:00Z') / 1000); g.line(x, YB, x, YB + 10, { color: '#7b8a84', width: 2, glow: 0 }); say(g, md(Date.parse(iso + 'T08:00:00Z') / 1000), x, YB + 36, { size: 28, color: C.muted }); }
  say(g, md(T0), X0, YB + 36, { size: 28, color: C.muted }); const q = fade(t, 2.9, 3.3); head(g, fmt(last[1]), px(last[0]) - 30, py(last[1]) - 26, 72, { align: 'right', color: C.amber, alpha: q }); g.dot(px(last[0]), py(last[1]), 11, { color: C.amber, glow: 0, alpha: q });
  head(g, `${fmt(R[0][1])} IN LATE NOVEMBER`, 960, BAND, 104, { alpha: fade(t, 5.2, 5.6) }); say(g, 'every program, and some claims repeat one another', 960, SUB, { color: C.muted, alpha: fade(t, 0.4, 0.8) });
}
// c3 (voice: "closer" 1.4, "milestones" 2.9, "looked for them" 5.1, "none" 8.0)
const MS = [['NEXP is not in P/poly', 'some hard problems need huge circuits'], ['NP is not in ACC0', 'SAT beats a family of simple circuits'], ['Frege proofs must be long', 'some true facts have no short proof'], ['Is finding small circuits NP-hard?', 'how hard is hardness itself?']];
function miles(g, s) {
  const t = s.lt; back(g); board(g); mono(g, 'MILESTONES EXPERTS NAME', 230, 270, { align: 'left', size: 32, color: C.amber, alpha: fade(t, 1.8, 2.2) });
  MS.forEach(([a, b], i) => { const q = fade(t, 2.4 + i * 0.35, 2.8 + i * 0.35), y = 336 + i * 86; g.with(k => { k.globalAlpha *= q; k.strokeStyle = C.fg; k.lineWidth = 4; k.strokeRect(232, y - 20, 40, 40); }); say(g, a, 306, y, { align: 'left', size: 42, weight: 700, alpha: q }); say(g, b, 1090, y, { align: 'left', size: 34, color: C.muted, alpha: q }); });
  head(g, 'MORE ISN’T THE SAME AS CLOSER', 960, BAND, 104, { alpha: fade(t, 0.3, 0.7) * (1 - fade(t, 7.0, 7.3)) }); head(g, 'NONE IN THE RECORD SO FAR', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.6, 8.0) });
}
export default { id: 'c2', shots: { c1: [fill], c2: [count], c3: [miles] } };
