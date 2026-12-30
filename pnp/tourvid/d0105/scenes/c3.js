import { D, F, C, EQ, NE, LIT, NOTRUTH, ring, sides, glow, head, say, mono, fade, fmt, lerp, fit, BAND, SUB, go } from './lib.js';
// works whose authors the page's list gives in full; each is in data/d0105.json's list of works named on both sides
const SOME = [[1972, 'Karp'], [1973, 'Levin'], [1974, 'Cook'], [1985, 'Razborov'], [1989, 'Nisan'], [2010, 'Williams']];
for (const [y, n] of SOME) if (!D.list.some(w => w[0] === y && w[1] === n)) throw new Error('not a shared work: ' + n);
// d1 (voice: "every claim that names" 2.3, "at least 82" 5.6): every claim that names a work both sides use
function shared(g, s) { const t = s.lt, q = fade(t, 1.9, 3.2), n = fade(t, 5.5, 5.9), a = fade(t, 2.3, 2.7) * (1 - fade(t, 5.2, 5.5));
  F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.16, q), a: { ...NOTRUTH, links: lerp(1.6, 0.3, q) }, boost: 1.5 }); glow(g, [...LIT], F.HOME, { a: q, r: 3.4 }); sides(g); ring(g, EQ, F.HOME, { r: 26, a: 1 - q }); ring(g, NE, F.HOME, { r: 26, a: 1 - q });
  head(g, 'NAMES A WORK BOTH SIDES USE', 960, BAND, 100, { alpha: a }); say(g, `${fmt(D.lit.eq.length)} of Equal’s claims and ${fmt(D.lit.ne.length)} of Not equal’s`, 960, SUB, { color: C.muted, alpha: q * (1 - n) });
  head(g, `AT LEAST ${D.works} SHARED WORKS`, 960, BAND, 104, { color: C.amber, alpha: n }); mono(g, SOME.map(([y, w]) => `${w} ${y}`).join(' · '), 960, SUB, { size: 28, alpha: n }); }
// d2 (voice: "different answers" 1.3, "a proved fact" 2.8)
function both(g, s) { const t = s.lt, q = fade(t, 0, 1.0), n = fade(t, 2.7, 3.1); F.draw(g, { lit: q < 1 ? LIT : null, dim: lerp(0.16, 1, q), a: { ...NOTRUTH, links: lerp(0.3, 1.6, q) }, boost: 1.5 }); glow(g, [...LIT], F.HOME, { a: 1 - q, r: 3.4 }); sides(g); ring(g, EQ, F.HOME, { r: 26, a: q }); ring(g, NE, F.HOME, { r: 26, a: q });
  head(g, 'DIFFERENT ANSWERS', 960, BAND, 104, { alpha: fade(t, 0.9, 1.3) * (1 - fade(t, 2.4, 2.7)) }); const T = 'A PROVED FACT DOESN’T TAKE SIDES'; head(g, T, 960, BAND, fit(g, T, 104, 1640), { color: C.amber, alpha: n }); }
export default { id: 'c3', shots: { d1: [shared], d2: [both], e1: [go('why so much coloring?', 4.5)] } };
