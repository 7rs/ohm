#!/usr/bin/env python3
"""Copy the already-downloaded installed jars into DEST/<slug>/<filename> so that dl_installed.py
finds them as cached and does not download them again, and verify every copy against the hash of
its metafile (the hash in the metafile, not the name of the file). Nothing is run.

usage: prep_installed.py MODS_DIR JARS_DIR DEST
"""
import sys, os, glob, shutil, tomllib, hashlib

mods, jars, dest = sys.argv[1], sys.argv[2], sys.argv[3]
copied, missing, bad = 0, [], []
for fn in sorted(glob.glob(os.path.join(mods, "*.pw.toml"))):
    slug = os.path.basename(fn)[:-8]
    d = tomllib.load(open(fn, "rb"))
    name = d["filename"]
    src = os.path.join(jars, name)
    out = os.path.join(dest, slug)
    os.makedirs(out, exist_ok=True)
    path = os.path.join(out, name)
    if not os.path.exists(src):
        missing.append(slug)
        continue
    if not os.path.exists(path):
        shutil.copyfile(src, path)
        copied += 1
    h = hashlib.new(d["download"]["hash-format"], open(path, "rb").read()).hexdigest()
    if h != d["download"]["hash"]:
        bad.append((slug, name))
print("metafiles:", len(glob.glob(os.path.join(mods, "*.pw.toml"))), "copied:", copied,
      "missing from JARS_DIR (dl_installed.py will download them):", missing,
      "hash mismatch:", bad)
