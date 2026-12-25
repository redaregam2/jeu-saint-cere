import asyncio, sys, json, base64, io; sys.path.insert(0, '/tmp/qa')
from h import *
from PIL import Image
JS = open('/tmp/th/js.txt').read()
async def main():
    gid, times, crop = sys.argv[1], [float(x) for x in sys.argv[2].split(',')], json.loads(sys.argv[3])
    async with async_playwright() as p:
        b, pg = await phone(p, gl=True)
        await pg.goto(URL); await pg.wait_for_timeout(4000); await pg.evaluate("window.__thumbClean = true")
        d = await pg.evaluate(JS, {'id': gid, 'q': crop.get('q', 'Reda'), 'times': times, 'multi': crop.get('multi', False), 'k': 2, 'frac': .8})
        for T, x in zip(times, d):
            im = Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))).convert('RGB'); y0 = int(crop['y'] * 2); x0 = int(crop.get('x', 0) * 2); w = int(crop.get('w', 360) * 2); h = int(w * 10 / 16)
            im.crop((x0, y0, x0 + w, y0 + h)).resize((480, 300), Image.LANCZOS).save(f"/tmp/th/out/{gid}@{T}.jpg", quality=84)
        print(pg.errs); await b.close()
asyncio.run(main())
