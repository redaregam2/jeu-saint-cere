import json, sys, collections, statistics
D = sys.argv[1]
f = json.load(open(f'{D}/frames.json'))
fr = f['fr']; print('infos rendu :', f['info'], 'erreurs :', f['errs'][:3])
cb = [x[1] for x in fr]; gap = [x[2] for x in fr if x[2] > 0]
print(f'images : {len(fr)} | durée JS par image : moy {statistics.mean(cb):.1f} ms, p95 {sorted(cb)[int(len(cb)*.95)]:.1f}, max {max(cb):.1f}')
print(f'intervalle entre images : moy {statistics.mean(gap):.1f} ms, p95 {sorted(gap)[int(len(gap)*.95)]:.1f}, max {max(gap):.1f}; >50 ms : {sum(g > 50 for g in gap)}, >100 ms : {sum(g > 100 for g in gap)}')
print('longues tâches :', len(f['lt']), 'total', round(sum(d for _, d in f['lt'])), 'ms; plus longues', sorted([round(d) for _, d in f['lt']])[-10:])
# profil CPU : temps propre par fonction
p = json.load(open(f'{D}/cpu.json')); nodes = {n['id']: n for n in p['nodes']}
dt = collections.Counter(); 
for sid, d in zip(p['samples'], p['timeDeltas']): dt[sid] += d
self_t = collections.Counter()
for nid, us in dt.items():
    cf = nodes[nid]['callFrame']; key = f"{cf['functionName'] or '(anon)'} {cf['url'].split('/')[-1][:18]}:{cf['lineNumber']}"
    self_t[key] += us
tot = sum(self_t.values())
print(f'\nprofil CPU (temps propre, total {tot/1000:.0f} ms) :')
for k, v in self_t.most_common(28): print(f'  {v/1000:8.1f} ms  {100*v/tot:5.1f} %  {k}')
# trace : catégories de travail sur le fil principal
ev = json.load(open(f'{D}/trace.json'))
main = None
for e in ev:
    if e.get('name') == 'thread_name' and e['args'].get('name') == 'CrRendererMain': main = (e['pid'], e['tid']); break
agg = collections.Counter(); cnt = collections.Counter()
for e in ev:
    if (e.get('pid'), e.get('tid')) != main or e.get('ph') != 'X': continue
    n = e['name']
    if n in ('UpdateLayoutTree', 'Layout', 'Paint', 'PrePaint', 'Layerize', 'CompositeLayers', 'UpdateLayer', 'ParseHTML', 'Decode Image', 'GPUTask', 'HitTest', 'IntersectionObserverController::computeIntersections', 'ScheduleStyleRecalculation', 'MajorGC', 'MinorGC', 'V8.GC_SCAVENGER', 'V8.GCFinalizeMC', 'FireAnimationFrame', 'FunctionCall', 'TimerFire', 'EventDispatch', 'Commit', 'RasterTask'):
        agg[n] += e.get('dur', 0); cnt[n] += 1
print('\ntrace fil principal (ms total / nombre) :')
for k, v in agg.most_common(): print(f'  {k:28s} {v/1000:8.1f} ms  ×{cnt[k]}')
# les plus grosses tâches et leur contenu
tasks = [e for e in ev if (e.get('pid'), e.get('tid')) == main and e.get('ph') == 'X' and e['name'] in ('RunTask', 'ThreadControllerImpl::RunTask') and e.get('dur', 0) > 40000]
tasks.sort(key=lambda e: -e['dur'])
print('\nplus grosses tâches :')
for t in tasks[:8]:
    a, z = t['ts'], t['ts'] + t['dur']; inner = collections.Counter()
    for e in ev:
        if (e.get('pid'), e.get('tid')) == main and e.get('ph') == 'X' and a <= e['ts'] < z and e is not t and e['name'] not in ('RunTask', 'ThreadControllerImpl::RunTask'):
            nm = e['name'] + (':' + e['args']['data'].get('functionName', '') if e['name'] == 'FunctionCall' and 'data' in e.get('args', {}) else '')
            inner[nm] += e.get('dur', 0)
    print(f"  {t['dur']/1000:.0f} ms :", ', '.join(f'{k} {v/1000:.0f}' for k, v in inner.most_common(6)))
