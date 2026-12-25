// AN AUTUMN OF PROOFS: Oct to Dec 2026, each claimed result lands as a card around the question, which stays empty.
// Then what is missing (Aaronson, Oct 7) and how Aaronson's confidence in P ≠ NP moved (97 → 95 → 96).
// Facts: F0.6, F0.9, F0.7, F0.16, F0.10, F0.11, F0.13 (the cards, see lib.js), F0.1 (the quote), F2.15 (the confidence).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { box, chip, arrow, dashCircle, Q, question, timeline, TL, tx, DAY, CARD, cardH, card } from './lib.js';

// when each card lands and its rows appear (date, title, detail, chips..., extra), in seconds into its own line,
// keyed to the words (measured from v0/audio/vo_medi/*.wav)
const PLAN = {
  b1: { land: 1.15, rows: [1.15, 1.95, 2.9, 4.0, 5.0] },          // OpenAI · hundreds of results · some checked by Lean
  // Anthropic model · claimed · 3SUM · past limits · half a century · (extra) shortest paths between every pair
  b2: { land: 2.2, rows: [2.2, 4.45, 8.1, 3.45, 9.45, 5.95] },
  b3: { land: 0.95, rows: [0.95, 2.0, 4.2, 1.3, 7.2] },           // both labs claimed · 3-SAT · if it holds, refutes
  // November · Levent Alpöge announced · Generalized Riemann Hypothesis · verified · (extra) its size, after the name
  b4: { land: 0.75, rows: [0.75, 3.4, 0.95, 8.75, 4.9] },
  b5: { land: 1.45, rows: [1.45, 4.6, 7.3, 5.9, 9.7] },           // Anthropic, OpenAI · VP ≠ VNP · cousin · experts checking
};
// date rows that grow as they are spoken: [until (s into the line), short form]
const DATE_SHORT = { b4: [5.65, 'NOV 20'], b5: [2.7, 'NOV 23 · ANTHROPIC'] };   // ... made with Anthropic models / OpenAI hours later
const KEYS = Object.keys(PLAN);
const lineStart = (s, id) => s.chapter.lines.find((l) => l.id === id).start;
const local = (s, id) => s.T - lineStart(s, id);

// the timeline's playhead: it moves to each claim's date as the claim lands, then to Aaronson's post (Oct 7, F0.1)
function headAt(s) {
  const ev = [...KEYS.map((k) => [lineStart(s, k) + PLAN[k].land, CARD[k].d]), [lineStart(s, 'b6') + 1.9, DAY.oct7]];
  let d = 0, prev = 0;
  for (const [t, day] of ev) { const p = easeInOut(seg(s.T, t - 0.2, t + 0.5)); d = lerp(prev, day, p); if (p < 1) break; prev = day; }
  return d;
}

// the whole autumn picture at time s.T. o: dim (cards), glow (the question), sub (under its name), arrows, quote
function autumn(g, s, o = {}) {
  ground(g, { grid: 0.3 });
  const dots = KEYS.map((k) => ({ d: CARD[k].d, color: C.fg, a: easeOut(seg(local(s, k), PLAN[k].land, PLAN[k].land + 0.3)) }));
  if (o.quote != null) dots.push({ d: DAY.oct7, color: C.amber, a: o.quote });
  timeline(g, { a: 1, head: headAt(s), dots });
  question(g, { glow: o.glow || 0, ring: o.ring || C.fg, sub: o.sub, subA: o.subA ?? 1 });
  for (const k of KEYS) {
    const lt = local(s, k), P = PLAN[k];
    if (lt < P.land - 0.05) continue;
    const land = easeOut(seg(lt, P.land, P.land + 0.5));
    const rv = P.rows.map((r) => easeOut(seg(lt, r, r + 0.4)));
    // a thin drop line from the claim's date on the timeline to its card, while it lands
    const q = CARD[k], dl = (1 - seg(lt, P.land + 0.5, P.land + 1.1)) * seg(lt, P.land, P.land + 0.15);
    if (dl > 0) g.line(tx(q.d), TL.y + 10, q.x + q.w / 2, q.y + 40 * (1 - land), { color: C.amber, width: 2, glow: 0, alpha: 0.6 * dl });
    const date = DATE_SHORT[k] && lt < DATE_SHORT[k][0] ? DATE_SHORT[k][1] : null;
    card(g, k, { land, rv, dim: o.dim ?? 1, date });
  }
}

const shot = (id) => (g, s) => autumn(g, s);

// b6: what is missing. The cards dim; the question glows; Aaronson's line (F0.1: Oct 7, 2026).
function missing(g, s) {
  const t = s.lt, dim = 1 - 0.68 * easeOut(seg(t, 0.2, 0.9)), qa = easeOut(seg(t, 3.85, 4.3)), wa = easeOut(seg(t, 1.8, 2.2));
  autumn(g, s, { dim, glow: easeOut(seg(t, 0.4, 1.0)) * (0.75 + 0.25 * Math.sin(t * 4)), ring: C.amber, quote: wa });
  g.text('“P≠NP isn’t there.”', 960, 286, { size: 60, font: 'sans', weight: 700, color: C.fg, alpha: qa });
  g.text('SCOTT AARONSON · OCT 7, 2026', 960, 340, { size: 28, font: 'mono', weight: 700, color: C.amber, alpha: wa });
}

// b7a: all around the question, never on it
function around(g, s) {
  const t = s.lt, a = easeOut(seg(t, 0.25, 0.9)), dim = 0.32 + 0.68 * easeOut(seg(t, 0, 0.5));
  autumn(g, s, { dim, ring: C.fg, quote: 1, sub: 'untouched', subA: easeOut(seg(t, 2.1, 2.5)) });
  const R = Q.r + 38;
  dashCircle(g, Q.x, Q.y, Q.r + 22, { color: C.amber, width: 3, dash: [8, 10], alpha: easeOut(seg(t, 2.0, 2.4)), offset: -t * 20 });
  for (const k of KEYS) {
    const q = CARD[k], cy = q.y + cardH(k) / 2;
    const [sx, sy] = k === 'b5' ? [q.x + q.w / 2, q.y - 4] : q.x < Q.x ? [q.x + q.w + 6, cy] : [q.x - 6, cy];
    const dx = Q.x - sx, dy = Q.y - sy, L = Math.hypot(dx, dy), ex = Q.x - dx / L * R, ey = Q.y - dy / L * R;
    const p = easeInOut(seg(t, 0.3 + 0.12 * KEYS.indexOf(k), 1.3 + 0.12 * KEYS.indexOf(k)));
    if (p > 0) arrow(g, sx, sy, lerp(sx, ex, p), lerp(sy, ey, p), { color: C.amber, width: 4, head: 14, alpha: a });
  }
}

// b7b: Aaronson's confidence that P ≠ NP: 97% before, 95% after the 3-SAT claim, 96% after VP ≠ VNP (F2.15, Aaronson's
// blog, Nov 24, 2026). The drop leans toward Equal (blue), the rise toward Not equal (red), as the tour page tags them.
const CF = { x0: 300, x1: 1620, y0: 300, y1: 760, lo: 94, hi: 98 };
const cy = (v) => CF.y1 - (v - CF.lo) / (CF.hi - CF.lo) * (CF.y1 - CF.y0);
const EX = [820, 1300];   // where the two claims fall on the chart
function confidence(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, a0 = easeOut(seg(t, 3.25, 3.8));
  g.text('AARONSON’S CONFIDENCE THAT P ≠ NP', 160, 150, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a0 });
  g.text('blog post, Nov 24, 2026', 160, 212, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: a0 });
  for (let v = CF.lo; v <= CF.hi; v++) {
    g.line(CF.x0, cy(v), CF.x1, cy(v), { color: C.rule, width: v === CF.lo ? 2.5 : 1.5, glow: 0, alpha: a0 });
    g.text(`${v}%`, CF.x0 - 20, cy(v), { size: 30, font: 'mono', color: C.muted, align: 'right', alpha: a0 });
  }
  // the two claims, as dashed markers with their names under the axis
  const ev = [[EX[0], '3-SAT CLAIM', 'late Oct', C.eq, 8.55], [EX[1], 'VP ≠ VNP', 'Nov 23', C.neq, 11.35]];
  for (const [x, nm, when, col, t0] of ev) {
    const a = easeOut(seg(t, t0, t0 + 0.4)), hot = 0.35 + 0.65 * a;
    g.with((c) => { c.globalAlpha = a0 * hot; c.setLineDash([8, 10]); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x, CF.y0 - 10); c.lineTo(x, CF.y1); c.stroke(); });
    g.text(nm, x, CF.y1 + 44, { size: 42, font: 'title', weight: 700, color: col, alpha: a0 * hot });
    g.text(when, x, CF.y1 + 88, { size: 28, font: 'mono', color: C.muted, alpha: a0 * hot });
  }
  // the line: 97 → 95 → 96
  const segs = [
    [[CF.x0, cy(97)], [EX[0], cy(97)], C.fg, 3.9, 6.0],       // Aaronson's confidence moved twice: from 97 percent
    [[EX[0], cy(97)], [EX[0], cy(95)], C.eq, 7.45, 7.85],     // down to 95
    [[EX[0], cy(95)], [EX[1], cy(95)], C.fg, 7.85, 9.6],      // after the 3-SAT claim
    [[EX[1], cy(95)], [EX[1], cy(96)], C.neq, 10.1, 10.5],    // then up to 96
    [[EX[1], cy(96)], [CF.x1, cy(96)], C.fg, 10.5, 12.0],     // after VP ≠ VNP
  ];
  for (const [p0, p1, col, ta, tb] of segs) {
    const p = easeInOut(seg(t, ta, tb)); if (p <= 0) continue;
    g.line(p0[0], p0[1], lerp(p0[0], p1[0], p), lerp(p0[1], p1[1], p), { color: col, width: 7, glow: 0 });
  }
  for (const [v, x, t0] of [[97, (CF.x0 + EX[0]) / 2, 6.2], [95, (EX[0] + EX[1]) / 2, 7.9], [96, (EX[1] + CF.x1) / 2, 10.55]]) {
    const a = easeOut(seg(t, t0, t0 + 0.4));
    g.text(`${v}%`, x, cy(v) - 50, { size: 64, font: 'mono', weight: 700, color: C.fg, alpha: a });
  }
}

export default {
  id: 'c1',
  shots: {
    b1: [shot('b1')],
    b2: [shot('b2')],
    b3: [shot('b3')],
    b4: [shot('b4')],
    b5: [shot('b5')],
    b6: [missing],
    b7: [{ draw: around, w: 3.25 }, { draw: confidence, w: 11.25 }],   // the cut on "Even Aaronson's" (3.25 s)
  },
};
