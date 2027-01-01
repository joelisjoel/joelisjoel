// The barriers, which are claims on the map themselves.
import { glow, ring, F, C, W, H, BAR, READ, WORLDS, RESTS, RED, card, seg, easeInOut, clamp, lerp, fade, fmt, head, say, mono, plate, floor, NOTRUTH, BAND, SUB } from './lib.js';
const B = [['relativization', 'Relativization', '1975'], ['natural', 'Natural proofs', '1994'], ['algebrization', 'Algebrization', '2008']], ALLB = B.flatMap(([k]) => BAR[k].u);
// d1: every claim that names a barrier
function barriers(g, s) {
  const t = s.lt, k = clamp((t - 2.0) / 1.5), on = B.flatMap(([q], i) => k > i / 3 ? BAR[q].u : []); F.draw(g, { cam: RED, lit: new Set(on), dim: lerp(0.3, 0.1, fade(t, 0, 0.8)), a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 0.45 }, boost: 1.4 }); glow(g, on, RED, { r: 6 }); floor(g);
  card(g, 96, 'WHY SO STUCK', 'THREE BARRIERS', fade(t, 0.5)); say(g, 'theorems about proofs themselves', 144, 356, { align: 'left', size: 36, color: C.muted, alpha: fade(t, 1.3) });
  B.forEach(([q, n, y], i) => { const a = fade(t, 2.0 + i * 0.5), yy = 440 + i * 78; say(g, n, 144, yy, { align: 'left', size: 42, weight: 700, alpha: a }); mono(g, y, 560, yy, { align: 'left', size: 30, alpha: a }); head(g, fmt(BAR[q].n), 808, yy, 66, { align: 'right', alpha: a }); });
  head(g, 'THEY’RE ON THE MAP, TOO', 960, BAND, 104, { color: C.amber, alpha: fade(t, 4.2) }); say(g, 'bright = claims that name one of the three (' + READ + ')', 960, SUB, { color: C.muted, alpha: fade(t, 2.6) });
}
// one claim, "the relativization barrier as theorems of ours", and the 25 claims it names
const NEAR = { x: WORLDS.x - 60, y: 462, z: 1.55 }   // the claim just right of the two worlds, the field's top edge in view;
function fan(g, cam, k) { const [x0, y0] = F.at(WORLDS, cam); g.with(c => { c.globalAlpha = 0.75; c.lineWidth = 2; for (const u of RESTS) { const [x, y] = F.at(u, cam); c.strokeStyle = u.fcat === 'endzone' ? C.neq : C.amber; c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x, k), lerp(y0, y, k)); c.stroke(); } }); glow(g, [WORLDS, ...RESTS], cam, { r: 7 }); ring(g, WORLDS, cam, { r: 24 }); }
function world(g, x, y, col, name, eq, note, a, b) { plate(g, x, y, 700, 216, { a: 0.97 * a, edge: col }); mono(g, name, x + 40, y + 42, { align: 'left', size: 30, color: col, alpha: a }); head(g, eq, x + 40, y + 112, 96, { align: 'left', alpha: a }); say(g, note, x + 40, y + 180, { align: 'left', size: 32, color: C.amber, weight: 700, alpha: b }); }
const worlds = (first) => (g, s) => {
  const t = s.lt, cam = first ? F.camMix(RED, NEAR, easeInOut(seg(t, 0.2, 1.8))) : NEAR; F.draw(g, { cam, lit: new Set([WORLDS, ...RESTS]), dim: 0.12, a: { ...NOTRUTH, links: 0.3 }, side: { '-1': 0.4 }, boost: 1.4 }); fan(g, cam, first ? easeInOut(seg(t, 1.6, 3.2)) : 1); floor(g);
  const a = first ? fade(t, 5.6) : 1, b = first ? fade(t, 7.5) : 1;
  world(g, 96, 160, C.neq, 'ONE WORLD WITH A MAGIC HELPER', 'P ≠ NP', 'proved in OpenGoat’s record, Dec 8', a, first ? 0 : fade(t, 2.0)); world(g, 96, 420, C.eq, 'ANOTHER', 'P = NP', 'proved in OpenGoat’s record, Nov 22', b, first ? 0 : fade(t, 2.6));
  if (first) { head(g, 'ONE ARGUMENT CAN’T FIT BOTH', 960, BAND, 104, { color: C.amber, alpha: fade(t, 8.9) }); say(g, 'one claim asks for both worlds; its lines run to the 25 others it names (red = has a result)', 960, SUB, { color: C.muted, alpha: fade(t, 2.0) }); }
  else { head(g, 'BOTH WORLDS, PROVED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 0.3) }); say(g, 'known since 1975, now checked by machine', 960, SUB, { color: C.muted, alpha: fade(t, 3.2) }); }
};
// d4 (voice: "the second barrier" 0.3, "should get past it" 3.7): the claims that name natural proofs
function second(g, s) {
  const t = s.lt, cam = F.camMix(NEAR, RED, easeInOut(seg(t, 0, 1.0))), u = BAR.natural.u; F.draw(g, { cam, lit: new Set(u), dim: 0.1, a: { ...NOTRUTH, links: 1.6 }, side: { '-1': 0.45 }, boost: 1.4 }); glow(g, u, cam, { r: 6 }); floor(g);
  card(g, 96, 'BARRIER 2, 1994', 'NATURAL PROOFS', fade(t, 0.3)); say(g, 'One whole style of proof would', 144, 376, { align: 'left', size: 38, alpha: fade(t, 0.8) }); say(g, 'also break strong encryption.', 144, 430, { align: 'left', size: 38, alpha: fade(t, 0.8) });
  say(g, 'On November’s claimed proofs:', 144, 498, { align: 'left', size: 32, color: C.muted, alpha: fade(t, AT4) });   // his words, unbroken (RESEARCH F0.14)
  say(g, '“… should let these arguments evade', 144, 545, { align: 'left', size: 35, weight: 700, color: C.amber, alpha: fade(t, AT4) }); say(g, 'the infamous natural proofs barrier.”', 144, 589, { align: 'left', size: 35, weight: 700, color: C.amber, alpha: fade(t, AT4) }); say(g, 'Scott Aaronson, Nov 24, 2026', 144, 637, { align: 'left', size: 32, color: C.muted, alpha: fade(t, AT4) });
  head(g, fmt(BAR.natural.n), 960, BAND - 6, 118, { color: C.neq, alpha: fade(t, 0.8) }); say(g, 'claims on the map, at least, name this barrier', 960, SUB + 4, { color: C.muted, alpha: fade(t, 0.8) });
}
const AT4 = 3.6;
export default { id: 'c3', shots: { d1: [barriers], d2: [worlds(true)], d3: [worlds(false)], d4: [second] } };
