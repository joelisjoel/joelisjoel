// Reading a headline: three questions, tried on November's news; then what OpenGoat's record can and can't tell you.
import { W, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { fade, lamp, arrow, tick, pday } from './lib.js';
import { map, verdict, pill, FULL, EQ, NE, mixCam } from './map.js';

const A = await (await fetch('../data/answer.json', { cache: 'no-store' })).json(), fmt = n => n.toLocaleString('en-US');   // _gen/answer_data.py
const Q = ['Is it on the map?', 'Does its arrow reach an answer?', 'Who checked it?'];
const NEAR = { x: 1500 + (960 - 380) / 1.2, y: 640 - (480 - 500) / 1.2, z: 1.2 };
const all = { nexp: 1, true: 1, vp: 1, mcsp: 1, extra: 1 };
const list = (g, x, y0, gap, a, size = 50) => Q.forEach((q, i) => { g.text(String(i + 1), x, y0 + i * gap, { size, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a(i) }); g.text(q, x + 64, y0 + i * gap, { size, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a(i) }); });

const e1 = (g, s) => {
  const t = s.lt; ground(g, { grid: 0.25 }); g.with(c => { c.globalAlpha = 1 - fade(t, 0.9, 1.4); map(g, FULL, { ...all, vp: 0 }, s.T); });
  g.text('“SOLVED!”', W / 2, 240, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.3, 0.7), spacing: 2 });
  list(g, 540, 430, 124, i => fade(t, [1.8, 3.0, 5.0][i], [2.2, 3.4, 5.4][i]), 54);
};
const ANS = [['Yes: a cousin of our question', C.fg, 3.6], ['None is known', C.amber, 5.4], ['Computer (Lean): yes. Experts: still checking', C.amber, 7.9]];   // F0.13, F0.11, F6.12
const e2 = (g, s) => {
  const t = s.lt, e = easeInOut(seg(t, 0, 1.2)), k = 1 - fade(t, 0.15, 0.55); ground(g, { grid: 0.25 });   // back to the whole map, then in on the one box
  const cam = mixCam(FULL, NEAR, e); if (k > 0) g.with(c => { c.globalAlpha = k; map(g, cam, { ...all, vp: 0 }, s.T); });
  map(g, cam, { dots: 0, eq: 0, ne: 0, circ: 0, proofs: 0, owf: 0, ways: [0, 0, 0], vp: 1, hot: { vp: fade(t, 0.1, 0.5) } }, s.T);
  g.text('November 2026', 380, 350, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 1.0, 1.5) });
  g.text('claimed by two AI labs', 380, 622, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 1.6, 2.1) });
  list(g, 830, 270, 190, i => fade(t, 1.2 + i * 0.15, 1.6 + i * 0.15), 44);
  ANS.forEach(([x, col, at0], i) => g.text(x, 894, 332 + i * 190, { size: 40, font: 'sans', color: col, align: 'left', alpha: fade(t, at0, at0 + 0.4) }));
};
const e3 = (g, s) => {   // the headline, the formal statement, the proof: Lean checks one of the two links
  const t = s.lt, y = 480, bx = (x, a1, b1, a) => { g.with(c => { c.globalAlpha *= a; c.fillStyle = '#0f1412'; c.strokeStyle = C.tru; c.lineWidth = 4; c.beginPath(); c.roundRect(x - 226, y - 90, 452, 180, 20); c.fill(); c.stroke(); }); g.text(a1, x, y - 22, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: a }); g.text(b1, x, y + 34, { size: 32, font: 'sans', color: C.muted, alpha: a }); };
  ground(g, { grid: 0.25 }); bx(1580, 'the proof', 'written in Lean', fade(t, -0.2, 0.15)); bx(960, 'the formal statement', 'written in Lean', fade(t, 0.5, 0.9)); bx(340, 'the headline', 'written in English', fade(t, 2.9, 3.3));
  const a = fade(t, 1.4, 1.8), b = fade(t, 3.6, 4.0);
  g.line(1194, y, 1346, y, { color: C.tru, width: 7, glow: 0, alpha: a }); tick(g, 1270, y - 52, 52, { color: C.fg, width: 9, alpha: a, p: seg(t, 1.6, 2.1) }); g.text('Lean checks this', 1270, y + 150, { size: 38, font: 'sans', weight: 700, color: C.fg, alpha: a });
  g.with(c => { c.setLineDash([16, 14]); g.line(574, y, 726, y, { color: C.amber, width: 7, glow: 0, alpha: b }); }); g.text('?', 650, y - 58, { size: 100, font: 'title', weight: 700, color: C.amber, alpha: b }); g.text('people check this', 650, y + 150, { size: 38, font: 'sans', weight: 700, color: C.amber, alpha: b });
};
const T0 = Date.parse(A.copies[0].at), T1 = Date.parse(A.copies.at(-1).at);
if (A.copies.length !== 20 || A.copies.some(c => c.flag)) throw new Error('the narration says twenty copies, all empty');
const e4 = (g, s) => {   // each ring is one saved copy, at the moment it was saved
  const t = s.lt, X = c => lerp(150, 1770, (Date.parse(c.at) - T0) / (T1 - T0)), y = 520; ground(g, { grid: 0.25 });
  g.text('“breakthrough”', W / 2, 250, { size: 92, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 1.0, 1.5) });
  g.line(150, y, 1770, y, { color: C.rule, width: 4, glow: 0, alpha: fade(t, -0.2, 0.2) });
  g.text("a field in OpenGoat's record", W / 2, 346, { size: 36, font: 'sans', color: C.muted, alpha: fade(t, -0.1, 0.3) });
  const p = seg(t, 3.1, 5.6);
  A.copies.forEach((c, i) => { const a = fade(p, i / 24, i / 24 + 0.12); g.circle(X(c), y, 19, { color: C.amber, width: 5, glow: 0, alpha: a, fill: C.bg }); });
  g.text(pday(A.copies[0].at), 150, y + 74, { size: 34, font: 'mono', color: C.muted, align: 'left', alpha: fade(t, 3.1, 3.5) }); g.text(pday(A.copies.at(-1).at), 1770, y + 74, { size: 34, font: 'mono', color: C.muted, align: 'right', alpha: fade(t, 5.2, 5.6) });
  g.text(`${A.copies.length} saved copies of the record, and nothing in the field`, W / 2, 720, { size: 42, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 4.0, 4.5) });
};
// One square per task a side has settled since midnight PT on Dec 27, counted from OpenGoat's public log.
const COLS = 106, PITCH = 6.4, pile = (n, col) => { const c = document.createElement('canvas'); c.width = COLS * PITCH * 2; c.height = Math.ceil(n / COLS) * PITCH * 2; const k = c.getContext('2d'); k.scale(2, 2); k.fillStyle = col; for (let i = 0; i < n; i++) k.fillRect((i % COLS) * PITCH, Math.floor(i / COLS) * PITCH, PITCH * 0.68, PITCH * 0.68); return c; };
const PE = pile(A.settled.eq, C.eq), PN = pile(A.settled.ne, C.neq), read = new Date(A.settled.to * 1000).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const e5 = (g, s) => {
  const t = s.lt, p = easeInOut(seg(t, 0, 2)); ground(g, { grid: 0.25 });
  g.with(c => { c.translate(0, -254); map(g, FULL, { dots: 0, circ: 0, proofs: 0, owf: 0, ways: [0, 0, 0], eq: fade(t, 2.5, 3.0), ne: fade(t, 2.5, 3.0) }, s.T); });
  for (const [im, x, n, name, col] of [[PE, 250, A.settled.eq, 'Equal', C.eq], [PN, 990, A.settled.ne, 'Not equal', C.neq]]) {
    const h = im.height * p; if (h > 1) g.ctx.drawImage(im, 0, im.height - h, im.width, h, x, 770 - h / 2, im.width / 2, h / 2);
    g.text(`${name}: ${fmt(Math.round(n * p))} tasks`, x + COLS * PITCH / 2, 812, { size: 38, font: 'sans', weight: 700, color: col, alpha: fade(t, -0.2, 0.2) });
  }
  g.text(`each square is one task settled since midnight on Dec 27, read ${read.replace(',', ' at').replace(' AM', 'am').replace(' PM', 'pm')} PT`, W / 2, 866, { size: 30, font: 'sans', color: C.muted, alpha: fade(t, 0.6, 1.0) });
  verdict(g, 'NO ARROW TO AN ANSWER', W / 2, 246, fade(t, 3.6, 4.1));
};
export default { id: 'c4', shots: { e1: [e1], e2: [e2], e3: [e3], e4: [e4], e5: [e5] } };
