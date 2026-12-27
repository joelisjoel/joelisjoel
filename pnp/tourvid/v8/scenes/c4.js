// Test four (F7.10, and F7.1's open doubt) and the three blind spots: small cases (F7.8), a road that may be closed (F7.7, F0.10), and the count
// itself (F7.11).
import { W, H, C, seg, easeOut, easeInOut, clamp, fade, lerp, fmt, ground, test, roundRect, dashed, RD, TD, NOW, THEN, heap, PER, rng } from './lib.js';
import { ITEMS, lamp, arrow } from '../../v6/scenes/lib.js';

const REF = RD.now.refuted, MARKS = Math.round(REF / PER);
function corrects(g, s) {   // f1: every refuted statement, kept: one cross is 100
  const t = s.lt, cols = 42, p = seg(t, 2.1, 4.2); ground(g, { grid: 0.3 });
  test(g, 4, 'DOES IT CORRECT ITSELF?', { a: fade(t, 0.1, 0.5), res: 'MOSTLY', ra: fade(t, 2.0, 2.4) });
  g.with(c => {
    c.strokeStyle = C.refuted; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i < Math.round(MARKS * p); i++) { const x = 116 + (i % cols) * 26, y = 330 + Math.floor(i / cols) * 40, q = 8; c.moveTo(x - q, y - q); c.lineTo(x + q, y + q); c.moveTo(x + q, y - q); c.lineTo(x - q, y + q); }
    c.stroke();
  });
  g.text(`1 cross = ${PER} statements`, 104, 806, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.2, 3.7) });
  g.text(fmt(REF * p), 1510, 360, { size: 150, font: 'title', weight: 700, color: C.refuted, alpha: fade(t, 2.1, 2.5) });
  g.text('shown false, and still published', 1510, 456, { size: 36, font: 'sans', color: C.fg, alpha: fade(t, 3.6, 4.1) });
  const a = fade(t, 4.7, 5.1); roundRect(g, 1260, 520, 500, 126, 14, { stroke: C.amber, width: 4, fill: 'rgba(255,181,71,0.12)', a }); g.text('LINES CLOSED', 1510, 563, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: a, spacing: 2 }); g.text('when they reach a wall', 1510, 614, { size: 32, font: 'sans', color: C.fg, alpha: a });
  const b = fade(t, 6.9, 7.3); roundRect(g, 1260, 680, 500, 126, 14, { stroke: C.muted, width: 4, dash: [14, 12], a: b }); g.text('ONE DOUBT, DEC 7', 1510, 723, { size: 56, font: 'title', weight: 700, color: C.fg, alpha: b, spacing: 2 }); g.text(t < 8.4 ? "on Equal's one complete road" : 'no answer on its page', 1510, 774, { size: 32, font: 'sans', weight: t < 8.4 ? 400 : 700, color: t < 8.4 ? C.muted : C.amber, alpha: b });
}
function spot(g, n, q, a) { g.text('BLIND SPOT ' + n, 96, 164, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a, spacing: 2 }); g.text(q, 96, 226, { size: 80, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 1 }); }

// f2: one 25 by 30 table, then every size: the camera pulls back and the table is one of a crowd that never ends
const BIG = TD.sides.ne.lines.find(l => l.name.includes('25 by 30'));
function tableGrid(g, x, y, cols, rows, u, col, a, fill = 0) { if (a <= 0) return; g.with(c => { c.globalAlpha *= a; if (fill) { c.fillStyle = col; c.globalAlpha = a * fill; c.fillRect(x, y, cols * u, rows * u); c.globalAlpha = a; } c.strokeStyle = col; c.lineWidth = Math.min(2, u / 5); c.beginPath(); if (u > 4) { for (let i = 1; i < cols; i++) { c.moveTo(x + i * u, y); c.lineTo(x + i * u, y + rows * u); } for (let j = 1; j < rows; j++) { c.moveTo(x, y + j * u); c.lineTo(x + cols * u, y + j * u); } c.stroke(); } c.lineWidth = 3; c.strokeRect(x, y, cols * u, rows * u); }); }
function small(g, s) {
  const t = s.lt, z = easeInOut(seg(t, 11.0, 12.7)), u = lerp(19, 2.4, z), x = lerp(180, 96, z), yb = lerp(850, 850, z); ground(g, { grid: 0.3 });
  const hd = fade(t, 0, 0.3);
  if (t < 3.6) g.text('THE BLIND SPOTS', W / 2, 480, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: hd * (1 - seg(t, 3.3, 3.55)) });
  if (t < 3.6) g.text('some, OpenGoat names itself', W / 2, 610, { size: 48, font: 'sans', color: C.muted, alpha: fade(t, 1.5, 2.0) * (1 - seg(t, 3.3, 3.55)) });
  spot(g, 1, 'SMALL CASES', fade(t, 3.6, 3.9));
  if (z > 0) g.with(q => { q.beginPath(); q.rect(0, 290, W, H); q.clip(); for (let k = 14; k >= 1; k--) { const f = 1 + k * k * 0.42 + k * 0.6, w = 30 * u * f, h = 25 * u * f, a = clamp(z * 16 - k) * (0.9 - k * 0.045); g.with(c => { c.globalAlpha = a; c.strokeStyle = C.muted; c.lineWidth = 3; c.beginPath(); c.moveTo(x, yb - h); c.lineTo(x + w, yb - h); c.lineTo(x + w, yb); c.stroke(); }); } });
  tableGrid(g, x, yb - 25 * u, 30, 25, u, C.neq, fade(t, 3.7, 4.2), 0.16);
  const a = fade(t, 4.8, 5.3) * (1 - z);
  g.text('ONE TABLE, 25 BY 30', 860, 460, { size: 84, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 9.3, 9.8) * (1 - z) });
  g.text("Not equal's biggest line", 862, 372, { size: 40, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a });
  g.text(`${fmt(BIG.units)} steps, ${fmt(BIG.counts.proved)} proved, by Dec 13`, 862, 546, { size: 36, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 9.5, 10.0) * (1 - z) });
  g.text('P VS NP: EVERY SIZE', 1824, 226, { size: 80, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: fade(t, 11.2, 11.7) });
}
// f3: the permanent on the left, a small determinant on the right, a road between them that November's proofs would close
const PERM = TD.sides.eq.lines.find(l => l.name.startsWith('Write the permanent'));
function closedRoad(g, s) {
  const t = s.lt, a0 = fade(t, 0.2, 0.6), y = 500; ground(g, { grid: 0.3 });
  spot(g, 2, 'A ROAD THAT MAY BE CLOSED', fade(t, 0, 0.3));
  const mat = (x, n, u, col, a, nm, sub) => { const L = n * u; tableGrid(g, x - L / 2, y - L / 2, n, n, u, col, a, 0.14); g.line(x - L / 2 - 18, y - L / 2 - 10, x - L / 2 - 18, y + L / 2 + 10, { color: col, width: 6, glow: 0, alpha: a }); g.line(x + L / 2 + 18, y - L / 2 - 10, x + L / 2 + 18, y + L / 2 + 10, { color: col, width: 6, glow: 0, alpha: a }); g.text(nm, x, y + 192, { size: 56, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 1 }); g.text(sub, x, y + 244, { size: 32, font: 'sans', color: C.muted, alpha: a }); };
  mat(430, 6, 44, C.eq, fade(t, 5.0, 5.5), 'THE PERMANENT', 'believed hard to compute'); mat(1490, 8, 36, C.eq, fade(t, 3.7, 4.2), 'A DETERMINANT', 'easy to compute. How small?');
  g.text("Equal's biggest line", W / 2, 330, { size: 40, font: 'sans', weight: 700, color: C.eq, alpha: fade(t, 1.9, 2.4) }); g.text(`${fmt(PERM.units)} steps by Dec 13`, W / 2, 380, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 2.3, 2.8) });
  arrow(g, 610, y, 1290, y, { color: C.eq, width: 6, p: easeOut(seg(t, 4.8, 5.8)), alpha: 1 - 0.55 * fade(t, 9.8, 10.2) });
  const b = fade(t, 9.8, 10.2), bx = W / 2; if (b > 0) g.with(c => { c.globalAlpha = b; c.beginPath(); c.rect(bx - 36, y - 84, 72, 168); c.clip(); c.fillStyle = '#3a2a0c'; c.fillRect(bx - 36, y - 84, 72, 168); c.strokeStyle = C.amber; c.lineWidth = 16; for (let d = -170; d < 260; d += 44) { c.beginPath(); c.moveTo(bx - 36 + d, y + 84); c.lineTo(bx - 36 + d + 168, y - 84); c.stroke(); } });
  g.text('IF VP ≠ VNP HOLDS', W / 2, y + 150, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 7.3, 7.8), spacing: 1 }); g.text('claimed Nov 23 by Anthropic', W / 2, y + 204, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 7.6, 8.1) }); g.text('and OpenAI, under human review', W / 2, y + 244, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 7.6, 8.1) });
}
// f4: the heap doubles; the six milestones stay unlit
function counting(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 1.5, 3.0)), n = lerp(RD.then.lemmas, RD.now.lemmas, p); ground(g, { grid: 0.3 });
  spot(g, 3, 'THE COUNT ITSELF', fade(t, 0, 0.3));
  heap(g, n / PER, 540, 850, { z: 0.66, a: fade(t, 0, 0.4) });
  g.text(fmt(n), 540, 330, { size: 100, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.5, 1.0) }); g.text(p < 0.5 ? `lemmas, ${THEN}` : `lemmas, ${NOW}`, 540, 396, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 0.5, 1.0) });
  g.text('MILESTONES', 1220, 330, { size: 60, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 3.3, 3.7), spacing: 2 });
  ITEMS.forEach((it, i) => { const a = fade(t, 3.5 + i * 0.1, 3.8 + i * 0.1), x = 1260 + (i % 3) * 190, y = 470 + Math.floor(i / 3) * 170; lamp(g, x, y, 46, it.st, { alpha: a }); });
  g.text('none fell in the record', 1220, 770, { size: 40, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 4.6, 5.1) });
  g.text('one claimed elsewhere, under review', 1220, 818, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 4.6, 5.1) });
}
export default { id: 'c4', shots: { f1: [corrects], f2: [small], f3: [closedRoad], f4: [counting] } };
