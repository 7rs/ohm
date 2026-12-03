#!/usr/bin/env python3
# usage: material_consts.py ROOT CLASS_DOTTED...  -- javap -c -constants per class; prints the int/float constants of each method (no code from the jar is run)
import sys, subprocess, re
root = sys.argv[1]
for cls in sys.argv[2:]:
    out = subprocess.run(["javap", "-c", "-p", "-constants", "-cp", root, cls], capture_output=True, text=True).stdout
    meth, res = None, {}
    for raw in out.splitlines():
        if raw.startswith("  ") and not raw.startswith("   ") and raw.rstrip().endswith(";") and "(" in raw:
            meth = raw.strip().split("(")[0].split()[-1]; res.setdefault(meth, [])
            continue
        m = re.match(r"^\s+\d+: (\w+)\s*(.*)$", raw)
        if not m or meth is None: continue
        op, arg = m.group(1), m.group(2)
        if op.startswith("iconst_") and op != "iconst_m1": res[meth].append(int(op[-1]))
        elif op == "iconst_m1": res[meth].append(-1)
        elif op in ("bipush", "sipush"): res[meth].append(int(arg.split()[0]))
        elif op.startswith("fconst_"): res[meth].append(float(op[-1]))
        elif op in ("ldc", "ldc_w") and "// float" in arg: res[meth].append(float(arg.split("// float")[1].strip().rstrip("f")))
        elif op in ("ldc", "ldc_w") and "// int" in arg: res[meth].append(int(arg.split("// int")[1].split()[0]))
        elif op == "ldc2_w" or op == "ldc2" : pass
    short = cls.split(".")[-1]
    print(short, {k: v[:10] for k, v in res.items() if v})
