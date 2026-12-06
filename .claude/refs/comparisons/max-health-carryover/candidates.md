# max-health-carryover: candidates (Step 1, fan-out stop)

Question (user, 2026-12-06): the raised max health must survive leaving the End by the exit portal (case b). Case (a), death, is met by Heart Crystals and by the permanent part of Healing Pretty Good, and is out of scope. Record: `.claude/refs/issues.md:487`. Read from the jars, not run: the server makes a new player (`PlayerList.respawn(player, true)`), vanilla copies no attributes in `restoreFrom`, and both heart mods handle `PlayerEvent.Clone` only for a death.

Work directory (outside the repository): `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/` (`installed/`, `installed-mixins.tsv`, `clone_scan.tsv`, `search/`, `mr/`).

Filter applied in Step 1: a Forge 1.20.1 build on the listing (Modrinth API, or CurseForge page or widget). Not yet done (Step 2, profilers): the Forge tag in `mods.toml` of the jar, dependency ranges, the Embeddium and Oculus check. A candidate is kept when it adds permanent max health, or could carry it over (a fix, a stat or attribute keeper, a heart source). Opposite-direction and temporary mods are excluded by function, with the reason below.

Candidate count (not counting "no mod"): 11. Fan-out applies.

## Candidates

Listing data is Claimed until a profiler reads the jar and source. Modrinth downloads are project totals on the Modrinth API; the file figure is the 1.20.1 Forge file's own count.

| Name | Slug | Kind | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Side (listing) | Deps (listing) | Downloads (listing) | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Max Health Fix | max-health-fix | fix (vanilla max-health bug) | https://modrinth.com/mod/max-health-fix | https://www.curseforge.com/minecraft/mc-mods/max-health-fix | https://github.com/Darkhax-Minecraft/Max-Health-Fix | 12.0.4, 2026-02-12, release (`MaxHealthFix-Forge-1.20.1-12.0.4.jar`) | required / required | none | project 2,773,616; file 129,529 | Claimed until read. Listing: "Fixes a bug with max health in Minecraft." A web search summary says the 12.0.3 changelog covers respawn and the End; not read. |
| Stat Tinkerer | stat-tinkerer | stat keeper (keeps stats on death, tinkers with health) | https://modrinth.com/mod/stat-tinkerer | https://www.curseforge.com/minecraft/mc-mods/stats-keeper (title Stat Tinkerer, 3,071,123 downloads; its page lists no Forge 1.20.1 file, only 1.21.x Fabric and NeoForge; the Forge 1.20.1 file is on Modrinth only) | https://github.com/Terrails/stat-tinkerer | 10.1.2, 2023-06-21, release (`stattinkerer-forge-1.20.1-10.1.2.jar`) | required / required | none | project 43,718; file 243 | Claimed until read. Listing: "Keep various stats on death, prevent eating and tinker with vanilla health system to make it harder." |
| Many Health | many-health | attribute cap removal (max health up to 1T) | not on Modrinth under `many-health` (404); not searched by name | https://www.curseforge.com/minecraft/mc-mods/many-health | not listed (not read) | 1.0, Forge 1.20.1 (CurseForge page, dated 2026-07-30 there) | not read | not read | CurseForge page: 270 | Claimed (CurseForge page, WebFetch). MIT. The page says the cap-free value stays after a relog; it does not mention respawn, death or the End. |
| A Heart of Crystal | a-heart-of-crystal | heart source (rare ore) | https://modrinth.com/mod/a-heart-of-crystal | slug `a-heart-of-crystal` returns 404 on CurseForge; not found by name (not searched further) | none on Modrinth | 1.1.0, 2025-12-16, release (`A Heart of Crystal (v1.1.0) (Forge. v1.20.1).jar`) | required / required | none | project 2,279; file 699 | Claimed. Listing: a rare ore raises max health; two gamerules (losing hearts on death; starting hearts). |
| Simple Life Crystals | simple-life-crystals | heart source (base writer, per `.claude/refs/notes.md`) | https://modrinth.com/mod/simple-life-crystals | https://www.curseforge.com/minecraft/mc-mods/simple-life-crystals (page title "Life Crystals", 141,961 downloads, Forge 1.20.1 1.2.1 dated 2025-03-25, All Rights Reserved) | none on Modrinth | 1.2.1, 2025-04-06, release (`simplelifecrystal-1.2.1-1.20.1 (forge).jar`) | required / required | none | project 17,460; file 8,579 | Claimed. Records: sets the base absolutely at each use and respawn, +2 HP per crystal, 10 uses. |
| Customizable Player Health | customizable-player-health | flat value (base writer at login and respawn, per `.claude/refs/notes.md`) | https://modrinth.com/mod/customizable-player-health | https://www.curseforge.com/minecraft/mc-mods/customizable-player-health (3,323 downloads, Forge 1.20.1 1.0.0 dated 2025-11-10, MIT) | none on Modrinth | 1.0.0 (`1.20.1-1.0.0`), 2025-11-10, release | client unsupported / server required | none | project 2,007 | Claimed. Records: sets the base at every login and respawn. |
| Heart Crystals (other project) | heart_crystals | heart source (permanent, found underground) | https://modrinth.com/mod/heart_crystals | https://www.curseforge.com/minecraft/mc-mods/heart-crystals (page title "Heart Crystals", author `rose`, 222,471 downloads, Forge 1.20.1 2.1.1 dated 2025-09-06). The CurseForge slug `heart-crystals` is this project, not the installed one | https://github.com/roselotsofunderscores/heart_crystals | 2.1.1, 2025-09-06, release (`heart_crystals-1.20.1-2.1.1.jar`) | required / required | required: Blueprint (`VsM5EDoI`) | project 11,477; file 5,121 | Claimed. A different author from the installed `heart-crystals`. Same name, different project; 1.19.2 and 1.21.1 builds also exist. |
| MrBlob37's Life Crystals | lifecrystals | heart source (life crystals) | https://modrinth.com/mod/lifecrystals | https://www.curseforge.com/minecraft/mc-mods/life-crystals (page title "MrBlob37's Life Crystals", 74,982 downloads, Forge 1.20.1 2.2.0 dated 2026-06-29). The CurseForge slug `life-crystals` is this project, not the Modrinth Fabric one | https://github.com/MrBlob37/MrBlob37-s-Life-Crystals | 2.2.0, 2026-06-29, release (`life_crystals-2.2.0-forge-1.20.1.jar`) | required / required | none | project 2,556; file 230 | Claimed. Listing: "Mod which adds ability to gain more health." |
| Progressive Hearts | progressive_hearts | heart source (three permanent apples, Forge and NeoForge) | https://modrinth.com/mod/progressive_hearts | https://www.curseforge.com/minecraft/mc-mods/progressive-hearts (2,151 downloads, Forge 1.20.1 1.0.8 dated 2026-11-08, MIT) | https://github.com/thewhiteninjas/Permanent-Power-Ups | 1.0.8, 2026-11-08, release (`progressive_hearts-1.20.1-1.0.8.jar`) | required / required | none | project 1,063; file 70 | Claimed. Listing: "Adds three permanent progression apples that grant extra hearts forever." |
| Collectible Hearts | collectible-hearts | heart source (structures with collectible hearts) | https://modrinth.com/mod/collectible-hearts | slug `collectible-hearts` returns 404 on CurseForge; not found by name (not searched further) | none on Modrinth | 1.1.0+mod, 2024-11-19, release (`collectible-hearts-1.1.0.jar`) | client optional / server required | none | project 1,682; file 1,430 | Claimed. Multi-loader (Fabric, Forge, NeoForge, Quilt, datapack). |
| Heartfull | heartfull | merge addon (Heart Crystals and Healing Pretty Good in one) | https://modrinth.com/mod/heartfull | https://www.curseforge.com/minecraft/mc-mods/heartfull (98 downloads, file `heartmodsmerge-1.0.jar` dated 2026-08-04; the CurseForge page lists no dependency, Modrinth lists two) | none listed | 1.0, 2026-08-04, release (`heartmodsmerge-1.0.jar`) | required / required | required: Healing Pretty Good (`XHAKyrZL`), Heart Crystals roselot project (`4RfZdduG`) | project 81 | Claimed. Listing: "Addon that merges two mods: Heart Crystals, and Healing Pretty Good." |

Notes on the table:
- Heart Crystals and Healing Pretty Good are installed (`heart-crystals`, `healing-pretty-good`). Their latest 1.20.1 Forge builds are the installed ones (checked on the Modrinth version lists): `heart-crystals` 1.0.0 (2024-06-14) is the only 1.20.1 Forge file; `healing-pretty-good` 1.5.3 (2026-06-01) is the newest 1.20.1 Forge file. No newer build of either exists on Modrinth, so a version update is not a route.
- Heartfull depends on the same two installed mods' projects, so it is a replacement for both heart mods, not an addition.

## No mod

- Route: keep the installed sources. The Heart Crystals and Healing Pretty Good hearts stay lost on the End exit (`.claude/refs/issues.md:487`).
- Config-only fix: none known. `.claude/refs/issues.md` records that no config key changes the death or respawn path of either mod.
- Datapack or function route: inference, not checked. Vanilla has no advancement or event on leaving the End, so a datapack cannot run code on that exit. Realistic: no. To be checked by the "no mod" profiler against the vanilla advancement and function triggers.

## Excluded (Step 1)

| Name | Slug | Reason |
|---|---|---|
| AttributeResetFix | attributeresetfix | Fabric only on Modrinth (loaders `fabric`); 0 Forge 1.20.1 files. Filter failed. |
| Life Crystals (Minigeee) | life-crystals | Fabric only on Modrinth (loaders `fabric`); 0 Forge 1.20.1 files. Filter failed. On CurseForge the slug `life-crystals` is MrBlob37's mod, which is a candidate above; the Minigeee mod was not searched on CurseForge. |
| Easy More Hearts | easy-more-hearts | Listing: craftable hearts that are "non permanent" (temporary). Does not carry a permanent gain. |
| Fervente's Life Hearts | ferventes-life-hearts | Listing: a lives system with resurrection and permanent death. Same class as Limited Lives. Not a carry-over fix. |
| Limited Lives | limited-lives | Loses max health on death (web sources; its 1.4.0 Forge 1.20.1 file is on Modrinth). Opposite direction. |
| Foglia's Less Health on Respawn | foglia-less-health-on-respawn | Listing: less health on respawn. Opposite direction. Client unsupported. |
| Diminishing Health | diminishing-health | Lowers health over time (listing). Opposite direction. |
| Shared Life | shared-life | Shares health between players. Not a carry-over. |
| Unhealthy Dying | unhealthy-dying | Death penalty (listing). Opposite direction. |
| Death Penalty~Loss of the Soul~ | (modpackindex page) | Loses max HP on death; web summary. Opposite direction. Loader not checked. |
| DynamicHealth | dynamichealth | Listing: changes HP rules for difficulty in multiplayer. No carry-over or max-health gain stated. |
| HealthLock | healthlock | Listing: "A Lock Health mod", no other description. Function not clear; excluded, can be reconsidered. |
| HeartBalance | heart-balance | Listing: lower starting health and heart pickups. No permanent max-health gain. Needs `FAUSd09K` (not checked). |
| Second Chance | second-chance | Fabric and NeoForge only; 0 Forge 1.20.1 files. |
| Grace | grace | Paper only; 0 Forge 1.20.1 files. |
| Vital XP | (not in the search) | Rejected in `.claude/refs/notes.md` (rewrites the base every tick). Not searched again. |

## Searches

- Modrinth API search, each query with the Forge and 1.20.1 facets and once without: 32 queries in `search/all.txt` (for example "keep attributes", "end exit", "respawn", "player clone", "max health", "heart crystal", "life crystal", "hardcore", "keep inventory") and 25 more in `search/all2.txt` (for example "max health fix", "attribute lost", "clone event", "respawn health", "heart crystals", and the Japanese terms "体力", "最大体力", "ハート", "HP上限", "体力 引き継ぎ").
- Japanese on Modrinth: no hit for a carry-over mod (the Japanese terms gave unrelated packs).
- WebSearch (English, Japanese): CurseForge and web pages gave Max Health Fix, Many Health, DynamicHealth, Death Penalty, Limited Lives, Fervente's Life Hearts. None says "keeps max health after the End" on Forge 1.20.1 except the Max Health Fix web summary (Claimed).
- CurseForge: no search API. The `api.cfwidget.com` run was stopped (one slug answered, the rest hung). The candidate pages were read with WebFetch (Claimed): the pages of 9 slugs loaded and 3 returned 404 (`a-heart-of-crystal`, `collectible-hearts`, `heart_crystals`). The CurseForge page of Max Health Fix is project 492246 (`cf/cf_max-health-fix.json`, 60,555,496 total downloads).

## Installed index (done in this step)

- 195 metafiles read from `modpacks/ohm/mods/`; 195 jars downloaded and hashed; 195 OK; 0 download problems; 0 hash mismatches; 1,214 MB.
- Mixin scan (`mixin_scan.py`): 151 jars with Mixins, 11,274 rows in `installed-mixins.tsv`. Player-path targets: `PlayerList` 26 rows (Data Anchor `respawn` inject, Uranus `respawnPlayer` inject), `ServerPlayer` 55 rows (TaCZ `restoreFrom` inject, Platform `tick` inject with a `CLASS` row for `ServerPlayerMixin` on attributes), `Player` 120 rows (VanillaBackport `createAttributes` ModifyReturnValue).
- Clone and attribute-copy scan (`scripts/clone_scan.py`, read-only, constant pool of every `.class`): 48 jars reference one or more of: `PlayerEvent$Clone`, `PlayerRespawnEvent`, `PlayerChangedDimensionEvent`, `assignValues`, `restoreFrom`, `getAttributes`. Relevant: `AttributeFix` (21.0.5) references none of them, so it does not copy attributes on Clone. `PlayerRevive` references none of the clone or respawn events. `Heart Crystals` and `Healing Pretty Good` each reference `PlayerEvent$Clone` only. Curios, Mekanism, Alltheleaks and TaCZ reference `getAttributes` or `restoreFrom`; their use was not read.
- Hard-conflict scan of the candidates: not done here (Step 2, against `installed-mixins.tsv`).

## Not checked in this step

- Jars and source of every candidate (Step 2, one profiler each).
- CurseForge file lists of the candidates, except what the widget returns.
- Installed `Curios` behaviour on respawn (the open question `.claude/refs/notes.md:376`).
- The Forge tag in each candidate jar.

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".
