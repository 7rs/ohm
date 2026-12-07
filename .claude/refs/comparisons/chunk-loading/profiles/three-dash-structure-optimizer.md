# Profile: Three Dash Structure Optimizer (`three-dash-structure-optimizer`)

Topic: chunk-loading. Profiled 2026-12-07 by mod-profiler. Facts only; no ranking. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/three-dash/` (jar in `jar/`, class files in `cls/`, scan rows in `cand.tsv`, overlap report in `overlap.md`).

Evidence labels: **Measured** (I ran a check: hash, API call, scan), **Measured by reading** (read from the jar, its bytecode or its JSON), **Claimed** (listing or author text, not checked), **inference** (my reasoning from the measured facts).

## 1. Identity

- Name: Three Dash Structure Optimizer. Mod id `structure_omg_optimization`, version `0.6.0` (Measured by reading `META-INF/mods.toml`).
- Slug: `three-dash-structure-optimizer`. Kind: mod (server-side worldgen and tick optimizer; one client-side Mixin, see section 6).
- Modrinth: none. A search of the Modrinth API for "three dash structure" returned 0 hits (Measured, 2026-12-07).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/three-dash-structure-optimizer (project 1741418, Measured through `api.curseforge.com`).
- Repository: none listed (CurseForge `sourceUrl` null, `issuesUrl` null, `wikiUrl` null). `gh search repos` returned no repository (Measured; a search by name, not a full audit).
- Official site and wiki: none listed. The CurseForge description has no link to either.
- Author: CurseForge author `DlVl4ik`. The jar says `authors = "AI Agent & DIVI"`. The listing says "Created by DIVI4ik together with the AI agents Claude and Gemini" (Claimed).
- License: MIT (jar `mods.toml`, Measured by reading; listing says MIT too).

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: `three-dash-structure-optimizer-1.20.1-forge-0.6.0.jar`, CurseForge file id 9806356, release type 1 (release), uploaded 2026-11-25 07:16:27 UTC, 1,169,121 bytes (Measured, API). The API returned one Forge file for 1.20.1 (a Fabric file of the same version, 9757908, also exists; not relevant here).
- Hashes (Measured): sha1 `ab57c03dea4ad6961d9f562d6720d83c68bc606a`, md5 `af7cc8560fcc360aa638778de94036c8`. The jar downloaded from `edge.forgecdn.net` (HTTP 200) and both hashes equal the CurseForge values.
- Loader and range as `mods.toml` reads in the jar (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`; dependency `forge` mandatory `[47.1,)`; dependency `minecraft` mandatory `[1.20.1,1.21)`. The pack has Forge 47.4.28 and Minecraft 1.20.1, so both are in range. The jar is Forge, not Fabric (Fabric jar has no `mods.toml`; the Forge jar is `FMLModType: MOD`).
- Loads on Forge 1.20.1: **not run**. Inference from the metadata only: the Forge and Minecraft ranges match, no other mandatory dependency, and the mixin configs parse. No stopper found.
- Release type: release (CurseForge `releaseType` 1). Date of the release: 2026-11-25.

## 3. Downloads and future

- Downloads (Measured, 2026-12-07): CurseForge project `downloadCount` 3,274 (all files and versions). File 9806356 (1.20.1 Forge 0.6.0): 70. Modrinth: no project, so no count. Downloads are counted on CurseForge only: `DL` is `CF only`.
- Project dates (Measured, API): created 2026-10-13, modified 2026-12-06, latest file date 2026-12-06. Status 4 (approved on CurseForge).
- Last release for 1.20.1: 2026-11-25 (0.6.0). The newest release of the project is for Minecraft 26.2 and 26.3: file `three-dash-structure-optimizer-2.0.7.jar` (file id 10078504, release type 1, listed for 26.2 and 26.3 Forge, Fabric and NeoForge). The project's listing is about the 26.x line.
- Last commit: none public (no repository). Not checked.
- Open and recent issues: no issue tracker is linked. The listing names no tracker; it asks for `latest.log` and the output of `/omgopt status` in reports (Claimed). CurseForge comments are not in the API (not checked). So: no issue list is available.
- Direction the author states (Claimed, listing): the description is written for Minecraft 26.2 and 26.3 on Fabric, NeoForge and Forge. Its benchmark tables cover only 26.2 and 26.3 (six stacks, 139 to 172 mods each). Nothing on the listing states plans for 1.20.1. The jar's own `mods.toml` description still says "for Minecraft 1.20.1 (Forge and NeoForge)" (Measured by reading); the CurseForge file list has Forge only for 1.20.1.
- Maintenance reading (inference): the 1.20.1 line got one file (0.6.0) and no update after 2026-11-25, while the 26.x line moved to 2.0.7. Whether 1.20.1 is still maintained is not known.

## 4. Function

- What it is for (Claimed, listing): faster structure and terrain generation, and fewer server lag spikes from saves and chunk sending. Summary: "Up to 8x faster chunk generation in structure-heavy packs when used alongside C2ME & Lithium, and ~70% shorter autosave lag spikes for smoother server TPS."
- What the 1.20.1 jar contains (Measured by reading the class names, mixin JSON and bytecode):
  - Structure layer: template loading and a disk cache (`cache.TemplateCacheStore`, `RingDiskCache`), ring-structure position memo (`ConcentricRingsPositionReuseMixin`, `RingPositionsMemo`), jigsaw placement hooks, a structure start size index, template build lists, fast entity handling in `StructureTemplate` (`StructureTemplateFastEntityMixin`).
  - Terrain layer (`terrain_opt.mixins.json`, 16 mixins): noise chunk culling, aquifer and beardifier hooks, surface rules and deep surface, biome depth groups, climate sampling, lock-free palette access (`PalettedContainerLockMixin`, section 7).
  - Server tick layer (`structure_omg_optimization.mixins.json`, 111 mixins): autosave slicing and asynchronous player, advancement, stats and level saves, chunk send pacing (`ChunkSendPacer`, section 5), entity tracking index, selector caches, mob AI pacing, natural spawner pacing, dormant tickers, Netty packet batching (`NettyChunkBatcher`).
  - Pre-bake (`cache.PreBakeEngine`, `/omgcache`): it bakes a cache of structure templates to disk. Inference from the class and key names (`template_cache_prebake`, `cache_max_mb`, `minMissing`, `threads`): it is not a chunk pregenerator. I did not run it.
- What it does not do, from the jar: no zFastNoise code (no string `zfast` in any class), no Turbo or Distant Horizons code (no string `turbo`, `distanthorizons`), no Async Locator code (no `async_locator`), no Cupboard, Carbon Config, Curios, GeckoLib or playerAnimator reference (all 0 class hits). It has compatibility code only for C2ME, Lithium-family mods, SuperChunk, VMP, Lithostitched, Biolith, TerraBlender, Structure Layout Optimizer and, in `omg_mods.mixins.json`, Friends and Foes, Roguelike and Carpet Sky Additions. Of those, only Structure Layout Optimizer is installed. No class refers to Twilight Forest or Deeper and Darker (0 hits each), although both are installed.
- Does it change generated structures? Claimed (listing): "same seed, same structures, same biomes, same blocks, verified in 8-vs-8 comparisons across all six loader/version stacks", all on 26.x. Not checked: nothing was generated. The jar has verify switches (e.g. `terrain.verify`, `universal.*_verify`, `structure.jigsaw_dup_rewind.check_all`), so the author built checks into it (Measured: names only).
- How it works (Measured by reading): about 134 Mixin classes plus plugins. Each mixin is switched by three kinds of gate, read in `OmgMainMixinPlugin` and `TerrainMixinPlugin`: (a) a JVM system property read with `Boolean.getBoolean` (default off: `structure_omg_optimization.structure.jigsaw_dup_rewind`, `...jigsaw_free_boxes`, `...jigsaw_list_cache262`, `...template_build_list`, `...start_size_index`, `...terrain.surface_deep`, `...keep_paletted_lock`); (b) mod presence (Structure Layout Optimizer, Lithium-family, VMP, SuperChunk); (c) a runtime config value. `AutoPreset` picks a set of levers from the installed mods (`game, loader, c2me, terrablender, biolith, slo`) on the switch `auto_preset`, default on.
- Category (Claimed, CurseForge): "Bug Fixes" and "Structures" (`primaryCategoryId` 6814).
- Where the description and the source disagree: (1) the listing covers 26.2 and 26.3, while the 1.20.1 file is 0.6.0 and nothing is written about it; (2) the listing says it integrates zFastNoise and C2ME, but the 1.20.1 jar has no zFastNoise code and only a C2ME rate limiter (`C2MEAutoSaveRateLimiterMixin`, which is inert without C2ME); (3) the 1.20.1 jar says Forge and NeoForge, the CurseForge 1.20.1 file is Forge only; (4) the listing says "zero configuration", but the jar writes `config/structure_omg_optimization.properties` at first start (Measured by reading `OmgConfig.ensureFiles`).

## 5. Defaults

- Master switch `enabled`: default true (`TickBudget.configBool("enabled", true)`, Measured by reading). So the main feature is on by default.
- `auto_preset`: default on. `auto_preset=false` turns it off (Measured by strings in `AutoPreset`).
- Settings the jar reads (defaults measured from `OmgConfig` option definitions):
  - `universal.chunk_send_budget_ms`: 20 (range 0..200). Milliseconds of chunk packets per player per tick.
  - `universal.brain_behavior_reuse`: true.
  - `universal.nav_walk`: true. `universal.async_level_save`: true. `universal.class_warmup`: true.
  - `universal.neighbor_guard`: false.
  - `structure.jigsaw_dup_rewind`, `structure.jigsaw_free_boxes`, `structure.jigsaw_list_cache262`, `structure.template_build_list`, `structure.start_size_index`, `terrain.surface_deep` (the system properties of section 4): default off.
  - `structure_omg_optimization.keep_paletted_lock`: default off (`Boolean.getBoolean`). Off means the Mixin cancels the `PalettedContainer` lock methods (section 7).
  - `cache_max_mb`, `threads` (the pre-bake): defaults not read.
- Config file: `config/structure_omg_optimization.properties`, written by the mod at first start (`OmgConfig.ensureFiles`, Measured by reading). The `FileOptionBridge` reads it and sets system properties for the gates above. The full key list was not read.
- Key bindings: none. No class in the jar uses `KeyMapping` (0 hits, Measured). Commands only: `/omgopt`, `/omgcache`, `/omgsavetest` (Measured by strings).

## 6. Dependencies and side

- Required by `mods.toml` (Measured by reading):
  - `forge` `[47.1,)`: installed (Forge 47.4.28), in range.
  - `minecraft` `[1.20.1,1.21)`: installed, in range.
  - No other required mod.
- Jar-in-Jar: `mixinextras-forge` 0.4.1 (range `[0.4.1,)`), inside `META-INF/jarjar`. Installed jars bundle MixinExtras too (0.4.1 up to 0.5.5). Forge's JarJar loads the highest version that fits every range (inference): 0.5.5 in this pack. No separate library to install.
- Optional mods: none declared. Compatibility code for Structure Layout Optimizer is active only when that mod is present (gate `hasModOrMixin("structure_layout_optimizer", ...)`).
- Libraries: none needed. Cupboard, Carbon Config, C2ME and Lithium are not referenced by the jar, and none of them is installed for this to need.
- Side: the jar declares no `clientSideOnly` (Measured by reading `mods.toml`), and both its dependencies are `side="BOTH"`. The `mixins` JSON has one client Mixin, `PreBakeTitleScreenMixin` (a title-screen pre-bake button), with client screens `PreBakeWindow` and `PreBakeProgressScreen`. The CurseForge file lists `Forge` and `Server` as game versions (Measured, API). Side as read from the jar: **both** (server does the work; the client has a title-screen button). Single-player and LAN use the integrated server, so they run it too.
- Forge 1.20.1 build: yes (section 2). Pack mods it needs in addition: none.

## 7. Conflicts with the installed mods

Index used: `<work dir>/installed-mixins.tsv`, 196 installed jars (from the brief). Scan: `mixin_scan.py` (407 rows read from the candidate jar: 147 CLASS, 129 Inject, 79 WrapOperation, 29 Accessor, 18 WrapMethod, 2 Invoker, 2 ModifyVariable; 0 Redirect, 0 ModifyConstant, 0 Overwrite). Overlap: `mixin_overlap.py`.

**Name-level scan (the script):** 168 pairs on the same class and method with installed mixins, 0 hard conflicts by the rule (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method). The script compares names as written. The candidate writes Mojmap names and the installed mods use SRG names (`m_nnnn_`) for many targets, so it misses matches.

**SRG-level check (by hand, Measured):** the candidate's `structure_omg_optimization.refmap.json` maps each target to its SRG name. I matched those names with the `Redirect`, `ModifyConstant` and `Overwrite` rows of the index. Six candidate mixin classes hit a method that an installed jar overwrites with `@Overwrite`. By the project rule these are **hard conflicts** (2 installed jars: harium and ferrite-core):

| Candidate Mixin class (applied here) | Method hooked | Installed `@Overwrite` on the same method |
|---|---|---|
| `PalettedContainerLockMixin` (Inject, `acquire` and `release`, cancels when the property is off) | `PalettedContainer` m_63084_ (acquire), m_63120_ (release) | `ferrite-core` `malte0811.ferritecore.mixin.threaddetec.PalettedContainerMixin` and `harium` `me.jellysquid.mods.lithium.mixin.chunk.no_locking.PalettedContainerMixin` (both methods, both jars) |
| `LevelNeighborSignalGuardMixin` (WrapOperation inside `Level.getBlockState`) | `Level` m_8055_ | `harium` `...lithium.mixin.world.inline_block_access.WorldMixin` |
| `WorldGenRegionBoundaryGuardMixin` (Inject HEAD, `getBlockState`) | `WorldGenRegion` m_8055_ | `harium` `...lithium.mixin.gen.chunk_region.ChunkRegionMixin` |
| `BrainTickMixin` (Inject, `getRunningBehaviors`) | `Brain` m_21956_ | `harium` `...lithium.mixin.ai.task.launch.BrainMixin` |
| `ChunkMapChunkSendPacingMixin` (WrapMethod, `move`; also `playerLoadedChunk`) | `ChunkMap` m_140184_ (`move`) | `harium` `...lithium.mixin.world.player_chunk_tick.ThreadedAnvilChunkStorageMixin` |
| `ChunkMapTrackIndexMixin` (Inject and WrapOperation, `move`, `addEntity`, `removeEntity`) | `ChunkMap` m_140184_ (`move`) | `harium` (same as above). Applied here: the plugin yields it only with VMP or SuperChunk, neither installed. |

Why these are applied in this pack (Measured by reading the plugin): `LevelNeighborSignalGuardMixin` and `BrainTickMixin` yield only when a Lithium-family mixin config (`lithium.mixins.json`, `radium.mixins.json`, `canary.mixins.json`, `superchunk-lithium.mixins.json`) or mod id is present. Harium is the Lithium fork, but its root config is `harium.mixins.json` (Measured, jar listing), so the check does not see it. The candidate therefore applies both next to Harium. `universal.neighbor_guard` defaults to false, but that is a runtime switch: the Mixin is still applied at load, so the apply-time conflict remains (inference).

What the conflict does at load is not known. Mixin's behaviour for an `@Inject` or `@WrapMethod` into a method another mixin `@Overwrite`s is order-dependent (inference). It can lose the candidate's hook, lose the other mod's overwrite, or fail at load. Not run.

Other overlaps (not hard by the rule):
- Structure Layout Optimizer (installed): its `Redirect`, `ModifyExpressionValue` and `WrapOperation` hooks sit on `JigsawPlacement$Placer.tryPlacingChildren` and `JigsawPlacement.lambda$addPieces$1`. The candidate's own jigsaw hooks on those methods (`JigsawFreeBoxesPlacerMixin`, `JigsawFreeBoxesRootMixin`, `JigsawDupRewindMixin`) are off by default, and `JigsawFreeBoxes*` yields whenever Structure Layout Optimizer is present (Measured by reading the plugin: `jigsaw_free_boxes` applies only when Structure Layout Optimizer is absent). So none of them is applied here. The candidate's `StructureTemplateFastEntityMixin` wraps `List.add` inside `StructureTemplate.placeInWorld`, and Structure Layout Optimizer `Redirect`s `Palette.blocks()` in the same method: a shared method, a different call, not hard.
- ModernFix (installed): `ChunkGeneratorStructureState.generateRingPositions` has a `WrapMethod` and a `Redirect` on the `Util.backgroundExecutor()` call (ring positions computed on a background executor). The candidate's `ConcentricRingsPositionReuseMixin` injects at HEAD and RETURN of the same method. Not a Redirect on the same call, so not hard. Functional overlap: both change how ring positions are computed or kept.
- Fast Noise (`zfastnoise`, installed): its `NoiseChunkGeneratorMixin` `Redirect`s `NoiseBasedChunkGenerator` methods m_224291_ and m_213974_ and `WrapMethod`s m_224324_. The candidate's `NoiseBasedChunkGenerator` hooks (`getBaseHeight` x2 and `codec`) use other names: none of those three SRG names is in the candidate's refmap (Measured). Class-level overlap only.
- Turbo for Distant Horizons (installed, 29 rows): no row on any class the candidate targets. Async Locator (installed, 20 rows): none either. Distant Horizons (installed): 3 rows on `ServerPlayer` and `ChunkMap.save`, not on the candidate's methods.
- Harium also `Overwrite`s `Level.getChunk` (m_6325_) and `WorldGenRegion` and `LevelChunk` `getBlockState`. The candidate's `LevelNeighborSignalGuardMixin` calls `Level.getChunk` inside `getBlockState`, so that call is shared, not hooked. Not hard.
- Ferrite Core also has `Overwrite` rows on `PalettedContainer` (listed above).

Mods with the same function as installed ones: Structure Layout Optimizer (jigsaw and template placement, overlap as above, the candidate yields to it); Fast Noise (noise, no same method); ModernFix (ring positions, functional overlap); Harium (the Lithium-family methods it overwrites, see the hard table); Turbo and Distant Horizons (not the same layer: the LOD generator uses the vanilla generator, so the candidate's worldgen hooks would apply to Turbo's background generation too; inference, not run). Options the installed mods ship that do the same: not read.

Consequence (inference for the researcher): this candidate's worldgen speed-ups sit under the same vanilla generator that Turbo and Fast Noise already speed up; the Harium overlaps are the decisive point, not the generation speed.

## 8. Issues

No public tracker is linked, so no issue numbers can be cited. The listing asks for `latest.log` and `/omgopt status` in reports (Claimed). The following negatives are from my own reading and are not reported by users:

- **compatibility**: six hard Mixin conflicts with Harium and ferrite-core (section 7). Measured by the SRG match; the load result was not run.
- **conflicting**: the Lithium-family gates do not see Harium (`harium.mixins.json` only), so the candidate's Lithium-yield logic does not fire here (Measured by reading the plugin and the jar listing).
- **bugs**: none known. Not run.
- **heavy**: the first start bakes a template cache to disk (listing: about 2 minutes on a large pack, multi-threaded, Claimed for 26.x; the 1.20.1 pre-bake was not measured). Disk location `structure_omg_cache` (Measured by string) and `cache_max_mb` default not read. Extra threads from `PreBakeEngine`: count not read.
- **complicated**: 111 + 16 + 1 + 6 Mixin classes in four configs, a plugin with auto-presets, and about 20 JVM-property gates, some with a file bridge (Measured). Many gates default to off, so the set that runs is not the whole content.
- **thread safety (inference, not a listed issue)**: `keep_paletted_lock` off (default) cancels the `PalettedContainer` acquire and release methods. Their names and ferrite-core's `threaddetec` package suggest they are vanilla's check for concurrent palette access, so with the check off a race would not be detected (inference from names). `NettyChunkBatcher` and the structure caches use `ThreadLocal` and static maps (Measured).
- **game balance**: none found from the class and mixin names (inference). Loot and mob values were not compared.

## 9. Checks

`Func ✓ | Future ~ (CurseForge API only; no repository, no tracker; 1.20.1 line last updated 2026-11-25) | DL ~ (CF only; Modrinth has no project) | Build ✓ (jar hash, mods.toml, dependencies read; not run) | Conf ✓ (196 installed jars; 6 hard by SRG match, 0 by name)`

## 10. Not checked

- Not run: no game or server was started, so no load result, no generation comparison and no speed measurement. The 8x claim, the "identical output" claim and the first-start bake time are Claimed (26.x benchmarks only).
- The claim "applies without C2ME and Lithium": the listing's numbers come from 26.2 and 26.3 stacks with C2ME, Lithium and other optimizers all installed ("without our mod keeps all other optimization mods installed"). No 1.20.1 benchmark is on the listing. Without C2ME and Lithium there is no measurement to read. The 1.20.1 build of 0.6.0 has no benchmark of its own (Measured: none on the listing).
- The Harium overlap outcome (section 7) depends on Mixin apply order; the hard rule counts it, the effect was not tested.
- Full key list of `FileOptionBridge`, default values of the terrain and pre-bake keys (`threads`, `cache_max_mb`, `minMissing`), and what `TERRAIN` `MixinDecisions` gates: not read in full.
- The `TELEPORT_GRACE_TICKS` constant (60) is declared in `ChunkSendPacer`; I found no code that reads it (inlining not traced). The fast-travel reading in the last bullet of this section uses the measured budget only.
- The author's repository, if any, is not public or not found; `gh search` gave an empty result. CurseForge comments and the issue list are not in the API. The CurseForge website is blocked here, so no page-level data was read.
- Downloads are as of 2026-12-07.
- Fast-travel case (asked in the brief), measured from bytecode: `ChunkSendPacer` queues chunk packets for each player and sends them nearest-first (sorted queue, Measured). Per tick it sends chunks within `universal.chunk_send_budget_ms` (default 20 ms), never fewer than `MIN_CHUNKS` = 4, and stops early when the tick is already long (`SOFT_TICK_LIMIT_MS` = 45). The rest waits for the next tick. So when a player moves fast or teleports, chunks can arrive over several ticks: the pacing holds back sends to keep the tick short. It does not make generation faster, and the generation speed-ups act only on chunks still to be generated (inference). The pacing hook (`ChunkMapChunkSendPacingMixin` on `ChunkMap.move`) is one of the hard-conflict rows with Harium, so this behaviour is not certain to run next to Harium.
- Side and key-binding facts are Measured by reading; the server-side behaviour of `enabled` and `auto_preset` was not run.
