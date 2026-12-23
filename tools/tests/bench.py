# Coût relatif de chaque élément du rendu (SwiftShader : rendu sur CPU, valable en proportions)
import asyncio, json, os, sys
from playwright.async_api import async_playwright
W, H = int(os.environ.get('W', 960)), int(os.environ.get('H', 600))
BENCH = """
async (cfgs) => {
  const d = B3.dbg(), r = d.renderer, gl = r.getContext(), sc = d.scene, cam = d.camera;
  const tm = (f, n = 6) => { f(); gl.finish(); const a = performance.now(); for (let i = 0; i < n; i++) f(); gl.finish(); return (performance.now() - a) / n; };
  const full = () => d.composer ? d.composer.render() : r.render(sc, cam);
  const out = {};
  const byName = {}; sc.traverse(o => { if (o.isMesh || o.isPoints || o.isInstancedMesh) { const k = (o.parent && o.parent.name) || o.name || o.type; byName[k] = (byName[k] || 0) + 1; } });
  out.base = tm(full);
  const lifeObjs = []; sc.traverse(o => { if (o.isInstancedMesh && o.count <= 21 && o.material && (o.material.type === 'MeshPhysicalMaterial' || o.geometry.attributes.wing)) lifeObjs.push(o); });
  out.lifeN = lifeObjs.length; lifeObjs.forEach(o => o.visible = false); out.noLife = tm(full); lifeObjs.forEach(o => o.visible = true);
  out.pr = r.getPixelRatio(); out.size = [r.domElement.width, r.domElement.height];
  out.noPost = tm(() => r.render(sc, cam));
  r.shadowMap.autoUpdate = false; out.noShadowPass = tm(full); out.noShadowPassNoPost = tm(() => r.render(sc, cam)); r.shadowMap.autoUpdate = true;
  // passes
  if (d.composer) {
    const ps = d.composer.passes; const save = ps.map(p => p.enabled);
    const only = name => { ps.forEach((p, i) => p.enabled = save[i]); };
    if (d.bloom) { d.bloom.enabled = false; out.noBloom = tm(full); d.bloom.enabled = true; }
    if (d.tilt.length) { d.tilt.forEach(t => t.enabled = false); out.noTilt = tm(full); d.tilt.forEach(t => t.enabled = true); }
    const ps2 = d.composer.passes; ps2[1].enabled = false; out.noNaN = tm(full); ps2[1].enabled = true;
    ps2[3].enabled = false; out.noGrade = tm(full); ps2[3].enabled = true;
    const rt = d.composer.renderTarget1; out.samples = rt.samples;
    ps.forEach((p, i) => p.enabled = save[i]);
    out.passes = ps.map(p => p.constructor.name + (p.enabled ? '' : '(off)'));
  }
  return out;
}
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=float(os.environ.get('DPR', 1)), has_touch=os.environ.get('TOUCH') == '1', is_mobile=os.environ.get('TOUCH') == '1')
        await ctx.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8}); Object.defineProperty(navigator, 'deviceMemory', {get: () => 8});")
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page()
        await pg.goto('http://127.0.0.1:3099/' + os.environ.get('QS', ''))
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(15000)
        await pg.evaluate("() => B3.pause(true)")
        r = await pg.evaluate(BENCH, [])
        print(json.dumps(r, indent=1))
        # par groupe d'objets : on masque chaque groupe et on mesure
        r2 = await pg.evaluate("""() => {
          const d = B3.dbg(), r = d.renderer, gl = r.getContext(), sc = d.scene, cam = d.camera;
          const tm = (n = 5) => { r.render(sc, cam); gl.finish(); const a = performance.now(); for (let i = 0; i < n; i++) r.render(sc, cam); gl.finish(); return (performance.now() - a) / n; };
          const base = tm(); const res = [];
          const kids = sc.children.filter(o => o.visible);
          for (const o of kids) { let m = 0, tri = 0, sh = 0; o.traverse(x => { if (x.isMesh || x.isPoints) { m++; if (x.castShadow) sh++; const g = x.geometry; if (g) tri += (g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0)) / 3 * (x.isInstancedMesh ? x.count : 1); } });
            if (!m) continue; o.visible = false; const t = tm(3); o.visible = true; res.push([o.name || o.type, o.isInstancedMesh ? 'inst' + o.count : '', m, sh, Math.round(tri), +(base - t).toFixed(1)]); }
          res.sort((a, b) => b[5] - a[5]); return {base: +base.toFixed(1), res: res.slice(0, 30)};
        }""")
        print('rendu sans post :', r2['base'], 'ms ; [objet, instances, meshes, ombres, triangles, ms gagnés si masqué]')
        for x in r2['res']: print('  ', x)
        await b.close()
asyncio.run(main())
