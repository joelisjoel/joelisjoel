// What happens next: famous results that failed as typed, the question's answer, and the count since Sunday.
import { D, F, C, U, SIS, Q, KNOWN, NEAR, PX, panel, plate, go, ring, floor, sides, head, say, mono, fade, seg, easeOut, easeInOut, lerp, fmt, NOTRUTH, BAND, SUB } from './lib.js';
const LIT = new Set(KNOWN), HALL = KNOWN[D.known.findIndex(k => k[0] === D.hall.id)]; if (!HALL) throw new Error('hall');
const hhmm = x => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).format(x * 1000).replace(' AM', 'am').replace(' PM', 'pm');
// d1 (voice: "famous results" 0.7, "at least 13" 2.4, "marriage theorem" 6.5, "1935" 7.6, "as typed" 9.4, "nobody to marry" 11.3)
function famous(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(NEAR, F.HOME, p), m = fade(t, 6.2, 6.6), k = Math.round(13 * easeOut(seg(t, 2.4, 3.4)));
  F.draw(g, { cam, lit: LIT, dim: lerp(0.5, 0.28, p), a: { ...NOTRUTH, links: 0.3 }, boost: 1.4 }); floor(g, 1 - p); sides(g, p); KNOWN.forEach(u => ring(g, u, cam, { r: 17, a: fade(t, 2.3, 2.7) * (m > 0 && u !== HALL ? 1 - 0.7 * m : 1) })); if (m > 0) ring(g, HALL, cam, { r: 30, a: m });
  plate(g, 560, 300, 800, 330, { a: m, edge: C.amber }); mono(g, 'HALL’S MARRIAGE THEOREM, 1935', 600, 350, { align: 'left', size: 32, color: C.amber, alpha: m });
  say(g, 'Who can all be matched with partners?', 600, 420, { align: 'left', size: 38, weight: 700, alpha: m }); say(g, 'The theorem is true.', 600, 484, { align: 'left', size: 38, alpha: m }); say(g, 'As typed, it failed when the list', 600, 538, { align: 'left', size: 38, alpha: fade(t, 9.2, 9.6) }); say(g, 'of partners was empty.', 600, 586, { align: 'left', size: 38, alpha: fade(t, 9.2, 9.6) });
  const a = fade(t, 2.3, 2.7) * (1 - fade(t, 6.0, 6.3)); head(g, `AT LEAST ${k} RESTATE PUBLISHED RESULTS`, 960, BAND, 96, { alpha: a }); say(g, 'refuted claims, on OpenGoat’s record of December 12', 960, SUB, { color: C.muted, alpha: a });
  head(g, 'IT FORGOT THE CASE WITH NOBODY TO MARRY', 960, BAND, 88, { color: C.amber, alpha: fade(t, 10.2, 10.6) });
}
// d2 (voice: "the question" 0.3, "nine minutes later" 2.6, "proved" 5.7, "soon after midnight" 6.4, "answer" 8.4): the question and the claims filed under it
function went(g, s) {
  const t = s.lt, a = fade(t, 0, 0.3), b = fade(t, 2.5, 2.9), c = fade(t, 8.0, 8.4); F.draw(g, { cam: NEAR, a: { ...NOTRUTH, links: 0.4, all: 0.6 }, boost: 1.4 }); floor(g); ring(g, U, NEAR, { r: 40 }); panel(g, a);
  mono(g, 'ONE QUESTION, TWO TRIES', PX + 44, 246, { align: 'left', size: 32, color: C.amber, alpha: a });
  const qx = PX + 180, rx = PX + 640, box = (x, y, w, h, edge, al) => plate(g, x, y, w, h, { a: al, edge });
  g.line(qx + 130, 440, rx - 30, 350, { color: '#7b8a84', width: 3, glow: 0, alpha: a }); g.line(qx + 130, 440, rx - 30, 550, { color: '#7b8a84', width: 3, glow: 0, alpha: b });
  box(PX + 44, 380, 270, 130, c > 0.5 ? C.amber : C.fg, a); say(g, 'the question', PX + 179, 424, { size: 38, weight: 700, alpha: a }); say(g, 'open', PX + 179, 472, { size: 34, color: C.muted, alpha: a * (1 - c) }); say(g, `answered ${hhmm(D.question.closed)}`, PX + 179, 472, { size: 31, color: C.amber, weight: 700, alpha: c });
  box(rx - 30, 290, 480, 120, C.fg, a); say(g, 'our claim', rx, 328, { align: 'left', size: 38, weight: 700, alpha: a }); say(g, `refuted ${hhmm(D.claim.settled)}`, rx, 376, { align: 'left', size: 34, color: C.muted, alpha: a });
  box(rx - 30, 490, 480, 120, C.eq, b); say(g, 'a sister claim, same rings', rx, 528, { align: 'left', size: 38, weight: 700, alpha: b }); say(g, `proved ${hhmm(D.sister.settled)}`, rx, 576, { align: 'left', size: 34, color: C.eq, weight: 700, alpha: fade(t, 5.4, 5.8) });
  head(g, 'NINE MINUTES LATER, PROVED', 960, BAND, 104, { alpha: fade(t, 5.4, 5.8) * (1 - fade(t, 7.6, 7.9)) }); head(g, 'THE QUESTION HAD AN ANSWER', 960, BAND, 104, { color: C.amber, alpha: c }); say(g, 'December 11 and 12, Pacific time', 960, SUB, { color: C.muted, alpha: a });
}
// d3 (voice: "proved about" 1.8, "refuted about" 4.7, "isn't wasted" 7.4, "which sentence to fix" 8.8): two bars, one scale
const P = D.how.proof, R = D.how.refutation, BW = 1240;
function count(g, s) {
  const t = s.lt, a = easeInOut(seg(t, 1.6, 3.6)), b = easeInOut(seg(t, 4.6, 5.6)); F.draw(g, { a: { ...NOTRUTH, links: 0.35, all: 0.3 }, boost: 1.35 }); sides(g); plate(g, 200, 236, 1520, 440, { a: 0.9 });
  mono(g, 'SETTLED SINCE SUNDAY, DECEMBER 27', 260, 292, { align: 'left', size: 32, color: C.amber });
  say(g, 'proved', 260, 362, { align: 'left', size: 42, weight: 700 }); head(g, fmt(P * a), 1660, 360, 80, { align: 'right' }); g.with(k => { k.fillStyle = C.fg; k.fillRect(260, 400, BW * a, 56); });
  say(g, 'refuted', 260, 532, { align: 'left', size: 42, weight: 700, alpha: fade(t, 4.4, 4.8) }); head(g, fmt(R * b), 1660, 530, 80, { align: 'right', color: C.amber, alpha: fade(t, 4.4, 4.8) }); g.with(k => { k.fillStyle = C.amber; k.fillRect(260, 570, BW * R / P * b, 56); });
  head(g, 'REFUTED ISN’T WASTED', 960, BAND, 104, { alpha: fade(t, 6.6, 7.0) * (1 - fade(t, 8.2, 8.5)) }); head(g, 'IT SHOWS WHICH SENTENCE TO FIX', 960, BAND, 104, { color: C.amber, alpha: fade(t, 8.5, 8.9) }); say(g, 'all three programs, counted from OpenGoat’s public log', 960, SUB, { color: C.muted, size: 30 });
}
export default { id: 'c3', shots: { d1: [famous], d2: [went], d3: [count], e1: [go('what did 2026 add up to?', 4.5)] } };
