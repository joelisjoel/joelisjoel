"""Which rung of the circuit ladder, and which barrier, each Not equal claim names (tour chapter 2).

    python3 -I pipeline/tug_rungs.py <page's tug_v2.json> <field_1212.json> <out.json>

- A claim is on a rung when its own statement names that kind of circuit; a statement that names several counts on each. Only statements the page
  holds are read (10,174 of Not equal's 12,332, each cut at 180 characters), so every count is "at least".
- The rungs, weakest first (tour/RESEARCH.md 2d): shallow (AC0, constant depth), no NOT gates (monotone), counting gates (AC0[p], ACC0), majority or
  threshold gates (TC0), formulas (NC1), ordinary circuits (P/poly, circuit size, fan-in two).
- The barriers (2c): relativization (Baker, Gill, Solovay), natural proofs (Razborov, Rudich), algebrization (Aaronson, Wigderson).
- Output: for each, the claims' places in the page's field (the order of field_1212.json), and how many are in play, counted plainly: open, or a
  result with any open claim above it, near or far (tour/AUDIT.md).
"""
import json, re, sys
A, F = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])); ids = A['sides']['1']['ids']; rows = F['sides']['1']['rows']; assert len(ids) == len(rows)
CIRC = r'(?i:[^.;]{0,60}\b(?:circuits?|gates?|AND/OR|formulas?)\b)'   # the word itself, within the same phrase
RUNGS = {
    'shallow': r'\bAC\^?0\b(?!\s*\[)|\bAC⁰(?!\s*\[)|(?i:(?:constant|bounded)[- ]depth)|(?i:\bdepth[- ](?:two|three|four|2|3|4|d)\b)' + CIRC,
    'monotone': r'(?i:\bmonotone\b)' + CIRC + r'|(?i:\bcircuits?\b[^.;]{0,30}\bmonotone\b)|(?i:\bNOT[- ]?free\b)|(?i:slice function)|MONOTONE-CLIQUE',
    'counting': r'\bAC\^?0\s*\[|\bACC\^?0?\b|\bACC⁰|(?i:\bmod[- _]?\w{1,2}[- ]gates?\b)|(?i:\b(?:parity|counting) gates?\b)|\bAC0 with MOD',
    'majority': r'\bTC\^?0\b|\bTC⁰|(?i:\bthreshold (?:gates?|circuits?|formulas?|of threshold))|(?i:\bmajority (?:gates?|circuits?))|(?i:linear threshold)|\bLTFs?\b',
    'formula': r'\bNC\^?1\b|(?i:\bformula (?:size|leaf|leaves|depth|complexity|lower bound))|(?i:\bde ?morgan formula)|\bDMFormula\b|Defs/DeMorganFormula|Khrapchenko|(?i:\bformula(?:s|e)?\b[^.;]{0,30}\b(?:leaves|leaf|floor)\b)|\bKRW\b',
    'ordinary': r'\bP/poly\b|(?<![-\w])SIZE\b|(?i:\bgate elimination\b)|(?i:\bgeneral circuits?\b)|(?i:\bfan-?in[- ](?:two|2)\b)(?![^.;]{0,30}(?:NOT[- ]?free|monotone))' + CIRC + r'|(?i:\btwo-input gates?\b)|(?i:(?<!monotone )\bcircuit (?:size|complexity)\b)',
}
BARRIERS = {
    'relativization': r'\bBGS\b|(?i:relativi[sz])|Gill and Solovay|(?i:oracle machine|separating oracle)',
    'natural': r'(?i:natural proof|naturali[sz]|natural property)|RAZBOROV-RUDICH|Razborov-Rudich',
    'algebrization': r'(?i:algebri[sz])',
}
# What a rung leaves out. Shallow: circuits of sums and products, which are algebra's. Ordinary: a fan-in-two circuit or a circuit size said of a circuit
# without NOT gates, unless the same statement also names ordinary circuits outright (P/poly, SIZE, "general circuit", gate elimination).
NOT_SHALLOW = re.compile(r'(?i)arithmetic circuit|sigma-pi|\blinear circuit|homogeneous depth')
WEAK = re.compile(r'(?i)\bmonotone|\bNOT[- ]?free\b|AND/OR(?!/NOT)|\{and, or\}|\bAND and OR gates only')
OUTRIGHT = re.compile(r'\bP/poly\b|(?<![-\w])SIZE\b|(?i:\bgate elimination\b)|(?i:\bgeneral circuits?\b)')
live = lambda j: F['cats'][rows[j][0]] == 'field' or F['cats'][rows[j][0]] in ('endzone', 'stands') and rows[j][2] > 0
def keep(name, t): return not (name == 'shallow' and NOT_SHALLOW.search(t)) and not (name == 'ordinary' and WEAK.search(t) and not OUTRIGHT.search(t))
def pick(name, rx): R = re.compile(rx); return [k for k, i in enumerate(ids) if R.search(t := A['titles'].get(i, '')) and keep(name, t)]
out = {'record': A['generated_at'], 'read': sum(i in A['titles'] for i in ids), 'of': len(ids)}
for name, G in (('rungs', RUNGS), ('barriers', BARRIERS)):
    out[name] = {k: {'at': (u := pick(k, rx)), 'n': len(u), 'play': sum(live(j) for j in u)} for k, rx in G.items()}
json.dump(out, open(sys.argv[3], 'w'), separators=(',', ':'))
for name in ('rungs', 'barriers'):
    for k, v in out[name].items():
        print(name, k.ljust(15), v['n'], 'in play', v['play'])
        if '-v' in sys.argv: [print('      ', A['titles'][ids[j]][:150]) for j in v['at'][:: max(1, v['n'] // 8)][:8]]
