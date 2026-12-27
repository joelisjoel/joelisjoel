// WHAT TO WATCH, opening: every chapter so far ended on "open"; no count of steps settles it; a few results would.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp } from '../../src/ease.js';
import { heroCard } from '../../src/hero.js';
import { ground, TITLES, TD, fmt, RECORD_DAY } from '../../src/series.js';
import { fade, lamp, ITEMS, chip } from './lib.js';

// a0: the six earlier chapters, each ending on the word "open" (said at about 3.1 s); then the six words become one.
const ROW = { x: 360, xo: 1380, y: 240, step: 92 };
function sixOpens(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.lt, merge = easeInOut(seg(t, 3.7, 4.6));
  const hot = fade(t, 2.95, 3.25) * (1 - merge);
  TITLES.slice(0, 6).forEach((title, i) => {
    const y = ROW.y + i * ROW.step, a = fade(t, 0.15 + i * 0.32, 0.55 + i * 0.32);
    const out = 1 - fade(t, 3.6, 4.2);
    g.text(`0${i + 1}`, ROW.x - 30, y, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'right', alpha: a * out });
    g.text(title, ROW.x, y, { size: 52, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a * out });
    // a dotted leader from the title to its ending
    const tw = g.measure(title, { size: 52, font: 'title', weight: 700 });
    g.with(c => {
      c.globalAlpha = 0.5 * a * out; c.fillStyle = C.muted;
      for (let x = ROW.x + tw + 30; x < ROW.xo - 150; x += 18) c.fillRect(x, y + 10, 4, 4);
    });
    // "open", sliding to the centre and fading as the six become one
    const x = lerp(ROW.xo, W / 2, merge), yy = lerp(y, 450, merge);
    lamp(g, x - 50, yy, 16, 'open', { alpha: a * (1 - merge) });
    g.text('open', x - 14, yy, { size: 40, font: 'mono', weight: 700, color: hot > 0.5 ? C.amber : C.fg, align: 'left', alpha: a * (1 - merge) });
  });
  const big = fade(t, 4.2, 4.8);
  lamp(g, W / 2 - 230, 450, 52, 'open', { alpha: big });
  g.text('OPEN', W / 2 + 50, 456, { size: 190, font: 'title', weight: 700, color: C.fg, alpha: big });
  g.text('six chapters, one ending', W / 2, 620, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 4.6, 5.1) });
}

// a1, first half: the record's count of lemmas, which settles nothing (counts are effort, not evidence).
function noCount(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t;
  g.text(fmt(TD.record.lemmas), W / 2, 400, { size: 190, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.1, 0.6) });
  g.text(`lemmas in OpenGoat's record, ${RECORD_DAY}`, W / 2, 530, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 0.3, 0.8) });
  const a = fade(t, 1.2, 1.7);
  chip(g, 'A COUNT IS EFFORT, NOT A PROOF', W / 2, 660, { color: C.amber, size: 36, align: 'center', alpha: a });
}

// a1, second half: a few specific results, the watch list's six lamps; "Here is what to watch" lands the title.
function fewResults(g, s) {
  ground(g, { grid: 0.35 });
  const t = s.t, n = ITEMS.length, gap = 210, x0 = W / 2 - gap * (n - 1) / 2;
  ITEMS.forEach((it, i) => {
    const a = fade(t, 0.1 + i * 0.16, 0.5 + i * 0.16);
    lamp(g, x0 + i * gap, 470 + (1 - a) * 30, 46, it.st, { alpha: a, T: s.T, color: it.side === 'eq' ? C.eq : null });
    g.text(String(i + 1), x0 + i * gap, 560, { size: 32, font: 'mono', weight: 700, color: C.muted, alpha: a });
  });
  g.text('A FEW SPECIFIC RESULTS', W / 2, 330, { size: 40, font: 'mono', weight: 700, color: C.amber, spacing: 4, alpha: fade(t, 0.3, 0.8) });
  // "Here is what to watch" starts at 5.42 s into the line, 2.42 s into this shot
  g.text('What to watch', W / 2, 720, { size: 110, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 2.35, 2.9) });
}

export default {
  id: 'c0',
  shots: {
    t0: [heroCard(6)],
    a0: [sixOpens],
    a1: [{ draw: noCount, w: 3 }, { draw: fewResults, w: 4.5 }],
  },
};
