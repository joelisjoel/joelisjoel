import { map, C, E, Q, sides, head, say, plate, fade, go, lerp, fmt, BAND, SUB } from './lib.js';
const pct = o => `${Math.round(100 * o.direct / o.n)}%`;
// d1 (voice: "two jobs" 0.7, "One fast method" 1.6, "rule out every method" 5.7, "many small limits" 8.3)
function jobs(g, s) { const t = s.lt, a = fade(t, 1.4, 1.8), b = fade(t, 5.4, 5.8); map(g, { onE: 0, onQ: 0, k: lerp(0.4, 1, fade(t, 0, 0.6)) }); sides(g);
  head(g, 'FIND ONE FAST METHOD', 480, 400, 84, { alpha: a }); say(g, 'one hard puzzle solved fast is enough', 480, 474, { size: 34, alpha: a }); head(g, 'RULE OUT EVERY METHOD', 1440, 400, 84, { alpha: b }); say(g, 'so far, it has many small limits', 1440, 474, { size: 34, alpha: fade(t, 7.9, 8.3) });
  head(g, 'TWO DIFFERENT JOBS', 960, BAND, 112, { color: C.amber, alpha: fade(t, 0.5, 0.9) }); say(g, 'our reading of the boxes', 960, SUB, { color: C.muted, alpha: fade(t, 1.4, 1.8) }); }
// d2 (voice: "filing" 1.0, "straight from the main question" 4.1, "big box" 6.4, "a better idea" 8.6)
function filing(g, s) { const t = s.lt, q = 6.2, a = fade(t, 0.8, 1.2) * (1 - fade(t, q - 0.4, q)), z = fade(t, q, q + 0.4); map(g, { onE: 0, onQ: 0, k: lerp(1, 0, z) }); sides(g);
  head(g, pct(E), 480, 420, 190, { color: C.eq, alpha: a }); head(g, pct(Q), 1440, 420, 190, { color: C.neq, alpha: a }); head(g, 'SOME OF IT IS FILING', 960, BAND, 112, { color: C.amber, alpha: a }); say(g, 'share of tasks that hang straight from the main question', 960, SUB, { color: C.muted, alpha: a });
  head(g, 'BIG BOX = MORE WORK, NOT A BETTER IDEA', 960, BAND, 96, { alpha: z }); say(g, 'no count of tasks answers P vs NP', 960, SUB, { color: C.muted, alpha: z }); }
export default { id: 'c3', shots: { d1: [jobs], d2: [filing], e1: [go('how does one lemma get proved?', 4.4)] } };
