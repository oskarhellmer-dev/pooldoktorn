#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re, os, glob
os.chdir("/home/clawd/pooldoktorn-astro/src/data")
txt = open("extra-batch11.ts", encoding="utf-8").read()
for m in re.finditer(r"slug:\s*'([^']+)'.*?meta_title:\s*\n?\s*'([^']*)'.*?meta_desc:\s*\n?\s*'([^']*)'", txt, re.S):
    s, mt, md = m.group(1), m.group(2), m.group(3)
    flag = "" if 25 <= len(mt) <= 62 else "  <-- META_TITLE"
    flag2 = "" if 110 <= len(md) <= 165 else "  <-- META_DESC"
    print(f"{s:20} title={len(mt):3} desc={len(md):3}{flag}{flag2}")
# verify dist files
print("\n--- dist ---")
for s in re.findall(r"slug:\s*'([^']+)'", txt):
    hits = glob.glob(f"/home/clawd/pooldoktorn-astro/dist/**/{s}/index.html", recursive=True)
    print(s, "->", hits[0].split("/dist/")[1] if hits else "SAKNAS")
