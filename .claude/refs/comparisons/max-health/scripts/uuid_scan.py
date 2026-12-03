import sys, os, zipfile, re, glob
# usage: uuid_scan.py INSTALLED_DIR UUID [UUID ...]  (reads jars as zip data only; nothing is run)
inst = sys.argv[1]
uuids = [u.encode() for u in sys.argv[2:]]
hits = []
n_jars = 0
n_err = 0
for jar in sorted(glob.glob(os.path.join(inst, '*', '*.jar'))):
    n_jars += 1
    try:
        with zipfile.ZipFile(jar) as z:
            for info in z.infolist():
                if not info.filename.endswith('.class'):
                    continue
                data = z.read(info)
                for u in uuids:
                    if u in data:
                        hits.append((os.path.basename(os.path.dirname(jar)) + '/' + os.path.basename(jar), info.filename, u.decode()))
    except Exception as e:
        n_err += 1
        print('ERR', jar, e)
print('jars read', n_jars, 'errors', n_err)
for h in hits:
    print('HIT', h)
print('hits', len(hits))
