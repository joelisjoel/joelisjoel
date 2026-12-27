// Chapter 3, "Smaller walls first": circuits of AND, OR and NOT gates; NP vs small circuits; Not equal's biggest
// line in OpenGoat's record, a route map to a milestone that is still open; Equal tries to build.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, rope, TD, fmt, TITLES } from '../../src/series.js';
import { rrect, ln, arrow, key, wall, gate, wire, notSub, layer, fade } from './lib.js';

// ---------- d1: Not equal studies circuits: fixed wirings of AND, OR and NOT gates, one per input size; easier to
// reason about than programs; the attack starts with weak, restricted ones (few layers: F2.21; no NOT gates: F2.22).
// The circuit computes out = (x1 AND NOT x2) OR (x3 AND x4).
const IN = [{ n: 'x1', y: 300, v: 1 }, { n: 'x2', y: 410, v: 0 }, { n: 'x3', y: 540, v: 1 }, { n: 'x4', y: 650, v: 1 }];
const IX = 420, GS = 110;
const G1 = { t: 'NOT', x: 640, y: 410 }, G2 = { t: 'AND', x: 930, y: 355 }, G3 = { t: 'AND', x: 930, y: 595 }, G4 = { t: 'OR', x: 1240, y: 475 };
const OUTX = 1520;
// one explanation line at a time under the circuit, keyed to the words
const D1_LINES = [
  { s: 'one wiring per input size', a: 4.95, b: 6.7 },
  { s: 'easier to reason about than programs', a: 6.85, b: 8.9 },
  { s: 'the attack starts with weak, restricted ones', a: 9.0, b: 99, color: C.amber },
];
function circuit(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  g.text('NOT EQUAL STUDIES CIRCUITS', W / 2, 168, { size: 40, font: 'mono', weight: 700, color: C.neq, spacing: 3, alpha: fade(t, 0.3) });
  const hot = at => t > at && t < at + 0.9 ? C.amber : C.muted;
  // values flow while "easier to reason about": every wire can be traced
  const flow = k => seg(t, 7.0 + k * 0.45, 7.4 + k * 0.45);
  const v1 = 1 - IN[1].v, v2 = IN[0].v & v1, v3 = IN[2].v & IN[3].v, v4 = v2 | v3;
  const wc = (val, k) => flow(k) >= 1 && val ? C.amber : C.muted;
  const bp = k => easeOut(seg(t, 1.9 + k * 0.45, 2.5 + k * 0.45));   // build order: layer k, from "circuits:"
  IN.forEach((x, i) => {
    const a = fade(t, 0.6 + i * 0.12, 0.3);
    g.text(x.n, IX - 70, x.y, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: a });
    g.dot(IX - 34, x.y, 9, { color: C.fg, glow: 0, alpha: a });
    if (flow(0) > 0) g.text(String(x.v), IX - 150, x.y, { size: 40, font: 'mono', weight: 700, color: x.v ? C.amber : C.muted, align: 'right', alpha: flow(0) });
  });
  // "one for each input size": this wiring is for n = 4 inputs
  const na = fade(t, 5.0, 0.3) * (1 - fade(t, 6.7, 0.3));
  if (na > 0) {
    g.with(c => { c.globalAlpha = na; c.strokeStyle = C.amber; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(IX - 218, IN[0].y - 30); c.lineTo(IX - 236, IN[0].y - 30); c.lineTo(IX - 236, IN[3].y + 30); c.lineTo(IX - 218, IN[3].y + 30); c.stroke(); });
    g.text('n = 4', IX - 205, (IN[0].y + IN[3].y) / 2, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: na });
  }
  const p1 = gate(g, G1.t, G1.x, G1.y, GS * 0.8, { alpha: 0 }), p2 = gate(g, G2.t, G2.x, G2.y, GS, { alpha: 0 });
  const p3 = gate(g, G3.t, G3.x, G3.y, GS, { alpha: 0 }), p4 = gate(g, G4.t, G4.x, G4.y, GS, { alpha: 0 });
  wire(g, [IX - 34, IN[1].y], p1.in[0], { color: wc(IN[1].v, 0), p: bp(0), xm: 520 });
  wire(g, [IX - 34, IN[0].y], p2.in[0], { color: wc(IN[0].v, 0), p: bp(1), xm: 780 });
  wire(g, p1.out, p2.in[1], { color: wc(v1, 1), p: bp(1), xm: 800 });
  wire(g, [IX - 34, IN[2].y], p3.in[0], { color: wc(IN[2].v, 0), p: bp(1), xm: 780 });
  wire(g, [IX - 34, IN[3].y], p3.in[1], { color: wc(IN[3].v, 0), p: bp(1), xm: 800 });
  wire(g, p2.out, p4.in[0], { color: wc(v2, 2), p: bp(2), xm: 1100 });
  wire(g, p3.out, p4.in[1], { color: wc(v3, 2), p: bp(2), xm: 1100 });
  wire(g, p4.out, [OUTX, G4.y], { color: wc(v4, 3), p: bp(3) });
  const ga = k => fade(t, 1.9 + k * 0.45, 0.3);
  gate(g, G1.t, G1.x, G1.y, GS * 0.8, { alpha: ga(0), color: flow(1) >= 1 ? C.amber : C.fg });
  gate(g, G2.t, G2.x, G2.y, GS, { alpha: ga(1), color: flow(2) >= 1 && v2 ? C.amber : C.fg });
  gate(g, G3.t, G3.x, G3.y, GS, { alpha: ga(1), color: flow(2) >= 1 && v3 ? C.amber : C.fg });
  gate(g, G4.t, G4.x, G4.y, GS, { alpha: ga(2), color: flow(3) >= 1 && v4 ? C.amber : C.fg });
  g.text('NOT', G1.x - 10, G1.y + 76, { size: 32, font: 'mono', weight: 700, color: hot(4.3), alpha: ga(0) });
  g.text('AND', G2.x, G2.y - 86, { size: 32, font: 'mono', weight: 700, color: hot(3.6), alpha: ga(1) });
  g.text('AND', G3.x, G3.y + 86, { size: 32, font: 'mono', weight: 700, color: hot(3.6), alpha: ga(1) });
  g.text('OR', G4.x + 10, G4.y - 86, { size: 32, font: 'mono', weight: 700, color: hot(3.9), alpha: ga(2) });
  const oa = fade(t, 3.3, 0.3);
  g.dot(OUTX, G4.y, 10, { color: flow(3) >= 1 ? C.amber : C.fg, glow: 0, alpha: oa });
  g.text('output', OUTX + 30, G4.y, { size: 38, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: oa });
  if (flow(3) > 0) g.text(String(v4), OUTX + 30, G4.y + 56, { size: 44, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: flow(3) });
  for (const L of D1_LINES) {
    const a = fade(t, L.a, 0.3) * (1 - fade(t, L.b - 0.3, 0.3));
    if (a > 0) g.text(L.s, W / 2, 776, { size: 44, font: 'sans', weight: 700, color: L.color || C.fg, alpha: a });
  }
  g.text('few layers  ·  no NOT gates  ·  …', W / 2, 834, { size: 32, font: 'mono', color: C.muted, alpha: fade(t, 10.3) });
}

// ---------- d2: proving NP has no small circuits would prove P ≠ NP (F2.19); even for the far bigger NEXP it is
// still open (F0.1, F6.1).
const CL = { x: 500, y: 520 };
function miniCircuit(g, x, y, a) {
  const s = 64;
  const pa = gate(g, 'AND', x - 60, y - 44, s, { alpha: 0 }), pb = gate(g, 'OR', x - 60, y + 44, s, { alpha: 0 }), pc = gate(g, 'AND', x + 70, y, s, { alpha: 0 });
  wire(g, pa.out, pc.in[0], { color: C.muted, width: 3, alpha: a });
  wire(g, pb.out, pc.in[1], { color: C.muted, width: 3, alpha: a });
  for (const p of [...pa.in, ...pb.in]) ln(g, p[0] - 40, p[1], p[0], p[1], { color: C.muted, width: 3, alpha: a });
  ln(g, pc.out[0], pc.out[1], pc.out[0] + 40, pc.out[1], { color: C.muted, width: 3, alpha: a });
  gate(g, 'AND', x - 60, y - 44, s, { alpha: a, width: 3 }); gate(g, 'OR', x - 60, y + 44, s, { alpha: a, width: 3 }); gate(g, 'AND', x + 70, y, s, { alpha: a, width: 3 });
}
function smallCircuits(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  const grow = easeInOut(seg(t, 4.85, 5.9));
  // the class to be walled off: NP, then the far bigger NEXP around it
  const npA = fade(t, 0.1, 0.4);
  if (grow > 0) {
    g.circle(CL.x, CL.y, lerp(150, 310, grow), { color: C.tru, width: 4, glow: 0, alpha: grow * 0.8, fill: 'rgba(214,221,217,0.035)' });
    g.text('NEXP', CL.x, CL.y - 230, { size: 72, font: 'title', weight: 700, color: C.tru, alpha: fade(t, 5.6) });
    g.text('far bigger', CL.x, CL.y - 175, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 6.6) });
  }
  g.circle(CL.x, CL.y, 150, { color: C.tru, width: 4, glow: 0, alpha: npA, fill: 'rgba(214,221,217,0.05)' });
  g.text('NP', CL.x, CL.y, { size: 96, font: 'title', weight: 700, color: C.tru, alpha: npA });
  // the wall to build (dashed: nobody has built it), and the small circuits it must keep out
  const wa = fade(t, 0.4, 0.4);
  wall(g, 880, 330, 150, 400, { rows: 8, stroke: 'rgba(0,0,0,0)', alpha: wa * 0.35 });
  wall(g, 880, 330, 150, 400, { rows: 8, dash: [9, 7], stroke: C.neq, alpha: wa });
  g.text('no small circuits', 955, 280, { size: 38, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 0.9) });
  miniCircuit(g, 1340, 530, fade(t, 1.1, 0.4));
  g.text('small circuits', 1340, 660, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 1.2) });
  // would prove P ≠ NP (P has small circuits, so a wall against NP is a wall against P too: F2.19)
  const im = fade(t, 2.3, 0.35) * (1 - fade(t, 4.6, 0.4));
  if (im > 0) {
    arrow(g, 1080, 800, 1250, 800, { color: C.neq, width: 5, alpha: im, p: easeOut(seg(t, 2.3, 2.8)) });
    g.text('P ≠ NP', 1300, 800, { size: 80, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: im });
    g.text('would follow', 1300, 852, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: im });
  }
  const op = fade(t, 6.4, 0.35);
  g.text('still open', 955, 790, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: op });
  g.text('even here', 955, 840, { size: 30, font: 'sans', color: C.muted, alpha: fade(t, 6.9) });
}

// ---------- d3: OpenGoat's record: Not equal's biggest line, a route map to NEXP ⊄ P/poly (still open: F0.1, F6.1).
// Its name and checked steps come from tour.json (TD.sides.ne.lines[0]).
const BIG = TD.sides.ne.lines[0];
const PROVED = BIG.counts.proved;   // 2,002 on the Dec 13 record
const START = [230, 540], GOAL = [1650, 540], GOAL_R = 64, LANE_END = 1450;
const LANES = [362, 482, 602, 722];
// route names from the line's own title in the record ("easy witness chain, hard table verifier, circuits bridge, others found")
const LANE_NAMES = ['easy witness', 'hard table verifier', 'circuits bridge', 'others'];
const LANE_NODES = LANES.map((y, k) => { const R = rng(60 + k), xs = []; let x = 380; while (x < LANE_END - 40) { xs.push(x); x += 120 + R() * 110; } return xs; });
const STEPS = layer(c => {   // one small square per checked step, packed along the four routes
  const R = rng(2002);
  c.fillStyle = C.tru;
  for (let i = 0; i < PROVED; i++) {
    const k = i % LANES.length, x = 400 + R() * (LANE_END - 440), y = LANES[k] + (R() - 0.5) * 40;
    c.globalAlpha = 0.55 + R() * 0.4; c.fillRect(x - 2.4, y - 2.4, 4.8, 4.8);
  }
});
function routeMap(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  g.text("OPENGOAT'S RECORD", 140, 140, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', spacing: 3, alpha: fade(t, 0.05, 0.3) });
  g.text(BIG.name, 140, 208, { size: 56, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 0.9, 0.35) });
  g.text("Not equal's line with the most checked steps", 140, 262, { size: 32, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.0) });
  // routes: from the start, out along four lanes, each a chain of implications
  const rp = k => easeInOut(seg(t, 2.6 + k * 0.25, 4.0 + k * 0.25));
  g.dot(START[0], START[1], 16, { color: C.neq, glow: 0, alpha: fade(t, 2.4, 0.3) });
  LANES.forEach((y, k) => {
    const p = rp(k);
    g.path([START, [360, y], [LANE_END, y]], { color: C.neq, width: 4, glow: 0, alpha: 0.3 * fade(t, 0, 0.35) });   // the map, waiting
    g.path([START, [360, y], [LANE_END, y]], { color: C.neq, width: 4, glow: 0, alpha: 0.75, progress: p });
    LANE_NODES[k].forEach(x => { if (360 + (LANE_END - 360) * p > x) g.dot(x, y, 8, { color: C.neq, glow: 0 }); });
    g.text(LANE_NAMES[k], 400, y - 38, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: fade(t, 3.2 + k * 0.25) * (1 - fade(t, 9.65, 0.3)) });
  });
  // the checked steps fill the routes as the count runs
  const fill = easeOut(seg(t, 9.85, 10.9));
  if (fill > 0) g.with(c => { c.beginPath(); c.rect(0, 0, 400 + (LANE_END - 400) * fill, H); c.clip(); c.drawImage(STEPS, 0, 0); });
  const ca = fade(t, 9.75, 0.3);
  g.text(fmt(PROVED * fill), 1650, 210, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: ca });
  g.text('checked steps', 1650, 282, { size: 34, font: 'sans', color: C.muted, alpha: ca });
  // the milestone, and the one unproved link on every route
  const ma = fade(t, 4.65, 0.4);
  g.with(c => { c.setLineDash([12, 10]); g.circle(GOAL[0], GOAL[1], GOAL_R, { color: C.amber, width: 5, glow: 0, alpha: ma }); });
  notSub(g, 'NEXP', 'P/poly', GOAL[0], GOAL[1] - 172, { size: 58, color: C.fg, opColor: C.amber, alpha: fade(t, 5.85, 0.35) });
  g.text('milestone', GOAL[0], GOAL[1] + 112, { size: 32, font: 'sans', color: C.muted, alpha: ma });
  const gap = fade(t, 11.5, 0.3), pulse = 0.55 + 0.45 * Math.sin(t * 5);
  LANES.forEach((y, k) => {
    if (rp(k) < 1) return;
    const a = Math.atan2(GOAL[1] - y, GOAL[0] - LANE_END), ex = GOAL[0] - Math.cos(a) * (GOAL_R + 12), ey = GOAL[1] - Math.sin(a) * (GOAL_R + 12);
    ln(g, LANE_END, y, ex, ey, { color: C.amber, width: 4, dash: [6, 10], alpha: 0.5 + 0.5 * gap * pulse });
  });
  g.text('still open', GOAL[0], GOAL[1] + 168, { size: 56, font: 'title', weight: 700, color: C.amber, alpha: gap });
  g.text('each route: one link still unproved', 940, 840, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 12.0) });
}

// ---------- d4: Equal, meanwhile, tries to build one fast method. Next: the case for not equal.
function equalBuilds(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t;
  g.text('EQUAL', W / 2, 250, { size: 110, font: 'title', weight: 700, color: C.eq, alpha: fade(t, 0, 0.3) });
  g.text('tries to build one fast method', W / 2, 330, { size: 40, font: 'sans', color: C.muted, alpha: fade(t, 0.5) });
  // the blueprint of a whole method, dashed; the built part, solid, still short of it
  const bits = [0.34, 0.2, 0.3, 0.16];
  key(g, 1180, 560, 300, { color: C.muted, width: 5, dash: [10, 10], bits, alpha: fade(t, 0, 0.3) * 0.7 });
  key(g, 1180, 560, 300, { color: C.eq, width: 12, build: 0.84 * easeOut(seg(t, 0.15, 2.7)), bits });
}
function next(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t;
  g.text('NEXT', W / 2, 340, { size: 44, font: 'mono', weight: 700, color: C.amber, spacing: 8, alpha: fade(t, 0.3) });
  g.text(TITLES[2], W / 2, 460, { size: 140, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(t, 0.6, 1.2)) });
  g.text('and why most experts believe it', W / 2, 570, { size: 44, font: 'sans', color: C.muted, alpha: fade(t, 2.3) });
  rope(g, { y: 690, x0: 660, x1: 1260, lean: 0.4 * seg(t, 1.2, 3.2), p: seg(t, 0.8, 2.0), width: 5 });
}

export default {
  id: 'c3',
  shots: {
    d1: [circuit],
    d2: [smallCircuits],
    d3: [routeMap],
    d4: [{ draw: equalBuilds, w: 3.05 }, { draw: next, w: 4.45, wipe: true }],
  },
};
