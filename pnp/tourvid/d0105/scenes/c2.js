import { D, F, C, EQ, NE, NEARNE, NEAREQ, SMALL, NOTRUTH, ring, small, sides, pyramid, floor, top, head, say, mono, fade, seg, easeInOut, lerp, BAND, SUB } from './lib.js';
const at = x => new Date(x * 1000).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(' PM', 'pm').replace(' AM', 'am').toUpperCase();
// c1 (voice: "proved it late" 1.1, "how much memory" 4.1): in to Not equal's mark
function ne(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(SMALL, NEARNE, p), a = fade(t, 1.3, 1.7), b = fade(t, 3.6, 4.0);
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(1.6, 0.8, p) }, boost: 1.45 }); floor(g, p); top(g, p); g.with(c => { c.globalAlpha = 1 - fade(t, 0, 0.5); small(g); }); ring(g, NE, cam, { r: lerp(22, 38, p) }); pyramid(g, { a: 1 - fade(t, 0, 0.4), n: D.play.length });
  head(g, `NOT EQUAL: PROVED ${at(D.puzzle.ne.floor.proved)}`, 960, BAND, 92, { color: C.neq, alpha: a }); say(g, 'Its question: how much memory must a proof use?', 960, SUB, { size: 38, alpha: b }); }
// c2 (voice: "16 hours later" 1.3, "how little memory" 3.6, "neither side's pages" 6.3): across the whole field to Equal's, then back out
function eq(g, s) { const t = s.lt, k = seg(t, 0, 1.9), o = easeInOut(seg(t, 5.9, 7.3)), mid = F.HOME, cam = o > 0 ? F.camMix(NEAREQ, F.HOME, o) : k < 0.5 ? F.camMix(NEARNE, mid, easeInOut(k * 2) ) : F.camMix(mid, NEAREQ, easeInOut(k * 2 - 1)), f = 1 - o, a = fade(t, 1.6, 2.0) * (1 - fade(t, 5.7, 6.0)), b = fade(t, 3.2, 3.6) * (1 - fade(t, 5.7, 6.0)), q = fade(t, 6.9, 7.3);
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(0.8, 1.6, o) }, boost: 1.45 }); floor(g, f); top(g, f); sides(g, q); ring(g, EQ, cam, { r: lerp(38, 26, o) }); ring(g, NE, cam, { r: lerp(38, 26, o) });
  head(g, `EQUAL: PROVED ${at(D.puzzle.eq.floor.proved)}`, 960, BAND, 92, { color: C.eq, alpha: a }); say(g, 'Its question: how little memory can a search get by with?', 960, SUB, { size: 38, alpha: b });
  say(g, `${Math.round((D.puzzle.eq.floor.proved - D.puzzle.ne.floor.proved) / 3600)} hours later`, 960, SUB, { size: 38, alpha: fade(t, 1.6, 1.9) * (1 - fade(t, 2.85, 3.1)) });
  head(g, 'NEITHER SIDE’S PAGES MENTION THE OTHER’S', 960, BAND, 88, { color: C.amber, alpha: q }); }
export default { id: 'c2', shots: { c1: [ne], c2: [eq] } };
