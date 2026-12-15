#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import urllib.request, time, sys

PATHS = [
    "/kopguider/rostfri-pool/",
    "/kopguider/billig-pool/",
    "/kopguider/uppblasbar-pool/",
    "/guider/plastpool/",
    "/guider/poolrengoring/",
    "/guider/trapool/",
    "/guider/teststickor-spabad/",
    "/guider/markskydd-pool/",
]

def status(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        r = urllib.request.urlopen(req, timeout=30)
        return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:
        return str(e)

base = "https://pooldoktorn.se"
for p in PATHS:
    print(status(base + p), base + p)

# sitemap
print("\n--- sitemap-0.xml ---")
try:
    xml = urllib.request.urlopen(base + "/sitemap-0.xml", timeout=30).read().decode("utf-8", "replace")
    for s in ["rostfri-pool", "billig-pool", "uppblasbar-pool", "plastpool",
              "poolrengoring", "trapool", "teststickor-spabad", "markskydd-pool"]:
        print(f"{s:20} {'I SITEMAP' if s in xml else 'SAKNAS'}")
    print("totalt <loc>:", xml.count("<loc>"))
except Exception as e:
    print("sitemap-fel:", e)
