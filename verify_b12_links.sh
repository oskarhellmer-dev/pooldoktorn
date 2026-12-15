#!/usr/bin/env bash
echo "=== bilder live ==="
for n in spabad-kampanj rostfritt-spabad stalram-pool poolsten-kantsten poolborste badleksaker-pool laga-pool-liner overdrag-spabad; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://pooldoktorn.se/bilder/$n-800.webp")
  echo "$code  bilder/$n-800.webp"
done
echo "=== internlänkar från nya sidor ==="
for p in kopguider/spabad-kampanj kopguider/stalram-pool guider/laga-pool-liner kopguider/overdrag-spabad; do
  echo "--- $p"
  curl -s "https://pooldoktorn.se/$p/" | grep -oE 'href="/[a-z0-9/-]+/"' | sort -u | head -20
done
echo "=== exempellänkar (riktighet) ==="
for u in kopguider/overdrag-spabad guider/markskydd-pool kopguider/basta-spabad spabad/skotsel-av-spabad kopguider/rostfri-pool kopguider/sandfilterpump; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://pooldoktorn.se/$u/")
  echo "$code  $u"
done
