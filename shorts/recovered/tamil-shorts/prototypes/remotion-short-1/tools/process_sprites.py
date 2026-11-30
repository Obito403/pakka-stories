"""Crop baked sprite renders (public/sprites/*_raw.png) to their alpha bbox and write src/sprites.json
{key: {w, h, ppm, ax, ay}} where (ax, ay) = the object's origin inside the cropped sprite and ppm = pixels per metre."""
import json, glob, os
from PIL import Image
meta = json.load(open('public/sprites/meta.json')); out = {}
for f in sorted(glob.glob('public/sprites/*_raw.png')):
    key = os.path.basename(f)[:-8]
    if key not in meta: continue
    im = Image.open(f).convert('RGBA'); bb = im.split()[3].point(lambda v: 255 if v > 8 else 0).getbbox()
    if not bb: continue
    crop = im.crop(bb); crop.save(f'public/sprites/{key}.png')
    out[key] = {'w': crop.size[0], 'h': crop.size[1], 'ppm': meta[key]['ppm'], 'ax': 675 - bb[0], 'ay': 1200 - bb[1]}
json.dump(out, open('src/sprites.json', 'w'), indent=1); print(len(out), 'sprites:', ', '.join(sorted(out)))
