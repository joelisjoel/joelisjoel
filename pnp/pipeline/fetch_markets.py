# Prediction markets on P vs NP, for the timeline: Manifold "Does P = NP?" (whether it is true, play money),
# Polymarket "Will AI solve P versus NP in 2026?" and Kalshi "resolved before 2030?" (whether it gets settled).
# Writes <data dir>/markets.json with each market's price history over the record (hourly) and its price now.
# Usage: fetch_markets.py <data dir>      (needs api.manifold.markets, gamma-api.polymarket.com,
#                                          data-api.polymarket.com and api.elections.kalshi.com reachable)
import json, os, re, subprocess, sys, time
from datetime import datetime
D = sys.argv[1]
head = json.load(open(os.path.join(D, 'head.json')))
iso = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
t0, t1 = iso(head['started_at']), iso(head['generated_at'])
get = lambda url: json.loads(subprocess.run(['curl', '-sS', '-f', '-m', '30', url], capture_output=True, check=True).stdout)
mins = lambda ts: round((ts - t0) / 60)
def clip(points):  # keep the record window, plus the last price before it as the starting value
    before = [p for p in points if p[0] < 0]; inside = [p for p in points if 0 <= p[0] <= mins(t1)]
    return ([[0, before[-1][1]]] if before else []) + inside
out = {'asof': head['generated_at'], 'series': []}
start = int(t0) - 7 * 86400
try:
    m = get('https://api.manifold.markets/v0/slug/does-p-np')
    bets = get(f"https://api.manifold.markets/v0/bets?contractId={m['id']}&limit=1000")
    pts = sorted([mins(b['createdTime'] / 1000), b['probAfter']] for b in bets if 'probAfter' in b)
    out['series'].append({'id': 'manifold', 'source': 'Manifold', 'question': 'Does P = NP?', 'kind': 'truth', 'money': 'play money',
                          'url': m['url'], 'now': m['probability'], 'points': clip(pts)})
except Exception as e: print('manifold failed:', e)
try:
    ev = get('https://gamma-api.polymarket.com/events?slug=which-math-problems-will-ai-solve-in-2026')[0]
    # the event and its questions were reworded on Nov 30 ("AI lab announces P vs NP solution in 2026?"); match either form
    mk = [x for x in ev['markets'] if re.search(r'\bP (vs\.?|versus) NP\b', x['question'])][0]
    tok = json.loads(mk['clobTokenIds'])[0]
    # price history moved on Dec 12 from clob.polymarket.com (retired) to data-api.polymarket.com, at most 15 days a request
    hist, a = [], start
    while a < int(t1):
        z = min(int(t1), a + 14 * 86400)
        hist += [{'t': h['timestamp'], 'p': h['price']} for h in
                 get(f'https://data-api.polymarket.com/v2/prices-history?tokenId={tok}&start={a}&end={z}&bucketSeconds=3600')['data']]
        a = z; time.sleep(1)
    hist = sorted({h['t']: h for h in hist}.values(), key=lambda h: h['t'])
    out['series'].append({'id': 'polymarket', 'source': 'Polymarket', 'question': mk['question'], 'kind': 'settled', 'money': f"${float(mk['volume']):,.0f} traded",
                          'url': f"https://polymarket.com/event/{ev['slug']}", 'now': float(json.loads(mk['outcomePrices'])[0]),
                          'points': clip([[mins(h['t']), h['p']] for h in hist])})
except Exception as e: print('polymarket failed:', e)
try:
    tk = 'KXPNP-32-30JAN01'
    mk = get(f'https://api.elections.kalshi.com/trade-api/v2/markets/{tk}')['market']
    now = float(mk.get('last_price_dollars') or 0)
    try:
        cs, a = [], start                              # 6-day pieces, as for Polymarket
        while a < int(t1):
            z = min(int(t1), a + 6 * 86400)
            cs += get(f'https://api.elections.kalshi.com/trade-api/v2/series/KXPNP/markets/{tk}/candlesticks?start_ts={a}&end_ts={z}&period_interval=60')['candlesticks']
            a = z; time.sleep(2)                       # Kalshi answers 429 to quick bursts
        cs = sorted({c['end_period_ts']: c for c in cs}.values(), key=lambda c: c['end_period_ts'])
        pts = []
        for c in cs:
            pr = c.get('price') or {}
            v = pr.get('close_dollars') or pr.get('close') or pr.get('previous_dollars')
            if v is not None: pts.append([mins(c['end_period_ts']), float(v) if float(v) <= 1 else float(v) / 100])
        pts = clip(sorted(pts))
    except Exception as e:
        # the history endpoint rate-limits (429) more readily than the price: keep the last saved history
        # (PREV_MARKETS, or this data dir's previous markets.json) and add today's price as its newest point
        prev_path = os.environ.get('PREV_MARKETS') or os.path.join(D, 'markets.json')
        prev = next((s for s in json.load(open(prev_path))['series'] if s['id'] == 'kalshi'), None) if os.path.exists(prev_path) else None
        if not prev: raise
        print('kalshi history failed, kept the saved history and added the price now:', e)
        pts = [p for p in prev['points'] if p[0] < mins(t1)] + [[mins(t1), now]]
    out['series'].append({'id': 'kalshi', 'source': 'Kalshi', 'question': mk.get('title', 'Will P vs NP be resolved before 2030?'), 'kind': 'settled',
                          'money': f"${float(mk.get('volume_fp') or 0):,.0f} traded", 'url': 'https://kalshi.com/markets/kxpnp/p-vs-np-resolution',
                          'now': now, 'points': pts})
except Exception as e: print('kalshi failed:', e)
json.dump(out, open(os.path.join(D, 'markets.json'), 'w'))
for s in out['series']: print(s['source'], '|', s['question'], '| now', round(s['now'], 3), '|', len(s['points']), 'points', s['points'][:1], s['points'][-1:])
