// Every word the video draws, measured: is it inside title-safe (x 96-1824, y 54-1026), clear of the credit in the
// lower right, and, for scene text, clear of the caption while one shows?   V=v2 node tools/safe_text.mjs [--step 0.5]
import { startServer, launch, openPlayer, args } from './serve.mjs';
const a = args(), step = +(a.step ?? 0.5);
const { server, base } = await startServer(), browser = await launch();
const { page, errors } = await openPlayer(browser, base, { chapter: null });
const out = await page.evaluate(async ({ step }) => {
  const P = CanvasRenderingContext2D.prototype, fill = P.fillText, main = document.getElementById('c'); let now = [];
  P.fillText = function (str, x, y, ...r) {
    if (this.canvas === main && String(str).trim()) { const m = this.measureText(str), t = this.getTransform(), al = this.globalAlpha;
      const pt = (px, py) => [t.a * px + t.c * py + t.e, t.b * px + t.d * py + t.f];
      const c = [pt(x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent), pt(x + m.actualBoundingBoxRight, y - m.actualBoundingBoxAscent), pt(x - m.actualBoundingBoxLeft, y + m.actualBoundingBoxDescent), pt(x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent)];
      const X = c.map(p => p[0]), Y = c.map(p => p[1]); if (al > 0.2) now.push({ s: String(str), x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y) }); }
    return fill.call(this, str, x, y, ...r); };
  const hit = {}, rows = {}; const add = (k, s, T, b) => { const id = k + '|' + s; (hit[id] ??= { k, s, t: T, n: 0, b }).n++; };
  const over = (p, q) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
  for (let T = 0.7; T < player.total; T += step) { now = []; player.renderAt(T);
    const shot = player.shots.find(s => T >= s.start && T < s.start + s.dur), m = now.find(b => b.s.includes('@joelisjoel')); if (!m) add('no credit', '', T, {});
    const li = shot?.line, cap = li && li.text && T - li.start <= li.speech + 0.25;
    const mi = now.indexOf(m); let nc = 0; if (cap) for (let i = mi - 1; i >= 0 && Math.abs((now[i].x0 + now[i].x1) / 2 - 960) < 12 && now[i].y0 > 800 && li.text.includes(now[i].s); i--) nc++;
    if (cap) rows[nc] = (rows[nc] || 0) + 1; const caps = now.slice(mi - nc, mi);
    now.forEach((b, i) => { const r = Object.fromEntries(Object.entries(b).filter(([k]) => k !== 's').map(([k, v]) => [k, Math.round(v)]));
      if (b.x0 < 95 || b.x1 > 1825 || b.y0 < 53 || b.y1 > 1027) add('outside', b.s, T, r);
      if (b !== m && m && over({ x0: m.x0 - 16, x1: m.x1, y0: m.y0 - 6, y1: m.y1 + 6 }, b)) add('on the credit', b.s, T, r);
      if (i < mi - nc && caps.some(c => over(b, c))) add('under a caption', b.s, T, r); }); }
  return { hit: Object.values(hit), rows };
}, { step });
console.log(process.env.V, 'caption rows (samples):', JSON.stringify(out.rows), out.hit.length ? '' : 'all text is clear');
for (const h of out.hit) console.log(`  ${h.k.padEnd(15)} ${h.t.toFixed(1)}s x${h.n}  "${h.s.slice(0, 60)}"  x ${h.b.x0}-${h.b.x1} y ${h.b.y0}-${h.b.y1}`);
if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exitCode = 1; }
await browser.close(); server.close();
