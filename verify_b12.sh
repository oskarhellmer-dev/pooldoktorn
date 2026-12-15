#!/usr/bin/env bash
sleep 75
echo "=== live check pooldoktorn.se ==="
for s in kopguider/spabad-kampanj kopguider/rostfritt-spabad kopguider/stalram-pool kopguider/poolsten-kantsten kopguider/poolborste kopguider/badleksaker-pool guider/laga-pool-liner kopguider/overdrag-spabad; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://pooldoktorn.se/$s/")
  echo "$code  $s"
done
echo "=== sitemap ==="
curl -s https://pooldoktorn.se/sitemap-0.xml -o /tmp/pd_sitemap.xml
for s in spabad-kampanj rostfritt-spabad stalram-pool poolsten-kantsten poolborste badleksaker-pool laga-pool-liner overdrag-spabad; do
  if grep -q "/$s/" /tmp/pd_sitemap.xml; then echo "I SITEMAP  $s"; else echo "SAKNAS     $s"; fi
done
echo "antal loc:"
grep -o "<loc>" /tmp/pd_sitemap.xml | wc -l
