// The whole map at last: the arrows are proved, the boxes they start from are not.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeInOut } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade } from './lib.js';
import { map, legend, FULL } from './map.js';
import tug from '../../v9/scenes/c3.js';   // the tug of war field, and where to find it: the two-minute video's own closing shot
const all = { nexp: 1, true: 1, vp: 1, mcsp: 1, extra: 1 };
const f0 = (g, s) => { const t = s.lt, k = fade(t, 1.4, 1.8) - fade(t, 2.6, 3.0), b = fade(t, 2.8, 3.2); ground(g, { grid: 0.25 });
  map(g, FULL, { ...all, heavy: 1 + 0.9 * k, hot: { circ: b, proofs: b, owf: b } }, s.T); legend(g, fade(t, 0.2, 0.6), { more: 1 }); };
const f1 = (g, s) => { const t = s.lt; ground(g, { grid: 0.25 });
  const k = 1 - fade(t, 2.6, 3.1);   // the map clears, and the two answers are left as the chapter began
  g.with(c => { c.globalAlpha = k; map(g, FULL, all, s.T); }); if (k < 1) map(g, FULL, { dots: 0, circ: 0, proofs: 0, owf: 0, ways: [0, 0, 0] }, s.T); legend(g, k, { more: 1 });
  g.text('STILL OPEN', W / 2, 508, { size: 190, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 3.1, 3.6), spacing: 6 }); };
export default { id: 'c5', shots: { f0: [f0], f1: [f1], f2: tug.shots.e1 } };
