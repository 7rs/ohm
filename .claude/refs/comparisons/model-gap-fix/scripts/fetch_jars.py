#!/usr/bin/env python3
"""Download jars from a packwiz metafile list or from explicit URLs, verify the hash, write nothing into the repository.

usage:
  fetch_jars.py OUTDIR metafile.pw.toml ...          (installed mods: url + hash from the metafile)
  fetch_jars.py OUTDIR --url NAME URL SHA512|SHA1 ... (explicit files)
Each file goes to OUTDIR/<name>. Prints one TSV row per file: name, status, sha256, bytes, source.
Downloads are untrusted: they are only hashed and read, never run.
"""
import sys, os, hashlib, tomllib, urllib.request

UA = "mod-researcher/1.0 (modpack research)"


def fetch(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r, open(dest, "wb") as f:
        h256 = hashlib.sha256()
        n = 0
        while True:
            b = r.read(1 << 16)
            if not b:
                break
            f.write(b); h256.update(b); n += len(b)
    return h256.hexdigest(), n


def check(path, algo, want):
    h = hashlib.new(algo)
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 16), b""):
            h.update(b)
    return h.hexdigest() == want


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    args = sys.argv[2:]
    jobs = []
    if args and args[0] == "--url":
        a = args[1:]
        for i in range(0, len(a), 3):
            jobs.append((a[i], a[i + 1], a[i + 2].split(":")))
    else:
        for mf in args:
            d = tomllib.load(open(mf, "rb"))
            dl = d.get("download", {})
            if "url" not in dl:
                print(f"{os.path.basename(mf)}\tNO-URL\t-\t-\t{d.get('mode', 'metadata')}")
                continue
            algo = dl.get("hash-format", "sha512")
            jobs.append((d["filename"], dl["url"], [algo, dl["hash"]]))
    for name, url, (algo, want) in jobs:
        dest = os.path.join(out, name)
        try:
            h, n = fetch(url, dest)
            ok = check(dest, algo, want)
            print(f"{name}\t{'OK' if ok else 'HASH-MISMATCH'}\t{h}\t{n}\t{url}")
        except Exception as e:
            print(f"{name}\tERR {e}\t-\t-\t{url}")


if __name__ == "__main__":
    main()
