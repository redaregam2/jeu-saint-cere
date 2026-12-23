# Profil d'une partie : intervalles entre images, longues tâches, profil CPU (fonctions JS) et trace (style/layout/paint)
import asyncio, json, os, sys, collections
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/perf'; os.makedirs(OUT, exist_ok=True)
W, H, DPR = int(os.environ.get('W', 1280)), int(os.environ.get('H', 800)), float(os.environ.get('DPR', 1))
DUR = int(os.environ.get('DUR', 20))
INSTR = """
(() => {
  window.__fr = []; window.__lt = []; const raf = window.requestAnimationFrame.bind(window);
  let last = 0;
  window.requestAnimationFrame = cb => raf(t => { const a = performance.now(); try { cb(t); } finally { const b = performance.now(); window.__fr.push([a, b - a, last ? a - last : 0]); last = a; } });
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({entryTypes: ['longtask']}); } catch (e) {}
})();
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-vsync' if os.environ.get('NOVSYNC') else '--enable-features=Dummy'])
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=DPR, has_touch=DPR > 1, is_mobile=DPR > 1)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        await ctx.add_init_script(INSTR)
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('http://127.0.0.1:3099/' + os.environ.get('QS', ''))
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(14000)
        cdp = await ctx.new_cdp_session(pg)
        await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {'interval': 250}); await cdp.send('Profiler.start')
        chunks = []
        cdp.on('Tracing.dataCollected', lambda e: chunks.extend(e['value']))
        done = asyncio.get_event_loop().create_future()
        cdp.on('Tracing.tracingComplete', lambda e: done.set_result(1))
        await cdp.send('Tracing.start', {'categories': 'devtools.timeline,disabled-by-default-devtools.timeline,v8.execute,blink.user_timing', 'transferMode': 'ReportEvents'})
        await pg.evaluate("() => { window.__fr = []; window.__lt = []; window.__t0 = performance.now(); window.__ac = setInterval(() => { const b = document.querySelector('#table.show .btns button.main') || document.querySelector('#table.show .btns button') || document.querySelector('#mini .mg-go'); if (b) b.click(); }, 700); }")
        await pg.wait_for_timeout(DUR * 1000)
        await pg.evaluate("() => clearInterval(window.__ac)")
        await cdp.send('Tracing.end'); await done
        prof = (await cdp.send('Profiler.stop'))['profile']
        fr = await pg.evaluate("window.__fr"); lt = await pg.evaluate("window.__lt")
        info = await pg.evaluate("() => { const d = B3.dbg(); const r = d.renderer; return {calls: r.info.render.calls, tris: r.info.render.triangles, geos: r.info.memory.geometries, tex: r.info.memory.textures, progs: r.info.programs.length, pr: r.getPixelRatio(), size: [r.domElement.width, r.domElement.height], shadow: r.shadowMap.enabled, objs: (() => { let n = 0, c = 0; d.scene.traverse(o => { n++; if (o.castShadow && o.isMesh) c++; }); return [n, c]; })()}; }")
        json.dump({'fr': fr, 'lt': lt, 'info': info, 'errs': errs}, open(f'{OUT}/frames.json', 'w'))
        json.dump(prof, open(f'{OUT}/cpu.json', 'w')); json.dump(chunks, open(f'{OUT}/trace.json', 'w'))
        await b.close()
asyncio.run(main())
