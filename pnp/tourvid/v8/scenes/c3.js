// "The line it closed": the line on clique with few NOT gates (F7.4 to F7.6). The picture is one axis: how many NOT gates a
// circuit may use, from none to the count where the limit stops mattering. A wall stands wherever "the circuit must be
// huge" is proved. OpenGoat's wall for clique covers 0 to RD.not_share of the axis; easy problems have the same wall.
import { W, H, C, seg, easeOut, easeInOut, clamp, fade, lerp, ground, test, said, roundRect, dashed, RD, rng } from './lib.js';

const X0 = 330, X1 = 1650, XH = lerp(X0, X1, RD.not_share);
// a clique: six points, every pair linked, inside a looser crowd
const R = rng(11), CROWD = Array.from({ length: 22 }, (_, i) => { const a = i * 2.399, r = 70 + 190 * Math.sqrt((i + 1) / 22); return [Math.cos(a) * r * 1.5, Math.sin(a) * r * 0.9]; });
const CLQ = Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + 0.3) * 118, Math.sin(i * Math.PI / 3 + 0.3) * 118]);
const NODES = [...CLQ, ...CROWD.filter(([x, y]) => Math.hypot(x, y) > 165)];
const LOOSE = NODES.slice(6).flatMap((p, i) => { const d = NODES.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).filter(([, j]) => j !== i + 6).sort((a, b) => a[0] - b[0]); return d.slice(0, 2 + (R() > 0.5)).map(([, j]) => [i + 6, j]); });
function clique(g, x, y, z, { a = 1, hot = 1 } = {}) {
  const P = ([px, py]) => [x + px * z, y + py * z];
  LOOSE.forEach(([i, j]) => { const p = P(NODES[i]), q = P(NODES[j]); g.line(...p, ...q, { color: C.muted, width: 2.5, glow: 0, alpha: a * 0.5 }); });
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const p = P(NODES[i]), q = P(NODES[j]); g.line(...p, ...q, { color: C.neq, width: 4, glow: 0, alpha: a * hot }); }
  NODES.forEach((n, i) => { const [px, py] = P(n); g.dot(px, py, i < 6 ? 13 * Math.sqrt(z) : 9 * Math.sqrt(z), { color: i < 6 && hot > 0.3 ? C.neq : C.muted, alpha: a }); });
}
// a brick wall from x0 to x1, standing on y, h high
function wall(g, x0, x1, y, h, col, a = 1) {
  if (x1 <= x0 || a <= 0) return;
  g.with(c => {
    c.globalAlpha *= a; c.beginPath(); c.rect(x0, y - h, x1 - x0, h); c.clip(); c.fillStyle = col; c.globalAlpha = a * 0.22; c.fillRect(x0, y - h, x1 - x0, h);
    c.globalAlpha = a * 0.9; c.strokeStyle = col; c.lineWidth = 2.5; const bh = 30, bw = 78;
    for (let r = 0; r * bh < h + bh; r++) { const yy = y - r * bh; c.beginPath(); c.moveTo(X0, yy); c.lineTo(X1, yy); c.stroke(); for (let x = X0 + (r % 2 ? bw / 2 : 0); x < x1 + bw; x += bw) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x, yy - bh); c.stroke(); } }
  });
  g.line(x1, y - h, x1, y, { color: col, width: 5, glow: 0, alpha: a }); g.line(x0, y - h, x1, y - h, { color: col, width: 5, glow: 0, alpha: a });
}
function axis(g, y, { a = 1, goal = 1, words = 1 } = {}) {
  g.line(X0 - 30, y, X1 + 40, y, { color: C.muted, width: 4, glow: 0, alpha: a });
  g.text('no NOT gates', X0, y + 40, { size: 32, font: 'sans', color: C.muted, alpha: a * words });
  g.line(X1, y - 14, X1, y + 14, { color: C.amber, width: 6, glow: 0, alpha: a * goal });
  g.text('enough NOT gates', X1, y + 40, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: a * goal * words });
}
function goalFlag(g, y, h, a, txt = 'P ≠ NP') { if (a <= 0) return; g.line(X1, y, X1, y - h, { color: C.amber, width: 5, glow: 0, alpha: a }); roundRect(g, X1 - 112, y - h - 88, 224, 88, 12, { fill: C.bg, stroke: C.amber, width: 4, a }); g.text(txt, X1, y - h - 41, { size: 62, font: 'title', weight: 700, color: C.neq, alpha: a }); }

function goal(g, s) {   // e1
  const t = s.lt, sh = easeInOut(seg(t, 6.3, 7.0)); ground(g, { grid: 0.3 });
  test(g, 3, 'IS THE GAP CLOSING?', { a: fade(t, 0.1, 0.5) });
  g.text('NOT EQUAL SIDE  ·  FOLLOW ONE LINE', 200, 262, { size: 34, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 1.7, 2.2) });
  const cx = lerp(W / 2, 470, sh); clique(g, cx, 570, lerp(1.12, 0.95, sh), { a: fade(t, 2.8, 3.4), hot: fade(t, 4.3, 5.1) });
  g.text('a clique: everyone is linked', cx, 852, { size: 36, font: 'sans', weight: 700, color: C.neq, alpha: fade(t, 5.1, 5.6) });
  if (sh > 0) {
    g.text('HUGE CIRCUIT', 1330, 330, { size: 60, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 6.9, 7.4), spacing: 2 });
    const r = rng(3), n = 15, m = 9; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = clamp(seg(t, 6.9, 8.1) * n - i), not = r() < 0.09, x = 960 + i * 53, y = 400 + j * 47, hn = not ? fade(t, 8.5, 9.0) : 0; roundRect(g, x - 20, y - 15, 40, 30, 5, { fill: hn > 0.5 ? C.amber : '#111815', stroke: hn > 0 ? C.amber : C.neq, width: 2.5, a: a * 0.95 }); }
    roundRect(g, 1148, 836, 40, 30, 5, { fill: C.amber, stroke: C.amber, a: fade(t, 8.5, 9.0) }); g.text('some NOT gates allowed', 1206, 852, { size: 36, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 8.5, 9.0) });
  }
}
const YA = 760, HW = 300;
function hit(g, s) {   // e2: the axis, the flag at its end, then the wall grows to a little over half
  const t = s.lt, k = easeInOut(seg(t, 5.7, 6.9)); ground(g, { grid: 0.3 });
  test(g, 3, 'IS THE GAP CLOSING?');
  g.text('Where is a small circuit for clique ruled out?', 200, 262, { size: 38, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 0.3, 0.8) });
  axis(g, YA, { a: fade(t, 0.1, 0.5), goal: fade(t, 0.5, 1.0) }); goalFlag(g, YA, 330, fade(t, 1.7, 2.3));
  wall(g, X0, lerp(X0, XH, k), YA, HW, C.neq);
  g.text('RULED OUT', lerp(X0, XH, k) / 2 + X0 / 2, YA - HW / 2, { size: 76, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 6.5, 7.0), spacing: 3 });
  g.text('proved Dec 8, and checked', XH, YA - HW - 40, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'right', alpha: fade(t, 7.9, 8.4) });
  g.text('about half the full count', XH, YA + 40, { size: 32, font: 'sans', weight: 700, color: C.neq, alpha: fade(t, 6.6, 7.1) });
}
const XF = lerp(X0, X1, 0.94), YE = 800, HE = 170, YC = 520;
function lanes(g, t, { up = 1, w2 = 1, lab = 1, line = 0, far = 0 } = {}) {
  const y1 = lerp(YA, YC, up), h1 = lerp(HW, HE, up);
  axis(g, y1, { words: 1 - up }); goalFlag(g, y1, lerp(330, 120, up), 1); wall(g, X0, XH, y1, h1, C.neq);
  g.text('RULED OUT', (X0 + XH) / 2, y1 - h1 / 2, { size: lerp(76, 54, up), font: 'title', weight: 700, color: C.fg, spacing: 3 });
  g.text('CLIQUE', 96, y1 - h1 / 2 - 18, { size: 50, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: up }); g.text('believed hard', 96, y1 - h1 / 2 + 28, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: up });
  if (w2 > 0) {
    axis(g, YE, { a: lab }); wall(g, X0, lerp(X0, XH, w2), YE, HE, C.tru); if (far > 0) { wall(g, XH, lerp(XH, XF, far), YE, HE, C.tru, 0.55); g.text('any share short of the full count', XF, YE - HE - 28, { size: 28, font: 'sans', weight: 700, color: C.tru, align: 'right', alpha: seg(far, 0.7, 1) }); }
    g.text('RULED OUT', (X0 + XH) / 2, YE - HE / 2, { size: 54, font: 'title', weight: 700, color: C.fg, spacing: 3, alpha: seg(w2, 0.7, 1) });
    g.text('EASY', 96, YE - HE / 2 - 18, { size: 50, font: 'title', weight: 700, color: C.tru, align: 'left', alpha: lab }); g.text('small circuits', 96, YE - HE / 2 + 28, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: lab });
  }
  if (line > 0) dashed(g, XH, YC - HE - 40, XH, YE + 10, { color: C.amber, width: 5, a: line, dash: [12, 12] });
}
function awkward(g, s) {   // e3
  const t = s.lt; ground(g, { grid: 0.3 });
  test(g, 3, 'IS THE GAP CLOSING?');
  g.text('Dec 8, three hours later', 200, 262, { size: 38, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0.1, 0.6) });
  lanes(g, t, { up: easeInOut(seg(t, 0.9, 1.9)), lab: fade(t, 2.4, 2.9), w2: easeInOut(seg(t, 3.4, 4.7)), line: fade(t, 4.5, 5.0) * (1 - 0.6 * seg(t, 5.4, 6.4)), far: easeInOut(seg(t, 5.4, 6.8)) });
  g.text('SAME KIND OF FLOOR', XH + 30, YC - HE / 2, { size: 52, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 3.9, 4.4), spacing: 1 });
}
function closed(g, s) {   // e4
  const t = s.lt, q = easeInOut(seg(t, 3.6, 4.2)); ground(g, { grid: 0.3 });
  if (q < 1) g.with(c => { c.globalAlpha = 1 - q; test(g, 3, 'IS THE GAP CLOSING?'); lanes(g, t, { line: 0.4, far: 1 }); g.text('WHICH ONE IS HARD?', XH + 30, YC - HE / 2, { size: 52, font: 'title', weight: 700, color: C.amber, align: 'left', spacing: 1, alpha: 1 - q }); });
  if (q > 0) {
    test(g, 3, 'IS THE GAP CLOSING?', { a: 1, res: 'NOT SHOWN', ra: fade(t, 9.4, 9.9) });
    roundRect(g, 200, 300, 620, 84, 12, { stroke: C.neq, width: 4, a: q }); g.text('CLIQUE, FEW NOT GATES', 510, 345, { size: 50, font: 'title', weight: 700, color: C.fg, alpha: q, spacing: 1 });
    const st = fade(t, 4.7, 5.1); roundRect(g, 860, 300, 470, 84, 12, { fill: 'rgba(255,181,71,0.12)', stroke: C.amber, width: 4, a: st }); g.text('CLOSED BY OPENGOAT', 1095, 345, { size: 50, font: 'title', weight: 700, color: C.amber, alpha: st, spacing: 1 });
    said(g, '…it is not by itself progress on P vs NP.', "OpenGoat's page for the line · Dec 9, 2026", 234, 490, 1450, { size: 92, r: seg(t, 6.7, 9.2), wa: fade(t, 6.2, 6.7) });
  }
}
export default { id: 'c3', shots: { e1: [goal], e2: [hit], e3: [awkward], e4: [closed] } };
