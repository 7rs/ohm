#!/usr/bin/env python3
# usage: fetch_mr.py OUTDIR slug VERSION_NUMBER|latest
# Downloads the Forge 1.20.1 primary file of a Modrinth version into OUTDIR/slug/, checks sha1. Nothing is run.
import sys, json, urllib.request, hashlib, os
out, slug, vnum = sys.argv[1], sys.argv[2], sys.argv[3]
UA = "ohm-research/1.0 (generic)"
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60))
vs = get(f"https://api.modrinth.com/v2/project/{slug}/version")
hits = [v for v in vs if "forge" in v["loaders"] and "1.20.1" in v["game_versions"] and (vnum == "latest" or v["version_number"] == vnum)]
if not hits:
    print(slug, vnum, "NO forge 1.20.1 version"); sys.exit(0)
v = hits[0]
f = [x for x in v["files"] if x.get("primary")][0]
d = os.path.join(out, slug); os.makedirs(d, exist_ok=True)
p = os.path.join(d, f["filename"])
data = urllib.request.urlopen(urllib.request.Request(f["url"], headers={"User-Agent": UA}), timeout=120).read()
open(p, "wb").write(data)
sha = hashlib.sha1(data).hexdigest()
ok = sha == f["hashes"]["sha1"]
print(slug, v["version_number"], v["date_published"][:10], v["version_type"], f["filename"], len(data), "sha1 OK" if ok else "SHA1 MISMATCH", "deps:", [(x["dependency_type"], x.get("project_id")) for x in v["dependencies"]])
