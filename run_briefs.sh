#!/usr/bin/env bash
cd /home/clawd/pooldoktorn-astro
mkdir -p /tmp/pd_briefs
while IFS= read -r kw; do
  [ -z "$kw" ] && continue
  f="/tmp/pd_briefs/ddg_$(echo "$kw" | tr ' ' '_').md"
  timeout 200 python3 research_ddg.py "$kw" > "$f" 2>&1
  echo "KLAR: $kw"
done < /tmp/pd_kwlist.txt
