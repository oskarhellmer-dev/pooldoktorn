# -*- coding: utf-8 -*-
import csv, io

CSV = "/home/clawd/pooldoktorn-nyckelord.csv"

# Sökord (lowercase) -> (URL, täckt)  – endast sökord som är genuint täckta av sidan.
MAP = {}
def add(page, words):
    for w in words:
        MAP[w.strip().lower()] = page

add("/kopguider/pooltillbehor/", [
 "pooltillbehör","pooltillbehör bauhaus","pooltillbehör biltema","pooltillbehör jula",
 "pooltillbehör rusta","pooltillbehör jem och fix","pooltillbehör hornbach","pooltillbehör byggmax",
 "pooltillbehör clas ohlson","pooltillbehör dollarstore","pooltillbehör intex","pooltillbehör bestway",
 "pooltillbehör kopplingar","pooltillbehör rördelar","pooltillbehör rengöring","pooltillbehör slang",
 "pooltillbehör leksaker","pooltillbehör håv","pooltillbehör barn","uppblåsbara pooltillbehör",
 "pooltillbehör eko","pooltillbehör rea","pooltillbehör folkpool",
])
add("/kopguider/locklyft-spabad/", [
 "locklyft spabad","locklyft för spabad","locklyft till spabad","locklyft spabad nedsänkt",
 "locklyft spabad universal","locklyft spabad elektrisk","elektrisk locklyft spabad",
 "locklyft spabad hydraulisk","hydraulisk locklyft spabad","locklyft spabad montering",
 "montera locklyft spabad","spabad med locklyft","bästa locklyft till spabad",
 "locklyft spabad rund","locklyft spabad runt",
])
add("/spabad/saltvatten-spabad/", [
 "spabad saltvatten","saltvatten spabad","spabad saltvattenklorinator","spabad saltvattenrening",
 "spabad saltvatten eller klor","spabad för saltvatten","saltvatten i spabad","spabad med saltvatten",
 "spabad saltrening","spabad saltklorinator","saltvattenrening spabad","spabad med saltrening",
 "spabad saltvatten bauhaus","spabad utomhus saltvatten","uppblåsbart spabad saltvatten",
 "swimspa saltvatten","spabad saltvatten bauhaus",
])
add("/kopguider/batteridriven-pooldammsugare/", [
 "batteridriven pooldammsugare","pooldammsugare batteridriven","pooldammsugare batteri",
 "batteridriven poolrobot","poolrobot batteridriven","batteridriven pooldammsugare bäst i test",
 "batteridriven poolrobot bäst i test","bästa batteridrivna poolrobot","batteridriven spa dammsugare",
 "pooldammsugare batteridriven","electrisk pooldammsugare","elektrisk pooldammsugare",
])
add("/guider/naturpool/", [
 "naturpool","naturpool pris","naturpool sverige","naturpooler","naturpool ritning","naturpool i berg",
 "naturpool bygglov","naturpool vinter","naturpool temperatur","naturlig pool","naturlig pool pris",
 "naturpool rening","naturpool underhåll","naturpool växter","naturpool vs pool","naturpool hur gör man",
 "naturpool liten","naturpool storlek","naturpool uppvärmning","naturpool i trädgården","naturpool med träram",
 "naturpool mini","naturpool tipps","naturpool pris sverige",
])
add("/spabad/spabad-inomhus/", [
 "spabad inomhus","inomhus spabad","spabad inomhus 2 personer","spabad inomhus 4 personer",
 "bygga spabad inomhus","jacuzzi inomhus","inomhus bubbelpool","rengöring spabad inomhus",
 "rengöra spabad inomhus","stort spabad inomhus","litet spabad inomhus","spabad inomhus fukt",
 "spabad i växthus","jacuzzi inomhus bäst i test","jacuzzi inomhus 4 personer","jacuzzi inomhus 6 personer",
])
add("/guider/pool-i-tradack/", [
 "pool i trädäck","inbyggd pool i trädäck","liten pool i trädäck","rund pool i trädäck",
 "bygga pool i trädäck","pool nedsänkt i trädäck","pool inbyggd i trädäck","pool inbyggd i altan",
 "bygga in pool i trädäck","pool med trädäck","pool i altan","pool på trädäck","pool till trädäck",
 "pool under trädäck","pool med trädäck över","pool med trädäck runt","pool trädäck inspiration",
 "pool i trädäck","jacuzzi i trädäck",
])
add("/kopguider/kompositpool/", [
 "kompositpool","kompositpool ovan mark","kompositpool rektangulär","kompositpool nedgrävd",
 "rio kompositpool","gre kompositpool","kompositpool pris","komposit pool",
])

raw = open(CSV, "rb").read().decode("utf-8-sig")
rows = list(csv.reader(io.StringIO(raw), delimiter=";"))
header = rows[0]
changed = 0
covered = set()
for r in rows[1:]:
    if len(r) < 5:
        continue
    key = r[0].strip().lower()
    if key in MAP:
        r[3] = MAP[key]
        r[4] = "täckt"
        changed += 1
        covered.add(key)
# skriv tillbaka UTF-8 utan BOM
with open(CSV, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter=";", lineterminator="\n", quoting=csv.QUOTE_MINIMAL)
    w.writerow(header)
    w.writerows(rows[1:])

print("rader ändrade:", changed)
missing = [k for k in MAP if k not in covered]
print("mappade sökord som inte fanns i CSV:", len(missing))
for m in missing:
    print("   ", m)
