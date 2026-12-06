# Profile: Sculk Horde (slug `sculk-horde`)

Profiled 2026-12-06 by mod-profiler. Facts only; the comparison is the researcher's. Labels: Measured (a platform API or count read by a tool), Measured by reading (jar bytes or source line read by hand), Claimed (listing, README, description, issue text), inference (my reasoning from read facts, not run in game).

Stopper: none. The 1.20.1 Forge file loads by its `mods.toml` range (Forge 47.4.28, Minecraft 1.20.1). Not run in a game.

## 1. Identity

- Name: Sculk Horde. Slug: `sculk-horde`. Kind: mod (Forge, client and server).
- Modrinth: https://modrinth.com/mod/sculk-horde (project id `tBbdvEJc`). CurseForge: https://www.curseforge.com/minecraft/mc-mods/sculk-horde (id 501766).
- Repository: https://github.com/TeamPeril/Sculk-Horde (Modrinth `source_url`, Measured via API). Issues: https://github.com/TeamPeril/Sculk-Horde/issues. Wiki: https://github.com/TeamPeril/Sculk-Horde/wiki (Modrinth `wiki_url`, Claimed). Discord: https://discord.gg/WHqmTAN8BB (Claimed).
- Official site: none found (inference: the GitHub wiki and the Modrinth/CurseForge pages are the author's). Team: Team Peril (mods.toml `authors`).
- Licence: Apache-2.0 (Modrinth API; `LICENSE.txt` and `mods.toml` `license` agree, Measured by reading the jar's `mods.toml`).

## 2. Release

- Newest 1.20.1 Forge file: `sculkhorde-1.20.1-0.12.7.jar`, version `1.20.1-0.12.7`, release type `release`, uploaded 2026-08-22 (Modrinth `date_published` 2026-08-22T05:34; CurseForge file id 8704762, `uploaded_at` 2026-08-22T05:34:33Z, Measured via cfwidget).
- Size 15,566,210 bytes. SHA-1 `e393ae51dc0801a795469bba29a89efceb0fc131`: the local file matches the Modrinth SHA-1 (Measured, `sha1sum`). Local path: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/sculk-horde/sculkhorde-1.20.1-0.12.7.jar`.
- Modrinth lists only `forge` as loader for 1.20.1 (Measured). Jar: `META-INF/mods.toml` with `modLoader="javafml"`, `loaderVersion="[47,)"`, one `[[mods]]` entry `modId="sculkhorde"`, version `1.20.1-0.12.7` (Measured by reading the jar). It is a Forge jar, not Fabric. Dependencies in `mods.toml`: forge `[47,)`, geckolib `[4.7.1.2,)`, minecraft `[1.20,1.21)`, all with `side="BOTH"`.
- Modrinth game versions list 1.16.5 to 1.20.6 (Measured). For 1.20.1 this file is the only Forge build of the newest release.
- Previous 1.20.1 files (Measured via Modrinth version list): 0.12.6 (2026-06-23), 0.12.5, 0.12.4, 0.12.3, 0.12.2 (June 2026), 0.12.0 (2026-05-18), 0.11.15 (2026-04-13), and so on back to 0.10.0 (beta, 2025-08-03).

## 3. Downloads and future

- Modrinth downloads: 289,847 total (API, read 2026-12-06). Followers 381 (API). Monthly split not read.
- CurseForge downloads: 1,370,008 total (cfwidget, read 2026-12-06). cfwidget `monthly` is 0, so no monthly figure is usable. Newest file 0.12.7 has 998 downloads on CurseForge (cfwidget).
- Last release (1.20.1): 2026-08-22, file 0.12.7 (Measured). Release cadence in 1.20.1 from 2026-05 to 2026-08: about nine files (Measured from the version list).
- Last commit on the default branch `1.20` (remote head `640a6305`, "Update diseased kelp tooltip translations. Fixed #162"): committer date 2026-11-23 (Measured via `git ls-remote` and clone). This is after the 0.12.7 release: the branch holds unreleased commits.
- The shallow clone I read is at `491aaa7` (2026-08-21 23:41 -0400), the last commit on `1.20` before the jar's build timestamp `2026-08-22T01:22:38-0400` (MANIFEST `Implementation-Timestamp`). The source tree has 557 `.java` files; the jar has 558 classes under `com/github/sculkhorde/` with `$` inner classes excluded, and the source has every jar top-level class except `com/github/sculkhorde/common/pools/PoolEntry` (Measured by comparing the two). So the source read is the build's source, with one class I did not find in the source (inference: a generated or inner class).
- Other branches on the remote (Measured via `git ls-remote --heads`): `1.16`, `1.19`, `1.19.2`, `1.19.4`, `1.20`, and many `1.20-*` feature branches, e.g. `1.20-Chunk-Infection`, `1.20-New-Node-Block-Infestation`.
- Direction the author states: none found in the README/wiki read (not checked in full). Issue #159 "Newer version support" (closed 2026-10-02) and #154 / #170 asking for NeoForge 1.21.1 (closed) show requests, not a stated plan (Claimed by issue titles).
- Issues: the GitHub issue tab lists 116 issues in total. The first page shows one open issue (#155, not technical) and the repository tab shows "Issues 2" (two open) (WebFetch, read 2026-12-06). The records give "3 open of 116": not reconciled, so I give 2 (tab) with that caveat.

## 4. Function

What it is for (Claimed, `mods.toml` description and CurseForge summary): "an end-game era": once the Ancient Sculk Node is awakened, a Sculk Horde fights the player to "infect and consume the world".

What it does (Measured by reading, source `491aaa7`):
- Activation. An unactivated Ancient Sculk Node (block entity `SculkAncientNodeBlockEntity`) starts the horde when a non-creative, non-spectator player is within 20 blocks (within 7 blocks with no sight check; beyond 7 a line-of-sight check from block faces) (`areAnyPlayersInRange`, lines 362-380; `tickUnactivated` 251-265; `tryInitializeHorde` 394-407). The config `trigger_ancient_node_automatically` (default `false`) only adds a time-based start; the proximity start is always on (`tick`, lines 202-222).
- Where the nodes are. The ancient node is in the template `sculkhorde:sculk_tomb_main` (structure `data/sculkhorde/structures/sculk_tomb_main_lower.nbt` contains `ancient_node`; the other nbt files were read by name, Measured). The worldgen structure `sculkhorde:sculk_tomb_main` is `underground_structures`, start height 20 to 40 blocks above the bottom, `max_distance_from_center` 80, in biomes `#sculkhorde:has_structure/sculk_tomb` = `#minecraft:is_overworld` (Measured by reading the JSON). The structure set `sculk_tomb` has `random_spread`, `spacing` 1, `separation` 0 and no `frequency` key (Measured by reading; default frequency 1 is inference). Read as written, that is one placement attempt per chunk in the overworld: the actual tomb density in game is not measured (inference).
- Issue #141 (closed 2026-05-15, "Going within simulation distance of the tomb causes the sculk horde to begin spreading", label bug, reporter on 0.11.4): the spread began when a player came near the tomb, even with auto start off. The thread says "Issue was fixed", no commit or version named (Claimed). The 0.12.7 source still has the proximity start (Measured by reading), so the proximity start is intended code, not the bug the issue described.
- Once active, it spreads by block infestation (`block_infestation_enabled` default `true`), by cursors and by chunk loading (`chunk_loading_enabled` default `true`), and spawns sculk mobs (infectors, combat units, raids, hit squads, ghast deployments).
- Block infestation (Measured by reading): the explicit table `BlockInfestationSystem` lines 90-105 converts dirt, coarse dirt, grass block, dirt path, podzol, clay, stone, stone stairs and slabs, deepslate and cobbled deepslate families, sand, sandstone and more (not all listed) to infested variants. Tag-based entries exist too (`BlockInfestationAPI`); I did not enumerate them. Block entities are skipped unless the table has an explicit block-entity entry (`BlockInfestationSystem` 296-306, Measured). Blocks in `#sculkhorde:wards_against_infestation` (`sculkhorde:infestation_ward_block`) and `#sculkhorde:not_infestable` are excluded (tag files, Measured). So player stone, planks and logs are not all protected by default. Block entities (Create, Mekanism, AE2 machines and cables with BE) are skipped by that rule: inference from the rule, not tested.
- Chunk loading (Measured by reading): sculk nodes and the ancient node create chunk-load requests of `sculk_node_chunkload_radius` (default 15) around themselves (`SculkAncientNodeBlockEntity` 343, `SculkNodeBlockEntity` 143, `createChunkLoadRequestSquare`), applied through `world.setChunkForced` (`EntityChunkLoaderHelper` 119-126). The number of forced chunks per node is inference (a square of side about 31 chunks at radius 15). Phantoms also load chunks (`should_phantoms_load_chunks` default `true`). Issue #151 (closed 2026-09-25): "chunk load every second" (title only, not read).
- Player bases. Block infestation and a "sculk mass" placed by the infection effect (below) alter player blocks in the area. Whether a player's build with a block entity or a ward is safe: see above. Create contraptions, Mekanism machines and AE2 networks: not tested; no compatibility code in the source (grep for Create, Mekanism, AE2 names found none, Measured).
- Cursors eat dropped items. `CursorEntity` (around line 313-318) discards dropped item entities within 20 blocks that `ModConfig.isItemEdibleToCursors` accepts (food items and the tag `sculkhorde:cursor_edible`), and adds their count to the horde's mass (Measured by reading). Issue #18 (closed 2023-12-13) reports this behaviour (title only).

What it does not do or cannot do (Measured by reading): no conversion of a mob into a sculk mob. No ownership check: the source has no `TamableAnimal`, `OwnableEntity`, owner or "tame" reference (grep of `src/main/java`, zero hits for tame and owned/ownable). The horde does not change a tamed animal's owner.

Category: adventure, mobs, worldgen (Modrinth `categories`), plus cursed and game-mechanics as additional (Measured via API).

Where the description and the source disagree:
- `isHordeActiveWithNoPlayers`: the config comment says "(Default false)" but the `define` default is `true` (`ModConfig.java` line 199). The code default `true` keeps the horde active with no player online (`PlayerProfileHandler.arePlayersOfflineAndSpreadingOfflineDisabled`, line 17, read with `Gravemind.java` 74). So with defaults the spread continues while the server is empty (Measured by reading the code; not run).
- The mods.toml description says the horde "awakens" and then forces a fight; the source also has a passive proximity start (above). The CurseForge text says the horde "will stop at nothing"; not checked.

## 5. Defaults

Key config values (Measured by reading `ModConfig.java`, lines 158-249, the `SERVER` spec; the file is a server config and goes under `defaultconfigs/` if shipped):
- `difficulty_mode` = `AUTO`.
- `should_all_other_mobs_attack_the_sculk_horde` = `true` (line 192). Read by `ForgeEventSubscriber.java` 302: a `NearestAttackableTargetGoal` is added to every `Mob` with an attack-damage attribute that joins the level and is not an invalid target (`onEntityJoinLevelEvent`, 266-278).
- `should_animals_and_villagers_avoid_the_sculk_horde` = `true` (line 193): villagers get an `AvoidEntityGoal` from sculk entities (`ForgeEventSubscriber` 290-296, 307).
- `block_infestation_enabled` = `true`; `chunk_loading_enabled` = `true`; `disable_defeating_sculk_horde` = `false`; `sculk_horde_target_blacklist` = empty list; `isHordeActiveWithNoPlayers` = `true` in code (comment says false); `hit_squad_event_enabled` = `true`; `ghast_deployment_event_enabled` = `true`; `sculk_raid_enabled` = `true`; `experimental_features_enabled` = `false`.
- `trigger_ancient_node_automatically` = `false`; `trigger_ancient_node_wait_days` = 0; `trigger_ancient_node_time_of_day` = 2000.
- `sculk_node_chunkload_radius` = 15; `max_unit_population` = 200; `max_nodes_active` = 1; `disable_auto_performance_system` = `false`.
- Mod compatibility keys (`[Mod Compatability]`): `target_faw_entities` = `false`, `target_spore_entities` = `false`, the rest `true`, including `target_deeper_and_darker_entities` = `true` (line 173), `target_entomophobia_entities` = `true`, `target_swarm_infection_entities` = `true`, `target_the_flesh_that_hates_entities` = `true`, `target_phayriosis_entities` = `true`, `target_mi_alliance_entities` = `true`.

Is the main feature on by default? Yes: the proximity start, the spread, chunk loading and the sculk raids are all on by default (Measured by reading). The `trigger_ancient_node_automatically` default is off, but proximity still starts the horde (see Function).

Key bindings: the jar has no `KeyMapping` (grep of `src/main/java`, zero hits), and no key bindings are shipped (Measured). Nothing to check against the key rule.

Constraints: the config `sculk_horde_target_blacklist` (a list of entity type ids, default empty) is the mod's own way to stop targeting; `ModConfig.isEntityOnSculkHordeTargetBlacklist` (lines 145-153) compares the type id. The entity tag `sculkhorde:sculk_horde_do_not_attack` ships empty (`data/sculkhorde/tags/entity_types/sculk_horde_do_not_attack.json`, Measured), so a datapack can add types to it.

## 6. Dependencies and side

- Required by `mods.toml` (Measured by reading):
  - forge `[47,)`: installed Forge 47.4.28 (pack.toml), in range.
  - geckolib `[4.7.1.2,)`: installed `geckolib-forge-1.20.1-4.8.4.jar` (`installed/geckolib/`), in range. GeckoLib stays at 4.8.4 (the brief's pin).
  - minecraft `[1.20,1.21)`: 1.20.1, in range.
- Optional dependencies: none declared in `mods.toml` (Measured). The compatibility with other mods is by code (`ModColaborationHelper`), not by a declared dependency.
- Libraries not required: architectury, cloth-config, curios, playeranimator, puzzles-lib are installed but not required by Sculk Horde (Measured: not listed in its `mods.toml`).
- Side: `client_side` required and `server_side` required (Modrinth API). The jar has `com/github/sculkhorde/client/` (renderers, models, sound) and server code: both (Measured by reading the packages). It is not a server-only or client-only jar.
- Mixin config `mixins.sculkhorde.json`: `required: true`, 4 entries (`StructureTemplateAccessor`, `StructureProcessorAccessor`, `StructureTemplateMixin`, `BiomeSpecialEffectsMixin`) (Measured by reading the jar).

Installed-mod overlap by code (Measured by reading the target lists):
- Deeper and Darker (installed `deeperdarker-forge-1.20.1-1.3.3.jar`, sculk content, Otherside): `target_deeper_and_darker_entities` = `true`, so the horde targets D&D mobs. The jar has 661 asset or data paths with `sculk` in the name (Measured by namelist). The tombs are placed in overworld biomes only (`#minecraft:is_overworld`), so Otherside (a dimension) gets no tombs (Measured by reading the structure tag). Whether the horde spreads into the Otherside: not checked.
- Vanilla Backport (installed `VanillaBackport-forge-1.20.1-1.2.2.jar`): its only sculk path is `data/minecraft/tags/blocks/sculk_replaceable.json` (Measured by namelist). No function overlap found.
- Ancient city pieces: vanilla structures, not checked for interaction.
- Touhou Little Maid, Doggy Talents Next, Ice and Fire CE, Guard Villagers: no code reference in Sculk Horde (grep of the names, zero hits, Measured). Entity type ids of those mods were not read in their jars (the brief names `touhou_little_maid:maid`, `doggytalents:dog`, `guardvillagers:guard`; not checked).
- L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy: no code reference (grep, Measured). Their effect on sculk mobs: not checked (inference: they act on mob types or spawn events; not read).
- Distant Horizons, Embeddium, Oculus: no code reference and no rendering mixin (the only mixin with an active injector is `StructureTemplateMixin`, Measured). Client rendering with those: not checked. `enable_gpu_compatibility_mode` (in the server spec, line 198) is the mod's own GPU option (Measured by reading the key).

## 7. Conflicts with the installed mods

### Decisive fact 1: what the horde does to tamed or owned mobs (Measured by reading, source `491aaa7`)

No owner check, no config switch, no tag, no cure for pets. Specifically:

- Attack goal for every mob. `ForgeEventSubscriber.onEntityJoinLevelEvent` (266-278) gives every `Mob` with an attack-damage attribute a `NearestAttackableTargetGoal` against `LivingEntity`, filtered by `shouldEntitiesAttackTheSculkHorde` (default on). Exceptions: `EntityAlgorithms.isInvalidTargetForSculkHorde(mob)` (the mob itself is untargetable, a sculk entity, on the target blacklist, or an "ally" by the mod list). A tamed dog, maid or dragon is none of those, so it gets the attack goal and will attack sculk units by itself (inference from the goal, not run in game).
- Infectors and combat units. The infector goals use `DefaultGroundMeleeInfector` = `filterBy(WALKERS, PASSIVE_TO_SCULK, HOSTILE_TO_SCULK)` (`DefaultTargetParameters` 34-36). `PASSIVE_TO_SCULK` admits any non-hostile living entity that is not a sculk unit and not an ally (`TargetParameters` 566-575). So a tamed animal (not in the hostile list) is a valid infector target. The combat filter (`DefaultGroundMeleeCombat`, line 24) lists `HOSTILE_TO_SCULK`, `INFECTED_BY_SCULK`, `WALKERS`: a passive pet is not a combat target by default.
- Hostility by type, the escalation path. `ForgeEventSubscriber.OnLivingDamageEvent` (line 175): when a living entity damages a sculk entity, `ModSavedData.addHostileToMemory(attacker)` is called. `addHostileToMemory` (`ModSavedData` 558-570) stores the entity TYPE id (`getType().toString()`), not the individual entity. `isLivingEntityHostile` (`EntityAlgorithms` 356-358) reads that table. So one hit by a tamed dog or maid makes every entity of that type "hostile" in the world, and combat units then target all of them (`checkBuiltInFilters`, `TargetParameters` 559-566; `HOSTILE_TO_SCULK`). Inference for the consequence (not run in game); the code path is Measured by reading.
- Infection effect. `SculkMiteInfectGoal.tick`: an infector within `INFECT_RANGE` of a target at 50% health or less gets `sculkhorde:sculk_infected` for 30 to 60 s (by difficulty), then the mite kills itself (lines 80-140). `SculkBurrowedEffect.onPotionExpire`: spawns a sculk mite, leech or stinger at the entity, calls `placeSculkMass` (a sculk mass block on the ground below), and hurts the entity by 4 magic damage (`applyEffectTick` removes the effect for sculk entities or after the horde is defeated; `getCurativeItems` is empty). So the effect does not convert the entity; it damages it on each expiry and places sculk, which can kill an owned animal (inference from the damage calls, not run). The effect is not a conversion into a sculk mob: no `convertTo` or spawn-replacement call in the source (grep of `convert` in the entity code, zero conversion hits).
- Ghast capture. `SculkGhastEntity.canStoreMob` (210-235) takes only sculk units and entities that `isLivingEntityAllyToSculkHorde` accepts (the mod list: FAW, spore, Dawn of the Flood, etc.). Touhou, Doggy Talents and Ice and Fire are not on that list (grep, zero hits), so a ghast does not capture pets. Captured mobs are discarded (`storeMob`, 265-269) and later respawned with `EntityType.spawn` (about lines 404-414), which creates a new entity without the saved data (inference: owner and inventory lost, if a captured mob were ever a pet; not applicable as the rule stands).
- No ownership check anywhere in the targeting: `isEntityValidSculkHordeTarget` (`TargetParameters` 423-470) checks the deny lists, the blacklist, the players, the built-in filters and the custom conditions; none checks an owner.
- Villagers: they get an `AvoidEntityGoal` from sculk entities (`ForgeEventSubscriber` 290-296); no conversion.

Mitigations in the shipped mod (Measured by reading):
- `sculk_horde_target_blacklist` (config list of type ids, default empty) denies the type in `isInvalidTargetForSculkHorde` (`EntityAlgorithms` 572) and in `isEntityValidSculkHordeTarget`. It also removes the attack goal from the mob (`onEntityJoinLevelEvent` checks `isInvalidTargetForSculkHorde(mob)`). This is the only config switch that covers pets. It is by type, so it applies to every dog or maid, which is the owner's case (inference that it covers all pets of the type).
- Entity tag `sculkhorde:sculk_horde_do_not_attack` (empty in the jar): a datapack can add types. Same deny effect (`EntityAlgorithms` 567-570).
- A cure: none for an animal. The only cure item, `HEART_OF_PURITY`, defeats the horde at the ancient node (`SculkAncientNodeBlock.use`, line 96-100). It does not heal or restore entities.

### Decisive fact 2: what it does to the world (Measured by reading)

- Starts by proximity (see Function). Spread continues with no player online by default (`isHordeActiveWithNoPlayers` = `true` in code).
- Block infestation of terrain blocks, with the exclusions listed above. No protection for player blocks except block entities and the ward tag.
- Forced chunks: the tomb nodes and sculk nodes force chunks at the configured radius (default 15), while the horde is active.
- Sculk mass placed on the ground by infection effects. Cursors remove dropped food items.
- Config keys that limit or switch off: `block_infestation_enabled` (default true), `chunk_loading_enabled` (default true; the mod says raids break without it), `trigger_ancient_node_automatically` (default false, does not stop proximity start), `disable_defeating_sculk_horde` (default false), `sculk_node_chunkload_radius` (default 15), `make_block_infestable` (list, adds blocks), `sculk_raid_enabled` (default true), `hit_squad_event_enabled` and `ghast_deployment_event_enabled` (default true), `max_infestation_cursor_population` (comment only read).

### Decisive fact 3: server cost (Measured by reading, plus issues)

- Ticking: `Gravemind` and cursor systems run per server tick. Node and cursor counts are capped by `max_unit_population` 200, `max_nodes_active` 1, and `AutoPerformanceSystem` (`disable_auto_performance_system` default false), which lowers the mode on poor TPS (key names read; the behaviour of `AutoPerformanceSystem` was not read in full).
- Cursors: `CursorEntity` scans a 20-block box for item entities (`getEntitiesInBoundingBox`) each cursor tick; infestation cursors and chunk cursors (`chunk_cursor_system`) walk blocks (not measured).
- Known TPS reports (issue titles, closed): #41 "TPS Down 1.19.2 Forge" (2024-05-12), #54 "TPS lag using latest beta" (2024-05-29). Not on 1.20.1 0.12.x; no open TPS issue found. Chunk cost: #151 "chunk load every second" (2025-09-25, closed). #137 "Weird random crash with worldgen exception" (closed 2025-10-26).
- Mobs with L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2 or Simple Enemy: not checked (no code reference; the interaction is inference).
- Distant Horizons, Embeddium, Oculus: not checked.
- Pool size and forced chunks are config values, so the cost depends on the world (inference).

### Hard conflicts (Mixin scan against `installed-mixins.tsv`)

- Scan: `mixin_scan.py` on the candidate jar: 9 rows (Measured by the script). Active injector: one, `StructureTemplateMixin` `@Inject(at=HEAD)` on `StructureTemplate.placeInWorld(...)`. It sets `keepLiquids` false only when the placement has the waterlogging-fix processor. The `BiomeSpecialEffectsMixin` class has its `@Inject` commented out (Measured by reading), so no injection there. The accessors (`StructureTemplateAccessor` fields `size`, `entityInfoList`, `palettes`; `StructureProcessorAccessor.getType`) are not conflicts by themselves.
- Index: `installed-mixins.tsv` covers 152 installed jars with Mixin rows; 196 jars are installed in `installed/` (Measured by count). The other 44 jars have no Mixin rows.
- `mixin_overlap.py` result: 3 pairs on the same method (`StructureTemplate.placeInWorld`): goety (Inject), l_enders-cataclysm (Inject), structure-layout-optimizer (Redirect). Hard-conflict candidates: 0 (Measured by script). The Redirect in structure-layout-optimizer is not on the same call as sculkhorde's Inject (it is an Inject at HEAD, not a Redirect or Overwrite), so no hard conflict by the project's rule. Read by hand: the candidate's HEAD inject only changes `keepLiquids` for its own processor, so no shared-call problem is seen (inference; the Redirect's target call was not read).
- Installed jars with Mixins on `StructureTemplate` (for reference): ae2 (Inject on fillFromWorld), bookshelf-lib (accessors), goety (CLASS and Inject) and others. None with an `Overwrite` on `placeInWorld` (Measured by reading the index rows).

### Mods with the same function, and options the installed mods ship

- Installed Clanging Howl (infection, no owner check, see the brief) is the replaced mod: function overlap is the infection of mobs. Sculk Horde does not have an infection that converts (above), so it would replace the conversion with damage and spread. Its end-game mode is a whole-world takeover.
- Zombie Awareness (hordes), Enhanced Celestials 2 (blood moon events): different functions, no overlap in code (not checked in those jars).
- Deeper and Darker: sculk content, not a faction; overlap as listed in Section 6.
- No installed mod ships an option that disables the horde. The Sculk Horde options that protect pets are above (blacklist, tag), not set in `modpacks/ohm/config/` (not checked for this candidate; the pack ships no Sculk Horde file as far as I know: not checked in `modpacks/ohm/`).

## 8. Issues

Negative points from the issue tracker (titles and states read via WebFetch on 2026-12-06; the bodies of most were not read):

- Compatibility: #133 "Unfixable conflicts when adding Sculk Horde as a dependency" (closed 2025-08-23). #125 "mods.toml has wrong license set" (closed). #159 "Newer version support" and #154 "Please make a port for 1.21.1 on NeoForge" (closed) show requests for other versions.
- Conflicting: #160 ""sourceEntity" is null bug still exists" (closed 2025-11-25). Other cross-mod reports: not found.
- Bugs: #141 (closed 2026-05-15) the spread begins by proximity with auto start off, reporter on 0.11.4; "fixed" without a commit named. #143 (closed 2026-08-05) "Sculk dont stop spreading after it being defeated". #144 (closed) `mass get` command sets score 0. #137 worldgen exception. #136 packet overflow on join (closed 2025-11-16). #152 "Sculk bee nests are broken" (closed). #150 "Fix the DevRaidWand" (closed). #162 diseased kelp gives the wrong block (closed 2026-11-23).
- Heavy: #54 "TPS lag using latest beta" (closed), #41 "TPS Down 1.19.2 Forge" (closed), #151 "chunk load every second" (closed 2025-09-25).
- Complicated: #161 renaming classes and registry (closed).
- Game balance and behaviour (pets and villagers): #110 "Custom AI for villagers and passive mobs to flee the Horde" (closed 2025-07-06, a feature, shows that passive mobs were a question). #18 "Sculks absorbing or deleting organic items dropped on them" (closed 2023-12-13).
- Pets and tamed animals: no issue found (searches for tame, pet, dog, maid, villager, TPS, lag, chunk; only #110 and the TPS issues came up). A pet kill or conversion report is not in the tracker that I could read (inference: the repository may hold such reports under other words, not searched).
- Open: #155 (non-technical, "Do not label people sassy"). Second open issue: not identified.

## 9. Checks

`Func` ✓ (jar and source read at `491aaa7`; class set matches the jar), `Future` ✓ (release dates, last commit, issue tracker), `DL` MR+CF ✓ (Modrinth 289,847; CurseForge 1,370,008 total, cfwidget 2026-12-06), `Build` ✓ (Forge 1.20.1 from `mods.toml`, SHA-1 matched, deps in range; not run in game), `Conf` ✓ (196 installed jars; 152 with Mixin rows scanned; 0 hard conflicts; 3 shared-method pairs).

## 10. Not checked

- Not run in a game: the proximity start, the pet attack goal, the hostility escalation and the infection damage are read from source only. The first-launch and server behaviour is not measured.
- Source is `491aaa7` (nearest commit before the jar's build time), not a tag: the repo has no release tag for 0.12.7 (only a `Beta` tag found via `git ls-remote --tags`). The 0.12.7 jar matches the source class set (557 of 558), which is strong evidence but not byte identity. The later commit `640a630` (2026-11-23) on `1.20` is not in the jar.
- `gh api` could not reach `TeamPeril/Sculk-Horde` (HTTP 403, repository not enabled in this session), so the repo API (issues, releases, labels) was read through WebFetch of the issue pages only. The full issue list (116) was not read; open count is 2 by the tab, not confirmed by the API.
- Tamed mob type ids of Touhou Little Maid, Doggy Talents Next, Ice and Fire CE, Guard Villagers: not read in their jars.
- Mod interaction with L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy, Distant Horizons, Embeddium, Oculus: not checked (no code reference found; the interactions are not read).
- Create, Mekanism, AE2 machine and cable blocks: whether they are infested or protected (block entity rule read; not tested).
- Tag-based infestation entries (`BlockInfestationAPI`): not enumerated.
- Downloads monthly on CurseForge: not usable (cfwidget `monthly` 0).
- Otherside and ancient city interaction with D&D and the horde: not checked.
- `AutoPerformanceSystem` behaviour and tick costs: not measured.
- Licence: Apache-2.0 from the Modrinth API and the jar's `mods.toml`; the LICENSE file in the source was not compared to the jar.
- `modpacks/ohm/config/` and `defaultconfigs/` for a Sculk Horde file: not checked.
