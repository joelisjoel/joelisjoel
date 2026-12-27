// Chapter 0 of video 4: the title, then the two kinds of work. Equal builds a method (a machine of gates);
// Not equal builds a wall that every method must hit.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { machine, wall, fade } from './lib.js';

// a1 "Equal and Not equal are not just opposite answers. | They are opposite kinds of work." (pause 2.87–3.18)
function answers(g, s) {
  ground(g);
  const lt = s.lt, dv = easeInOut(seg(lt, 0.1, 1.0));
  g.line(960, 540 - 330 * dv, 960, 540 + 330 * dv, { color: C.rule, width: 3, glow: 0 });
  const aE = fade(lt, 0.0, 0.5), aN = fade(lt, 0.55, 0.5);
  g.text('EQUAL', 480, 250, { size: 130, font: 'title', weight: 700, color: C.eq, alpha: aE });
  g.text('P = NP', 480, 360, { size: 64, font: 'mono', weight: 700, color: C.fg, alpha: aE });
  g.text('NOT EQUAL', 1440, 250, { size: 130, font: 'title', weight: 700, color: C.neq, alpha: aN });
  g.text('P ≠ NP', 1440, 360, { size: 64, font: 'mono', weight: 700, color: C.fg, alpha: aN });
  // opposite kinds of work (F1.7: P = NP needs one algorithm, fast on every input; P ≠ NP a statement about every algorithm)
  const w1 = fade(lt, 3.25, 0.5), w2 = fade(lt, 3.7, 0.5);
  g.text('find one fast method', 480, 500, { size: 50, font: 'sans', weight: 700, color: C.fg, alpha: w1 });
  g.text('prove no fast method exists', 1440, 500, { size: 50, font: 'sans', weight: 700, color: C.fg, alpha: w2 });
  machine(g, 480, 680, { w: 250, h: 160, p: seg(lt, 3.9, 4.9), seed: 3 });
  wall(g, 1360, 600, 160, 160, { p: seg(lt, 4.1, 5.0), rows: 5 });
}

// a2 "Equal builds a method. | Not equal builds a wall that every method must hit." (pause 1.17–1.46; "hit" ≈ 4.0)
const WALL = { x: 1340, y: 210, w: 190, h: 500 };
function builds(g, s) {
  ground(g);
  const lt = s.lt, MX = 470, MY = 440;
  machine(g, MX, MY, { w: 440, h: 290, p: seg(lt, 0.0, 1.15), seed: 3 });
  const l1 = fade(lt, 0.6);
  g.text('a method', MX, 650, { size: 44, font: 'mono', weight: 700, color: C.eq, alpha: l1 });
  g.text('an algorithm', MX, 704, { size: 32, font: 'mono', color: C.muted, alpha: fade(lt, 0.9) });
  wall(g, WALL.x, WALL.y, WALL.w, WALL.h, { p: seg(lt, 1.45, 2.75), rows: 10 });
  const l2 = fade(lt, 2.2);
  g.text('a wall', WALL.x + WALL.w / 2, 770, { size: 44, font: 'mono', weight: 700, color: C.neq, alpha: l2 });
  g.text('a lower bound', WALL.x + WALL.w / 2, 824, { size: 32, font: 'mono', color: C.muted, alpha: fade(lt, 2.5) });
  // every method must hit it: copies of different methods run at the wall and stop against it
  const ys = [280, 400, 520, 640];
  ys.forEach((y, k) => {
    const t0 = 2.45 + k * 0.22, q = seg(lt, t0, t0 + 0.85);
    if (q <= 0) return;
    const e = q * q, cw = 170, x1 = WALL.x - cw * 0.62 - 6, x = lerp(MX + 120, x1, e);
    const since = lt - (t0 + 0.85), recoil = since > 0 ? -26 * Math.exp(-since * 7) * Math.sin(since * 18) : 0;
    machine(g, x + recoil, lerp(MY, y, easeOut(q)), { w: cw, h: 108, seed: 11 + k * 7, alpha: clamp(q * 4) * 0.95 });
    if (since > 0) g.line(WALL.x - 4, y - 50, WALL.x - 4, y + 50, { color: C.amber, width: 7, glow: 0, alpha: Math.exp(-since * 3) });
  });
}

export default {
  id: 'c0',
  shots: {
    t0: [cover(4)],
    a1: [answers],
    a2: [builds],
  },
};
