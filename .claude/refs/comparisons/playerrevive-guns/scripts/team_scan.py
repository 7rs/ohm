import zipfile, sys, os
targets = [b'net/minecraft/world/scores/PlayerTeam', b'net/minecraft/world/scores/Scoreboard']
hits = {}
for d in sys.argv[1:]:
    for root, _, files in os.walk(d):
        for f in files:
            if not f.endswith('.jar'):
                continue
            p = os.path.join(root, f)
            try:
                z = zipfile.ZipFile(p)
            except Exception as e:
                print('ERR', f, e); continue
            found = set()
            for n in z.namelist():
                if n.endswith('.class'):
                    data = z.read(n)
                    for t in targets:
                        if t in data:
                            found.add(t.decode().split('/')[-1] + ':' + n)
            if found:
                hits[f] = sorted(found)
for k in sorted(hits):
    print(k, len(hits[k]), [x for x in hits[k]][:4])
