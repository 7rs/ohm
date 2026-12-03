"""Read Mixin annotations from .class files as data. Never loads or runs them.

usage: python -I mixin_index.py OUT.csv ROOT [ROOT ...]
Each ROOT is a directory holding one extracted jar per sub-directory (or one jar's files).
Row: mod, class, target class, injector kind, method string, at value, at target
"""
import csv
import os
import struct
import sys

INJ = ("Inject", "Redirect", "ModifyConstant", "ModifyArg", "ModifyArgs", "ModifyVariable",
       "Overwrite", "ModifyExpressionValue", "ModifyReturnValue", "ModifyReceiver",
       "WrapOperation", "WrapWithCondition", "WrapMethod", "Accessor", "Invoker", "Shadow")


def parse(data):
    p = 8
    n = struct.unpack(">H", data[p:p + 2])[0]
    p += 2
    cp = [None] * n
    i = 1
    while i < n:
        t = data[p]
        p += 1
        if t == 1:
            ln = struct.unpack(">H", data[p:p + 2])[0]
            cp[i] = ("u", data[p + 2:p + 2 + ln].decode("utf-8", "replace"))
            p += 2 + ln
        elif t in (3, 4):
            p += 4
        elif t in (5, 6):
            p += 8
            i += 1
        elif t in (7, 8, 16, 19, 20):
            cp[i] = ("r", struct.unpack(">H", data[p:p + 2])[0])
            p += 2
        elif t in (9, 10, 11, 12, 17, 18):
            p += 4
        elif t == 15:
            p += 3
        else:
            raise ValueError("tag %d" % t)
        i += 1

    def u(k):
        e = cp[k]
        if e is None:
            return ""
        if e[0] == "r":
            return u(e[1])
        return e[1]

    p += 6  # access, this, super
    ni = struct.unpack(">H", data[p:p + 2])[0]
    p += 2 + 2 * ni

    def ann(p):
        ty = u(struct.unpack(">H", data[p:p + 2])[0])
        np_ = struct.unpack(">H", data[p + 2:p + 4])[0]
        p += 4
        vals = {}
        for _ in range(np_):
            name = u(struct.unpack(">H", data[p:p + 2])[0])
            v, p = ev(p + 2)
            vals[name] = v
        return (ty, vals), p

    def ev(p):
        tag = chr(data[p])
        p += 1
        if tag in "BCDFIJSZs":
            return u(struct.unpack(">H", data[p:p + 2])[0]), p + 2
        if tag == "e":
            return u(struct.unpack(">H", data[p + 2:p + 4])[0]), p + 4
        if tag == "c":
            return u(struct.unpack(">H", data[p:p + 2])[0]), p + 2
        if tag == "@":
            a, p = ann(p)
            return a, p
        if tag == "[":
            k = struct.unpack(">H", data[p:p + 2])[0]
            p += 2
            out = []
            for _ in range(k):
                v, p = ev(p)
                out.append(v)
            return out, p
        raise ValueError("ev " + tag)

    def attrs(p):
        k = struct.unpack(">H", data[p:p + 2])[0]
        p += 2
        anns = []
        for _ in range(k):
            nm = u(struct.unpack(">H", data[p:p + 2])[0])
            ln = struct.unpack(">I", data[p + 2:p + 6])[0]
            q = p + 6
            if nm in ("RuntimeInvisibleAnnotations", "RuntimeVisibleAnnotations"):
                c = struct.unpack(">H", data[q:q + 2])[0]
                q += 2
                for _ in range(c):
                    a, q = ann(q)
                    anns.append(a)
            p += 6 + ln
        return anns, p

    for _ in range(2):  # fields, methods
        pass
    nf = struct.unpack(">H", data[p:p + 2])[0]
    p += 2
    for _ in range(nf):
        p += 6
        _, p = attrs(p)
    nm_ = struct.unpack(">H", data[p:p + 2])[0]
    p += 2
    methods = []
    for _ in range(nm_):
        name = u(struct.unpack(">H", data[p + 2:p + 4])[0])
        p += 6
        a, p = attrs(p)
        methods.append((name, a))
    cls, p = attrs(p)
    return cls, methods


def short(s):
    s = s.strip()
    if s.startswith("L") and s.endswith(";"):
        s = s[1:-1]
    return s


def flat(v):
    if isinstance(v, list):
        return [x for e in v for x in flat(e)]
    if isinstance(v, tuple):
        return flat(list(v[1].values()))
    return [v]


def main():
    out = sys.argv[1]
    rows = []
    for root in sys.argv[2:]:
        for dp, _, fs in os.walk(root):
            if "mixin" not in dp.lower():
                continue
            for f in fs:
                if not f.endswith(".class"):
                    continue
                path = os.path.join(dp, f)
                rel = os.path.relpath(path, root).replace("\\", "/")
                mod = rel.split("/")[0]
                try:
                    cls, methods = parse(open(path, "rb").read())
                except Exception as e:  # noqa
                    rows.append([mod, rel, "PARSE_ERROR", str(e), "", "", ""])
                    continue
                targets = []
                for ty, vals in cls:
                    if ty.endswith("/Mixin;"):
                        for k in ("value", "targets"):
                            for t in flat(vals.get(k, [])):
                                targets.append(short(t).replace(".", "/"))
                if not targets:
                    continue
                for name, anns in methods:
                    for ty, vals in anns:
                        kind = ty.rsplit("/", 1)[-1].rstrip(";")
                        if kind not in INJ:
                            continue
                        meth = ",".join(flat(vals.get("method", vals.get("target", []))))
                        at = vals.get("at")
                        atv = ""
                        att = ""
                        if at is not None:
                            ats = at if isinstance(at, list) else [at]
                            atv = ";".join(a[1].get("value", "") for a in ats if isinstance(a, tuple))
                            att = ";".join(a[1].get("target", "") for a in ats if isinstance(a, tuple))
                        for t in targets:
                            rows.append([mod, rel, t, kind, meth or name, atv, att])
    with open(out, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["mod", "class", "target", "kind", "method", "at_value", "at_target"])
        w.writerows(rows)
    print(len(rows), "rows")


main()
