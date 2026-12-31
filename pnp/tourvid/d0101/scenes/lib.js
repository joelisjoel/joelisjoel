// Jan 1: where the year's news touches the map. data/d0101.json (pipeline/daily_year.py); outside facts from tour/RESEARCH.md.
import { D, F, C, W, H, plate, head, mono, say, small, SMALL, NOTRUTH, ring, leader, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const NE = F.S['1'], get = m => { const u = NE[m.k]; if (u.fcat !== m.cat) throw new Error('the field and the data disagree: ' + m.id); return u; }, group = m => new Set([get(m), ...m.deps.map(k => NE[k])]);
export const ROAD = get(D.road), STEP = get(D.step), OTHER = get(D.other), ALG = get(D.alg), FREGE = get(D.frege), MCSP = get(D.mcsp);
export const GROAD = group(D.road), GOTHER = group(D.other), GALG = group(D.alg), GMS = new Set([...group(D.frege), ...group(D.mcsp)]);   // a question and the claims directly under it
const view = (u, sx, sy, z) => ({ x: u.x + (W / 2 - sx) / z, y: u.y + (H / 2 - sy) / z, z });   // the camera that puts a claim at (sx, sy)
export const CR = view(ROAD, 430, 500, 3), CA = view(ALG, 700, 200, 2.6), CM = { ...view(FREGE, 800, 200, 3.4), x: (FREGE.x + MCSP.x) / 2 };
// The year on one line, to scale, under the field when it stands back
const Y0 = Date.UTC(2026, 0, 1), Y1 = Date.UTC(2027, 0, 1); export const AX = { x0: 230, x1: 1690, y: 664 };
export const day = iso => lerp(AX.x0, AX.x1, (Date.parse(iso + 'T00:00:00Z') - Y0) / (Y1 - Y0));
export const TCQ = get(D.tc0), GTC = group(D.tc0), CT = view(TCQ, 740, 200, 2.6);
export const OCT = D.events.find(e => e[1] === 'SAT'), NOV = D.events.find(e => e[1] === 'VP ≠ VNP');
const MX = [...'JFMAMJJASOND'].map((m, i) => [m, day(`2026-${String(i + 1).padStart(2, '0')}-01`)]);
export function year(g, { k = 1, a = 1 } = {}) { const xe = lerp(AX.x0, AX.x1, k); g.line(AX.x0, AX.y, xe, AX.y, { color: C.fg, width: 5, glow: 0, alpha: a });
  MX.forEach(([m, x], i) => { if (x > xe) return; g.line(x, AX.y - 9, x, AX.y + 9, { color: '#7b8a84', width: 2, glow: 0, alpha: a }); mono(g, m, (x + (MX[i + 1]?.[1] ?? AX.x1)) / 2, AX.y + 34, { size: 26, alpha: a }); }); }
// A piece of news on the year line, joined to the claim it touches
export function news(g, ev, u, cam, words, { a = 1, left = false, join = 1 } = {}) { if (a <= 0) return; const x = day(ev[0]), y = AX.y - 26, [ux, uy] = F.at(u, cam);
  if (join > 0) { leader(g, [ux, uy], [x, y], { r: 20, a: a * join }); ring(g, u, cam, { r: 20, a: a * join }); }
  g.line(x, y, x, AX.y + 6, { color: C.amber, width: 7, glow: 0, alpha: a }); g.dot(x, y, 12, { color: C.amber, glow: 0, alpha: a });
  head(g, words, left ? x - 64 : x + 26, y - 8, 46, { align: left ? 'right' : 'left', color: C.amber, alpha: a }); }
// The field from further back, with its side names
export const far = (g, o = {}) => { F.draw(g, { cam: SMALL, a: { ...NOTRUTH, links: 0.6 }, boost: 1.4, ...o }); small(g); };
// Words beside a mark
export const tag = (g, x, y, big, sub, { a = 1, size = 50, align = 'left', color = C.fg } = {}) => { if (a <= 0) return; const w = Math.max(g.measure(big, { size, font: 'title', weight: 700 }), g.measure(sub, { size: 28, font: 'mono', weight: 700 })) + 40, x0 = align === 'left' ? x - 20 : align === 'right' ? x - w + 20 : x - w / 2;
  plate(g, x0, y - 40, w, 108, { a, fill: 'rgba(9,12,11,0.9)' }); head(g, big, x, y, size, { align, alpha: a, color }); mono(g, sub, x, y + 44, { size: 28, align, color: C.amber, alpha: a }); };
