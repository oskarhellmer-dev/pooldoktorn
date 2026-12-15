#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kontrollerar alla interna href i de nya batch-12-sidorna mot dist."""
import re, os, glob

DIST = "/home/clawd/pooldoktorn-astro/dist"
NEW = ["kopguider/spabad-kampanj","kopguider/rostfritt-spabad","kopguider/stalram-pool",
       "kopguider/poolsten-kantsten","kopguider/poolborste","kopguider/badleksaker-pool",
       "guider/laga-pool-liner","kopguider/overdrag-spabad"]

def exists(path):
    p = path.strip("/")
    if p == "":
        return os.path.isfile(os.path.join(DIST, "index.html"))
    return os.path.isfile(os.path.join(DIST, p, "index.html")) or os.path.isfile(os.path.join(DIST, p))

bad = 0
for page in NEW:
    html = open(os.path.join(DIST, page, "index.html"), encoding="utf-8").read()
    hrefs = set(re.findall(r'href="(/[^"#]*?)"', html))
    for h in sorted(hrefs):
        if h.startswith("//"):
            continue
        if not exists(h):
            print(f"404  {page}  ->  {h}")
            bad += 1
print(f"\n{bad} trasiga interna lankar.")
