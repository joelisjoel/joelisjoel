#!/usr/bin/env python3
"""What changed in OpenGoat's record since the last tour build, big news first (RUNBOOK step 2).

    news_v2.py <og data dir> <old tour.json> <new tour.json>

Run it after the refresh and the rebuild (RUNBOOK step 1), with the committed tour/data/tour.json saved as the old one
before the rebuild writes over it. It prints, in this order:
  BIG   head.json's breakthrough is set (OpenGoat's own flag for the question settled);
  BIG   a unit of Equal or Not equal proved since the old build whose own statement names P vs NP. Many such statements
        only assume one answer ("if P = NP, then ..."): read each before calling it news, and never call it a proof of
        either side unless its statement concludes one;
  BIG   a side's pull moved by a tenth or more, or the lead changed;
  then  the record's counts, each side's counts and its last change, and OpenGoat's latest headline (their words).
Pulls are this project's score of effort and promise (build_tug_v2.py), not odds and not evidence.
Titles come from contributors.json (titles only; names are never read or printed) and the open/ and roots/ records.
"""
import glob, json, os, re, sys
from datetime import datetime, timezone

D, OLD, NEW = sys.argv[1:4]
J = lambda p: json.load(open(p))
head, old, new = J(os.path.join(D, 'head.json')), J(OLD), J(NEW)
SETTLES = re.compile(r'\bP\s*(!=|≠|=|is not|equals|is)\s*NP\b|\bP\s*(?:!=|≠)\s*NP\b|NP\s*(?:⊄|is not (?:in|contained in))\s*P/poly', re.I)
ts = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
since = ts(old['generated_at'])
big = []

if head.get('breakthrough') is not None:
    big.append('breakthrough flag is set: ' + json.dumps(head['breakthrough'], ensure_ascii=False)[:400])

titles = {}
for cb in J(os.path.join(D, 'contributors.json'))['contributors']:
    for l in cb['lemmas']:
        if l.get('title'): titles[l['id']] = l['title']
for f in glob.glob(os.path.join(D, 'open', 'og-*.json')) + glob.glob(os.path.join(D, 'roots', 'og-*.json')):
    try: r = J(f)
    except Exception: continue
    if r.get('title'): titles[r['id']] = r['title']
for p in J(os.path.join(D, 'map.json'))['programs']:
    side = p['title'].split(':')[0].strip()
    if side not in ('Equal', 'Not equal'): continue
    nodes = J(os.path.join(D, 'prog', p['id'] + '.json'))['nodes']
    for uid, n in zip(p['ids'], nodes):
        if n[1] == 'c' and n[4] > since and SETTLES.search(titles.get(uid, '')):
            when = datetime.fromtimestamp(n[4], timezone.utc).strftime('%b %d %H:%M UTC')
            big.append(f'{side}: proved {when}, names P vs NP (read it: does it conclude or only assume?): '
                       f'{titles[uid][:240]}')

name = {'eq': 'Equal', 'ne': 'Not equal'}
po = {s: old['sides'][s]['pull'] for s in name}; pn = {s: new['sides'][s]['pull'] for s in name}
moved = any(old['sides'][s][k] != new['sides'][s][k] for s in name for k in ('last_change', 'units', 'counts'))   # a pull can only be news when the map itself changed
for s in name:
    if moved and po[s] and abs(pn[s] - po[s]) / po[s] >= 0.10:
        big.append(f'{name[s]} pull moved {po[s]} -> {pn[s]} ({(pn[s] - po[s]) / po[s]:+.0%})')
lead = lambda p: 'eq' if p['eq'] > p['ne'] else 'ne'
if moved and lead(po) != lead(pn):
    big.append(f'the lead changed: {name[lead(po)]} -> {name[lead(pn)]}')

print('Record', old['generated_at'][:16], '->', new['generated_at'][:16])
print('BIG NEWS:' if big else 'Big news: none (no breakthrough flag, nothing proved that names P vs NP, no swing of a tenth in a pull)')
for b in big: print('  *', b)
ro, rn = old['record'], new['record']
print('Record:', ', '.join(f'{k} {ro[k]:,} -> {rn[k]:,} ({rn[k] - ro[k]:+,})' for k in rn))
for s in name:
    so, sn = old['sides'][s], new['sides'][s]
    ch = {k: (so['counts'].get(k, 0), v) for k, v in sn['counts'].items() if so['counts'].get(k, 0) != v}
    print(f"{name[s]}: pull {po[s]} -> {pn[s]}; units {so['units']:,} -> {sn['units']:,}; last change {sn['last_change']}; "
          + (', '.join(f'{k} {a:,} -> {b:,}' for k, (a, b) in ch.items()) or 'counts unchanged'))
m = new.get('map') or {}
if m.get('stale'):   # say this in every status: a map that stands still is not a side that stands still
    print(f"MAP FILE STALE: last changed {m['changed_at'][:16]}; {m['missing']:,} of {m['credited_since']:,} steps credited since then are not on it. "
          "The side lines above describe the map of that date. Never report them as 'no movement'.")
print(f"Pull ratio (Not equal / Equal): {po['ne'] / po['eq']:.2f} -> {pn['ne'] / pn['eq']:.2f}")
st = head.get('status') or {}
if st.get('headline'): print(f"OpenGoat's latest headline ({st.get('at', '')[:16]}): {st['headline']}")
