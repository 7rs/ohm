# Coverage report

The result is provisional. The skill's convergence test (three rounds, two reconciled third-party inventories, a held-back inventory) was not run: this is a one-round search of a small market (resource packs for one version), not an exhaustive enumeration. Do not call the alternatives list complete.

## What was covered

- Round 1 on Modrinth: 10 generic and 10 mod-specific search terms (`sources.md`), project type `resourcepack`, version 1.20.1. The first 10 searches returned 40 hits each at most; 100+ distinct dark or OreUI-style projects were seen in the results, sorted by relevance. 29 candidates were chosen by downloads, recency, mod coverage and name relevance, and all 29 were downloaded, hash-checked, extracted and measured (`products.csv`, `data/pack_matrix.csv`). 5 more extracted folders are alternative builds of the same projects (Mandala's v5 and v4.5, Ore4J O4J-3.3.0, Colourful Containers 1.21.4, UDR itself).
- Round 1 on CurseForge: 12 projects through the cfwidget mirror (downloads and newest 1.20.1 file only; zips not downloaded from CurseForge, because the same files are on Modrinth for the packs that have both).
- The two packs asked for: complete read of both zips, every file path, the `pack.mcmeta`, both lang sets, both core shaders, the author's tracker (12 issues).
- The 182 installed jars: namespaces, GUI PNG paths, class-string references to vanilla GUI textures and to sprite paths, the 0x404040 constant.

## Not covered

- About 80 further small dark packs in the Modrinth results (under about 40 k downloads, for example Dark GUI, Dark Mode Ultra, Plain Dark siblings, Simple Voice Chat Dark Theme, Jade Better Dark Theme, Dark Coffee JEI and Curios add-ons, Curios Dark Mode, Mandala Iron's Spellbooks, Improved Applied Energistics 2, Whimscape x EMI): listed or seen, not downloaded. Jade Better Dark Theme (161 k downloads) and Dark Coffee's JEI and Curios add-ons were not read.
- CurseForge-only packs: not searched by the CurseForge site (403). A WebSearch of the market was not repeated per pack.
- Pack previews (images): only `widgets.png` and `inventory.png` of UDR were opened. Visual style, contrast and consistency were not judged except by file lists.
- Textures drawn by code (tooltips, many mod GUIs) and screens built from several textures: coverage is counted by file paths, so a mod that composes its GUI from files the pack does not list is counted as light even if the pack recolors a shared part (for example vanilla slots). `stays light` is inference.
- Mods that load textures from nested jars (Jar-in-Jar) or build paths at run time were not scanned.
- Anything at run time (see `comparison.md`, "Not checked").

## Evidence levels

All counts, paths, shader and lang contents: Measured by reading. Platform downloads and dates: Measured (API and mirror). Lite versus Full: Claimed (author's table) plus Measured by reading of the Lite zip. Effects (legibility, which text is recolored, jtrans, Oculus and the core shader): inference.

## Scratch layout the scripts expect

`<scratch>/api/` (Modrinth and cfwidget JSON), `<scratch>/dl/<name>/pack.zip`, `<scratch>/x/<name>/` (extracted, one folder per pack), `<scratch>/scan/` (`jar_gui_png.tsv`, `vanilla_gui_png.txt`, `modids.tsv`, `jar_ns.tsv`, `guirefs.tsv`, `ownassets.tsv`, `udr_gui_paths.txt`). The scan files were produced with `7z l -slt` and `7z e -so ... -r '*.class' | grep -a -o` over the instance's jars; `data/` holds the ones the result depends on. Scratch files are not kept in the repository.

| Script | Purpose |
| --- | --- |
| `cands.js`, `dlall.js`, `dlver.js` | Modrinth lookups, download, hash check, extraction |
| `analyze.js`, `coverage.js`, `detail.js`, `ledger.js`, `products.js` | pack metadata and the coverage matrix |
| `pair.js`, `overlap.js`, `join.js`, `own.js` | file overlaps, jar references to vanilla textures |
| `search.sh`, `sres.js`, `cf.js`, `vers.js`, `v120.js`, `chlog.js` | search, mirror and version summaries |
