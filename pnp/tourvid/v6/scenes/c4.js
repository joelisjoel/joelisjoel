// STILL OPEN: the two cases side by side; Gasarch's next poll if the question is unresolved within ten years (F6.7);
// the rope at rest, the knot in the middle: open until a proof is checked by machines and by people.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground, rope, TD } from '../../src/series.js';
import { fade, lamp, stroke, box, chip } from './lib.js';

// ---- e0: the case for not equal, strong but unproved; the case for equal, a warning against certainty
function cases(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  const side = (x, sym, color, head, verdict, t0, t1) => {
    const a = fade(t, t0, t0 + 0.5), v = fade(t, t1, t1 + 0.5);
    box(g, x, 250, 760, 500, { stroke: color, fill: 'rgba(17,24,21,0.8)', width: 3, alpha: a });
    g.text(head, x + 380, 320, { size: 32, font: 'sans', color: C.muted, alpha: a });
    g.text(sym, x + 380, 450, { size: 150, font: 'title', weight: 700, color, alpha: a });
    g.line(x + 120, 560, x + 640, 560, { color: C.rule, width: 2, glow: 0, alpha: a });
    g.text(verdict, x + 380, 650, { size: 46, font: 'sans', weight: 700, color: C.fg, alpha: v });
  };
  side(160, 'P ≠ NP', C.neq, 'the case for not equal', 'strong but unproved', 0.2, 1.9);
  side(1000, 'P = NP', C.eq, 'the case for equal', 'a warning against certainty', 3.0, 4.4);
}

// ---- e1: Bill Gasarch's polls (2002, 2012, 2019: RESEARCH 2a). In 2019 Gasarch planned another poll "If P=?NP is not
// resolved within the next 10 years" (F6.7): the bracket runs ten years from 2019. The record's month marks where we are.
const AX = { x0: 220, x1: 1700, y0: 1998, y1: 2032, y: 600 };
const yx = yr => AX.x0 + (AX.x1 - AX.x0) * (yr - AX.y0) / (AX.y1 - AX.y0);
const POLLS = [2002, 2012, 2019];                                   // RESEARCH 2a, F2.1
const NOW = (() => { const d = new Date(TD.generated_at), y = d.getUTCFullYear(); return y + (d - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)); })();
const REC_MONTH = new Date(TD.generated_at).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', year: 'numeric' });   // "Dec 2026"
function gasarch(g, s) {
  ground(g, { grid: 0.3 });
  // "In 2019," 0–1.3 s; "Bill Gasarch planned to poll again" 1.56–3.25; "if the question was still open" 3.43–4.6;
  // "ten years on" 4.66–5.6
  const t = s.lt, y = AX.y;
  const aa = fade(t, 0.05, 0.5);
  g.line(AX.x0, y, AX.x1, y, { color: C.muted, width: 3, glow: 0, alpha: aa });
  for (let yr = 2000; yr <= 2030; yr += 10) {
    g.line(yx(yr), y - 10, yx(yr), y + 10, { color: C.muted, width: 3, glow: 0, alpha: aa });
    g.text(String(yr), yx(yr), y + 110, { size: 28, font: 'mono', color: C.muted, alpha: aa });
  }
  POLLS.forEach((yr, i) => {
    const a = fade(t, 0.2 + i * 0.2, 0.5 + i * 0.2);
    lamp(g, yx(yr), y, 16, 'checked', { alpha: a });
    g.text(String(yr), yx(yr), y + 54, { size: 30, font: 'mono', weight: 700, color: yr === 2019 ? C.amber : C.fg, alpha: a });
  });
  g.circle(yx(2019), y, 30, { color: C.amber, width: 3, glow: 0, alpha: fade(t, 0.6, 1.0) });
  g.text('Bill Gasarch', 220, 220, { size: 80, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 1.5, 1.9) });
  g.text('polls of what experts believe', 220, 290, { size: 32, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 1.7, 2.1) });
  // ten years on from the 2019 poll (the quote is from that poll)
  const bp = easeInOut(seg(t, 3.4, 5.0)), ba = fade(t, 3.4, 3.7), x0 = yx(2019), x1 = yx(2029), by = y - 120;
  stroke(g, [[x0, y - 30], [x0, by], [lerp(x0, x1, bp), by]], { color: C.amber, width: 4, alpha: ba, dash: [12, 10] });
  if (bp >= 1) stroke(g, [[x1, by], [x1, y - 30]], { color: C.amber, width: 4, alpha: ba, dash: [12, 10] });
  const qa = fade(t, 3.6, 4.1);
  g.text('“If P=?NP is not resolved within the next 10 years”', (x0 + x1) / 2 - 80, by - 84, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: qa });
  g.text('the 2019 poll', (x0 + x1) / 2 - 80, by - 38, { size: 28, font: 'sans', color: C.muted, alpha: qa });
  const na = fade(t, 4.9, 5.3);
  lamp(g, x1, y, 22, 'open', { alpha: na });
  g.text('the next poll', x1, y + 54, { size: 30, font: 'sans', weight: 700, color: C.fg, alpha: na });
  // where the record stands in that window (its month, not "now", so nothing reads as the window starting today)
  const ra = fade(t, 5.6, 6.0);
  stroke(g, [[yx(NOW), y - 70], [yx(NOW), y + 20]], { color: C.fg, width: 3, alpha: ra });
  g.text(REC_MONTH, yx(NOW), y - 92, { size: 28, font: 'mono', weight: 700, color: C.fg, alpha: ra });
}

// ---- e2: until a proof is checked, by machines and by people, it stays open; the rope at rest, knot in the middle
function stillOpen(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, out = 1 - fade(t, s.dur - 0.45, s.dur - 0.05), la = (1 - fade(t, 4.9, 5.5)) * out;
  [['checked by machines', 660, 0.9], ['checked by people', 1260, 1.7]].forEach(([nm, x, t0]) => {
    const a = fade(t, t0, t0 + 0.4) * la;
    lamp(g, x, 230, 30, 'open', { alpha: a });
    g.text(nm, x, 300, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: a });
  });
  rope(g, { y: 660, x0: 460, x1: 1460, lean: 0, p: seg(t, 2.5, 3.5), width: 8, alpha: out });
  g.text('OPEN', W / 2, 500, { size: 200, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 3.4, 3.9) * out });
  g.text('P vs NP', W / 2, 760, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 3.6, 4.1) * out, spacing: 4 });
}

export default {
  id: 'c4',
  shots: {
    e0: [cases],
    e1: [gasarch],
    e2: [stillOpen],
  },
};
