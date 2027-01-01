import { F, C, A, LIT, LIST, DIM, LINKS, glow, SMALL, SCHOOL, SEVEN, stage, small, grids, chips, line, fade, seg, easeInOut, lerp, NOTRUTH } from './lib.js';
// b1 (voice: "two little grids" 0.7, "numbers" 1.7, "taught in school" 2.9, "eight multiplications" 3.9)
function school(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 0.9)); F.draw(g, { cam: F.camMix(F.HOME, SMALL, z), lit: LIT, dim: DIM, a: { ...NOTRUTH, links: LINKS }, boost: 1.5 }); glow(g, LIST, F.camMix(F.HOME, SMALL, z)); small(g, z);
  grids(g, fade(t, 0.6, 1.0), t < 5.0 ? Math.floor(4 * seg(t, 3.0, 4.8)) : 4); chips(g, SCHOOL, { n: 8 * seg(t, 2.6, 4.4), a: 1 }); line(g, 'Multiply two little grids', fade(t, 0.7, 1.1) * (1 - fade(t, 2.2, 2.5))); line(g, 'The school way: 8 multiplications', fade(t, 2.7, 3.1)); }
// b2 (voice: "1969" 0.2, "takes seven" 3.3, "a method" 4.5, "seven is enough" 5.8)
function seven(g, s) { const t = s.lt; stage(g, A[1], fade(t, 5.0, 5.4)); grids(g, 1, 4); chips(g, SCHOOL, { a: 1 - fade(t, 1.6, 2.0) }); chips(g, SEVEN, { n: 7 * seg(t, 2.0, 3.8), a: fade(t, 2.0, 2.1) });
  line(g, 'The school way: 8 multiplications', 1 - fade(t, 0, 0.2)); line(g, 'Volker Strassen, 1969: only 7', fade(t, 0.3, 0.7) * (1 - fade(t, 4.1, 4.4))); line(g, 'A method: 7 is enough', fade(t, 4.5, 4.9), C.amber); }
// b3 (voice: "could six be enough" 0.7; silence from 1.9)
function six(g, s) { const t = s.lt; stage(g, A[1], 1 - fade(t, 0, 0.4)); grids(g, 1, 4); chips(g, SEVEN); line(g, 'A method: 7 is enough', 1 - fade(t, 0, 0.3), C.amber); line(g, 'Could 6 be enough?', fade(t, 0.5, 0.9)); }
// b4 (voice: "No" 0.1, "1971" 0.7, "six can never be enough" 3.0, "a limit" 4.6)
function never(g, s) { const t = s.lt; stage(g, A[3], fade(t, 2.6, 3.0)); grids(g, 1, 4); chips(g, SEVEN, { need: fade(t, 2.9, 3.3) }); line(g, 'Could 6 be enough?', 1 - fade(t, 0, 0.2)); line(g, 'Shmuel Winograd, 1971: never', fade(t, 0.3, 0.7) * (1 - fade(t, 4.0, 4.3))); line(g, 'A limit: 6 is never enough', fade(t, 4.4, 4.8), C.amber); }
export default { id: 'c1', shots: { b1: [school], b2: [seven], b3: [six], b4: [never] } };
