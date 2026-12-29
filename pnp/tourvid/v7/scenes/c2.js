// Two ways to settle it: one method that never fails, or a proof that stops every method there could be.
import { W, H, C, seg, easeOut, easeInOut, clamp, lerp, fade, ground, ST, M, CO, PAL, BLANK, EDGE, STUCK, NV, THREE, fit, mix, to, states, counties, box, ring, tick, head, say, wrap } from './lib.js';

const BX = 1000, BY = 520, BW = 380, BH = 330;
const method = (g, x, y, k, a = 1) => {   // the same box, large or small
  box(g, x - BW / 2 * k, y - BH / 2 * k, BW * k, BH * k, 26 * k, { fill: C.eqZone, stroke: C.eq, width: Math.max(2.5, 9 * k), a });
  if (k > 0.45) { g.text('ONE FAST', x, y - 36 * k, { size: 76 * k, font: 'title', weight: 700, color: C.fg, alpha: a * seg(k, 0.45, 0.8) }); g.text('METHOD', x, y + 44 * k, { size: 76 * k, font: 'title', weight: 700, color: C.fg, alpha: a * seg(k, 0.45, 0.8) }); }
};
const title = (g, name, sym, col, a) => { const w = g.text(name, 96, 192, { size: 120, font: 'title', weight: 700, color: col, align: 'left', alpha: a, spacing: 2 }); g.text(sym, 96 + w + 44, 200, { size: 72, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a }); };
// c1: every county map goes in blank and comes out answered: colored, or shown to be impossible
const GAP = 296, V0 = 330, ORDER = (() => { const yes = CO.filter(m => m.ok), no = CO.filter(m => !m.ok), out = []; no.forEach((m, i) => { out.push(m); if (i % 2 === 0 && yes.length) out.push(yes.shift()); }); return out; })();
function equal(g, s) {
  const t = s.lt, x = t * V0 + 1180;
  ground(g, { grid: 0.25 });
  g.line(-10, BY, W + 10, BY, { color: C.rule, width: 4, glow: 0 });
  ORDER.forEach((m, i) => {
    const px = x - i * GAP; if (px < -160 || px > W + 160) return;
    counties(g, m, fit(m.st.box, px - 118, BY - 120, 236, 240), { solved: px > BX ? 1 : 0, w: 1.6 });
    if (px > BX + BW / 2 + 60) g.text(m.ok ? 'YES' : 'NO', px, BY + 178, { size: 56, font: 'title', weight: 700, color: m.ok ? C.fg : C.amber, alpha: seg(px, BX + BW / 2 + 60, BX + BW / 2 + 130) * (1 - seg(px, 1690, 1760)) });
  });
  method(g, BX, BY, 1);
  title(g, 'EQUAL', 'P = NP', C.eq, fade(t, 1.6, 2.0));
  say(g, 'Right on every map, and quick on every map, whatever its size', W / 2, 846, { size: 40, align: 'center', color: C.fg, alpha: fade(t, 3.6, 4.1) });
}
// c2: the box shrinks into a field of boxes with no edge, and one line has to stop them all
const PX = 150, PY = 116, K = 0.27;
function notEqual(g, s) {
  const t = s.lt, z = easeInOut(seg(t, 0, 1.2)), k = lerp(1, K, z), sweep = easeInOut(seg(t, 1.6, 4.4)) * 1.1, hit = (x) => clamp((sweep * W - x) / 60);
  ground(g, { grid: 0.25 });
  for (let j = -2; j <= 3; j++) for (let i = -7; i <= 7; i++) {
    const x = BX + i * PX, y = BY + 20 * z + j * PY, d = Math.max(Math.abs(i), Math.abs(j)), a = d ? fade(t, 0.5 + d * 0.09, 0.8 + d * 0.09) : 1; if (y < 270 || y > 800 && j) continue;
    if (a <= 0) continue;
    method(g, x, y, d ? K : k, a);
    const h = hit(x); if (h > 0) g.line(x - 44, y + 40, x - 44 + 88 * h, y + 40 - 80 * h, { color: C.neq, width: 9, glow: 0 });
  }
  title(g, 'NOT EQUAL', 'P ≠ NP', C.neq, fade(t, 0.1, 0.5));
  say(g, 'Every method there could ever be, stopped by one proof', W / 2, 868, { size: 40, align: 'center', color: C.fg, alpha: fade(t, 2.6, 3.1) });
}
// c3: two impossibility proofs, to the same scale: a sentence, and 55 years of trying
const Y0 = 1971, Y1 = 2026, RB = NV.ring.reduce((b, i) => { const q = ST[i].box; return [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }, [1e9, 1e9, -1e9, -1e9]);
function held(g, s) {
  const t = s.lt, N = Y1 - Y0;
  ground(g, { grid: 0.25 });
  states(g, fit(RB, 110, 128, 260, 310), i => i === NV.v ? { fill: STUCK, edge: C.amber, w: 5 } : NV.ring.includes(i) ? { fill: PAL[THREE[i]] } : null, { a: fade(t, 0.1, 0.5) });
  const lab = (str, x, y) => g.text(str, x, y, { size: 30, font: 'mono', weight: 700, color: C.amber, align: 'left', spacing: 2, alpha: fade(t, 0.1, 0.4) });
  lab('TO PROVE', 440, 152); head(g, 'THREE COLORS CAN\'T DO THE US MAP', 440, 218, 84, { alpha: fade(t, 0.1, 0.4) });
  say(g, 'A ring of five uses all three colors, so Nevada gets none.', 440, 312, { size: 46, weight: 700, color: C.fg, alpha: fade(t, 2.1, 2.5) });
  say(g, 'Proved, in one sentence', 440, 382, { size: 40, alpha: fade(t, 2.6, 3.0) });
  g.line(96, 478, 1824, 478, { color: C.rule, width: 3, glow: 0 });
  lab('TO PROVE', 96, 534); head(g, 'NO FAST METHOD EXISTS', 96, 596, 84, { alpha: fade(t, 0.1, 0.4) });
  const n = N * easeInOut(seg(t, 4.0, 6.0)), x = i => 96 + i * (1728 / N), w = 1728 / N - 7;
  for (let i = 0; i < N; i++) { box(g, x(i), 664, w, 76, 4, { stroke: i < n ? C.neq : EDGE, width: 3, fill: i < n ? C.neqZone : null, a: fade(t, 0.1, 0.4) }); }
  say(g, String(Y0), 96, 780, { size: 36, alpha: fade(t, 0.1, 0.4) }); say(g, String(Y1), 1824, 780, { size: 36, align: 'right', alpha: fade(t, 0.1, 0.4) });
  say(g, `${N} years, one box each, since Stephen Cook posed the question. Still no proof.`, W / 2, 860, { size: 40, align: 'center', color: C.fg, alpha: fade(t, 5.0, 5.5) });
}
export default { id: 'c2', shots: { c1: [equal], c2: [notEqual], c3: [held] } };
