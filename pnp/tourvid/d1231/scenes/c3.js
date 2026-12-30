// What happens next: famous results that failed as typed, the question's answer, and where most of the white marks come from.
import { top, D, F, C, W, H, U, SIS, Q, KNOWN, NEAR, PX, PAIRS, YES, NO, WHITES, BOTH, SMALL, small, white, zoomTo, leader, panel, plate, go, ring, floor, sides, head, say, mono, fade, seg, easeOut, easeInOut, lerp, fmt, NOTRUTH, BAND, SUB } from './lib.js';
const LIT = new Set(KNOWN), HALL = KNOWN[D.known.findIndex(k => k[0] === D.hall.id)]; if (!HALL) throw new Error('hall');
const hhmm = x => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).format(x * 1000).replace(' AM', 'am').replace(' PM', 'pm');
// d1 (voice: "famous results" 0.7, "at least 13" 2.4, "marriage theorem" 6.5, "1935" 7.6, "as typed" 9.4, "nobody to marry" 11.3): the field steps back, and the card sits under it
function famous(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(NEAR, SMALL, p), m = fade(t, 6.2, 6.6), k = Math.round(13 * easeOut(seg(t, 2.4, 3.4)));
  F.draw(g, { cam, lit: LIT, dim: lerp(0.5, 0.34, p), a: { ...NOTRUTH, links: 0.3 }, boost: 1.4 }); floor(g, 1 - p); top(g, 1 - p); if (p > 0.5) g.with(c => { c.globalAlpha *= seg(p, 0.5, 1); small(g); }); KNOWN.forEach(u => ring(g, u, cam, { r: 15, width: 4, a: fade(t, 2.3, 2.7) * (m > 0 && u !== HALL ? 1 - 0.7 * m : 1) })); if (m > 0) ring(g, HALL, cam, { r: 26, a: m });
  const a = fade(t, 2.3, 2.7) * (1 - fade(t, 6.0, 6.3)); head(g, `AT LEAST ${k}`, 960, 616, 150, { alpha: a }); say(g, 'refuted claims restate published results', 960, 726, { size: 44, weight: 700, alpha: a }); say(g, 'OpenGoat’s record of December 12', 960, 788, { size: 32, color: C.muted, alpha: a });
  if (m > 0) { const [hx, hy] = F.at(HALL, cam); leader(g, [hx, hy], [1460, 548], { r: 26, a: m }); } plate(g, 460, 548, 1000, 214, { a: m, edge: C.amber }); mono(g, 'HALL’S MARRIAGE THEOREM, 1935', 504, 592, { align: 'left', size: 32, color: C.amber, alpha: m });
  say(g, 'Who can all be matched with partners?', 504, 652, { align: 'left', size: 40, weight: 700, alpha: m }); say(g, 'True. As typed, it failed when there were no partners at all.', 504, 714, { align: 'left', size: 33, alpha: fade(t, 9.2, 9.6) });
  head(g, 'IT FORGOT THE CASE WITH NOBODY TO MARRY', 960, 816, 76, { color: C.amber, alpha: fade(t, 10.2, 10.6) });
}
// d2 (voice: "nine minutes later" 0.1, "sister claim" 1.5, "proved" 3.4, "soon after midnight" 4.1, "answer" 7.3): the question and the claims filed under it
function went(g, s) {
  const t = s.lt, a = fade(t, 0, 0.3), b = fade(t, 1.3, 1.7), c = fade(t, 6.9, 7.3); F.draw(g, { cam: NEAR, a: { ...NOTRUTH, links: 0.4, all: 0.6 }, boost: 1.4 }); floor(g); top(g); ring(g, U, NEAR, { r: 40 }); panel(g, a);
  mono(g, 'ONE QUESTION, TWO TRIES', PX + 44, 246, { align: 'left', size: 32, color: C.amber, alpha: a });
  const qx = PX + 180, rx = PX + 640, box = (x, y, w, h, edge, al) => plate(g, x, y, w, h, { a: al, edge });
  g.line(qx + 130, 440, rx - 30, 350, { color: '#7b8a84', width: 3, glow: 0, alpha: a }); g.line(qx + 130, 440, rx - 30, 550, { color: '#7b8a84', width: 3, glow: 0, alpha: b });
  box(PX + 44, 380, 270, 130, c > 0.5 ? C.amber : C.fg, a); say(g, 'the question', PX + 179, 424, { size: 38, weight: 700, alpha: a }); say(g, 'open', PX + 179, 472, { size: 34, color: C.muted, alpha: a * (1 - c) }); say(g, `answered ${hhmm(D.question.closed)}`, PX + 182, 472, { size: 28, color: C.amber, weight: 700, alpha: c });
  box(rx - 30, 290, 480, 120, C.fg, a); say(g, 'our claim', rx, 328, { align: 'left', size: 38, weight: 700, alpha: a }); say(g, `refuted ${hhmm(D.claim.settled)}`, rx, 376, { align: 'left', size: 34, color: C.muted, alpha: a });
  box(rx - 30, 490, 480, 120, C.eq, b); say(g, 'a sister claim, same rings', rx, 528, { align: 'left', size: 38, weight: 700, alpha: b }); say(g, `proved ${hhmm(D.sister.settled)}`, rx, 576, { align: 'left', size: 34, color: C.eq, weight: 700, alpha: fade(t, 3.2, 3.6) });
  head(g, 'NINE MINUTES LATER, PROVED', 960, BAND, 104, { alpha: fade(t, 3.2, 3.6) * (1 - fade(t, 6.4, 6.7)) }); head(g, 'THE QUESTION HAD AN ANSWER', 960, BAND, 104, { color: C.amber, alpha: c }); say(g, 'December 11 and 12, Pacific time', 960, SUB, { color: C.muted, alpha: a });
}
// d3 (voice: "white marks" 0.6, "aren't slips" 1.2, "460" 2.5, "of the 604" 3.7, "one small question" 5.3, "case by case" 6.9, "both answers" 9.0, "one of the two" 10.7, "false" 11.8): the white block in Equal's stands
const PR = [...YES, ...NO], WSET = new Set(WHITES), PSET = new Set(PR), sp = f => [Math.min(...PR.map(f)), Math.max(...PR.map(f))]; F.setTime(null);
const [ax, bx] = sp(u => u.x), [ay, by] = sp(u => u.y), Z = Math.min(840 / (bx - ax), 500 / (by - ay)), BLOCK = { x: (ax + bx) / 2 + (W / 2 - 520) / Z, y: (ay + by) / 2 + (H / 2 - 410) / Z, z: Z };
const squares = (g, cam, a) => { const q = 1.9 * cam.z; for (const [cat, col] of [['stands', C.eq], ['refuted', '#ffffff']]) g.with(c => { c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); for (const u of PR) if (u.fcat === cat) { const [x, y] = F.at(u, cam); c.rect(x - q / 2, y - q / 2, q, q); } c.fill(); }); };
const first = PAIRS[0], words = no => [`Relation ${first[0]} on ${first[1]} ${first[1] === '1' ? 'class' : 'classes'}:`, `the 0/1 points of its hull modulo ${first[2]}`, `are ${no ? 'not ' : ''}exactly the relation`], CX = 1040, CY = [150, 424];
function pairs(g, s) {
  const t = s.lt, out = easeInOut(seg(t, 0, 1.4)), into = easeInOut(seg(t, 4.6, 6.4)), cam = into > 0 ? zoomTo(F.HOME, BLOCK, into, [(ax + bx) / 2, (ay + by) / 2]) : F.camMix(NEAR, F.HOME, out), only = fade(t, 2.4, 2.9), a = fade(t, 7.8, 8.2);
  F.draw(g, { cam, lit: into > 0 ? PSET : WSET, dim: lerp(0.3, 0.1, into), a: { ...NOTRUTH, links: 0 }, boost: 1.4 }); if (into > 0) squares(g, cam, into); else white(g, cam, only); floor(g, Math.max(1 - out, seg(into, 0, 0.08))); top(g, 1 - out); sides(g, out * (1 - seg(into, 0, 0.3)));
  if (into > 0) { plate(g, 0, 0, W, 100, { fill: C.bg, a: into }); plate(g, 980, 0, W - 980, H, { fill: C.bg, a: seg(into, 0.5, 1) }); }
  [YES[0], NO[0]].forEach((u, i) => { const [x, y] = F.at(u, cam), r = 1.9 * cam.z / 2 + 6, bad = u.fcat === 'refuted', st = fade(t, 10.6 + 0.5 * bad, 10.9 + 0.5 * bad); if (a > 0) { g.with(q => { q.globalAlpha *= a; q.strokeStyle = C.amber; q.lineWidth = 5; q.strokeRect(x - r, y - r, 2 * r, 2 * r); }); leader(g, [x, y], [CX, CY[i] + 122], { r: r + 4, a }); }
    plate(g, CX, CY[i], 784, 244, { a: 0.97 * a, edge: C.amber }); mono(g, i ? 'FILED: IT’S NOT' : 'FILED: IT’S TRUE', CX + 40, CY[i] + 44, { align: 'left', size: 32, color: C.muted, alpha: a }); words(i).forEach((w, j) => say(g, w, CX + 40, CY[i] + 104 + j * 50, { align: 'left', size: 38, alpha: a }));
    mono(g, bad ? 'REFUTED' : 'PROVED', CX + 744, CY[i] + 44, { align: 'right', size: 36, color: bad ? '#ffffff' : C.eq, alpha: a * st }); });
  head(g, `${fmt(D.white)} WHITE MARKS`, 960, BAND, 112, { alpha: fade(t, 0.5, 0.9) * (1 - fade(t, 2.2, 2.4)) }); head(g, `${PAIRS.length} FROM ONE QUESTION`, 960, BAND, 112, { color: C.amber, alpha: fade(t, 2.5, 2.9) * (1 - fade(t, 8.4, 8.7)) }); head(g, 'BOTH ANSWERS FILED, SO ONE IS FALSE', 960, BAND, 104, { color: C.amber, alpha: fade(t, 8.8, 9.2) });
  say(g, `of the map’s ${fmt(D.white)} refuted claims. The question was asked about ${D.same.cases} cases`, 960, SUB, { size: 32, color: C.muted, alpha: fade(t, 3.6, 4.0) * (1 - fade(t, 8.4, 8.7)) }); say(g, 'blue = proved, white = refuted. Framed: one pair, in OpenGoat’s words', 960, SUB, { size: 32, color: C.muted, alpha: fade(t, 8.8, 9.2) });
}
export default { id: 'c3', shots: { d1: [famous], d2: [went], d3: [pairs], e1: [go('what did 2026 add up to?', 4.5)] } };
