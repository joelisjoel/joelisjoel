// PROVED, RETIRED, REFUTED, in motion (Dec 9 to Dec 11): we follow single lemmas as they move: proved into the end zone,
// retired to the stands when nothing open rests on them, refuted into the stands with an x. Then Truth, below.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, lerp } from '../src/ease.js';
import * as F from '../src/field.js';
import { clock } from './ch0.js';
import { banner, path } from './ch2.js';

const moveOf = (u, to) => F.moves(u).find((e) => e.cat === to).m;
const hhmm = (m) => F.clockText(m, 'exact').replace(/ UTC$/, '').replace(/^(\w+) (\d+) · /, (_, a, b) => `${a[0]}${a.slice(1).toLowerCase()} ${b}, `);

// follow one unit through one move: the camera frames where it starts and where it lands, the replay runs through it
export function follow({ id, to, z = 2.2, before = 150, after = 110, title, sub, card = true, foot = '', cardX = null }) {
  const u = F.unit(id), mv = moveOf(u, to), [a, b] = path(u, mv - before, mv + after);
  const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
  return (g, s) => {
    const m = lerp(mv - before, mv + after, s.p), zc = F.camAt(cx, cy, z), cam = F.camMix(F.HOME, zc, easeInOut(seg(s.t, 0, 1.3)));
    F.draw(g, { cam, tau: m, tr: 45, a: { labels: 1 - seg(s.t, 0, 0.5), links: 1.3 }, hi: [{ id, alpha: easeOut(seg(s.t, 0.9, 1.4)), r: 15 }] });
    clock(g, m);
    if (card) {
      const [ux] = F.toScreen(zc, cx, cy), x = cardX ?? (ux < W / 2 ? 1060 : 100);
      F.card(g, x, 200, 760, id, { alpha: easeOut(seg(s.t, 1.2, 1.7)), rows: 3, size: 28, foot: [foot || `${to === 'endzone' ? 'proved' : to === 'stands' ? 'retired' : to} ${hhmm(mv)} UTC`] });
    }
    banner(g, title, easeOut(seg(m, mv - 5, mv + 25)), 800, 1100, sub);
  };
}

// e1: a lemma is proved and moves back into Not equal's end zone; open work still rests on it
const proved = follow({ id: 'og-be90c2b6a6d3', to: 'endzone', title: 'PROVED BY LEAN → THE END ZONE', sub: 'open work still rests on it' });
// e2: a proved lemma loses the last open work resting on it and retires to the stands
const retired = follow({ id: 'og-6256506480e9', to: 'stands', title: 'NOTHING RESTS ON IT NOW → THE STANDS', sub: 'still true, still counted, not pulling' });
// e3: a refuted attempt drops into the stands with an x
const REF = F.movers('1', ['field', 'parked'], 'refuted', F.minOf('2026-12-10T18:00:00Z'), F.minOf('2026-12-11T10:00:00Z'))[0].u;
const refuted = follow({ id: REF.id, to: 'refuted', card: false, title: 'REFUTED × → THE STANDS', sub: 'shown false, and kept on the record' });

// u1: Truth, below both fields, re-checking what the record rests on
const Ua = F.minOf('2026-12-11T00:00:00Z'), Ub = F.minOf('2026-12-11T12:00:00Z');
function truth(g, s) {
  const m = lerp(Ua, Ub, s.p), cam = F.camMix(F.HOME, F.truthCam(1.25), easeInOut(seg(s.t, 0, 1.4)));
  F.draw(g, { cam, tau: m, tr: 60, a: { truth: 1.6 } });
  clock(g, m);
}

export default {
  id: 'ch3',
  shots: {
    e1: [proved],
    e2: [retired],
    e3: [refuted],
    u1: [truth],
  },
};
