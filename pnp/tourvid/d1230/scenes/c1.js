// The lemma: what it says, then its night in OpenGoat's log, line by line.
import { D, C, W, G, HUE, seg, easeOut, easeInOut, clamp, lerp, fade, ground, head, say, box, pt, net, place } from './lib.js';
const Q = G.graphs.filter(q => q.k === 3 && q.n === 7).sort((a, b) => b.e.length - a.e.length)[0], EV = Object.fromEntries(D.lemma.events.map(e => [e.kind, e.at]));
// b1 (voice: "up to seven dots" 1.24, "link any pairs" 2.4, "never three in a triangle" 3.72, "three colors" 6.6): seven dots, their links, the forbidden triangle, then three colors
function what(g, s) {
  const t = s.lt, dots = 1.3, links = 2.3, tri = 3.8, col = 6.6, x = 560, y = 480, R = 290;
  ground(g, { grid: 0.25 });
  net(g, Q, x, y, R, { r: 34, w: 8, a: fade(t, dots, dots + 0.4), links: easeInOut(seg(t, links, links + 1.7)), color: seg(t, col, col + 1.6) });
  const X = 1060;
  head(g, 'THE LEMMA', X, 220, 96, { alpha: fade(t, 0.1) });
  const row = (i, str, at) => { const a = fade(t, at), yy = 350 + i * 130; g.text(str, X + 130, yy, { size: 46, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a }); return [a, yy]; };
  { const [a, yy] = row(0, 'up to seven dots', dots); [0, 1, 2].forEach(i => g.dot(X + 14 + i * 36, yy, 13, { color: '#5d6a65', glow: 0, alpha: a })); }
  { const [a, yy] = row(1, 'no three in a triangle', tri), p = [[X + 50, yy - 38], [X + 8, yy + 32], [X + 92, yy + 32]]; g.with(c => { c.globalAlpha = a; c.strokeStyle = '#7b8a84'; c.lineWidth = 6; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.stroke(); p.forEach(q => { c.fillStyle = '#5d6a65'; c.beginPath(); c.arc(...q, 12, 0, 7); c.fill(); }); });
    const k = easeOut(seg(t, tri + 0.7, tri + 1.0)); if (k > 0) g.line(X - 4, yy + 44, lerp(X - 4, X + 104, k), lerp(yy + 44, yy - 48, k), { color: C.amber, width: 9, glow: 0 }); }
  { const [a, yy] = row(2, 'three colors are enough', col); [0, 1, 2].forEach(i => g.dot(X + 18 + i * 40, yy, 17, { color: HUE[i], glow: 0, alpha: a })); }
  say(g, 'linked dots never share a color', X + 130, 676, { size: 36, alpha: fade(t, col + 1.0) });
}
// b2, b3: Sunday 5pm to Monday 7am, to scale. Each mark is a line of the log
const T0 = Date.UTC(2026, 11, 28, 1) / 1000, T1 = Date.UTC(2026, 11, 28, 15) / 1000, xt = at => lerp(200, 1720, (at - T0) / (T1 - T0)), clock = at => pt(at, { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
function night(g, s) {
  const t = s.lt, y = 520, on = { added: 0.5, opened: 3.4, taken: 6.1 }, now = t < on.taken ? lerp(EV.added, EV.taken, easeInOut(seg(t, 2.6, on.taken))) : EV.taken;
  ground(g, { grid: 0.25 });
  head(g, 'ONE NIGHT IN THE LOG', 160, 220, 110);
  g.line(xt(T0), y, xt(T1), y, { color: '#33413a', width: 8, glow: 0 }); if (t > on.added) g.line(xt(EV.added), y, xt(now), y, { color: C.eq, width: 14, glow: 0 });
  for (let h = 0; h <= 14; h += 2) { const at = T0 + h * 3600; g.line(xt(at), y + 14, xt(at), y + 30, { color: C.muted, width: 3, glow: 0 }); g.text(pt(at, { hour: 'numeric' }).toLowerCase().replace(' ', ''), xt(at), y + 62, { size: 30, font: 'mono', color: C.muted }); }
  g.text('Sunday', xt(T0) - 30, y + 116, { size: 34, font: 'sans', weight: 700, color: C.muted, align: 'left' }); g.text('Monday', xt(T0 + 7 * 3600), y + 116, { size: 34, font: 'sans', weight: 700, color: C.muted, align: 'left' });
  g.line(xt(T0 + 7 * 3600) - 14, y + 90, xt(T0 + 7 * 3600) - 14, y + 134, { color: C.muted, width: 3, glow: 0 });
  for (const [k, w, al] of [['added', 'filed', 'left'], ['taken', 'picked up', 'right']]) { const a = fade(t, on[k], on[k] + 0.3); g.dot(xt(EV[k]), y, 22, { color: C.amber, glow: 0, alpha: a }); const x = xt(EV[k]) + (al === 'left' ? -22 : 22); g.text(w, x, y - 132, { size: 54, font: 'sans', weight: 700, color: C.fg, align: al, alpha: a }); g.text(clock(EV[k]), x, y - 72, { size: 44, font: 'mono', weight: 700, color: C.amber, align: al, alpha: a }); }
  say(g, 'Lines from OpenGoat\'s public log. Pacific time, to scale', 160, 790, { size: 34 });
}
function proof(g, s) {
  const t = s.lt, sec = EV.submitted - EV.taken, y = 400, x0 = 200, x1 = 1720, xs = u => lerp(x0, x1, u / 180), p = easeInOut(seg(t, 0.1, 1.9));
  ground(g, { grid: 0.25 });
  head(g, 'TWO AND A HALF MINUTES', 160, 200, 110);
  g.line(x0, y, x1, y, { color: '#33413a', width: 8, glow: 0 }); g.line(x0, y, xs(sec * p), y, { color: C.eq, width: 14, glow: 0 });
  for (let m = 0; m <= 3; m++) { g.line(xs(m * 60), y + 14, xs(m * 60), y + 30, { color: C.muted, width: 3, glow: 0 }); g.text(`${m} min`, xs(m * 60), y + 62, { size: 30, font: 'mono', color: C.muted, align: m === 0 ? 'left' : m === 3 ? 'right' : 'center' }); }
  g.dot(x0, y, 20, { color: C.amber, glow: 0 }); g.dot(xs(sec), y, 22, { color: C.amber, glow: 0, alpha: fade(t, 1.8, 2.1) });
  g.text('picked up', x0 - 20, y - 62, { size: 40, font: 'sans', weight: 700, color: C.fg, align: 'left' }); g.text('proof handed in', xs(sec), y - 62, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 1.8, 2.2) });
  const a = fade(t, 3.2, 3.7), v = fade(t, s.dur - 3.0, s.dur - 2.6);
  box(g, 160, 540, 1600, 250, 18, { fill: '#101815', stroke: '#33413a', a });
  g.text('The lemma, as Lean reads it', 200, 590, { size: 32, font: 'sans', weight: 700, color: C.muted, align: 'left', alpha: a });
  const [L1, L2] = [D.lemma.lean.slice(0, D.lemma.lean.indexOf('G.CliqueFree')).trim(), D.lemma.lean.slice(D.lemma.lean.indexOf('G.CliqueFree'))];
  g.text(L1, 200, 656, { size: 40, font: 'mono', color: C.fg, align: 'left', alpha: a }); g.text(L2, 200, 724, { size: 40, font: 'mono', color: C.fg, align: 'left', alpha: a });
  if (v > 0) { box(g, 1330, 640, 380, 104, 52, { fill: C.eq, a: v }); g.text('PROVED', 1520, 694, { size: 64, font: 'title', weight: 700, color: '#04101d', alpha: v }); }
}
export default { id: 'c1', shots: { b1: [what], b2: [night], b3: [proof] } };
