// Shared by "P vs NP: the tug of war" (v9): the tug of war page's own field (src/tugfield.js) is on screen in every shot.
// Every count on screen is worked out from the record here; nothing is typed in by hand and no place is random.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import * as F from '../../src/tugfield.js';
export { W, H, C, seg, easeOut, easeInOut, clamp, lerp, F };
export { lean } from '../../src/fieldkit.js';
export const D = F.D, DAY = await (await fetch('../data/d1229.json', { cache: 'no-store' })).json();
// The field's marks are the map's of Dec 12; 21 of them don't match their claims' own pages (RESEARCH.md F9.14). RC = the same counts with those put right (pipeline/recheck_1212.py): [as drawn, put right, ...].
export const RC = (await (await fetch('../data/recheck_1212.json', { cache: 'no-store' })).json()).sides, SETTLED = (await (await fetch('../data/counts_1212.json', { cache: 'no-store' })).json()).settled;
export const hundred = n => Math.round(n / 100) * 100;
export const fmt = n => Math.round(n).toLocaleString('en-US');
export const fade = (t, a, b = a + 0.4) => easeOut(seg(t, a, b));
export const head = (g, s, x, y, size, o = {}) => g.text(s, x, y, { size, font: 'title', weight: 700, color: C.fg, ...o });
export const say = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 32, font: 'sans', color: C.fg, ...o });
export const mono = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 28, font: 'mono', weight: 700, color: C.muted, ...o });
// a dark plate behind words that stand on the field
export const plate = (g, x, y, w, h, { a = 1, edge = null, fill = 'rgba(9,12,11,0.90)' } = {}) => { if (a > 0) g.with(c => { c.globalAlpha = a; c.fillStyle = fill; c.fillRect(x, y, w, h); if (edge) { c.fillStyle = edge; c.fillRect(x, y, 6, h); } }); };
export const BAND = 770, SUB = BAND + 76, CUT = 710;                     // the middle of the free band under the field, for one line of words; SUB = its small label, above the caption band; CUT = where a zoomed field ends
export const NOTRUTH = { truth: 0 };         // Truth supports neither side; the video leaves its block to the page
export const EQ = F.S['-1'], NE = F.S['1'], N_EQ = EQ.length, N_NE = NE.length;
// the two sides' names over their halves of the field
export function sides(g, a = 1, o = {}) {
  const { eq = 1, ne = 1, y = 150 } = o;
  head(g, 'P = NP', 480, y, 62, { color: C.eq, alpha: a * eq }); head(g, 'P ≠ NP', 1440, y, 62, { color: C.neq, alpha: a * ne });
}
export const set = (s, ks) => ks.map(k => F.S[s][k]);
export const LEAD = { u: F.S['1'][D.lead['1'].k], ...D.lead['1'] };
export const BASE = LEAD.u.fdeps.map(k => F.S['1'][k]);
