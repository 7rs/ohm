#!/bin/bash
# usage: search.sh "<query>" <outfile> [index] [extra-facets-json]
q="$1"; out="$2"; idx="${3:-downloads}"
facets='[["project_type:resourcepack"],["versions:1.20.1"]]'
curl -s -G -A "mod-research-client/1.0" "https://api.modrinth.com/v2/search" --data-urlencode "query=$q" --data-urlencode "facets=$facets" --data-urlencode "limit=40" --data-urlencode "index=$idx" -o "$out"
