# Put one daily video on the site: copies the file and its poster, adds it first in the P vs NP item's "daily" block (made the first time,
# at the top of the page), adds a What's new line, points the earlier days' lines at their own videos and sets the item's updated: date.
# Usage: site_daily.py <site repo> d1229     (from anywhere; the video must be built, its sources.md committed and pushed)
import json, os, re, shutil, subprocess, sys
SITE, v = sys.argv[1:3]; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); T = os.path.join(ROOT, 'tourvid', v)
N = json.load(open(f'{T}/narration.json')); day = json.load(open(f'{T}/overlays.json'))['date']; D = json.load(open(f'{ROOT}/tourvid/data/{v}.json'))
assert '--dry' in sys.argv or not D.get('draft'), f'data/{v}.json is a draft: the day is not closed'
sys.path.insert(0, f'{ROOT}/tourvid/_gen'); os.chdir(f'{ROOT}/tourvid'); import daily; note = daily.NOTES[v](D)
dry = '--dry' in sys.argv   # to look at the page before the video is final: no source check
sha = '0' * 40 if dry else subprocess.check_output(['git', '-C', ROOT, 'log', '-1', '--format=%H', '--', f'tourvid/{v}/sources.md'], text=True).strip(); assert sha, 'commit sources.md first'
if not dry: subprocess.check_call(['git', '-C', ROOT, 'fetch', '-q', 'origin', 'claude/p-np-project-overview-vf39gz']); subprocess.check_call(['git', '-C', ROOT, 'merge-base', '--is-ancestor', sha, 'FETCH_HEAD'])   # pushed, so its link works
for a in ('.mp4', '-poster.jpg'): shutil.copyfile(f'{T}/out/pnp-{day}{a}', f'{SITE}/projects/pnp/videos/pnp-{day}{a}')
import datetime; nice = datetime.date.fromisoformat(day).strftime('%b %-d, %Y'); short = datetime.date.fromisoformat(day).strftime('%b %-d')
q = lambda s: json.dumps(s, ensure_ascii=False); said = N['title'] + ('' if N['title'][-1] in '?!.' else '.')   # a title that isn't a question still ends before the next sentence
L = json.load(open(f'{T}/timing.json')); sec = round(L['total'] + L['hold']); mins = f'{sec // 60}:{sec % 60:02d}'   # a video's note is its title and length (house web style, Dec 29)
f = f'{SITE}/_data/home.yml'; t = open(f, encoding='utf-8').read()
i = t.index('\n      - id: pnp\n'); j = t.index('\n      - id: ', i + 5); item = t[i:j]
assert f'pnp-{day}.mp4' not in item, 'already on the page'
if '\n          - id: daily\n' not in item:
    item = item.replace('\n        versions:\n', f'''
        versions:
          # The daily videos (Joel, Dec 28): they lead the page. Written by
          # pnp/pipeline/site_daily.py in joelisjoel/joelisjoel: newest first, one a day.
          - id: daily
            title: Daily update
            dates: {short}, 2026
            blurb: ""
            videos_title: Earlier days
            videos:
            more: ""
            source:
''', 1)
a = item.index('\n          - id: daily\n'); b = item.index('\n          - id: ', a + 5); blk = item[a:b]
blk = re.sub(r'\n            dates: .*', f'\n            dates: {nice}', blk, count=1)
blk = re.sub(r'\n            blurb: .*', lambda m: f'\n            blurb: {q(said + " " + note["blurb"])}', blk, count=1)
blk = blk.replace('\n            videos:\n', f'\n            videos:\n              - file: /projects/pnp/videos/pnp-{day}.mp4\n                date: {nice}\n                note: {q(f"{said} {mins}.")}\n                share: false\n', 1)
blk = re.sub(r'\n            more: .*', lambda m: f'\n            more: {q(note["more"])}', blk, count=1)
blk = re.sub(r'\n                note: the source of every line(?=\n|$)', '\n                note: every line of an earlier day', blk)   # each day keeps its own sources; the newest comes first
blk = blk.replace('\n            source:\n', f'\n            source:\n              - repo: joelisjoel/joelisjoel\n                commit: {sha}\n                path: pnp/tourvid/{v}/sources.md\n                note: {q(f"every line of {short}")}\n', 1)
item = item[:a] + blk + item[b:]
item = re.sub(r'(\n        updated: )\d{4}-\d\d-\d\d', r'\g<1>' + day, item, count=1); n = item.count('\n          - id: ')
item = re.sub(r'(\n        meta: Visualization · )\d+ versions', rf'\g<1>{n} versions', item, count=1); t = t[:i] + item + t[j:]
line = f'    - date: {day}\n      series: pnp\n      title: {q(N["title"])}\n      subtitle: {q(note["blurb"])}\n      url: /projects/pnp/#daily\n'
k = t.index('  items:\n', t.index('\nwhats_new:\n')) + len('  items:\n')
t = t[:k] + re.sub(r'(    - date: (\d{4}-\d\d-\d\d)\n(?:      (?!url:).*\n)+      url: /projects/pnp/#)daily\n', r'\1v-pnp-\2\n', t[k:])   # an earlier day's line opens its own video, now in the earlier-days row
t = t[:k] + line + t[k:]
open(f, 'w', encoding='utf-8').write(t); print(subprocess.check_output(['git', '-C', SITE, 'diff', '--stat'], text=True)); print('OK', day)
