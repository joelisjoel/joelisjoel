// Shared look for the seven tour videos (pnp/tourvid/v0..v6): the title card, the end card, the tour's data and a few
// drawing helpers. Scenes import from here so every video reads as one series. Palette and fonts: tokens.js.
import { W, H, C } from './tokens.js';
import { clamp, seg, easeOut, easeInOut } from './ease.js';

export const TITLES = ['Where it stands', 'Two kinds of proof', 'The case for not equal', 'The case for equal',
  'How the styles differ', 'The champion lines', 'What to watch'];

// The tour's data (pnp/tour/data/tour.json, built by pnp/pipeline/build_tour_data.py from OpenGoat's record):
// every number on screen comes from here, or from tug_v2.json through field.js, never typed into a scene.
export const TD = await (await fetch('../data/tour.json', { cache: 'no-store' })).json();
export const fmt = n => Math.round(n).toLocaleString('en-US');
export const SIDE = { eq: { name: 'Equal', sym: 'P = NP', color: C.eq }, ne: { name: 'Not equal', sym: 'P ≠ NP', color: C.neq } };
const day = iso => new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', year: 'numeric' });
export const RECORD_DAY = day(TD.generated_at);
// Everything counted per side, per line or for Truth comes from OpenGoat's map file, which stopped before the record did:
// date it with MAP_DAY ("Dec 13"), never with RECORD_DAY.
export const MAP_DAY = new Date(TD.map.changed_at).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });

// The ground every scene starts from: the tug of war's night pitch with a faint grid.
export function ground(g, { grid = 0.5 } = {}) {
  g.clear(C.bg);
  if (grid) g.grid({ step: 60, alpha: grid });
}

// Word wrap for canvas text. Returns rows.
export function wrap(g, text, maxW, size, font = 'sans', weight = 400) {
  const words = String(text).split(' '), rows = []; let row = '';
  for (const w of words) {
    const t = row ? row + ' ' + w : w;
    if (row && g.measure(t, { size, font, weight }) > maxW) { rows.push(row); row = w; } else row = t;
  }
  if (row) rows.push(row);
  return rows;
}
// Wrapped paragraph, left-aligned at x, top at y; reveal 0..1 fades rows in one by one. Returns the bottom y.
export function para(g, text, x, y, maxW, { size = 40, font = 'sans', weight = 400, color = C.fg, lh = 1.3, reveal = 1, alpha = 1, align = 'left' } = {}) {
  const rows = wrap(g, text, maxW, size, font, weight);
  rows.forEach((r, i) => {
    const a = clamp(reveal * rows.length - i) * alpha;
    if (a > 0) g.text(r, align === 'center' ? x + maxW / 2 : x, y + i * size * lh + size / 2, { size, font, weight, color, align, alpha: a });
  });
  return y + rows.length * size * lh;
}

// A quotation card: the words large, the speaker and date below, an amber rule at the left. p 0..1 reveals it.
export function quote(g, text, who, { x = 260, y = 300, w = 1400, size = 52, p = 1, color = C.fg } = {}) {
  const a = easeOut(seg(p, 0, 0.25));
  const bottom = para(g, `“${text}”`, x, y, w, { size, font: 'sans', weight: 700, color, reveal: easeOut(seg(p, 0, 0.6)), lh: 1.25 });
  g.with(c => { c.globalAlpha = a; c.fillStyle = C.amber; c.fillRect(x - 34, y - 6, 6, bottom - y + 12); });
  g.text(who, x, bottom + 46, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: easeOut(seg(p, 0.35, 0.7)) });
  return bottom + 70;
}

// A big figure with a label under it.
export function figure(g, value, label, x, y, { color = C.fg, size = 150, p = 1, align = 'center' } = {}) {
  const a = easeOut(seg(p, 0, 0.4));
  g.text(value, x, y, { size, font: 'title', weight: 700, color, align, alpha: a });
  if (label) g.text(label, x, y + size * 0.62, { size: 32, font: 'sans', color: C.muted, align, alpha: a });
}

// The tug-of-war rope as a series motif: blue left (Equal), red right (Not equal), the amber knot at lean (-1..1).
export function rope(g, { y = 540, x0 = 160, x1 = 1760, lean = 0, p = 1, width = 6, alpha = 1 } = {}) {
  const mid = (x0 + x1) / 2, kx = mid + lean * (x1 - x0) * 0.12, e = easeInOut(p);
  g.line(mid - (mid - x0) * e, y, kx, y, { color: C.eq, width, glow: 0, alpha });
  g.line(kx, y, mid + (x1 - mid) * e, y, { color: C.neq, width, glow: 0, alpha });
  g.dot(kx, y, 14 * e, { color: C.amber, alpha });
}

// Title card for the silent first slot: series name, chapter number, title, and the rope drawing itself.
export function titleCard(n) {
  return { draw(g, s) {
    ground(g, { grid: 0.35 });
    const a = easeOut(seg(s.t, 0, 0.6)), out = 1 - seg(s.t, s.dur - 0.35, s.dur);
    g.text('P VS NP  ·  A GUIDED TOUR', W / 2, 330, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: a * out, spacing: 6 });
    g.text(`Chapter ${n} of 6`, W / 2, 420, { size: 54, font: 'sans', weight: 700, color: C.muted, alpha: a * out });
    g.text(TITLES[n], W / 2, 540, { size: 150, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.2, 0.9)) * out });
    rope(g, { y: 680, x0: 560, x1: 1360, p: seg(s.t, 0.3, 1.6), lean: 0.4 * easeInOut(seg(s.t, 1.4, 4.4)), alpha: out });
  } };
}

// End card, held after the last line: what this was, what's next, and the credits.
export function endCard(n) {
  return { draw(g, s) {
    ground(g, { grid: 0.3 });
    const a = easeOut(seg(s.t, 0, 0.5));
    g.text(`P vs NP: a guided tour · Chapter ${n} of 6`, W / 2, 250, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: a });
    g.text(TITLES[n], W / 2, 350, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: a });
    if (n < 6) g.text(`Next: ${TITLES[n + 1]}`, W / 2, 470, { size: 52, font: 'sans', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.3, 0.9)) });
    else g.text('The question is open.', W / 2, 470, { size: 52, font: 'sans', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.3, 0.9)) });
    rope(g, { y: 560, x0: 660, x1: 1260, lean: 0.4, width: 4, alpha: a });
    const rows = [
      `Record: OpenGoat's public data (opengoat.com/pnp), a project by Ami & Lior, as of ${RECORD_DAY}.`,
      'Pull is our own score of effort and promise, not a probability. Outside facts are dated and sourced in the tour notes.',
      'An independent explainer, not made by OpenGoat. Narration: synthetic voice.',
      'Music: "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).',
      'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
    ];
    rows.forEach((r, i) => g.text(r, W / 2, 680 + i * 46, { size: 28, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.5 + i * 0.1, 1.2 + i * 0.1)) }));
  } };
}
