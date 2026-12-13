// THE FIELD, in motion (Dec 8 to Dec 9): a lemma is born; the open ones are hands on the rope; nearer the middle reaches
// further toward the question; brighter pulls harder.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../src/ease.js';
import * as F from '../src/field.js';
import { clock } from './ch0.js';

export const banner = (g, txt, a, y = 160, w = 980, sub = null) => {
  if (a <= 0) return;
  g.with((c) => { c.globalAlpha = a * 0.88; c.fillStyle = C.bg; c.fillRect(W / 2 - w / 2, y - 40, w, sub ? 116 : 76); });
  g.text(txt, W / 2, y, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: a });
  if (sub) g.text(sub, W / 2, y + 48, { size: 28, font: 'mono', color: C.muted, alpha: a });
};
// where a unit stands at minutes m0 and m1
export function path(u, m0, m1) { F.setTime(m0, 1); const a = [u.wx, u.wy]; F.setTime(m1, 1); const b = [u.wx, u.wy]; F.setTime(null); return [a, b]; }
const birthOf = (u) => F.moves(u).find((e) => e.cat !== 'unborn').m;
const hhmm = (m) => F.clockText(m, 'exact').replace(/^\w+ \d+ · /, '');

// f1: one lemma is born, and we read it
const B = F.unit('og-24f6dd5190b9'), MB = birthOf(B);   // B2-04: parity is not in AC0 (a known theorem, re-proved), born Dec 8 22:03
const [B0] = path(B, MB + 5, MB + 5);
function born(g, s) {
  const m = lerp(MB - 100, MB + 140, s.p), zc = F.camAt(B0[0] - 140, B0[1], 3.6);
  const cam = F.camMix(F.HOME, zc, easeInOut(seg(s.t, 0, 1.6)));
  F.draw(g, { cam, tau: m, tr: 40, a: { labels: 1 - seg(s.t, 0, 0.6) }, hi: [{ id: B.id, alpha: m > MB ? easeOut(seg(m, MB + 15, MB + 40)) : 0, r: 14 }] });
  clock(g, m);
  F.card(g, 120, 190, 800, B.id, { alpha: easeOut(seg(m, MB + 30, MB + 60)), rows: 4, status: 'open', foot: [`born ${hhmm(MB)} · one lemma: a statement to prove in Lean`] });
}

// f2: the open lemmas, each a hand on the rope
const M2a = F.minOf('2026-12-09T00:30:00Z'), M2b = F.minOf('2026-12-09T10:00:00Z');
function hands(g, s) {
  const m = lerp(M2a, M2b, s.p);
  F.draw(g, { tau: m, tr: 90, a: { stands: 0.3, withdrawn: 0.3, refuted: 0.3, endzone: 0.45, truth: 0.3, links: 0.4, labels: 0.5 } });
  clock(g, m);
  const ky = F.toScreen(F.HOME, 0, F.Y(0.5))[1];
  g.with((c) => {
    c.strokeStyle = C.amber; c.lineWidth = 1.2;
    const grow = easeOut(seg(s.t, 0.6, 2.0));
    for (const u of F.U) {
      if (u.cat !== 'field' || u.j3 > 0.18) continue;
      const [x, y] = F.toScreen(F.HOME, u.wx, u.wy), p = clamp(grow * 1.4 - u.j1 * 0.4);
      if (p <= 0) continue;
      c.globalAlpha = 0.5 * p; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + (ky - y) * p); c.stroke();
    }
  });
  banner(g, 'OPEN: NOT YET PROVED · A HAND ON THE ROPE', easeOut(seg(s.t, 0.3, 0.8)), 160, 1100);
}

// f3: nearer the middle reaches further toward the question; brighter pulls harder (our own score)
const M3a = M2b, M3b = F.minOf('2026-12-09T18:00:00Z');
function reach(g, s) {
  const m = lerp(M3a, M3b, s.p);
  F.draw(g, { tau: m, tr: 90, a: { stands: 0.3, withdrawn: 0.3, refuted: 0.3, endzone: 0.45, truth: 0.3, links: 0.5 } });
  clock(g, m);
  const [kx, ky] = F.toScreen(F.HOME, ...F.knotWorld(F.leanAt(m) / F.LEAN));
  for (const sd of [-1, 1]) {
    const x0 = F.X(F.along(sd, 0.5)), x1 = kx - sd * 90, p = easeInOut(seg(s.t, 0.3, 1.6)), y = ky - 150;
    const xe = x0 + (x1 - x0) * p, col = sd < 0 ? C.eq : C.neq;
    g.line(x0, y, xe, y, { color: col, width: 5, glow: 0 });
    if (p > 0.05) g.path([[xe + sd * 18, y - 16], [xe, y], [xe + sd * 18, y + 16]], { color: col, width: 5, glow: 0 });
  }
  g.text('closer to the question', kx, ky - 210, { size: 40, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 1.2, 1.7)) });
  banner(g, 'BRIGHTER: PULLS HARDER, BY OUR OWN SCORE', easeOut(seg(s.t, s.dur * 0.55, s.dur * 0.55 + 0.5)), 876, 1060);
}

export default {
  id: 'ch2',
  shots: {
    f1: [born],
    f2: [hands],
    f3: [reach],
  },
};
