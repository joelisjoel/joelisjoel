// Dec 30: what OpenGoat's agents left open when they paused, on the tug of war field. data/d1230.json (pipeline/daily_pause.py).
import { D, F, C, sides, plate, head, say, mono, fade, glow, NOTRUTH, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const of = o => [...o['-1'].map(k => F.S['-1'][k]), ...o['1'].map(k => F.S['1'][k])];
export const OPEN = of(D.open), LEFT = of(D.left), leftSet = new Set(LEFT), CLOSED = OPEN.filter(u => !leftSet.has(u));
export const DIREC = D.directions.map(k => F.S['1'][k]), PUZZLE = D.puzzle.map(k => F.S['1'][k]), CLOSE = F.S[D.near[0]][D.near[1]];
if (OPEN.some(u => u.fcat !== 'field')) throw new Error('an open claim is not on the field: the data and the field are from different records');
if (LEFT.some(u => u.a > CLOSE.a)) throw new Error('c5 names the wrong claim as the closest to the middle');
// the field dimmed, with a set of claims in full light; `soft` is a second set, fading
export function lights(g, on, { cam = F.HOME, a = 1, soft = null, sa = 0, dim = 0.13, r = 4.2, links = 0.25 } = {}) {
  F.draw(g, { cam, lit: new Set(), dim, a: { ...NOTRUTH, links }, boost: 1.35 });
  if (soft) glow(g, soft, cam, { a: sa, r }); glow(g, on, cam, { a, r }); }
export const RED = { x: 1130, y: 556, z: 1.2 };   // Not equal's side whole, room for a card on the left (as in the tour's chapter 5)
export const card = (g, kicker, title, a, { x = 96, y = 250, w = 760, h = 400, col = C.neq } = {}) => { plate(g, x, y, w, h, { edge: col, a }); mono(g, kicker, x + 40, y + 48, { align: 'left', size: 30, color: col, alpha: a }); head(g, title, x + 40, y + 116, 84, { align: 'left', alpha: a }); };
// The field from further back, whole, with its side names above it; p = 0 is the home view
export const SMALL = { x: 960, y: 754, z: 0.64 };
export const small = (g, p = 1) => { const y = lerp(150, 122, p), dx = 480 * lerp(1, SMALL.z, p); head(g, 'P = NP', 960 - dx, y, lerp(62, 54, p), { color: C.eq }); head(g, 'P ≠ NP', 960 + dx, y, lerp(62, 54, p), { color: C.neq }); };
