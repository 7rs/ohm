#!/usr/bin/env python3
"""Step 1 filter check for candidates: find the newest Forge 1.20.1 version on Modrinth,
download its primary jar into WORKDIR/<slug>/<filename>, verify the SHA-1 the API gives, and
read the loader metadata from the zip listing (no extraction, nothing is run).
Also prints the Modrinth project fields the filter needs.

usage: fetch_candidates.py WORKDIR slug [slug ...]
"""
import sys, os, json, hashlib, zipfile, tomllib, urllib.request, urllib.parse

WORK = sys.argv[1]
UA = "mod-researcher/1.0 (modpack research)"


def get_json(url):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60))


def fetch(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=300).read()
    with open(path, "wb") as f:
        f.write(data)


def loader_info(path):
    names = set()
    with zipfile.ZipFile(path) as z:
        names = set(z.namelist())
        out = {"mods.toml": "META-INF/mods.toml" in names,
               "neoforge.mods.toml": "META-INF/neoforge.mods.toml" in names,
               "fabric.mod.json": "fabric.mod.json" in names,
               "quilt.mod.json": "quilt.mod.json" in names}
        mods = []
        if out["mods.toml"]:
            d = tomllib.loads(z.read("META-INF/mods.toml").decode("utf-8", "replace"))
            for m in d.get("mods", []):
                mods.append((m.get("modId"), m.get("version")))
            out["loaderVersion"] = d.get("loaderVersion")
            out["mc_range"] = [dep.get("versionRange") for dep in d.get("dependencies", {}).get(mods[0][0] if mods else "", [])
                               if dep.get("modId") == "minecraft"]
            deps = d.get("dependencies", {})
            out["deps"] = {k: [(x.get("modId"), x.get("mandatory"), x.get("versionRange"), x.get("side")) for x in v]
                           for k, v in deps.items()}
        out["mods"] = mods
        out["nested_jars"] = sum(1 for n in names if n.startswith("META-INF/jarjar/") and n.endswith(".jar"))
    return out


for slug in sys.argv[2:]:
    try:
        p = get_json(f"https://api.modrinth.com/v2/project/{slug}")
        vs = get_json(f"https://api.modrinth.com/v2/project/{slug}/version")
    except Exception as e:
        print(f"== {slug}: ERR {e}")
        continue
    print(f"== {slug}: {p['title']} | dl={p['downloads']} | updated={p['updated'][:10]} | "
          f"client={p['client_side']} server={p['server_side']} | src={p.get('source_url')} | issues={p.get('issues_url')}")
    cand = [v for v in vs if "forge" in v["loaders"] and "1.20.1" in v["game_versions"]]
    if not cand:
        print("   no Forge 1.20.1 version")
        continue
    v = cand[0]
    f = next((x for x in v["files"] if x.get("primary")), v["files"][0])
    path = os.path.join(WORK, slug, f["filename"])
    try:
        fetch(f["url"], path)
    except Exception as e:
        print(f"   download ERR {e}")
        continue
    sha1 = hashlib.sha1(open(path, "rb").read()).hexdigest()
    ok = sha1 == f["hashes"].get("sha1")
    info = loader_info(path)
    print(f"   version {v['version_number']} {v['date_published'][:10]} {v['version_type']} loaders={v['loaders']} "
          f"file={f['filename']} size={f['size']} sha1_ok={ok}")
    print(f"   jar: mods.toml={info['mods.toml']} neoforge.mods.toml={info['neoforge.mods.toml']} "
          f"fabric.mod.json={info['fabric.mod.json']} quilt.mod.json={info['quilt.mod.json']} "
          f"jarjar={info['nested_jars']} mods={info['mods']} loaderVersion={info.get('loaderVersion')}")
    if info["mods.toml"]:
        print(f"   mc_range={info.get('mc_range')} deps={info.get('deps')}")
    print(f"   path={path}")
