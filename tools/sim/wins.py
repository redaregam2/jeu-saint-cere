import json, sys, collections, math
for f in sys.argv[1:]:
    G = json.load(open(f))['games']; n = len(G); w = collections.Counter(g['r'][0]['n'] for g in G)
    se = 100 * math.sqrt(.25 * .75 / n)
    print(f.replace('.json', '').ljust(24), n, ' '.join(f"{k} {100*w[k]/n:4.1f}" for k in ['Reda', 'Lucas', 'Quentin', 'Nathan']), f'(±{se:.1f})', 'écart max', round(max(abs(100*w[k]/n-25) for k in ['Reda','Lucas','Quentin','Nathan']),1))
