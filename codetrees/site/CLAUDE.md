# Code Trees

The page is `/projects/codetrees/` (item `codetrees` in `_data/home.yml`, `layout: project`), the interactive tree is
`viz/`, and `/codetrees/` is the short link.

**`viz/` is exported, not written here.** Its source is `codetrees/` in `joelisjoel/joelisjoel` (public). Change it there,
then run `tools/to_site.py`; its README has the data map (what each mark shows), the counting rules and the privacy rules.

**Privacy.** `viz/site.json` holds paths, UTC dates, counts and team labels only. Never add author names or emails, clock
times, time zones, commit messages, hashes, branch names or session links. Never use a private repository as a source.

After a rebuild, update the item's counts, dates and `source:` commit, bump `updated:`, and redraw
`images/home/codetrees.jpg` and `images/versions/codetrees.jpg`.

View names in `#view=` addresses last forever: `whole`, `walk-1` to `walk-4`, `first-day`, `branch-falls`, `folder-moves`.
Style: `viz/20261230a`. Phones get the whole tree, as the Tree of Math does.
