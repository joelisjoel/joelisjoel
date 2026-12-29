// Chapter 1 of video 4, "How attempts die": the bolt (one bad input ends an Equal method), OpenGoat's Dec 17 example
// (a graph that slips past a hoped-for three-colouring test, drawn as an illustration), the staircase (a Not equal
// argument stalls under a barrier), the asymmetry, OpenGoat's Dec 21 ceiling, and the rates of steps shown false.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp } from '../../src/ease.js';
import { ground, TD, fmt, MAP_DAY } from '../../src/series.js';
import { machine, wall, hatch, stairs, climber, report, NEWS, numberIn, RATE, card, check, cross, clock, arrow, box, fade, out, mix } from './lib.js';

// ---------------------------------------------------------------------------------------------------------------------
// b1 "An Equal attempt can die in a single stroke. | One bad input, | where the method fails or runs too slowly, | and it
// is over." (pauses 2.30–2.90, 3.86–4.02, 6.21–6.33). F4.2: an Equal attempt is refuted by one input where it fails or
// runs slowly. A method reads inputs off a belt; every one passes until a red one stops it.
const B1 = { mx: 960, my: 320, mw: 420, mh: 250, belt: 640, sp: 165, v: 330, R: 9, tStop: 3.3 };
const B1BITS = Array.from({ length: 16 }, (_, k) => (22 - 9 + k).toString(2).padStart(5, '0'));   // inputs in counting order: the tenth is 10110
function oneStroke(g, s) {
  ground(g);
  const lt = s.lt, { mx, my, mw, mh, belt, sp, v, R, tStop } = B1;
  // how far the belt still has to run before the red card sits under the reader (eases to a stop)
  const d = Math.max(0, tStop - lt), rem = v * (d >= 0.45 ? d - 0.225 : d * d / 0.9);
  g.line(0, belt + 70, W, belt + 70, { color: '#5d6a63', width: 3, glow: 0 });
  const bad = lt > tStop - 0.05, failA = easeOut(seg(lt, tStop - 0.05, tStop + 0.25));
  for (let k = 0; k < B1BITS.length; k++) {
    const x = mx - rem + (R - k) * sp; if (x < -100 || x > W + 100) continue;
    const isBad = k === R, passed = x > mx + 60, edge = seg(Math.min(x, W - x), 156, 236);
    card(g, x, belt, B1BITS[k], { state: isBad ? 'bad' : passed ? 'ok' : 'wait', alpha: edge });   // gone before the title-safe edge
    if (passed && !isBad) check(g, x, belt + 120, 44, { color: C.tru, width: 6, p: Math.min(edge, seg(x, mx + 60, mx + 140)) });
  }
  // the reader: a beam from the method down to the belt, lit as each card passes under it
  const under = B1BITS.some((_, k) => Math.abs(mx - rem + (R - k) * sp - mx) < 50);
  g.line(mx, my + mh / 2, mx, belt - 66, { color: bad ? C.neq : C.eq, width: 4, glow: 0, alpha: under || bad ? 0.95 : 0.35 });
  const crack = easeInOut(seg(lt, 6.3, 6.8));
  machine(g, mx, my, { w: mw, h: mh, seed: 3, fail: failA * (1 - crack), crack });
  g.text('an Equal attempt', mx, 140, { size: 38, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 0.5) * out(lt, 6.0, 0.3) });
  // fails, or runs too slowly
  const xL = mx + mw / 2 + 90;
  const a1 = fade(lt, 4.5), a2 = fade(lt, 5.3);
  cross(g, xL, my - 50, 40, { p: seg(lt, 4.4, 4.8), alpha: a1 });
  g.text('wrong answer', xL + 46, my - 48, { size: 40, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: a1 });
  clock(g, xL, my + 50, 22, { t: lt, alpha: a2 });
  g.text('too slow', xL + 46, my + 52, { size: 40, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: a2 });
  g.text('one bad input', mx - 230, belt - 110, { size: 38, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 3.0) });
  // and it is over
  const ov = easeOut(seg(lt, 6.35, 6.75));
  if (ov > 0) g.text('REFUTED', mx, 140, { size: 96, font: 'title', weight: 700, color: C.neq, alpha: ov });
}

// ---------------------------------------------------------------------------------------------------------------------
// b2 "OpenGoat reported an example on December 17th: | a graph of at most sixteen dots slipped past a hoped-for shortcut
// for three-colouring." (pause 2.81–3.32). Their report A-404 (TD.news.styles), not checked by us. We don't have their
// graph: the drawing is an illustration, the Grötzsch graph (11 dots, no 3-colouring), coloured greedily until a dot
// has no color left. The "at most N dots" figure is read from the report's own title.
const A404 = NEWS['A-404'] || { title: '' };
const DOTS = numberIn(A404.title, /at most (\w+) dots/i);
const K3 = ['#7fd6a0', '#b9a2ff', '#d6ddd9'];   // the three colours (not the sides' blue and red)
const GG = (() => {   // Grötzsch graph: outer 5-cycle u, inner v (v_i joined to u_i's neighbours), hub w joined to all v
  const cx = 600, cy = 520, R = 240, r = 125, pts = [], E = [];
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  pts.push([cx, cy]);
  for (let i = 0; i < 5; i++) { E.push([i, (i + 1) % 5]); E.push([5 + i, (i + 4) % 5]); E.push([5 + i, (i + 1) % 5]); E.push([10, 5 + i]); }
  const nb = pts.map((_, i) => E.filter(e => e.includes(i)).map(e => e[0] === i ? e[1] : e[0]));
  const col = [], order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; let stuck = -1;
  for (const i of order) { const used = new Set(nb[i].map(j => col[j]).filter(c => c !== undefined)); const c = [0, 1, 2].find(c => !used.has(c)); if (c === undefined) { stuck = i; break; } col[i] = c; }
  return { pts, E, nb, col, order, stuck, cx, cy };
})();
function threeColour(g, s) {
  ground(g);
  const lt = s.lt;
  report(g, 'A-404', fade(lt, 0.1, 0.5));
  // the rule: three colours, linked dots differ
  const ra = fade(lt, 0.8) * out(lt, 2.9, 0.35);
  if (ra > 0) {
    const T = [[960, 400], [860, 570], [1060, 570]];
    [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => g.line(...T[a], ...T[b], { color: C.muted, width: 4, glow: 0, alpha: ra }));
    T.forEach(([x, y], i) => g.dot(x, y, 30, { color: K3[i], glow: 0, alpha: ra * fade(lt, 1.0 + i * 0.25, 0.3) }));
    g.text('three colors · linked dots differ', 960, 690, { size: 44, font: 'sans', weight: 700, color: C.fg, alpha: ra });
  }
  // the graph (an illustration), dots then links
  const ga = fade(lt, 3.3, 0.3), { pts, E, col, order, stuck } = GG;
  const stuckAt = 6.0 + (order.indexOf(stuck)) * 0.13 + 0.15, stA = easeOut(seg(lt, stuckAt, stuckAt + 0.3));
  if (ga > 0) {
    E.forEach(([a, b], k) => { const p = seg(lt, 3.6 + k * 0.03, 4.0 + k * 0.03); if (p > 0) g.line(pts[a][0], pts[a][1], lerp(pts[a][0], pts[b][0], p), lerp(pts[a][1], pts[b][1], p), { color: (a === stuck || b === stuck) && stA > 0 ? mix(C.muted, C.amber, stA) : C.muted, width: 3.5, glow: 0, alpha: 0.85 }); });
    pts.forEach(([x, y], i) => {
      const a = easeOut(seg(lt, 3.3 + i * 0.04, 3.6 + i * 0.04)); if (a <= 0) return;
      const k = order.indexOf(i), tc = 6.0 + k * 0.13, filled = col[i] !== undefined && lt > tc;
      g.with(c => { c.globalAlpha *= a; c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2); c.fillStyle = filled ? K3[col[i]] : C.bg; c.fill(); c.strokeStyle = filled ? K3[col[i]] : C.muted; c.lineWidth = 4; c.stroke(); });
    });
    if (stA > 0) { const [x, y] = pts[stuck], pulse = 1 + 0.15 * Math.sin((lt - stuckAt) * 9); g.circle(x, y, 38 * pulse, { color: C.neq, width: 6, glow: 0, alpha: stA }); g.text('?', x, y + 2, { size: 36, font: 'mono', weight: 700, color: C.neq, alpha: stA }); }
    g.text(`${DOTS ? `≤ ${DOTS} dots · ` : ''}illustration`, GG.cx, 830, { size: 32, font: 'mono', color: C.muted, alpha: ga });
  }
  // the hoped-for shortcut: a quick test that says the graph can be coloured
  const bx = 1170, by = 300, bw = 520, bh = 230, ta = fade(lt, 4.6);
  arrow(g, 870, 470, bx - 20, by + bh / 2, { color: C.muted, width: 5, p: easeOut(seg(lt, 4.6, 5.1)) });
  box(g, bx, by, bw, bh, { stroke: C.fg, fill: C.field, width: 3, alpha: ta });
  g.text('hoped-for shortcut', bx + bw / 2, by + 52, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: ta });
  const pa = backOut(seg(lt, 5.3, 5.7));
  if (pa > 0) {
    g.text('PASS', bx + bw / 2 - 30, by + 150, { size: 84, font: 'title', weight: 700, color: C.amber, alpha: clamp(pa) });
    check(g, bx + bw / 2 + 110, by + 145, 54, { color: C.amber, width: 8, p: seg(lt, 5.4, 5.8) });
  }
  // ...but no colour is left for one dot: the shortcut was wrong
  const wa = fade(lt, stuckAt + 0.2);
  if (wa > 0) {
    g.line(bx + 60, by + 150, lerp(bx + 60, bx + bw - 60, easeOut(seg(lt, stuckAt + 0.2, stuckAt + 0.6))), by + 150, { color: C.neq, width: 8, glow: 0 });
    g.text('no color left', bx + bw / 2, by + bh + 70, { size: 44, font: 'sans', weight: 700, color: C.neq, alpha: wa });
    g.text('one graph breaks the shortcut', bx + bw / 2, by + bh + 130, { size: 36, font: 'sans', color: C.fg, alpha: fade(lt, stuckAt + 0.8) });
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// b3 "A Not equal attempt rarely dies like that. | It stalls, | against a barrier that says this kind of argument can never
// go far enough." (pauses 2.39–2.89, 3.63–3.74). F4.2; the staircase AC⁰ → AC⁰[p] → ACC⁰ (F2.21, F2.23, F2.24) under the
// natural proofs barrier (F2.17, Razborov–Rudich 1994; drawn between ACC⁰ and TC⁰ as in the tour, F2.39). Above it,
// still open: TC⁰ (F2.25) and P/poly, the top rung (F2.19).
const ST = { x0: 240, ground: 800, sw: 270, dh: 125, barY: 318, barH: 24 };
const hop = (lt, t0, t1, a, b, peak = 60) => { const q = easeInOut(seg(lt, t0, t1)); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(Math.PI * q) * peak]; };
export function climbPos(lt, tops, { barY, barH }, t = 0) {
  const r = 22, start = [130, ST.ground - r], P = tops.map(([x, y]) => [x, y - r - 2]);
  if (lt < 0.95) return lt < 0.55 ? start : hop(lt, 0.55, 0.95, start, P[0]);
  if (lt < 1.5) return hop(lt, 1.1, 1.5, P[0], P[1]);
  if (lt < 2.05) return hop(lt, 1.65, 2.05, P[1], P[2]);
  // bumps against the underside of the barrier, then rests: stalled, not fallen
  const ceil = barY + barH + r, B = [[2.9, 3.3], [3.4, 3.75], [3.9, 4.2]];
  for (const [a, b] of B) if (lt >= a && lt < b) { const q = seg(lt, a, b), h = Math.sin(Math.PI * q); return [P[2][0], lerp(P[2][1], ceil, h)]; }
  return P[2];
}
function staircase(g, s) {
  ground(g);
  const lt = s.lt, { x0, ground: gy, sw, dh, barY, barH } = ST;
  const tops = stairs(g, { x0, ground: gy, sw, dh, p: seg(lt, 0, 1.2) });
  // the barrier, highlighted when it is named
  const hb = fade(lt, 3.7, 0.3), hit = [3.1, 3.58, 4.05].reduce((a, t) => Math.max(a, lt > t ? Math.exp(-(lt - t) * 5) : 0), 0);
  hatch(g, 100, barY, 1720, barH, { alpha: 0.55 + 0.45 * Math.max(hb, hit), p: easeOut(seg(lt, 0.3, 1.3)) });
  g.text('natural proofs barrier · 1994', 110, barY - 34, { size: 38, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: hb });
  // beyond the barrier, out of reach: the rungs still open and the goal
  const ga = fade(lt, 4.6, 0.6);
  if (ga > 0) {
    const gx = [1110, 1390], gt = [228, 150];
    gx.forEach((x, i) => g.with(c => { c.globalAlpha *= ga * 0.8; c.setLineDash([10, 10]); c.strokeStyle = C.neq; c.lineWidth = 3; c.strokeRect(x, gt[i], sw - 6, barY - gt[i] - 6); }));
    g.text('TC⁰', 1128, 268, { size: 32, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: ga });
    g.text('P/poly', 1408, 190, { size: 32, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: ga });
    g.circle(1760, 110, 22, { color: C.neq, width: 5, glow: 0, alpha: ga });
    g.text('P ≠ NP', 1720, 110, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: ga });
  }
  g.text('stalled, not refuted', 1430, 520, { size: 48, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 3.0) });
  g.text('an argument about every method', 1430, 590, { size: 34, font: 'mono', color: C.muted, alpha: fade(lt, 5.4) });
  const [cx, cy] = climbPos(lt, tops, ST);
  climber(g, cx, cy, { r: 22, alpha: fade(lt, 0.3, 0.3) });
}

// ---------------------------------------------------------------------------------------------------------------------
// b3b "The asymmetry is built in. | Killing a method takes one example. | Killing a style of argument takes a theorem about
// every proof of that style." (pauses 1.49–1.76, 3.48–3.78). F4.2; the theorems that do this: relativization (Baker,
// Gill, Solovay 1975, F2.16), natural proofs (Razborov, Rudich 1994, F2.17), algebrization (Aaronson, Wigderson 2008, F2.18).
const CH = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) CH.push({ x: 1110 + j * 185, y: 390 + i * 82, n: 3 });   // sixteen proofs of one style, drawn alike; the number stands for "every"
function asymmetry(g, s) {
  ground(g);
  const lt = s.lt;
  const dv = easeInOut(seg(lt, 0, 0.8));
  g.line(960, 500 - 330 * dv, 960, 500 + 330 * dv, { color: C.rule, width: 3, glow: 0 });
  g.text('kill a method', 480, 170, { size: 76, font: 'title', weight: 700, color: C.eq, alpha: fade(lt, 0.2) });
  g.text('kill a style of argument', 1440, 170, { size: 76, font: 'title', weight: 700, color: C.neq, alpha: fade(lt, 0.7) });
  // left: one machine, one red input
  const ma = fade(lt, 1.7, 0.4), q = easeOut(seg(lt, 1.9, 2.5)), xb = lerp(110, 250, q);
  machine(g, 540, 440, { w: 320, h: 210, seed: 3, alpha: ma, fail: easeOut(seg(lt, 2.5, 2.7)) });
  card(g, xb, 440, '10110', { s: 110, state: 'bad', alpha: clamp(q * 3) });
  cross(g, 540, 440, 120, { p: seg(lt, 2.55, 2.85), width: 12 });
  g.text('one example', 480, 680, { size: 52, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 2.9) });
  // right: every proof of the style, under one theorem
  const kill = easeOut(seg(lt, 6.2, 6.8));
  CH.forEach((c, k) => {
    const a = fade(lt, 3.8 + k * 0.05, 0.35); if (a <= 0) return;
    const col = mix(C.neq, '#5d6a63', kill), pts = Array.from({ length: c.n }, (_, i) => [c.x + i * 46, c.y]);
    g.path(pts, { color: col, width: 4, glow: 0, alpha: a });
    pts.forEach(([x, y]) => g.dot(x, y, 10, { color: col, glow: 0, alpha: a }));
  });
  const bp = easeInOut(seg(lt, 5.3, 5.9)), L = 1080, Rr = 1800, by = 330;
  if (bp > 0) {
    const m = (L + Rr) / 2;
    g.path([[m - (m - L) * bp, by + 22], [m - (m - L) * bp, by], [m + (Rr - m) * bp, by], [m + (Rr - m) * bp, by + 22]], { color: C.amber, width: 6, glow: 0 });
    g.text('a theorem about every proof', 1440, 280, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 5.5) });
  }
  if (kill > 0) hatch(g, L, by + 30, Rr - L, 300, { alpha: kill * 0.35, step: 34 });
  [['relativization', '1975'], ['natural proofs', '1994'], ['algebrization', '2008']].forEach(([n, y], i) => {
    const a = fade(lt, 6.9 + i * 0.35);
    g.text(n, 1430, 710 + i * 50, { size: 36, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: a });
    g.text(y, 1460, 710 + i * 50, { size: 36, font: 'mono', color: C.amber, align: 'left', alpha: a });
  });
}

// ---------------------------------------------------------------------------------------------------------------------
// b4 "Their example, December 21st: | a proved ceiling on a classic way of showing formulas must be large, | the method
// that compares inputs differing in a single spot." (pauses 1.85–2.19, 5.81–6.10). Their report A-423 (not checked by
// us): a ceiling on that method for "is there a dot linked to all others?". The method: count pairs of inputs, one a
// yes and one a no, that differ in one spot; Khrapchenko 1971 (C2). Here the inputs are small networks, one link apart.
const PAIRS = [   // 5 dots; hub h joined to all; extra links; the link (h, cut) removed in the "no" network
  { h: 0, extra: [[1, 2]], cut: 3 },
  { h: 2, extra: [[0, 4]], cut: 0 },
  { h: 4, extra: [[1, 3]], cut: 2 },
];
function mini(g, cx, cy, P, yes, a, pulse) {
  const pts = Array.from({ length: 5 }, (_, i) => { const t = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + 56 * Math.cos(t), cy + 50 * Math.sin(t)]; });
  const E = [...[0, 1, 2, 3, 4].filter(i => i !== P.h).map(i => [P.h, i]), ...P.extra];
  E.forEach(([u, v]) => {
    const isCut = (u === P.h && v === P.cut) || (v === P.h && u === P.cut);
    if (isCut) g.with(c => { c.globalAlpha *= a; c.strokeStyle = C.amber; c.lineWidth = 5 + 3 * pulse; if (!yes) c.setLineDash([7, 8]); c.globalAlpha *= yes ? 1 : 0.7; c.beginPath(); c.moveTo(...pts[u]); c.lineTo(...pts[v]); c.stroke(); });
    else g.line(...pts[u], ...pts[v], { color: C.muted, width: 3.5, glow: 0, alpha: a });
  });
  pts.forEach(([x, y], i) => g.dot(x, y, 11, { color: yes && i === P.h ? C.fg : C.muted, glow: 0, alpha: a }));
}
function ceiling(g, s) {
  ground(g);
  const lt = s.lt;
  report(g, 'A-423', fade(lt, 0.1, 0.5));
  // the meter: how large formulas must be, by this method, rising pair by pair to the proved ceiling
  const mx = 1300, mw = 150, base = 800, ceilY = 400;
  const ca = easeOut(seg(lt, 2.15, 2.6)), cy = ceilY - (1 - ca) * 120;
  g.line(mx - 40, base, mx + mw + 40, base, { color: '#5d6a63', width: 3, glow: 0, alpha: fade(lt, 2.0) });
  const steps = [[3.0, 0.42], [3.9, 0.74], [4.8, 0.92], [5.5, 1.0]];
  let lvl = 0; for (const [t, v] of steps) lvl = lerp(lvl, v, easeOut(seg(lt, t + 0.2, t + 0.6)));
  const bump = lt > 5.9 ? 10 * Math.exp(-(lt - 5.9) * 4) * Math.abs(Math.sin((lt - 5.9) * 10)) : 0;
  const top = lerp(base, ceilY + 26, lvl) + bump;
  if (lvl > 0) g.with(c => { c.fillStyle = 'rgba(255,95,100,0.22)'; c.fillRect(mx, top, mw, base - top); c.strokeStyle = C.neq; c.lineWidth = 4; c.strokeRect(mx, top, mw, base - top); });
  hatch(g, mx - 120, cy, mw + 360, 26, { alpha: ca });
  g.text('proved ceiling', mx + mw + 250, cy - 36, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: fade(lt, 2.3) });
  ['how large', 'formulas must be'].forEach((t, i) => g.text(t, mx + mw + 40, 600 + i * 46, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(lt, 4.2) }));
  g.text('by this method', mx + mw + 40, 700, { size: 32, font: 'sans', color: C.muted, align: 'left', alpha: fade(lt, 4.6) });
  // left: the pairs, a yes network and a no network that differ in one link
  g.text('is one dot linked to all others?', 470, 295, { size: 38, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 2.8) });
  PAIRS.forEach((P, i) => {
    const t = steps[i][0], a = fade(lt, t, 0.35), y = 405 + i * 130;
    const pulse = Math.max(lt > 7.4 ? Math.exp(-(lt - 7.4) * 3) : 0, lt > 8.25 ? Math.exp(-(lt - 8.25) * 3) : 0);
    mini(g, 300, y, P, true, a, pulse); mini(g, 640, y, P, false, a, pulse);
    g.text('yes', 190, y, { size: 32, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: a });
    g.text('no', 750, y, { size: 32, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: a });
    g.text('↔', 470, y, { size: 44, font: 'mono', color: C.amber, alpha: a });
    // each pair feeds the meter
    const f = seg(lt, t + 0.1, t + 0.55);
    if (f > 0 && f < 1) g.dot(lerp(820, mx + mw / 2, easeInOut(f)), lerp(y, lerp(base, ceilY, steps[i][1]) + 10, easeInOut(f)) - Math.sin(Math.PI * f) * 60, 9, { color: C.amber, glow: 0 });
  });
  g.text('inputs one spot apart', 470, 760, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 6.6) });
  g.text('the classic way, since Khrapchenko 1971', 470, 808, { size: 30, font: 'mono', color: C.muted, alpha: fade(lt, 7.6) });
}

// ---------------------------------------------------------------------------------------------------------------------
// b5 "So the record differs by style. | On Equal, about seven in every hundred settled steps were shown false. | On Not
// equal, about one in a hundred." (pauses 1.61–1.92, 5.68–6.09). Rates from TD.sides.*.counts, refuted ÷ (proved +
// refuted) (C7); each grid is 100 settled steps; the rounded number shown false is lit amber, counted from the first square.
const SIDES = [
  { key: 'eq', name: 'EQUAL', color: C.eq, zone: 'rgba(77,163,255,0.30)', gx: 110, fx: 790, fill: [2.1, 3.6], hot: 5.0, num: 2.6 },
  { key: 'ne', name: 'NOT EQUAL', color: C.neq, zone: 'rgba(255,95,100,0.30)', gx: 1040, fx: 1706, fill: [6.25, 7.0], hot: 7.15, num: 7.1 },
];
const HOT = Object.fromEntries(SIDES.map(sd => [sd.key, new Set(Array.from({ length: Math.round(RATE[sd.key]) }, (_, i) => i))]));
function grid100(g, sd, lt, { gy = 300, dim = 0 } = {}) {
  const cs = 38, gap = 8, set = HOT[sd.key];
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10, x = sd.gx + c * (cs + gap), y = gy + r * (cs + gap);
    const f = easeOut(seg(lt, lerp(sd.fill[0], sd.fill[1], i / 100), lerp(sd.fill[0], sd.fill[1], i / 100) + 0.25));
    const hot = set.has(i) ? easeOut(seg(lt, sd.hot + (i % 7) * 0.05, sd.hot + 0.3 + (i % 7) * 0.05)) : 0;
    g.with(cx => {
      cx.globalAlpha = 1 - dim * 0.6;
      cx.strokeStyle = 'rgba(152,165,158,0.25)'; cx.lineWidth = 1.5; cx.strokeRect(x, y, cs, cs);
      if (f > 0) { cx.globalAlpha = (1 - dim * 0.6) * f; cx.fillStyle = sd.zone; cx.fillRect(x, y, cs, cs); }
      if (hot > 0) { cx.globalAlpha = (1 - dim * 0.6) * hot; cx.fillStyle = C.amber; cx.fillRect(x - 2 * hot, y - 2 * hot, cs + 4 * hot, cs + 4 * hot); }
    });
  }
}
function rates(g, s) {
  ground(g);
  const lt = s.lt;
  SIDES.forEach((sd, k) => {
    const c = TD.sides[sd.key].counts, ha = fade(lt, 0.2 + k * 0.4);
    g.text(sd.name, sd.gx + 226, 240, { size: 68, font: 'title', weight: 700, color: sd.color, alpha: ha });
    grid100(g, sd, lt);
    const na = easeOut(seg(lt, sd.num, sd.num + 0.4));
    g.text(RATE[sd.key].toFixed(1), sd.fx, 470, { size: 170, font: 'title', weight: 700, color: sd.color, alpha: na });
    g.text('in 100', sd.fx, 580, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: na });
    g.text('shown false', sd.fx, 630, { size: 36, font: 'sans', color: C.amber, alpha: easeOut(seg(lt, sd.hot, sd.hot + 0.4)) });
    g.text(`${fmt(c.refuted)} of ${fmt(c.proved + c.refuted)}`, sd.fx, 700, { size: 30, font: 'mono', color: C.muted, alpha: easeOut(seg(lt, sd.hot + 0.3, sd.hot + 0.7)) });
  });
  g.text(`settled = proved or shown false · OpenGoat's record, by ${MAP_DAY}`, 960, 830, { size: 30, font: 'mono', color: C.muted, alpha: fade(lt, 4.0) });
}

// ---------------------------------------------------------------------------------------------------------------------
// b6 "Most are small checks inside larger lines. | The gap fits the two styles, | and says nothing about who is right."
// (pauses 2.51–2.91, 4.37–4.46). C7: the record can't say how a step died; most are small checks inside larger lines.
function smallChecks(g, s) {
  ground(g);
  const lt = s.lt, y = 430, xs = Array.from({ length: 10 }, (_, i) => 200 + i * 150);
  const lp = easeInOut(seg(lt, 0.0, 0.9)), go = fade(lt, 1.6);
  g.path(xs.map(x => [x, y]), { color: C.tru, width: 5 + 3 * go, glow: 0, progress: lp });
  arrow(g, xs.at(-1), y, xs.at(-1) + 130, y, { color: C.tru, width: 5 + 3 * go, p: seg(lt, 0.85, 1.1) });
  xs.forEach((x, i) => { if (lp * 9 >= i) g.dot(x, y, 16, { color: C.tru, glow: 0 }); });
  const subs = [1, 3, 4, 6, 8], badSub = 6;
  subs.forEach((i, k) => {
    const a = fade(lt, 0.4 + k * 0.08, 0.3), x = xs[i], yb = y + 120, isBad = i === badSub;
    const hot = isBad ? easeOut(seg(lt, 0.9, 1.2)) : 0;
    g.line(x, y + 16, x, yb - 12, { color: C.muted, width: 3, glow: 0, alpha: a });
    g.dot(x, yb, 12, { color: hot ? C.amber : C.muted, glow: 0, alpha: a });
    if (hot) cross(g, x, yb + 50, 36, { color: C.amber, p: seg(lt, 1.0, 1.3), width: 6 });
  });
  g.text('one small check, shown false', xs[badSub], 690, { size: 38, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 1.1) });
  g.text('the line goes on', 1550, y - 70, { size: 44, font: 'sans', weight: 700, color: C.tru, alpha: go });
}
function styleGap(g, s) {
  ground(g);
  const lt = s.lt, dim = easeOut(seg(lt, 4.45, 4.9));
  const a = (1 - 0.65 * dim) * fade(lt, 2.75, 0.3);
  g.text(RATE.eq.toFixed(1), 480, 330, { size: 170, font: 'title', weight: 700, color: C.eq, alpha: a });
  g.text(RATE.ne.toFixed(1), 1440, 330, { size: 170, font: 'title', weight: 700, color: C.neq, alpha: a });
  g.text(`in 100 shown false, by ${MAP_DAY}`, 480, 440, { size: 34, font: 'sans', color: C.muted, alpha: a });
  g.text(`in 100 shown false, by ${MAP_DAY}`, 1440, 440, { size: 34, font: 'sans', color: C.muted, alpha: a });
  // the two styles in miniature: a method broken in one stroke; an argument stalled under a barrier
  machine(g, 480, 600, { w: 210, h: 140, seed: 3, alpha: a, fail: 1 });
  cross(g, 480, 600, 70, { alpha: a, width: 9 });
  hatch(g, 1300, 530, 280, 16, { alpha: a });
  g.with(c => { c.globalAlpha = a; c.strokeStyle = C.neq; c.fillStyle = 'rgba(255,95,100,0.16)'; c.lineWidth = 3; [[1310, 650, 60], [1380, 620, 90], [1450, 590, 120]].forEach(([x, y, hh]) => { c.fillRect(x, 680 - hh, 64, hh); c.strokeRect(x, 680 - hh, 64, hh); }); });
  climber(g, 1482, 572, { r: 14, alpha: a });
  g.text('fits the two styles', 960, 760, { size: 46, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 3.0) * (1 - dim) });
  // says nothing about who is right
  if (dim > 0) {
    g.text('?', 960, 470, { size: 260, font: 'title', weight: 700, color: C.tru, alpha: dim });
    g.text('not evidence for either side', 960, 790, { size: 50, font: 'sans', weight: 700, color: C.tru, alpha: dim });
  }
}

export default {
  id: 'c1',
  shots: {
    b1: [oneStroke],
    b2: [threeColour],
    b3: [staircase],
    b3b: [asymmetry],
    b4: [ceiling],
    b5: [rates],
    b6: [{ draw: smallChecks, w: 2.75 }, { draw: styleGap, w: 4.75 }],
  },
};
