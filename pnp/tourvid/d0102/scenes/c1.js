// The ideas by age: the field lights up as the years pass, with the same claims counted by decade under it.
import { D, F, C, CITE, ALL, OLD, SMALL, small, far, decades, xy, bin, AX, WIDE, NEAR, glow, ring, leader, mono, head, say, fade, seg, clamp, easeInOut, lerp, NOTRUTH } from './lib.js';
const NEW = CITE.filter(c => D.newest[c.s].some(k => F.S[c.s === 'eq' ? '-1' : '1'][k] === c.u)).map(c => c.u);
// b1 (voice: "by age" 0.6, "the oldest" 1.4, "1640" 2.5, "a long quiet" 4.7, "from the 1960s on" 5.6, "pour in" 7.4, "newest" 8.3, "2026" 8.9)
const YR = t => t < 4.2 ? 1650 : t < 5.6 ? lerp(1650, 1900, seg(t, 4.2, 5.6)) : lerp(1900, 2030, easeInOut(seg(t, 5.6, 8.6)));
function age(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.3)), cam = F.camMix(F.HOME, SMALL, p), yr = YR(t), k = fade(t, 1.4, 2.4), lit = k > 0 ? new Set(CITE.filter(c => c.y < yr).map(c => c.u)) : ALL;
  F.draw(g, { cam, lit, dim: 0.22, a: { ...NOTRUTH, links: 0.35 }, boost: 1.5 }); if (k <= 0) glow(g, [...ALL], cam, { a: 0.75 * (1 - seg(t, 1.1, 1.4)), r: 2.2 }); else glow(g, CITE.filter(c => c.y < yr && (c.y >= yr - 25 || yr < 1700)).map(c => c.u), cam, { a: 0.9 * k, r: 2.6 }); small(g, p);
  decades(g, { to: t < 1.4 ? 1640 : t < 4.2 ? lerp(1640, 1650, k) : yr, a: fade(t, 0.9, 1.3) });
  const o = fade(t, 1.9, 2.3), x = xy(1645), u = [...OLD][5]; if (o > 0) { ring(g, u, cam, { r: 20, a: o }); leader(g, F.at(u, cam), [x, 588], { r: 20, a: o * (1 - 0.6 * fade(t, 5.6, 6.2)) }); }
  mono(g, 'claims that name 1640:', x - 14, 690, { align: 'left', size: 28, color: C.amber, alpha: o }); mono(g, `${bin[1640].eq}, all Equal’s`, x - 14, 726, { align: 'left', size: 28, color: C.amber, alpha: o });
  mono(g, 'a long quiet', xy(1775), 590, { size: 28, alpha: fade(t, 4.5, 4.9) });
  const n = fade(t, 8.6, 9.0), v = NEW[0]; if (n > 0) { for (const w of NEW) ring(g, w, cam, { r: 16, width: 4, a: n }); }
  mono(g, `claims that name 2026: ${NEW.length}, all Not equal’s`, xy(1955), 838, { align: 'right', size: 28, color: C.amber, alpha: n }); }
// b2 (voice: "older" 0.8, "half" 1.9, "1982" 3.9, "or before" 5.3, "not equal" 6.2, "1992" 8.0): the same bars, closer; each side's halfway year
function half(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.2, 1.7)), r = [lerp(WIDE[0], NEAR[0], p), 2030]; far(g, ALL); glow(g, [...ALL], SMALL, { a: 0.6, r: 2.2 });
  decades(g, { r, ticks: p > 0.6 ? [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020] : [] });
  const before = Object.entries(bin).filter(([d]) => +d < 1930).reduce((a, [, n]) => a + n.eq + n.ne, 0); mono(g, `‹ ${before} earlier`, AX.x0, 690, { align: 'left', size: 26, alpha: fade(t, 1.8, 2.2) });
  for (const [sd, y, a, col, w, ya, yb, yt] of [['eq', D.median.eq, fade(t, 3.6, 4.0), C.eq, 'HALF OF EQUAL’S: 1982 OR BEFORE', AX.y0, 536, 556], ['ne', D.median.ne, fade(t, 7.6, 8.0), C.neq, 'HALF OF NOT EQUAL’S: 1992 OR BEFORE', AX.y1, 836, 812]]) { const x = xy(y + 0.5, r);
    g.line(x, ya, x, yb, { color: C.amber, width: 5, glow: 0, alpha: a }); head(g, w, sd === 'eq' ? xy(1966, r) : xy(1971, r), yt, 44, { align: 'right', color: C.fg, alpha: a }); } }
export default { id: 'c1', shots: { b1: [age], b2: [half] } };
