// The map puzzle behind the two-minute video (v7): which maps can be colored with three colors so no two neighbors match?
// Reads data/us-counties-albers-10m.json (Census shapes, see data/US-ATLAS.md) and writes data/maps.json:
//   states   the 48 states that touch each other: who borders whom (a shared line; meeting at a point doesn't count), a
//            four-coloring, the most states three colors can do, and every way to color Nevada's ring
//   counties each state's county map: solved with three colors, or one county whose ring of neighbors uses up all three
// Two solvers must agree: this search, and a SAT solver (_gen/map_check.py). Run from pnp/tourvid: node _gen/map_data.mjs
import fs from 'node:fs';
const T = JSON.parse(fs.readFileSync(new URL('../data/us-counties-albers-10m.json', import.meta.url)));
const geo = T.objects, arcsOf = g => (g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : []).flat(2).map(a => a < 0 ? ~a : a);
function neighbors(list) {   // two places are neighbors when a stretch of border belongs to both
  const by = new Map(), out = list.map(() => new Set());
  list.forEach((g, i) => { for (const a of arcsOf(g)) (by.get(a) ?? by.set(a, new Set()).get(a)).add(i); });
  for (const s of by.values()) for (const i of s) for (const j of s) if (i !== j) out[i].add(j);
  return out.map(s => [...s].sort((a, b) => a - b));
}
function solve(nb, k, use = nb.map((_, i) => i)) {   // backtracking, always on the place with the fewest colors left
  const V = new Set(use), c = Array(nb.length).fill(-1); let steps = 0;
  const rec = () => {
    let b = -1, bf = 9, bd = -1, bm = 0;
    for (const v of V) if (c[v] < 0) {
      let m = 0; for (const u of nb[v]) if (c[u] >= 0) m |= 1 << c[u];
      let f = 0; for (let x = 0; x < k; x++) f += !(m >> x & 1);
      if (f < bf || (f === bf && nb[v].length > bd)) { bf = f; b = v; bd = nb[v].length; bm = m; }
    }
    if (b < 0) return true;
    for (let x = 0; x < k; x++) if (!(bm >> x & 1)) { steps++; c[b] = x; if (rec()) return true; c[b] = -1; }
    return false;
  };
  return { ok: rec(), c, steps };
}
// the shortest odd ring inside one place's neighborhood, if there is one: it needs all three colors, so the place gets none
function oddRing(nb, v) {
  const S = new Set(nb[v]); let best = null;
  for (const s of S) {   // breadth first over (place, parity)
    const prev = new Map([[s + ':0', null]]), q = [[s, 0]];
    while (q.length) {
      const [a, p] = q.shift();
      if (a === s && p === 1) { const ring = []; for (let k = a + ':1'; k; k = prev.get(k)) ring.push(+k.split(':')[0]); ring.pop(); if (new Set(ring).size === ring.length && (!best || ring.length < best.length)) best = ring; break; }
      for (const b of nb[a]) if (S.has(b) && !prev.has(b + ':' + (1 - p))) { prev.set(b + ':' + (1 - p), a + ':' + p); q.push([b, 1 - p]); }
    }
  }
  return best;
}
const FAR = new Set(['02', '11', '15']);   // Alaska and Hawaii touch no other state; the District of Columbia isn't a state
const S = geo.states.geometries.filter(g => +g.id <= 56 && !FAR.has(g.id)).sort((a, b) => a.id < b.id ? -1 : 1), names = S.map(g => g.properties.name);
const nb = neighbors(S), at = n => names.indexOf(n), all = S.map((_, i) => i), borders = nb.flat().length / 2;
const four = solve(nb, 4), three = solve(nb, 3); if (!four.ok || three.ok) throw 'the states changed';
let drop = null, sets = [];
for (let r = 1; !sets.length; r++) { const go = (s, i) => { if (s.length === r) { if (solve(nb, 3, all.filter(v => !s.includes(v))).ok) sets.push(s); return; } for (let j = i; j < all.length; j++) go([...s, j], j + 1); }; go([], 0); }
drop = sets.find(s => s.includes(at('Nevada')) && s.includes(at('West Virginia')));
const NV = at('Nevada'), ring = oddRing(nb, NV); if (ring.length !== nb[NV].length) throw 'Nevada: the ring is not all its neighbors';
// every way to color the ring with three colors, counting ways that only swap colors as one
const ways = []; { const go = c => { const i = c.length; if (i === ring.length) { if (c[0] !== c[i - 1]) ways.push([...c]); return; } for (let x = 0; x < 3 && x <= Math.max(-1, ...c) + 1; x++) if (i === 0 || c[i - 1] !== x) go([...c, x]); }; go([]); }
if (!ways.every(w => new Set(w).size === 3)) throw 'a ring with two colors';
const C = geo.counties.geometries, maps = S.map((s, i) => {
  const g = C.filter(c => c.id.slice(0, 2) === s.id), n = neighbors(g), r = solve(n, 3);
  const m = { id: s.id, name: names[i], n: g.length, borders: n.flat().length / 2, ok: r.ok, steps: r.steps };
  if (r.ok) return { ...m, c: r.c.join('') };
  let b = null; g.forEach((_, v) => { const o = oddRing(n, v); if (o && (!b || o.length < b.ring.length || (o.length === b.ring.length && n[v].length < n[b.v].length))) b = { v, ring: o }; });
  if (!b) throw names[i] + ': no single county to blame';
  return { ...m, stuck: g[b.v].id, ring: b.ring.map(k => g[k].id) };
});
const out = { source: 'us-atlas 3.0.1, US Census Bureau 2017', states: { names, ids: S.map(s => s.id), nb, borders, four: four.c.join(''), best: S.length - drop.length, leave: drop, leaveWays: sets.length, three: solve(nb, 3, all.filter(v => !drop.includes(v))).c, nevada: { v: NV, ring, ways } },
  counties: { total: maps.reduce((a, m) => a + m.n, 0), yes: maps.filter(m => m.ok).length, no: maps.filter(m => !m.ok).length, maps } };
fs.writeFileSync(new URL('../data/maps.json', import.meta.url), JSON.stringify(out));
console.log(S.length, 'states', borders, 'borders; three colors reach', out.states.best, 'leaving e.g.', drop.map(i => names[i]).join(' + '), `(${sets.length} ways to pick them)`);
console.log('Nevada ring', ring.map(i => names[i]).join(' > '), '; ways', ways.map(w => w.join('')).join(' '));
console.log(out.counties.total, 'counties;', out.counties.yes, 'yes:', maps.filter(m => m.ok).map(m => m.name).join(', '), ';', out.counties.no, 'no; most steps', Math.max(...maps.map(m => m.steps)));
console.log('ring sizes', maps.filter(m => !m.ok).map(m => m.name + ' ' + m.ring.length).join(', '));
