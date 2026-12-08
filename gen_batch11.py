#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genererar bilder for batch 11 – 16:9 webp 1200/800/400 + jpg."""
import os, sys, json, urllib.request
from io import BytesIO
from PIL import Image

OUT = "/home/clawd/pooldoktorn-astro/public/bilder"
os.makedirs(OUT, exist_ok=True)
STYLE = ("professional photography, photorealistic, shot on 35mm, soft natural daylight, "
         "clean editorial style, high detail, no text, no watermark, no people")
NORDIC = "Swedish/Nordic garden setting, muted natural palette"

JOBS = {
 "rostfri-pool": "A modern stainless steel swimming pool with a mirror-smooth water surface in a garden, brushed steel pool walls, minimal wooden decking",
 "billig-pool": "An affordable above ground swimming pool with a steel frame in a simple garden, clear blue water, gravel and lawn around, warm summer light",
 "uppblasbar-pool": "A round inflatable backyard paddling pool with bright blue water sitting on a green summer lawn, soft plastic blue rim, sunny warm day",
 "plastpool": "A rigid hard plastic garden pool filled with clear water on a patio, sturdy plastic walls, a skimmer visible, backyard with a hedge",
 "poolrengoring": "Pool cleaning equipment on the edge of a swimming pool, a leaf skimmer net, a wall brush and a vacuum hose, clear blue water, sunny garden",
 "trapool": "A wooden wall swimming pool with a light liner in a garden, pressure treated timber pool structure, clear blue water, wooden decking edge",
 "teststickor-spabad": "A hand holding a spa water test strip above the water surface of a hot tub, color scale chart on the package beside it, clear water and wooden deck",
 "markskydd-pool": "A roll of ground protection fabric and a ground sheet being laid out on level ground before an above ground swimming pool is installed, garden setting",
}

def fal(prompt, key):
    body = json.dumps({"prompt": prompt + ", " + STYLE + ", " + NORDIC,
                       "image_size": "landscape_16_9", "num_images": 1}).encode()
    req = urllib.request.Request("https://fal.run/fal-ai/flux-pro/v1.1", data=body,
        headers={"Authorization": f"Key {key}", "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=180))["images"][0]["url"]

def save(name, raw):
    im = Image.open(BytesIO(raw)).convert("RGB")
    w, h = im.size; t = 16/9
    if w/h > t:
        nw = int(h*t); x = (w-nw)//2; im = im.crop((x, 0, x+nw, h))
    else:
        nh = int(w/t); y = (h-nh)//2; im = im.crop((0, y, w, y+nh))
    im = im.resize((1200, 675), Image.LANCZOS)
    for tw in (1200, 800, 400):
        im.resize((tw, int(675*tw/1200)), Image.LANCZOS).save(f"{OUT}/{name}-{tw}.webp", "WEBP", quality=82, method=6)
    im.resize((800, 450), Image.LANCZOS).save(f"{OUT}/{name}.jpg", "JPEG", quality=84, optimize=True, progressive=True)

def mean_brightness(name):
    im = Image.open(f"{OUT}/{name}-800.webp").convert("L")
    px = list(im.getdata())
    return sum(px) / len(px)

def get_key():
    key = os.environ.get("FAL_KEY")
    if not key:
        for l in open("/home/clawd/.hermes/fal.env", encoding="utf-8"):
            if l.startswith("FAL_KEY"):
                key = l.split("=", 1)[1].strip()
    if not key:
        raise SystemExit("FAL_KEY saknas")
    return key

if __name__ == "__main__":
    key = get_key()
    only = sys.argv[1:] if len(sys.argv) > 1 else list(JOBS)
    for name in only:
        try:
            raw = urllib.request.urlopen(fal(JOBS[name], key), timeout=180).read()
            save(name, raw)
            print(f"OK  {name}  medelljus={mean_brightness(name):.0f}")
        except Exception as e:
            print(f"FEL {name}: {e}")
