# Coverage report

Not exhaustive; provisional. The skill's convergence test (3 rounds, a last round with 0 new items, two reconciled third-party inventories) was not run.

- Round 1 only: 32 Modrinth search queries (`sound`, `sounds`, `audio`, `ambient`, `ambience`, `footsteps`, `footstep`, `reverb`, `sound physics`, `sound occlusion`, `sound muffler`, `volume`, `music`, `jukebox`, `mono`, `sound culling`, `sound engine`, `sound variety`, `dynamic surroundings`, `immersive sounds`, `enhanced sounds`, `OpenAL`, `better sounds`, `sound lag`, `sound limit`, `subtitles`, `mob sounds`, `block sounds`, `UI sounds`, `soundtrack`, `weather sounds`, `cave sounds`) returned 243 unique Forge 1.20.1 projects (`data/scan_round1.json`, `products.csv`). Each query was cut at 40 hits by downloads, so low-download mods can be missing.
- Researched: the five candidates (jars read) and 20 competitors (versions, dependencies and dates from the Modrinth API; jars not read).
- Not covered: CurseForge (no CurseForge page was looked up; newer files may exist there), a second and third discovery round, third-party inventories, CurseForge-only mods, resource packs beyond 3 queries, and mods that do not use the search words (footsteps: only Presence Footsteps [FORGE] was found).
- Evidence-level share for the five candidates: Measured and Measured by reading for function, dependencies, side, dates, downloads and Mixin targets; Claimed for compatibility statements; nothing at run time.
- The 243-row list holds many mods that are not audio enhancement (music-disc content, mob packs, weapon packs); they were not classified.
