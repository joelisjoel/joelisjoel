// PLAYS OF THE WEEK (Dec 11 to 12), from the record (stories researched in the scratchpad's hist/stories.md):
//   w1  success: an outside prover proves the bridge ETH → P ≠ NP in Lean (og-d2582ed96c67, checked Dec 11 15:17 UTC)
//   w2  wave: Equal withdraws 1,245 lemmas 15:03–18:58 UTC, mostly scaffolding under questions answered anyway
//   w3  wave: Not equal's grid rush, Dec 12: 5,661 lemmas born 00:00–10:34 UTC (births estimated), most proved by 12:56
//   w4  failure: six "at most 52 new squares" ceilings refuted 10:02–12:01 UTC; their "reaches 54" twins proved
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../src/ease.js';
import * as F from '../src/field.js';
import { clock } from './ch0.js';
import { banner } from './ch2.js';
import { follow } from './ch3.js';

const iso = (s) => F.minOf(s);
const sideCam = (s, z = 1.55) => ({ x: s < 0 ? 520 : 1400, y: 470, z });
const firstIn = (u, test) => { const t = u.tr || []; for (let i = 4; i < t.length; i += 4) if (test(F.HI.cats[t[i + 1]], F.HI.cats[t[i - 3]])) return t[i]; return null; };
const count = (arr, m) => { let lo = 0, hi = arr.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] <= m) lo = mid + 1; else hi = mid; } return lo; };
const ticker = (g, txt, a = 1, y = 140) => {
  if (a <= 0) return;
  const w = g.measure(txt, { size: 36, font: 'mono', weight: 700 }) + 60;
  g.with((c) => { c.globalAlpha = 0.88 * a; c.fillStyle = C.bg; c.fillRect(W / 2 - w / 2, y - 32, w, 58); });
  g.text(txt, W / 2, y, { size: 36, font: 'mono', weight: 700, color: C.fg, alpha: a });
};

// w0: the field on Dec 11, waking up
const W0a = iso('2026-12-11T06:00:00Z'), W0b = iso('2026-12-11T11:30:00Z');
function wake(g, s) {
  const m = lerp(W0a, W0b, s.p);
  F.draw(g, { tau: m, tr: 60 });
  clock(g, m);
}

// w1: the ETH bridge, proved and moved into Not equal's end zone; the open question above it highlighted
const bridge = follow({ id: 'og-d2582ed96c67', to: 'endzone', z: 2.0, before: 200, after: 120, title: 'A KNOWN BRIDGE: IF THE GUESS HOLDS, P ≠ NP',
  sub: 'the guess (the exponential time hypothesis) is still unproved', foot: 'proved in Lean Dec 11, 15:17 UTC, by an outside prover' });

// w2: Equal takes down its scaffolding: withdrawals counted from 15:00
const W2a = iso('2026-12-11T14:40:00Z'), W2b = iso('2026-12-11T19:20:00Z'), W2from = iso('2026-12-11T15:00:00Z');
const WD = F.U.filter((u) => u.s === -1).map((u) => firstIn(u, (to, fr) => to === 'withdrawn' && fr !== 'withdrawn')).filter((m) => m !== null && m >= W2from && m <= W2b).sort((a, b) => a - b);
function scaffold(g, s) {
  const m = lerp(W2a, W2b, s.p);
  F.draw(g, { cam: F.camMix(F.HOME, sideCam(-1), easeInOut(seg(s.t, 0, 1.2))), tau: m, tr: 50, side: { '1': 0.35 }, a: { labels: 0, withdrawn: 2.2 } });
  clock(g, m);
  ticker(g, `${F.fmt(count(WD, m))} withdrawn since 15:00 UTC`, easeOut(seg(s.t, 0.8, 1.2)));
  banner(g, 'EQUAL TAKES DOWN ITS SCAFFOLDING', easeOut(seg(s.t, 1.2, 1.7)), 800, 1000, 'nearly 3 in 4 sat under questions answered anyway');
}

// w3: Not equal's grid rush: born and proved since midnight
const W3a = iso('2026-12-11T23:30:00Z'), W3b = iso('2026-12-12T12:56:00Z'), W3from = iso('2026-12-12T00:00:00Z');
const NU = F.U.filter((u) => u.s === 1);
const BORN = NU.map((u) => firstIn(u, (to, fr) => fr === 'unborn' && to !== 'unborn')).filter((m) => m !== null && m >= W3from).sort((a, b) => a - b);
const PROVED = NU.map((u) => firstIn(u, (to, fr) => (to === 'endzone' || to === 'stands') && fr !== 'endzone' && fr !== 'stands')).filter((m) => m !== null && m >= W3from).sort((a, b) => a - b);
const GRID = 'og-e69ce9fa40a1';
function rush(g, s) {
  const m = lerp(W3a, W3b, easeInOut(s.p) * 0.3 + s.p * 0.7);
  F.draw(g, { cam: F.camMix(F.HOME, sideCam(1, 1.35), easeInOut(seg(s.t, 0, 1.2))), tau: m, tr: 50, side: { '-1': 0.35 }, a: { labels: 0 },
    hi: [{ id: GRID, r: 18, alpha: easeOut(seg(s.t, 4.5, 5.0)) }] });
  clock(g, m);
  ticker(g, `${F.fmt(count(BORN, m))} born · ${F.fmt(count(PROVED, m))} proved since midnight UTC`, easeOut(seg(s.t, 0.8, 1.2)));
  F.card(g, 110, 210, 760, GRID, { rows: 3, size: 28, status: 'open', alpha: easeOut(seg(s.t, 4.6, 5.1)), foot: ['the puzzle: can 14 rectangles cover the grid?'] });
}

// w4: six ceilings refuted, six twins proved
const CEIL = ['og-8b58d4fbab4a', 'og-5107325b117a', 'og-f51002300a4c', 'og-68c735c7d4ae', 'og-03d1c0cf55cc', 'og-cacc8b2000ec'];
const TWIN = ['og-d8353f5ead3e', 'og-24cb6a2ceb02', 'og-71c81d5fedc1', 'og-b6c66d8b610b', 'og-f9d78161e9bc', 'og-7b345bb372d4'];
const W4a = iso('2026-12-12T08:30:00Z'), W4b = iso('2026-12-12T12:56:00Z');
const REFT = CEIL.map((id) => firstIn(F.unit(id), (to) => to === 'refuted')).filter((m) => m !== null).sort((a, b) => a - b);
function ceilings(g, s) {
  const m = lerp(W4a, W4b, s.p);
  const hi = [...CEIL.map((id) => ({ id, r: 16, color: C.refuted, alpha: easeOut(seg(s.t, 0.8, 1.3)) })), ...TWIN.map((id) => ({ id, r: 12, color: C.fg, alpha: 0.6 * easeOut(seg(s.t, 1.2, 1.7)) }))];
  F.draw(g, { cam: F.camMix(sideCam(1, 1.35), sideCam(1, 1.6), easeInOut(seg(s.t, 0, 2))), tau: m, tr: 40, side: { '-1': 0.3 }, a: { labels: 0, refuted: 2.5 }, hi });
  clock(g, m);
  ticker(g, `${count(REFT, m)} of 6 ceilings refuted`, easeOut(seg(s.t, 0.8, 1.2)));
  F.card(g, 110, 210, 760, CEIL[0], { rows: 3, size: 28, status: m >= REFT[0] ? 'refuted' : 'open', alpha: easeOut(seg(s.t, 1.4, 1.9)), foot: ['red rings: the six ceilings · white: their twins, "reaches 54"'] });
  banner(g, 'AT MOST 52? NO: 54 FIT EVERY TIME', easeOut(seg(m, REFT.at(-1) - 5, REFT.at(-1) + 20)), 800, 1000);
}

export default {
  id: 'ch4',
  shots: {
    w0: [wake],
    w1: [bridge],
    w2: [scaffold],
    w3: [rush],
    w4: [ceilings],
  },
};
