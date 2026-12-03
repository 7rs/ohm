#!/usr/bin/env python3
"""Print method calls with their constant arguments, read from javap -c -p -constants output of one class.
usage: calls_with_args.py CLASSNAME_DOTTED ROOT_DIR OWNER_SUBSTRING [OWNER_SUBSTRING ...]
Simulates the operand stack for push instructions (iconst, bipush, sipush, fconst, ldc, new, dup, getstatic, aload)
and prints each invoke whose owner contains one of the substrings, with the values it received
(constants as written, refs as 'ref:<text>', builder objects as 'new:<class>'). Nothing is run from the jar."""
import sys, re, subprocess
cls, root = sys.argv[1], sys.argv[2]
owners = sys.argv[3:]
out = subprocess.run(["javap", "-c", "-p", "-constants", "-cp", root, cls], capture_output=True, text=True).stdout
def nparams(desc):
    # desc like (Ljava/lang/String;F)Lx; -> list of param tokens
    s = desc[desc.index("(") + 1:desc.index(")")]
    out_, i = [], 0
    while i < len(s):
        c = s[i]
        if c in "ZBCSIFJD": out_.append(c); i += 1
        elif c == "L": j = s.index(";", i); out_.append(s[i:j + 1]); i = j + 1
        elif c == "[":
            j = i
            while s[j] == "[": j += 1
            if s[j] == "L": k = s.index(";", j); out_.append(s[i:k + 1]); i = k + 1
            else: out_.append(s[i:j + 1]); i = j + 1
        else: i += 1
    return out_
def ret(desc):
    return desc[desc.index(")") + 1:]
stack, method, lines_out = [], "", []
for raw in out.splitlines():
    line = raw.strip()
    if raw and not raw.startswith(" ") and raw.endswith(";") is False and "(" in raw and raw.rstrip().endswith(")") is False and ":" not in raw[:5]:
        pass
    m = re.match(r"^\s{2,}(?:public|private|protected|static|final|synchronized|native|abstract)[^=]*\(.*\)(?: throws .*)?;$", raw) or re.match(r"^\s{2}\S.*\(.*\)\s*;?$", raw)
    if raw.startswith("  ") and not raw.startswith("    ") and "(" in raw and raw.rstrip().endswith(";"):
        method = raw.strip(); stack = []; continue
    m = re.match(r"^\s+\d+: (\w+)\s*(.*?)\s*(?://\s*(.*))?$", raw)
    if not m: continue
    op, arg, com = m.group(1), m.group(2) or "", m.group(3) or ""
    if op in ("iconst_m1",): stack.append(-1)
    elif re.match(r"iconst_\d$", op): stack.append(int(op[-1]))
    elif op in ("bipush", "sipush"): stack.append(int(arg))
    elif re.match(r"fconst_\d$", op): stack.append(float(op[-1]))
    elif op in ("ldc", "ldc_w", "ldc2_w"):
        mm = re.match(r"(int|float|String|double|long|class)\s(.*)", com)
        if mm:
            t, v = mm.group(1), mm.group(2)
            if t == "String": stack.append(v.strip('"'))
            elif t in ("int", "long"): stack.append(int(v.split()[0]) if re.match(r"-?\d+$", v.split()[0]) else v)
            elif t in ("float", "double"):
                try: stack.append(float(v.rstrip("fFdD")))
                except ValueError: stack.append(v)
            else: stack.append("class:" + v)
        else: stack.append("?")
    elif op == "new": stack.append("new:" + com.replace("class ", "").strip())
    elif op == "dup": stack.append(stack[-1] if stack else "?")
    elif op.startswith("aload") or op == "getstatic": stack.append("ref:" + (com or arg))
    elif op in ("iload", "fload", "iload_0", "iload_1", "iload_2", "iload_3", "fload_0", "fload_1", "fload_2", "fload_3") : stack.append("var")
    elif op in ("i2f", "f2i", "checkcast"): pass
    elif op == "newarray" or op == "anewarray":
        stack.pop() if stack else None; stack.append("arr")
    elif op in ("bastore", "iastore", "fastore", "aastore", "castore"):
        for _ in range(3):
            if stack: stack.pop()
    elif op in ("putfield",): 
        for _ in range(2):
            if stack: stack.pop()
    elif op in ("putstatic", "pop", "getfield", "areturn", "ireturn", "freturn", "invokeinterface_pop"):
        if stack and op != "getfield": stack.pop()
        elif op == "getfield" and stack: stack.pop(); stack.append("ref:field")
    elif op.startswith("invoke"):
        mm = re.search(r"(?:Method|InterfaceMethod)\s+(\S+)\.(\S+?):(\(.*)$", com)
        if not mm: continue
        owner, name, desc = mm.group(1), mm.group(2), mm.group(3)
        params = nparams(desc)
        args = [stack.pop() for _ in params][::-1] if params else []
        args = args[::1]
        static = op == "invokestatic"
        recv = None if static else (stack.pop() if stack else "?")
        if name == "<init>" and not static:
            # the new object: the dup copy at top now replaces the new: marker
            if stack and isinstance(stack[-1], str) and stack[-1].startswith("new:"):
                stack[-1] = "obj:" + owner + "(" + ", ".join(map(str, args)) + ")"
            if any(o in owner for o in owners):
                lines_out.append(f"{method[:80]} | {owner}.<init>({', '.join(map(str, args))})")
            continue
        if any(o in owner for o in owners):
            lines_out.append(f"{method[:80]} | {owner.split('/')[-1]}.{name}({', '.join(map(str, args))})")
        if ret(desc) != "V":
            stack.append(f"ret:{name}")
for l in lines_out: print(l)
