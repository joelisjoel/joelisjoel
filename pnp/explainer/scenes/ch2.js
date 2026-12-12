// THE FIELD: each dot is a lemma; the open ones are hands on the rope; brightness is strength; nearness to the middle is reach.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, clamp } from '../src/ease.js';
import * as F from '../src/field.js';

const len = (u) => F.title(u.id).length;
const EX = F.pick((u) => u.s === -1 && u.cat === 'field' && len(u) > 50 && len(u) < 130 && F.notes(u.id), 1)[0];
const DIM = { truth: 0.2, stands: 0.25, withdrawn: 0.25, refuted: 0.25, endzone: 0.3, parked: 0.4, links: 0.5, labels: 0.4 };

// f1: zoom to one lemma and read it
function one(g, s) {
  const zc = F.camAt(EX.wx, EX.wy, 4.2), cam = F.camMix(F.HOME, zc, easeInOut(seg(s.t, 0, 1.6)));
  F.draw(g, { cam, a: { labels: 1 - seg(s.t, 0, 0.6) }, hi: [{ id: EX.id, alpha: easeOut(seg(s.t, 1.4, 1.8)), r: 14 }] });
  const [x] = F.at(EX.id, zc), cx = x < W / 2 ? 1040 : 120;
  F.card(g, cx, 170, 760, EX.id, { alpha: easeOut(seg(s.t, 1.8, 2.3)), rows: 5, foot: ['one lemma: a statement to prove in Lean'] });
}

// f2: the open lemmas, each a hand on the rope
const HANDS = [...F.pick((u) => u.s === -1 && u.cat === 'field', 36), ...F.pick((u) => u.s === 1 && u.cat === 'field', 36)];
function hands(g, s) {
  F.draw(g, { a: { ...DIM, field: 1, labels: 0 } });
  const [, ry] = F.toScreen(F.HOME, 0, F.Y(0.5));
  g.with((c) => {
    HANDS.forEach((u, i) => { const p = easeOut(seg(s.t, 0.8 + (i % 36) * 0.03, 1.6 + (i % 36) * 0.03)); if (p <= 0) return;
      const [x, y] = F.at(u.id); c.globalAlpha = 0.55 * p; c.strokeStyle = C.amber; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + (ry - y) * p); c.stroke(); });
  });
  const a = easeOut(seg(s.t, 0.3, 0.8));
  g.with((c) => { c.globalAlpha = a; c.fillStyle = 'rgba(9,12,11,0.85)'; c.fillRect(W / 2 - 330, 110, 660, 76); });
  g.text('OPEN: NOT YET PROVED', W / 2, 150, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: a });
}

// f3: brightness is strength: a dim dot and a bright one, side by side
const NF = F.U.filter((u) => u.s === 1 && u.cat === 'field');
const BRIGHT = F.pick((u) => u.s === 1 && u.cat === 'field' && u.d < 0.3, 1)[0];
const DULL = NF.filter((u) => u.v < 0.12 && Math.abs(u.wx - BRIGHT.wx) < 140 && Math.abs(u.wy - BRIGHT.wy) > 60 && Math.abs(u.wy - BRIGHT.wy) < 170).sort((a, b) => a.v - b.v)[0] || NF.sort((a, b) => a.v - b.v)[0];
function bright(g, s) {
  const mid = F.camAt((BRIGHT.wx + DULL.wx) / 2, (BRIGHT.wy + DULL.wy) / 2, 3.2), cam = F.camMix(F.zoneCam(1, 'field', 1.6), mid, easeInOut(seg(s.t, 0, 1.4)));
  F.draw(g, { cam, a: { labels: 0 }, hi: [{ id: BRIGHT.id, alpha: easeOut(seg(s.t, 1.5, 1.9)), r: 26 }, { id: DULL.id, alpha: easeOut(seg(s.t, 2.2, 2.6)), r: 18, color: C.muted }] });
  for (const [u, t0, col] of [[BRIGHT, 1.5, C.amber], [DULL, 2.2, C.muted]]) {
    const [x, y] = F.at(u.id, cam), right = x < W - 420;
    g.text(`strength ${u.v.toFixed(2)}`, x + (right ? 60 : -60), y, { size: 44, font: 'mono', weight: 700, color: col, align: right ? 'left' : 'right', alpha: easeOut(seg(s.t, t0, t0 + 0.4)) });
  }
  g.with((c) => { c.globalAlpha = easeOut(seg(s.t, 3.2, 3.7)); c.fillStyle = 'rgba(9,12,11,0.85)'; c.fillRect(W / 2 - 520, 120, 1040, 76); });
  g.text('STRENGTH: OUR OWN SCORE, NOT A PROBABILITY', W / 2, 160, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 3.2, 3.7)) });
}

// f4a: nearer the middle, closer to the question
function reach(g, s) {
  F.draw(g, { a: { ...DIM, field: 1 } });
  const [kx, ky] = F.toScreen(F.HOME, ...F.knotWorld(1));
  for (const sd of [-1, 1]) {
    const x0 = F.X(F.along(sd, 0.5)), x1 = kx - sd * 90, p = easeInOut(seg(s.t, 0.3, 1.6)), y = ky - 150;
    const xe = x0 + (x1 - x0) * p, col = sd < 0 ? C.eq : C.neq;
    g.line(x0, y, xe, y, { color: col, width: 5, glow: 0 });
    if (p > 0.05) g.path([[xe + sd * 18, y - 16], [xe, y], [xe + sd * 18, y + 16]], { color: col, width: 5, glow: 0 });
  }
  g.text('closer to the question', kx, ky - 210, { size: 40, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 1.2, 1.7)) });
}
// f4b: blocked lemmas wait at the back of the field
function parked(g, s) {
  const cam = F.camMix(F.HOME, F.camAt(F.X(F.along(-1, 0.5)), F.Y(0.5), 2.4), easeInOut(seg(s.t, 0, 1.2)));
  F.draw(g, { cam, a: { ...DIM, field: 0.3, parked: 1 + 0.6 * seg(s.t, 1.0, 1.6), labels: 0 } });
  g.with((c) => { c.globalAlpha = easeOut(seg(s.t, 1.0, 1.5)); c.fillStyle = 'rgba(9,12,11,0.85)'; c.fillRect(W / 2 - 430, 120, 860, 76); });
  g.text('BLOCKED: PARKED AT THE BACK', W / 2, 160, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 1.0, 1.5)) });
  g.text(`${F.fmt(F.E.count.parked)} on Equal's side · ${F.fmt(F.N.count.parked)} on Not equal's`, W / 2, 230, { size: 30, font: 'mono', color: C.muted, alpha: easeOut(seg(s.t, 1.5, 2.0)) });
}

export default {
  id: 'ch2',
  shots: {
    f1: [one],
    f2: [hands],
    f3: [bright],
    f4: [{ draw: reach, w: 1.1 }, { draw: parked, w: 1 }],
  },
};
