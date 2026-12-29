# How the voice says each person's name, and why

The rule since Dec 28: names are settled here, from a dictionary or a published pronunciation, then read back by Quality. They aren't
a question for Joel. Readings live in `scripts.py` (`SAY`) and reach the voice through each line's `say`.
"Published" means a source gives this name's sound. "Worked out" means no source does, so the reading follows the spelling rules of the
name's language; the person may say it differently, and a recording of them would settle it.

| Name | Reading | Basis | Source |
|---|---|---|---|
| Riemann | /ɹˈiːmɑːn/ REE-mahn | published | [Merriam-Webster](https://www.merriam-webster.com/dictionary/Riemann): ˈrē-ˌmän |
| Knuth | /kənˈuːθ/ kuh-NOOTH | published | [Wikipedia](https://en.wikipedia.org/wiki/Donald_Knuth): /kəˈnuːθ/ |
| Khachiyan | /kˌɑːtʃiˈjɑːn/ kah-chee-YAHN | published stress | [Wikipedia](https://en.wikipedia.org/wiki/Khachiyan): Хачия́н, stress on the last syllable |
| Mulmuley | /mˈʊlmʊleɪ/ MOOL-moo-lay | worked out | A Marathi surname, also written Mulmule. Its last letter is the vowel ए, /e/, never "ee" ([Marathi phonology](https://en.wikipedia.org/wiki/Marathi_phonology)) |
| Woeginger | /vˈɜːɡɪŋɚ/ VUR-ging-er | worked out | An Austrian surname, Wöginger: German W is v, oe is ö, the first g is hard |
| Agrawal | /ˈæɡɹəwɑːl/ AG-ruh-wahl | published stress | [Pronounce Names](https://pronouncenames.com/Agarwal) and [Ask Oracle](https://www.ask-oracle.com/baby-name/agrawal/) stress the first syllable but open it with "uh". At chapter 3's next cut: /ˈʌɡɹəwɑːl/ |
| Kayal | /kəjˈɑːl/ kuh-YAHL | worked out | Nearest to the Indian vowels; the studio's lexicon has the same note |
| Vardi, Sohoni, Milind, Levin, Gasarch, Gowers, Lipton | the voice's own reading | not sourced yet | Said the way English spelling suggests. Look each one up at its video's next cut |

**The bar for a reading** (the studio's quality rule, Dec 28): the person's own voice in a published recording, a dictionary entry for them, or the
name's usual reading in its language from a dictionary. A reading worked out from spelling isn't a source, and neither is a host's introduction.
Published videos stand as they are. At its next cut, a name with no source goes on screen as a credit and the voice says only the idea:

- chapter 5 (b4) and the review (b2): "Ketan Mulmuley" and "Milind Sohoni", unless a recording of them turns up first
- chapter 0 (b4): "Alpöge" is a guess that the studio is checking again. "Levent" has a source (Wiktionary's Turkish entry: stress on the last syllable)
- chapter 3: check every row marked "worked out" or "not sourced yet" the same way

Read back by Quality on Dec 28: "Riemann" passes, the same sounds as Merriam-Webster.

Heard back on Dec 28 from the finished lines (sherpa-onnx, which only writes words it knows): "Riemann" as "Remon" with the d of
"Generalized" run into it, and "Mulmuley" as "Mulmally" and "Momola". Neither shows a wrong sound; the recognizer has no such words.
