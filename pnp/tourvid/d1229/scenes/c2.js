// Every task added since December 13, by side; then what is in the pile.
import { D, C, W, NC, pile, seg, easeOut, easeInOut, clamp, lerp, fade, ground, head, say, box, pt, fmt } from './lib.js';
const T = D.total, X = [...D.example.lemmas].sort((a, b) => a.start - b.start);
function went(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0.4, Math.min(8, s.dur - 3))), k = 1520;
  ground(g, { grid: 0.25 });
  const per = pile(g, { x: 96, w: 1370, mid: 400, half: 268, truth: 836, upto: NC * p });
  const sum = i => { let n = 0; D.cols.forEach((c, j) => { n += c[i] * clamp(NC * p - j); }); return p >= 1 ? n : n; };
  [['EQUAL', 0, 220, C.eq], ['NOT EQUAL', 1, 520, C.neq], ['RE-CHECKS', 2, 770, C.tru]].forEach(([w, i, y, col]) => { g.text(fmt(sum(i)), k, y, { size: 104, font: 'title', weight: 700, color: col, align: 'left' }); g.text(w, k, y + 78, { size: 44, font: 'title', weight: 700, color: C.fg, align: 'left' }); });
  say(g, `Tasks added since Dec 13. One dot = ${per}. One column = 2 hours`, 96, 876, { size: 28 });
}
// c2: the lemma and its near copies, each a real task, in the order of their first number
function copies(g, s) {
  const t = s.lt, y0 = 300, dy = 92, first = Math.min(...X.map(e => e.at));
  ground(g, { grid: 0.25 });
  head(g, 'THE SAME LEMMA, OTHER NUMBERS', 160, 190, 96);
  X.forEach((e, i) => {
    const a = fade(t, i ? 1.9 + i * 0.42 : 0, i ? 2.2 + i * 0.42 : 0.01), y = y0 + i * dy; if (a <= 0) return;
    let x = 160; [0, 1, 2, 3].forEach(j => { if (j) x += g.text('+', x, y, { size: 52, font: 'title', weight: 700, color: C.muted, align: 'left', alpha: a }) + 16; x += g.text(String(e.start + 2 * j), x, y, { size: 68, font: 'title', weight: 700, color: i ? C.fg : C.eq, align: 'left', alpha: a }) + 16; });
    g.text('+ …', x, y, { size: 52, font: 'title', weight: 700, color: C.muted, align: 'left', alpha: a });
    g.text(`= n × (n + ${e.plus})`, 860, y, { size: 68, font: 'title', weight: 700, color: i ? C.fg : C.eq, align: 'left', alpha: a });
    g.text(`proved ${pt(e.at, { hour: 'numeric', minute: '2-digit', second: '2-digit' })}`, 1760, y, { size: 36, font: 'mono', color: C.muted, align: 'right', alpha: a });
  });
}
function close(g, s) {
  const t = s.lt, b = s.dur - 3.6;
  ground(g, { grid: 0.25 });
  pile(g, { mid: 412, half: 268, a: lerp(0.9, 0.16, easeOut(seg(t, 0, 0.8))), labels: false });
  g.text('A BIGGER PILE', 960, 300, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.2, 0.6) });
  g.text('ISN\'T A BETTER CHANCE', 960, 470, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.7, 1.1) });
  say(g, 'Tomorrow', 960, 640, { size: 44, align: 'center', color: C.amber, weight: 700, alpha: fade(t, b) }); say(g, 'How does one lemma get proved?', 960, 714, { size: 64, align: 'center', color: C.fg, weight: 700, alpha: fade(t, b) });
}
export default { id: 'c2', shots: { c1: [went], c2: [copies], c3: [close] } };
