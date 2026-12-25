// Chapter 2, "The ladder": proof attempts climb a ladder of circuit classes (pnp/pages/tour.html #ladder). The ladder
// stays on the left; the right panel draws the circuit each rung is about. The NP token climbs to 1987 and stalls;
// ordinary circuits get only 3.1n; Williams' 2011 rung holds only for classes far bigger than NP.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade, header, box, dashed, head, hatch, gate, bit, ladder, token, rungY, LAD, LADX, sup } from './lib.js';

const PX0 = 1100, PX1 = 1820, PCX = (PX0 + PX1) / 2;   // the right panel

// A small circuit: inputs (bits or names), gates wired from inputs or earlier gates, an output wire.
// spec = { inputs: [{x, y, v|name}], gates: [{kind, x, y, from: ['i0', 'g1', ...], at, label}], out: {from, y} }
function circuit(g, spec, t, { a = 1, hot = null } = {}) {
  if (a <= 0) return;
  const pos = ref => ref[0] === 'i' ? { x: spec.inputs[+ref.slice(1)].x, y: spec.inputs[+ref.slice(1)].y - 26 } : (() => { const q = spec.gates[+ref.slice(1)]; return { x: q.x, y: q.y - (q.h || 70) / 2 - (q.kind === 'not' ? 12 : 0) }; })();
  spec.gates.forEach(q => {
    const w = q.w || 84, h = q.h || 70, n = q.from.length;
    q.from.forEach((ref, k) => {
      const s = pos(ref), tx = q.x - w / 2 + w * (k + 1) / (n + 1), ty = q.y + h / 2, p = easeInOut(seg(t, q.at - 0.35, q.at));
      if (p > 0) g.line(s.x, s.y, s.x + (tx - s.x) * p, s.y + (ty - s.y) * p, { color: C.muted, width: 3, glow: 0, alpha: a * 0.8 });
    });
  });
  if (spec.out) { const s = pos(spec.out.from), p = easeInOut(seg(t, spec.out.at - 0.3, spec.out.at)); if (p > 0) { g.line(s.x, s.y, s.x, s.y - (s.y - spec.out.y) * p, { color: C.fg, width: 4, glow: 0, alpha: a }); if (p >= 1) head(g, s.x, spec.out.y - 4, -Math.PI / 2, { color: C.fg, alpha: a, size: 20 }); } }
  spec.gates.forEach((q, i) => gate(g, q.kind, q.x, q.y, { w: q.w || 84, h: q.h || 70, label: q.label, alpha: a * fade(t, q.at - 0.1, q.at + 0.2), color: hot && hot.includes(i) ? C.amber : C.fg }));
  spec.inputs.forEach((p, i) => {
    const ia = a * fade(t, (spec.inAt || 0) + i * 0.05, (spec.inAt || 0) + 0.3 + i * 0.05);
    if (p.name) { box(g, p.x - 34, p.y - 26, 68, 52, { r: 8, stroke: C.muted, width: 3, alpha: ia }); g.text(p.name, p.x, p.y + 2, { size: 30, font: 'mono', weight: 700, color: C.fg, alpha: ia }); }
    else bit(g, p.x, p.y, p.v, { alpha: ia });
  });
}
function panelTitle(g, title, q, a) {
  g.text(title, PCX, 205, { size: 60, font: 'title', weight: 700, color: C.fg, alpha: a });
  if (q) g.text(q, PCX, 262, { size: 34, font: 'sans', color: C.muted, alpha: a });
}
// The verdict under a panel: one or two bold rows (line1 may be an array), then a muted source row.
function verdict(g, line1, line2, a, color = C.neq) {
  const rows = Array.isArray(line1) ? line1 : [line1], y0 = rows.length > 1 ? 768 : 785;
  rows.forEach((r, i) => g.text(r, PCX, y0 + i * 44, { size: 34, font: 'sans', weight: 700, color, alpha: a }));
  if (line2) g.text(line2, PCX, rows.length > 1 ? 856 : 838, { size: 28, font: 'sans', color: C.muted, alpha: a });
}

// The monotone side rung: beside the ladder at the bottom, hatched, because it doesn't carry over (F2.22).
function monotone(g, a) {
  if (a <= 0) return;
  const y = rungY('ac0'), x0 = 150, x1 = LAD.x0;
  g.line(x0, y - 50, x0, LAD.bottom, { color: C.tru, width: 6, glow: 0, alpha: a * 0.6 });
  hatch(g, x0, y - 9, x1 - x0, 18, { color: C.neq, alpha: a, step: 12, width: 3 });
  g.text('monotone', (x0 + x1) / 2, y - 92, { size: 40, font: 'title', weight: 700, color: C.neq, alpha: a });
  g.text('1985', (x0 + x1) / 2, y - 52, { size: 30, font: 'mono', weight: 700, color: C.neq, alpha: a });
}

// ------------------------------------------------------------------ c1: the ladder
// Re-voiced line, measured: "But belief is not proof." 0–1.3 · "Proof attempts climb a ladder," 1.68–3.07 ·
// "from weak, restricted circuits" 3.2–~4.9 · "toward circuits as strong as any computer." ~5.0–6.77. Beside it, what a circuit is: AND, OR and NOT gates in a fixed wiring (RESEARCH 2d).
const GENERIC = {
  inAt: 0.2,
  inputs: [{ x: 1250, y: 760, name: 'x1' }, { x: 1390, y: 760, name: 'x2' }, { x: 1530, y: 760, name: 'x3' }, { x: 1670, y: 760, name: 'x4' }],
  gates: [
    { kind: 'and', x: 1320, y: 615, from: ['i0', 'i1'], at: 0.7 },
    { kind: 'not', x: 1530, y: 625, w: 64, h: 56, from: ['i2'], at: 0.8 },
    { kind: 'or', x: 1600, y: 490, from: ['g1', 'i3'], at: 1.1 },
    { kind: 'and', x: 1460, y: 375, from: ['g0', 'g2'], at: 1.4 },
  ],
  out: { from: 'g3', y: 300, at: 1.7 },
};
function rungs(g, s) {
  ground(g);
  const t = s.lt;
  ladder(g, { build: seg(t, 1.6, 4.2) });
  // left of the ladder: weak, restricted circuits at the bottom, circuits as strong as any computer at the top
  const lx = 175, wa = fade(t, 3.3, 3.8), sa = fade(t, 5.3, 5.8);
  g.text('weak, restricted', lx, rungY('ac0') - 16, { size: 30, font: 'sans', weight: 700, color: C.muted, alpha: wa });
  g.text('circuits', lx, rungY('ac0') + 24, { size: 30, font: 'sans', weight: 700, color: C.muted, alpha: wa });
  g.text('circuits as strong', lx, rungY('ppoly') - 16, { size: 30, font: 'sans', weight: 700, color: C.fg, alpha: sa });
  g.text('as any computer', lx, rungY('ppoly') + 24, { size: 30, font: 'sans', weight: 700, color: C.fg, alpha: sa });
  // weak to strong: an arrow up between them
  const k = easeInOut(seg(t, 4.3, 5.5)), ay0 = rungY('ac0') - 60, ay1 = rungY('ppoly') + 60;
  if (k > 0) { g.line(lx, ay0, lx, ay0 - (ay0 - ay1) * k, { color: C.muted, width: 3, glow: 0 }); if (k > 0.98) head(g, lx, ay1, -Math.PI / 2, { color: C.muted, size: 18 }); }
  panelTitle(g, 'A CIRCUIT', 'AND, OR and NOT gates, wired once', fade(t, 0.2, 0.7));
  circuit(g, GENERIC, t);
}

// ------------------------------------------------------------------ c2: the bottom rungs
// Re-voiced line, measured: "The bottom rungs fell in the 1980s." 0–2.43 · "Small shallow circuits cannot compute parity."
// 2.7–4.95 · "Small circuits without NOT gates cannot find cliques." 5.34–8.05 ("cannot find cliques" ~7.0–8.0).
// "Small" matters: any function has a shallow circuit if it may be huge.
const PARITY_BITS = [1, 0, 1, 1, 0, 1];
const PAR = {
  inAt: 2.6,
  inputs: PARITY_BITS.map((v, i) => ({ x: 1185 + i * 110, y: 700, v })),
  gates: [
    { kind: 'and', x: 1295, y: 550, from: ['i0', 'i1', 'i2', 'i3'], at: 3.1, w: 110 },
    { kind: 'and', x: 1460, y: 550, from: ['i1', 'i2', 'i4', 'i5'], at: 3.2, w: 110 },
    { kind: 'and', x: 1625, y: 550, from: ['i2', 'i3', 'i4', 'i5'], at: 3.3, w: 110 },
    { kind: 'or', x: 1460, y: 412, from: ['g0', 'g1', 'g2'], at: 3.6, w: 110 },
  ],
  out: { from: 'g3', y: 318, at: 3.9 },
};
// a 7-node network with one 4-clique (nodes 0, 2, 3, 5), drawn on a circle
const CLQ = { cx: PCX, cy: 520, r: 190, n: 7, clique: [0, 2, 3, 5], extra: [[0, 1], [1, 2], [3, 4], [4, 5], [5, 6], [6, 0], [1, 4], [2, 6]] };
const nodeXY = i => [CLQ.cx + CLQ.r * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / CLQ.n), CLQ.cy + CLQ.r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / CLQ.n)];
const CEDGES = CLQ.clique.flatMap((a, i) => CLQ.clique.slice(i + 1).map(b => [a, b]));
function bottom(g, s) {
  ground(g);
  const t = s.lt;
  const climb = easeInOut(seg(t, 0.6, 1.5));
  ladder(g, { lit: { ac0: seg(t, 1.2, 1.9) }, hi: t > 1.0 && t < 2.6 ? 'ac0' : null });
  monotone(g, fade(t, 1.6, 2.2));
  token(g, 'NP', LAD.bottom + 40 - (LAD.bottom + 40 - rungY('ac0')) * climb, { alpha: fade(t, 0.2, 0.6) });
  // the 1980s, before the panel fills
  const ea = fade(t, 0.4, 0.9) * (1 - fade(t, 2.3, 2.6));
  if (ea > 0) { g.text('1980s', PCX, 480, { size: 160, font: 'title', weight: 700, color: C.neq, alpha: ea }); g.text('the bottom rungs fall', PCX, 590, { size: 40, font: 'sans', color: C.muted, alpha: ea }); }
  // parity
  const pa = fade(t, 2.6, 3.0) * (1 - fade(t, 4.95, 5.2));
  if (pa > 0) {
    panelTitle(g, 'PARITY', 'is the number of 1s odd?', pa);
    circuit(g, PAR, t, { a: pa });
    verdict(g, ['small shallow circuits', 'can’t compute parity'], '1981–86 · Furst, Saxe, Sipser, Ajtai, Yao, Håstad', pa * fade(t, 4.0, 4.5));   // F2.21
  }
  // clique, with no NOT gates
  const ca = fade(t, 5.0, 5.4);
  if (ca > 0) {
    panelTitle(g, 'CLIQUE', 'a group where everyone is linked', ca);
    const ka = fade(t, 7.0, 7.5);
    CLQ.extra.forEach(([a, b]) => { const [x1, y1] = nodeXY(a), [x2, y2] = nodeXY(b); g.line(x1, y1, x2, y2, { color: C.muted, width: 3, glow: 0, alpha: ca * 0.7 }); });
    CEDGES.forEach(([a, b]) => { const [x1, y1] = nodeXY(a), [x2, y2] = nodeXY(b); g.line(x1, y1, x2, y2, { color: ka > 0 ? C.amber : C.muted, width: 3 + 3 * ka, glow: 0, alpha: ca * (0.7 + 0.3 * ka) }); });
    for (let i = 0; i < CLQ.n; i++) { const [x, y] = nodeXY(i), inK = CLQ.clique.includes(i); g.dot(x, y, 16, { color: inK && ka > 0 ? C.amber : C.fg, glow: 0, alpha: ca }); }
    verdict(g, ['small circuits without NOT gates', 'can’t find cliques'], '1985 · Razborov · doesn’t carry over to ordinary circuits', ca * fade(t, 7.2, 7.7));   // F2.22
  }
}

// ------------------------------------------------------------------ c3: 1987
// Re-voiced line, measured: "In 1987" 0–1.36 · "it was shown that even shallow circuits" 1.7–3.69 ·
// "with gates that count modulo a prime" 3.76–5.15 · "need exponential size to compute majority." 5.21–8.03
const MAJ_BITS = [1, 1, 0, 1, 0, 1];
const MAJ = {
  inAt: 0.3,
  inputs: MAJ_BITS.map((v, i) => ({ x: 1185 + i * 110, y: 700, v })),
  gates: [
    { kind: 'mod', x: 1280, y: 550, from: ['i0', 'i1', 'i2', 'i3'], at: 2.5, w: 130, h: 64 },
    { kind: 'and', x: 1460, y: 550, from: ['i1', 'i2', 'i4'], at: 2.6, w: 110 },
    { kind: 'mod', x: 1640, y: 550, from: ['i2', 'i3', 'i4', 'i5'], at: 2.7, w: 130, h: 64 },
    { kind: 'or', x: 1460, y: 412, from: ['g0', 'g1', 'g2'], at: 3.1, w: 110 },
  ],
  out: { from: 'g3', y: 318, at: 3.4 },
};
function y1987(g, s) {
  ground(g);
  const t = s.lt, climb = easeInOut(seg(t, 0.2, 1.0));
  ladder(g, { lit: { ac0: 1, ac0p: seg(t, 0.5, 1.2) }, hi: t > 0.3 && t < 3.0 ? 'ac0p' : null });
  monotone(g, 1);
  token(g, 'NP', rungY('ac0') - (rungY('ac0') - rungY('ac0p')) * climb);
  panelTitle(g, 'MAJORITY', 'are most of the inputs 1?', fade(t, 0.1, 0.5));
  circuit(g, MAJ, t, { hot: t > 3.9 && t < 5.8 ? [0, 2] : null });
  g.text('counts mod a prime', 1460, 632, { size: 28, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 4.0, 4.4) * (1 - fade(t, 5.6, 5.9)) });
  verdict(g, ['even shallow circuits with MOD p gates', 'need exponential size for majority'], '1987 · Razborov, Smolensky', fade(t, 5.6, 6.1));   // F2.23
}

// ------------------------------------------------------------------ c4: where the climb stalled, and 3.1n
// "For NP itself, that is where the climb stalled." 0–2.3
function stalled(g, s) {
  ground(g);
  const t = s.lt, y0 = rungY('ac0p');
  ladder(g, { lit: { ac0: 1, ac0p: 1 } });
  monotone(g, 1);
  // tries to climb, slides back
  const tryUp = Math.max(0, Math.sin(Math.PI * clamp((t - 0.4) / 0.9))) * 0.45 + Math.max(0, Math.sin(Math.PI * clamp((t - 1.4) / 0.8))) * 0.3;
  token(g, 'NP', y0 - (y0 - rungY('acc')) * tryUp);
  g.text('1987', PCX, 470, { size: 220, font: 'title', weight: 700, color: C.neq, alpha: fade(t, 0.1, 0.5) });
  g.text('the highest rung proved for NP', PCX, 610, { size: 40, font: 'sans', color: C.fg, alpha: fade(t, 0.4, 0.9) });
}
// "For ordinary circuits, the best bound for any explicit problem" 2.7–6.1 · "is about 3.1 gates per input." 6.2–7.7 ·
// "Linear," 8.2 · "not super-polynomial." 8.7–9.9. Shapes only: a straight line against curves that bend up (F2.27:
// 3.1n − o(n), Li–Yang 2022, up from 3n, Blum 1984).
const GC = { x0: 300, x1: 1380, y0: 800, top: 230 };
const gcx = u => GC.x0 + (GC.x1 - GC.x0) * u;
const lin = u => GC.y0 - 120 * u, sq = u => GC.y0 - 300 * u * u, cube = u => GC.y0 - 520 * u * u * u;
const need = u => GC.y0 - 520 * u * u * u * (1 + 3 * Math.pow(u, 4));
const pts = (f, u1 = 1) => { const o = []; for (let i = 0; i <= 80; i++) { const u = u1 * i / 80, y = f(u); o.push([gcx(u), Math.max(GC.top, y)]); if (y < GC.top) break; } return o; };
function bound(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'ORDINARY CIRCUITS · BEST PROVED BOUND', fade(t, 2.6, 3.1));
  const aa = fade(t, 2.6, 3.2);
  g.line(GC.x0, GC.y0, GC.x1 + 30, GC.y0, { color: C.muted, width: 3, glow: 0, alpha: aa });
  g.line(GC.x0, GC.y0, GC.x0, GC.top - 10, { color: C.muted, width: 3, glow: 0, alpha: aa });
  g.text('gates needed', GC.x0 + 18, GC.top - 6, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: aa });
  g.text('inputs n →', GC.x1 + 30, GC.y0 + 40, { size: 30, font: 'mono', color: C.muted, align: 'right', alpha: aa });
  // polynomials, faint, for scale
  const pa = fade(t, 3.2, 4.2);
  if (pa > 0) {
    g.with(c => { c.setLineDash([10, 10]); });
    for (const [f, lbl] of [[sq, 'n²'], [cube, 'n³']]) {
      const P = pts(f); g.with(c => { c.globalAlpha = pa * 0.8; c.strokeStyle = C.muted; c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); });
      g.text(lbl, GC.x1 + 24, f(1), { size: 36, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: pa });
    }
  }
  // the proved bound: a straight line
  const lp = easeInOut(seg(t, 5.9, 6.9));
  if (lp > 0) g.path(pts(lin), { color: C.neq, width: 7, glow: 0, progress: lp });
  const la = fade(t, 6.6, 7.1);
  g.text('3.1 n', GC.x1 + 24, lin(1) - 8, { size: 52, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: la });
  g.text('proved, 2022', GC.x1 + 24, lin(1) + 38, { size: 28, font: 'mono', color: C.neq, align: 'left', alpha: la });
  // the history of the constant
  const ha = fade(t, 7.2, 7.7);
  g.text('3n  →  3.1n', GC.x0 + 40, 330, { size: 60, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: ha });
  g.text('1984  →  2022', GC.x0 + 40, 392, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: ha });
  // "Linear"
  const li = fade(t, 8.1, 8.5);
  g.text('linear', gcx(0.55), lin(0.55) + 44, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: li });
  // what a proof needs: more than any polynomial
  const np = easeInOut(seg(t, 8.6, 9.8));
  if (np > 0) { const P = pts(need); g.path(P, { color: C.amber, width: 6, glow: 0, progress: np }); if (np >= 1) { const e = P.at(-1); head(g, e[0], e[1] - 6, -Math.PI / 2 + 0.25, { color: C.amber, size: 24 }); } }
  const ua = fade(t, 9.3, 9.8), ux = gcx(0.83);
  g.text('what a proof needs', ux - 130, GC.top + 20, { size: 40, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: ua });
  g.text('more than any polynomial', ux - 130, GC.top + 62, { size: 28, font: 'sans', color: C.amber, align: 'right', alpha: ua });
}

// ------------------------------------------------------------------ c5: Williams, 2011
// "Ryan Williams climbed higher in 2011," 0–2.6 · "past counting gates of any modulus," 2.9–4.8 ·
// "but only for problems far bigger than NP." 5.1–7.5. F2.24: NEXP (2011), NQP (2018), far larger than NP; NP ⊄ ACC0 open.
function williams(g, s) {
  ground(g);
  const t = s.lt, climb = easeInOut(seg(t, 0.4, 2.3));
  ladder(g, { lit: { ac0: 1, ac0p: 1 }, part: seg(t, 2.9, 3.6), hi: t > 2.8 && t < 5.0 ? 'acc' : null });
  monotone(g, 1);
  const npx = LADX - 50 * easeInOut(seg(t, 0, 0.4));
  token(g, 'NP', rungY('ac0p'), { x: npx });
  token(g, 'NEXP', LAD.bottom + 40 - (LAD.bottom + 40 - rungY('acc')) * climb, { x: LADX + 45, color: C.amber, alpha: fade(t, 0.2, 0.5) });
  g.text('RYAN WILLIAMS', PCX, 200, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 0.1, 0.6) });
  g.text('2011 · any modulus, even 6', PCX, 256, { size: 32, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 2.9, 3.4) });   // F2.24
  // the classes: NP sits deep inside NQP, inside NEXP
  const e1 = fade(t, 5.0, 5.5), e2 = fade(t, 5.5, 6.0), e3 = fade(t, 6.6, 7.1);
  const ell = (cx, cy, rx, ry, col, a, fill) => g.with(c => { c.globalAlpha *= a; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = col; c.lineWidth = 4; c.stroke(); });
  ell(PCX, 570, 340, 255, C.amber, e1, 'rgba(255,181,71,0.07)');
  g.text('NEXP · 2011', PCX, 360, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: e1 });
  ell(PCX, 615, 240, 185, C.amber, e2, 'rgba(255,181,71,0.07)');
  g.text('NQP · 2018', PCX, 475, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: e2 });
  ell(PCX, 680, 100, 70, C.neq, e3, C.bg);
  g.text('NP', PCX, 668, { size: 40, font: 'title', weight: 700, color: C.neq, alpha: e3 });
  g.text('open', PCX, 708, { size: 28, font: 'mono', weight: 700, color: C.muted, alpha: e3 });
  g.text('no small ACC⁰ circuits, proved only out here', PCX, 860, { size: 30, font: 'sans', color: C.fg, alpha: fade(t, 5.7, 6.2) });
}

export default {
  id: 'c2',
  shots: {
    c1: [rungs],
    c2: [bottom],
    c3: [y1987],
    c4: [{ draw: stalled, w: 2.5 }, { draw: bound, w: 9 }],
    c5: [williams],
  },
};
