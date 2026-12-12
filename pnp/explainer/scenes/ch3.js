// END ZONES AND STANDS: proved lemmas that open work rests on; retired ones in the stands; refuted ones marked ×.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../src/ease.js';
import * as F from '../src/field.js';

const banner = (g, txt, a, y = 160, w = 980) => {
  g.with((c) => { c.globalAlpha = a; c.fillStyle = 'rgba(9,12,11,0.85)'; c.fillRect(W / 2 - w / 2, y - 40, w, 76); });
  g.text(txt, W / 2, y, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: a });
};

// e1a: both end zones light up behind their teams
function zones(g, s) {
  const p = easeOut(seg(s.t, 0.2, 1.0));
  F.draw(g, { a: { field: 1 - 0.6 * p, parked: 1 - 0.6 * p, stands: 1 - 0.7 * p, withdrawn: 1 - 0.7 * p, refuted: 1 - 0.7 * p, truth: 0.2, endzone: 1 + 0.4 * p, links: 1 + 1.5 * p } });
}
// e1b: close on Not equal's end zone, the links from open work running into it
function zoneClose(g, s) {
  const cam = F.camMix(F.camAt(F.X(F.along(1, 0.55)), F.Y(0.5), 1.4), F.camAt(F.X(F.along(1, 0.6)), F.Y(0.45), 2.6), easeInOut(seg(s.t, 0, s.dur)));
  F.draw(g, { cam, a: { links: 2.2, labels: 0, stands: 0.4, withdrawn: 0.3 } });
  banner(g, 'END ZONE: PROVED, AND STILL HOLDING UP OPEN WORK', easeOut(seg(s.t, 0.2, 0.7)), 160, 1240);
}

// e2: a proved lemma loses the last open lemma resting on it and walks back to the stands
const RET = F.pick((u) => u.s === -1 && u.cat === 'stands' && u.j1 > 0.3 && u.j1 < 0.7 && u.wy > F.Y(0.35) && u.wy < F.Y(0.65), 1, (u) => u.j3)[0];
const LEAN_ON = F.pick((u) => u.s === -1 && u.cat === 'field' && Math.abs(u.wy - RET.wy) < 40, 1)[0];
function retire(g, s) {
  const cam = F.camAt(F.X(F.along(-1, 0.72)), RET.wy, 2.3);
  F.draw(g, { cam, a: { labels: 0, links: 0.5 } });
  const fromW = [F.X(F.along(-1, 0.6)), RET.wy], [x0, y0] = F.toScreen(cam, ...fromW), [x1, y1] = F.toScreen(cam, RET.wx, RET.wy), [lx, ly] = F.at(LEAN_ON.id, cam);
  const cut = seg(s.t, 1.6, 2.4), walk = easeInOut(seg(s.t, 2.6, 4.6));
  const x = lerp(x0, x1, walk), y = lerp(y0, y1, walk);
  if (cut < 1) g.line(lx, ly, x, y, { color: C.eq, width: 3, glow: 0, alpha: 0.9 * (1 - cut) });
  g.dot(x, y, 11, { color: walk < 1 ? C.eq : C.muted, glow: 0 });
  g.circle(x, y, 22, { color: C.amber, width: 3, glow: 0 });
  g.text(walk < 0.05 ? 'proved · rests under open work' : walk < 1 ? 'nothing open rests on it now' : 'retired to the stands', x, y - 60, { size: 34, font: 'sans', weight: 700, color: C.fg });
}

// e3: the stands: still true, still counted, not pulling
function stands(g, s) {
  const p = easeOut(seg(s.t, 0.1, 0.8));
  F.draw(g, { a: { field: 1 - 0.7 * p, parked: 1 - 0.7 * p, endzone: 1 - 0.7 * p, links: 1 - 0.8 * p, stands: 1 + 1.3 * p, truth: 0.2 } });
  const items = [['still true', C.fg, 0.8], ['still in the totals', C.fg, 1.6], ['not pulling', C.amber, 2.6]];
  g.with((c) => { c.globalAlpha = easeOut(seg(s.t, 0.6, 1.0)); c.fillStyle = 'rgba(9,12,11,0.88)'; c.fillRect(W / 2 - 360, 300, 720, 300); });
  items.forEach(([t, col, t0], i) => g.text(t, W / 2, 360 + i * 90, { size: 56, font: 'title', weight: 700, color: col, alpha: easeOut(seg(s.t, t0, t0 + 0.4)) }));
}

// e4: refuted attempts sit in the stands too, marked ×
function refuted(g, s) {
  const cam = F.camMix(F.HOME, F.camAt(F.X(F.along(-1, 0.9)), F.Y(0.5), 2.6), easeInOut(seg(s.t, 0, 1.4)));
  F.draw(g, { cam, a: { stands: 0.35, withdrawn: 0.3, refuted: 2.2, labels: 0, endzone: 0.6 } });
  banner(g, `REFUTED ×  ${F.fmt(F.E.count.refuted)} ON EQUAL'S SIDE · ${F.fmt(F.N.count.refuted)} ON NOT EQUAL'S`, easeOut(seg(s.t, 0.8, 1.3)), 160, 1300);
}

export default {
  id: 'ch3',
  shots: {
    e1: [{ draw: zones, w: 1 }, { draw: zoneClose, w: 1.1 }],
    e2: [retire],
    e3: [stands],
    e4: [refuted],
  },
};
