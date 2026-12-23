import json, sys, statistics as st
from collections import defaultdict
g = []
for f in sys.argv[1:]: g += json.load(open(f))['games']
pl = defaultdict(int); w = defaultdict(int); ex = defaultdict(float); rounds = defaultdict(list)
for x in g:
    ro = x.get('ro') or [r['n'] for r in x['r']]; n = len(ro)
    rounds[n].append(x['round'])
    for p in ro: pl[p] += 1; ex[p] += 1 / n
    w[x['r'][0]['n']] += 1
print(len(g), 'parties ;', ' '.join(f"{n}j: {st.mean(v):.1f} manches" for n, v in sorted(rounds.items())))
for p in sorted(pl, key=lambda p: -w[p] / ex[p]):
    r = w[p] / ex[p]; se = (ex[p] ** .5) / ex[p]
    print(f"{p:9s} joué {pl[p]:5d}  gagné {w[p]:5d}  attendu {ex[p]:7.1f}  ratio {r:5.2f} (±{1.96*se:.2f})")
