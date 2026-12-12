// TRUTH: the third program, re-checking what the record rests on; it supports neither side.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut } from '../src/ease.js';
import * as F from '../src/field.js';

const len = (u) => F.title(u.id).length;
const SAMPLES = F.pick((u) => u.s === 0 && u.st === 0 && len(u) > 45 && len(u) < 120, 3, (u) => u.j3);

// u1: the camera drops to the band below both fields
function drop(g, s) {
  const cam = F.camMix(F.HOME, F.truthCam(1.5), easeInOut(seg(s.t, 0.2, 2.2)));
  F.draw(g, { cam, a: { truth: 1 + 1.5 * easeOut(seg(s.t, 1.0, 2.0)) } });
}

// u2: close in: what it holds, word for word
function samples(g, s) {
  const cam = F.camAt(960 + 200 * s.p, (F.L.ty0 + F.L.ty1) / 2 + 60, 4.5);
  F.draw(g, { cam, a: { truth: 2.5, labels: 0 } });
  const i = Math.min(2, Math.floor(s.lt / (s.line.dur / 3)));
  const u = SAMPLES[i], t0 = i * (s.line.dur / 3);
  F.card(g, W / 2 - 520, 150, 1040, u.id, { alpha: easeOut(seg(s.lt, t0 + 0.05, t0 + 0.35)), rows: 3, foot: ['re-checked in Lean'] });
}

// u3: the count, and where it sits
function library(g, s) {
  F.draw(g, { a: { field: 0.35, parked: 0.3, endzone: 0.35, stands: 0.3, withdrawn: 0.3, refuted: 0.3, links: 0.3, truth: 2.2, labels: 0, rope: 0.5 } });
  g.with((c) => { c.globalAlpha = easeOut(seg(s.t, 0.2, 0.6)); c.fillStyle = 'rgba(9,12,11,0.88)'; c.fillRect(W / 2 - 500, 260, 1000, 330); });
  const n = Math.round(F.T.count.truth * easeOut(seg(s.t, 0.2, 1.6)));
  g.text(F.fmt(n), W / 2, 360, { size: 150, font: 'title', weight: 700, color: C.tru, alpha: easeOut(seg(s.t, 0.2, 0.6)) });
  g.text('RE-CHECKED RESULTS', W / 2, 470, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.8, 1.2)) });
  g.text('supporting neither side', W / 2, 535, { size: 36, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 1.6, 2.0)) });
}

export default {
  id: 'ch4',
  shots: {
    u1: [drop],
    u2: [samples],
    u3: [library],
  },
};
