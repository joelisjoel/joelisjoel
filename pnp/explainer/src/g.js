// Drawing kit shared by every scene (from video/pi; for this film the neon cores are off, so lines and text print flat).
import { W, H, C, FONT, GLOW } from './tokens.js';
import { clamp } from './ease.js';

export class G {
  constructor(ctx) { this.ctx = ctx; this.W = W; this.H = H; this.C = C; }

  clear(color = C.bg) { const c = this.ctx; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = color; c.fillRect(0, 0, W, H); c.restore(); }

  // Run fn with save/restore.
  with(fn) { this.ctx.save(); try { fn(this.ctx); } finally { this.ctx.restore(); } }

  // --- glow core: draw a path twice — wide colored halo, then thin bright core.
  _stroke(path, color, width, glow, alpha = 1) {
    const c = this.ctx;
    c.save();
    c.globalAlpha *= alpha;
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.shadowColor = color; c.shadowBlur = glow;
    c.strokeStyle = color; c.lineWidth = width;
    path(c); c.stroke();
    c.restore();
  }

  line(x1, y1, x2, y2, { color = C.cyan, width = 3, glow = GLOW.m, alpha = 1 } = {}) {
    this._stroke(c => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); }, color, width, glow, alpha);
  }

  // pts: [[x,y],...]. progress 0..1 draws only the first part of the path (for "tracing").
  path(pts, { color = C.cyan, width = 3, glow = GLOW.m, alpha = 1, closed = false, progress = 1, fill = null } = {}) {
    if (pts.length < 2) return;
    const all = closed ? [...pts, pts[0]] : pts;
    const seglen = []; let total = 0;
    for (let i = 1; i < all.length; i++) { const d = Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]); seglen.push(d); total += d; }
    const want = total * clamp(progress);
    if (fill && progress >= 1) this.with(c => { c.globalAlpha *= alpha; c.fillStyle = fill; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); });
    this._stroke(c => {
      c.beginPath(); c.moveTo(all[0][0], all[0][1]);
      let acc = 0;
      for (let i = 1; i < all.length; i++) {
        if (acc + seglen[i - 1] <= want) { c.lineTo(all[i][0], all[i][1]); acc += seglen[i - 1]; }
        else { const f = (want - acc) / seglen[i - 1]; c.lineTo(all[i - 1][0] + (all[i][0] - all[i - 1][0]) * f, all[i - 1][1] + (all[i][1] - all[i - 1][1]) * f); break; }
      }
    }, color, width, glow, alpha);
  }

  circle(x, y, r, { color = C.cyan, width = 3, glow = GLOW.m, alpha = 1, start = -Math.PI / 2, progress = 1, fill = null } = {}) {
    if (fill) this.with(c => { c.globalAlpha *= alpha; c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); });
    this._stroke(c => { c.beginPath(); c.arc(x, y, r, start, start + Math.PI * 2 * clamp(progress)); }, color, width, glow, alpha);
  }

  // Filled glowing dot.
  dot(x, y, r = 5, { color = C.cyan, glow = GLOW.s, alpha = 1 } = {}) {
    const c = this.ctx; c.save(); c.globalAlpha *= alpha; c.shadowColor = color; c.shadowBlur = glow; c.fillStyle = color;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
  }

  // Vertices of a regular n-gon. Circumradius R, first vertex at angle rot.
  polygonPts(n, cx, cy, R, rot = -Math.PI / 2) {
    const pts = [];
    for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    return pts;
  }

  rect(x, y, w, h, opts = {}) { this.path([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...opts, closed: true }); }

  // Neon text. font: 'title' | 'mono'. Returns measured width.
  text(str, x, y, { size = 48, font = 'mono', weight = 400, color = C.cyan, glow = 0, align = 'center', baseline = 'middle', alpha = 1, spacing = 0 } = {}) {
    const c = this.ctx; c.save();
    c.globalAlpha *= alpha;
    c.font = `${weight} ${size}px ${FONT[font] || font}`;
    c.textAlign = align; c.textBaseline = baseline;
    if (spacing) c.letterSpacing = `${spacing}px`;
    c.shadowColor = color; c.shadowBlur = glow; c.fillStyle = color;
    c.fillText(str, x, y);
    const w = c.measureText(str).width; c.restore(); return w;
  }

  measure(str, { size = 48, font = 'mono', weight = 400, spacing = 0 } = {}) {
    const c = this.ctx; c.save(); c.font = `${weight} ${size}px ${FONT[font] || font}`; if (spacing) c.letterSpacing = `${spacing}px`;
    const w = c.measureText(str).width; c.restore(); return w;
  }

  // Typewriter: reveal `str` over progress p with a blinking block cursor.
  type(str, x, y, p, opts = {}) {
    const n = Math.floor(str.length * clamp(p));
    const shown = str.slice(0, n);
    const align = opts.align || 'center';
    const full = this.measure(str, opts);
    const left = align === 'center' ? x - full / 2 : align === 'right' ? x - full : x;
    const w = this.text(shown, left, y, { ...opts, align: 'left' });
    if (p < 1) { const s = opts.size || 48; this.with(c => { c.fillStyle = opts.color || C.cyan; c.globalAlpha = 0.8; c.fillRect(left + w + 4, y - s * 0.45, s * 0.5, s * 0.9); }); }
  }

  // The TRON floor: perspective grid receding to a horizon. scroll = seconds (moves toward camera).
  floor(scroll = 0, { horizon = H * 0.55, color = C.grid, alpha = 1, spacing = 120 } = {}) {
    const c = this.ctx; c.save(); c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = 1.5; c.shadowColor = C.blue; c.shadowBlur = 6;
    const vx = W / 2;
    for (let i = -24; i <= 24; i++) { c.beginPath(); c.moveTo(vx + i * 12, horizon); c.lineTo(vx + i * spacing * 2.2, H + 40); c.stroke(); }
    const off = (scroll * 0.6) % 1;
    for (let k = 0; k < 18; k++) { const z = (k + 1 - off); const y = horizon + (H - horizon) * (1 / (z * 0.45 + 0.0001)) * 0.45; if (y > H + 5 || y < horizon) continue; c.globalAlpha = alpha * clamp((y - horizon) / (H - horizon) * 2); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.restore();
    this.line(0, horizon, W, horizon, { color: C.blue, width: 2, glow: GLOW.l, alpha: 0.8 * alpha });
  }

  // Flat blueprint grid (for graphs and diagrams).
  grid({ step = 60, color = C.grid, alpha = 1, ox = 0, oy = 0 } = {}) {
    const c = this.ctx; c.save(); c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = 1;
    c.beginPath();
    for (let x = ((ox % step) + step) % step; x < W; x += step) { c.moveTo(x, 0); c.lineTo(x, H); }
    for (let y = ((oy % step) + step) % step; y < H; y += step) { c.moveTo(0, y); c.lineTo(W, y); }
    c.stroke(); c.restore();
  }

  // Thin framed panel with corner brackets (HUD look).
  panel(x, y, w, h, { color = C.cyan, alpha = 1, fill = 'rgba(0,20,30,0.55)' } = {}) {
    this.with(c => { c.globalAlpha *= alpha; c.fillStyle = fill; c.fillRect(x, y, w, h); });
    this.rect(x, y, w, h, { color, width: 1.5, glow: GLOW.s, alpha: alpha * 0.5 });
    const k = 22;
    for (const [px, py, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]])
      this.path([[px + dx * k, py], [px, py], [px, py + dy * k]], { color, width: 3, glow: GLOW.m, alpha });
  }

  // Horizontal light-cycle streak (a glowing bar with a bright head) — handy for energy/transitions.
  streak(y, p, { color = C.cyan, len = 500, width = 4 } = {}) {
    const x = -len + (W + 2 * len) * p;
    this.line(x - len, y, x, y, { color, width, glow: GLOW.l, alpha: 0.9 });
    this.dot(x, y, width * 1.6, { color: C.ice, glow: GLOW.l });
  }
}
