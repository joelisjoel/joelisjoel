// Chapter 5, "Each side's best shot": each line of attack lit where its claims stand on the tug of war field (record of Dec 12).
// Which claims belong to a line: data/field_1212.json `ideas` (pipeline/tug_ideas.py). In play, counted plainly = open, or a result (a proof, or a few answered questions) with any open claim above it
// (RESEARCH.md F9.7; at least, because the rows are rounded). front = on the field or in the end zone; back = in the stands, under a weaker open claim. Statuses corrected Dec 29 (tour/AUDIT.md).
import { F, C } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
const FRONT = new Set(['field', 'endzone', 'parked']), front = x => FRONT.has(x.fcat), back = x => x.fcat === 'stands' && x.fv > 0, live = x => front(x) || back(x);
export const line = (key, s, name) => { const u = F.D.ideas[key].map(k => F.S[s][k]), play = u.filter(live); return { key, s, name, u, set: new Set(u), n: u.length, play, front: u.filter(front), back: u.filter(back), out: u.filter(x => !live(x)), gone: u.filter(x => x.fcat === 'withdrawn'), col: F.COL[s] }; };
export const WIL = line('williams', '1', 'Williams’ method'), DIR = line('direct', '1', 'Direct attack'), ALG = line('alg', '1', 'Algebra first'), PCX = line('pcx', '1', 'No short proofs'),
  META = line('meta', '1', 'How hard is hardness?'), GCT = line('gct', '1', 'Geometric complexity'), FAST = line('fastalg', '-1', 'A faster algorithm'), EXI = line('exist', '-1', 'It exists, unfound');
export const RED = { x: 1150, y: 556, z: 1.2 }, BLUE = { x: 770, y: 556, z: 1.2 };   // one side whole, top to bottom, its stands included
if ([WIL.play.length, DIR.play.length, DIR.back.length, FAST.play.length, EXI.play.length].join() !== '2736,1937,1316,898,0') throw new Error('F9.7: the plain counts have moved; rewrite b2, b4, c1 and c2');
if (GCT.n) throw new Error('geometric complexity theory has claims now: rewrite b7');
