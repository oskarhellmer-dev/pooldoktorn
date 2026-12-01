#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genererar bilder for batch 10 – 16:9 webp 1200/800/400 + jpg."""
import os, sys, json, urllib.request
from io import BytesIO
from PIL import Image

OUT = "/home/clawd/pooldoktorn-astro/public/bilder"
os.makedirs(OUT, exist_ok=True)
STYLE = ("professional photography, photorealistic, shot on 35mm, soft natural daylight, "
         "clean editorial style, high detail, no text, no watermark, no people")
NORDIC = "Swedish/Nordic garden setting, muted natural palette"

JOBS = {
 "varstarta-pool": "A garden swimming pool being opened for spring, water level visible in the skimmer opening, a hand turning the multiport valve handle on a sand filter, clear blue water",
 "vinterstangning-pool": "A garden swimming pool being winterised in late autumn, a drained sand filter with the lid off, pool pipes with winter plugs, a folded winter cover, bare trees",
 "spabad-felkoder": "A close up of a spa hot tub control panel display showing an error code, an open spa cabinet with a filter and circulation pump visible, clear water in the tub",
 "gult-vatten-spabad": "A spa hot tub with slightly yellow tinted discoloured water, a water test strip held above the surface, clean wooden deck and garden in the background",
 "redox-varde-pool": "A pool automation control unit with an ORP sensor probe mounted in a pipe next to a swimming pool, clear blue water, digital display on the control box",
 "alkalinitet-spabad": "A spa water test kit with a test strip showing alkalinity result, a bottle of alkalinity up and pH minus on a wooden deck beside a hot tub with clear water",
 "bromsalt-spabad": "A spa hot tub with clear water, a small brominator salt electrolysis cell connected to the plumbing, a bucket of bromine salt and test strips beside the tub on a wooden deck",
 "utomhuspool": "A rectangular outdoor swimming pool in a lush green Swedish garden, clear blue water, wooden decking along one side, sun loungers, warm summer daylight",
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
