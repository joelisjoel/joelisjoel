// Jan 1: what 2026 added up to. data/d0101.json (pipeline/daily_year.py); outside facts from tour/RESEARCH.md.
import { D, F, C, sides, plate, NOTRUTH, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
export const PT = { x: 160, y: 226, w: 1600, h: 452 };
export const back = (g, a = 0.34) => { F.draw(g, { a: { ...NOTRUTH, links: 0.3, all: a }, boost: 1.35 }); sides(g); };
export const board = (g, a = 1) => plate(g, PT.x, PT.y, PT.w, PT.h, { a: 0.92 * a });
const Y0 = Date.UTC(2026, 0, 1), Y1 = Date.UTC(2027, 0, 1); export const AX = { x0: 230, x1: 1690, y: 610 };
export const day = iso => lerp(AX.x0, AX.x1, (Date.parse(iso + 'T00:00:00Z') - Y0) / (Y1 - Y0));
export const EV = D.events.map(([d, name]) => ({ d, name, x: day(d) }));
