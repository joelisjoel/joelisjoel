import { title, sides, head, say, fade, seg, easeInOut, F, C, P, path, ring, callout, lerp, NOTRUTH, BAND, SUB } from './lib.js';
// frame one: the whole tug of war, with the longest chain drawn on it from its first step to its last
const mark = g => { path(g, F.HOME, 22, { width: 5 }); const a = ring(g, P[0], F.HOME, { r: 22 }), b = ring(g, P[21], F.HOME, { r: 22 });
  callout(g, a, 700, 300, 'STEP 1', 'a question about circuits', { r: 22, to: [930, 330] }); callout(g, b, 760, 570, 'STEP 22', 'a small lemma, proved', { r: 22, to: [950, 590] }); };
// a1 (voice: "biggest" 1.5, "AI agents" 4.2, "smaller ones" 6.6, "longest chain" 8.1, "22 steps" 9.8)
function chain(g, s) { const t = s.lt, n = 1 + 21 * easeInOut(seg(t, 7.4, 10.2)), k = fade(t, 7.0, 7.4), o = fade(t, 7.0, 8.0);
  F.draw(g, { a: { ...NOTRUTH, links: lerp(1.6, 0.6, o), all: lerp(1, 0.7, o) }, boost: 1.4 }); sides(g); if (k > 0) { ring(g, P[0], F.HOME, { r: 22, a: k }); path(g, F.HOME, n, { width: 5 }); if (n >= 21.9) ring(g, P[21], F.HOME, { r: 22 }); }
  head(g, 'ONE OF MATH’S BIGGEST OPEN QUESTIONS', 960, BAND, 92, { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 3.5, 3.8)) });
  const a = fade(t, 4.1, 4.5) * (1 - fade(t, 7.3, 7.6)); head(g, 'BIG QUESTIONS, BROKEN INTO SMALLER ONES', 960, BAND, 92, { alpha: a }); say(g, 'one mark = one claim, on OpenGoat’s map of December 12', 960, SUB, { color: C.muted, alpha: a });
  const b = fade(t, 8.0, 8.4); head(g, 'THE LONGEST CHAIN: 22 STEPS', 960, BAND, 108, { color: C.amber, alpha: b }); say(g, 'on Not equal’s side. Equal’s longest has 7', 960, SUB, { color: C.muted, alpha: b }); }
export default { id: 'c0', shots: { t0: [title(mark)], a1: [chain] } };
