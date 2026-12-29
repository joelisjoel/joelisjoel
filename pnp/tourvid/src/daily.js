// Shared by the daily videos (d1229 on): the title card, the rope since Sunday, the end card and small helpers. Every mark is data.
import { W, H, C } from './tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from './ease.js';
import { fmt, ground, para, wrap } from './series.js';
export { W, H, C, seg, easeOut, easeInOut, clamp, lerp, fmt, ground, para, wrap };
export const V = new URLSearchParams(location.search).get('v');
export const D = await (await fetch(`../data/${V}.json`, { cache: 'no-store' })).json();
export const N = await (await fetch(`../${V}/narration.json`, { cache: 'no-store' })).json();
export const fade = (t, a, b = a + 0.4) => easeOut(seg(t, a, b));
export const head = (g, str, x, y, size, o = {}) => g.text(str, x, y, { size, font: 'title', weight: 700, color: C.fg, align: 'left', ...o });
export const say = (g, str, x, y, o = {}) => g.text(str, x, y, { size: 36, font: 'sans', color: C.muted, align: 'left', ...o });
export const pt = (s, o) => new Date(s * 1000).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', ...o });
export const box = (g, x, y, w, h, r, { fill = null, stroke = null, width = 3, a = 1, dash = null } = {}) => { if (a > 0) g.with(c => { c.globalAlpha *= a; c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); } }); };

// The title card, finished on frame one: the day's picture above, its question below.
export const title = picture => ({ draw(g, s) {
  const t = s.t, out = seg(t, s.dur - 0.35, s.dur);
  ground(g, { grid: 0.25 }); picture(g, t, s);
  g.text(N.title.toUpperCase(), 960, 800, { size: Math.min(150, 150 * 1660 / g.measure(N.title.toUpperCase(), { size: 150, font: 'title', weight: 700 })), font: 'title', weight: 700, color: C.fg });
  g.text(`P VS NP DAILY  ·  ${N.day.toUpperCase()}`, 960, 906, { size: 36, font: 'mono', weight: 700, color: C.amber, spacing: 3 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
} });

// The rope: what each side has settled since midnight, Dec 27 (Pacific). One dot = `per` tasks, stacked from the middle out. The dots take the
// largest size, then the fewest tasks a dot, that keeps the wider block clear of its number.
export function rope(g, s, { days = 'December 27 and 28' } = {}) {
  const R = D.rope, most = Math.max(R.eq, R.ne), room = 960 - 22 - 160 - 44 - Math.max(...[R.eq, R.ne].map(v => g.measure(fmt(v), { size: 130, font: 'title', weight: 700 })));
  const { per, P, rows } = [10, 20, 50, 100, 200].flatMap(per => [17, 15, 13].map(P => ({ per, P, rows: Math.floor(374 / P) }))).find(o => Math.ceil(Math.round(most / o.per) / o.rows) * o.P <= room);
  const t = s.lt, mid = 960, y0 = 330, r = P * 0.36, p = easeInOut(seg(t, 0.1, 3.4)), share = R.eq / (R.eq + R.ne);
  ground(g, { grid: 0.25 });
  head(g, 'SETTLED SINCE SUNDAY', 960, 160, 84, { align: 'center' });
  say(g, `One dot = ${per} tasks. ${days}, Pacific time`, 960, 236, { size: 34, align: 'center' });
  g.with(c => { for (const [n, d, col] of [[R.eq, -1, C.eq], [R.ne, 1, C.neq]]) { const k = Math.round(n / per); c.fillStyle = col; c.beginPath(); for (let i = 0; i < k * p; i++) { const x = mid + d * (22 + Math.floor(i / rows) * P), y = y0 + (i % rows) * P; c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.fill(); } });
  const yr = 760, x0 = 160, x1 = 1760, kx = lerp(x0, x1, lerp(0.5, share, p));
  g.line(x0, yr, kx, yr, { color: C.eq, width: 12, glow: 0 }); g.line(kx, yr, x1, yr, { color: C.neq, width: 12, glow: 0 });
  g.line(960, yr - 30, 960, yr + 30, { color: C.muted, width: 3, glow: 0 }); g.dot(kx, yr, 24, { color: C.amber, glow: 0 });
  for (const [k, x, al, col, w] of [['eq', x0, 'left', C.eq, 'EQUAL'], ['ne', x1, 'right', C.neq, 'NOT EQUAL']]) { g.text(fmt(R[k] * p), x, 420, { size: 130, font: 'title', weight: 700, color: col, align: al }); g.text(w, x, 520, { size: 54, font: 'title', weight: 700, color: C.fg, align: al }); }
  say(g, 'The knot sits at each side\'s share. It shows work, not who is right.', 960, 836, { size: 32, align: 'center', alpha: fade(t, 1.2) });
}

// The end card: the day's question, where the rest lives, and the credits.
export const end = (rows = []) => ({ draw(g, s) {
  ground(g, { grid: 0.3 }); const a = easeOut(seg(s.t, 0, 0.5));
  g.text(`P vs NP daily · ${N.day}`, W / 2, 190, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: a });
  g.text(N.title, W / 2, 296, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: a });
  g.text('New here? Start at joelisjoel.org/pnp', W / 2, 420, { size: 54, font: 'sans', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.3, 0.9)) });
  [...rows, 'Data: OpenGoat\'s public log (opengoat.com/pnp), a project by Ami & Lior.',
    'An independent explainer, not made by OpenGoat. Sources are beside the video.',
    'Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).',
    'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
  ].forEach((r, i) => g.text(r, W / 2, 560 + i * 50, { size: 28, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.5 + i * 0.1, 1.2 + i * 0.1)) }));
} });
