#!/bin/sh
set -u
REPO="C:/Users/taiko/w/ohm"
INST="C:/Users/taiko/AppData/Roaming/PrismLauncher/instances/ohm-1.0.0/minecraft/mods"
DL="$1"
mkdir -p "$DL/pack"
cd "$REPO/mods" || exit 1
for f in *.pw.toml; do
  fn=$(grep -m1 '^filename' "$f" | sed 's/.*= *"\(.*\)".*/\1/')
  url=$(grep -m1 '^url' "$f" | sed 's/.*= *"\(.*\)".*/\1/')
  hash=$(grep -m1 '^hash = ' "$f" | sed 's/.*= *"\(.*\)".*/\1/')
  if [ -f "$INST/$fn" ]; then
    src="$INST/$fn"; state=instance
  else
    src="$DL/pack/$fn"; state=downloaded
    [ -f "$src" ] || curl -sL -o "$src" "$url"
  fi
  got=$(sha512sum "$src" | cut -d' ' -f1)
  if [ "$got" = "$hash" ]; then r=ok; else r=MISMATCH; fi
  printf '%s\t%s\t%s\t%s\t%s\n' "$(basename "$f" .pw.toml)" "$fn" "$state" "$r" "$src"
done
