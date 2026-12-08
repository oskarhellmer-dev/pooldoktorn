#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, re, subprocess
UA = "Mozilla/5.0"
def get(url):
    r = subprocess.run(["curl","-s","-m","35","-A",UA,url], capture_output=True, timeout=45)
    return r.stdout.decode("utf-8","replace")
for url in sys.argv[1:]:
    h = get(url)
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", h, flags=re.S|re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"&nbsp;", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    print("="*70)
    print(url)
    print(t[:5200])
    print()
