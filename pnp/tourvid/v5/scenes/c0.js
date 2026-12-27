// Chapter 0: the eight champion lines as lanes. a1: lines of attack run toward a proof and stop at a wall, with no
// known route past it (F5.7: "will need new techniques"; F0.1: open). a2: they get their names and sides, six red
// (for P ≠ NP) and two blue (for P = NP), counted from tour.json's champions.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../../src/ease.js';
import { ground, TD, MAP_DAY } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { field } from './c3.js';
import { LINES, colOf, sideOf, wallGlyph, dashed, fitText } from './lib.js';

const N = LINES.length;
const LY = i => 262 + i * 74;                 // lane centres, 262 .. 780
const GOAL = 1600;                            // the finish: a proof
// lane geometry: in a1 the lanes use the whole width; in a2 they make room for the names
const GEO_A = { x0: 200, best: 640, wall: 980 }, GEO_B = { x0: 650, best: 930, wall: 1170 };
const mix = (e) => ({ x0: lerp(GEO_A.x0, GEO_B.x0, e), best: lerp(GEO_A.best, GEO_B.best, e), wall: lerp(GEO_A.wall, GEO_B.wall, e) });
const nNe = LINES.filter(L => sideOf(L.k) === 'ne').length, nEq = LINES.filter(L => sideOf(L.k) === 'eq').length;

// One lane. d: draw progress 0..1 to the best dot; w: wall reveal; r: route-beyond reveal; col: colour; a: alpha.
function lane(g, i, geo, { d = 1, w = 1, r = 1, col = C.muted, a = 1, ring = col }) {
  const y = LY(i);
  g.dot(geo.x0, y, 6, { color: col, glow: 0, alpha: a * clamp(d * 4) });
  if (d > 0) g.line(geo.x0, y, lerp(geo.x0, geo.best, easeOut(d)), y, { color: col, width: 6, glow: 0, alpha: a });
  if (d >= 1) {
    g.dot(geo.best, y, 13, { color: col, glow: 0, alpha: a });
    g.line(geo.best, y, geo.wall, y, { color: col, width: 3, glow: 0, alpha: a * 0.4 });
  }
  if (w > 0) wallGlyph(g, geo.wall, y, 14, 48 * easeOut(w), a);
  if (r > 0) {
    dashed(g, geo.wall + 16, y, lerp(geo.wall + 16, GOAL - 22, easeOut(r)), y, { color: C.muted, width: 3, a: a * 0.55 });
    g.circle(GOAL, y, 15, { color: ring, width: 4, glow: 0, alpha: a * easeOut(r), fill: C.bg });
  }
}

function finish(g, a, label = 'A PROOF') {
  if (a <= 0) return;
  g.line(GOAL, 214, GOAL, 828, { color: C.tru, width: 3, glow: 0, alpha: a * 0.7 });
  g.text(label, GOAL, 176, { size: 44, font: 'title', weight: 700, color: C.tru, alpha: a, spacing: 3 });
}

// a1: lines of attack run toward a proof, then hit walls; past them, no known route
function attack(g, s) {
  ground(g);
  const t = s.lt;
  finish(g, easeOut(seg(t, 0.3, 1.2)));
  g.text('P VS NP', 420, 176, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(t, 0.2, 1.0)) * (1 - seg(t, 2.6, 3.2)), spacing: 3 });
  g.text('LINES OF ATTACK', 420, 176, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: easeOut(seg(t, 2.8, 3.4)), spacing: 3 });
  for (let i = 0; i < N; i++) g.dot(GEO_A.x0, LY(i), 6, { color: C.fg, glow: 0, alpha: 0.9 * easeOut(seg(t, 1.0 + i * 0.1, 1.6 + i * 0.1)) });
  for (let i = 0; i < N; i++) {
    const d = seg(t, 2.7 + i * 0.16, 3.9 + i * 0.16);
    const w = seg(t, 5.2 + i * 0.08, 5.7 + i * 0.08), r = seg(t, 5.9 + i * 0.06, 6.9 + i * 0.06);
    lane(g, i, GEO_A, { d, w, r, col: C.fg, a: 0.9 });
  }
  // the gap past the walls: no known route
  const ga = easeOut(seg(t, 6.0, 6.8));
  g.text('no known route', (GEO_A.wall + GOAL) / 2 + 40, 852, { size: 36, font: 'sans', weight: 700, color: C.amber, alpha: ga });
  g.text('must beat', GEO_A.wall, 852, { size: 32, font: 'mono', color: C.amber, alpha: easeOut(seg(t, 5.4, 6.0)) });
  g.text('best so far', GEO_A.best, 852, { size: 32, font: 'mono', color: C.muted, alpha: easeOut(seg(t, 4.2, 4.9)) });
}

// a2: the eight lanes get their names and sides; none reaches the end
function eight(g, s) {
  ground(g);
  const t = s.lt, geo = mix(easeInOut(seg(t, 0, 0.9)));
  finish(g, 1 - seg(t, 3.0, 3.5));
  // sides: six (not equal) then two (equal), each lit on its words (a2 wav: "Six" 3.46, "two at equal" 4.93)
  // lanes are numbered in the order the tour takes them (One, Two, ...), not by how often they come up
  const hiNe = easeOut(seg(t, 3.5, 4.0)), hiEq = easeOut(seg(t, 4.95, 5.45));
  for (let i = 0; i < N; i++) {
    const L = LINES[i], col = colOf(L.k), ne = sideOf(L.k) === 'ne';
    const named = easeOut(seg(t, 0.5 + i * 0.28, 0.9 + i * 0.28));
    const lit = ne ? hiNe : hiEq;
    const c = named > 0.5 ? col : C.fg;
    // after the sides are named, the other side's lanes step back a little while one side is lit
    const dim = t < 4.95 ? (ne ? 1 : 1 - 0.55 * hiNe) : (ne ? 1 - 0.45 * hiEq * (1 - seg(t, 5.8, 6.4)) : 1);
    lane(g, i, geo, { col: c, a: 0.9 * dim, ring: c });
    g.text(String(L.n), 108, LY(i) + 2, { size: 40, font: 'title', weight: 700, color: col, alpha: named * dim });
    fitText(g, L.name, 136, LY(i) + 2, geo.x0 - 30 - 136, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: named * dim });
  }
  // the side brackets at the finish
  const bx = GOAL + 50;
  const br = (i0, i1, col, label, n, a) => {
    if (a <= 0) return;
    const y0 = LY(i0) - 24, y1 = LY(i1) + 24;
    g.path([[bx - 14, y0], [bx, y0], [bx, y1], [bx - 14, y1]], { color: col, width: 4, glow: 0, alpha: a });
    g.text(label, bx + 22, (y0 + y1) / 2 - 22, { size: 48, font: 'title', weight: 700, color: col, align: 'left', alpha: a });
    g.text(`${n} lines`, bx + 22, (y0 + y1) / 2 + 26, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: a });
  };
  br(0, nNe - 1, C.neq, 'P ≠ NP', nNe, hiNe);
  br(nNe, N - 1, C.eq, 'P = NP', nEq, hiEq);
  g.text('NONE REACHES THE END', (geo.wall + GOAL) / 2 + 40, 176, { size: 44, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(t, 5.6, 6.2)), spacing: 3 });
}

export default {
  id: 'c0',
  shots: {
    t0: [cover(5, (g, t, s) => g.with(c => { c.translate(W / 2, 439); c.scale(1.14, 1.14); c.translate(-W / 2, -548); field(g, s, { head: 0, zones: 1.6, restA: 0 });
    }) || [['EQUAL', 96, 712, C.eq, 'left'], ['NOT', W - 96, 612, C.neq, 'right'], ['EQUAL', W - 96, 712, C.neq, 'right']].forEach(([str, x, y, color, align]) => g.text(str, x, y, { size: 104, font: 'title', weight: 700, color, align })) || g.text(`one dot, one step, by ${MAP_DAY}`, 96, 150, { size: 28, font: 'mono', color: C.muted, align: 'left' }))],
    a1: [attack],
    a2: [eight],
  },
};
