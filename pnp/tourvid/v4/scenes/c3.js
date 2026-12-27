// Chapter 3 of video 4, "Where they meet": Williams' bridge from faster algorithms to lower bounds (2010), in Williams' words,
// ACC⁰ (2011), why it works (a contradiction with a time hierarchy theorem), the natural-proofs caveat, "ironic
// complexity theory", and autumn 2026, when both styles moved at once.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp } from '../../src/ease.js';
import { ground, TD } from '../../src/series.js';
import { machine, wall, hatch, stairs, climber, arrow, check, cross, box, rich, fade, out, mix } from './lib.js';

// ---------------------------------------------------------------------------------------------------------------------
// d1 "But the two styles are not strangers. | In 2010, Ryan Williams found a bridge between them." (pause 1.93–2.30;
// "Ryan Williams" ≈ 3.55, "bridge" ≈ 4.7). F2.28: Williams, STOC 2010.
function bridgeArc(g, x0, x1, y, rise, p, { color = C.amber, alpha = 1 } = {}) {
  if (p <= 0) return;
  const N = 40, pts = [], deck = [[x0, y], [lerp(x0, x1, p), y]];
  for (let i = 0; i <= N * p; i++) { const u = i / N; pts.push([lerp(x0, x1, u), y - Math.sin(Math.PI * u) * rise]); }
  g.path(deck, { color, width: 7, glow: 0, alpha });
  if (pts.length > 1) g.path(pts, { color, width: 6, glow: 0, alpha });
  for (let k = 1; k < 10; k++) { const u = k / 10; if (u > p) break; const x = lerp(x0, x1, u); g.line(x, y, x, y - Math.sin(Math.PI * u) * rise, { color, width: 3, glow: 0, alpha: alpha * 0.8 }); }
}
function strangers(g, s) {
  ground(g);
  const lt = s.lt, a = fade(lt, 0.1, 0.6);
  machine(g, 400, 480, { w: 360, h: 240, seed: 3, alpha: a });
  wall(g, 1430, 290, 200, 380, { rows: 9, alpha: a });
  g.text('algorithms', 400, 730, { size: 44, font: 'mono', weight: 700, color: C.eq, alpha: a });
  g.text('lower bounds', 1530, 730, { size: 44, font: 'mono', weight: 700, color: C.neq, alpha: a });
  g.text('2010', 960, 150, { size: 48, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 2.4) });
  g.text('Ryan Williams', 960, 235, { size: 96, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 3.5) });
  bridgeArc(g, 630, 1425, 480, 130, easeInOut(seg(lt, 4.4, 5.4)));
}

// ---------------------------------------------------------------------------------------------------------------------
// d2 "If you can check circuits for satisfiability even slightly faster than brute force, | then certain huge problems
// cannot have small circuits of that kind. | A faster algorithm becomes a lower bound." (pauses 4.26–4.59, 7.96–8.44)
// F2.28: SAT for polynomial-size circuits faster than 2ⁿ (by a superpolynomial factor) ⇒ NEXP ⊄ P/poly.
function fasterCheck(g, s) {
  ground(g);
  const lt = s.lt;
  machine(g, 420, 430, { w: 400, h: 260, seed: 5, p: seg(lt, 0.2, 1.3) });
  ['x₁', 'x₂', 'x₃'].forEach((t, i) => g.text(t, 150, 430 + (i - 1) * 78, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: fade(lt, 1.0) }));
  g.text('a circuit', 420, 250, { size: 40, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 0.5) });
  g.text('can it output 1?', 420, 650, { size: 44, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 1.6) });
  // two races through all 2ⁿ settings of the inputs
  const X = 880, Lb = 860, Lf = 740, yb = 400, yf = 560, hb = 70;
  const pb = seg(lt, 2.1, 3.6), pf = seg(lt, 2.1, 3.25);
  g.text('brute force: try all 2ⁿ settings', X, yb - 70, { size: 34, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: fade(lt, 2.0) });
  g.text('faster checker', X, yf - 70, { size: 34, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fade(lt, 2.0) });
  g.with(c => {
    c.strokeStyle = 'rgba(152,165,158,0.35)'; c.lineWidth = 2; c.strokeRect(X, yb - hb / 2, Lb, hb); c.strokeRect(X, yf - hb / 2, Lb, hb);
    c.globalAlpha = fade(lt, 2.0);
    c.fillStyle = 'rgba(152,165,158,0.45)'; c.fillRect(X, yb - hb / 2, Lb * pb, hb);
    c.fillStyle = 'rgba(77,163,255,0.75)'; c.fillRect(X, yf - hb / 2, Lf * pf, hb);
    c.strokeStyle = C.bg; c.lineWidth = 2; c.beginPath(); for (let x = X + 22; x < X + Lb * pb; x += 22) { c.moveTo(x, yb - hb / 2); c.lineTo(x, yb + hb / 2); } c.stroke();
  });
  const ga = fade(lt, 3.3);
  if (ga > 0) {
    g.with(c => { c.globalAlpha = ga; c.setLineDash([8, 8]); c.strokeStyle = C.amber; c.lineWidth = 3; c.beginPath(); c.moveTo(X + Lf, yf - hb / 2 - 10); c.lineTo(X + Lf, yf + hb / 2 + 50); c.moveTo(X + Lb, yb - hb / 2); c.lineTo(X + Lb, yf + hb / 2 + 50); c.stroke(); });
    arrow(g, X + Lb, yf + hb / 2 + 34, X + Lf + 6, yf + hb / 2 + 34, { color: C.amber, width: 4, head: 16, alpha: ga });
    g.text('slightly faster', X + Lb, yf + hb / 2 + 90, { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: ga });
  }
}
function noSmall(g, s) {
  ground(g);
  const lt = s.lt, bx = 1000, by = 230, bw = 720, bh = 500;
  const ba = fade(lt, 4.6, 0.5);
  box(g, bx, by, bw, bh, { stroke: C.neq, fill: 'rgba(255,95,100,0.07)', width: 4, r: 24, alpha: ba });
  g.text('NEXP', bx + 50, by + 80, { size: 110, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: ba });
  g.text('certain huge problems', bx + 50, by + 160, { size: 38, font: 'sans', color: C.fg, align: 'left', alpha: fade(lt, 5.0) });
  const wa = seg(lt, 6.0, 6.7);
  wall(g, bx - 70, by, 62, bh, { rows: 12, p: wa });
  // small circuits run at it and bounce off
  [300, 430, 560, 690].forEach((y, k) => {
    const t0 = 6.3 + k * 0.12, q = seg(lt, t0, t0 + 0.6), since = lt - (t0 + 0.6);
    const x = lerp(180, bx - 150, q * q) + (since > 0 ? -30 * Math.exp(-since * 6) * Math.sin(since * 16) : 0);
    machine(g, x, y, { w: 140, h: 90, seed: 21 + k * 3, alpha: clamp(q * 5) });
    if (since > 0) cross(g, x, y, 54, { p: seg(since, 0, 0.25), width: 7 });
  });
  // "of that kind" (d2's words): NEXP has no small circuits of the restricted kind; for all small circuits it is open (Quality, Dec 25).
  g.text('no small circuits', 470, 770, { size: 48, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 7.0) });
  g.text('of that kind', 470, 826, { size: 36, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 7.0) });
}
function becomes(g, s) {
  ground(g);
  const lt = s.lt;
  machine(g, 470, 450, { w: 380, h: 250, seed: 3, p: seg(lt, 8.35, 9.0) });
  g.text('a faster algorithm', 470, 660, { size: 52, font: 'sans', weight: 700, color: C.eq, alpha: fade(lt, 8.5) });
  arrow(g, 730, 450, 1270, 450, { color: C.amber, width: 10, head: 38, p: easeInOut(seg(lt, 9.3, 9.9)) });
  g.text('Williams, 2010', 1000, 395, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 9.7) });
  wall(g, 1330, 250, 240, 400, { rows: 9, p: seg(lt, 9.9, 10.7) });
  g.text('a lower bound', 1450, 720, { size: 52, font: 'sans', weight: 700, color: C.neq, alpha: fade(lt, 10.1) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d3 "Williams wrote that to separate those huge problems from a circuit class, | you need only design faster
// satisfiability algorithms for those circuits." (pause 3.64–4.07; "separate" ≈ 1.2, "faster" ≈ 5.15, "for" ≈ 7.15)
// The narration is indirect speech; the card is the sentence itself, verbatim: F2.28 [read], Williams 2011.
function wrote(g, s) {
  ground(g);
  const lt = s.lt, x = 250, y = 300;
  const bottom = rich(g, [
    { text: '“In order to', at: 0.9, dur: 0.3 },
    { text: 'separate NEXP from a circuit class C,', color: C.neq, at: 1.2, dur: 2.1 },
    { text: 'we need only design', at: 4.1, dur: 0.8 },
    { text: 'faster satisfiability algorithms', color: C.eq, at: 5.15, dur: 1.7 },
    { text: 'for C-circuits.”', at: 7.15, dur: 0.5 },
  ], x, y, 1420, lt, { size: 66, lh: 1.28 });
  g.with(c => { c.globalAlpha = fade(lt, 0.1); c.fillStyle = C.amber; c.fillRect(x - 40, y - 40, 7, bottom - y + 10); });
  g.text('Ryan Williams, 2011', x, bottom + 50, { size: 38, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(lt, 0.1) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d4 "That is how Williams proved, in 2011, | that those huge problems have no small shallow circuits, | even with gates
// that count modulo any number." (pauses 2.64–2.96, 5.80–6.16; "2011" ≈ 1.85, "no small shallow" ≈ 4.4, "gates" ≈ 6.6)
// F2.24: Williams 2011, NEXP has no polynomial-size ACC⁰ circuits (any fixed modulus, even 6); NEXP is far larger than
// NP. F2.21–F2.23: AC⁰ circuits are constant-depth (shallow); AC⁰[p] adds counting-mod-p gates; ACC⁰ allows any modulus.
// The depth limit matters: NEXP ⊄ P/poly (no small circuits at all) is still open.
function acc(g, s) {
  ground(g);
  const lt = s.lt, hiA = easeOut(seg(lt, 1.85, 2.35));
  const tops = stairs(g, { x0: 240, ground: 800, sw: 270, dh: 125, hi: 2, hiA, alpha: fade(lt, 0, 0.3) });
  climber(g, tops[2][0], tops[2][1] - 24, { r: 22, alpha: fade(lt, 0, 0.3) });
  machine(g, 1500, 520, { w: 320, h: 200, seed: 7, p: seg(lt, 0.2, 1.0) });
  g.text('faster SAT checker', 1500, 670, { size: 34, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 0.6) });
  g.text('for ACC⁰ circuits', 1500, 715, { size: 34, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 0.8) });
  arrow(g, 1310, 500, 1060, 470, { color: C.amber, width: 8, head: 30, p: easeInOut(seg(lt, 1.0, 1.7)) });
  g.text('NEXP has no small ACC⁰ circuits', 960, 170, { size: 56, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 3.1) });
  g.text('2011 · NEXP is far larger than NP', 960, 238, { size: 34, font: 'mono', color: C.muted, alpha: fade(lt, 3.5) });
  rich(g, [
    { text: 'ACC⁰ = small shallow circuits', color: C.amber, at: 4.4, dur: 0.6 },
    { text: 'with gates that count modulo any number', color: C.amber, at: 6.6, dur: 1.4 },
  ], 60, 300, 1800, lt, { size: 34, font: 'mono', align: 'center' });
}

// ---------------------------------------------------------------------------------------------------------------------
// d4b "Why does it work? Suppose the huge problems did have small circuits of that kind. | By guessing a small circuit
// and checking it with the fast checker, | you could solve every one of them a little faster than the time hierarchy
// theorem allows. | That theorem says more time always lets you solve more problems. | So the small circuits cannot
// exist." (pauses 3.68–4.11, 6.88–7.16, 11.04–11.49, 14.71–14.94; "Suppose" ≈ 0.9, "of that kind" ≈ 3.1,
// "guessing" ≈ 4.2, "checking" ≈ 5.45, "a little faster" ≈ 8.75, "time hierarchy theorem" ≈ 9.85, "more time" ≈ 12.35,
// "more problems" ≈ 13.9, "cannot exist" ≈ 15.95). Three shots, cut in the pauses at 7.05 and 14.85.
// F2.28 and RESEARCH.md's plain-words note: guessing a small circuit and checking it with a faster satisfiability
// algorithm would solve the huge problems a little faster than the time hierarchy theorem allows; that theorem says
// more time always lets you solve more problems. "Of that kind" = ACC⁰ here (F2.24).
const NB = { x: 560, y: 270, w: 800, h: 480 };
function nexpBox(g, a, { B = NB, dashed = true, solid = 0 } = {}) {
  box(g, B.x, B.y, B.w, B.h, { stroke: C.neq, fill: 'rgba(255,95,100,0.06)', width: 4 + 4 * solid, r: 24, alpha: a, dash: dashed && solid < 1 ? [16, 12] : null });
  g.text('NEXP', B.x + 40, B.y + 66, { size: 84, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: a });
}
function suppose(g, s) {
  ground(g);
  const lt = s.lt, B = { x: 200, y: 250, w: 760, h: 480 }, cx = B.x + B.w / 2, cy = B.y + 275;
  g.text('WHY DOES IT WORK?', 960, 150, { size: 96, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 0) * (1 - seg(lt, 0.7, 0.85)) });   // the picture is never empty
  g.text('SUPPOSE', 960, 150, { size: 96, font: 'title', weight: 700, color: C.amber, alpha: fade(lt, 0.85) });
  nexpBox(g, fade(lt, 1.3), { B });
  g.text('the huge problems', B.x + 40, B.y + 130, { size: 34, font: 'sans', color: C.fg, align: 'left', alpha: fade(lt, 1.5) });
  // the small circuit, of the restricted kind; while it is being guessed its wiring changes (a new guess every 0.18 s)
  const guessing = lt >= 4.2 && lt < 5.4;
  machine(g, cx, cy, { w: 220, h: 140, seed: guessing ? 40 + Math.floor((lt - 4.2) / 0.18) : 9, p: seg(lt, 2.3, 2.9) });
  g.text('small circuits', cx, cy + 108, { size: 36, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 2.5) });
  g.text('of that kind (ACC⁰)', cx, cy + 152, { size: 32, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 3.1) });
  if (guessing) g.text('?', cx + 150, cy - 60, { size: 72, font: 'title', weight: 700, color: C.amber, alpha: 0.55 + 0.45 * Math.abs(Math.sin((lt - 4.2) * 9)) });
  // ...checked by the fast checker, which says yes
  machine(g, 1450, cy, { w: 300, h: 190, seed: 7, p: seg(lt, 5.35, 5.95) });
  g.text('fast checker', 1450, cy + 138, { size: 36, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 6.15) });
  arrow(g, cx + 135, cy, 1280, cy, { color: C.amber, width: 6, head: 24, p: easeInOut(seg(lt, 5.45, 6.05)) });
  check(g, 1690, cy, 60, { p: seg(lt, 6.4, 6.75), width: 9 });
  rich(g, [
    { text: 'guess a small circuit', color: C.eq, at: 4.2, dur: 0.6 },
    { text: '+', at: 5.4 },
    { text: 'check it fast', color: C.amber, at: 5.45, dur: 0.6 },
  ], 160, 805, 1600, lt, { size: 46, font: 'mono', align: 'center' });
}
function race(g, s) {
  ground(g);
  const lt = s.lt, X0 = 200, X1 = 1760, Xw = 1180, yb = 520, Xe = Xw - 110;
  // time runs left to right
  arrow(g, X0, 720, X1, 720, { color: C.muted, width: 4, head: 20, alpha: fade(lt, 7.15) });
  g.text('time', X1, 765, { size: 34, font: 'mono', weight: 700, color: C.muted, align: 'right', alpha: fade(lt, 7.15) });
  // the time hierarchy theorem: solving every one of them faster than this line is impossible (drawn behind the bar)
  const za = fade(lt, 10.65, 0.5);
  hatch(g, X0, 410, Xw - X0, 240, { color: C.neq, tint: 'rgba(255,95,100,0.10)', alpha: za * 0.3, step: 34 });
  const la = fade(lt, 9.85, 0.5);
  g.line(Xw, 370, Xw, 690, { color: C.amber, width: 8, glow: 0, alpha: la });
  g.text('time hierarchy theorem', Xw + 30, 400, { size: 38, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: la });
  rich(g, [{ text: 'more time →', at: 12.35, dur: 0.4 }, { text: 'more problems', at: 13.9, dur: 0.3 }], Xw + 30, 455, 560, lt, { size: 36, font: 'sans' });
  // more time, more problems solved: columns of problems that grow as time runs right
  for (let k = 0; k < 6; k++) {
    const a = fade(lt, 12.45 + k * 0.27, 0.3);
    for (let j = 0; j <= k; j++) g.dot(1250 + k * 90, 680 - j * 24, 8, { color: C.tru, glow: 0, alpha: a });
  }
  const ia = za;
  if (ia > 0) { const w = g.measure('impossible', { size: 40, font: 'mono', weight: 700 }) + 30; g.with(c => { c.globalAlpha = ia; c.fillStyle = C.bg; c.fillRect(420 - w / 2, 590, w, 56); }); g.text('impossible', 420, 619, { size: 40, font: 'mono', weight: 700, color: C.neq, alpha: ia }); }
  // guess + check solves every one of the huge problems, a little before the line
  g.text('guess + check: solve every one of them', X0, 360, { size: 38, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fade(lt, 7.25) });
  const pb = easeOut(seg(lt, 7.55, 9.45));
  g.with(c => { c.fillStyle = 'rgb(62,128,200)'; c.fillRect(X0, yb - 35, (Xe - X0) * pb, 70); });
  const fa = fade(lt, 8.8);
  if (fa > 0) {
    const w = g.measure('a little faster', { size: 34, font: 'mono', weight: 700 }) + 24;
    g.with(c => { c.globalAlpha = fa; c.fillStyle = C.bg; c.fillRect(Xe - w + 12, 432, w, 44); });
    g.text('a little faster', Xe, 454, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: fa });
  }
  cross(g, Xe, yb, 80, { p: seg(lt, 14.3, 14.65), width: 10 });
}
function cannot(g, s) {
  ground(g);
  const lt = s.lt, gone = easeOut(seg(lt, 16.05, 16.55)), solid = easeOut(seg(lt, 16.05, 16.65));
  g.text('CONTRADICTION', 960, 170, { size: 96, font: 'title', weight: 700, color: C.amber, alpha: fade(lt, 14.9) * (1 - gone) });
  nexpBox(g, 1, { solid });
  machine(g, 960, 520, { w: 220, h: 140, seed: 9, alpha: 1 - gone, fail: fade(lt, 15.25) });
  cross(g, 960, 520, 170, { p: seg(lt, 15.35, 15.75), width: 14, alpha: 1 - gone });
  g.text('no small ACC⁰ circuits', 960, 500, { size: 58, font: 'sans', weight: 700, color: C.neq, alpha: fade(lt, 16.25) });
  g.text('a lower bound', 960, 575, { size: 38, font: 'mono', color: C.fg, alpha: fade(lt, 16.75) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d4c "Aaronson calls the time hierarchy | the original technique that dodges natural proofs, | though Williams says it
// is not completely settled | whether that proof truly does." (pauses 1.98–2.15, 4.71–5.09, 7.25–7.40)
// F2.29 ([search], so paraphrased, not quoted): Aaronson calls the time hierarchy theorem the original non-naturalizing
// technique; Williams wrote it is not completely settled whether the proof is truly non-naturalizing.
function dodges(g, s) {
  ground(g);
  const lt = s.lt, by = 430, gap = [560, 120], xa = 620, xb = 1160;
  hatch(g, 120, by, 1680, 28, { gap, alpha: fade(lt, 0.0, 0.4) });
  g.text('natural proofs barrier', 130, by + 74, { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(lt, 0.2) });
  // the time hierarchy passes through
  const pa = easeInOut(seg(lt, 0.9, 2.4));
  arrow(g, xa, 820, xa, lerp(820, 180, pa), { color: C.tru, width: 9, head: 32, p: 1, alpha: pa > 0 ? 1 : 0 });
  g.text('time hierarchy', xa - 40, 800, { size: 36, font: 'mono', weight: 700, color: C.tru, align: 'right', alpha: fade(lt, 1.0) });
  g.text('the original', xa + 50, 210, { size: 44, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(lt, 2.3) });
  g.text('non-naturalizing technique', xa + 50, 265, { size: 44, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(lt, 2.8) });
  g.text('Aaronson', xa + 50, 320, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(lt, 2.8) });
  // Williams' proof: does it really get through?
  const pb = easeOut(seg(lt, 5.1, 6.1));
  if (pb > 0) arrow(g, xb, 820, xb, lerp(820, by + 50, pb), { color: C.neq, width: 9, head: 32 });
  g.text('Williams’ ACC⁰ proof', xb + 40, 800, { size: 36, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: fade(lt, 5.1) });
  const qa = backOut(seg(lt, 7.3, 7.7));
  if (qa > 0) g.text('?', xb, by - 70, { size: 110 * qa, font: 'title', weight: 700, color: C.amber, alpha: clamp(qa) });
  g.text('not completely settled', xb + 60, 555, { size: 44, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(lt, 6.2) });
  g.text('whether it is truly non-naturalizing', xb + 60, 610, { size: 32, font: 'sans', color: C.fg, align: 'left', alpha: fade(lt, 7.4) });
  g.text('Williams', xb + 60, 662, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(lt, 6.2) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d5 "Aaronson calls it ironic complexity theory: | a duality between impossibility proofs and algorithms. | Aaronson
// even jokes about the ultimate barriers to lower bounds, | also known as algorithms." (pauses 2.47–2.79, 5.60–6.11,
// 9.46–9.63; "ultimate" ≈ 7.8, "algorithms" ≈ 10.45). Cut at 6.1. The quote's rule and attribution fade in with its
// first words.
// F4.4 (Aaronson, Jan 3 2017, on his survey: "ironic complexity theory"; "a duality between impossibility proofs and
// algorithms"); F4.3 (Aaronson, Nov 25 2026: "ultimate barriers to lower bounds, also known as 'algorithms.'").
function ironic(g, s) {
  ground(g);
  const lt = s.lt;
  g.text('IRONIC COMPLEXITY THEORY', 960, 230, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 0.6) });
  g.text('Aaronson, 2017', 960, 320, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 0.3) });
  const wait = 0.28 * fade(lt, 0, 0.35);   // both, dimmed, until each is named
  machine(g, 500, 590, { w: 320, h: 210, seed: 3, alpha: Math.max(wait, fade(lt, 4.9)) });
  wall(g, 1330, 470, 220, 240, { rows: 6, alpha: wait });
  g.text('algorithms', 500, 760, { size: 44, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 4.9) });
  wall(g, 1330, 470, 220, 240, { rows: 6, p: seg(lt, 3.6, 4.3) });
  g.text('impossibility proofs', 1440, 760, { size: 44, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 3.7) });
  const da = easeInOut(seg(lt, 2.8, 3.5));
  arrow(g, 730, 560, 1280, 560, { color: C.amber, width: 6, head: 26, p: da });
  arrow(g, 1280, 625, 730, 625, { color: C.amber, width: 6, head: 26, p: da });
  g.text('duality', 1005, 510, { size: 44, font: 'sans', weight: 700, color: C.amber, alpha: fade(lt, 2.9) });
}
function joke(g, s) {
  ground(g);
  const lt = s.lt, x = 300, y = 220;
  const bottom = rich(g, [
    { text: '“ultimate barriers to lower bounds,', at: 7.75, dur: 1.6 },
    { text: 'also known as', at: 9.65, dur: 0.6 },
    { text: '‘algorithms.’”', color: C.eq, at: 10.43, dur: 0 },
  ], x, y, 1340, lt, { size: 66, lh: 1.25 });
  g.with(c => { c.globalAlpha = fade(lt, 7.7); c.fillStyle = C.amber; c.fillRect(x - 40, y - 40, 7, bottom - y + 10); });
  g.text('Scott Aaronson · Nov 25, 2026', x, bottom + 46, { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(lt, 7.75) });
  // the gag in a picture: the barrier over a lower bound turns out to be a row of algorithms
  const turn = easeOut(seg(lt, 10.43, 10.9)), py = 610;
  arrow(g, 960, 820, 960, py + 60, { color: C.neq, width: 6, head: 22, dash: [10, 10], alpha: fade(lt, 6.35) });
  climber(g, 960, 830, { r: 22, alpha: fade(lt, 6.35) });
  hatch(g, 560, py, 800, 34, { alpha: fade(lt, 6.6) * (1 - turn) });
  for (let k = 0; k < 5; k++) machine(g, 640 + k * 160, py + 17, { w: 130, h: 80, seed: 31 + k, alpha: turn, p: seg(lt, 10.43 + k * 0.06, 10.98 + k * 0.06) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d6 "This autumn both styles moved at once: | a claimed faster 3-SAT method on one side, | two proofs of VP ≠ VNP on the
// other. | Neither settles P vs NP." (pauses 1.99–2.26, 4.74–4.96, 8.05–8.46). F4.5. F0.7: late Oct 2026, preprints claim
// 3-SAT in 2^O(n log log n / √log n), refuting ETH; still far from polynomial. F0.10: Nov 23, 2026, two proofs of
// VP ≠ VNP with Lean; F0.11: human review under way. F0.13: VP ≠ VNP does not imply P ≠ NP.
function autumn(g, s) {
  ground(g);
  const lt = s.lt;
  g.text('AUTUMN 2026', 960, 150, { size: 84, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 0.3) });
  const tag = (txt, x, y, a, col) => { if (a <= 0) return; const w = g.measure(txt, { size: 30, font: 'mono', weight: 700 }) + 36; box(g, x - w / 2, y - 24, w, 48, { stroke: col, width: 3, r: 10, alpha: a }); g.text(txt, x, y + 1, { size: 30, font: 'mono', weight: 700, color: col, alpha: a }); };
  // Equal's side: an algorithm
  tag('claimed', 500, 270, fade(lt, 2.5), C.amber);
  g.text('faster 3-SAT method', 500, 360, { size: 76, font: 'title', weight: 700, color: C.eq, alpha: fade(lt, 3.3) });
  g.text('late Oct · would refute ETH', 500, 430, { size: 32, font: 'mono', color: C.muted, alpha: fade(lt, 3.9) });
  // Not equal's side: a lower bound
  tag('two proofs', 1420, 270, fade(lt, 5.2), C.amber);
  g.text('VP ≠ VNP', 1420, 365, { size: 96, font: 'title', weight: 700, color: C.neq, alpha: fade(lt, 6.0) });
  g.text('Nov 23 · human review under way', 1420, 430, { size: 32, font: 'mono', color: C.muted, alpha: fade(lt, 6.7) });
  // why neither reaches P vs NP (F0.7, F0.13)
  g.text('still far from polynomial', 500, 485, { size: 32, font: 'mono', color: C.fg, alpha: fade(lt, 9.3) });
  g.text('does not imply P ≠ NP', 1420, 485, { size: 32, font: 'mono', color: C.fg, alpha: fade(lt, 9.7) });
  const pa = easeOut(seg(lt, 8.5, 9.3));
  arrow(g, 560, 545, 800, 650, { color: C.eq, width: 6, head: 24, p: pa });
  arrow(g, 1360, 545, 1120, 650, { color: C.neq, width: 6, head: 24, p: pa });
  g.text('P vs NP', 960, 700, { size: 96, font: 'title', weight: 700, color: C.tru, alpha: fade(lt, 8.5) });
  g.text('neither settles it', 960, 790, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: fade(lt, 9.0) });
}

// ---------------------------------------------------------------------------------------------------------------------
// d7 "Next: the champion lines, | and the ones experts think could one day succeed." (pause 1.55–1.71)
// The lines from TD.champions, coloured by the side each aims at; none reaches a proof (all drawn the same height).
const CHAMP = Object.values(TD.champions || {}).sort((a, b) => (a.side === 'eq' ? 0 : 1) - (b.side === 'eq' ? 0 : 1));
function next(g, s) {
  ground(g);
  const lt = s.lt;
  g.text('NEXT', 960, 160, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: fade(lt, 0.0) });
  g.text('The champion lines', 960, 260, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 0.3) });
  const n = CHAMP.length, sp = 150, x0 = 960 - (n - 1) * sp / 2, yb = 760, yt = 480;
  g.with(c => { c.globalAlpha = fade(lt, 1.8) * 0.7; c.setLineDash([12, 12]); c.strokeStyle = C.muted; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 - 120, yt - 70); c.lineTo(x0 + (n - 1) * sp + 120, yt - 70); c.stroke(); });
  g.text('a proof', x0 + (n - 1) * sp + 130, yt - 70, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: fade(lt, 1.8) * 0.9 });
  CHAMP.forEach((ch, i) => {
    const x = x0 + i * sp, col = ch.side === 'eq' ? C.eq : C.neq, p = easeOut(seg(lt, 1.8 + i * 0.12, 2.6 + i * 0.12));
    if (p <= 0) return;
    g.line(x, yb, x, lerp(yb, yt, p), { color: col, width: 8, glow: 0 });
    g.dot(x, lerp(yb, yt, p), 14, { color: col, glow: 0 });
  });
  const ne = CHAMP.filter(c => c.side !== 'eq').length, eq = n - ne;
  g.text('for P = NP', x0 + (eq - 1) * sp / 2, 815, { size: 32, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 2.8) });
  g.text('for P ≠ NP', x0 + (eq + (ne - 1) / 2) * sp, 815, { size: 32, font: 'mono', weight: 700, color: C.neq, alpha: fade(lt, 3.0) });
}

export default {
  id: 'c3',
  shots: {
    d1: [strangers],
    d2: [{ draw: fasterCheck, w: 4.45 }, { draw: noSmall, w: 3.85 }, { draw: becomes, w: 4.2 }],
    d3: [wrote],
    d4: [acc],
    d4b: [{ draw: suppose, w: 7.05 }, { draw: race, w: 7.8 }, { draw: cannot, w: 3.65 }],
    d4c: [dodges],
    d5: [{ draw: ironic, w: 6.1 }, { draw: joke, w: 6.4 }],
    d6: [autumn],
    d7: [next],
  },
};
