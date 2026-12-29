// Chapter 5, "Each side's best shot": each line of attack lit where its claims stand on the tug of war field (record of Dec 12).
// Which claims belong to a line: data/field_1212.json `ideas` (pipeline/tug_ideas.py). In play = open, or proved and resting under an open claim.
import { F, C } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
const PLAY = new Set(['field', 'endzone', 'parked']);
export const line = (key, s, name) => { const u = F.D.ideas[key].map(k => F.S[s][k]), play = u.filter(x => PLAY.has(x.fcat)); return { key, s, name, u, set: new Set(u), n: u.length, play, out: u.filter(x => !PLAY.has(x.fcat)), gone: u.filter(x => x.fcat === 'withdrawn'), col: F.COL[s] }; };
export const WIL = line('williams', '1', 'Williams’ method'), DIR = line('direct', '1', 'Direct attack'), ALG = line('alg', '1', 'Algebra first'), PCX = line('pcx', '1', 'No short proofs'),
  META = line('meta', '1', 'How hard is hardness?'), GCT = line('gct', '1', 'Geometric complexity'), FAST = line('fastalg', '-1', 'A faster algorithm'), EXI = line('exist', '-1', 'It exists, unfound');
export const RED = { x: 1150, y: 556, z: 1.2 }, BLUE = { x: 770, y: 556, z: 1.2 };   // one side whole, top to bottom, its stands included
if (GCT.n) throw new Error('geometric complexity theory has claims now: rewrite b7');
