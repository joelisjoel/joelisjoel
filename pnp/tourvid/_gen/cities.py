"""data/cities.json for chapter 3's traveling salesman: twelve US cities, the shortest loop through all of them (exact, Held and
Karp's method, great-circle miles), and each city's place on the map the two-minute video uses (us-atlas: Albers, 1300 wide scale).
Coordinates: city centers, to two decimals. Usage, from pnp/tourvid: python3 _gen/cities.py"""
import json, math, os
from itertools import combinations
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
C = [('Seattle', 47.61, -122.33), ('Los Angeles', 34.05, -118.24), ('Phoenix', 33.45, -112.07), ('Denver', 39.74, -104.99), ('Dallas', 32.78, -96.80), ('Houston', 29.76, -95.37),
     ('Miami', 25.76, -80.19), ('Atlanta', 33.75, -84.39), ('New York', 40.71, -74.01), ('Boston', 42.36, -71.06), ('Chicago', 41.88, -87.63), ('Minneapolis', 44.98, -93.27)]
R = math.radians
def miles(a, b):
    p, q = R(a[1]), R(b[1]); h = math.sin((q - p) / 2) ** 2 + math.cos(p) * math.cos(q) * math.sin(R(b[2] - a[2]) / 2) ** 2; return 2 * 3958.8 * math.asin(math.sqrt(h))
N = len(C); D = [[miles(a, b) for b in C] for a in C]
best = {(1 << k, k): (D[0][k], [0, k]) for k in range(1, N)}
for size in range(2, N):
    for S in combinations(range(1, N), size):
        m = sum(1 << k for k in S)
        for k in S: best[m, k] = min((best[m ^ (1 << k), j][0] + D[j][k], best[m ^ (1 << k), j][1] + [k]) for j in S if j != k)
full = (1 << N) - 2; length, tour = min((best[full, k][0] + D[k][0], best[full, k][1]) for k in range(1, N))
assert sorted(tour) == list(range(N))
# d3's Albers conic for the lower 48: parallels 29.5 and 45.5, turned to 96 W, centered on (-0.6, 38.7); scale 1300, middle at (487.5, 305)
s0, s1 = math.sin(R(29.5)), math.sin(R(45.5)); n = (s0 + s1) / 2; c = 1 + s0 * (2 * n - s0); r0 = math.sqrt(c) / n
def raw(x, y): r = math.sqrt(c - 2 * n * math.sin(y)) / n; return r * math.sin(x * n), r0 - r * math.cos(x * n)
ox, oy = raw(R(-0.6), R(38.7))
def place(lat, lon): x, y = raw(R(lon + 96), R(lat)); return round(487.5 + 1300 * (x - ox), 1), round(305 - 1300 * (y - oy), 1)
json.dump({'cities': [{'name': a, 'at': place(b, d)} for a, b, d in C], 'tour': tour, 'miles': round(length), 'loops': math.factorial(N - 1) // 2}, open('data/cities.json', 'w'), indent=1)
print([C[i][0] for i in tour], round(length), 'miles; loops', math.factorial(N - 1) // 2)
