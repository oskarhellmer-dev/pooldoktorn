#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Deep-research brief for pooldoktorn.se – Brave-fri fallback.

Brave-API:t ger HTTP 402 (slut pa krediter). Den har varianten anvander:
  1. DuckDuckGo HTML-SERP via r.jina.ai (renderad markdown) -> topp 10.
  2. Google autocomplete (verkliga sokerfraser) -> fraga-mining.
  3. Hamtar topp-konkurrenternas sidor direkt (curl) och plockar h2/h3.
  4. Skriver en brief i markdown pa stdout.

Anvandning:
  python3 research_ddg.py "varstarta pool"
"""
import sys, re, json, time, urllib.parse, urllib.request, subprocess

UA = "Mozilla/5.0"


def curl(url, timeout=45):
    try:
        out = subprocess.run(
            ["curl", "-s", "-m", str(timeout), "-A", UA, url],
            capture_output=True, timeout=timeout + 10)
        return out.stdout.decode("utf-8", "replace")
    except Exception as e:
        return ""


def jina_get(target, timeout=50, tries=5):
    """Hamta via r.jina.ai med retries (gratisnivan ar rate-limiterad -> 403)."""
    url = "https://r.jina.ai/" + target
    for i in range(tries):
        md = curl(url, timeout)
        if len(md) > 1500 and "403 Forbidden" not in md:
            return md
        time.sleep(6 + i * 4)
    return ""


def ddg_serp(q):
    u = "https://html.duckduckgo.com/html/?q=" + urllib.parse.quote_plus(q) + "&kl=se"
    md = jina_get(u)
    # Resultat-rader: [Titel](https://duckduckgo.com/l/?uddg=<enc>...)  ... snippet
    results = []
    # hitta alla ddg-redirect-lankar med uddg
    links = re.findall(r"\[([^\]]+)\]\((https://duckduckgo\.com/l/\?uddg=[^)\s]+)", md)
    seen = set()
    for title, link in links:
        m = re.search(r"uddg=([^&\)]+)", link)
        if not m:
            continue
        real = urllib.parse.unquote(m.group(1))
        # hoppa ddg-interna + bilder
        if "duckduckgo.com" in real or real in seen:
            continue
        # titel kan innehalla markdown fetstil
        t = re.sub(r"\*+", "", title).strip()
        if not t or t.lower().startswith("image"):
            continue
        seen.add(real)
        results.append((t, real))
    # snippets: raden efter varje lankblock (ren text utan markdown-lankar)
    plain = re.sub(r"\[[^\]]*\]\([^)]*\)", "", md)
    snips = [re.sub(r"\s+", " ", s).strip() for s in plain.split("\n")]
    snips = [s for s in snips if len(s) > 60 and "duckduckgo" not in s.lower()]
    return results, md


def autocomplete(q):
    u = ("https://suggestqueries.google.com/complete/search?client=firefox&hl=sv&gl=se&q="
         + urllib.parse.quote_plus(q))
    raw = curl(u, 20)
    try:
        data = json.loads(raw)
        return data[1]
    except Exception:
        return []


def questions(q):
    seeds = [q, f"hur {q}", f"varför {q}", f"{q} bästa", f"{q} pris", f"{q} kostar",
             f"vilken {q}", f"{q} problem", f"{q} vs"]
    out, seen = [], set()
    for s in seeds:
        for sug in autocomplete(s):
            if sug not in seen:
                seen.add(sug); out.append(sug)
        time.sleep(0.3)
    return out


def headings(url):
    html = curl(url, 25)
    if not html:
        return []
    hs = re.findall(r"<h[23][^>]*>(.*?)</h[23]>", html, re.S | re.I)
    out = []
    for h in hs:
        t = re.sub(r"<[^>]+>", "", h)
        t = re.sub(r"\s+", " ", t).strip()
        if 3 < len(t) < 110:
            out.append(t)
    return out[:16]


def brief(q):
    print(f"# Research-brief (DDG): {q}\n")
    results, md = ddg_serp(q)
    print("## SERP topp 10\n")
    for i, (t, u) in enumerate(results[:10], 1):
        print(f"{i}. **{t}**\n   {u}")
    print()
    print("## Vanliga fragor (Google autocomplete)\n")
    for s in questions(q)[:25]:
        print(f"- {s}")
    print()
    print("## Konkurrenternas rubriker (topp ~4)\n")
    n = 0
    for t, u in results:
        if n >= 4:
            break
        hs = headings(u)
        if hs:
            n += 1
            print(f"### {t}\n{u}\n")
            for h in hs:
                print(f"- {h}")
            print()
    print("\n## Gap-analys (FYLL I EFTER GENOMLASNING)\n")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit("Ange ett sokord")
    brief(" ".join(sys.argv[1:]))
