// THE QUESTION: check vs find, the prize, the fleet and its judge, the split into two teams, the field.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp, rng } from '../src/ease.js';
import * as F from '../src/field.js';
import { clock } from './ch0.js';

// a 4x4 grid where each row and column holds 1-4 once (a small Latin square)
const SOL = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
const WAYS = 4 ** 16;   // every way to fill 16 cells with 1-4

function grid(g, x, y, cell, fill, opts = {}) {
  g.with((c) => {
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) {
      const cx = x + q * cell, cy = y + r * cell;
      c.fillStyle = (opts.rowOk && opts.rowOk(r)) ? 'rgba(127,214,160,0.16)' : '#111815'; c.fillRect(cx + 3, cy + 3, cell - 6, cell - 6);
      c.strokeStyle = C.rule; c.lineWidth = 2; c.strokeRect(cx + 3, cy + 3, cell - 6, cell - 6);
    }
  });
  for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) {
    const v = fill(r, q); if (!v) continue;
    g.text(String(v), x + q * cell + cell / 2, y + r * cell + cell / 2 + 4, { size: cell * 0.5, font: 'mono', weight: 700, color: opts.color || C.fg });
  }
}

// q1a: checking a filled grid is quick: each row and column is ticked in turn
function check(g, s) {
  g.clear(C.bg);
  const cell = 110, x = 420, y = 290;
  g.text('CHECK AN ANSWER', W / 2, 190, { size: 64, font: 'title', weight: 700, color: C.fg });
  const done = Math.floor(8 * seg(s.t, 0.6, 2.6));
  grid(g, x, y, cell, (r, q) => SOL[r][q], { rowOk: (r) => r < Math.min(4, done) });
  for (let i = 0; i < Math.min(8, done); i++) {
    const row = i < 4; const k = i % 4;
    const tx = row ? x + 4 * cell + 40 : x + k * cell + cell / 2, ty = row ? y + k * cell + cell / 2 : y + 4 * cell + 46;
    g.text('✓', tx, ty, { size: 48, font: 'sans', weight: 700, color: C.green });
  }
  g.text('each row and column holds 1 to 4 once', 1350, 420, { size: 32, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.4, 1)) });
  g.text('8 quick checks: done', 1350, 500, { size: 44, font: 'mono', weight: 700, color: C.green, alpha: easeOut(seg(s.t, 2.6, 3.0)) });
}

// q1b: finding one from scratch: the number of ways to try explodes
function find(g, s) {
  g.clear(C.bg);
  const cell = 110, x = 420, y = 290, R = rng(1000 + s.frame);
  g.text('FIND AN ANSWER', W / 2, 190, { size: 64, font: 'title', weight: 700, color: C.fg });
  grid(g, x, y, cell, () => 1 + Math.floor(R() * 4), { color: C.muted });
  const tries = Math.min(WAYS, Math.floor(2 ** (2 + 30 * seg(s.t, 0.2, s.dur - 0.6))));
  g.text('ways to fill the grid', 1350, 380, { size: 32, font: 'sans', color: C.muted });
  g.text(F.fmt(tries), 1350, 450, { size: 64, font: 'mono', weight: 700, color: C.amber });
  g.text('Bigger puzzles: more than any computer can try.', 1350, 560, { size: 30, font: 'sans', color: C.fg, alpha: easeOut(seg(s.t, 1.6, 2.2)) });
  g.text('P = NP ?', 1350, 680, { size: 84, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(s.t, 2.0, 2.4)) });
}

// q2a: nobody knows
function open(g, s) {
  g.clear(C.bg);
  const k = backOut(seg(s.t, 0, 0.5));
  g.text('?', W / 2, 470, { size: 420 * (0.4 + 0.6 * k), font: 'title', weight: 700, color: C.amber });
  g.text('OPEN SINCE 1971', W / 2, 800, { size: 54, font: 'title', weight: 700, color: C.fg, spacing: 6, alpha: easeOut(seg(s.t, 0.5, 1.0)) });
}
// q2b: the prize
function prize(g, s) {
  g.clear(C.bg);
  const v = Math.round(1e6 * easeOut(seg(s.t, 0.1, 1.6)) / 1000) * 1000;
  g.text(`$${F.fmt(v)}`, W / 2, 460, { size: 190, font: 'title', weight: 700, color: C.fg });
  g.text('Clay Mathematics Institute · one of its seven Millennium Prize Problems (2000)', W / 2, 640, { size: 32, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.8, 1.4)) });
}

// q3: the fleet streams lemmas at the judge; Lean passes some and rejects others
const AG = Array.from({ length: 140 }, (_, i) => { const R = rng(70 + i); return { y: 230 + R() * 560, off: R(), sp: 0.22 + R() * 0.25, ok: R() < 0.74 }; });
function fleet(g, s) {
  g.clear(C.bg);
  const gx = 1180;
  g.text('OPENGOAT · AN AI AGENT FLEET · IN PUBLIC', 120, 150, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'left', spacing: 3 });
  g.with((c) => { c.fillStyle = '#111815'; c.fillRect(gx - 30, 200, 60, 620); c.fillStyle = C.amber; c.fillRect(gx - 4, 200, 8, 620); });
  g.text('LEAN', gx, 870, { size: 54, font: 'title', weight: 700, color: C.amber });
  g.text('the only judge', gx, 920, { size: 28, font: 'sans', color: C.muted, alpha: easeOut(seg(s.lt, 4.0, 4.6)) });
  let passed = 0, failed = 0;
  for (const a of AG) {
    const ph = (s.lt * a.sp + a.off) % 1.4; const x = lerp(80, gx + 520, ph / 1.4);
    if (x < gx) g.dot(x, a.y, 6, { color: C.muted, glow: 0, alpha: 0.8 });
    else if (a.ok) { g.dot(x, a.y, 7, { color: C.fg, glow: 0 }); passed++; }
    else { const fx = gx + (x - gx) * 0.15; g.text('×', fx, a.y, { size: 34, font: 'sans', weight: 700, color: C.refuted, alpha: clamp(1 - (x - gx) / 300) }); failed++; }
  }
  g.text('proved', gx + 300, 230, { size: 34, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.lt, 1.0, 1.6)) });
  g.text(`${F.fmt(F.D.counters.lemmas)} lemmas in the record`, 120, 960, { size: 34, font: 'mono', color: C.fg, align: 'left', alpha: easeOut(seg(s.lt, 2.0, 2.6)) });
}

// q4: December 7: the fleet splits into two teams. The replay from the split: Equal starts with what it carried over,
// Not equal with a handful.
export const M_SPLIT = F.minOf('2026-12-07T07:40:00Z'), M_Q5 = F.minOf('2026-12-07T20:00:00Z'), M_F1 = F.minOf('2026-12-08T06:00:00Z');
function split(g, s) {
  const m = lerp(M_SPLIT, M_Q5, s.p);
  F.draw(g, { tau: m, tr: 120, a: { labels: 0, rope: 0, links: 0.6 } });
  clock(g, m, easeOut(seg(s.t, 0, 0.5)));
  const a1 = easeOut(seg(s.lt, 2.6, 3.2)), a2 = easeOut(seg(s.lt, 4.6, 5.2));
  for (const [x, nm, sub, col, a] of [[480, 'EQUAL', 'tries to prove P = NP', C.eq, a1], [1440, 'NOT EQUAL', 'tries to prove P ≠ NP', C.neq, a2]]) {
    g.with((c) => { c.globalAlpha = 0.85 * a; c.fillStyle = C.bg; c.fillRect(x - 300, 330, 600, 190); });
    g.text(nm, x, 410, { size: 92, font: 'title', weight: 700, color: col, alpha: a });
    g.text(sub, x, 480, { size: 40, font: 'sans', color: C.fg, alpha: a });
  }
}

// q5: the tug of war: the rope and the question appear over the replay
function field(g, s) {
  const m = lerp(M_Q5, M_F1, s.p);
  F.draw(g, { tau: m, tr: 120, a: { rope: easeOut(seg(s.t, 0.4, 1.2)), labels: easeOut(seg(s.t, 1.4, 2.2)) } });
  clock(g, m);
}

export default {
  id: 'ch1',
  shots: {
    q1: [{ draw: check, w: 1 }, { draw: find, w: 1.1 }],
    q2: [{ draw: open, w: 1 }, { draw: prize, w: 1.1 }],
    q3: [fleet],
    q4: [split],
    q5: [field],
  },
};
