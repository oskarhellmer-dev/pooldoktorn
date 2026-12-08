#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kontrollerar att alla interna lankar pa batch11-sidorna pekar pa byggda sidor."""
import re, os, glob

DIST = "/home/clawd/pooldoktorn-astro/dist"
pages = {"rostfri-pool", "billig-pool", "uppblasbar-pool", "plastpool",
         "poolrengoring", "trapool", "teststickor-spabad", "markskydd-pool"}
base = [
    "/", "/guider/", "/kopguider/", "/poolbygge/", "/spabad/", "/recensioner/",
    "/kalkylator/", "/pooljournal/", "/om/", "/annonsdeklaration/", "/integritetspolicy/",
]
section = {"Guide": "guider", "Köpguide": "kopguider", "Bygge": "poolbygge",
           "Spa": "spabad", "Recension": "recensioner"}

# bygg upp slug->section från data (förenklat via dist-mappar)
def exists(path):
    if path in base:
        return os.path.exists(os.path.join(DIST, path.strip("/"), "index.html")) or path == "/"
    p = os.path.join(DIST, path.strip("/"), "index.html")
    return os.path.exists(p)

bad = 0
for slug in sorted(pages):
    hits = glob.glob(f"{DIST}/**/{slug}/index.html", recursive=True)
    if not hits:
        print(f"SAKNAS byggd sida: {slug}"); bad += 1; continue
    html = open(hits[0], encoding="utf-8").read()
    hrefs = set(re.findall(r'href="(/[^"#]*)', html))
    for h in sorted(hrefs):
        if h.startswith("//") or re.search(r"\.(css|svg|js|webmanifest|png|jpg|webp|ico|xml|txt)$", h):
            continue
        if not exists(h):
            print(f"BROKEN  {slug}: {h}"); bad += 1
print("FEL:", bad)
