// Drawing helpers for videos staged on the tug of war field (src/tugfield.js): the dailies (fielddaily.js) and the tour chapters.
import { W, H, C, LOOK } from './tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from './ease.js';
import * as F from './tugfield.js';
export { W, H, C, LOOK, F, seg, easeOut, easeInOut, clamp, lerp };
export const fmt = n => Math.round(n).toLocaleString('en-US');
export const fade = (t, a, b = a + 0.4) => easeOut(seg(t, a, b));
export const BAND = 770, SUB = 846, CUT = 710, NOTRUTH = { truth: 0 };   // as in v9/scenes/lib.js: one line of words under the field, its small label, and where a zoomed field ends
export const head = (g, s, x, y, size, o = {}) => g.text(s, x, y, { size, font: 'title', weight: 700, color: C.fg, ...o });
export const say = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 32, font: 'sans', color: C.fg, ...o });
export const mono = (g, s, x, y, o = {}) => g.text(s, x, y, { size: 28, font: 'mono', weight: 700, color: C.muted, ...o });
export const fit = (g, s, size, w) => Math.min(size, size * w / g.measure(s, { size, font: 'title', weight: 700 }));   // the largest size up to `size` that keeps s within w
// A title on one line or two balanced ones, at the largest size from `max` down that fits w (the look of Jan 1, 2027).
export function balance(g, s, max, w) { const wd = (t, z) => g.measure(t, { size: z, font: 'title', weight: 700 }), W1 = s.split(' '); if (wd(s, max) <= w) return { size: max, rows: [s] };
  let best = [s], m = Infinity; for (let i = 1; i < W1.length; i++) { const r = [W1.slice(0, i).join(' '), W1.slice(i).join(' ')], q = Math.max(...r.map(t => wd(t, max))); if (q < m) { m = q; best = r; } } return { size: Math.min(max, max * w / m), rows: best }; }
export const plate = (g, x, y, w, h, { a = 1, edge = null, fill = 'rgba(9,12,11,0.92)' } = {}) => { if (a > 0) g.with(c => { c.globalAlpha = a; c.fillStyle = fill; c.fillRect(x, y, w, h); if (edge) { c.fillStyle = edge; c.fillRect(x, y, 6, h); } }); };
export const floor = (g, a = 1) => plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a });   // under a zoomed field
export const top = (g, a = 1) => plate(g, 0, 0, W, 100, { fill: C.bg, a });   // over a zoomed field, so its marks don't run behind the corner stamp
export function sides(g, a = 1, { y = 150, eq = 1, ne = 1 } = {}) { head(g, 'P = NP', 480, y, 62, { color: C.eq, alpha: a * eq }); head(g, 'P ≠ NP', 1440, y, 62, { color: C.neq, alpha: a * ne }); }
export function ring(g, u, cam, { r = 26, a = 1, width = 5, color = C.amber } = {}) { const [x, y] = F.at(u, cam); if (a > 0) g.with(c => { c.globalAlpha = a; c.strokeStyle = color; c.lineWidth = width; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }); return [x, y]; }
// Claims picked out in full light, each the same size; where they crowd, the light adds up. Dots on the field, squares in the stands, as on the page.
export function glow(g, list, cam = F.HOME, { a = 1, r = 3.1 } = {}) { if (a <= 0) return; const z = Math.pow(cam.z, 0.8);
  g.with(c => { c.globalCompositeOperation = 'lighter'; for (const s of [-1, 1]) for (const [test, al, sq] of [[u => u.fcat === 'field' || u.fcat === 'endzone' || u.fcat === 'parked', 0.62, 0], [u => u.fcat !== 'field' && u.fcat !== 'endzone' && u.fcat !== 'parked', 0.95, 4.2]]) { c.fillStyle = F.COL[s]; c.globalAlpha = al * a; c.beginPath();
    for (const u of list) { if (u.s !== s || !test(u)) continue; const [x, y] = F.at(u, cam); if (sq) c.rect(x - sq * cam.z / 2, y - sq * cam.z / 2, sq * cam.z, sq * cam.z); else { c.moveTo(x + r * z, y); c.arc(x, y, r * z, 0, 7); } } c.fill(); } }); }
// What the knot's place means, said where the knot is big: the page's own words (Dec 29).
export const lean = (g, x, y, a = 1) => { plate(g, x - 236, y - 22, 472, 44, { fill: 'rgba(9,12,11,0.9)', a }); mono(g, 'leans by pull, not proof', x, y, { size: 28, color: C.fg, alpha: 0.9 * a }); };
// A callout: a line from a mark on the field to the words that name it. The line stops at the ring's edge (r) and at the words' edge.
export function leader(g, [x0, y0], [x1, y1], { r = 0, a = 1, color = C.amber } = {}) { if (a <= 0) return; const d = Math.hypot(x1 - x0, y1 - y0); g.line(x0 + (x1 - x0) * r / d, y0 + (y1 - y0) * r / d, x1, y1, { color, width: 4, glow: 0, alpha: a }); }
export function callout(g, from, x, y, big, small, { r = 0, a = 1, to = [x, y], size = 58, w = 0 } = {}) { if (a <= 0) return; leader(g, from, to, { r, a }); const W2 = (w || Math.max(g.measure(big, { size, font: 'title', weight: 700 }), g.measure(small, { size: 28, font: 'mono', weight: 700 })) + 44) / 2;
  plate(g, x - W2, y - 56, W2 * 2, 112, { a, fill: 'rgba(9,12,11,0.9)' }); head(g, big, x, y - 18, size, { alpha: a }); mono(g, small, x, y + 32, { size: 28, color: C.amber, alpha: a }); }
// The title card of a tour chapter, finished on frame one: the field with this chapter's claims lit, P vs NP on the rope at its real place,
// and the chapter's own title. `extra` draws the callouts: the places on the field this chapter zooms into.
export const chapterTitle = ({ n, title, lit = null, dim = 0.3, links = 1.8, extra = () => {} }) => ({ draw(g, s) {
  const x = F.knotX(), y = F.ROPE.y, hw = 236, hh = 74, T = title.toUpperCase();
  F.draw(g, { lit, dim, a: { ...NOTRUTH, links }, boost: 1.45 }); if (lit) glow(g, lit, F.HOME, { r: 2.4 }); sides(g);
  g.line(F.ROPE.x0, y, F.ROPE.x1, y, { color: C.amber, width: 6, glow: 0 });
  g.with(c => { c.fillStyle = 'rgba(9,12,11,0.97)'; c.strokeStyle = C.amber; c.lineWidth = 6; c.beginPath(); c.roundRect(x - hw, y - hh, hw * 2, hh * 2, hh); c.fill(); c.stroke(); });
  head(g, 'P VS NP', x, y + 8, 132, { spacing: 3 }); lean(g, x, y + hh + 34); extra(g, s);
  head(g, T, 960, 812, fit(g, T, 150, 1700)); mono(g, `A GUIDED TOUR  ·  CHAPTER ${n} OF 6`, 960, 914, { size: 36, color: C.amber, spacing: 3 });
} });
// A chapter's closing shot: the whole field, where to find it, and the next chapter.
export const closing = (next, when, big = 'EXPLORE EVERY LINE') => (g, s) => { const t = s.lt, q = fade(t, when), a = fade(t, 0.2, 0.6) * (1 - fade(t, when - 0.4, when)), T = `NEXT: ${next.toUpperCase()}`;
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, big, 960, BAND - 4, 104, { alpha: a }); if (q > 0) head(g, T, 960, BAND - 4, fit(g, T, 100, 1640), { alpha: q });
  mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 46, color: C.amber, alpha: fade(t, 1.4, 1.8) }); };
// A camera on its way from one view to another that keeps a point [x, y] of the field in sight: the point crosses the screen in a straight line
export const zoomTo = (from, to, k, [x, y]) => { const z = Math.exp(lerp(Math.log(from.z), Math.log(to.z), k)), on = c => [(x - c.x) * c.z, (y - c.y) * c.z], a = on(from), b = on(to); return { x: x - lerp(a[0], b[0], k) / z, y: y - lerp(a[1], b[1], k) / z, z }; };
