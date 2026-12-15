#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Bokfor batch 11-sokorden som 'täckt' i nyckelordslistan (kol 4=URL, kol 5=täckt)."""
import csv

CSV = "/home/clawd/pooldoktorn-nyckelord.csv"

MAP = {
    "rostfri pool": "/kopguider/rostfri-pool/",
    "rostfri pool pris": "/kopguider/rostfri-pool/",
    "pool rostfritt stål": "/kopguider/rostfri-pool/",
    "billig pool": "/kopguider/billig-pool/",
    "billiga pooler": "/kopguider/billig-pool/",
    "pool uppblåsbar": "/kopguider/uppblasbar-pool/",
    "uppblåsbar pool vuxen": "/kopguider/uppblasbar-pool/",
    "spa pool uppblåsbar": "/kopguider/uppblasbar-pool/",
    "plastpool": "/guider/plastpool/",
    "plast pool": "/guider/plastpool/",
    "poolrengöring": "/guider/poolrengoring/",
    "träpool": "/guider/trapool/",
    "timmerpool": "/guider/trapool/",
    "teststickor spabad": "/guider/teststickor-spabad/",
    "teststicka spabad": "/guider/teststickor-spabad/",
    "markskydd pool": "/guider/markskydd-pool/",
}

rows = list(csv.reader(open(CSV, encoding="utf-8-sig"), delimiter=";"))
hdr, body = rows[0], rows[1:]
n = 0
for r in body:
    if len(r) < 5:
        continue
    key = r[0].strip().lower()
    if key in MAP:
        r[3] = MAP[key]
        r[4] = "täckt"
        n += 1
        print("täckt:", r[0], "->", MAP[key])
with open(CSV, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter=";")
    w.writerow(hdr)
    w.writerows(body)
print(f"\n{n} sökord bokförda.")
