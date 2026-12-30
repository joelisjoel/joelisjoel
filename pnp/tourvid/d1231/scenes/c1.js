// The idea: coloring a ring with one color banned at each dot.
import { top, D, F, C, U, NEAR, PX, PW, INK, LET, NAME, panel, dot, banned, ring3, spot, works, ring, floor, head, say, mono, fade, seg, easeOut, easeInOut, lerp, fmt, NOTRUTH, BAND, SUB } from './lib.js';
export const near = g => { F.draw(g, { cam: NEAR, a: { ...NOTRUTH, links: 0.4, all: 0.6 }, boost: 1.4 }); floor(g); top(g); const [x, y] = F.at(U, NEAR); g.line(x + 40, y, PX, y, { color: C.amber, width: 3, glow: 0 }); ring(g, U, NEAR, { r: 40 }); };
const CX = PX + 300, CY = 506, R = 112, X2 = PX + 620;
const key = (g, y, a, only = [0, 1, 2]) => only.forEach((c, i) => { dot(g, X2 + 26, y + i * 74, 26, c, a); say(g, NAME[c], X2 + 72, y + 2 + i * 74, { align: 'left', size: 40, weight: 700, alpha: a }); });
// b1 (voice: "ring" 1.2, "three colors" 2.0, "neighbors" 3.0, "one color is banned" 5.3, "green or white" 6.5)
function setup(g, s) {
  const t = s.lt, b = fade(t, 5.2, 5.6); near(g); panel(g, fade(t, 0, 0.3)); mono(g, 'THE CLAIM IS ABOUT A RING', PX + 44, 246, { align: 'left', size: 32, color: C.amber });
  ring3(g, 3, CX, CY, R, { col: [2, 1, 0], shown: t < 3 ? 0 : 3, a: t < 3 || t > 5.2 ? 1 : 1, ...(t > 5.2 ? { col: null, ban: [0, 1, 1], banA: b } : {}) });
  key(g, 380, fade(t, 1.9, 2.3) * (1 - fade(t, 5.0, 5.2)));
  if (b > 0) { banned(g, X2 + 30, 400, 24, 0, b); say(g, 'a banned color,', X2 + 82, 380, { align: 'left', size: 40, weight: 700, alpha: b }); say(g, 'green or white', X2 + 82, 432, { align: 'left', size: 40, weight: 700, alpha: fade(t, 6.4, 6.8) }); }
  head(g, 'NEIGHBORS CAN’T MATCH', 960, BAND, 104, { alpha: fade(t, 2.9, 3.3) * (1 - fade(t, 4.8, 5.1)) }); head(g, 'ONE COLOR BANNED AT EACH DOT', 960, BAND, 104, { color: C.amber, alpha: b });
}
// b2 (voice: "ban green everywhere" 0.1, "two colors" 1.4, "go around" 2.6, "clash" 4.5, "mix the bans" 5.3, "it works" 6.4, "any odd ring" 8.2)
const MIX = '011', FIX = works(MIX);
function rule(g, s) {
  const t = s.lt, m = t >= 5.0; near(g); panel(g); mono(g, m ? 'MIXED BANS' : 'GREEN BANNED EVERYWHERE', PX + 44, 246, { align: 'left', size: 32, color: C.amber });
  if (!m) { ring3(g, 3, CX, CY, R, { ban: [0, 0, 0], col: [1, 2, 1], shown: t < 2.8 ? 0 : t < 3.2 ? 1 : t < 3.6 ? 2 : 3, clash: fade(t, 4.0, 4.3) }); key(g, 420, fade(t, 1.4, 1.8), [1, 2]); }
  else { ring3(g, 3, CX, CY, R, { ban: [...MIX].map(Number), col: FIX, shown: t < 5.7 ? 0 : t < 6.0 ? 1 : t < 6.3 ? 2 : 3 }); say(g, 'every dot colored,', X2, 440, { align: 'left', size: 42, weight: 700, alpha: fade(t, 6.4, 6.8) }); say(g, 'no neighbors match', X2, 496, { align: 'left', size: 42, weight: 700, alpha: fade(t, 6.4, 6.8) }); }
  head(g, 'SAME BAN EVERYWHERE: IT CAN’T BE DONE', 960, BAND, 92, { alpha: fade(t, 4.0, 4.4) * (1 - fade(t, 4.8, 5.0)) }); head(g, 'MIXED BANS: IT CAN', 960, BAND, 104, { color: C.amber, alpha: fade(t, 6.4, 6.8) });
}
// b3 (voice: "every way" 0.6, "three, five and seven" 2.8, "All 168" 4.9, "looks right" 8.0): every pattern of bans, colored or not
const COLS = 21, GX = PX + 66, GY = 312, DX = 49.5, DY = 45;
function all(g, s) {
  const t = s.lt, n = D.rings.length * easeInOut(seg(t, 0.6, 4.8)); near(g); panel(g); mono(g, 'EVERY WAY TO BAN GREEN OR WHITE', PX + 44, 246, { align: 'left', size: 32, color: C.amber });
  D.rings.forEach(([ban, u], i) => { if (i >= n) return; const x = GX + (i % COLS) * DX, y = GY + Math.floor(i / COLS) * DY, L = ban.length;
    for (let j = 0; j < L; j++) { const [ax, ay] = spot(L, j, x, y, 15), [bx, by] = spot(L, (j + 1) % L, x, y, 15); g.line(ax, ay, bx, by, { color: u ? '#55625c' : '#ffb443', width: 1.6, glow: 0 }); }
    for (let j = 0; j < L; j++) { const [ax, ay] = spot(L, j, x, y, 15); g.with(k => { k.beginPath(); k.arc(ax, ay, 4.6, 0, 7); k.fillStyle = u ? INK[+u[j]] : C.bg; k.fill(); if (!u) { k.strokeStyle = '#ffb443'; k.lineWidth = 2; k.stroke(); } }); } });
  head(g, `${fmt(D.rings.length)} RINGS, AND ALL FIT THE CLAIM`, 960, BAND, 104, { alpha: fade(t, 4.8, 5.2) }); say(g, `hollow: can’t be colored. Those are the ${D.rings.filter(r => !r[1]).length} with every ban the same`, 960, SUB, { color: C.muted, alpha: fade(t, 5.8, 6.2) });
}
export default { id: 'c1', shots: { b1: [setup], b2: [rule], b3: [all] } };
