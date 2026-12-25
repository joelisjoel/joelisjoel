// Chapter 2 of video 4, "Two kinds of hope": Gasarch's views held at once (if P = NP, maybe tomorrow; if not, the long
// haul), then why: an algorithm can appear overnight, a lower bound must first get past every barrier.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { machine, hatch, climber, arrow, fade } from './lib.js';

// c1 "That is why experts hold two views at once. | Bill Gasarch found most believe P ≠ NP, | that if P = NP it could be
// known tomorrow, | and that if not, we are in for the long haul." (pauses 2.32–2.78, 5.80–5.96, 8.20–8.39)
// F4.1 (Gasarch 2019: P ≠ NP; if P = NP it could be known tomorrow; if not, "we are in for the long haul").
// F2.1: in the 2019 poll, 109 of 124 said P ≠ NP.
function views(g, s) {
  ground(g);
  const lt = s.lt, X0 = 300;
  g.text('Bill Gasarch · 2019 poll', 960, 170, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: fade(lt, 2.8) });
  const ma = fade(lt, 3.9);
  const w1 = g.measure('most believe ', { size: 50, font: 'sans', weight: 700 }), w2 = g.measure('P ≠ NP', { size: 50, font: 'mono', weight: 700 });
  g.text('most believe ', 960 - (w1 + w2) / 2, 270, { size: 50, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: ma });
  g.text('P ≠ NP', 960 - (w1 + w2) / 2 + w1, 270, { size: 50, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: ma });
  g.text('109 of 124 said so', 960, 325, { size: 30, font: 'mono', color: C.muted, alpha: fade(lt, 4.6) });
  // the time line from now
  const na = fade(lt, 0.4);
  g.line(X0, 420, X0, 760, { color: C.muted, width: 4, glow: 0, alpha: na });
  g.text('now', X0, 395, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: na });
  for (let x = X0 + 160; x < W; x += 160) g.line(x, 752, x, 768, { color: C.muted, width: 2, glow: 0, alpha: na * 0.6 });
  g.line(X0, 760, W, 760, { color: C.muted, width: 2, glow: 0, alpha: na * 0.6 });
  // two views, first as ghosts, then named: Equal soon, Not equal far off
  const ghost = 0.22 * fade(lt, 1.2, 0.6);
  const pb = easeOut(seg(lt, 6.6, 7.5)), pr = easeInOut(seg(lt, 8.4, 11.4));
  arrow(g, X0, 500, 560, 500, { color: C.eq, width: 9, head: 30, alpha: Math.max(ghost, pb > 0 ? 1 : 0), p: pb > 0 ? pb : 1 });
  arrow(g, X0, 680, 1980, 680, { color: C.neq, width: 9, head: 30, alpha: Math.max(ghost, pr > 0 ? 1 : 0), p: pr > 0 ? pr : 1 });
  const ba = fade(lt, 6.0);
  g.text('if P = NP', 600, 482, { size: 40, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: ba });
  g.text('it could be known tomorrow', 600, 532, { size: 40, font: 'sans', color: C.fg, align: 'left', alpha: fade(lt, 6.9) });
  const ra = fade(lt, 8.4);
  g.text('if P ≠ NP', X0 + 30, 625, { size: 40, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: ra });
  g.text('“we are in for the long haul”', X0 + 270, 625, { size: 40, font: 'sans', color: C.fg, align: 'left', alpha: fade(lt, 9.4) });
}

// c2 "An algorithm can appear overnight. | A lower bound has to get past every barrier first." (pause 1.79–2.13)
// Barriers: relativization (F2.16), natural proofs (F2.17), algebrization (F2.18).
const STARS = (() => { const r = rng(9); return Array.from({ length: 14 }, () => [80 + r() * 800, 90 + r() * 260, 1.5 + r() * 2.5]); })();
function overnight(g, s) {
  ground(g);
  const lt = s.lt;
  const dv = easeInOut(seg(lt, 0, 0.6));
  g.line(960, 500 - 340 * dv, 960, 500 + 340 * dv, { color: C.rule, width: 3, glow: 0 });
  // left: a night, and a method that appears all at once
  const na = fade(lt, 0.0, 0.4);
  STARS.forEach(([x, y, r], i) => g.dot(x, y, r, { color: C.tru, glow: 0, alpha: na * (0.4 + 0.3 * Math.sin(lt * 3 + i)) }));
  g.with(c => { c.globalAlpha = na; c.fillStyle = C.tru; c.beginPath(); c.arc(190, 230, 52, 0, Math.PI * 2); c.fill(); c.fillStyle = C.bg; c.beginPath(); c.arc(215, 212, 46, 0, Math.PI * 2); c.fill(); });
  g.text('an algorithm', 520, 200, { size: 72, font: 'title', weight: 700, color: C.eq, alpha: fade(lt, 0.1) });
  const pop = backOut(seg(lt, 1.15, 1.55));
  if (pop > 0) g.with(c => { c.translate(480, 500); c.scale(pop, pop); c.translate(-480, -500); machine(g, 480, 500, { w: 360, h: 230, seed: 3 }); });
  g.text('overnight', 480, 700, { size: 44, font: 'mono', weight: 700, color: C.eq, alpha: fade(lt, 1.3) });
  // right: a lower bound, under every barrier
  g.text('a lower bound', 1440, 200, { size: 72, font: 'title', weight: 700, color: C.neq, alpha: fade(lt, 2.15) });
  const ca = fade(lt, 2.3);
  arrow(g, 1440, 760, 1440, 300, { color: C.neq, width: 4, head: 20, alpha: ca * 0.6, dash: [10, 12], p: easeOut(seg(lt, 2.4, 3.2)) });
  g.text('P ≠ NP', 1440, 268, { size: 34, font: 'mono', weight: 700, color: C.fg, alpha: fade(lt, 3.0) });
  [['relativization', 640], ['natural proofs', 520], ['algebrization', 400]].forEach(([n, y], i) => {
    const a = fade(lt, 3.3 + i * 0.35, 0.3);
    hatch(g, 1150, y, 580, 24, { alpha: a, p: easeOut(seg(lt, 3.3 + i * 0.35, 3.7 + i * 0.35)) });
    g.text(n, 1150, y - 26, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a });
  });
  climber(g, 1440, 760, { r: 24, alpha: ca });
}

export default {
  id: 'c2',
  shots: {
    c1: [views],
    c2: [overnight],
  },
};
