#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import subprocess, os, time
OUT = "/tmp/briefs"; os.makedirs(OUT, exist_ok=True)
KW = ["teststickor spabad", "markskydd pool"]
for kw in KW:
    slug = kw.replace(" ", "-").replace("å", "a").replace("ä", "a").replace("ö", "o")
    fp = f"{OUT}/{slug}.md"
    if os.path.exists(fp) and os.path.getsize(fp) > 2000:
        print("SKIP", kw); continue
    try:
        r = subprocess.run(["python3", "/home/clawd/pooldoktorn-astro/research_ddg.py", kw],
                           capture_output=True, timeout=420)
        txt = r.stdout.decode("utf-8", "replace")
        open(fp, "w", encoding="utf-8").write(txt)
        print(f"OK {kw} ({len(txt)})", flush=True)
    except subprocess.TimeoutExpired:
        print("TIMEOUT", kw, flush=True)
print("KLART")
