#!/bin/sh
# Scan mod jars (read only, nothing is executed) for references to the vanilla textures, models, renderers and
# superclasses of the mobs that My Monster Girls changes, and for sounds.json entries that reuse the vanilla files
# it replaces. One pass per jar over all entries (nested jars are not opened).
# usage: sh scan_mod_jars.sh <mods dir> <out file>
MODS="$1"; OUT="$2"
PAT='textures/entity/(zombie/(zombie|husk|drowned)|skeleton/(skeleton|stray|wither_skeleton)|enderman/|piglin/|snow_golem|warden/)[a-z_]*|net/minecraft/client/model/(ZombieModel|SkeletonModel|PiglinModel|EndermanModel|SnowGolemModel|WardenModel|DrownedModel)|net/minecraft/client/renderer/entity/(AbstractZombieRenderer|ZombieRenderer|HuskRenderer|DrownedRenderer|SkeletonRenderer|StrayRenderer|WitherSkeletonRenderer|PiglinRenderer|EndermanRenderer|SnowGolemRenderer|WardenRenderer)|net/minecraft/world/entity/monster/(Zombie|Husk|Drowned|Skeleton|AbstractSkeleton|Stray|WitherSkeleton|EnderMan|ZombifiedPiglin|piglin/Piglin|piglin/PiglinBrute|warden/Warden)|net/minecraft/world/entity/animal/SnowGolem|minecraft:mob/(zombie|husk|drowned|endermen)[a-z0-9_/]*'
: > "$OUT"
for j in "$MODS"/*.jar; do
  n=$(basename "$j")
  unzip -p "$j" 2>/dev/null | grep -a -o -E "$PAT" | sort | uniq -c | sed "s|^|$n  |" >> "$OUT"
done
echo finished >> "$OUT.done"
