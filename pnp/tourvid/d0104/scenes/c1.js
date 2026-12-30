// Down: what step 1 asks, nineteen questions in 86 minutes, and how the subject drifts.
import { D, F, C, W, P, ONE, EDGE, NEST, stage, under, path, tag, ring, top, floor, zoomTo, plate, head, say, mono, fade, seg, clamp, lerp, easeInOut, easeOut, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const LIT = new Set(P);
// b1 (voice: "tables" 1.0, "huge circuits" 3.3, "an easier table" 5.0, "one of those" 6.2, "certain counts" 7.9): an example with row and column totals
function grid(g, T, cx, y0, q, { a = 1, count = 0, name, sub }) { const w = q * 6, x0 = cx - w / 2; T.forEach((r, i) => r.forEach((v, j) => g.with(c => { c.globalAlpha *= a; c.fillStyle = v ? C.fg : '#202a26'; c.fillRect(x0 + j * q + 2, y0 + i * q + 2, q - 4, q - 4); })));
  if (count > 0) { T.forEach((r, i) => mono(g, String(r.reduce((p, v) => p + v, 0)), x0 + w + 26, y0 + i * q + q / 2 + 2, { size: 26, color: C.amber, alpha: count })); for (let j = 0; j < 6; j++) mono(g, String(T.reduce((p, r) => p + r[j], 0)), x0 + j * q + q / 2, y0 + w + 22, { size: 26, color: C.amber, alpha: count }); }
  const left = cx < 960, tx = left ? x0 - 40 : x0 + w + 70; head(g, name, tx, y0 + 78, 54, { align: left ? 'right' : 'left', alpha: a }); say(g, sub, tx, y0 + 130, { align: left ? 'right' : 'left', size: 30, color: C.muted, alpha: a }); }
function tables(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.3)), cam = F.camMix(F.HOME, ONE, p); stage(g, cam, null, { links: lerp(0.6, 0.8, p) }); path(g, cam, 22, { width: 4, a: 0.8 }); under(g, lerp(CUT, EDGE, p), seg(p, 0, 0.3)); top(g, seg(p, 0, 0.3)); const [x, y] = ring(g, P[0], cam, { r: lerp(22, 38, p) });
  if (p >= 1) g.line(x, y + 38, x, EDGE + 22, { color: C.amber, width: 3, glow: 0 });
  tag(g, 1060, 240, 'STEP 1', 'filed December 10', { a: fade(t, 1.3, 1.7) });
  const a = fade(t, 1.0, 1.4), e = fade(t, 4.6, 5.0), n = fade(t, 7.0, 7.4); grid(g, D.tables.mix, 700, 540, 36, { a, count: n, name: 'A JUMBLE', sub: 'harder to describe' }); grid(g, D.tables.neat, 1220, 540, 36, { a: e, count: n, name: 'A PATTERN', sub: 'easier to describe' });
  head(g, 'SAME', 960, 610, 54, { color: C.amber, alpha: n }); head(g, 'COUNTS', 960, 662, 54, { color: C.amber, alpha: n }); head(g, 'CAN AN EASIER TABLE PASS FOR A HARD ONE?', 960, 834, 60, { alpha: e }); }
// b2 (voice: "a smaller question" 0.8, "another" 2.7, "19 questions" 3.4, "86 minutes" 4.9): into the smudge; each step appears at the pace of its own time
const T1 = D.steps[1].at, T2 = D.steps[19].at, clock = at => new Date(at * 1000).toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
const upto = now => { let n = 1; for (let i = 1; i < 20; i++) if (D.steps[i].at <= now) n = i + 1; const a = D.steps[n - 1].at, b = D.steps[Math.min(19, n)].at; return n >= 20 ? 20 : n < 2 ? 1 : n + clamp((now - a) / (b - a)) * 0.999; };
function dig(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 2.0)), cam = zoomTo(ONE, NEST, p, [P[1].x, P[1].y]), now = lerp(T1, T2, seg(t, 1.6, 5.9)), n = t < 1.6 ? 2 : upto(now), q = fade(t, 1.5, 1.9);
  stage(g, cam, null, { links: lerp(0.8, 0.25, p) }); path(g, cam, 22, { width: 4, a: 0.8 * (1 - seg(p, 0.5, 0.9)) }); path(g, cam, n, { width: 6, r: lerp(5, 15, p), a: seg(p, 0.6, 1) }); under(g, lerp(EDGE, CUT, p)); top(g);
  const i = Math.floor(n + 1e-6); if (p >= 1) { const [x, y] = ring(g, P[i - 1], cam, { r: 30, color: C.fg, a: q * (1 - fade(t, 6.4, 6.8)) }); }
  head(g, `${Math.max(1, i - 1)}`, 700, BAND + 2, 130, { align: 'right', color: C.amber, alpha: q }); head(g, i > 2 ? 'QUESTIONS' : 'QUESTION', 724, BAND + 2, 96, { align: 'left', alpha: q }); head(g, `${Math.round((now - T1) / 60)} MIN`, 1500, BAND + 2, 96, { align: 'right', alpha: q });
  say(g, `December 11, ${clock(now)} Pacific`, 960, SUB, { color: C.muted, alpha: q }); }
// b3 (voice: "drifts" 1.0, "circuits" 1.7, "graphs" 2.6, "rings" 4.1, "a guessing game" 5.8)
const PART = [['CIRCUITS', 2, 5, 896, 186, 1.6, 'steps 1 to 5'], ['GRAPHS', 6, 12, 372, 262, 2.5, '6 to 12'], ['RINGS', 13, 16, 770, 396, 4.0, '13 to 16'], ['A HIDDEN PAIR', 17, 20, 1240, 470, 5.6, '17 to 21']];
function drift(g, s) { const t = s.lt; stage(g, NEST, null, { links: 0.25 }); path(g, NEST, 20, { width: 6, r: 15, from: 2, a: 0.45 }); floor(g); top(g);
  for (const [w, a, b, x, y, at, sub] of PART) { const k = fade(t, at, at + 0.4); if (k <= 0) continue; for (let i = a; i <= b; i++) { const [px, py] = F.at(P[i - 1], NEST); g.dot(px, py, 15, { color: C.amber, glow: 0, alpha: k }); if (i > a) { const [qx, qy] = F.at(P[i - 2], NEST); g.line(qx, qy, px, py, { color: C.amber, width: 6, glow: 0, alpha: k }); } } head(g, w, x, y, 62, { align: 'left', alpha: k }); mono(g, sub, x, y + 46, { align: 'left', size: 28, color: C.amber, alpha: k }); }
  head(g, 'THE SUBJECT DRIFTS', 960, BAND, 108, { alpha: fade(t, 0.6, 1.0) }); say(g, 'each question was filed under the one before it', 960, SUB, { color: C.muted, alpha: fade(t, 0.6, 1.0) }); }
export default { id: 'c1', shots: { b1: [tables], b2: [dig], b3: [drift] } };
