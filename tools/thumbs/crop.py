# vignettes : python3 crop.py spec.json [suffix]  → /tmp/th/out/<id>.jpg (480x300)
import asyncio, sys, json, base64, io; sys.path.insert(0, '/tmp/qa')
from h import *
from PIL import Image
JS = open('/tmp/th/js.txt').read()
async def main():
    spec = json.load(open(sys.argv[1])); suf = sys.argv[2] if len(sys.argv) > 2 else ''
    async with async_playwright() as p:
        b, pg = await phone(p, gl=True)
        await pg.goto(URL); await pg.wait_for_timeout(5000)
        await pg.evaluate("window.__thumbClean = true")
        for it in spec:
            try: d = await pg.evaluate(JS, {'id': it['id'], 'q': it.get('q', 'Reda'), 'times': [it['t']], 'multi': it.get('multi', False), 'k': 2, 'frac': it.get('frac', .8)})
            except Exception as e: print('ERR', it['id'], str(e)[:200]); continue
            im = Image.open(io.BytesIO(base64.b64decode(d[0].split(',')[1]))).convert('RGB')
            y0 = int(it['y'] * 2); x0 = int(it.get('x', 0) * 2); w = int(it.get('w', 360) * 2); h = int(w * 10 / 16)
            im.crop((x0, y0, x0 + w, y0 + h)).resize((480, 300), Image.LANCZOS).save(f"/tmp/th/out/{it['id']}{suf}.jpg", quality=84, optimize=True, progressive=True)
            print('ok', it['id'], flush=True)
        print(pg.errs); await b.close()
asyncio.run(main())
