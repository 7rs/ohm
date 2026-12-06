#!/usr/bin/env python3
"""Read-only: list which jars reference the clone/respawn events and attribute copy calls.
Scans the constant pool text of every .class entry (nothing is loaded or run).
usage: clone_scan.py OUT.tsv JAR_DIR"""
import sys, os, zipfile, glob
out, root = sys.argv[1], sys.argv[2]
KEYS = {
    "Clone": b"PlayerEvent$Clone",
    "Respawn": b"PlayerEvent$PlayerRespawnEvent",
    "DimChange": b"PlayerEvent$PlayerChangedDimensionEvent",
    "assignValues": b"assignValues",
    "restoreFrom": b"restoreFrom",
    "AttributeMapAccess": b"getAttributes",
}
rows = []
for jar in sorted(glob.glob(os.path.join(root, "**", "*.jar"), recursive=True)):
    hits = {k: [] for k in KEYS}
    try:
        with zipfile.ZipFile(jar) as z:
            for n in z.namelist():
                if not n.endswith(".class"):
                    continue
                b = z.read(n)
                for k, pat in KEYS.items():
                    if pat in b:
                        hits[k].append(n)
    except Exception as e:
        rows.append((os.path.relpath(jar, root), "ERR " + str(e)))
        continue
    if any(hits.values()):
        rows.append((os.path.relpath(jar, root),
                     "; ".join(f"{k}={len(v)}" for k, v in hits.items() if v),
                     "; ".join(sorted({c.rsplit('/',1)[-1] for k in ('Clone','Respawn','DimChange','assignValues','restoreFrom') for c in hits[k]})[:400])))
with open(out, "w") as f:
    f.write("jar\tcounts\tclasses\n")
    for r in rows:
        f.write("\t".join(r) + "\n")
print(len(rows), "jars with at least one key")
