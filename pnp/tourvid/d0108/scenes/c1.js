import { D, F, C, A, W, LIST, LIT, SMALL, SHUT, OPEN, EDGE, mark, stage, boxes, bx, BY, name, ring, glow, small, head, say, mono, fade, fit, fmt, seg, easeInOut, lerp, NOTRUTH } from './lib.js';
const LK = D.game.looks, HD = D.game.hide, WY = 776, NY = 838;   // the words under the boxes, and their small line
const line = (g, T, a, { c = C.fg, sub = null, size = 84, sa = a } = {}) => { if (a > 0) head(g, T, 960, WY, fit(g, T, size, 1640), { color: c, alpha: a }); if (sub) say(g, sub, 960, NY, { size: 32, color: C.muted, alpha: sa }); };
// b1 (voice: "sixteen boxes" 1.1, "one may hide a prize" 2.3, "or they're all empty" 3.7, "opens any box you name" 5.0)
function game(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 1.1)), cam = F.camMix(F.HOME, SMALL, z); F.draw(g, { cam, lit: LIT, dim: lerp(0.3, 0.5, z), a: { ...NOTRUTH, links: lerp(0.6, 1.2, z) }, boost: 1.5 }); glow(g, LIST, cam, { r: lerp(4, 3, z) }); small(g, z);
  boxes(g, { from: seg(t, 0.9, 1.9), prize: [HD, fade(t, 2.6, 3.0) * (1 - fade(t, 3.7, 4.0))], hot: [LK[0], fade(t, 5.5, 5.8)], open: { [LK[0]]: fade(t, 6.1, 6.5) } });
  const o = 1 - fade(t, 4.7, 5.0); line(g, `${D.game.boxes} BOXES`, fade(t, 0.9, 1.2) * (1 - fade(t, 2.0, 2.3))); line(g, 'ONE MAY HIDE A PRIZE', fade(t, 2.4, 2.8) * (1 - fade(t, 3.6, 3.8))); line(g, 'OR ALL ARE EMPTY', fade(t, 3.9, 4.2) * o); line(g, 'NAME A BOX, THE HELPER OPENS IT', fade(t, 5.1, 5.5)); }
// b2 (voice: "with a tip" 0.1, "one box" 1.6, "on your own" 2.8, "five" 4.1, "always fool you" 4.8; silence from 6)
function tip(g, s) { const t = s.lt, k = 1 - fade(t, 2.1, 2.4); stage(g); glow(g, LIST, SMALL, { r: 3 });
  boxes(g, { open: { [HD]: fade(t, 1.2, 1.5) * k, [LK[0]]: 1 - fade(t, 0, 0.3) }, prize: [HD, fade(t, 1.2, 1.5) * k], hot: [HD, fade(t, 0.3, 0.6) * k] });
  line(g, `WITH A TIP, “${name(HD)}”: 1 LOOK`, fade(t, 0.3, 0.6) * k); line(g, 'ON YOUR OWN: 5 LOOKS', fade(t, 2.6, 3.0) * (1 - fade(t, 4.4, 4.6))); line(g, 'CAN WE ALWAYS FOOL YOU?', fade(t, 4.8, 5.2), { c: C.amber, sub: 'you open five, then say: a prize, or no prize' }); }
// b3 (voice: "which five you open" 1.0, "no prize" 3.5, "hide one" 4.6, "never opened" 5.6, "there is" 6.9, "leave them empty" 7.9): tied to the claim that proves it
function fool(g, s) { const t = s.lt, u = mark(A.half), a = fade(t, 0.2, 0.6), o = {}; stage(g); glow(g, LIST, SMALL, { r: 3 }); LK.forEach((i, n) => { o[i] = fade(t, 0.7 + n * 0.36, 1.0 + n * 0.36); });
  const last = fade(t, 7.9, 8.4); for (let i = 0; i < 16; i++) if (!(i in o)) o[i] = last; const pz = fade(t, 4.8, 5.2) * (1 - fade(t, 6.6, 6.9)); if (pz > 0) o[HD] = Math.max(o[HD], pz);
  boxes(g, { open: o, prize: [HD, pz] });
  const [x, y] = ring(g, u, SMALL, { r: 16, a, width: 4 }); g.line(x, y - 16, x, 168, { color: C.amber, width: 4, glow: 0, alpha: a }); mono(g, 'this step, proved', W - 96, 146, { size: 28, align: 'right', color: C.amber, alpha: a });
  line(g, '5 LOOKS, ALL EMPTY', fade(t, 0.8, 1.2) * (1 - fade(t, 2.9, 3.1))); line(g, 'YOU SAY “NO PRIZE”: WE HIDE ONE', fade(t, 3.3, 3.6) * (1 - fade(t, 6.4, 6.6)), { sub: 'in a box you never opened', sa: fade(t, 4.9, 5.2) * (1 - fade(t, 6.4, 6.6)) }); line(g, 'YOU SAY “A PRIZE”: ALL ARE EMPTY', fade(t, 6.8, 7.1), { sub: 'wrong either way', sa: fade(t, 8.3, 8.7) }); }
// b4 (voice: "more boxes" 0.1, "a thousand looks" 2.4, "nearly all" 5.2, "eight thousand looks" 6.3, "a million" 7.3, "under one in a hundred" 8.7): both pictures to scale
const [a, b] = D.scale, COLS = 64, U = 18, GX = 96, GY = 556; if (a.boxes !== 1024 || b.boxes !== 1048576) throw new Error('the scale');
const FW = 1680, FH = b.boxes / 2 / FW, SQ = Math.sqrt(b.looks / 2);
function scale(g, s) { const t = s.lt, q = fade(t, 0.3, 0.8) * (1 - fade(t, 5.8, 6.1)), w = fade(t, 6.1, 6.5), done = Math.round(a.looks * seg(t, 2.6, 5.0)); stage(g); glow(g, LIST, SMALL, { r: 3 }); boxes(g, { a: 1 - fade(t, 0, 0.3), open: Object.fromEntries([...Array(16).keys()].map(i => [i, 1])) });
  if (q > 0) { g.with(c => { c.globalAlpha *= q; for (let i = 0; i < a.boxes; i++) { c.fillStyle = i < done ? '#1b2220' : SHUT; c.fillRect(GX + (i % COLS) * U, GY + Math.floor(i / COLS) * U, U - 3, U - 3); } });
    const X = GX + COLS * U + 40; head(g, `${fmt(a.boxes)} BOXES`, X, 596, 64, { align: 'left', alpha: q }); head(g, `${fmt(done)} LOOKS`, X, 690, 64, { align: 'left', alpha: q * fade(t, 2.4, 2.7) }); head(g, `${a.boxes - a.looks} ARE LEFT`, X, 784, 64, { align: 'left', color: C.amber, alpha: q * fade(t, 5.0, 5.3) }); }
  if (w > 0) { const x = (W - FW) / 2, y = 546; g.with(c => { c.globalAlpha *= w; c.fillStyle = SHUT; c.fillRect(x, y, FW, FH); const v = fade(t, 6.5, 7.0); c.globalAlpha = w * v; c.fillStyle = OPEN; c.fillRect(x + 40, y + FH / 2 - SQ / 2, SQ, SQ); });
    head(g, `${fmt(b.looks)} LOOKS`, x + 40 + SQ + 26, y + FH / 2 + 2, 60, { align: 'left', alpha: fade(t, 6.5, 6.9) }); head(g, `${fmt(b.boxes)} BOXES`, x + FW - 48, y + FH / 2 + 2, 84, { align: 'right', alpha: fade(t, 7.2, 7.6) }); say(g, 'under 1 in 100', x + FW - 48, y + FH / 2 + 72, { size: 36, align: 'right', alpha: fade(t, 8.7, 9.1) }); } }
export default { id: 'c1', shots: { b1: [game], b2: [tip], b3: [fool], b4: [scale] } };
