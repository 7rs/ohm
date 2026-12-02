#!/bin/sh
set -u
REPO="C:/Users/taiko/w/ohm"
DATA="$REPO/refs/comparisons/bulk-storage/data"
SCRATCH="$1"
BUN="/c/Users/taiko/.bun/bin/bun"
SCAN="$REPO/refs/comparisons/bulk-storage/scripts/mixin_scan.ts"
cd "$SCRATCH" || exit 1
mapfile -t PACK < <(cut -f5 "$SCRATCH/pack_jars.tsv")
CANDS=("$SCRATCH/dl/SD-12.15.1.jar" "$SCRATCH/dl/FS-1.2.14.jar" "$SCRATCH/dl/SS-1.5.25.2254.jar" "$SCRATCH/dl/IC-14.4.4.jar" "$SCRATCH/dl/ICR-5.0.2.jar" "$SCRATCH/dl/CCS-2.14.0.jar" "$SCRATCH/dl/SDCompat-1.0.1.jar" "$SCRATCH/dl/TI-3.8.37.jar")
"$BUN" run "$SCAN" scan "$SCRATCH/rows.tsv" "${PACK[@]}" "${CANDS[@]}"
for c in SD-12.15.1.jar FS-1.2.14.jar SS-1.5.25.2254.jar IC-14.4.4.jar ICR-5.0.2.jar CCS-2.14.0.jar TI-3.8.37.jar; do
  "$BUN" run "$SCAN" compare "$SCRATCH/rows.tsv" "$c" "$SCRATCH/cmp_$c.txt"
done
