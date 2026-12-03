#!/bin/sh
# usage: inspect.sh <extracted dir>   reads extracted jar contents as data only
d="$1"
echo "== $d"
t="$d/META-INF/mods.toml"
[ -f "$t" ] && grep -E '^\s*(modLoader|loaderVersion|modId|version|license|side|mandatory|versionRange|type)\s*=' "$t" | tr -s ' ' | paste -sd' ' | head -c 1800; echo
ls "$d/META-INF" | head -20 | tr '\n' ' '; echo
echo "mixin json: $(find "$d" -maxdepth 2 -name '*mixin*.json' | tr '\n' ' ')"
echo "dimensions: $(find "$d/data" -path '*/dimension/*.json' 2>/dev/null | wc -l)  dimension_type: $(find "$d/data" -path '*/dimension_type/*.json' 2>/dev/null | wc -l)"
echo "biomes: $(find "$d/data" -path '*/worldgen/biome/*.json' 2>/dev/null | wc -l)  structures(json): $(find "$d/data" -path '*/worldgen/structure/*.json' 2>/dev/null | wc -l)  structure_set: $(find "$d/data" -path '*/worldgen/structure_set/*.json' 2>/dev/null | wc -l)  nbt: $(find "$d/data" -name '*.nbt' 2>/dev/null | wc -l)  recipes: $(find "$d/data" -path '*/recipes/*.json' 2>/dev/null | wc -l)  advancements: $(find "$d/data" -path '*/advancements/*.json' 2>/dev/null | wc -l)"
echo "data namespaces: $(ls "$d/data" 2>/dev/null | tr '\n' ' ')"
echo "assets namespaces: $(ls "$d/assets" 2>/dev/null | tr '\n' ' ')"
