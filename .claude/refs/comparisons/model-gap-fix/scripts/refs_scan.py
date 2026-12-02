#!/usr/bin/env python3
"""Find every class file in the given jars that mentions a name (direct calls, not only Mixins).
Reads zip entries as bytes; nothing is run. Nested jars are not opened.
usage: refs_scan.py OUT.tsv JAR_DIR NAME [NAME ...]
Output TSV: jar, class, names matched (one row per class that contains at least one name)."""
import sys, os, zipfile, glob, csv

out, jar_dir = sys.argv[1], sys.argv[2]
names = [n.encode() for n in sys.argv[3:]]
rows = []
for jar in sorted(glob.glob(os.path.join(jar_dir, "**", "*.jar"), recursive=True)):
    try:
        zf = zipfile.ZipFile(jar)
    except Exception as e:
        rows.append((os.path.basename(jar), "ERR", str(e)))
        continue
    with zf:
        for name in zf.namelist():
            if not name.endswith(".class"):
                continue
            data = zf.read(name)
            hit = [n.decode() for n in names if n in data]
            if hit:
                rows.append((os.path.relpath(jar, jar_dir), name, "|".join(hit)))
with open(out, "w", newline="") as f:
    w = csv.writer(f, delimiter="\t")
    w.writerow(["jar", "class", "names"])
    w.writerows(rows)
print(len(rows), "rows")
