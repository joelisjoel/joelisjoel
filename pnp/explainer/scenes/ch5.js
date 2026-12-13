// WHERE IT STANDS (Dec 12): Not equal has more hands on the rope (its open lemmas over the five days); its strongest
// hands are bridges; Equal's are broad directions; the rope leans by pull, not proof; what the markets say.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp, beatPulse } from '../src/ease.js';
import * as F from '../src/field.js';

const box = (g, x, y, w, h, a) => g.with((c) => { c.globalAlpha = a; c.fillStyle = 'rgba(9,12,11,0.88)'; c.fillRect(x, y, w, h); });

// s1a: hands on the rope over the five days: each team's open lemmas, from the replay (data/tug_hist.json)
const KM = F.HI.keys.map((t) => (t - F.HI.start) / 60), OPEN = { '-1': F.HI.sides['-1'].count.map((c) => c[1]), '1': F.HI.sides['1'].count.map((c) => c[1]) };
const OC = { x0: 220, x1: 1500, y0: 270, y1: 830 }, OMAX = Math.ceil(Math.max(...OPEN['1'], ...OPEN['-1']) / 1000) * 1000;
const ox = (m) => OC.x0 + (OC.x1 - OC.x0) * m / KM.at(-1), oy = (v) => OC.y1 - (OC.y1 - OC.y0) * v / OMAX;
function numbers(g, s) {
  F.draw(g, { a: { labels: 0 }, dim: 0.78 });
  const a = easeOut(seg(s.t, 0.1, 0.5)), p = easeInOut(seg(s.t, 0.3, 3.0)), mEnd = KM.at(-1) * p;
  g.text('OPEN LEMMAS: HANDS ON THE ROPE', OC.x0, 200, { size: 46, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a });
  g.with((c) => {
    c.globalAlpha = a; c.strokeStyle = C.rule; c.lineWidth = 1.5;
    for (let v = 0; v <= OMAX; v += 1000) { c.beginPath(); c.moveTo(OC.x0, oy(v)); c.lineTo(OC.x1, oy(v)); c.stroke(); }
  });
  for (let v = 0; v <= OMAX; v += 1000) g.text(F.fmt(v), OC.x0 - 16, oy(v), { size: 24, font: 'mono', color: C.muted, align: 'right', alpha: a });
  for (const iso of ['2026-12-08T00:00:00Z', '2026-12-09T00:00:00Z', '2026-12-10T00:00:00Z', '2026-12-11T00:00:00Z', '2026-12-12T00:00:00Z']) {
    const m = F.minOf(iso); g.text(F.clockText(m, false).replace(/^(\w)(\w+)/, (_, a1, b) => a1 + b.toLowerCase()), ox(m), OC.y1 + 40, { size: 26, font: 'mono', color: C.muted, alpha: a });
  }
  for (const [sd, col, nm] of [['-1', C.eq, 'Equal'], ['1', C.neq, 'Not equal']]) {
    const pts = []; KM.forEach((m, k) => { if (m <= mEnd) pts.push([ox(m), oy(OPEN[sd][k])]); });
    if (pts.length > 1) g.path(pts, { color: col, width: 4, glow: 0, alpha: a });
    if (p > 0.98) { const v = OPEN[sd].at(-1); g.text(`${F.fmt(v)} ${nm}`, OC.x1 + 18, oy(v) + (sd === '1' ? -16 : 16), { size: 32, font: 'mono', weight: 700, color: col, align: 'left', alpha: easeOut(seg(s.t, 3.0, 3.4)) }); }
  }
  const pk = OPEN['1'].indexOf(Math.max(...OPEN['1'])), pa = easeOut(seg(s.t, 2.2, 2.7));
  if (pa > 0 && KM[pk] <= mEnd) g.text(`${F.fmt(OPEN['1'][pk])} on Dec 12, 08:00`, ox(KM[pk]) - 20, oy(OPEN['1'][pk]) - 4, { size: 26, font: 'mono', color: C.neq, align: 'right', alpha: pa });
}
// s1b: the knot leans toward the stronger pull
function lean(g, s) {
  F.draw(g, { lean: easeInOut(seg(s.t, 0.2, 2.0)) });
}

// s2: Not equal's strongest hands: bridges, word for word
const BR = F.N.top.slice(0, 3).map((id) => F.byId.get(id));
function bridge(i) {
  return (g, s) => {
    const u = BR[i], cam = F.camAt(u.wx + 220 / 3, u.wy, 3);
    F.draw(g, { cam, a: { labels: 0 }, hi: BR.map((b) => ({ id: b.id, r: 18, alpha: b === u ? 1 : 0.35 })) });
    const nt = F.notes(u.id);
    F.card(g, 110, 150, 860, u.id, { rows: 6, size: 30, alpha: easeOut(seg(s.t, 0.1, 0.4)), foot: nt && nt[6] ? ['names the question'] : [] });
    if (i === 0) g.text('BRIDGES', 1500, 170, { size: 64, font: 'title', weight: 700, color: C.amber, alpha: easeOut(seg(s.t, 0.4, 0.8)) });
  };
}

// s3: a bridge: if the other conjecture holds, then P ≠ NP; the other conjecture is still open
function ifthen(g, s) {
  g.clear(C.bg);
  const y = 430, a1 = easeOut(seg(s.t, 0.2, 0.6)), a2 = easeOut(seg(s.t, 0.9, 1.4)), a3 = easeOut(seg(s.t, 1.6, 2.1)), a4 = easeOut(seg(s.t, 2.6, 3.1));
  const node = (x, w, txt, col, a, sub) => { g.with((c) => { c.globalAlpha = a; c.fillStyle = '#111815'; c.fillRect(x - w / 2, y - 70, w, 140); c.strokeStyle = col; c.lineWidth = 4; c.strokeRect(x - w / 2, y - 70, w, 140); });
    g.text(txt, x, y, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: a }); if (sub) g.text(sub, x, y + 120, { size: 32, font: 'sans', color: col, alpha: a4 }); };
  g.text('IF', 240, y, { size: 56, font: 'title', weight: 700, color: C.muted, alpha: a1 });
  node(650, 660, 'ANOTHER CONJECTURE', C.amber, a1, 'still unproved');
  g.line(1000, y, 1150, y, { color: C.fg, width: 5, glow: 0, alpha: a2 });
  g.path([[1125, y - 22], [1150, y], [1125, y + 22]], { color: C.fg, width: 5, glow: 0, alpha: a2 });
  g.text('the bridge', 1075, y - 50, { size: 32, font: 'sans', color: C.fg, alpha: a2 });
  g.text('THEN', 1240, y, { size: 56, font: 'title', weight: 700, color: C.muted, alpha: a3 });
  node(1550, 360, 'P ≠ NP', C.neq, a3, 'only if the left side holds');
  g.text('e.g. the exponential time hypothesis; one-way functions', W / 2, 760, { size: 32, font: 'sans', color: C.muted, alpha: a4 });
}

// s4: Equal's strongest hands: its broad directions first, then small puzzles about tables of numbers
const ET = F.E.top.map((id) => F.byId.get(id));
const DIR = ET[0], PUZ = ET.find((u) => { const n = F.notes(u.id); return n && !n[6]; }) || ET[1];
function equalCard(u, label, from) {
  return (g, s) => {
    const cam = from ? F.camMix(F.HOME, F.camAt(u.wx - 220 / 3, u.wy, 3), easeInOut(seg(s.t, 0, 1.2))) : F.camAt(u.wx - 220 / 3, u.wy, 3);
    const t0 = from ? 1.2 : 0.1;
    F.draw(g, { cam, a: { labels: 0 }, hi: [{ id: u.id, r: 18, alpha: easeOut(seg(s.t, t0 - 0.2, t0 + 0.2)) }] });
    F.card(g, 950, 170, 860, u.id, { rows: 6, alpha: easeOut(seg(s.t, t0, t0 + 0.4)) });
    g.text(label, 1380, 120, { size: 56, font: 'title', weight: 700, color: C.eq, alpha: easeOut(seg(s.t, t0, t0 + 0.4)) });
  };
}

// s5: Equal retired more than it keeps
function retired(g, s) {
  const cam = F.camMix(F.HOME, F.camAt(F.X(F.along(-1, 0.75)), F.Y(0.5), 1.9), easeInOut(seg(s.t, 0, 1.2)));
  F.draw(g, { cam, side: { '1': 0.3 }, a: { labels: 0, field: 0.4, parked: 0.4, stands: 1.8, endzone: 1.2 } });
  const max = Math.max(F.E.count.stands, F.E.count.endzone), bw = 820;
  box(g, 120, 600, 1300, 260, easeOut(seg(s.t, 0.8, 1.2)));
  [['IN THE STANDS', F.E.count.stands, C.muted, 680, 1.0], ['IN THE END ZONE', F.E.count.endzone, C.eq, 780, 1.4]].forEach(([nm, v, col, y, t0]) => {
    const p = easeOut(seg(s.t, t0, t0 + 0.8));
    g.text(nm, 500, y, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'right', alpha: p });
    g.with((c) => { c.globalAlpha = 0.9 * p; c.fillStyle = col; c.fillRect(530, y - 26, bw * v / max * p, 52); });
    g.text(F.fmt(v * p), 530 + bw * v / max * p + 20, y, { size: 40, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: p });
  });
}

// s6a: the lean, and the empty middle nobody has crossed
function gap(g, s) {
  F.draw(g, { a: { labels: 0 } });
  const front = (sd) => { const f = F.U.filter((u) => u.s === sd && u.cat === 'field'); return sd < 0 ? Math.max(...f.map((u) => u.wx)) : Math.min(...f.map((u) => u.wx)); };
  const xa = front(-1), xb = front(1), y = F.Y(0.08), a = easeOut(seg(s.t, 0.6, 1.2));
  g.line(xa, y, xb, y, { color: C.amber, width: 3, glow: 0, alpha: a }); g.line(xa, y - 18, xa, y + 18, { color: C.amber, width: 3, glow: 0, alpha: a }); g.line(xb, y - 18, xb, y + 18, { color: C.amber, width: 3, glow: 0, alpha: a });
  box(g, (xa + xb) / 2 - 300, y - 92, 600, 56, a);
  g.text('no lemma has reached the question', (xa + xb) / 2, y - 64, { size: 32, font: 'sans', weight: 700, color: C.fg, alpha: a });
}
function byPull(g, s) {
  const cam = F.camMix(F.HOME, { x: F.knotWorld(1)[0], y: F.Y(0.5), z: 2.2 }, easeInOut(seg(s.t, 0, 1.4)));
  F.draw(g, { cam, a: { labels: 0 } });
  const [kx, ky] = F.toScreen(cam, ...F.knotWorld(1)), a = easeOut(seg(s.t, 1.0, 1.5));
  box(g, kx - 380, ky + 70, 760, 80, a);
  g.text('LEANS BY PULL, NOT PROOF', kx, ky + 110, { size: 48, font: 'title', weight: 700, color: C.amber, alpha: a });
}

// m1, m2: what the prediction markets say, Nov 22 – Dec 12 (src/markets.json, from ../pipeline/fetch_markets.py).
// m1 draws Manifold's "Does P = NP?" (the tug leans the same way); m2 adds Polymarket's "AI lab announces a P vs NP
// solution in 2026?", its peak and its fall. Every number on screen is read from the file.
const MK = await (await fetch('markets.json', { cache: 'no-store' })).json();
const T0 = Date.parse('2026-11-22T12:32:28.476Z'), TN = (Date.parse(MK.asof) - T0) / 60000;
const SER = Object.fromEntries(MK.series.map((x) => [x.id, x]));
const MAN = SER.manifold, POLY = SER.polymarket;
const ptMin = (iso) => (Date.parse(iso) - T0) / 60000;                       // minutes since the record began
const CH = { x0: 230, x1: 1540, y0: 300, y1: 820, top: 0.2 };              // the plot box; 0 to 20%
const cx = (m) => CH.x0 + (CH.x1 - CH.x0) * m / TN, cy = (p) => CH.y1 - (CH.y1 - CH.y0) * p / CH.top;
const pct = (p) => `${Math.round(p * 100)}%`;
const steps = (pts) => { const o = []; pts.forEach(([m, p], i) => { if (i) o.push([cx(m), cy(pts[i - 1][1])]); o.push([cx(m), cy(p)]); }); o.push([cx(TN), cy(pts[pts.length - 1][1])]); return o; };
const MAN_PTS = steps(MAN.points);
const POLY_PTS = [...POLY.points.map(([m, p]) => [cx(m), cy(p)]), [cx(TN), cy(POLY.now)]];
const PEAK = POLY.points.reduce((a, b) => (b[1] > a[1] ? b : a));
const day = (iso) => new Date(Date.parse(iso)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' });
function marketChart(g, s, stage) {
  g.clear(C.bg);
  const a0 = stage ? 1 : easeOut(seg(s.t, 0, 0.5));
  g.text('WHAT THE MARKETS SAY', CH.x0 - 40, 110, { size: 72, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a0 });
  g.text(`Prediction-market prices, ${day('2026-11-22T20:00:00Z')} to ${day(MK.asof)}, 2026`, CH.x0 - 40, 172, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: a0 });
  // the tug's own lean, for comparison
  const at = stage ? 1 : easeOut(seg(s.t, 0.9, 1.4));
  g.text(`The tug: Not equal pulls ${F.fmt(F.N.pull)} to ${F.fmt(F.E.pull)}`, CH.x1 + 330, 110, { size: 34, font: 'mono', weight: 700, color: C.neq, align: 'right', alpha: at });
  g.text('our own score, not a probability', CH.x1 + 330, 160, { size: 26, font: 'sans', color: C.muted, align: 'right', alpha: at });
  // axes: 0, 5, 10, 15, 20%; weekly date ticks; the day the fleet regrouped
  const ax = stage ? 1 : easeOut(seg(s.t, 0.2, 0.8));
  for (let p = 0; p <= CH.top + 1e-9; p += 0.05) {
    g.line(CH.x0, cy(p), CH.x1, cy(p), { color: C.rule, width: p ? 1.5 : 2.5, glow: 0, alpha: ax });
    g.text(pct(p), CH.x0 - 20, cy(p), { size: 26, font: 'mono', color: C.muted, align: 'right', alpha: ax });
  }
  for (const iso of ['2026-11-22T20:00:00Z', '2026-11-29T08:00:00Z', '2026-12-06T08:00:00Z', MK.asof]) {
    const m = Math.min(TN, Math.max(0, ptMin(iso)));
    g.text(day(iso), cx(m), CH.y1 + 40, { size: 26, font: 'mono', color: C.muted, alpha: ax });
  }
  const r7 = cx(ptMin('2026-12-07T08:00:00Z'));
  g.with((c) => { c.globalAlpha = 0.7 * ax; c.setLineDash([8, 10]); c.strokeStyle = C.muted; c.lineWidth = 2; c.beginPath(); c.moveTo(r7, CH.y0 - 10); c.lineTo(r7, CH.y1); c.stroke(); });
  g.text('Dec 7: the fleet regroups', r7 + 12, CH.y0 + 8, { size: 24, font: 'sans', color: C.muted, align: 'left', alpha: ax });
  // Manifold: is P = NP true?
  const pm = stage ? 1 : easeInOut(seg(s.t, 0.6, 2.8)), dimM = stage ? 1 - 0.45 * easeOut(seg(s.t, 0, 0.6)) : 1;
  g.path(MAN_PTS, { color: C.eq, width: 5, glow: 0, progress: pm, alpha: dimM });
  const lm = stage ? dimM : easeOut(seg(s.t, 2.7, 3.1));
  g.text(pct(MAN.now), CH.x1 + 24, cy(MAN.now) - 14, { size: 44, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: lm });
  g.text('P = NP is true', CH.x1 + 24, cy(MAN.now) + 26, { size: 26, font: 'sans', color: C.eq, align: 'left', alpha: lm });
  g.text(`Blue: Manifold, "${MAN.question}" (${MAN.money})`, CH.x0, 905, { size: 26, font: 'sans', color: C.muted, align: 'left', alpha: lm });
  if (!stage) return;
  // Polymarket: an AI lab announces a solution in 2026
  const pp = easeInOut(seg(s.t, 0.3, 3.0));
  g.path(POLY_PTS, { color: C.amber, width: 5, glow: 0, progress: pp });
  const ap = easeOut(seg(pp, 0.18, 0.3));                                 // the peak, as the line passes it
  const [kx, ky] = [cx(PEAK[0]), cy(PEAK[1])];
  g.circle(kx, ky, 12, { color: C.amber, width: 4, glow: 0, alpha: ap });
  g.text(`${pct(PEAK[1])} on ${day(new Date(T0 + PEAK[0] * 60000).toISOString())}`, kx + 24, ky - 26, { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: ap });
  const lp = easeOut(seg(s.t, 2.9, 3.3));
  g.text(pct(POLY.now), CH.x1 + 24, cy(POLY.now) - 14, { size: 44, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: lp });
  g.text('solved in 2026', CH.x1 + 24, cy(POLY.now) + 26, { size: 26, font: 'sans', color: C.amber, align: 'left', alpha: lp });
  g.text(`Amber: Polymarket, "${POLY.question}" (${POLY.money.replace(/^\$([\d,]+) traded$/, (_, n) => `$${Math.round(+n.replace(/,/g, '') / 1000)}K traded`)})`, CH.x0, 945, { size: 26, font: 'sans', color: C.muted, align: 'left', alpha: lp });
}
const markets1 = (g, s) => marketChart(g, s, 0), markets2 = (g, s) => marketChart(g, s, 1);

// s7: go and tap a dot on the page
const TAP = F.pick((u) => u.s === 1 && u.cat === 'field' && F.title(u.id).length > 40 && F.title(u.id).length < 120, 1, (u) => u.j3)[0];
function tap(g, s) {
  F.draw(g, { a: { labels: 0.6 } });
  const [x, y] = F.at(TAP.id), tt = s.t - 0.6;
  if (tt > 0) for (const k of [0, 0.25]) { const p = seg(tt - k, 0, 0.7); if (p > 0 && p < 1) g.circle(x, y, 10 + 60 * p, { color: C.amber, width: 4, glow: 0, alpha: 1 - p }); }
  g.dot(x, y, 9, { color: C.amber, glow: 0, alpha: easeOut(seg(s.t, 0.5, 0.7)) });
  F.card(g, x > W / 2 ? 120 : 1000, 220, 800, TAP.id, { rows: 4, alpha: easeOut(seg(s.t, 1.2, 1.6)), foot: ['tap any dot to read it'] });
  box(g, W / 2 - 330, 86, 660, 64, 1);
  g.text('joelisjoel.org/projects/pnp/tug', W / 2, 118, { size: 40, font: 'mono', weight: 700, color: C.amber });
}

export default {
  id: 'ch5',
  shots: {
    s1: [{ draw: numbers, w: 1.6 }, { draw: lean, w: 1 }],
    s2: [bridge(0), bridge(1), { draw: ifthen, w: 1.4 }],
    s4: [equalCard(DIR, 'A DIRECTION', true)],
    s6: [{ draw: gap, w: 1 }, { draw: byPull, w: 1 }],
    m1: [markets1],
    m2: [markets2],
    s7: [tap],
  },
};
