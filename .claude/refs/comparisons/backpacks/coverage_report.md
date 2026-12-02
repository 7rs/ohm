# Coverage report

The result is provisional. The convergence test of the comparison skill (three rounds, last round adds nothing, two reconciled third-party inventories) was not passed. Do not call this list exhaustive.

## What was covered

- Rounds: 1. Modrinth search, ten queries, facets Forge and 1.20.1, limit 30 per query. The `backpack` query returned 30 hits and was not paged further, so more hits may exist. Queries `extra inventory slots` and `wearable storage` returned 0.
- Candidates in the ledger (`products.csv`): 26 rows (3 core rows, the no-mod baseline, 20 backpack or portable-storage mods, 2 excluded 1.12.2 projects). Mods with a jar read: Traveler's Backpack, Sophisticated Backpacks, Sophisticated Core (full), L2 Backpack, Reliable, Packed Up, yyz, Modular, Nyf (mixins and keys only), More Backpack Upgrades (mixins only). The rest: Modrinth metadata only.
- Platforms: Modrinth fully for the search above; CurseForge only by name through CFWidget for five slugs (no crawl, no search of CurseForge listings, no API key). A CurseForge-only backpack mod other than Backpacked could exist and was not looked for.
- Evidence levels: Measured (platform data), Measured by reading (jars, config source, key codes, Mixin rows), Claimed (author summaries of Backpacked and Reliable), inference (stated where used).
- Mixin scan: 10 candidate jars (254 rows) against 176 installed jars (10,797 rows from 140 jars). Hard conflicts: 0 for every candidate.

## What was not covered

- In the game: nothing.
- Backpacked (CurseForge only): jar, dependencies, keys, mixins.
- GitHub trackers: the search stopped at the rate limit; Sophisticated Backpacks was not searched for the pack's stack.
- Inventories: no third-party inventory (list of backpack mods) was reconciled; no holdout set.
- Mods outside the search words (for example mods named after a container, such as "rucksack", "knapsack", "haversack", "bundle", "quiver", "toolbelt", "inventory pouch", or Curios-slot inventory mods) were not searched.
- Add-ons of Sophisticated Backpacks and Backpacked (about a dozen on Modrinth) were seen in the search and not examined.

## Cut items and reasons

- copygirl's Wearable Backpacks, Iron Backpacks: CFWidget lists no 1.20.1 file (1.12.2 only): not available for the pack.
- More Backpack Upgrades: a Refined Storage add-on, not installed.
- All others stay in the ledger with "metadata only"; no one was cut by fame.
