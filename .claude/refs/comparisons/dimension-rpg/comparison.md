# dimension-rpg: DivineRPG as a content mod

Date: 2026-12-01. Question (the user): add DivineRPG (Modrinth `divinerpg`, CurseForge `official-divinerpg`)? Is it worth adding as a content mod, and is it a whole-world feature or a smaller addition?

Evidence levels: Measured (counts, dates, hashes), Measured by reading (jar and zip contents, config keys, mixin rows), Claimed (an author's statement), inference. Nothing was run in the game.

## Index check

`.claude/refs/comparisons/index.md` has no row for DivineRPG. `difficulty-mods` lists it only as excluded under its rule (a), "total conversion, not downloaded". That comparison asked "what raises difficulty"; this one asks "is it worth adding as a content mod". So nothing was reused: the jar was downloaded and read for the first time here (Measured, hashes below). Advent of Ascension was excluded in `difficulty-mods` for the same reason; it is read here too.

## Result (recommendation: hold, add only with the config below if the user wants a whole-world mod)

The user has not approved anything. Nothing was added, removed or changed.

- DivineRPG is a whole-world feature, larger than The Aether, The Twilight Forest and Deeper and Darker together: 8 dimensions, 32 biomes, 33 structures with 280 NBT templates, 186 spawn eggs, 23 bosses, about 920 items and 690 blocks (Measured by reading, `data/divinerpg-content-counts.txt`). It also changes the vanilla overworld (monster spawns, 3 ores, loot of 4 vanilla chests).
- It loads on Forge 47.4.28 by its `mods.toml`, needs no library, has 0 Mixins (so 0 Mixin conflicts and no overlap with Embeddium, Oculus or Distant Horizons hooks) and 0 key bindings (Measured by reading).
- Two things hold it back:
  1. The Forge-tagged file 1.10.7.5 has a known crash: its Vethea inventory swap is on by default and throws a NullPointerException on dimension change (leaving the End after the dragon, any portal). The maintainer's fix is a config key (1.10.7.5) or the newer 1.10.7.6, which switches the swap off by default (Claimed by the issue threads and the changelog; the config default was read in the source and the jar).
  2. The 1.20.1 line is frozen: last commit on the `1.20` branch 2024-12-05, last 1.20.1 release 2024-12-05 (Measured, GitHub and both platforms). All development is on 1.21 and 26.x.
- "No mod" is a valid option: the pack already has three dimension mods and four big mob/boss mods. DivineRPG would be a second, separate progression (own armor and weapon tiers, own bosses) beside Aether and Twilight Forest, and it adds hostile spawns to every overworld biome beside L2 Hostility and Improved Mobs.
- If the user wants a big extra world mod, Eternal Tales (maintained, Forge only, no Mixins, no library) is the only candidate here with a newer 1.20.1 release (2026-11-19). It is 135 MB and was read only at jar level.

## What searched (terms and platforms)

- Modrinth search API, filters `versions:1.20.1`, `categories:forge`, project type mod, sorted by downloads. Terms: dimension, new dimensions, boss, adventure, rpg, biomes, undergarden, betweenlands, mythical, ancient, nether expansion, end expansion, overworld expansion, mobs and bosses.
- CurseForge: web searches "The Betweenlands mod Minecraft 1.20.1 Forge" and "curseforge new dimensions bosses mod Forge 1.20.1", plus file lists through the cfwidget mirror (`api.cfwidget.com`; a third-party cache of CurseForge pages, not the official API) for DivineRPG, Advent of Ascension, Blue Skies, The Undergarden, Eternal Tales, The Bumblezone, Deep Aether, Beyond the Edge, Thorm's Bosses.
- GitHub issue search in `DivineRPG/DivineRPG` for Distant Horizons, Oculus, Embeddium, shader, Iris, TACZ, Superb Warfare, Almost Unified, Curios, inventory.
- Not exhaustive: CurseForge was not crawled.

## Platforms: which has the newer 1.20.1 Forge release

Neither. The file lists match on both (Measured: dates and sizes equal).

| File | Modrinth | CurseForge | Loader tag | Size |
| --- | --- | --- | --- | --- |
| 1.10.7.6 | release, 2024-12-05, 8,795 downloads | release, 2024-12-05, id 5964523, 4,585 downloads | NeoForge only (both platforms) | 28,016,681 |
| 1.10.7.5 | release, 2024-09-12, 356,043 downloads | beta, 2024-09-12, id 5715606, 92,722 downloads | Forge and NeoForge | 28,016,649 |

- The newest file tagged Forge is 1.10.7.5 on both platforms. 1.10.7.6 is the newest overall and is tagged NeoForge only on both (CurseForge shows `NeoForge,1.20.1,1.20`). packwiz looking for Forge picks 1.10.7.5.
- Totals: Modrinth 648,184 downloads over all versions (452,494 over the 1.20.1 files); CurseForge 3,865,262 over all versions (cfwidget). The CurseForge figure includes the 1.7.10, 1.12.2 and 1.21.1 lines.
- The two jars differ in 6 files: `META-INF/MANIFEST.MF`, `META-INF/mods.toml` (version string only) and 4 classes: `CommonConfig`, `VetheaInventorySwapEvent`, `BlockNightmareBed`, `BlockModPortal`. Neither jar references `neoforged` (grep over every file). Both `mods.toml` use `javafml` `[46,)` and one dependency, `forge` `46`. So 1.10.7.6 is probably loadable on Forge 47.4.28 (inference: same format and no NeoForge API). The changelog of 1.10.7.6 lists only the config change; the changes in the bed and portal classes are not in it and were not decompiled (no `javap`).
- Modrinth first, per the pack rule. CurseForge has no newer release. Whether the CurseForge API gives a download URL (packwiz "manual download") was not checked (no API key); it does not matter because Modrinth carries the same bytes.

## Candidates

All Forge 1.20.1 builds read from the jars (loader `javafml`, `loaderVersion [46,)` or `[47,)`), side BOTH (no jar declares client-only; Modrinth environment required/required).

| Candidate | Source, version, date | Downloads (MR / CF, all versions) | Required libraries | Content read from the jar | Method and category | Mixin scan vs 138 installed jars with Mixins |
| --- | --- | --- | --- | --- | --- | --- |
| DivineRPG | MR 1.10.7.5 (release) 2024-09-12, or 1.10.7.6 2024-12-05; 28 MB | 648 k / 3.87 M | none (Curios, JEI, Patchouli, ProjectE, JER optional; ProjectE and JER not installed) | 8 dimensions, 32 biomes, 33 structures (280 NBT), 186 spawn eggs, 23 bosses, ~920 items, ~690 blocks | data-driven worldgen (vanilla noise generator), Forge biome modifiers, custom sky classes; no Mixin, no keys. Total-conversion style content mod | 0 Mixin rows, 0 conflicts |
| Advent of Ascension 3.7.1 | MR beta 2023-12-28 (CF same file); 140 MB | 683 k / 7.75 M | GeckoLib `[4.3,)` (4.8.4 installed, pinned); Patchouli optional (installed) | 6 dimensions, 19 biomes, 25 structures (322 NBT) | Mixins (11 rows), own skill and weapon systems; total conversion | 0 hard (5 Redirects, none on a call an installed mod hooks) |
| Blue Skies 1.3.31 | MR release 2024-01-05; 84 MB | 2.78 M / 71.1 M | Structure Gel API `[2.13.0,]` (not installed) | 2 dimensions, 23 biomes, 14 structures (569 NBT) | Mixins (24 rows), two sky dimensions | 0 hard |
| The Undergarden 0.8.14 | MR beta 2024-03-14; 45 MB | 3.14 M / 53.6 M | none | 1 dimension, 16 biomes, 2 structures (48 NBT) | Mixins (8 rows); one-dimension mod | 0 hard (one plain Inject on `StructureTemplate.placeInWorld` shared with Structure Layout Optimizer's Redirect on a different call) |
| Eternal Tales 1.7.20.16 | MR and CF release 2026-11-19; 135 MB; Forge only | 132 k / 359 k | none (Curios, JEI optional) | 9 dimensions, 51 biomes, 35 structures (715 NBT) | no Mixin config; the only one here with a 2026 release | 0 Mixin rows |
| The Bumblezone 7.20.1 | MR and CF release 2026-11-29; 83 MB | 4.34 M / 38.4 M | one required library (Modrinth id `G1hIVOrD`, not looked up) | one dimension plus overworld changes (not read) | not read | not scanned |
| Deep Aether 1.1.7 | MR release 2025-08-02; 40.5 MB | 3.55 M / 25.1 M | The Aether plus one more (id `kkmrDlKT`, not looked up) | add-on to the installed The Aether (not read) | not read | not scanned |
| No mod | | | | | keep Aether, Twilight Forest, Deeper and Darker, Cataclysm, Mowzie's, Ice and Fire CE, Wither: Reincarnated | |

Others seen and not read (listed so the field is visible): The Forgotten Dimensions 1.5-Alpha2 (alpha, 2026-11-06), Journey Into The Light 2.2.3, Tropicraft 9.6.3 (2023-10), Shadowlands 4.0.3, Infinite Abyss 1.8.5, Dimensional Dungeons 207, CAWEZ's Mantle to Stratus 1.3.2, Beyond The Edge 8.9.5 (CurseForge only, 637 downloads), Thorm's Bosses, Cadon's Triumph, Alex's Caves (not a dimension; a cave biome mod, 2024-10). The Betweenlands has no 1.20.1 Forge release (only 1.12.2 found). Twilight Forest, The Aether, Deeper and Darker, Cataclysm, Mowzie's Mobs, Ice and Fire CE and Wither: Reincarnated are installed.

Scale of the installed whole-world mods, counted the same way (Measured by reading, `data/divinerpg-content-counts.txt`): The Aether 1 dimension, 4 biomes, 342 advancements; The Twilight Forest 1 dimension, 21 biomes, 321 advancements; Deeper and Darker 1 dimension, 4 biomes, 253 advancements. DivineRPG has 8 dimensions, 32 biomes, 980 advancement files.

## Conflicts and interactions with installed mods

| Subject | Finding | Evidence |
| --- | --- | --- |
| Mixin hard conflicts | None. DivineRPG has no Mixin config and no `org/spongepowered` reference. For the four other jars: 62 same-method pairs, 0 on the same call with a Redirect or ModifyConstant, 0 Overwrite pairs (315 installed Overwrites checked against the candidates' methods). The 17 method-level "Redirect" pairs of the first pass (Advent of Ascension on `LocalPlayer.aiStep`, `GameRenderer.bobHurt`, `LivingEntity.hurt`, `handleMovePlayer`) hook different INVOKE targets than the installed mods (`isPassenger` against `isUsingItem`, `setSprinting`, `isSprinting`; `Mth.sin` against `Axis.rotationDegrees`; `DamageSource.is` against `knockback`; `onGround` against `setOnGroundWithKnownMovement`) | Measured by reading, `data/mixin-scan-result.txt`, `data/candidate-mixin-rows.csv`. The scan used the 182 jars of the played instance, not the metafiles; it says nothing about behavior, registries or world generation |
| Distant Horizons | All 8 dimensions use the vanilla `minecraft:noise` generator with data-driven noise settings and a fixed or multi-noise biome source, which is the generator type DH reads. No DivineRPG issue mentions Distant Horizons (0 hits). Not run. Eight more dimensions mean more LOD data on disk and more generation work once a player visits them | Measured by reading (dimension json); the rest inference |
| Oculus, Embeddium, shader packs | No Mixin and no core shader file (no `.vsh`/`.fsh` in assets). Three classes (`TwilightSky`, `IceikaSky`, `VetheaSky`) override `DimensionSpecialEffects.renderSky` and draw with `BufferBuilder` and vanilla `ShaderInstance`; five dimensions share one sky class and have `fixed_time`. How Oculus 1.8.0 draws these skies under a shader pack (Iris treats non-vanilla dimensions as the overworld program set; not checked here) was not read. A 2020 issue (#394) is about the day-night cycle of the dimensions, no shader issue for 1.20.1 | Measured by reading (classes); behavior not checked |
| Almost Unified | No overlap. Every `forge:` tag of DivineRPG (ores, ingots, gems, dusts, raw materials, storage blocks, wood) holds only `divinerpg:` items; its metals have their own names (arlemite, realmite, rupee, torridite, oxdrite, bloodgem, arcanium). The only non-DivineRPG ids in its `forge:` tags are three vanilla beach biomes | Measured by reading (grep over `data/forge/tags`) |
| TaCZ, Superb Warfare damage | Not read. The jar is obfuscated (SRG names), so a name search for damage-type checks found nothing and proves nothing. DivineRPG has 6 own damage types (acid, arcana, spike, tar, trap, turtle) and handles `LivingHurtEvent` and `LivingDamageEvent` in two classes (`ArmorAbilitiesEvent`, `AftershockHandler`), probably for its own armor sets (inference). Mob and boss health and resistance values were not read | Measured by reading (classes present); stats not checked |
| L2 Hostility | No entry for DivineRPG in L2 Hostility, L2 Complements or L2 Library data (grep, 0 hits). L2 Hostility's difficulty files hold `overworld`, `nether` and `end` maps with 36 vanilla biomes; how it treats an unlisted dimension or biome was not read. DivineRPG bosses carry no L2 Hostility boss data | Measured by reading; behavior not checked |
| Improved Mobs | Its `Entity Configs` list takes `<namespace>` entries (`divinerpg` would exclude all DivineRPG mobs) and `Flag Blacklist`. Whether it changes DivineRPG mobs by default was not read (inference: every hostile mob, as for other mods). No config is shipped for it | Measured by reading (config of the played instance); behavior not checked |
| Curios, Sophisticated Backpacks, GraveStone | DivineRPG swaps the player inventory between dimensions (capability `DimensionalInventory`, event `VetheaInventorySwapEvent`) and has a Curios compat class. Issue 623 (1.20.1, with Artifacts): items in Curios slots were duplicated on entering a portal after the dragon, and a backpack in a Curios slot lost its contents when duplicated; the maintainer says fixed in 1.10.7.4. Issue 748 (open, 1.21.1): with the safe setting, Curios slots are ignored on entering Vethea. The pack has Curios 5.14.1, Sophisticated Backpacks and GraveStone Mod (which may all claim the same items at death, see `.claude/refs/issues.md`) | Claimed (issue threads, `gh`) |
| Dragon fight and True Ending, End Remastered | The inventory-swap crash happens on dimension change out of the End (issues 718, 732, 746; also a server disconnect in 691 on 1.10.7.5). The pack has True Ending and End Remastered, which both change the dragon fight. DivineRPG also adds End spawns (`tag_end_spawns`) | Claimed (issue threads); spawn file Measured by reading |
| Overworld changes | 25 Forge biome modifiers: 9 DivineRPG mobs added to every overworld biome (Rotatick weight 120, Caveclops 80, Enthralled Dramcryx 54, The Eye, The Grue, Kobblin, Cave Crawler 40 each, Rainbour 20, Aequorea 4), more spawns in nether, end, ocean, jungle, swamp and other tag groups, ores `arlemite`, `rupee`, `realmite` in every overworld biome, 4 global loot modifiers (abandoned mineshaft, jungle temple, spawn bonus chest, underwater ruin). Spawn count is tied to game difficulty since 1.10.7.3 (Claimed, changelog). Removing the mod later leaves these ores and mobs as missing ids in existing worlds (inference) | Measured by reading (`data/divinerpg/forge/biome_modifier`) |
| Structure Layout Optimizer | DivineRPG has 72 jigsaw template pools. The pack's rule stands: keep `deduplicateShuffledTemplatePoolElementList` off. Not read further | Measured by reading (count) |
| Aether, Twilight Forest (same function) | Same kind of thing (a themed dimension with bosses), different content. No shared registry id found (own namespace `divinerpg`); their tags `minecraft:planks`, `saplings` and others only gain DivineRPG items (no `replace: true` file in the jar) | Measured by reading |
| Jade, EMI, JEI | DivineRPG ships a JEI plugin (`JEICompat`, `JERCompat`). EMI shows JEI plugins through JEMI; keep JEI beside EMI as `.claude/refs/notes.md` says. The Patchouli book `divine` is a data folder and works with the installed Patchouli | Measured by reading |

## Key bindings

0. No class refers to `KeyMapping` or `RegisterKeyMappingsEvent`, so nothing meets the key rule in `.claude/refs/notes.md` and `keybindings.txt` needs no line (Measured by reading, grep over all 1,050 classes).

## Settings the candidate needs, and where they would live

- Config file names (read from `DivineRPG.class`): `divinerpg-common.toml` (Forge COMMON type, under `config/`) and `divinerpg-client.toml`. No per-world `serverconfig` file.
- 1.10.7.5: set `saferVetheanInventory = true` (table `"Common configs for DivineRPG"`; the default is `false`, read in the source at commit 55040f8 and the jar string). It belongs under `config/` because it is gameplay and must be enforced, so it would be a shipped `config/divinerpg-common.toml` that overwrites players' files on every pack update. Without it the Vethea inventory swap is on by default and the crash above is expected on leaving the End. The maintainer's answer on issues 718, 732 and 746 is the same setting. Then `.claude/refs/settings.md` needs a section for the file.
- 1.10.7.6 (if the user takes the NeoForge-tagged file, pinned): `experimentalInventory` defaults to `false`, so nothing needs shipping. It needs a hand-made or version-URL metafile and `pin = true`, because `packwiz update` would offer 1.10.7.5 for Forge (inference: packwiz filters by loader). Not run.
- Client defaults left alone: `welcomeMessage` (chat message at join), `hideArcanaBar`, `arcanaX`, `arcanaY`. The default of `welcomeMessage` was not read; if it is `true`, a player-changeable value would go to `config/defaultoptions/extra/config/divinerpg-client.toml` (check for a `Populated` line, as the rule says).
- Not configurable by config: the overworld spawn weights and ores. Changing them needs a data pack that replaces the `divinerpg:*_spawns` and `tag_overworld_ores` biome modifiers; the pack has no global data pack channel (`.claude/refs/comparisons/index.md`, stale-statements list).
- Improved Mobs: optionally add `divinerpg` to its `Entity Configs` list (excludes all DivineRPG mobs from its changes). L2 Hostility: no setting found for DivineRPG.
- Side: `both` (client and server must have it; dimensions, blocks, mobs).

## What each does and does not do (function, method, category)

- DivineRPG: a content mod with its own progression: 8 dimensions entered through portals, its own tiers of ores, armor, melee and ranged weapons, bows, arcana mana, a reputation system with traders, 23 tagged bosses. Method: data (dimensions, biomes, structures, loot, recipes), Java entities and items, Forge biome modifiers; no Mixin, no animation library (no GeckoLib). It does not add vehicles, magic spell schools or machines; it does not touch TaCZ or Superb Warfare (no TaCZ string search done; no overlap found by name).
- Advent of Ascension: a larger total conversion (skills, own weapon and armor system, 6 dimensions), beta, last 1.20.1 build 2023-12-28, 140 MB, GeckoLib, Mixins that Redirect player movement and hurt code. Not recommended beside TaCZ, Superb Warfare and Better Combat (inference from its scope; Redirect calls checked only against the installed hooks).
- Blue Skies: two sky dimensions, 569 structure templates, a new library (Structure Gel), last release 2024-01.
- The Undergarden: one dimension, beta, fewer structures.
- Eternal Tales: 9 dimensions, 135 MB, actively updated, no Mixins. Its content was not read beyond counts.

## Overlaps with the other topics researched in parallel (not researched here)

- Terramity (boss and weapon content): DivineRPG also has 23 bosses and several hundred weapons and armors; two boss-and-weapon mods would split the progression and double the work for L2 Hostility traits and Improved Mobs.
- Ad Astra (dimensions): DivineRPG adds 8 dimensions; Ad Astra adds planets as dimensions. Both change `dimension` registries and add portals or rockets; the combined dimension count of the pack would be 12 or more.

## Not checked

- Anything at run time: world creation with the 8 dimensions, Distant Horizons LOD generation in them, Oculus sky rendering, FPS, memory with 182 jars plus this jar.
- Behavior of DivineRPG mobs under TaCZ and Superb Warfare damage, L2 Hostility levels and Improved Mobs; boss health values (the jar uses SRG names, no decompiler was available).
- The 4 classes that differ between 1.10.7.5 and 1.10.7.6 beyond the config key (`BlockNightmareBed`, `BlockModPortal`); whether 1.10.7.6 loads on Forge 47.4.28 (inference only).
- Whether the CurseForge API gives a download URL for either file.
- Default of the client key `welcomeMessage`; whether `saferVetheanInventory = true` still loses Curios items (issue 748 is about 1.21.1 and Accessories vs Curios; the reply asks about Curios).
- The jars of Bumblezone, Deep Aether and the "others seen" list; The Betweenlands on CurseForge (only a web search).
- Licenses and redistribution terms (the user checks these later).
- The Mixin scan used the played instance's mods folder (182 jars), not a rebuild from the metafiles; CurseForge-only jars of the pack are in it.

## Files

- `data/divinerpg-content-counts.txt`: counts for DivineRPG, installed mods and the other candidates.
- `data/candidate-mixin-rows.csv`: Mixin rows of Advent of Ascension, Blue Skies and The Undergarden (DivineRPG and Eternal Tales have none).
- `data/mixin-scan-result.txt`, `scripts/samecall.js`: the same-call check (reads the two csv files made by the pack's earlier Mixin row extractor; the extractor itself is not copied here).

Hashes (SHA-512 prefix, Modrinth files): 1.10.7.5 `a292787ae2c8`, 1.10.7.6 `ec6f593d02099`.

Decision 2026-12-01 (user): not added; the user chose Ad Astra and Terramity only. The hold stands.
