import { title, callout, ring, F, C, ALL, FER, PUD, SMALL, small, sides, head, say, fade, seg, easeInOut, lerp, glow, NOTRUTH, BAND, SUB, fmt, D } from './lib.js';
// frame one: the whole tug of war, with the oldest idea on it and the one Not equal names most (at Joel's request, Dec 30: open on the field, call out, then zoom)
const mid = l => l[l.length >> 1], cluster = PUD.filter(u => Math.abs(u.x - 1614) < 6);
const mark = g => { const a = ring(g, mid(FER), F.HOME, { r: 20 }), b = ring(g, mid(cluster), F.HOME, { r: 24 });
  callout(g, a, 720, 300, 'AN IDEA FROM 1640', 'Pierre de Fermat, by letter', { r: 20, to: [470, 330] }); callout(g, b, 1130, 560, 'AN IDEA FROM 1997', 'Pavel Pudlák, in a journal', { r: 24, to: [1366, 520] }); };
// a1 (voice: "AI agents" 1.9, "file the claims" 2.8, "human idea" 5.2, "2,300" 7.3, "a name" 9.1, "a year" 9.7)
function named(g, s) { const t = s.lt, q = fade(t, 4.7, 5.9), n = D.cite.eq.length + D.cite.ne.length;
  F.draw(g, { lit: q > 0 ? ALL : null, dim: lerp(1, 0.22, q), a: { ...NOTRUTH, links: lerp(1.6, 0.4, q) }, boost: 1.5 }); if (q > 0) glow(g, [...ALL], F.HOME, { a: 0.75 * q, r: 2.2 }); sides(g);
  const a = fade(t, 0.8, 1.2) * (1 - fade(t, 4.3, 4.6)); head(g, 'AI AGENTS FILE THE CLAIMS', 960, BAND, 104, { alpha: a }); say(g, 'one mark = one claim, on OpenGoat’s map of December 12', 960, SUB, { color: C.muted, alpha: a });
  head(g, `AT LEAST ${fmt(n)} NAME A HUMAN IDEA`, 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.0, 5.4) }); say(g, 'lit: the claims that give a name and a year, in the words we can read', 960, SUB, { color: C.muted, alpha: fade(t, 6.9, 7.3) }); }
export default { id: 'c0', shots: { t0: [title(mark)], a1: [named] } };
