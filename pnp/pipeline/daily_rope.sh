#!/usr/bin/env bash
# One day's update of the live rope: read what is new in OpenGoat's log, rebuild live.json and set the item's updated: line. Nothing else may change.
# Usage: CACHE=<folder kept between runs> pipeline/daily_rope.sh <site repo> [--looked "what a person found"]   (paste the output into the pull request)
# The builder stops on sums that don't add up, a task listed twice, an hour with nothing settled, anything but numbers in live.json, or a
# side's day over 5 times the day before. A run that needed --looked is looked at by hand before it is merged.
set -euo pipefail
cd "$(dirname "$0")/.."; SITE=${1:?site repo}; shift
[ -z "$(git -C "$SITE" status --porcelain)" ] || { echo "STOP: the site repo has other changes"; exit 1; }
python3 pipeline/settled_log.py snapshots/settled_log.csv "${CACHE:?folder kept between runs}" | tail -5
python3 -I pipeline/own_dates.py snapshots/settled_log.csv | tail -4
python3 pipeline/build_tug_live.py snapshots/settled_log.csv "$SITE/projects/pnp/tug/live.json" "$@"
python3 - "$SITE/_data/home.yml" "$(TZ=America/Los_Angeles date +%F)" <<'PY'
import re, sys
p, day = sys.argv[1:]; t = open(p, encoding='utf-8').read()
new, n = re.subn(r'(\n      - id: pnp\n(?:        .*\n)*?        updated: )\d{4}-\d\d-\d\d', r'\g<1>' + day, t, count=1)
if n != 1: sys.exit("STOP: the project's updated: line wasn't found")
open(p, 'w', encoding='utf-8').write(new)
PY
OTHER=$(git -C "$SITE" status --porcelain | cut -c4- | grep -v -x -e '_data/home.yml' -e 'projects/pnp/tug/live.json' || true)
[ -z "$OTHER" ] || { echo "STOP: other files changed: $OTHER"; exit 1; }
LINES=$(git -C "$SITE" diff --numstat -- _data/home.yml | cut -f1); [ "${LINES:-0}" -le 1 ] || { echo "STOP: more than one line of home.yml changed"; exit 1; }
git -C "$SITE" diff --stat; echo "OK: only live.json and the updated: line"
