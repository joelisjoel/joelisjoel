// SCORING STRENGTH: four factors multiplied, shown on one real lemma; a team's pull; how service fades down a chain.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../src/ease.js';
import * as F from '../src/field.js';

// the example: Not equal's open lemma with the most strength
const EX = F.byId.get(F.N.top[0]);
const NT = F.notes(EX.id);                         // [share, reach, momentum, grit, fails, below, settles]
// the four factors exactly as build_tug_v2.py multiplies them
const FAC = [
  ['READY', Math.pow(0.15 + 0.85 * NT[0], 0.7), `${Math.round(NT[0] * 100)}% of what it rests on is proved`],
  ['REACH', 0.2 + 0.8 * NT[1], NT[6] ? 'its statement names P vs NP' : 'open work builds on it'],
  ['MOMENTUM', Math.pow(NT[2], 0.6), 'being worked, changed recently'],
  ['GRIT', NT[3], NT[4] ? `${NT[4]} failed attempt${NT[4] > 1 ? 's' : ''}` : 'no failed attempts yet'],
];
const PROD = FAC.reduce((a, f) => a * f[1], 1);

// h1: the lemma and the formula
function formula(g, s) {
  F.draw(g, { cam: F.camAt(EX.wx, EX.wy, 3.4), a: { labels: 0 }, hi: [{ id: EX.id, r: 22 }], dim: 0.55 });
  F.card(g, 120, 170, 820, EX.id, { rows: 5, alpha: easeOut(seg(s.t, 0.1, 0.5)) });
  g.type('STRENGTH = READY × REACH × MOMENTUM × GRIT', W / 2, 820, seg(s.t, 0.6, 2.6), { size: 54, font: 'title', weight: 700, color: C.amber });
}

// h2/h3: the four bars fill in, two per line; the product glows at the end
function bars(from, to) {
  return (g, s) => {
    g.clear(C.bg);
    g.text('STRENGTH = READY × REACH × MOMENTUM × GRIT', W / 2, 130, { size: 46, font: 'title', weight: 700, color: C.amber });
    const x0 = 520, bw = 900;
    FAC.forEach(([name, v, why], i) => {
      const y = 260 + i * 150, live = i >= from && i < to, done = i < from;
      const p = done ? 1 : live ? easeOut(seg(s.lt, 0.3 + (i - from) * 2.6, 1.3 + (i - from) * 2.6)) : 0;
      g.text(name, x0 - 40, y, { size: 48, font: 'title', weight: 700, color: done || live ? C.fg : C.muted, align: 'right' });
      g.with((c) => { c.fillStyle = '#111815'; c.fillRect(x0, y - 24, bw, 48); c.fillStyle = C.neq; c.globalAlpha = 0.85; c.fillRect(x0, y - 24, bw * v * p, 48); });
      if (p > 0) { g.text(v.toFixed(2), x0 + bw + 30, y, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: p });
        g.text(why, x0 + 12, y + 52, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: p }); }
    });
    if (to >= 4) { const a = easeOut(seg(s.lt, s.line.speech - 0.6, s.line.speech));
      g.text(`= ${PROD.toFixed(2)}`, x0 + bw + 30, 860, { size: 64, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a });
      g.dot(x0 + bw - 40, 860, 10 + 18 * PROD, { color: '#ffffff', glow: 0, alpha: a }); g.dot(x0 + bw - 40, 860, 30 + 30 * PROD, { color: C.neq, glow: 0, alpha: 0.25 * a }); }
  };
}

// h4a: a team's pull is the sum of its strength
function pull(g, s) {
  g.clear(C.bg);
  g.text("A TEAM'S PULL = THE SUM OF ITS STRENGTH", W / 2, 170, { size: 54, font: 'title', weight: 700, color: C.fg });
  const max = Math.max(F.E.pull, F.N.pull), bw = 1100;
  [[F.E, 'EQUAL', C.eq, 360], [F.N, 'NOT EQUAL', C.neq, 520]].forEach(([sd, nm, col, y], i) => {
    const p = easeOut(seg(s.t, 0.3 + i * 0.4, 1.6 + i * 0.4));
    g.text(nm, 430, y, { size: 48, font: 'title', weight: 700, color: col, align: 'right' });
    g.with((c) => { c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(470, y - 32, bw * sd.pull / max * p, 64); });
    g.text(F.fmt(sd.pull * p), 470 + bw * sd.pull / max * p + 24, y, { size: 48, font: 'mono', weight: 700, color: C.fg, align: 'left' });
    g.text(`from ${F.fmt(sd.count.field)} open lemmas`, 470, y + 62, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: p });
  });
}

// h4b: a proved lemma keeps the best strength it supports, fading by a third each step down; below the line it retires
const H0 = 0.5, STEPS = 5, SMIN = F.D.service_min;
function fade(g, s) {
  g.clear(C.bg);
  g.text('SERVICE FADES BY A THIRD EACH STEP DOWN', W / 2, 170, { size: 54, font: 'title', weight: 700, color: C.fg });
  const y = 470, x0 = 230, dx = 300;
  for (let k = 0; k <= STEPS; k++) {
    const v = k === 0 ? H0 : H0 * Math.pow(2 / 3, k - 1), x = x0 + k * dx, p = easeOut(seg(s.t, 0.2 + k * 0.45, 0.6 + k * 0.45));
    const out = k > 0 && v < SMIN, col = k === 0 ? C.neq : out ? C.muted : C.neq;
    if (k > 0) g.line(x - dx + 50, y, x - 50, y, { color: C.line, width: 4, glow: 0, alpha: p });
    if (k === 0) { g.dot(x, y, 34, { color: C.neq, glow: 0, alpha: 0.3 * p }); g.dot(x, y, 18, { color: '#ffffff', glow: 0, alpha: p }); }
    else g.dot(x, y, 22, { color: col, glow: 0, alpha: p * (out ? 0.5 : 0.9) });
    g.text(v.toFixed(2), x, y - 80, { size: 44, font: 'mono', weight: 700, color: out ? C.muted : C.fg, alpha: p });
    g.text(k === 0 ? 'open: strength' : out ? 'to the stands' : 'proved: in service', x, y + 76, { size: 28, font: 'sans', color: out ? C.amber : C.muted, alpha: p });
  }
  const ly = 700, a = easeOut(seg(s.t, 2.6, 3.0));
  g.text(`below ${SMIN.toFixed(2)}, a proved lemma retires to the stands`, W / 2, ly, { size: 36, font: 'sans', color: C.fg, alpha: a });
}

export default {
  id: 'ch5',
  shots: {
    h1: [formula],
    h2: [bars(0, 2)],
    h3: [bars(2, 4)],
    h4: [{ draw: pull, w: 1 }, { draw: fade, w: 1.15 }],
  },
};
