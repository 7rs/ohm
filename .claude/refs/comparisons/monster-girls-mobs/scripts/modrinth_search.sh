#!/bin/sh
# Search Modrinth resource packs for 1.20.1 by one query term; writes data/search_<slug>.json and prints a table.
# usage: sh modrinth_search.sh "<term>" <out dir>
Q="$1"; OUT="$2"
SLUG=$(echo "$Q" | tr ' ' '_' | tr -cd 'a-zA-Z0-9_')
curl -s -G -H "User-Agent: modpack-research/1.0" "https://api.modrinth.com/v2/search" \
  --data-urlencode "query=$Q" \
  --data-urlencode 'facets=[["project_type:resourcepack"],["versions:1.20.1"]]' \
  --data-urlencode "limit=40" -o "$OUT/search_$SLUG.json"
