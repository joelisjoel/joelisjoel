// P vs NP, named on frame one over the field itself; the question; what is at stake.
import { W, H, C, F, seg, easeOut, easeInOut, clamp, lerp, fade, head, say, mono, plate, sides, BAND, NOTRUTH } from './lib.js';
const OPEN = { x: 960, y: 520, z: 1.12 };
// the title card, finished on frame one: the page's field, its rope, and the question as the knot, at its real place
function title(g, s) {
  const t = s.t, k = easeInOut(clamp(t / s.dur)), cam = { x: 960, y: 520 + 4 * k, z: 1.12 + 0.03 * k }, out = seg(t, s.dur - 0.4, s.dur);
  F.draw(g, { cam, a: { ...NOTRUTH, links: 2.4 }, boost: 1.6 });
  const give = 12 * Math.sin(t * 2.1) * easeOut(seg(t, 0, 1.2));   // the rope gives a little each way; none on frame one
  const y = (F.ROPE.y - cam.y) * cam.z + H / 2, x = (F.knotX() - 960) * cam.z + W / 2 + give, m = 1 - easeInOut(out), hw = lerp(86, 372, m), hh = lerp(32, 118, m);
  g.line(0, y, W, y, { color: C.amber, width: 9, glow: 0 });
  g.with(c => { c.fillStyle = 'rgba(9,12,11,0.97)'; c.strokeStyle = C.amber; c.lineWidth = 8; c.beginPath(); c.roundRect(x - hw, y - hh, hw * 2, hh * 2, hh); c.fill(); c.stroke(); });
  head(g, 'P VS NP', x, y + 13 * m, lerp(44, 210, m), { spacing: 4 * m });
  plate(g, 0, 748, W, H - 748, { fill: C.bg });
  head(g, 'THE TUG OF WAR', 960, 838, 150, { alpha: 1 - out });
  mono(g, '25,556 CLAIMS ABOUT A MILLION-DOLLAR QUESTION'.replace('25,556', (F.S['-1'].length + F.S['1'].length).toLocaleString('en-US')), 960, 938, { size: 34, color: C.amber, spacing: 2, alpha: 1 - out });
}
// a1: the field settles into place around the question
function named(g, s) {
  const t = s.lt, cam = F.camMix({ x: 960, y: 524, z: 1.15 }, F.HOME, easeInOut(seg(t, 0, 2.6)));
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(2.4, 1.4, seg(t, 0, 2.6)) }, boost: lerp(1.6, 1.35, seg(t, 0, 2.6)), ropeAlpha: 1 });
  plate(g, 0, F.L.y1 + 14, W, H, { a: 0 });
  head(g, 'P VS NP: UNSOLVED', 960, BAND, 104, { alpha: fade(t, 1.5, 2.0) });
  mono(g, 'One of the biggest open problems in computer science', 960, BAND + 72, { alpha: fade(t, 2.4, 2.9), size: 30, weight: 400 });
}
// a2: the question, and what each side of the field stands for
function question(g, s) {
  const t = s.lt, d = lerp(1, 0.4, fade(t, 0.2, 0.9)), eq = fade(t, 4.4, 4.9), ne = fade(t, 6.0, 6.5);
  F.draw(g, { a: { ...NOTRUTH, links: 1.4 * d, all: lerp(d, 1, 0) }, side: { '-1': lerp(1, 2.2, eq), '1': lerp(1, 2.2, ne) }, boost: 1.35, ropeAlpha: 1 });
  sides(g, 1, { eq, ne });
  mono(g, 'YES', 250, 152, { color: C.eq, size: 36, alpha: eq }); mono(g, 'NO', 1670, 152, { color: C.neq, size: 36, alpha: ne });
  const a = fade(t, 1.0, 1.4), b = fade(t, 3.0, 3.4);
  head(g, 'QUICK TO CHECK', 560, BAND + 14, 104, { alpha: a }); head(g, 'QUICK TO FIND?', 1370, BAND + 14, 104, { alpha: b, color: C.amber });
  g.with(c => { c.globalAlpha = b; c.strokeStyle = C.fg; c.lineWidth = 6; c.beginPath(); c.moveTo(920, BAND + 8); c.lineTo(1002, BAND + 8); c.moveTo(980, BAND - 12); c.lineTo(1002, BAND + 8); c.lineTo(980, BAND + 28); c.stroke(); });
}
// a3: since when, and for how much
function stakes(g, s) {
  const t = s.lt;
  F.draw(g, { a: { ...NOTRUTH, links: 0.56, all: 0.4 }, side: { '-1': 2.2, '1': 2.2 }, boost: 1.35, ropeAlpha: 1 }); sides(g);
  mono(g, 'YES', 250, 152, { color: C.eq, size: 36 }); mono(g, 'NO', 1670, 152, { color: C.neq, size: 36 });
  head(g, '1971', 520, BAND, 150, { alpha: fade(t, 1.2, 1.6) }); say(g, 'Stephen Cook poses the question', 520, BAND + 94, { alpha: fade(t, 1.6, 2.0), color: C.muted });
  head(g, '$1,000,000', 1400, BAND, 150, { alpha: fade(t, 4.6, 5.0), color: C.amber }); say(g, 'Clay Mathematics Institute, for a proof either way', 1400, BAND + 94, { alpha: fade(t, 5.0, 5.4), color: C.muted });
}
export default { id: 'c0', shots: { t0: [title], a1: [named], a2: [question], a3: [stakes] } };
