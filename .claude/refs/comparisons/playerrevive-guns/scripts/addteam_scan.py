import zipfile, sys, os
needles = [b'(Ljava/lang/String;Lnet/minecraft/world/scores/PlayerTeam;)Z', b'(Lnet/minecraft/world/scores/PlayerTeam;)V']
total_jars = 0; total_classes = 0; hits = []
for d in sys.argv[1:]:
    for f in sorted(os.listdir(d)):
        if not f.endswith('.jar'): continue
        p = os.path.join(d, f)
        try: z = zipfile.ZipFile(p)
        except Exception as e: print('ERR', f, e); continue
        total_jars += 1
        for n in z.namelist():
            if n.endswith('.class'):
                total_classes += 1
                data = z.read(n)
                if needles[0] in data:
                    hits.append((f, n))
print('jars', total_jars, 'classes', total_classes)
for h in hits: print('addPlayerToTeam descriptor:', h)
