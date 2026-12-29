import { fieldEnd } from '../../src/fieldend.js';
import { day } from '../../src/series.js';
const A = await (await fetch('../data/answer.json', { cache: 'no-store' })).json();   // chapter 6 reads the record saved on Dec 28
export default fieldEnd({ kicker: 'P vs NP: a guided tour · Chapter 6 of 6', title: 'What would answer it?', record: day(A.copies.at(-1).at) });
