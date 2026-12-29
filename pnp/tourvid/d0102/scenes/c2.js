import { map, C, E, Q, sides, head, say, mono, plate, fade, fmt, BAND, SUB } from './lib.js';
const card = (g, side, x, w, rows, at, t, k) => { const o = side === 'eq' ? E : Q, col = side === 'eq' ? C.eq : C.neq, y = 250, dy = 62; plate(g, x, y, w, 72 + rows.length * dy + 24, { edge: col, a: 0.95 * k }); mono(g, side === 'eq' ? 'EQUAL’S FIVE BIGGEST BOXES' : 'NOT EQUAL’S FOUR BIGGEST BOXES', x + 40, y + 42, { align: 'left', color: col, alpha: k });
  rows.forEach((r, i) => { const a = fade(t, at[i], at[i] + 0.4), yy = y + 108 + i * dy; head(g, fmt(o.top[i][1]), x + 166, yy, 56, { align: 'right', color: col, alpha: a }); say(g, r, x + 192, yy, { align: 'left', size: 31, alpha: a }); }); };
// c1 (voice: "one puzzle" 2.1, "three-coloring" 3.0, "algebra" 4.9, "squeeze" 6.1, "prove quickly" 8.6)
const OWN = ['turn coloring into algebra', 'squeeze the search into a summary', 'mix algebra with local checks', 'prove quickly that it can’t be colored', 'write coloring as one determinant'];
function blue(g, s) { const t = s.lt, k = fade(t, 0, 0.5); map(g, { onE: E.half, onQ: 0, k: 1, ring: 1 }); sides(g, 1, { ne: 0.3 }); card(g, 'eq', 1010, 830, OWN, [4.3, 6.0, 7.4, 8.6, 9.6], t, k);
  head(g, 'ALL FIVE: ONE PUZZLE', 960, BAND, 112, { color: C.amber, alpha: fade(t, 1.9, 2.3) }); say(g, 'can you color a map with three colors, so neighbors never match?', 960, SUB, { color: C.muted, alpha: fade(t, 2.8, 3.2) }); }
// c2 (voice: "biggest box" 0.7, "rectangles" 2.1, "164" 6.2, "more tables" 8.7, "tiny circuits" 9.7, "hundreds" 11.0): the four busiest named, on a card
const WHAT = ['split a table of 0s and 1s into rectangles', 'cover a table with 14 rectangles', 'tiny circuits, up to 64 inputs', 'two ways to measure a cube of numbers'], AT = [1.6, 8.6, 9.7, 10.4];
function red(g, s) { const t = s.lt, k = fade(t, 0, 0.5); map(g, { onE: 0, onQ: 4, k: 1, ring: fade(t, 0.4, 0.8) }); sides(g, 1, { eq: 0.3 });
  card(g, 'ne', 96, 850, WHAT, AT, t, k);
  head(g, 'BIGGEST BOX: 164 TASKS', 960, BAND, 112, { color: C.amber, alpha: fade(t, 5.8, 6.2) }); say(g, 'then many small limits, one after another', 960, SUB, { color: C.muted, alpha: fade(t, 10.9, 11.3) }); }
if (Q.top[0][1] !== 164) throw new Error('c2: the biggest box has changed');
export default { id: 'c2', shots: { c1: [blue], c2: [red] } };
