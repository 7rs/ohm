#!/usr/bin/env python3
"""Download the installed mod jars from their packwiz metafile URLs and check each against the metafile hash.

usage: dl_installed.py ROWS_JSON OUTDIR
ROWS_JSON: list of [slug, filename, side, url, hash_format, hash, mode, update_keys] (from the metafiles of mods/).
Writes OUTDIR/<filename> and OUTDIR/dl_log.tsv (slug, filename, status, bytes, detail). Nothing is run: jars are only read.
Rows without a URL (CurseForge metadata-only, packwiz mode) are logged as 'nourl'.
"""
import sys, os, json, hashlib, urllib.request, concurrent.futures as cf

rows = json.load(open(sys.argv[1]))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
UA = "ohm-research/1.0 (modpack research)"


def get(row):
    slug, fn, side, url, hfmt, h, mode, upd = row
    if not url:
        return (slug, fn, "nourl", 0, "no download url in metafile")
    dest = os.path.join(out, fn)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=120) as r:
            data = r.read()
        with open(dest, "wb") as f:
            f.write(data)
        if hfmt and h:
            hh = hashlib.new(hfmt, data).hexdigest()
            if hh != h:
                return (slug, fn, "hash-mismatch", len(data), f"{hfmt} {hh[:16]} != {h[:16]}")
        return (slug, fn, "ok", len(data), hfmt)
    except Exception as e:
        return (slug, fn, "error", 0, repr(e)[:200])


with cf.ThreadPoolExecutor(max_workers=8) as ex:
    res = list(ex.map(get, rows))

with open(os.path.join(out, "dl_log.tsv"), "w") as f:
    for r in res:
        f.write("\t".join(str(x) for x in r) + "\n")
from collections import Counter
print(Counter(r[2] for r in res), "total bytes", sum(r[3] for r in res))
