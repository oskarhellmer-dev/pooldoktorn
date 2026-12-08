#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re, glob, json, os
os.chdir("/home/clawd/pooldoktorn-astro")
want = ["ph-spabad","spabad-vattenbalans","brom-spabad","klor-spabad","spabad-uppblasbart",
        "pooldammsugare","basta-poolrengoraren","basta-poolroboten","poolfilter-guide",
        "saltvattenpool","glasfiberpool","kompositpool","stalvagsspool","liner-till-poolen",
        "bygganmalan-och-bygglov","pool-i-tradack","thermoblock-pool","driftkostnad-pool",
        "poolskydd","att-kopa-pool","poolvarmare","sandfilterpump","poolpump","rund-pool",
        "vattentester-pool","ph-och-klor","chockklorering","poolkemikalier","varstarta-pool",
        "backspolning-pool","barnpool","liten-pool","terasspool-och-ovanmarkspool"]
res = {}
# content.json
base = json.load(open("src/data/content.json", encoding="utf-8"))
for p in base.get("pages", []):
    res[p["slug"]] = p.get("tag")
for f in glob.glob("src/data/*.ts"):
    txt = open(f, encoding="utf-8").read()
    for m in re.finditer(r"\{\s*slug:\s*'([^']+)'[\s\S]*?tag:\s*'([^']+)'", txt):
        res.setdefault(m.group(1), m.group(2))
for s in want:
    print(f"{s:32} tag={res.get(s,'???')}")
