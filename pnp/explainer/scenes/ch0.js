// COLD OPEN: five days of the tug of war, replayed from the split (Dec 7) to the snapshot (Dec 12), then the title.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, lerp } from '../src/ease.js';
import * as F from '../src/field.js';

// the clock, top centre, with the day's open counts beside it
export function clock(g, m, alpha = 1, y = 1040) {
  g.with((c) => { c.globalAlpha = 0.85 * alpha; c.fillStyle = C.bg; c.fillRect(W / 2 - 250, y - 34, 500, 52); });
  g.text(F.clockText(m), W / 2, y, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha });
}

// minutes of replay shown at progress p: steady, easing out at the end so the last state holds
export const lapse = (p, a = 0, b = F.H_END) => lerp(a, b, easeInOut(p) * 0.15 + p * 0.85);

function replay(g, s) {
  const pEnd = 0.8, p = Math.min(1, s.t / (s.dur * pEnd));
  const m = lapse(p), perFrame = (F.H_END / (s.dur * pEnd)) / 30;
  const z = 1 + 0.04 * easeInOut(s.p);
  F.draw(g, { cam: { x: 960, y: 530, z }, tau: m, tr: Math.max(60, perFrame * 10), a: { links: 0.7 }, dim: 0.5 * easeOut(seg(s.t, s.dur * pEnd - 0.3, s.dur * pEnd + 0.6)) });
  clock(g, m, 1 - easeOut(seg(s.t, s.dur * pEnd, s.dur * pEnd + 0.5)));
  const ta = easeOut(seg(s.t, s.dur * pEnd - 0.1, s.dur * pEnd + 0.6));
  if (ta > 0) {
    g.text('P vs NP', W / 2, 440, { size: 200, font: 'title', weight: 700, color: C.fg, alpha: ta });
    g.text('THE TUG OF WAR', W / 2, 580, { size: 72, font: 'title', weight: 700, color: C.amber, spacing: 10, alpha: ta });
  }
}

export default { id: 'ch0', shots: { o1: [replay], t0: [replay] } };
