#!/usr/bin/env python3
"""Resolve a candidate jar's Mixin targets to the names the game uses (SRG), then list every
@Overwrite of an installed jar on a method the candidate also hooks.

usage: mixin_resolve.py CANDIDATES.tsv INSTALLED.tsv CANDIDATE_JAR CAND_JAR_SUBSTRING

Why it exists: mixin_overlap.py compares names as written. A candidate written against Mojmap
names (getBlockState) and an installed mod written against SRG names (m_8055_) then never match,
although they hook the same method. Here the candidate's own refmap (the MixinConfigs entry of
META-INF/MANIFEST.MF, read from the jar) maps each Mojmap name to its SRG name.

Output: one line per (candidate hook, installed Overwrite) pair on the same class and method.
Nothing is run: class files and JSON are read from the zip only.
"""
import csv, json, re, sys, zipfile


def read_refmaps(jar):
    z = zipfile.ZipFile(jar)
    maps = {}
    configs = []
    mf = z.read("META-INF/MANIFEST.MF").decode("utf8", "replace") if "META-INF/MANIFEST.MF" in z.namelist() else ""
    m = re.search(r"MixinConfigs:\s*(.+)", mf)
    if m:
        configs = [c.strip() for c in m.group(1).split(",") if c.strip()]
    for name in z.namelist():
        if name.endswith(".mixins.json") and (not configs or name in configs):
            cfg = json.loads(z.read(name).decode("utf8", "replace"))
            ref = cfg.get("refmap")
            if ref and ref in z.namelist():
                maps[name] = json.loads(z.read(ref).decode("utf8", "replace")).get("mappings", {})
    # merge: key -> {orig: srg}
    merged = {}
    for mp in maps.values():
        for cls_key, entries in mp.items():
            merged.setdefault(cls_key.split("/")[-1], {}).update(entries)
    return merged


def name_of(s):
    if not s:
        return None
    n = re.search(r"(m_\d+_)", s)
    if n:
        return n.group(1)
    return s.split("(")[0].split(";")[-1]


def srg_name(refs, mixin_class, pattern):
    entries = refs.get(mixin_class.split(".")[-1], {})
    if pattern in entries:
        return name_of(entries[pattern])
    return name_of(pattern)


def main():
    cand_tsv, inst_tsv, cand_jar, cand_sub = sys.argv[1:5]
    refs = read_refmaps(cand_jar)
    cand = [r for r in csv.DictReader(open(cand_tsv), delimiter="\t")
            if r["kind"] not in ("CLASS", "Accessor", "Invoker") and r["method_patterns"] and cand_sub in r["jar"]]
    inst = [r for r in csv.DictReader(open(inst_tsv), delimiter="\t") if r["kind"] == "Overwrite"]
    hooks = set()
    for c in cand:
        for p in c["method_patterns"].split("|"):
            p = p.strip()
            if p:
                hooks.add((c["target_class"], srg_name(refs, c["mixin_class"], p), c["kind"], c["mixin_class"].split(".")[-1], p[:70]))
    print(f"candidate hook rows with a method: {len(cand)}; distinct hooked methods (SRG): {len({h[:2] for h in hooks})}; installed Overwrite rows: {len(inst)}")
    hits = 0
    for tc, mname, kind, cls, pat in sorted(hooks):
        for r in inst:
            if r["target_class"] == tc and name_of(r["method_patterns"]) == mname:
                hits += 1
                print(f"OVERWRITE {tc} {mname} | candidate {kind} {cls} [{pat}] | installed {r['jar'].split('/')[0]} {r['mixin_class'].split('.')[-1]} {r['method_patterns']}")
    print(f"overwrite overlaps: {hits}")


if __name__ == "__main__":
    main()
