// The arrows in: any one of Karp's 21 problems answers for Equal; three results would answer for Not equal.
import { W, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground, para } from '../../src/series.js';
import { fade, lamp, chip } from './lib.js';
import { map, curve, FULL, LEFT, mixCam } from './map.js';
import { growth } from './growth.js';

const RIGHT = { x: 1978, y: 640, z: 0.82 };
const HIDE = { circ: 0, proofs: 0, owf: 0, ways: [0, 0, 0] };
const PX = 96, PW = 700;
const head = (g, s, a, y = 190) => g.text(s, PX, y, { size: 58, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 1 });

const b1 = (g, s) => {
  const t = s.lt, e = easeInOut(seg(t, 0, 1.1)), more = seg(t, 4.7, 7.4), one = fade(t, 1.8, 2.3), all = fade(t, 9.6, 10.6); ground(g, { grid: 0.25 });
  const back = 1 - fade(t, 0, 0.5);   // the full map of the last shot clears, then fills again in the list's order
  map(g, mixCam(FULL, LEFT, e), { dots: Math.max(back, 1 / 21 + more * 20 / 21), fan: Math.max(back, seg(t, 2.0, 2.9) / 21 + seg(t, 4.9, 7.6) * 20 / 21), names: fade(t, 0.9, 1.4), one: one, all, litEq: fade(t, 8.8, 9.4), ne: back, circ: back, proofs: back, owf: back, ways: [back, back, back] }, s.T);
  const x = 1270, a = fade(t, 4.6, 5.0);
  g.text('A FAST METHOD', x, 250, { size: 62, font: 'title', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 2.0, 2.5) });
  g.text('for any one of these', x, 316, { size: 38, font: 'sans', color: C.fg, align: 'left', alpha: fade(t, 2.2, 2.7) });
  g.text('21', x, 520, { size: 230, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a });
  g.text("problems on Karp's", x + 215, 482, { size: 34, font: 'sans', color: C.muted, align: 'left', alpha: a });
  g.text('1972 list', x + 215, 530, { size: 34, font: 'sans', color: C.muted, align: 'left', alpha: a });
  g.text('Crack one, crack all.', x, 700, { size: 48, font: 'sans', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 8.7, 9.2) });
};

// the three boxes on the right, and what each asks for on the left
const right = (i, pic, e = () => 1) => (g, s) => {
  const t = s.lt, k = e(t); ground(g, { grid: 0.25 });
  // all three arrive together ("here are three ways in"), then the one being named stays bright
  const ids = ['circ', 'proofs', 'owf'], on = j => i ? 1 : fade(t, 0.9 + j * 0.25, 1.3 + j * 0.25), f = i ? 1 : fade(t, 2.2, 2.7), hot = {}, all3 = i === 2 ? fade(t, 7.2, 7.8) : 0;
  hot[ids[i]] = f * (i ? fade(t, 0, 0.35) : 1) * (1 - all3);
  map(g, mixCam(LEFT, RIGHT, k), { dots: 1 - k, eq: 1 - k, names: 1 - fade(t, 0, 0.3), all: 1, one: 0, litEq: 1 - k, circ: on(0), proofs: on(1), owf: on(2), hot, dim: k < 1 ? 0 : 0.9 * f * (1 - all3), keep: [ids[i], 'ne'],
    ways: [0, 1, 2].map(j => i ? 1 : seg(t, 1.2 + j * 0.25, 1.8 + j * 0.25)) }, s.T);
  pic(g, t);
};
const b2 = right(0, (g, t) => {
  head(g, 'BIGGER THAN ANY POWER', fade(t, 2.7, 3.1));
  g.text('gates needed, as the inputs double', PX, 246, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.9, 3.3) });
  growth(g, { x: PX + 10, y: 300, w: 560, h: 500 }, { a: fade(t, 2.8, 3.2), fan: k => seg(t, 3.2 + k * 0.18, 3.8 + k * 0.18), curve: seg(t, 5.0, 6.7), hi: 40, xs: 7 });
}, t => easeInOut(seg(t, 0, 1.3)));

const SYS = [['resolution', 'proved, 1985', 1], ['bounded-depth Frege', 'proved, 1988', 1], ['Frege: ordinary step by step', 'open', 0], ['extended Frege', 'open', 0], ['every system at once', 'open', 0]];   // F2.37, F2.38
const b3 = right(1, (g, t) => {
  head(g, 'LONG PROOFS IN EVERY SYSTEM', fade(t, 0.1, 0.5));
  g.text('do some truths need enormous proofs?', PX, 246, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 0.2, 0.6) });
  SYS.forEach(([n, st, ok], i) => { const y = 344 + i * 100, a = fade(t, 0.4 + i * 0.3, 0.8 + i * 0.3); lamp(g, PX + 20, y, 18, ok ? 'checked' : 'open', { alpha: a });
    g.text(n, PX + 66, y - 18, { size: 36, font: 'sans', weight: 700, color: ok ? C.fg : C.muted, align: 'left', alpha: a }); g.text(st, PX + 66, y + 24, { size: 30, font: 'mono', color: ok ? C.fg : C.amber, align: 'left', alpha: a }); });
});

const p = 7919, q = 6841, prime = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
if (!prime(p) || !prime(q)) throw new Error('not primes');
const fmt = n => n.toLocaleString('en-US');
const b4 = right(2, (g, t) => {
  head(g, 'EASY TO RUN, HARD TO UNDO', fade(t, 0.1, 0.5));
  g.text('a candidate: multiplying two primes', PX, 246, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 0.5, 0.9) });
  const x0 = PX + 150, x1 = PX + 550, y = 440, a = fade(t, 0.7, 1.1), b = fade(t, 2.0, 2.4);
  g.text(`${fmt(p)} × ${fmt(q)}`, x0, y, { size: 38, font: 'mono', weight: 700, color: C.fg, alpha: a }); g.text(fmt(p * q), x1, y, { size: 38, font: 'mono', weight: 700, color: C.fg, alpha: b });
  curve(g, [[x0, y - 40], [x0 + 40, y - 110], [x1 - 40, y - 110], [x1, y - 40]], { color: C.tru, width: 6, head: 26, p: easeOut(seg(t, 1.5, 2.2)) });
  g.text('easy', (x0 + x1) / 2, y - 122, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: b });
  curve(g, [[x1, y + 40], [x1 - 40, y + 110], [x0 + 40, y + 110], [x0, y + 40]], { color: C.amber, width: 6, head: 26, p: easeOut(seg(t, 2.9, 3.8)), dash: [16, 14] });
  g.text('no fast way known', (x0 + x1) / 2, y + 128, { size: 34, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 3.3, 3.7) });
  chip(g, 'ASSUMED BY CRYPTOGRAPHY', PX, 690, { color: C.tru, size: 30, alpha: fade(t, 4.7, 5.1) });
  chip(g, 'NOT PROVED', PX, 764, { color: C.amber, size: 30, alpha: fade(t, 6.7, 7.1) });
});
export default { id: 'c1', shots: { b1: [b1], b2: [b2], b3: [b3], b4: [b4] } };
