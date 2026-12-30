# Code Trees

How a code base grows over time, as a 3D tree. The first one is the public
site, [joelisjoel.org](https://github.com/joelisjoel/joelisjoel.github.io).

- `viz/`: the page. `model.js` is the data and geometry (no drawing), `app.js`
  draws it and handles touch. `site.json` is the data. No libraries.
- `tools/extract.py`: a git history in, one `tree-history-1` file out.
- `tools/check_page.cjs`: drives the page on a desktop and two phones.
- `tools/check.py`: the file's shape and privacy. Run it before every commit
  of new data.

Style: `viz/20261230a`. `viz-kit.css` and `viewlink.js` are pinned copies. Known difference:
phones get the whole tree too, as the Tree of Math does, in place of the one-level view. The pop-up's
path and rows reach every folder and file by name.

## What each mark shows

| Mark | What it shows |
|---|---|
| Trunk | The whole project |
| Branch | A folder |
| Dot at a tip | A file |
| Branch thickness | Files below it: width grows with the square root, so four times the files is twice as wide. A knob switches to lines of text. Lines in binary files count as none. Close in, every branch is drawn thinner by the same factor |
| Place around a branch | Names in alphabetical order, from 0° round, evenly spaced |
| Amber | Files changed in the step on screen, and the change itself |
| Blue dot with a name | An agent team, over the average place of the files its changes touched |
| Small blue dot | One change, in a spiral around its team, first in the middle |
| Thread | A change to each file it touched that still exists |
| White dot | Joel, over the average of the teams, weighted by their changes |
| White line | Joel to a team, thicker for more changes |

Layout only: branch length (each level 30% of the one above, a knob), the
upward angle (30°, a knob), trunk length (a knob), the heights of the teams and of Joel, the
gaps that keep teams from overlapping, and dimming with distance.

## Counting

- A step is one commit on the main line; time moves by step, not by day.
- A change is one commit that isn't a merge, dated (UTC) when it reached the
  main line. Several can arrive in one step.
- A file that moves keeps its identity if its content is the same, or if its
  name is the same and at least half its lines are. A folder keeps its
  identity when its files carry it to a new name.
- A team comes from the change's own record. Where there is none, it is drawn as
  "Other agents", never guessed.

## Privacy

The data holds paths, UTC dates, counts and team labels only: no author names
or emails, no clock times or time zones, no commit messages, hashes, branch
names or session links. The lookup that gives team labels stays out of this
repository. Only public repositories are used as sources.
