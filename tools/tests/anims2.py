import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8}); Object.defineProperty(navigator, 'deviceMemory', {get: () => 8}); try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page()
        await pg.goto('http://127.0.0.1:3099/')
        await pg.wait_for_selector('body.has3d', timeout=60000)
        print('accueil :', await pg.evaluate("() => document.getAnimations().map(a => { const k = a.effect && a.effect.getKeyframes ? a.effect.getKeyframes() : []; const props = [...new Set(k.flatMap(f => Object.keys(f).filter(x => !['offset','easing','composite','computedOffset'].includes(x))))]; const t = a.effect && a.effect.target; return (a.animationName || a.constructor.name) + ' @' + (t ? (t.id ? '#' + t.id : t.className && t.className.baseVal === undefined ? '.' + String(t.className).split(' ')[0] : t.tagName) : '?') + ' : ' + props.join(','); })"))
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(15000)
        print('en jeu :', json.dumps(await pg.evaluate("() => document.getAnimations().map(a => { const k = a.effect && a.effect.getKeyframes ? a.effect.getKeyframes() : []; const props = [...new Set(k.flatMap(f => Object.keys(f).filter(x => !['offset','easing','composite','computedOffset'].includes(x))))]; const t = a.effect && a.effect.target; return (a.animationName || a.constructor.name) + ' @' + (t ? (t.id ? '#' + t.id : '.' + String(t.className).split(' ')[0]) : '?') + ' : ' + props.join(','); })"), ensure_ascii=False))
        print('flous :', await pg.evaluate("() => [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); return (s.backdropFilter && s.backdropFilter !== 'none') || (s.webkitBackdropFilter && s.webkitBackdropFilter !== 'none'); }).map(e => (e.id ? '#' + e.id : '.' + String(e.className).split(' ')[0]) + ' ' + getComputedStyle(e).backdropFilter + (e.offsetParent ? '' : ' (caché)'))"))
        print('ombres :', await pg.evaluate("() => { const d = B3.dbg(); const r = d.renderer; let c = 0, n = 0; d.scene.traverseVisible(o => { if (o.isMesh) { n++; if (o.castShadow) c++; } }); return {visibles: n, castShadow: c, fusionnes: d.shadowProxy ? d.shadowProxy.userData.merged : 0, auto: r.shadowMap.autoUpdate, progs: r.info.programs.length, idleDiv: d.idleDiv}; }"))
        print('Q :', await pg.evaluate("() => { const d = B3.dbg(); return {Q: d.Q, tier: B3.quality, pr: d.renderer.getPixelRatio(), post: !!d.composer, passes: d.composer ? d.composer.passes.map(p => p.constructor.name) : []}; }"))
        await b.close()
asyncio.run(main())
