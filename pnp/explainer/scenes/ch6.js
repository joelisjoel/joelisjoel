// WHERE IT STANDS (Dec 12): Not equal pulls harder; its strongest hands are bridges; Equal's are small puzzles and
// it has retired more than it keeps; the rope leans by hope, not proof; go and tap a dot.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp, beatPulse } from '../src/ease.js';
import * as F from '../src/field.js';

const box = (g, x, y, w, h, a) => g.with((c) => { c.globalAlpha = a; c.fillStyle = 'rgba(9,12,11,0.88)'; c.fillRect(x, y, w, h); });

// s1a: the two teams' numbers over the field
function numbers(g, s) {
  F.draw(g, { a: { labels: 0 }, lean: 0, dim: 0.55 });
  [[F.E, 'EQUAL', C.eq, 480, 0.3], [F.N, 'NOT EQUAL', C.neq, 1440, 1.2]].forEach(([sd, nm, col, x, t0]) => {
    const a = easeOut(seg(s.t, t0, t0 + 0.5));
    box(g, x - 330, 250, 660, 380, a);
    g.text(nm, x, 320, { size: 60, font: 'title', weight: 700, color: col, alpha: a });
    g.text(F.fmt(sd.count.field), x, 440, { size: 130, font: 'title', weight: 700, color: C.fg, alpha: a });
    g.text('open lemmas', x, 520, { size: 34, font: 'sans', color: C.muted, alpha: a });
    g.text(`pull ${F.fmt(sd.pull)}`, x, 585, { size: 40, font: 'mono', weight: 700, color: col, alpha: a });
  });
}
// s1b: the knot leans toward the stronger pull
function lean(g, s) {
  F.draw(g, { lean: easeInOut(seg(s.t, 0.2, 2.0)) });
}

// s2: Not equal's strongest hands: bridges, word for word
const BR = F.N.top.slice(0, 3).map((id) => F.byId.get(id));
function bridge(i) {
  return (g, s) => {
    const u = BR[i], cam = F.camAt(u.wx + 220 / 3, u.wy, 3);
    F.draw(g, { cam, a: { labels: 0 }, hi: BR.map((b) => ({ id: b.id, r: 18, alpha: b === u ? 1 : 0.35 })) });
    const nt = F.notes(u.id);
    F.card(g, 110, 150, 860, u.id, { rows: 6, size: 30, alpha: easeOut(seg(s.t, 0.1, 0.4)), foot: [`hope ${u.v.toFixed(2)}${nt && nt[6] ? ' · names the question' : ''}`] });
    if (i === 0) g.text('BRIDGES', 1500, 170, { size: 64, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(s.t, 0.4, 0.8)) });
  };
}

// s3: a bridge: if the other conjecture holds, then P ≠ NP; the other conjecture is still open
function ifthen(g, s) {
  g.clear(C.bg);
  const y = 430, a1 = easeOut(seg(s.t, 0.2, 0.6)), a2 = easeOut(seg(s.t, 0.9, 1.4)), a3 = easeOut(seg(s.t, 1.6, 2.1)), a4 = easeOut(seg(s.t, 2.6, 3.1));
  const node = (x, w, txt, col, a, sub) => { g.with((c) => { c.globalAlpha = a; c.fillStyle = '#111815'; c.fillRect(x - w / 2, y - 70, w, 140); c.strokeStyle = col; c.lineWidth = 4; c.strokeRect(x - w / 2, y - 70, w, 140); });
    g.text(txt, x, y, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: a }); if (sub) g.text(sub, x, y + 120, { size: 32, font: 'sans', color: col, alpha: a4 }); };
  g.text('IF', 240, y, { size: 56, font: 'title', weight: 700, color: C.muted, alpha: a1 });
  node(650, 660, 'ANOTHER CONJECTURE', C.amber, a1, 'still unproved');
  g.line(1000, y, 1150, y, { color: C.fg, width: 5, glow: 0, alpha: a2 });
  g.path([[1125, y - 22], [1150, y], [1125, y + 22]], { color: C.fg, width: 5, glow: 0, alpha: a2 });
  g.text('the bridge', 1075, y - 50, { size: 32, font: 'sans', color: C.fg, alpha: a2 });
  g.text('THEN', 1240, y, { size: 56, font: 'title', weight: 700, color: C.muted, alpha: a3 });
  node(1550, 360, 'P ≠ NP', C.neq, a3, 'only if the left side holds');
  g.text('e.g. the exponential time hypothesis; one-way functions', W / 2, 760, { size: 32, font: 'sans', color: C.muted, alpha: a4 });
}

// s4: Equal's strongest hands: its broad directions first, then small puzzles about tables of numbers
const ET = F.E.top.map((id) => F.byId.get(id));
const DIR = ET[0], PUZ = ET.find((u) => { const n = F.notes(u.id); return n && !n[6]; }) || ET[1];
function equalCard(u, label, from) {
  return (g, s) => {
    const cam = from ? F.camMix(F.HOME, F.camAt(u.wx - 220 / 3, u.wy, 3), easeInOut(seg(s.t, 0, 1.2))) : F.camAt(u.wx - 220 / 3, u.wy, 3);
    const t0 = from ? 1.2 : 0.1;
    F.draw(g, { cam, a: { labels: 0 }, hi: [{ id: u.id, r: 18, alpha: easeOut(seg(s.t, t0 - 0.2, t0 + 0.2)) }] });
    F.card(g, 950, 170, 860, u.id, { rows: 6, alpha: easeOut(seg(s.t, t0, t0 + 0.4)), foot: [`hope ${u.v.toFixed(2)}`] });
    g.text(label, 1380, 120, { size: 56, font: 'title', weight: 700, color: C.eq, alpha: easeOut(seg(s.t, t0, t0 + 0.4)) });
  };
}

// s5: Equal retired more than it keeps
function retired(g, s) {
  const cam = F.camMix(F.HOME, F.camAt(F.X(F.along(-1, 0.75)), F.Y(0.5), 1.9), easeInOut(seg(s.t, 0, 1.2)));
  F.draw(g, { cam, side: { '1': 0.3 }, a: { labels: 0, field: 0.4, parked: 0.4, stands: 1.8, endzone: 1.2 } });
  const max = Math.max(F.E.count.stands, F.E.count.endzone), bw = 820;
  box(g, 120, 600, 1300, 260, easeOut(seg(s.t, 0.8, 1.2)));
  [['IN THE STANDS', F.E.count.stands, C.muted, 680, 1.0], ['IN THE END ZONE', F.E.count.endzone, C.eq, 780, 1.4]].forEach(([nm, v, col, y, t0]) => {
    const p = easeOut(seg(s.t, t0, t0 + 0.8));
    g.text(nm, 500, y, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'right', alpha: p });
    g.with((c) => { c.globalAlpha = 0.9 * p; c.fillStyle = col; c.fillRect(530, y - 26, bw * v / max * p, 52); });
    g.text(F.fmt(v * p), 530 + bw * v / max * p + 20, y, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: p });
  });
}

// s6a: the lean, and the empty middle nobody has crossed
function gap(g, s) {
  F.draw(g, { a: { labels: 0 } });
  const front = (sd) => { const f = F.U.filter((u) => u.s === sd && u.cat === 'field'); return sd < 0 ? Math.max(...f.map((u) => u.wx)) : Math.min(...f.map((u) => u.wx)); };
  const xa = front(-1), xb = front(1), y = F.Y(0.08), a = easeOut(seg(s.t, 0.6, 1.2));
  g.line(xa, y, xb, y, { color: C.amber, width: 3, glow: 0, alpha: a }); g.line(xa, y - 18, xa, y + 18, { color: C.amber, width: 3, glow: 0, alpha: a }); g.line(xb, y - 18, xb, y + 18, { color: C.amber, width: 3, glow: 0, alpha: a });
  box(g, (xa + xb) / 2 - 300, y - 92, 600, 56, a);
  g.text('no lemma has reached the question', (xa + xb) / 2, y - 64, { size: 32, font: 'sans', weight: 700, color: C.fg, alpha: a });
}
function byHope(g, s) {
  const cam = F.camMix(F.HOME, { x: F.knotWorld(1)[0], y: F.Y(0.5), z: 2.2 }, easeInOut(seg(s.t, 0, 1.4)));
  F.draw(g, { cam, a: { labels: 0 } });
  const [kx, ky] = F.toScreen(cam, ...F.knotWorld(1)), a = easeOut(seg(s.t, 1.0, 1.5));
  box(g, kx - 380, ky + 70, 760, 80, a);
  g.text('LEANS BY HOPE, NOT PROOF', kx, ky + 110, { size: 48, font: 'title', weight: 700, color: C.amber, alpha: a });
}

// s7: go and tap a dot on the page
const TAP = F.pick((u) => u.s === 1 && u.cat === 'field' && F.title(u.id).length > 40 && F.title(u.id).length < 120, 1, (u) => u.j3)[0];
function tap(g, s) {
  F.draw(g, { a: { labels: 0.6 } });
  const [x, y] = F.at(TAP.id), tt = s.t - 0.6;
  if (tt > 0) for (const k of [0, 0.25]) { const p = seg(tt - k, 0, 0.7); if (p > 0 && p < 1) g.circle(x, y, 10 + 60 * p, { color: C.amber, width: 4, glow: 0, alpha: 1 - p }); }
  g.dot(x, y, 9, { color: C.amber, glow: 0, alpha: easeOut(seg(s.t, 0.5, 0.7)) });
  F.card(g, x > W / 2 ? 120 : 1000, 220, 800, TAP.id, { rows: 4, alpha: easeOut(seg(s.t, 1.2, 1.6)), foot: ['tap any dot to read it'] });
  box(g, W / 2 - 330, 86, 660, 64, 1);
  g.text('joelisjoel.org/projects/pnp/tug', W / 2, 118, { size: 40, font: 'mono', weight: 700, color: C.amber });
}

export default {
  id: 'ch6',
  shots: {
    s1: [{ draw: numbers, w: 1.2 }, { draw: lean, w: 1 }],
    s2: [bridge(0), bridge(1), bridge(2)],
    s3: [ifthen],
    s4: [{ draw: equalCard(DIR, 'A DIRECTION', true), w: 1.2 }, { draw: equalCard(PUZ, 'A PUZZLE', false), w: 1 }],
    s5: [retired],
    s6: [{ draw: gap, w: 1 }, { draw: byHope, w: 1 }],
    s7: [tap],
  },
};
