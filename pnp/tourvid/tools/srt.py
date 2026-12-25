# Captions for the explainer: one per spoken line, from timing.json (start + 0.08 s, the voice's lead-in, to the end
# of its speech) and the line's text (not its "say" spelling). Usage: python3 tools/srt.py out/<name>.srt
import json, sys
t = json.load(open('timing.json'))
ts = lambda x: f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)):03d}"
rows = [l for c in t['chapters'] for l in c['lines'] if l.get('speech') and l.get('text')]
with open(sys.argv[1], 'w') as f:
    for i, l in enumerate(rows, 1):
        a = l['start'] + 0.08
        f.write(f"{i}\n{ts(a)} --> {ts(a + l['speech'])}\n{l['text']}\n\n")
print('wrote', sys.argv[1], len(rows), 'captions')
