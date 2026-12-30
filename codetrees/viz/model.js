// The code tree's data and geometry. No drawing here, so tests and the film
// can use it too. Everything is a pure function of the data, the time and the
// knobs: the same input always gives the same picture.
//
// Time is a number of steps: 12 is the tree after step 12, 12.4 is 40% of the
// way to the tree after step 13.

export const KNOBS = { ratio: 0.3, angle: 30, trunk: 0.7, by: 'files' };
const TAU = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.id - b.id);

export class History {
  constructor(data) {
    this.data = data;
    this.steps = data.steps;
    this.last = data.steps.length - 1;
    this.snaps = [];            // step -> Map(id -> {id, parent, name, lines})
    let cur = new Map([[0, { id: 0, parent: -1, name: data.name, lines: null }]]);
    this.born = new Map([[0, 0]]);
    data.steps.forEach((s, n) => {
      cur = new Map(cur);
      for (const [id, parent, name, lines] of s.add ?? []) { cur.set(id, { id, parent, name, lines }); this.born.set(id, n); }
      for (const [id, parent, name] of s.mv ?? []) cur.set(id, { ...cur.get(id), parent, name });
      for (const [id, lines] of s.ln ?? []) cur.set(id, { ...cur.get(id), lines });
      for (const id of s.del ?? []) cur.delete(id);
      this.snaps.push(cur);
    });
    this.changesAt = data.steps.map(() => []);
    data.changes.forEach((c, i) => this.changesAt[c.s].push(i));
    this.cache = new Map();
    this.knobs = { ...KNOBS };
  }

  set(knobs) { Object.assign(this.knobs, knobs); this.cache.clear(); }

  // The tree after one step: each node's base, tip and size.
  layout(step) {
    const hit = this.cache.get(step);
    if (hit) return hit;
    if (this.cache.size > 24) this.cache.delete(this.cache.keys().next().value);
    const { ratio, angle, trunk } = this.knobs;
    const up = Math.sin(angle * TAU / 360), out = Math.cos(angle * TAU / 360);
    const nodes = new Map();
    for (const n of this.snaps[step].values()) nodes.set(n.id, { ...n, dir: n.lines === null, kids: [], files: 0, loc: 0 });
    for (const n of nodes.values()) if (n.id) nodes.get(n.parent).kids.push(n);
    const place = (n, x, y, z, len, depth) => {
      n.x = x; n.y = y; n.z = z; n.depth = depth;
      if (!n.dir) { n.files = 1; n.loc = Math.max(0, n.lines); return; }
      n.kids.sort(byName);
      n.kids.forEach((k, i) => {              // a circle, in alphabetical order from 0 degrees
        const a = TAU * i / n.kids.length;
        place(k, x + len * out * Math.cos(a), y + len * up, z + len * out * Math.sin(a), len * ratio, depth + 1);
        n.files += k.files; n.loc += k.loc;
      });
    };
    place(nodes.get(0), 0, trunk, 0, 1, 0);
    this.cache.set(step, nodes);
    return nodes;
  }

  // The tree at any time. New nodes grow out of their parent, moved ones
  // glide, and removed ones shrink back.
  treeAt(t) {
    const s = Math.max(0, Math.min(this.last, Math.floor(t))), f = ease(Math.max(0, Math.min(1, t - s)));
    const A = this.layout(s);
    if (f === 0 || s === this.last) return [...A.values()].map((n) => ({ ...n, on: 1 }));
    const B = this.layout(s + 1), all = [];
    for (const b of B.values()) {
      const a = A.get(b.id);
      let from = a, p = b;
      while (!from) { p = B.get(p.parent); from = A.get(p.id); }
      all.push({ ...b, x: mix(from.x, b.x, f), y: mix(from.y, b.y, f), z: mix(from.z, b.z, f),
        files: mix(a ? a.files : 0, b.files, f), loc: mix(a ? a.loc : 0, b.loc, f), on: a ? 1 : f });
    }
    for (const a of A.values()) {
      if (B.has(a.id)) continue;
      let p = a;
      while (!B.has(p.id)) p = A.get(p.parent);
      const to = B.get(p.id);
      all.push({ ...a, x: mix(a.x, to.x, f), y: mix(a.y, to.y, f), z: mix(a.z, to.z, f),
        files: a.files * (1 - f), loc: a.loc * (1 - f), on: 1 - f });
    }
    return all;
  }

  // Who has done what by a step: each author over the average place of the
  // files they touched, with their changes in a spiral around them, first
  // change in the middle. Authors are then moved apart until none overlap.
  swarm(step) {
    const key = 's' + step, hit = this.cache.get(key);
    if (hit) return hit;
    const L = this.layout(step), who = new Map(), changes = [];
    for (let s = 0; s <= step; s++) for (const i of this.changesAt[s]) {
      const c = this.data.changes[i];
      if (!who.has(c.a)) who.set(c.a, { a: c.a, n: 0, x: 0, z: 0, w: 0 });
      const w = who.get(c.a);
      changes.push({ i, a: c.a, k: w.n++, s, f: c.f });
      for (const id of c.f) { const q = L.get(id); if (q) { w.x += q.x; w.z += q.z; w.w++; } }
    }
    const authors = [...who.values()].sort((a, b) => a.a - b.a);
    const human = authors.find((w) => this.data.authors[w.a].kind === 'human');
    for (const w of authors) { w.x /= w.w || 1; w.z /= w.w || 1; w.r = 0.036 * Math.sqrt(w.n) + 0.04; w.y = 1.85; }
    const crowd = authors.filter((w) => w !== human);
    for (let it = 0; it < 200; it++) for (let i = 0; i < crowd.length; i++) for (let j = 0; j < i; j++) {
      const a = crowd[i], b = crowd[j];
      let dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz);
      const min = a.r + b.r + 0.12;
      if (d >= min) continue;
      if (d < 1e-6) { dx = Math.cos(a.a * 2.4); dz = Math.sin(a.a * 2.4); d = 1; }
      const push = (min - Math.min(d, min)) / 2 / d + 1e-4;
      a.x += dx * push; a.z += dz * push; b.x -= dx * push; b.z -= dz * push;
    }
    // Joel stands over his agents, weighted by how much each has done.
    const top = human ?? { a: 0, n: 0, r: 0.05 };
    const sum = crowd.reduce((q, w) => q + w.n, 0) || 1;
    if (crowd.length || !human) { top.x = crowd.reduce((q, w) => q + w.x * w.n, 0) / sum; top.z = crowd.reduce((q, w) => q + w.z * w.n, 0) / sum; }
    top.y = 2.35;
    const at = new Map(authors.map((w) => [w.a, w]));
    at.set(top.a, top);
    for (const c of changes) {
      const w = at.get(c.a), r = 0.036 * Math.sqrt(c.k + 0.6), th = c.k * 2.399963;
      c.x = w.x + r * Math.cos(th); c.y = w.y - 0.1; c.z = w.z + r * Math.sin(th);
    }
    const out = { authors: at, changes: new Map(changes.map((c) => [c.i, c])) };
    this.cache.set(key, out);
    return out;
  }

  swarmAt(t) {
    const s = Math.max(0, Math.min(this.last, Math.floor(t))), f = ease(Math.max(0, Math.min(1, t - s)));
    const A = this.swarm(s);
    const B = f > 0 && s < this.last ? this.swarm(s + 1) : A;
    const blend = (b, a, from) => ({ ...b, x: mix(from.x, b.x, f), y: mix(from.y, b.y, f), z: mix(from.z, b.z, f), n: mix(a ? a.n : 0, b.n, f), on: a ? 1 : f });
    if (A === B) return { authors: [...A.authors.values()].map((w) => ({ ...w, on: 1 })), changes: [...A.changes.values()].map((c) => ({ ...c, on: 1 })) };
    const authors = [...B.authors.values()].map((b) => blend(b, A.authors.get(b.a), A.authors.get(b.a) ?? b));
    const pos = new Map(authors.map((w) => [w.a, w]));
    return { authors, changes: [...B.changes.values()].map((b) => blend(b, A.changes.get(b.i), A.changes.get(b.i) ?? pos.get(b.a))) };
  }

  path(step, id) {
    const S = this.snaps[step], out = [];
    for (let n = S.get(id); n; n = S.get(n.parent)) out.unshift(n.name);
    return out;
  }
}
