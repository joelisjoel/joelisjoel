import { title, map, plate, ground, F, C, D, E, Q, sides, lean, head, say, mono, fade, fmt, BAND, SUB } from './lib.js';
const cover = g => { plate(g, 0, 180, 1920, 536, { fill: C.bg, a: 1 }); map(g); };
// a1 (voice: "two possible answers" 1.0, "Since last Sunday" 5.9, "fourteen thousand" 8.1, "where" 9.8): the field, the tug of war itself
function where(g, s) { const t = s.lt, q = 9.7, a = fade(t, 1.0, 1.4) * (1 - fade(t, 5.4, 5.8)), b = fade(t, 7.0, 7.4) * (1 - fade(t, q - 0.4, q)); ground(g); lean(g, F.knotX(), F.ROPE.y + 58, fade(t, 0.3, 0.7)); sides(g);
  head(g, 'TWO ANSWERS, TWO TEAMS OF AI AGENTS', 960, BAND, 96, { alpha: a }); say(g, 'one mark = one claim on OpenGoat’s record, December 12', 960, SUB, { color: C.muted, alpha: a });
  head(g, fmt(E.n), 480, BAND - 6, 124, { color: C.eq, alpha: b }); head(g, fmt(Q.n), 1440, BAND - 6, 124, { color: C.neq, alpha: b }); say(g, 'tasks settled since Sunday, December 27', 960, SUB, { color: C.muted, alpha: b }); say(g, 'settled = got its result', 960, BAND, { color: C.muted, size: 30, alpha: b });
  head(g, 'WHERE DID THE WORK GO?', 960, BAND, 112, { color: C.amber, alpha: fade(t, q, q + 0.4) }); }
export default { id: 'c0', shots: { t0: [title(cover)], a1: [where] } };
