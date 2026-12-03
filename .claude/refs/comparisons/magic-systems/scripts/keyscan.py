#!/usr/bin/env python3
"""Read the default key codes of KeyMapping constructor calls from jars (javap -c: disassembly only, nothing is run).

usage: keyscan.py WORK_DIR OUT.tsv MARK.tsv JAR [JAR ...]
Each jar: classes whose constant pool names net/minecraft/client/KeyMapping are extracted to WORK_DIR/<jar stem>/
and disassembled. Rows: jar, class, method, name, category, type, key_code, key_name.
MARK.tsv: jars whose classes, json or toml mention 'goety'.
Only direct constant arguments are read; a key that is computed at run time is reported as '?'.
Nested (jar-in-jar) jars are not opened.
"""
import sys, os, zipfile, subprocess, re, shutil

work, out_tsv, mark_tsv = sys.argv[1], sys.argv[2], sys.argv[3]
jars = sys.argv[4:]

NAMES = {32: 'SPACE', 39: 'APOSTROPHE', 44: 'COMMA', 45: 'MINUS', 46: 'PERIOD', 47: 'SLASH', 59: 'SEMICOLON',
         61: 'EQUAL', 91: 'LEFT_BRACKET', 92: 'BACKSLASH', 93: 'RIGHT_BRACKET', 96: 'GRAVE', 256: 'ESCAPE',
         257: 'ENTER', 258: 'TAB', 259: 'BACKSPACE', 260: 'INSERT', 261: 'DELETE', 262: 'RIGHT', 263: 'LEFT',
         264: 'DOWN', 265: 'UP', 266: 'PAGE_UP', 267: 'PAGE_DOWN', 268: 'HOME', 269: 'END', 280: 'CAPS_LOCK',
         281: 'SCROLL_LOCK', 282: 'NUM_LOCK', 283: 'PRINT_SCREEN', 284: 'PAUSE', 330: 'KP_DECIMAL', 331: 'KP_DIVIDE',
         332: 'KP_MULTIPLY', 333: 'KP_SUBTRACT', 334: 'KP_ADD', 335: 'KP_ENTER', 336: 'KP_EQUAL', 340: 'LEFT_SHIFT',
         341: 'LEFT_CONTROL', 342: 'LEFT_ALT', 343: 'LEFT_SUPER', 344: 'RIGHT_SHIFT', 345: 'RIGHT_CONTROL',
         346: 'RIGHT_ALT', 347: 'RIGHT_SUPER', 348: 'MENU', -1: 'UNKNOWN'}
for c in range(65, 91):
    NAMES[c] = chr(c)
for d in range(48, 58):
    NAMES[d] = str(d - 48)
for i in range(25):
    NAMES[290 + i] = 'F%d' % (i + 1)
for k in range(10):
    NAMES[320 + k] = 'KP_%d' % k


def key_name(code):
    return NAMES.get(code, 'code%d' % code)


def params_of(desc):
    """Split a method descriptor's parameters into [(code, class_or_None)]."""
    inner = desc[1:desc.index(')')]
    out, i = [], 0
    while i < len(inner):
        ch = inner[i]
        if ch == 'L':
            j = inner.index(';', i)
            out.append(('L', inner[i + 1:j]))
            i = j + 1
        elif ch == '[':
            # arrays: count the dimension and the element
            j = i
            while inner[j] == '[':
                j += 1
            if inner[j] == 'L':
                k = inner.index(';', j)
                out.append(('[', None))
                i = k + 1
            else:
                out.append(('[', None))
                i = j + 1
        else:
            out.append((ch, None))
            i += 1
    return out


def return_of(desc):
    return desc[desc.index(')') + 1:]


CLASS_RE = re.compile(r'^(?:public |final |abstract |private |protected |static )*(?:class|interface|enum|record) ([\w.$]+)')
INS_RE = re.compile(r'^\s+\d+: (\w+)\s*(.*)$')
METHOD_RE = re.compile(r'^  \S.*(\(.*\)|static \{\});\s*$')
INVOKE_RE = re.compile(r'// (?:Method|InterfaceMethod) ([\w/$]+)\.("?[<>\w$]+"?):(\(.*\))(\S+)\s*$')
FIELD_RE = re.compile(r'// Field ([\w/$]+)\.(\w+):')


def parse_javap(text, slug, jar_name, rows):
    cls = None
    pushes = []
    method = None
    for line in text.splitlines():
        m = CLASS_RE.match(line)
        if m and not line.startswith(' '):
            cls = m.group(1)
            continue
        if line.startswith('  ') and not line.startswith('   ') and METHOD_RE.match(line):
            method = line.strip().rstrip(';')
            pushes = []
            continue
        m = INS_RE.match(line)
        if not m or method is None:
            continue
        op, rest = m.group(1), m.group(2)
        if op in ('ldc', 'ldc_w', 'ldc2_w'):
            c = rest.split('//', 1)[1].strip() if '//' in rest else ''
            if c.startswith('String '):
                pushes.append(('s', c[7:]))
            elif c.startswith('int '):
                pushes.append(('i', int(c[4:])))
            else:
                pushes.append(('?', None))
        elif op in ('bipush', 'sipush'):
            pushes.append(('i', int(rest.split()[0])))
        elif op.startswith('iconst_'):
            v = op[7:]
            pushes.append(('i', -1 if v == 'm1' else int(v)))
        elif op == 'getstatic':
            fm = FIELD_RE.search(rest)
            pushes.append(('x', fm.group(2) if fm else '?'))
        elif op == 'invokespecial' and '"<init>"' in rest or (op == 'invokespecial' and '<init>' in rest):
            im = INVOKE_RE.search(rest)
            if im and im.group(1) == 'net/minecraft/client/KeyMapping':
                params = params_of(im.group(3) + im.group(4))
                n = len(params)
                args = pushes[-n:] if len(pushes) >= n else [('?', None)] * n
                pushes = pushes[:-n] if len(pushes) >= n else []
                name = args[0][1] if args[0][0] == 's' else '?'
                cat = args[-1][1] if args[-1][0] == 's' else '?'
                kidx = next((k for k, p in enumerate(params) if p[0] == 'I'), None)
                tidx = next((k for k, p in enumerate(params) if p[0] == 'L' and p[1] and p[1].endswith('InputConstants$Type')), None)
                key = args[kidx] if kidx is not None else ('?', None)
                typ = args[tidx][1] if tidx is not None and args[tidx][0] == 'x' else 'KEYSYM'
                if key[0] == 'i':
                    kc, kn = str(key[1]), key_name(key[1]) if typ != 'MOUSE' else 'mouse%d' % key[1]
                else:
                    kc, kn = '?', '?'
                rows.append([jar_name, cls or '?', method, name, cat, typ, kc, kn])
            else:
                if return_of((im.group(3) + im.group(4)) if im else '()V') != 'V':
                    pushes.append(('?', None))
        elif op.startswith('invoke'):
            im = INVOKE_RE.search(rest)
            if im and return_of(im.group(3) + im.group(4)) != 'V':
                pushes.append(('?', None))
        elif op in ('new', 'dup', 'aload', 'aload_0', 'aload_1', 'aload_2', 'aload_3', 'iload', 'iload_0', 'iload_1',
                    'iload_2', 'iload_3', 'getfield', 'aconst_null', 'anewarray', 'newarray', 'arraylength',
                    'iadd', 'isub', 'imul', 'idiv', 'iand', 'ior', 'ixor', 'ishl', 'ishr', 'i2d', 'i2f', 'i2l'):
            pushes.append(('?', None))
        if len(pushes) > 200:
            pushes = pushes[-50:]


def main():
    os.makedirs(work, exist_ok=True)
    rows, marks = [], []
    for jar in jars:
        slug = os.path.basename(os.path.dirname(jar))
        stem = os.path.splitext(os.path.basename(jar))[0]
        dest = os.path.join(work, 'keyscan', stem)
        try:
            z = zipfile.ZipFile(jar)
        except Exception as e:
            print('skip', jar, e)
            continue
        names = z.namelist()
        keep, mention = [], False
        for n in names:
            if n.endswith('.class'):
                data = z.read(n)
                if b'net/minecraft/client/KeyMapping' in data:
                    keep.append(n)
                if not mention and b'goety' in data:
                    mention = True
            elif n.endswith('.json') or n.endswith('.toml'):
                if not mention and b'goety' in z.read(n):
                    mention = True
        if mention:
            marks.append([slug, os.path.basename(jar)])
        if not keep:
            continue
        if os.path.isdir(dest):
            shutil.rmtree(dest)
        for n in keep:
            z.extract(n, dest)
        classes = [n[:-6].replace('/', '.') for n in keep]
        res = subprocess.run(['javap', '-c', '-p', '-cp', dest] + classes, capture_output=True, text=True)
        parse_javap(res.stdout, slug, stem, rows)
    with open(out_tsv, 'w', encoding='utf-8') as f:
        f.write('jar\tclass\tmethod\tname\tcategory\ttype\tkey_code\tkey_name\n')
        for r in rows:
            f.write('\t'.join(str(x) for x in r) + '\n')
    with open(mark_tsv, 'w', encoding='utf-8') as f:
        f.write('slug\tjar\n')
        for r in marks:
            f.write('\t'.join(r) + '\n')
    print('mappings', len(rows), 'jars with goety mention', len(marks), 'jars with KeyMapping', len(set(r[0] for r in rows)))


if __name__ == '__main__':
    main()
