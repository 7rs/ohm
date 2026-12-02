#!/usr/bin/env python3
# usage: recipes_summary.py DIR_WITH_RECIPE_JSON [name-substring]  -- prints recipe type, ingredients and result of each file (nothing is run from the jar)
import sys, os, json, glob
d = sys.argv[1]; sub = sys.argv[2] if len(sys.argv) > 2 else ""
for p in sorted(glob.glob(os.path.join(d, "**", "*.json"), recursive=True)):
    if sub not in os.path.basename(p): continue
    try: j = json.load(open(p, encoding="utf-8"))
    except Exception as e: print(os.path.basename(p), "ERR", e); continue
    t = j.get("type", "?").replace("minecraft:", "")
    def ing(x):
        if isinstance(x, list): return "[" + "|".join(ing(i) for i in x) + "]"
        if isinstance(x, dict): return x.get("item") or ("tag:" + x.get("tag", "?"))
        return str(x)
    if "pattern" in j:
        keys = {k: ing(v) for k, v in j["key"].items()}
        pat = " / ".join(j["pattern"])
        body = f"pattern[{pat}] key{keys}"
    elif "ingredients" in j:
        body = "ingredients" + str([ing(i) for i in j["ingredients"]])
    else:
        body = json.dumps(j)[:160]
    r = j.get("result", {})
    res = r.get("item", r) if isinstance(r, dict) else r
    cnt = r.get("count", 1) if isinstance(r, dict) else 1
    print(f"{os.path.basename(p)} | {t} | {body} | -> {res} x{cnt}")
