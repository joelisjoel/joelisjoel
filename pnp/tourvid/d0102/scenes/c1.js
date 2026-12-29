import { map, ground, plate, C, E, Q, TASK, sides, head, say, fade, fmt, seg, lerp, easeInOut, BAND, SUB, box } from './lib.js';
// b1 (voice: "all of it" 0.4, "one question" 2, "bigger box" 3.2)
function all(g, s) { const t = s.lt, k = fade(t, 0, 0.7); ground(g, 1 - k); plate(g, 0, 180, 1920, 536, { fill: C.bg, a: k }); map(g, { a: k, grow: easeInOut(seg(t, 0.2, 2.4)) }); sides(g);
  head(g, 'ONE BOX = ONE QUESTION', 960, BAND, 104, { alpha: fade(t, 1.6, 2.0) }); say(g, 'bigger box, more tasks settled under it', 960, SUB, { color: C.muted, alpha: fade(t, 3.0, 3.4) }); }
// b2 (voice: "equal's side" 0.3, "half" 1.4, "five boxes" 3.0)
function five(g, s) { const t = s.lt, k = fade(t, 0.6, 1.2); map(g, { onE: E.half, onQ: 0, k, ring: fade(t, 2.4, 2.8) }); sides(g, 1, { ne: lerp(1, 0.3, k) });
  head(g, 'HALF OF IT, IN 5 BOXES', 960, BAND, 112, { color: C.eq, alpha: fade(t, 1.2, 1.6) }); say(g, `${fmt(E.half_n)} of ${fmt(E.n)} tasks`, 960, SUB, { color: C.muted, alpha: fade(t, 2.0, 2.4) }); }
// b3 (voice: "five hundred and forty-four" 1.6, "half" 4.0, "three thousand" 5.2)
function many(g, s) { const t = s.lt, k = fade(t, 0.2, 0.8), z = fade(t, 4.9, 5.4), d = 1 - fade(t, 4.7, 5.0), one = Q.groups - Q.ones; map(g, { onE: 0, onQ: t < 5.1 ? Math.round(lerp(1, Q.half, easeInOut(seg(t, 0.6, 3.0)))) : [Math.round(lerp(Q.groups, one, easeInOut(seg(t, 5.1, 6.6)))), Q.groups], k }); sides(g, 1, { eq: 0.3 });
  head(g, `HALF OF IT, IN ${Q.half} BOXES`, 960, BAND, 112, { color: C.neq, alpha: fade(t, 1.2, 1.6) * d }); say(g, `${fmt(Q.half_n)} of ${fmt(Q.n)} tasks`, 960, SUB, { color: C.muted, alpha: fade(t, 2.0, 2.4) * d });
  head(g, `${fmt(Q.ones)} BOXES HOLD ONE TASK EACH`, 960, BAND, 100, { color: C.neq, alpha: z }); say(g, `out of ${fmt(Q.groups)} boxes on this side`, 960, SUB, { color: C.muted, alpha: z }); }
export default { id: 'c1', shots: { b1: [all], b2: [five], b3: [many] } };
