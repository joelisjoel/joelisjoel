// THE CASE FOR EQUAL, opening: nearly everyone polled says not equal; but the field has been surprised before
// (classes expected to differ were proved the same), and the old advice to keep Friday afternoon for P = NP.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { fin, box, strike } from './lib.js';

// a1: Gasarch's third poll (SIGACT News, March 2019, asked 2018): 124 answers, 109 said P ≠ NP and 15 said P = NP (F2.1).
const POLL = { n: 124, ne: 109, eq: 15 };   // F2.1
function poll(g, s) {
  ground(g);
  const t = s.lt, cols = 31, sp = 46, x0 = W / 2 - (cols - 1) * sp / 2, y0 = 360;
  g.text("GASARCH'S POLL · 2019", W / 2, 190, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fin(t, 0.1), spacing: 4 });
  g.text(`${POLL.n} answers`, W / 2, 246, { size: 32, font: 'sans', color: C.muted, alpha: fin(t, 0.4) });
  const why = easeInOut(seg(t, 2.3, 3.0));
  for (let i = 0; i < POLL.n; i++) {
    const eq = i >= POLL.ne, col = i % cols, row = Math.floor(i / cols);
    const a = fin(t, 0.3 + i * 0.009, 0.3);
    const x = x0 + col * sp, y = y0 + row * sp;
    if (eq) {
      g.dot(x, y, 14 + 4 * why, { color: C.eq, glow: 0, alpha: a });
    } else g.dot(x, y, 14, { color: C.neq, glow: 0, alpha: a * (1 - 0.6 * why) });
  }
  const yl = y0 + 3 * sp + 82;
  g.text(`${POLL.ne} say P ≠ NP`, x0 - 14, yl, { size: 40, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: fin(t, 1.3) * (1 - 0.5 * why) });
  g.text(`${POLL.eq} say P = NP`, x0 + (cols - 1) * sp + 14, yl, { size: 40, font: 'mono', weight: 700, color: C.eq, align: 'right', alpha: fin(t, 2.4) });
  g.text('WHY TAKE EQUAL SERIOUSLY?', W / 2, 720, { size: 76, font: 'title', weight: 700, color: C.fg, alpha: fin(t, 2.4) });
  g.text('the field has been surprised before', W / 2, 800, { size: 42, font: 'sans', weight: 700, color: C.amber, alpha: fin(t, 4.3) });
}

// a2: theorists once expected some classes to differ, or one to be far weaker than another; proofs showed otherwise
// (F3.1: most believed NL ≠ coNL, proved equal by Immerman and Szelepcsényi; and that IP could not contain PSPACE,
// and Shamir proved IP = PSPACE). Keyed to the re-voiced line: "differ" ends 2.94, "far weaker than another" ends 4.86,
// "proofs showed otherwise" 5.01–6.31, "Their intuitions had been wrong" 6.72–8.05.
const PAIRS = [
  { a: 'NL', b: 'coNL', who: 'Immerman · Szelepcsényi', x: 540, ra: 150, exp: 'expected: different', tA: 0.5, tB: 1.0, tS: 2.1, sign: '≠' },    // F3.1
  { a: 'IP', b: 'PSPACE', who: 'Shamir', x: 1380, ra: 92, exp: 'expected: far weaker', tA: 3.2, tB: 3.4, tS: 3.9, sign: '<' },               // F3.1
];
function classes(g, s) {
  ground(g);
  const t = s.lt, cy = 520, R = 150;
  const merge = easeInOut(seg(t, 5.05, 6.15));
  g.text('PROVED: THE SAME', W / 2, 190, { size: 52, font: 'title', weight: 700, color: C.eq, alpha: fin(t, 5.6), spacing: 3 });
  for (const P of PAIRS) {
    const a0 = fin(t, P.tA), b0 = fin(t, P.tB);
    const ra = lerp(P.ra, R, merge);
    const xa = lerp(P.x - R - 30 - (P.ra - R) * 0.5, P.x, merge), xb = lerp(P.x + R + 30, P.x, merge);
    const done = merge > 0.98, col = done ? C.eq : C.fg;
    // what was expected, struck out once the narration says the intuitions were wrong
    const ew = g.measure(P.exp, { size: 32, font: 'mono', weight: 700 });
    g.text(P.exp, P.x, 300, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: fin(t, P.tS) });
    strike(g, P.x, 302, ew, seg(t, 6.75, 7.2), { color: C.neq, width: 4 });
    g.circle(xa, cy, ra, { color: done ? C.eq : C.muted, width: 4, glow: 0, alpha: a0, fill: 'rgba(77,163,255,0.07)' });
    g.circle(xb, cy, R, { color: done ? C.eq : C.muted, width: 4, glow: 0, alpha: b0, fill: 'rgba(77,163,255,0.07)' });
    // labels move apart vertically as the circles meet, so the merged circle reads "NL = coNL" top to bottom
    const ly = 52 * merge;
    g.text(P.a, xa, cy - ly, { size: 48, font: 'mono', weight: 700, color: col, alpha: a0 });
    g.text(P.b, xb, cy + ly, { size: P.b.length > 4 ? 40 : 48, font: 'mono', weight: 700, color: col, alpha: b0 });
    const gapX = P.ra < R ? (xa + ra + xb - R) / 2 : P.x;
    const neq = fin(t, P.tS) * (1 - seg(merge, 0.2, 0.6)), eq = seg(merge, 0.6, 1);
    g.text(P.sign, lerp(gapX, P.x, merge), cy, { size: 60, font: 'mono', weight: 700, color: C.neq, alpha: neq });
    g.text('=', P.x, cy + 2, { size: 52, font: 'mono', weight: 700, color: C.eq, alpha: eq });
    g.text(P.who, P.x, cy + R + 70, { size: 32, font: 'mono', color: C.muted, alpha: fin(t, 5.8) });
  }
  g.text('the experts’ intuition was wrong', W / 2, 830, { size: 40, font: 'sans', weight: 700, color: C.amber, alpha: fin(t, 6.9) });
}

// a3: advice Lane Hemaspaandra believes came from John Hopcroft (2012 poll, F3.2): work all week on P ≠ NP, keep Friday
// afternoon for trying to prove P = NP. A week of half-days fills red; Friday afternoon lights blue. Keyed to the
// voiced line, "One computer scientist passes on this advice": "spend the week proving P ≠ NP" 3.7–6.2, "keep Friday afternoon" from 6.5.
// The voice says neither name (no published reading found), so the heading does.
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
function friday(g, s) {
  ground(g);
  const t = s.lt, cw = 250, gap = 22, x0 = W / 2 - (5 * cw + 4 * gap) / 2, yA = 340, ch = 196, yB = yA + ch + 18;
  g.text('ADVICE LANE HEMASPAANDRA BELIEVES', W / 2, 150, { size: 42, font: 'title', weight: 700, color: C.amber, alpha: fin(t, 0.3), spacing: 4 });
  g.text('CAME FROM JOHN HOPCROFT', W / 2, 202, { size: 42, font: 'title', weight: 700, color: C.amber, alpha: fin(t, 0.9), spacing: 4 });
  g.text('morning', x0 - 24, yA + ch / 2, { size: 28, font: 'mono', color: C.muted, align: 'right', alpha: fin(t, 0.3) });
  g.text('afternoon', x0 - 24, yB + ch / 2, { size: 28, font: 'mono', color: C.muted, align: 'right', alpha: fin(t, 0.3) });
  const fill = seg(t, 3.6, 6.1) * 9;   // nine half-days of the week, in order, through Friday morning
  DAYS.forEach((d, i) => {
    const x = x0 + i * (cw + gap);
    g.text(d, x + cw / 2, yA - 40, { size: 36, font: 'mono', weight: 700, color: i === 4 ? C.fg : C.muted, alpha: fin(t, 0.2 + i * 0.08) });
    [yA, yB].forEach((y, h) => {
      const k = i * 2 + h, a = fin(t, 0.3 + k * 0.05, 0.3);
      const isFriPM = k === 9;
      box(g, x, y, cw, ch, { fill: C.field, stroke: C.rule, width: 2, r: 8, alpha: a });
      if (!isFriPM) {
        const f = clamp(fill - k);
        if (f > 0) {
          box(g, x, y, cw, ch, { fill: C.neqZone, stroke: C.neq, width: 3, r: 8, alpha: f });
          g.text('P ≠ NP', x + cw / 2, y + ch / 2, { size: 36, font: 'mono', weight: 700, color: C.neq, alpha: f });
        }
      } else {
        const b = fin(t, 6.5, 0.5);
        if (b > 0) {
          box(g, x - 6 * b, y - 6 * b, cw + 12 * b, ch + 12 * b, { fill: C.eqZone, stroke: C.eq, width: 5, r: 10, alpha: b });
          g.text('P = NP', x + cw / 2, y + ch / 2 - 18, { size: 40, font: 'mono', weight: 700, color: C.eq, alpha: b });
          g.text('try it', x + cw / 2, y + ch / 2 + 32, { size: 30, font: 'sans', color: C.fg, alpha: fin(t, 7.9) });
        }
      }
    });
  });
  g.text('spend the week on not equal', x0, yB + ch + 76, { size: 36, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: fin(t, 3.8) });
  g.text('keep Friday afternoon for equal', x0 + 5 * cw + 4 * gap, yB + ch + 76, { size: 36, font: 'sans', weight: 700, color: C.eq, align: 'right', alpha: fin(t, 6.8) });
}

export default {
  id: 'c0',
  shots: {
    t0: [cover(3)],
    a1: [poll],
    a2: [classes],
    a3: [friday],
  },
};
