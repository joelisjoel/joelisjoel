// One line of attack: its claims light up on its side of the field; what it is, and who backs it, on the other side.
import { glow, F, C, W, H, lerp, fade, fmt, fit, head, say, mono, plate, floor, NOTRUTH, BAND, SUB, RED, BLUE } from './lib.js';
const PX = { '1': 96, '-1': 1064 }, PW = 760;
// The field with one line lit. n: how much of it, 0..1, in the record's order. from: the line shown just before, fading out.
export function field(g, l, n = 1, { from = null, mix = 1, home = 0, dim = 0.09, spot = null } = {}) {
  const cam = home ? F.camMix(l.s === '1' ? RED : BLUE, F.HOME, home) : l.s === '1' ? RED : BLUE, on = n >= 1 ? l.set : new Set(l.u.slice(0, Math.ceil(l.n * n)));
  F.draw(g, { cam, lit: spot ?? on, dim: from ? lerp(0.3, dim, mix) : dim, a: { ...NOTRUTH, links: 2.2 }, side: { [l.s === '1' ? '-1' : '1']: 0.45 }, boost: 1.4 }); glow(g, spot ?? on, cam); floor(g, 1 - home);
  return cam;
}
export function panel(g, l, num, title, rows, who, t, at) {   // rows: [text, when]; who: [quote, name and year, when, second row]
  const x = PX[l.s], a = fade(t, at[0]), X0 = x + 48, w = PW - 96; plate(g, x, 150, PW, 520, { a: 0.97 * a, edge: l.col });
  mono(g, num, X0, 200, { align: 'left', size: 32, color: l.col, alpha: a }); head(g, title, X0, 280, fit(g, title, 104, w), { align: 'left', alpha: a });
  rows.forEach(([r, wh], i) => say(g, r, X0, 376 + i * 54, { align: 'left', size: fitSans(g, r, 40, w), alpha: fade(t, wh) }));
  if (who) { const b = fade(t, who[2]); const q = who[0].split('|'), dy = (q.length - 1) * 54; q.forEach((r, i) => say(g, r, X0, 526 + i * 54 - dy / 3, { align: 'left', size: fitSans(g, r, 46, w), weight: 700, color: C.amber, alpha: b })); [who[1], who[3]].forEach((r, i) => r && say(g, r, X0, 582 + dy * 2 / 3 + i * 42, { align: 'left', size: fitSans(g, r, 32, w), color: C.muted, alpha: b })); }
}
const fitSans = (g, s, size, w) => Math.min(size, size * w / g.measure(s, { size, font: 'sans', weight: 700 }));
// where a claim stands: names of the zones over the field, as the camera sees them
export function zones(g, l, a = 1) { const cam = l.s === '1' ? RED : BLUE, d = l.s === '1' ? 1 : -1, x = v => (F.X(d, v) - cam.x) * cam.z + W / 2; mono(g, 'FIELD AND END ZONE', x(0.42), 78, { color: C.fg, size: 30, alpha: a }); mono(g, 'STANDS', x(0.9), d > 0 ? 78 : 738, { color: C.fg, size: 30, alpha: a }); }
export function box(g, l, d0, d1, a) { if (a <= 0) return; const cam = l.s === '1' ? RED : BLUE, d = l.s === '1' ? 1 : -1, x = v => (F.X(d, v) - cam.x) * cam.z + W / 2, y = v => (v - cam.y) * cam.z + H / 2, xs = [x(d0), x(d1)].sort((p, q) => p - q); g.with(c => { c.globalAlpha = a; c.strokeStyle = C.amber; c.lineWidth = 5; c.strokeRect(xs[0], y(F.L.y0) - 6, xs[1] - xs[0], Math.min(704, y(F.L.y1) + 6) - y(F.L.y0) + 6); }); }
export const total = (g, l, k, a = 1) => { head(g, fmt(l.n * k), 960, BAND - 6, 118, { color: l.col, alpha: a }); say(g, 'claims follow this line', 960, SUB + 4, { color: C.muted, alpha: a }); };
const pc = (g, l) => Math.round(100 * l.play.length / l.n);
export const split = (g, l, a) => { head(g, fmt(l.play.length), 600, BAND - 6, 118, { color: l.col, alpha: a }); say(g, `still in play, at least ${pc(g, l)}%`, 600, SUB + 4, { color: C.muted, alpha: a }); head(g, fmt(l.out.length), 1320, BAND - 6, 118, { alpha: a }); say(g, 'out of play', 1320, SUB + 4, { color: C.muted, alpha: a }); };
// a line in three parts: up front, further back but still in play, and out of play
export const three = (g, l, a, b) => [[l.front.length, 'on the field or in the end zone', 380, a, l.col], [l.back.length, 'in the stands, holding up weaker claims', 960, b, C.amber], [l.out.length, 'out of play', 1540, b, C.fg]].forEach(([n, w, x, q, col]) => { head(g, fmt(n), x, BAND - 6, 118, { color: col, alpha: q }); say(g, w, x, SUB + 4, { size: 29, color: C.muted, alpha: q }); });
