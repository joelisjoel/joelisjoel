// THE QUESTION: check vs find, the prize, the fleet and its judge, the split into two teams, the field.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp, rng } from '../src/ease.js';
import * as F from '../src/field.js';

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

// q4: December 7: the fleet splits into two teams
const SPLIT = Array.from({ length: 260 }, (_, i) => { const R = rng(500 + i); return { s: i % 2 ? 1 : -1, x: 760 + R() * 400, y: 300 + R() * 440, tx: R(), ty: R() }; });
const nE = Object.values(F.E.count).reduce((a, b) => a + b, 0), nN = Object.values(F.N.count).reduce((a, b) => a + b, 0);
function split(g, s) {
  g.clear(C.bg);
  const p = easeInOut(seg(s.lt, 1.2, 3.4));
  for (const d of SPLIT) {
    const tx = d.s < 0 ? 140 + d.tx * 560 : 1220 + d.tx * 560, ty = 330 + d.ty * 420;
    g.dot(lerp(d.x, tx, p), lerp(d.y, ty, p), 5, { color: p < 0.05 ? C.muted : d.s < 0 ? C.eq : C.neq, glow: 0, alpha: 0.9 });
  }
  g.with((c) => { c.globalAlpha = easeOut(seg(s.lt, 0, 0.5)); c.fillStyle = C.amber; c.fillRect(W / 2 - 110, 120, 220, 70); });
  g.text('DEC 7', W / 2, 158, { size: 48, font: 'title', weight: 700, color: C.bg, alpha: easeOut(seg(s.lt, 0, 0.5)) });
  const a1 = easeOut(seg(s.lt, 3.0, 3.6)), a2 = easeOut(seg(s.lt, 5.0, 5.6));
  g.text('EQUAL', 420, 250, { size: 80, font: 'title', weight: 700, color: C.eq, alpha: a1 });
  g.text('tries to prove P = NP', 420, 820, { size: 40, font: 'sans', color: C.fg, alpha: a1 });
  g.text(`${F.fmt(nE)} lemmas`, 420, 875, { size: 30, font: 'mono', color: C.muted, alpha: a1 });
  g.text('NOT EQUAL', 1500, 250, { size: 80, font: 'title', weight: 700, color: C.neq, alpha: a2 });
  g.text('tries to prove P ≠ NP', 1500, 820, { size: 40, font: 'sans', color: C.fg, alpha: a2 });
  g.text(`${F.fmt(nN)} lemmas`, 1500, 875, { size: 30, font: 'mono', color: C.muted, alpha: a2 });
}

// q5: the tug of war: the field fills in, the rope and the question appear
function field(g, s) {
  const p = easeOut(seg(s.t, 0, 2.6));
  F.draw(g, { cam: F.camMix({ x: 960, y: 470, z: 1.25 }, F.HOME, easeInOut(seg(s.t, 0, 3.5))), grow: p, a: { rope: easeOut(seg(s.t, 1.6, 2.4)), labels: easeOut(seg(s.t, 2.4, 3.2)), truth: 0.25, zones: 0.5 + 0.5 * p }, lean: 0 });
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
