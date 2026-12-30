// Code Trees: draws model.js on a 2D canvas with a small 3D camera.
// Text from the data goes in with textContent or fillText, never as HTML.
import { History } from './model.js';
import { readView, keepAddress, followAddress, viewsMenu, sharePanel } from './viewlink.js';

const $ = (id) => document.getElementById(id);
const cv = $('cv'), g = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const data = await (await fetch('site.json')).json().catch(() => null);
if (!data) { $('load').textContent = "The tree's data didn't load. Reload the page to try again."; throw new Error('no data'); }
const H = new History(data);
const HOME = { yaw: 0.6, pitch: 0.42, dist: 4.6, x: 0, y: 1.12, z: 0 };
const cam = { ...HOME };
let t = H.last, playing = false, who = true, sel = null, dirty = true, fly = null, idle = performance.now();
let until = null;            // where a short replay stops
let W = 0, Ht = 0, DPR = 1, F = 1, cx = 0, cy = 0, hits = [];
const RATE = 3.4;                       // steps a second while playing: about a minute in all

const dim = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const TREE = '#b9a8ff', WHO = '#6fc3ff', NOW = '#ffb547', JOEL = '#ffffff';

function resize() {
  DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; Ht = innerHeight;
  cv.width = W * DPR; cv.height = Ht * DPR;
  const phone = W <= 760, left = phone ? 0 : 314, top = phone ? 118 : 10, low = phone ? 150 : 90;
  F = Math.min((W - left) * 1.62, (Ht - top - low) * 1.62); cx = left + (W - left) / 2; cy = top + (Ht - top - low) / 2;
  dirty = true;
}
let sy, cyw, sp, cp;
function project(p) {
  const x = p.x - cam.x, y = p.y - cam.y, z = p.z - cam.z;
  const a = x * cyw - z * sy, b = x * sy + z * cyw;
  const v = y * cp - b * sp, d = cam.dist + y * sp + b * cp;
  const k = d > 0.02 ? F / d : 0;
  return { sx: cx + a * k, sy: cy - v * k, k, d };
}

function draw() {
  sy = Math.sin(cam.yaw); cyw = Math.cos(cam.yaw); sp = Math.sin(-cam.pitch); cp = Math.cos(-cam.pitch);
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = '#000103'; g.fillRect(0, 0, W, Ht); g.lineCap = 'round';
  const step = Math.round(t), nodes = H.treeAt(t), at = new Map(nodes.map((n) => [n.id, n]));
  const loc = H.knobs.by === 'lines', most = loc ? H.maxLoc : H.maxFiles;
  const thin = Math.min(1, Math.sqrt(cam.dist / HOME.dist));   // close in, every branch is thinner by the same share
  const wide = (n) => 0.075 * thin * Math.sqrt((loc ? n.loc : n.files) / most);
  const hot = new Set();
  for (const i of H.changesAt[step]) for (const f of data.changes[i].f) hot.add(f);
  hits = [];
  for (const n of nodes) n.p = project(n);
  const fog = (d) => Math.max(0.25, Math.min(1, 1.25 - (d - cam.dist) * 0.28));

  // Threads first, so the tree stays in front of them.
  const S = who ? H.swarmAt(t) : null;
  if (S) {
    for (const c of S.changes) c.p = project(c);
    for (const w of S.authors) w.p = project(w);
    g.lineWidth = 0.6;
    for (const c of S.changes) {
      if (!c.p.k) continue;
      const now = c.s === step, mine = sel && ((sel.kind === 'author' && sel.id === c.a) || (sel.kind === 'change' && sel.id === c.i) || (sel.kind === 'node' && c.f.includes(sel.id)));
      g.strokeStyle = now ? dim(NOW, 0.4 * c.on) : mine ? dim(WHO, 0.35) : dim(WHO, (sel ? 0.025 : 0.055) * c.on);
      g.beginPath();
      for (const f of c.f) { const n = at.get(f); if (n && n.p.k) { g.moveTo(c.p.sx, c.p.sy); g.lineTo(n.p.sx, n.p.sy); } }
      g.stroke();
    }
  }

  // Branches, far to near.
  const seg = [];
  for (const n of nodes) {
    const from = n.id ? at.get(n.parent) ?? n : { p: project({ x: 0, y: 0, z: 0 }) };
    if (n.p.k && from.p.k) seg.push([n, from.p]);
  }
  seg.sort((a, b) => b[0].p.d + b[1].d - a[0].p.d - a[1].d);
  for (const [n, q] of seg) {
    const lit = hot.has(n.id), a = fog(n.p.d) * n.on, picked = sel?.kind === 'node' && sel.id === n.id;
    const w = wide(n) * (n.p.k + q.k) / 2;
    g.strokeStyle = dim(lit || picked ? NOW : TREE, a * (n.dir ? 0.95 : 0.5));
    g.lineWidth = n.dir ? Math.max(0.8, w) : Math.max(0.5, Math.min(w, 2));
    g.beginPath(); g.moveTo(q.sx, q.sy); g.lineTo(n.p.sx, n.p.sy); g.stroke();
    if (!n.dir) {
      const r = Math.max(lit ? 2 : 1.1, Math.min(7, 0.0075 * n.p.k * 0.8 ** n.depth));
      g.fillStyle = dim(lit || picked ? NOW : '#e3dcff', a); g.beginPath(); g.arc(n.p.sx, n.p.sy, r, 0, 7); g.fill();
    }
    hits.push({ kind: 'node', id: n.id, x: n.p.sx, y: n.p.sy, d: n.p.d });
  }

  const labels = [];
  if (S) {
    const joel = S.authors.find((w) => data.authors[w.a].kind === 'human');
    for (const w of S.authors) {
      if (!w.p.k) continue;
      if (w !== joel) { g.strokeStyle = dim(JOEL, 0.4 * w.on); g.lineWidth = Math.max(0.6, 0.006 * Math.sqrt(w.n) * w.p.k * 0.5); g.beginPath(); g.moveTo(joel.p.sx, joel.p.sy); g.lineTo(w.p.sx, w.p.sy); g.stroke(); }
      labels.push({ text: data.authors[w.a].name, p: w.p, up: 12, big: true, color: w === joel ? JOEL : WHO, rank: 1e6 + w.n });
      hits.push({ kind: 'author', id: w.a, x: w.p.sx, y: w.p.sy, d: 0 });
    }
    for (const c of S.changes) {
      if (!c.p.k) continue;
      const now = c.s === step;
      g.fillStyle = now ? NOW : dim(WHO, 0.8 * c.on); g.beginPath(); g.arc(c.p.sx, c.p.sy, Math.max(1.1, 0.008 * c.p.k) * (now ? 1.5 : 1), 0, 7); g.fill();
      hits.push({ kind: 'change', id: c.i, x: c.p.sx, y: c.p.sy, d: 1 });
    }
    for (const w of S.authors) if (w.p.k) { g.fillStyle = w === joel ? JOEL : WHO; g.beginPath(); g.arc(w.p.sx, w.p.sy, Math.max(3, 0.02 * w.p.k), 0, 7); g.fill(); }
  }

  // Names: the biggest first, and only where there is room.
  for (const n of nodes) {
    if (!n.id || !n.p.k || n.on < 0.5) continue;
    const long = n.p.k * H.knobs.ratio ** (n.depth - 1);     // how long its branch is on screen
    if (sel?.kind === 'node' && sel.id === n.id) labels.push({ text: n.name, p: n.p, up: 8, color: NOW, rank: 1e9 });
    else if (n.dir ? long > 70 : long > 260) labels.push({ text: n.name, p: n.p, up: 7, color: '#eef0ff', rank: n.files + (n.dir ? 1 : 0), a: fog(n.p.d) });
  }
  labels.sort((a, b) => b.rank - a.rank);
  const used = []; g.textAlign = 'center'; g.lineJoin = 'round';
  for (const l of labels) {
    g.font = `${l.big ? '600 13px' : '12px'} system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
    const w = g.measureText(l.text).width / 2 + 4, x = l.p.sx, y = l.p.sy - l.up;
    if (x < w || x > W - w || y < 14 || y > Ht - 80) continue;
    if (used.some((u) => Math.abs(u[0] - x) < u[2] + w && Math.abs(u[1] - y) < 15)) continue;
    used.push([x, y, w]);
    g.globalAlpha = l.a ?? 1; g.strokeStyle = 'rgba(0,1,3,0.85)'; g.lineWidth = 4; g.strokeText(l.text, x, y); g.fillStyle = l.color; g.fillText(l.text, x, y); g.globalAlpha = 1;
  }

  const L = H.layout(step), root = L.get(0);
  $('nf').textContent = root.files; $('nd').textContent = L.size - 1 - root.files; $('nc').textContent = H.count[step];
  $('date').textContent = data.steps[step].d;
  if (document.activeElement !== $('scrub') || playing) $('scrub').value = t;
}

const plural = (n, one, many = one + 's') => `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
function step1(n) {                             // a button that picks a node and flies to it
  const b = document.createElement('button'); b.type = 'button'; b.textContent = n.name;
  b.onclick = () => { sel = { kind: 'node', id: n.id }; flyTo(n); popover(); sync(); };
  return b;
}
function popover() {
  const box = $('popb'); box.replaceChildren(); $('pop').hidden = !sel;
  if (!sel) return;
  const step = Math.round(t), put = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; box.append(e); return e; };
  const tally = (list) => { const m = new Map(); for (const c of list) m.set(c.a, (m.get(c.a) ?? 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).map(([a, n]) => `${data.authors[a].name} ${n}`).join(' · '); };
  const past = data.changes.filter((c) => c.s <= step);
  if (sel.kind === 'node') {
    const L = H.layout(step), n = L.get(sel.id);
    if (!n) { sel = null; $('pop').hidden = true; return; }
    put('p', n.id ? (n.dir ? 'Folder' : 'File') : 'The whole project', 'kind'); put('h2', n.name);
    if (n.id) {                                   // the way back to the trunk, a button for each level
      const way = put('nav', '', 'way'); way.setAttribute('aria-label', 'Path');
      for (let q = L.get(n.parent), list = []; ; q = L.get(q.parent)) { list.unshift(q); if (!q.id) { for (const s of list) way.append(step1(s)); break; } }
    }
    if (n.dir) { put('p', `${plural(n.files, 'file')} · ${plural(n.loc, 'line')} of text`); }
    else put('p', n.lines < 0 ? 'A picture, video or other binary file' : plural(n.lines, 'line'));
    const inside = new Set(); (function walk(q) { if (q.dir) q.kids.forEach(walk); else inside.add(q.id); })(n);
    const hit = past.filter((c) => c.f.some((f) => inside.has(f)));
    put('p', `Here since ${data.steps[H.born.get(n.id)].d} · ${plural(hit.length, 'change')}`);
    if (hit.length) put('p', tally(hit));
    const b = put('button', 'Fly here', 'vz-act'); b.onclick = () => flyTo(n);
    if (n.dir) {                                  // everything inside, folders and most files first
      const rows = put('div', '', 'rows');
      for (const k of [...n.kids].sort((p, q) => q.dir - p.dir || q.files - p.files || (p.name < q.name ? -1 : 1))) { const r = step1(k); const c = document.createElement('span'); c.textContent = k.dir ? plural(k.files, 'file') : ''; r.append(c); rows.append(r); }
    }
    $('pop').scrollTop = 0;
  } else if (sel.kind === 'author') {
    const a = data.authors[sel.id], mine = past.filter((c) => c.a === sel.id), files = new Set(mine.flatMap((c) => c.f));
    put('p', a.kind === 'human' ? 'Person' : 'Agent team', 'kind'); put('h2', a.name);
    if (a.kind === 'human') put('p', `Directs ${plural(new Set(past.filter((c) => c.a !== sel.id).map((c) => c.a)).size, 'team')}, which made ${plural(past.length - mine.length, 'change')}.`);
    put('p', `${plural(mine.length, 'change')}${a.kind === 'human' ? ' made directly' : ''}, touching ${plural(files.size, 'file')}`);
  } else {
    const c = data.changes[sel.id];
    put('p', 'Change', 'kind'); put('h2', `${data.authors[c.a].name}, ${data.steps[c.s].d}`); put('p', `Touched ${plural(c.n, 'file')}.`);
  }
}

function flyTo(n) {
  const size = n.dir ? H.knobs.ratio ** n.depth : H.knobs.ratio ** (n.depth - 1);
  fly = { from: { ...cam }, to: { ...cam, x: n.x, y: n.y, z: n.z, dist: Math.max(0.03, size * (n.id ? 3.4 : 4.6)) }, t0: performance.now() };
  if (!n.id) fly.to = { ...HOME };
  dirty = true;
}
function pick(x, y) {
  let best = null, score = 22;
  for (const h of hits) {
    const q = Math.hypot(h.x - x, h.y - y) + (h.kind === 'author' ? -8 : 0);
    if (q < score) { score = q; best = h; }
  }
  return best && { kind: best.kind, id: best.id };
}

// Gestures: one finger turns, two pinch and pan, the wheel zooms.
const fingers = new Map(); let moved = 0, tapAt = 0, tapTimer = 0;
const zoom = (k) => { cam.dist = Math.max(0.03, Math.min(14, cam.dist * k)); fly = null; dirty = true; };
const pan = (dx, dy) => { const k = cam.dist / F; cam.x -= dx * k * Math.cos(cam.yaw); cam.z += dx * k * Math.sin(cam.yaw); cam.y += dy * k; };
cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); if (!fingers.size) moved = 0; else moved = 99; fingers.set(e.pointerId, [e.clientX, e.clientY]); idle = Infinity; });
cv.addEventListener('pointermove', (e) => {
  const p = fingers.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy);
  if (fingers.size === 1) {
    if (moved > 5) { fly = null; if (e.shiftKey) pan(dx, dy); else { cam.yaw += dx * 0.006; cam.pitch = Math.max(-0.3, Math.min(1.5, cam.pitch + dy * 0.006)); } }
    p[0] = e.clientX; p[1] = e.clientY;
  } else {
    const o = [...fingers].find(([id]) => id !== e.pointerId)[1], was = Math.hypot(p[0] - o[0], p[1] - o[1]);
    p[0] = e.clientX; p[1] = e.clientY;
    zoom(was / Math.max(1, Math.hypot(p[0] - o[0], p[1] - o[1]))); pan(dx / 2, dy / 2);
  }
  dirty = true;
});
const lift = (e) => {
  if (!fingers.delete(e.pointerId)) return;
  if (!fingers.size) idle = performance.now();
  if (e.type !== 'pointerup' || moved > 8 || fingers.size) return;
  const got = pick(e.clientX, e.clientY), now = performance.now();
  if (now - tapAt < 320) { clearTimeout(tapTimer); tapAt = 0; if (got?.kind === 'node') flyTo(H.layout(Math.round(t)).get(got.id) ?? { id: 0 }); else flyTo({ id: 0 }); return; }
  tapAt = now; sel = got; document.body.classList.remove('walk'); popover(); dirty = true;
};
cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
cv.addEventListener('wheel', (e) => { e.preventDefault(); idle = performance.now(); zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });

const setPlay = (on) => { until = null; if (on && t >= H.last) t = 0; playing = on; $('play').textContent = on ? '❚❚' : '▶'; $('play').setAttribute('aria-label', on ? 'Pause' : 'Play'); if (!on) { t = Math.round(t); popover(); } dirty = true; };
$('play').onclick = () => setPlay(!playing);
$('scrub').max = H.last;
$('scrub').oninput = (e) => { if (playing) setPlay(false); t = +e.target.value; dirty = true; };
$('scrub').onchange = () => { t = Math.round(t); popover(); dirty = true; };
$('reset').onclick = () => go({ view: 'whole' });
$('popx').onclick = () => { sel = null; popover(); dirty = true; };
addEventListener('keydown', (e) => {
  if (/^(INPUT|BUTTON|SUMMARY)$/.test(e.target.tagName) && e.key !== 'Escape') return;
  if (e.key === ' ') { e.preventDefault(); setPlay(!playing); }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { setPlay(false); t = Math.max(0, Math.min(H.last, t + (e.key === 'ArrowRight' ? 1 : -1))); popover(); dirty = true; }
  if (e.key === 'Escape') { sel = null; popover(); dirty = true; }
});
function knobs() {
  for (const k of ['ratio', 'angle', 'trunk']) $(k).value = H.knobs[k];
  $('oratio').textContent = `${Math.round(H.knobs.ratio * 100)}%`; $('oangle').textContent = `${H.knobs.angle}°`; $('otrunk').textContent = H.knobs.trunk.toFixed(2);
}
for (const k of ['ratio', 'angle', 'trunk']) $(k).oninput = (e) => { H.set({ [k]: +e.target.value }); knobs(); dirty = true; };
$('loc').onchange = (e) => { H.set({ by: e.target.checked ? 'lines' : 'files' }); dirty = true; };
$('who').checked = who; $('who').onchange = (e) => { who = e.target.checked; sel = null; popover(); dirty = true; };

// Totals, counted once.
H.count = []; H.maxFiles = 1; H.maxLoc = 1;
H.snaps.forEach((S, n) => {
  H.count[n] = (H.count[n - 1] ?? 0) + H.changesAt[n].length;
  let f = 0, l = 0; for (const q of S.values()) if (q.lines !== null) { f++; l += Math.max(0, q.lines); }
  H.maxFiles = Math.max(H.maxFiles, f); H.maxLoc = Math.max(H.maxLoc, l);
});
$('repo').textContent = data.name; $('stamp').textContent = `#DataArts > #CodeTrees · ${data.to}`;

// Every view has an address: #view=<name>&at=x,y,z,distance,yaw,pitch&sel=<thing>&step=<n>.
// Names never change. A thing is n<node>, t-<team> or c<change>.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const find = (path) => { let id = 0; for (const p of path) { id = [...H.snaps[H.last].values()].find((n) => n.parent === id && n.name === p)?.id; if (id === undefined) return null; } return id; };
const node = (...path) => { const id = find(path); return id === null ? null : { kind: 'node', id }; };
const topTeam = () => { const m = data.changes.reduce((q, c) => { if (data.authors[c.a].kind === 'agents') q[c.a] = (q[c.a] ?? 0) + 1; return q; }, {}); return { kind: 'author', id: +Object.keys(m).sort((x, y) => m[y] - m[x])[0] }; };
const VIEWS = {
  whole: { title: 'The whole tree', line: 'Today, with everyone who worked on it' },
  'walk-1': { title: '1 · A folder', line: 'projects, the thickest branch', who: false, sel: () => node('projects'), note: 'Each branch is a folder. This one, projects, is the thickest because it holds the most files.' },
  'walk-2': { title: '2 · A file', line: 'index.html, the home page', who: false, sel: () => node('index.html'), note: 'Each dot at a tip is a file. This one is the home page.' },
  'walk-3': { title: '3 · A team', line: 'The team with the most changes', sel: topTeam, note: 'Each named blue dot is a team of agents. The small dots around it are its changes, and threads run from each change to the files it touched.' },
  'walk-4': { title: '4 · The whole chain', line: 'Joel, teams, changes, files', note: 'Joel directs the teams, the teams make the changes, and the changes shape the files. Press play to watch it grow.' },
  'first-day': { title: 'The first day', line: 'Oct 11: 26 files or so, from one team', step: 0 },
  'branch-falls': { title: 'A branch falls', line: '77 files and folders leave at once', step: 119, play: 121 },
  'folder-moves': { title: 'Files move house', line: 'Ten files glide to a new folder', step: 176, play: 178 },
};
let view = 'whole', home = null;
const code = (s) => s && (s.kind === 'node' ? `n${s.id}` : s.kind === 'change' ? `c${s.id}` : `t-${slug(data.authors[s.id].name)}`);
function thing(v) {
  if (/^n\d+$/.test(v) && H.born.has(+v.slice(1))) return { kind: 'node', id: +v.slice(1) };
  if (/^c\d+$/.test(v) && data.changes[+v.slice(1)]) return { kind: 'change', id: +v.slice(1) };
  const id = data.authors.findIndex((a) => `t-${slug(a.name)}` === v);
  return id < 0 ? null : { kind: 'author', id };
}
const spec = { views: Object.keys(VIEWS), at: [[-3, 3], [-3, 3], [-3, 3], [0.03, 14], [-1e4, 1e4], [-0.3, 1.5]], sel: (v) => thing(v) !== null, keys: { step: { min: 0, max: H.last } } };
const getState = () => {
  const c = ['x', 'y', 'z', 'dist', 'yaw', 'pitch'].map((k) => cam[k]), s = { view, keys: { step: Math.round(t) } };
  if (home && c.some((v, i) => Math.abs(v - home[i]) > 0.01)) s.at = c;
  if (sel) s.sel = code(sel);
  return s;
};
const sync = keepAddress(getState);
function go(s) {
  const v = VIEWS[s.view]; view = s.view; setPlay(false); until = null; fly = null;
  t = Math.round(s.keys?.step ?? v.step ?? H.last); who = v.who ?? true; $('who').checked = who;
  Object.assign(cam, HOME); home = ['x', 'y', 'z', 'dist', 'yaw', 'pitch'].map((k) => cam[k]);
  if (s.at) [cam.x, cam.y, cam.z, cam.dist, cam.yaw, cam.pitch] = s.at;
  sel = s.sel ? thing(s.sel) : v.sel ? v.sel() : null;
  if (sel?.kind === 'node' && !H.snaps[Math.round(t)].has(sel.id)) sel = null;
  if (v.play && !s.at && !s.keys) { setPlay(true); until = v.play; }
  $('note').hidden = !v.note; document.body.classList.toggle('walk', !!v.note); $('newto').hidden = !!v.note; $('notet').textContent = v.note ?? ''; $('back').disabled = view === 'walk-1'; $('next').textContent = view === 'walk-4' ? 'Done' : 'Next';
  popover(); idle = performance.now(); dirty = true; sync();
}
const hop = (d) => { const n = +view.slice(5) + d; go({ view: n > 4 ? 'whole' : `walk-${n}` }); };
$('newto').onclick = () => go({ view: 'walk-1' }); $('back').onclick = () => hop(-1); $('next').onclick = () => hop(1);
const entry = (name) => ({ name, title: VIEWS[name].title, line: VIEWS[name].line });
{ const S = H.snaps[0]; VIEWS['first-day'].line = `${data.steps[0].d}: ${[...S.values()].filter((n) => n.lines !== null).length} files, one change`; }
viewsMenu($('views'), { getState, groups: [
  { label: 'How to read this tree', views: ['walk-1', 'walk-2', 'walk-3', 'walk-4'].map(entry) },
  { label: 'Moments', views: ['whole', 'first-day', 'branch-falls', 'folder-moves'].map(entry) }] });
const nameOf = (s) => (s.kind === 'node' ? [...H.snaps].reverse().find((q) => q.has(s.id)).get(s.id).name : s.kind === 'author' ? data.authors[s.id].name : 'one change');
sharePanel($('share'), { piece: 'codetrees-viz', title: 'Code Trees', text: `How ${data.name} grew, as a 3D tree.`, getState,
  describe: (s) => `${VIEWS[s.view].title} · ${data.steps[s.keys.step].d}${s.sel ? ` · ${nameOf(thing(s.sel))} selected` : ''}` });
if (!/(^|\.)joelisjoel\.org$|^127\.|^localhost$/.test(location.hostname)) $('share').hidden = true;   // a private preview has no link worth sharing
followAddress(spec, go);
knobs(); resize(); addEventListener('resize', resize); $('load').hidden = true;
go(readView(location.hash, spec));
cv.addEventListener('pointerup', sync); cv.addEventListener('wheel', sync); $('scrub').addEventListener('change', sync);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (playing) { t = Math.min(H.last, t + dt * (until === null ? RATE : 0.6)); dirty = true; if (until !== null && t >= until) { t = until; until = null; setPlay(false); sync(); } else if (t >= H.last) { setPlay(false); sync(); } }
  if (fly) {
    const f = still ? 1 : Math.min(1, (now - fly.t0) / 900), k = f * f * (3 - 2 * f);
    for (const q of ['x', 'y', 'z', 'yaw', 'pitch']) cam[q] = fly.from[q] + (fly.to[q] - fly.from[q]) * k;
    cam.dist = fly.from.dist * (fly.to.dist / fly.from.dist) ** k; dirty = true; if (f === 1) fly = null;
  } else if (!still && (playing || now - idle > 3000) && !sel && !fingers.size) { cam.yaw += dt * 0.1; dirty = true; }
  if (dirty) { dirty = false; draw(); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.codetree = { H, cam, frame(d) { cx = W / 2; cy = Ht / 2; F = Math.min(W, Ht * 1.5); cam.dist = d; cam.y = 1.25; who = true; dirty = true; }, seek(v) { t = v; dirty = true; }, pick, get hits() { return hits; } };   // for tests and the film
