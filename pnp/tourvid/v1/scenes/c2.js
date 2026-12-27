// Chapter 2, "The asymmetry": one key to build vs a wall that must stop every key, the toolbox with one tool,
// simulate-and-flip (diagonalization), relativization's two worlds (1975), and Aaronson on lower bounds.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, quote } from '../../src/series.js';
import { tick, cross, rrect, ln, arrow, row, key, wall, braceH, braceV, fade } from './lib.js';

// ---------- c1 / c2: the split screen. Left: Equal builds one key. Right: Not equal builds a wall for every key.
const LX = 480, RX = 1440;
function heads(g, aL, aR, subL = 0, subR = 0) {
  g.text('P = NP', LX, 210, { size: 100, font: 'title', weight: 700, color: C.eq, alpha: aL });
  g.text('one method: correct and fast on every input', LX, 280, { size: 32, font: 'sans', color: C.muted, alpha: aL * subL });
  g.text('P ≠ NP', RX, 210, { size: 100, font: 'title', weight: 700, color: C.neq, alpha: aR });
  g.text('rule out every method', RX, 280, { size: 36, font: 'sans', color: C.muted, alpha: aR * subR });
}
const KEY = { x: 650, y: 450, L: 250 };
const INPUTS = Array.from({ length: 7 }, (_, i) => 190 + i * 80);
// the Equal side at time t of line c1 (also drawn, finished and dimmed, behind line c2)
function equalSide(g, t, alpha = 1) {
  key(g, KEY.x, KEY.y, KEY.L, { color: C.eq, width: 11, build: easeInOut(seg(t, 2.9, 4.6)), alpha, bits: [0.34, 0.2, 0.3, 0.16] });
  g.text('a single method', LX - 10, 610, { size: 38, font: 'mono', weight: 700, color: C.eq, alpha: alpha * fade(t, 4.35) });
  const b1 = fade(t, 5.45, 0.3), b2 = fade(t, 6.05, 0.3);
  tick(g, 742, 400, 40, { color: C.eq, width: 7, alpha: alpha * b1, p: b1 });
  g.text('correct', 778, 400, { size: 38, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: alpha * b1 });
  tick(g, 742, 470, 40, { color: C.eq, width: 7, alpha: alpha * b2, p: b2 });
  g.text('fast', 778, 470, { size: 38, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: alpha * b2 });
  // on every input: the proof covers the whole row at once, the ones past the edge included
  const ra = fade(t, 5.2, 0.4), lit = seg(t, 6.4, 7.0);
  INPUTS.forEach((x, i) => {
    const on = lit * INPUTS.length > i;
    rrect(g, x - 26, 694, 52, 52, 8, { fill: on ? C.eq : C.field, stroke: on ? C.eq : C.muted, width: 2, alpha: alpha * ra * clamp(ra * 8 - i) });
  });
  g.text('…', 770, 716, { size: 52, font: 'mono', weight: 700, color: lit >= 1 ? C.eq : C.muted, alpha: alpha * ra });
  braceH(g, 164, 806, 770, { dir: 1, d: 26, color: C.eq, alpha: alpha * fade(t, 6.35) });
  g.text('every input', LX, 830, { size: 36, font: 'mono', weight: 700, color: C.eq, alpha: alpha * fade(t, 6.5) });
}
function divider(g, p) { ln(g, 960, 160, 960, 850, { color: C.rule, width: 3, p }); }

// c1: to prove P = NP, you need just one thing: a single method that is correct and fast on every input.   (F1.7)
function buildOne(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  divider(g, easeOut(seg(t, 0.1, 0.9)));
  heads(g, fade(t, 0.2), 0.32 * fade(t, 0.6), fade(t, 3.55), 0);
  equalSide(g, t);
}

// c2: to prove P ≠ NP, rule out every possible method, including ones nobody has imagined yet.   (F1.7)
const WALL = { x: 1690, y: 340, w: 120, h: 480 };
const SLOTS = 12, SLOT0 = 368, SLOTD = 39;
const KEYS = Array.from({ length: SLOTS }, (_, i) => {
  const R = rng(300 + i), ghost = i % 2 === 0;
  const L = 58 + R() * 34, nb = 2 + Math.floor(R() * 3);
  return { y: SLOT0 + i * SLOTD, L, bits: Array.from({ length: nb }, () => 0.12 + R() * 0.24), ghost,
    at: ghost ? 4.75 + (i / 2) * 0.32 + R() * 0.1 : 2.4 + ((i - 1) / 2) * 0.32 + R() * 0.1 };
});
function wallSide(g, t) {
  wall(g, WALL.x, WALL.y, WALL.w, WALL.h, { rows: 12, p: easeOut(seg(t, 0.25, 1.95)) });
  for (const k of KEYS) {
    const a = fade(t, k.at - 0.55, 0.2); if (a <= 0) continue;
    const arrive = seg(t, k.at - 0.55, k.at), stopX = WALL.x - 6;
    const x = lerp(1010 + k.L * 1.55, stopX, arrive * arrive) - 12 * Math.sin(Math.PI * seg(t, k.at, k.at + 0.3));
    key(g, x, k.y, k.L, { color: k.ghost ? C.muted : C.amber, width: 5, bits: k.bits, alpha: a * (k.ghost ? 0.85 : 1), dash: k.ghost ? [7, 8] : null });
    // a little red flash where each key meets the wall
    const f = 1 - seg(t, k.at, k.at + 0.35);
    if (t >= k.at && f > 0) g.dot(stopX, k.y, 9 * f + 3, { color: C.neq, glow: 0, alpha: f });
  }
  g.text('dashed: not yet imagined', 1340, 850, { size: 32, font: 'sans', color: C.muted, alpha: fade(t, 5.0) });
}
function wallAll(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  divider(g, 1);
  heads(g, 0.32, lerp(0.32, 1, fade(t, 0, 0.5)), 1, fade(t, 2.4));
  equalSide(g, 99, 0.32);
  wallSide(g, t);
}

// ---------- c3: a statement about all algorithms at once; very few tools for those.
const COL = { x: 200, w: 560, top: 236, bot: 840, h: 82, gap: 22 };
function programCard(g, k, y, a) {
  const R = rng(5000 + k);
  rrect(g, COL.x, y, COL.w, COL.h, 10, { fill: C.field, stroke: C.rule, width: 2, alpha: a });
  g.text(`A${k + 1}`, COL.x + 28, y + COL.h / 2, { size: 38, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: a });
  let x = COL.x + 150;
  for (let j = 0; j < 3; j++) {
    const w = 60 + R() * 110; if (x + w > COL.x + COL.w - 24) break;
    rrect(g, x, y + COL.h / 2 - 8, w, 16, 8, { fill: j === 0 ? C.muted : C.rule, alpha: a * 0.9 });
    x += w + 18;
  }
}
function allAtOnce(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt, step = COL.h + COL.gap, off = t * 95;
  g.text('EVERY ALGORITHM', COL.x + COL.w / 2, 170, { size: 40, font: 'mono', weight: 700, color: C.fg, spacing: 3, alpha: fade(t, 0.1) });
  g.with(c => {
    c.beginPath(); c.rect(COL.x - 10, COL.top, COL.w + 20, COL.bot - COL.top); c.clip();
    const k0 = Math.floor(off / step);
    for (let k = k0; k < k0 + 8; k++) {
      const y = COL.top + k * step - off;
      const edge = Math.min(y + COL.h - COL.top, COL.bot - y) / 90;
      programCard(g, k, y, clamp(edge) * fade(t, 0, 0.4));
    }
  });
  g.text('⋮', COL.x + COL.w / 2, COL.bot + 22, { size: 44, font: 'mono', color: C.muted, alpha: fade(t, 0.3) });
  const ba = fade(t, 1.3, 0.4);
  braceV(g, COL.top + 10, COL.bot - 10, COL.x + COL.w + 34, { dir: 1, d: 32, color: C.amber, alpha: ba });
  g.text('all at once', COL.x + COL.w + 90, (COL.top + COL.bot) / 2, { size: 66, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: ba });
  // the toolbox: one tool, empty slots
  const ta = fade(t, 2.85, 0.35);
  if (ta > 0) {
    const bx = 1250, by = 320, cw = 230, ch = 150, gx = 26;
    g.text('TOOLS', bx, 270, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'left', spacing: 3, alpha: ta });
    for (let i = 0; i < 6; i++) {
      const cx = bx + (i % 2) * (cw + gx), cy = by + Math.floor(i / 2) * (ch + gx);
      const a = ta * fade(t, 2.9 + i * 0.08, 0.25);
      if (i === 0) {
        rrect(g, cx, cy, cw, ch, 12, { fill: 'rgba(255,181,71,0.08)', stroke: C.amber, width: 3, alpha: a });
        g.with(c => { c.globalAlpha = a; c.fillStyle = C.amber; c.beginPath(); c.moveTo(cx + 92, cy + 36); c.lineTo(cx + 140, cy + 62); c.lineTo(cx + 92, cy + 88); c.closePath(); c.fill(); });
        g.text('simulate', cx + cw / 2, cy + 118, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: a });
      } else rrect(g, cx, cy, cw, ch, 12, { stroke: C.rule, width: 3, alpha: a * fade(t, 3.6, 0.3), dash: [10, 10] });
    }
    g.text('very few', bx + cw + gx / 2, by + 3 * (ch + gx) + 34, { size: 40, font: 'sans', weight: 700, color: C.muted, alpha: fade(t, 3.6) });
  }
}

// ---------- c4a: Fortnow: our only general trick is to simulate, then do the opposite (the diagonal).   (F1.7)
const TB = { x: 380, y: 300, cw: 96, ch: 64, n: 6 };
const ANS = Array.from({ length: TB.n }, (_, i) => Array.from({ length: TB.n }, (_, j) => rng(77 + i * 13 + j)() < 0.5));
function diagonal(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  g.text('LANCE FORTNOW, 2026', 140, 150, { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'left', spacing: 3, alpha: fade(t, 0.05, 0.3) });
  const ta = fade(t, 1.6, 0.4);
  // column heads: each program's own code, used as an input
  g.text('input: the code of', TB.x + TB.n * TB.cw / 2, TB.y - 70, { size: 30, font: 'sans', color: C.muted, alpha: ta });
  for (let j = 0; j < TB.n; j++) g.text(`A${j + 1}`, TB.x + j * TB.cw + TB.cw / 2, TB.y - 22, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: ta });
  const diag = seg(t, 3.3, 4.4), dRow = seg(t, 4.6, 5.6);
  for (let i = 0; i < TB.n; i++) {
    const ra = fade(t, 1.7 + i * 0.12, 0.3); if (ra <= 0) continue;
    const y = TB.y + i * TB.ch;
    g.text(`A${i + 1}`, TB.x - 26, y + TB.ch / 2, { size: 34, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: ra });
    for (let j = 0; j < TB.n; j++) {
      const x = TB.x + j * TB.cw, hot = i === j && diag * TB.n > i;
      rrect(g, x + 3, y + 3, TB.cw - 6, TB.ch - 6, 6, { fill: hot ? 'rgba(255,181,71,0.16)' : C.field, stroke: hot ? C.amber : C.rule, width: hot ? 3 : 1.5, alpha: ra });
      g.text(ANS[i][j] ? 'yes' : 'no', x + TB.cw / 2, y + TB.ch / 2, { size: 30, font: 'mono', weight: 700, color: hot ? C.amber : ANS[i][j] ? C.tru : C.muted, alpha: ra });
    }
  }
  // D: the opposite of the diagonal, so it differs from every row somewhere
  if (dRow > 0) {
    const y = TB.y + TB.n * TB.ch + 22;
    g.text('D', TB.x - 26, y + TB.ch / 2, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: fade(t, 4.5, 0.3) });
    for (let j = 0; j < TB.n; j++) {
      const a = clamp(dRow * TB.n - j); if (a <= 0) continue;
      const x = TB.x + j * TB.cw;
      rrect(g, x + 3, y + 3, TB.cw - 6, TB.ch - 6, 6, { fill: C.amber, alpha: a });
      g.text(ANS[j][j] ? 'no' : 'yes', x + TB.cw / 2, y + TB.ch / 2, { size: 30, font: 'mono', weight: 700, color: C.bg, alpha: a });
    }
  }
  // the two steps, named as they are said
  const sx = 1120;
  const s1 = fade(t, 3.2, 0.3), s2 = fade(t, 4.45, 0.3), s3 = fade(t, 5.5, 0.3);
  g.text('1', sx, 370, { size: 64, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: s1 });
  g.text('simulate', sx + 60, 370, { size: 52, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: s1 });
  g.text('run each program on its own code', sx + 60, 426, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: s1 });
  g.text('2', sx, 530, { size: 64, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: s2 });
  g.text('do the opposite', sx + 60, 530, { size: 52, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: s2 });
  g.text('D flips every answer on the diagonal', sx + 60, 586, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: s2 });
  g.text('so D differs from every program listed', sx, 700, { size: 36, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: s3 });
}

// c4b: since 1975 we know that trick alone cannot settle P vs NP.   (F1.7, F2.16)
function miniTable(g, x, y, a) {
  const c = 34;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rrect(g, x + j * c + 2, y + i * c + 2, c - 4, c - 4, 4, { fill: i === j ? C.amber : C.field, stroke: i === j ? C.amber : C.rule, width: 1.5, alpha: a });
}
function barrier1975(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t;
  g.text('1975', W / 2, 230, { size: 160, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(t, 0.5, 0.9)) });
  g.text('Baker · Gill · Solovay', W / 2, 340, { size: 42, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 0.9) });
  // the trick travels toward the question and stops at the wall
  const go = easeIn2(seg(t, 1.7, 2.6)), bump = Math.sin(Math.PI * seg(t, 2.6, 2.95));
  const tx = lerp(250, 712, go) - 22 * bump;
  miniTable(g, tx, 520, fade(t, 0.2, 0.4));
  g.text('the trick', tx + 68, 700, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 0.3) });
  wall(g, 880, 460, 96, 280, { rows: 7, p: easeOut(seg(t, 1.0, 1.8)), fill: '#1b211e', stroke: C.muted });
  g.text('relativization', 928, 790, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: fade(t, 1.6) });
  if (t > 2.6) g.dot(870, 588, 14 * (1 - seg(t, 2.6, 3.1)) + 2, { color: C.amber, glow: 0, alpha: 1 - seg(t, 2.6, 3.1) });
  g.text('P vs NP', 1460, 600, { size: 110, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.4) * lerp(1, 0.55, seg(t, 2.8, 3.4)) });
  g.text('not settled by it', 1460, 690, { size: 36, font: 'sans', color: C.muted, alpha: fade(t, 3.0) });
}
const easeIn2 = x => x * x;

// ---------- c5: the thought experiment: give every computer a magic helper that instantly answers one fixed kind of
// question; with some helpers P = NP, with others not; an argument that works the same whatever the helper does gives
// the same answer in every world, so it cannot settle the question.   (F2.16)
const WORLDS = [{ x: 120, name: 'WORLD A', verdict: 'P = NP', color: C.eq, at: 7.25, pts: 4 }, { x: 1020, name: 'WORLD B', verdict: 'P ≠ NP', color: C.neq, at: 8.65, pts: 6 }];
const PW = 780, PY = 196, PH = 460;
function computer(g, x, y, a, screen = 0) {
  rrect(g, x - 120, y - 80, 240, 160, 12, { fill: C.field, stroke: C.tru, width: 4, alpha: a });
  ln(g, x, y + 80, x, y + 112, { color: C.tru, width: 5, alpha: a });
  ln(g, x - 56, y + 114, x + 56, y + 114, { color: C.tru, width: 5, alpha: a });
  if (screen > 0) for (let i = 0; i < 3; i++) rrect(g, x - 84, y - 44 + i * 32, [150, 110, 132][i] * clamp(screen * 3 - i), 14, 7, { fill: C.tru, alpha: a * 0.8 });
}
// a helper box with a star: a different star for each world's helper. spin: radians.
function helper(g, x, y, a, pts = 4, spin = 0) {
  rrect(g, x - 62, y - 62, 124, 124, 16, { fill: 'rgba(255,181,71,0.10)', stroke: C.amber, width: 4, alpha: a });
  g.with(c => {
    c.globalAlpha = a; c.fillStyle = C.amber; c.beginPath();
    for (let k = 0; k < pts * 2; k++) { const r = k % 2 ? 11 : 38, an = -Math.PI / 2 + spin + k * Math.PI / pts; c.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); }
    c.closePath(); c.fill();
  });
  g.text('helper', x, y + 98, { size: 30, font: 'mono', weight: 700, color: C.amber, alpha: a });
}
function worlds(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt, pa = fade(t, 0.05, 0.4);
  g.text('A THOUGHT EXPERIMENT', W / 2, 96, { size: 36, font: 'mono', weight: 700, color: C.amber, spacing: 4, alpha: fade(t, 0.2, 0.3) });
  g.text('each helper instantly answers one fixed kind of question', W / 2, 150, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 3.4) * (1 - fade(t, 13.9, 0.3)) });
  g.text('same answer in every world → can\u2019t settle it', W / 2, 152, { size: 50, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 14.4, 0.35) });
  const arg = fade(t, 10.1, 0.35), any = seg(t, 11.5, 12.7), same = seg(t, 12.7, 13.3);
  for (const w of WORLDS) {
    rrect(g, w.x, PY, PW, PH, 18, { stroke: C.rule, width: 3, alpha: pa, dash: [16, 12] });
    g.text(w.name, w.x + 36, PY + 44, { size: 32, font: 'mono', weight: 700, color: C.muted, align: 'left', spacing: 3, alpha: pa });
    const cx = w.x + 270, cy = PY + 200, hx = w.x + 590;
    computer(g, cx, cy, fade(t, 1.75, 0.35), same);
    const ha = backOut(seg(t, 2.7, 3.2));
    if (ha > 0) {
      ln(g, cx + 120, cy, hx - 62, cy, { color: C.amber, width: 4, alpha: 0.8, dash: [8, 8] });
      // whatever the helper does: it turns while the argument runs unchanged
      helper(g, hx, cy, clamp(ha) * lerp(1, 0.6, any), w.pts, Math.PI * 2 * easeInOut(any) * (w.pts === 4 ? 1 : -1));
      // a question goes over, the answer comes straight back
      if (t > 3.6 && t < 6.1) {
        const ph = ((t - 3.6) % 0.8) / 0.8;
        if (ph < 0.6) g.text('?', lerp(cx + 136, hx - 80, ph / 0.6), cy - 30, { size: 36, font: 'mono', weight: 700, color: C.amber });
        else if (ph < 0.7) g.dot(lerp(hx - 80, cx + 136, (ph - 0.6) / 0.1), cy - 30, 9, { color: C.amber, glow: 0 });
      }
    }
    const va = easeOut(seg(t, w.at, w.at + 0.4));
    g.text(w.verdict, w.x + PW / 2, PY + PH - 64, { size: 0.01 + 84 * backOut(seg(t, w.at, w.at + 0.4)), font: 'title', weight: 700, color: w.color, alpha: va * lerp(1, 0.45, arg) });
  }
  // the argument: one sheet of steps, sent into both worlds; the screens end up identical
  if (arg > 0) {
    const sx = 620, sy = 772;
    rrect(g, sx - 48, sy - 60, 96, 120, 8, { fill: C.field, stroke: C.fg, width: 3, alpha: arg });
    for (let i = 0; i < 4; i++) rrect(g, sx - 30, sy - 40 + i * 25, [60, 46, 54, 38][i], 10, 5, { fill: C.fg, alpha: arg * 0.8 });
    g.text('an argument that works the same', sx + 84, sy - 22, { size: 38, font: 'sans', color: C.fg, align: 'left', alpha: fade(t, 10.6) });
    g.text('whatever the helper does', sx + 84, sy + 26, { size: 38, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 11.5) });
    arrow(g, sx - 24, sy - 66, 470, PY + PH + 16, { color: C.fg, width: 4, alpha: arg, p: easeOut(seg(t, 10.3, 10.9)) });
    arrow(g, sx + 24, sy - 66, 1380, PY + PH + 16, { color: C.fg, width: 4, alpha: arg, p: easeOut(seg(t, 10.3, 10.9)) });
  }
  if (same > 0) {
    g.text('=', 960, PY + 200, { size: 120, font: 'title', weight: 700, color: C.amber, alpha: same });
    g.text('same', 960, PY + 280, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: same });
  }
}

// ---------- c6a: decades without a proof of P ≠ NP are only weak evidence against P ≠ NP.   (F1.8; 1971: F1.2; Dec 2026: F0.1)
function decades(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t, x0 = 260, x1 = 1660, y = 470, p = easeInOut(seg(t, 0.2, 2.8));
  const yx = yr => x0 + (yr - 1971) / (2026 - 1971) * (x1 - x0);
  ln(g, x0, y, x1, y, { color: C.muted, width: 6, alpha: 0.4 });
  for (let yr = 1972; yr < 2026; yr++) ln(g, yx(yr), y - 8, yx(yr), y + 8, { color: C.muted, width: 2, alpha: 0.45 });   // every year, waiting
  ln(g, x0, y, x0 + (x1 - x0) * p, y, { color: C.fg, width: 6 });
  for (const yr of [1980, 1990, 2000, 2010, 2020]) {
    const a = clamp((x0 + (x1 - x0) * p - yx(yr)) / 30);
    ln(g, yx(yr), y - 14, yx(yr), y + 14, { color: C.muted, width: 3, alpha: a });
    g.text(String(yr), yx(yr), y + 50, { size: 30, font: 'mono', color: C.muted, alpha: a });
  }
  g.dot(x0, y, 12, { color: C.fg, glow: 0 });
  g.text('1971', x0, y + 60, { size: 44, font: 'mono', weight: 700, color: C.fg });
  const ea = clamp((p - 0.97) / 0.03);
  g.dot(x1, y, 12, { color: C.fg, glow: 0, alpha: ea });
  g.text('2026', x1, y + 60, { size: 44, font: 'mono', weight: 700, color: C.fg, alpha: ea });
  g.text('no proof of P ≠ NP yet', W / 2, 360, { size: 52, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 0.15) });
  g.text('only weak evidence', W / 2, 670, { size: 110, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(t, 3.25, 3.7)) });
  g.text('against P ≠ NP', W / 2, 768, { size: 52, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 4.45) });
}

// c6b: Aaronson (2006): lower bounds are harder to prove than upper bounds.   (F1.8)
function lowerUpper(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt;
  quote(g, '…lower bounds are harder to prove than upper bounds.', 'SCOTT AARONSON, 2006', { x: 280, y: 200, w: 1380, size: 70, p: seg(t, 6.75, 9.6) });
  // what each kind of bound asks for, in this video's pictures
  const ua = fade(t, 9.9), la = fade(t, 8.25);
  key(g, 640, 640, 130, { color: C.eq, width: 9, alpha: ua });
  g.text('upper bound: one method', 520, 790, { size: 38, font: 'sans', weight: 700, color: C.eq, alpha: ua });
  wall(g, 1300, 560, 110, 170, { rows: 5, alpha: la });
  for (let i = 0; i < 3; i++) key(g, 1292, 590 + i * 50, 52, { color: i === 2 ? C.muted : C.amber, width: 4, bits: [0.3, 0.2], alpha: la, dash: i === 2 ? [5, 6] : null });
  g.text('lower bound: every method', 1300, 790, { size: 38, font: 'sans', weight: 700, color: C.neq, alpha: la });
}

export default {
  id: 'c2',
  shots: {
    c1: [buildOne],
    c2: [wallAll],
    c3: [allAtOnce],
    c4: [{ draw: diagonal, w: 6.25 }, { draw: barrier1975, w: 6.25, wipe: true }],
    c5: [worlds],
    c6: [{ draw: decades, w: 6.5 }, { draw: lowerUpper, w: 5.5, wipe: true }],
  },
};
