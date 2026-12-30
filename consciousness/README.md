# History of Consciousness

The debate about machine consciousness, as a tree: what people claim, what each
claim rests on, who argued it, and who answered. A prototype.

- [`OUTLINE.md`](OUTLINE.md): the map, readable. Made from the data.
- `data/map.json`: the map (format `argument-map-1`). Made by `tools/build.py`.
- `tools/build.py`: where to edit. Then run `tools/check.py` (links, loops,
  sources) and `tools/outline.py`.

- `viz/`: the first drawing. Edit `template.html`, then run `tools/page.py`, which
  puts the data in and writes `index.html`; `tools/export_site.py <site repo>` writes
  the copy for joelisjoel.org. It turns the Riemann knowledge tree on
  its side so names stay readable on a phone: questions are the trunk, claims the
  branches, thinkers the tips.

## The format

| Part | What it is |
|---|---|
| Question | What we want to know. Sits under a broader question |
| Definition | One meaning of one word. A word used two ways gets two entries, linked by `not_the_same_as` |
| Claim | Something people disagree about. It answers a question (`yes`, `no`, or only `bears`), needs definitions, and can rest on other claims |
| Argument | Someone's case, dated and sourced. It supports or attacks claims, and can reply to another argument |
| Position | A stance someone holds on a claim beyond their own argument, such as a working assumption |
| Opinion | One poll or expert survey result. Never mixed with positions |
| Votes | Empty for now. Any combined score is worked out from positions, opinion and votes, never stored |

Authors lead to arguments, and arguments to claims, all dated by year, so the tree can be grown over time.

## What each mark shows

| Mark | What it shows |
|---|---|
| Trunk | The questions, in the map's order |
| Branch | A claim, placed under the first question it answers |
| Branch thickness | The arguments for and against the claim, replies left out |
| Green dot, red ring, violet dot | An argument for, an argument against, a reply |
| Thread | An argument to the claim it bears on. An argument that bears on several claims shows under each |
| Bar | A poll or expert survey figure, out of 100% |
| Number beside a name | How many of the map's arguments that person wrote or co-wrote |
| Amber | The thinker picked, and everything they argued |

Layout only: curves, spacing, glow, and the indent that puts a reply under what it answers.

## Not done yet

- **Full texts.** Most sources were checked from excerpts only. Each source
  says how it was checked; read the full text before anything is published.
- **Sapience**, as opposed to sentience: needs a definition from a source we have read.
- **Joscha Bach's machine consciousness hypothesis:** needs the talk's date or link.
- **Illusionism**, and Searle's fuller answer to the systems reply.
- **What is settled:** no claim is marked settled. That needs a rule first.
