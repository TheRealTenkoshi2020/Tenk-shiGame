"""Free, offline-first source preparation. No generation API or purchase.
Default: verify committed runtime assets. --rebuild --cache DIR downloads missing
CC0 inputs from pinned provenance URLs, validates their hashes, and rebuilds maps.
Rebuild the character GLB afterwards because its fabric images are embedded.
"""
import argparse, hashlib, io, json, pathlib, urllib.request
from PIL import Image, ImageEnhance, ImageOps
root=pathlib.Path(__file__).resolve().parents[1]
p=root/'assets/art63/provenance.json';manifest=json.loads(p.read_text())
a=argparse.ArgumentParser();a.add_argument('--rebuild',action='store_true');a.add_argument('--cache',type=pathlib.Path);args=a.parse_args()
if args.rebuild:
    if args.cache is None:raise SystemExit('--cache DIR is required for an explicit rebuild')
    args.cache.mkdir(parents=True,exist_ok=True)
    for item in manifest['assets']:
        if item['channel'] not in ['Diffuse','nor_gl','arm'] or 'sourceSHA256' not in item:continue
        target=root/item['runtime'];cached=args.cache/(item['id']+'-'+item['channel']+'.jpg')
        if not cached.exists():
            request=urllib.request.Request(item['source'],headers={'User-Agent':'Tenkoshi-Ascendant-AssetBuild/6.3 (offline CC0 game preparation)'})
            with urllib.request.urlopen(request,timeout=90) as response:cached.write_bytes(response.read())
        data=cached.read_bytes()
        if hashlib.sha256(data).hexdigest()!=item['sourceSHA256']:raise ValueError('Source hash mismatch: '+str(cached))
        im=Image.open(io.BytesIO(data)).convert('RGB').resize(tuple(item['resolution']),Image.Resampling.LANCZOS)
        if item['channel']=='Diffuse':
            if item['id']=='concrete_floor_02':im=ImageEnhance.Brightness(ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(.30)).enhance(.45)).enhance(1.55)
            if item['id']=='metal_plate':im=ImageEnhance.Brightness(ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(.35)).enhance(.25)).enhance(1.50)
            im.save(target,quality=90,method=6)
        else:im.save(target,quality=92,subsampling=0,optimize=True)
    denim=Image.open(root/'assets/art63/denim_fabric-diffuse.webp')
    ImageOps.grayscale(denim).point(lambda x:184+x*71/255).convert('RGB').save(root/'assets/art63/denim-neutral-diffuse.webp',quality=90,method=6)
    for item in manifest['assets']:
        data=(root/item['runtime']).read_bytes();item.update(bytes=len(data),sha256=hashlib.sha256(data).hexdigest())
    p.write_text(json.dumps(manifest,indent=2)+'\n')
for item in manifest['assets']:
    data=(root/item['runtime']).read_bytes()
    if len(data)!=item['bytes'] or hashlib.sha256(data).hexdigest()!=item['sha256']:raise ValueError('Runtime hash mismatch: '+item['runtime'])
print('Verified',len(manifest['assets']),'surface/sky files. Spending: $0.')
