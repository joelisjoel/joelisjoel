import { endCard, day } from '../../src/series.js';
const A = await (await fetch('../data/answer.json', { cache: 'no-store' })).json();   // chapter 6 reads the record saved on Dec 28
export default endCard(6, { record: day(A.copies.at(-1).at), pull: false });
