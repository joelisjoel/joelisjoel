// The cover, the two answers, and how to read the map.
import { W, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { fade } from './lib.js';
import { map, hero, legend, demo, FULL, mixCam } from './map.js';

const NONE = { dots: 0, circ: 0, proofs: 0, owf: 0, ways: [0, 0, 0] };
const a0 = (g, s) => {   // the two answers, and nothing between them
  const t = s.lt; ground(g, { grid: 0.25 });
  map(g, FULL, { ...NONE, eq: fade(t, -0.2, 0.3), ne: fade(t, -0.2, 0.3) }, s.T);
  g.text('OPEN', W / 2, 508, { size: 150, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 1.9, 2.3), spacing: 6 });
  g.text('after six chapters', W / 2, 610, { size: 36, font: 'sans', color: C.muted, alpha: fade(t, 2.1, 2.5) });
};
const a1 = (g, s) => {   // first how an arrow reads, then every arrow that reaches an answer
  const t = s.lt, out = 1 - fade(t, 3.2, 3.6), p = easeInOut(seg(t, 3.5, 5.4)); ground(g, { grid: 0.25 });
  map(g, FULL, { dots: p, fan: seg(t, 3.7, 5.6), circ: fade(t, 4.2, 4.6), proofs: fade(t, 4.4, 4.8), owf: fade(t, 4.6, 5.0), ways: [seg(t, 4.5, 5.2), seg(t, 4.7, 5.4), seg(t, 4.9, 5.6)] }, s.T);
  demo(g, t, out);
  legend(g, fade(t, 3.6, 4.1));
};
export default { id: 'c0', shots: { t0: [cover(6, hero)], a0: [a0], a1: [a1] } };
