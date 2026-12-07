# Profile: Bye?Pregen! (`bye-pregen`)

Topic: chunk-loading. Profiled 2026-12-07 by mod-profiler (Steps 2 and 3, facts only). Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/bye-pregen/` (jar, clone, scan output).

Stopper: none. The 1.20.1 Forge jar declares Forge `[47,48)` and Minecraft `[1.20.1,1.21)` and carries no `clientSideOnly` (Measured by reading `mods.toml`). It was not run in the game. One thing matters for the reader: the repository has no 1.20.1 code. Its source is the NeoForge 1.21.1 line, and the behaviour below is read from that line and from the 1.20.1 jar's bytecode (see Identity and Function).

## Identity

- Name: Bye?Pregen! (`displayName` in the jar: ByePregen). Slug: `bye-pregen`. Kind: mod (Forge 1.20.1 jar, Mixin-based, no items or blocks; jar mod id `byepregen`).
- Modrinth: none. Searched by name and by the words "pregen" and "chunk" (Modrinth search, 2026-12-07): not found (Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/bye-pregen (project 1567378). Summary (Claimed, CurseForge page): "Reduce MSPT spikes and server freezes caused by chunk generation and speed it up."
- Repository: https://github.com/MoePus/Bye-Pregen (branch `master` only, 250 commits; no 1.20.1 branch or tag, Measured by the clone with full history).
- Official site and wikis: none found. CurseForge shows no wiki link (`wikiUrl` null, Measured by API).
- Author: MoePus (jar `Implementation-Vendor`, Measured by reading the manifest).
- License: LGPL in `mods.toml`. It carries code derived from C2ME (MIT, bundled license files `C2ME-MIT-LICENSE.txt`) and from a Mixin config of ishland's work (Measured by reading the jar and the README "Code Origins" at `master`).

## Release

- Newest 1.20.1 Forge file: `byepregen-1.20.1-1.1.3.3-all.jar`, CurseForge file id 9206737, uploaded 2026-10-16T12:40:48Z, release type 1 (release). Measured (CurseForge API). It is the newest of the nine 1.20.1 files listed (the list is sorted by id and date).
- Hashes: sha1 `f76932bd3e185b19dcb09c76a159335b45d23259` and md5 `6de718d87ee9378f2eff1ce82d3a5e82`, the values CurseForge lists. The downloaded file matches both (Measured). Size 1,386,407 bytes. Download was through the CurseForge `download-url` API, then the edge URL (Measured).
- Loader and range from the jar's `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,48)"`, dependency `forge` `[47,48)` mandatory, `minecraft` `[1.20.1,1.21)` mandatory, side `BOTH`. Forge 47.4.28 is in range.
- Listing environment: CurseForge gameVersions carry `1.20.1`, `Forge` and `Server` (Claimed). The jar has no `clientSideOnly` and no display test, so the client accepts it (Measured by reading).
- Jar contents: 526 entries, 428 classes, 110 Mixin classes, `byepregen.mixins.json` (client list of 3, plus the common list), `byepregen.refmap.json`, Jar-in-Jar `mixinextras-forge-0.5.4.jar` and `mixinlite-0.2.0.jar` (Measured).
- Build check: no `META-INF/MANIFEST.MF` version mismatch; manifest `Implementation-Version` 1.1.3.3 equals the file name (Measured).

## Downloads and future

- Downloads, CurseForge: 1,430,640 total (CurseForge API, read 2026-12-07; the WebFetch of the page shows the same 1.4M). The newest 1.20.1 file has 0 downloads in the API (Measured). Modrinth: no project (Measured).
- Last release for 1.20.1: 2026-10-16 (CurseForge). The CurseForge project was modified 2026-11-06 (API `dateModified`), which concerns newer, non-1.20.1 files (Measured by the API; the reason is inference).
- Last commit on the repository, `master`: 700492a, 2026-11-19, "Bump version to 1.4.1.0" (Measured by clone). That version is NeoForge 1.21.1 (`gradle.properties`: `minecraft_version=1.21.1`, `neo_version=21.1.233`). The commit for the jar's version 1.1.3.3 is 2c8fef7 (2026-10-15, "bump version to 1.1.3.3"), and it is still NeoForge 1.21.1 (Measured).
- Repository activity: 250 commits on `master`; the newest is 2026-11-19. The GitHub API was not available in this session (`gh api` refused access to the repository); the repository metadata (`pushed_at`, open issues count) was not read through the API (Not checked).
- Issues (GitHub tracker, read through WebFetch on 2026-12-07): 25 issues shown, 3 open (#28 "ByePregen 1.2.0.0 search state retains biome data after server stop", 2026-11-14; #29 "Random leaves decaying on ars nouveau trees + addons", 2026-11-18; #30 "Crash with Vertigo", 2026-11-24). Most closed issues are for the NeoForge 1.21.1 line and for 1.20.1 builds alike; the tracker mixes both (Measured by WebFetch of the issue list; the version of each is read in Issues below).
- Direction the author states: the README (`master`, 1.21.1 line) describes ongoing work toward "Experimental" options and a YA lighting engine (Claimed). For the 1.20.1 line there is no statement of direction (not found).
- Last-commit date for the shields badge: 2026-11-19 (repository default branch).

## Function

- What it is for (Claimed, CurseForge summary and README at `master`): reduce MSPT spikes and server freezes caused by chunk generation, and make generation faster. The README claims "world generation is 19% faster in ATM9 and 50% faster in vanilla Minecraft" and "reduces main-thread stalls during chunk generation by 30% to 70%". No measurement of these was made here (Not checked).
- Layer (Measured by reading the jar's Mixin targets and the 1.21.1 source): **world generation** (`gen`), not batch pregeneration and not chunk sending. The mod changes how a chunk is generated and saved, not which chunks are requested or sent:
  - Density functions: an "Arena" block storage and a density column compiler (bytecode) for the noise router (`NoiseBasedChunkGenerator.fillFromNoise` and `NoiseChunk`, the DFC mixins).
  - Surface: a surface rule compiler (1.21.1 source only; the 1.20.1 jar config has no such key) and a surface biome cache (`SurfaceSystem`, `BiomeManager`).
  - Placed features: local optimisations of placed features, disk and tree placement, predicates (`feature.*` mixins, gated by `placed-features.local-optimizations`).
  - Palette and flat cache: flat-cache access, palette lock removal (see Conflicts).
  - Chunk saving: a region-file compression wrapper (`RegionFileCompressionMixin`, ungated in the jar), a retained buffer (`retain-buffer`), and a GC-free save path (`ChunkMapGcFreeSaveMixin`, off by default in the jar).
  - Fast chunk ticking (`server.fast-chunk-ticking`, experimental, off by default): rewrites `ServerChunkCache.tickChunks` (Measured by the gate).
  - YA lighting (`lighting.ya`, experimental, off by default): a replacement light engine (`LevelLightEngine`, `ThreadedLevelLightEngine`, `ChunkSerializer` and client mixins; Measured by the gate).
- What it does not do (Measured by reading the jar and the source): no MSPT budget, no time slicing, no per-tick generation cap, no ticket or chunk-priority change, no chunk-sending change, no pregeneration, no scheduling of generation in the main thread. The only timing code in the 1.21.1 source is `System.nanoTime` in its own logs (`ColumnOptimizer`, `DensityColumnCompiler`).
- Claim against the code: the listing says the mod "removes MSPT spikes from chunk generation so that pregeneration is not needed". The code makes each generated chunk cheaper (fewer and faster density and feature evaluations, fewer allocations, a compiled density function). It does not remove spikes by moving or limiting work, so "removes" is not what the code does. Whether the spikes shrink in play is Not checked (no measurement). Whether pregeneration becomes unnecessary depends on the generation rate against the player's speed; not measured.
- Description versus source: the CurseForge page does not mention pregeneration at all (WebFetch). The README at `master` names "main-thread stalls" in its claims; the 1.20.1 jar does not contain the code that the README's 1.21.1 feature list describes in every case (the source has `server/chunk/ServerChunkCacheReadyChunkMixin`, `FixedPlacementMixin` and `ClimateRTreeBuildMixin`, which are not in the jar; the jar has `HariumHashPaletteMixin`, `FastChunkGenChunkSavingCompressionMixin` and `ThreadedLevelLightEnginePendingTaskMixin`, which are not in the source at 2c8fef7; Measured by diffing the Mixin lists).
- The 1.20.1 jar's defaults differ from the 1.21.1 source (Measured by bytecode): `chunk-saving.gc-free-worldgen` is `false` in the jar and `true` in the source (`Config.java` line 296).
- Category: performance, world generation (CurseForge categories: Performance, World Gen, Utility & QoL).
- Fast-travel case (brief item 5, from the code): the mod does not change how a player's fast movement requests chunks, nor their order, and it does not change how chunks are sent to the client. When a fast mover waits for generation, a cheaper generation (the `gen` layer) helps only as far as the generator is the bottleneck. When the wait is I/O (disk reads of saved chunks), a network send, or the client's render, the mod acts only through the save path (`RegionFileCompressionMixin`, always on in the jar) and does nothing on sending. Measured effect: none (not run).
- Integrated server (brief item 3): the server Mixins run on the integrated server of a singleplayer world and of a LAN host, because that server runs in the client's JVM (inference from Forge's loading; the jar has no side guard on the server Mixins). So the mod acts in singleplayer and LAN as on a dedicated server. The generation threads of the integrated server share the CPU and memory with the renderer, Distant Horizons and the shader; the size of that effect was not measured (Not checked).

## Defaults

Read from the 1.20.1 jar bytecode (Measured by reading `Config$*` `resolve(...)` calls and the `ConfigOption` enum). The config file is `config/byepregen.toml` (`ForgeConfigPath`, Measured). The file is created with these defaults on the first load (`MixinPlugin.onLoad` calls `ConfigManager.initialize`, which calls `ConfigLoader.load`, which saves the defaults when the file is missing: Measured by bytecode and source). The value `Default` means the code default.

| Key (jar) | Default (jar) | Main feature on? |
|---|---|---|
| `worldgen.arena.enabled` | true | yes: Arena storage in generation |
| `worldgen.arena.density-column-compiler` | true | yes |
| `worldgen.arena.server-runtime` | false | no (server runtime storage off) |
| `worldgen.surface.biome-cache` | true | yes |
| `worldgen.placed-features.enabled` | false | no (the placed-feature mixins that depend on it are off; the local optimisations are on) |
| `worldgen.placed-features.local-optimizations` | true | yes |
| `worldgen.placed-features.memoized-disk-plan` | true | yes |
| `worldgen.misc.flat-cache-access` | true | yes |
| `worldgen.misc.palette-lock` | true | yes (threading detector replaced) |
| `server.fast-chunk-ticking.enabled` | false | no (experimental) |
| `chunk-saving.gc-free-worldgen` | false | no (source default is true; the jar is false) |
| `chunk-saving.retain-buffer` | true | yes |
| `lighting.ya.enabled` | false | no (experimental) |
| `debug.disable-worldgen-features` | false | no |

- The jar's enum has 15 keys (`ConfigOption`). The client arena key (`worldgen.arena.client`) and the rule compiler key are in the 1.21.1 source only; the 1.20.1 jar has no key for them (Measured).
- Surface rule compiler: not a key in the jar; the surface biome cache is the surface key (Measured).
- Keys that would have to be shipped if a value is wanted: the three experimental switches are off by default and all three change behaviour that conflicts with installed mods (see Conflicts), so no value is proposed here. Settings of a server mod go in `config/` (enforced) under the pack rules; the file is created before Default Options runs, so a copy under `config/defaultoptions/extra/config/` would be skipped (inference from `MixinPlugin.onLoad`, the same case as Chloride and Oculus in `CLAUDE.md`).
- Default key bindings: none. The jar has no key mapping, keybinding or key handler class (Measured: no class references `KeyMapping`, `KeyBinding` or `Keybind`). The key rule of `.claude/refs/notes.md` does not apply.

## Dependencies and side

- Required mods: none beyond Forge and Minecraft (Measured, `mods.toml`). The CurseForge relations list no dependency (Measured). Installed status: not needed. Required library: none; the two libraries it needs (MixinExtras 0.5.4, MixinLite 0.2.0) are Jar-in-Jar inside the jar, so nothing is added to `mods/` (Measured).
- Libraries this mod must not be paired with: none declared.
- Side (Measured by reading the jar): `mods.toml` has no `clientSideOnly` and no `displayTest`, and the dependency sides are `BOTH`. The server Mixins are in the common list (applied on both sides). The client list has 3 classes (`ClientChunkCacheYALightMixin`, `ClientPacketListenerYALightMixin`, `LevelRendererYALightMixin`, all gated by YA, off by default).
- Recommended side for the pack: `side = "both"`. Reason: the worldgen Mixins apply on the server, and the integrated server of a singleplayer world is that server. A client-only install would do nothing to chunk generation. CurseForge's `Server` tag is Claimed; the jar's own environment is `both`.
- Mod-specific compatibility mixins (Measured): the jar contains Harium compatibility (`HariumHashPaletteMixin`, gated `requiredMods = ["harium"]`), a Lithium compatibility (`LithiumHashPaletteMixin`, gated `lithium`), C2ME compatibility (`C2MEChunkSavingCompressionMixin`, `FastChunkGenChunkSavingCompressionMixin`, gated by the C2ME class check) and an Architectury compatibility (`ArchitecturyEventImplAccessor`). Only Harium is installed among these.

## Conflicts with the installed mods

Same function (installed mods that also change chunk generation or chunk saving):
- Harium (Lithium port, `harium` 2.0): palette hashing, tick list, entity and chunk ticking. Harium's presence turns off two of this mod's Mixins by name (see Mixin scan). The jar carries a Harium compatibility Mixin (`HariumHashPaletteMixin`, gated on Harium), so the author planned for this pair (Measured by gate; behaviour not tested).
- Fast Noise (`zfastnoise` 1.0.13): noise generation speed (`NoiseChunkGenerator` and biome population). Overlap in function is inference from the mod names and the hooks (see Mixin scan, `fillFromNoise`).
- Turbo for Distant Horizons 1.6.0 and Distant Horizons 3.3.3: Turbo's exact ring (8 to 16 chunks) uses the real generator, so this mod's faster generation would reach it if it goes through the same generator (inference, not tested). The Mixin overlap with this mod is only `ChunkMap.save` (Distant Horizons, Inject), which is off by default here.
- ModernFix (`remove_spawn_chunks`): no overlap in function (ModernFix removes spawn chunks; this mod does not touch them).
- Existing options: none of the installed mods ships a setting for this mod's features (the pack has no `byepregen` config and no `config/` file for it).

Mixin scan (Measured with `mixin_scan.py` on the jar and `mixin_overlap.py` against `installed-mixins.tsv`):
- Index: 11,274 rows from 151 jars that carry Mixins (of the 196 installed jars; 45 carry no Mixin).
- This jar: 225 rows (one per injector, plus CLASS rows) from 1 jar. Same class and method as an installed Mixin: 127 pairs. The scanner's summary counts 26 hard-conflict candidates; its table lists 24 hard rows. The two-row difference is not resolved here (Not checked).
- Hard rows (same `@Redirect` call, or `@Overwrite` on a method another mod hooks), by state under the defaults:
  - `PalettedContainer` `m_63084_` and `m_63120_` (`acquire` and `release` by source name; inference from the 1.21.1 source of `PalettedContainerNoLithiumMixin`), `@Overwrite` by this mod, `@Overwrite` by `ferrite-core` (`PalettedContainerMixin`, `threaddetec`) and by `harium` (`PalettedContainerMixin`, `no_locking`). In this jar the mod's Mixin is gated `conflictingMods = ["harium", "lithium"]`, so with Harium installed it does not apply (Measured by the annotation). Inactive by default with the pack's set. Note: the overwrite of the same two methods by ferrite-core and by Harium is already a pair among the installed mods, not caused by this mod (Measured from `installed-mixins.tsv`).
  - `ServerChunkCache.tickChunks`, `@Redirect` on `Lists.newArrayListWithCapacity(I)`, by this mod's `ServerChunkCacheTickListMixin` and Harium's `ServerChunkManagerMixin` (`alloc.chunk_ticking`). The mod's Mixin is gated `FAST_CHUNK_TICKING` and `conflictingMods = ["harium", "servercore"]`, so with Harium installed it does not apply (Measured). Inactive by default.
  - 21 rows with YA lighting (`lighting.ya.enabled`, off by default): `@Overwrite` on 20 methods of `LevelLightEngine` (13) and `ThreadedLevelLightEngine` (7) by this mod and by Solix (`solix` 0.3.7); and `@Redirect` on `ClientPacketListener.handleForgetLevelChunk` by this mod's `ClientPacketListenerYALightMixin` and Solix (same call). Measured: all gated by `YA_LIGHT`. If the setting is turned on, these 21 rows are active hard conflicts with Solix (not tested). The mod's own README says the YA engine is experimental.
  - The Solix rows are hard by the rule. Scanner row example: `LevelLightEngine` `m_7174_` `Overwrite` by `solix`.
- Shared, not hard, on methods that run on every chunk load or save (the same method, a different call; active by default unless the gate says otherwise):
  - `ChunkSerializer.read` and `write`: Architectury, Data Anchor, Leaves Be Gone (ModifyVariable), Solix, VanillaBackport (Inject, Redirect, ModifyArg). This mod's `ChunkSerializerLowStatusHeightmapMixin` (Redirect on `read`, ungated, applied by default) and `ChunkSerializerArenaReadMixin` (Redirect on `read`, gated by `ARENA`, on by default; the server-runtime flag checked inside it is off by default, per the 1.21.1 source).
  - `ChunkAccess.<init>`: Data Anchor, ModernFix, Solix. This mod's `ChunkAccessArenaMixin` (Redirect, gated by `ARENA`, on by default).
  - `ServerLevel.tickChunk`: Ad Astra, Bedrockoid, Create Steam 'n' Rails, Data Anchor, Harium (Redirect). This mod's `ServerLevelWeatherTickMixin` (Redirect on `tickChunk`) is gated by `FAST_CHUNK_TICKING`, off by default (Measured).
  - `SurfaceSystem.buildSurface`: ModernFix (Inject, ModifyArg, Redirect). This mod's surface Mixins (`SurfaceSystemBiomeCacheMixin`, gated by `SURFACE_BIOME_CACHE`, on by default).
  - `NoiseChunk.<init>`: Iron's Spells 'n Spellbooks (Inject, Redirect, ModifyArg). This mod's `NoiseChunkArenaMixin` (gated by `ARENA`, on by default; not applied when ReTerraForged or FreeTerraForged is loaded).
  - `ChunkMap.save`: Distant Horizons (Inject). This mod's `ChunkMapGcFreeSaveMixin` (off by default in the jar).
  - `NoiseBasedChunkGenerator.fillFromNoise` (by name): this mod's `ModifyArg` on the `Util.wrapThreadWithTaskName` call inside `fillFromNoise` (`NoiseBasedChunkGeneratorArenaMixin`, active by default when the arena is on). Fast Noise's `NoiseChunkGeneratorMixin` has a `Redirect` on `m_213974_`, the SRG name whose signature is `fillFromNoise` (`Executor, Blender, RandomState, StructureManager, ChunkAccess` returning `CompletableFuture`; inference by signature). It redirects a call on `LevelChunkSection.m_62981_` (not this mod's call). The scanner compares names as written and did not pair these rows; by hand they are on the same method and different calls, so not hard by the rule. Behaviour when both run was not tested.
- Gated at load (by the jar's annotations, Measured): 91 of 110 Mixin classes carry a gate; 19 are always applied (accessors, `PalettedContainerRawIdMixin`, `GlobalPaletteMixin`, `LinearPaletteMixin`, `SingleValuePaletteMixin`, `HashMapPaletteMixin`, `RegionFileCompressionMixin`, `ChunkSerializerLowStatusHeightmapMixin`, `LevelChunkPostProcessMixin`, `LeavesBlockWorldgenTickMixin`, and others).
- Not a hard row: this mod's `Redirect` of the `ThreadingDetector` creation in `PalettedContainer` `<init>` (`PalettedContainerThreadingDetectorMixin`, gated by `palette-lock`, which is on by default in the jar) gives every container one shared static detector (source 1.21.1; the jar's annotation was not printed, so its gate is inferred from the source). It matters only if `acquire` and `release` are not overwritten (see Issues: #23).

Mixin overlap by name: Oculus, Superb Warfare, TaCZ and Create have no row on a method this jar hooks (the overlap table lists 14 installed mods, and none of these is among them). Embeddium has one row, on `ClientPacketListener.handleForgetLevelChunk`, gated by YA lighting (off by default).

## Issues

Tracker: https://github.com/MoePus/Bye-Pregen/issues (read through WebFetch, 2026-12-07). Issue bodies were read only for #19, #23 and #30; the others are cited by title and date. The tracker mixes 1.20.1 reports and 1.21.1 reports (the version is stated in some titles only).

- Compatibility:
  - #19 "byepregen与lithium冲突" (Aug 30, closed "not planned" Oct 20): conflict with Lithium at startup, reported on 1.1.2.1. The maintainer replied "不建议使用radium" (Sep 3). The jar's gate is `conflictingMods = ["harium","lithium"]`, so this is the case the gate is meant for (Measured, gate), and Harium's own id is `harium`, read from its `mods.toml` (Measured).
  - #7 "1.0.2的forge1.20.1版本与c2me冲突导致无法加载游戏" (Jun 23, closed): 1.20.1 Forge build crashing with C2ME. C2ME is not installed.
  - #26 "Incompatible with flat-bedrock" (Nov 2, closed), #22 (Sep 23, closed, flat-bedrock), #20 "与新版freeterraforged不兼容" (Sep 19, closed), #17 "和ReTerraForged与m2ce一起使用时创建世界卡死" (Aug 20, closed, world creation hangs with ReTerraForged), #18 "Terratonic Bad Chunk loading" (Aug 30, closed), #15 "causes Immersive Gateways to infinite load" (Jul 31, closed), #6 "byepregen与C3memixin冲突" (Jun 23, closed), #2 "Incompatibility with Confluence PlacedFeatureMixin on Minecraft 1.21.1" (Jun 19, closed; the 1.21.1 line), #30 "Crash with Vertigo" (Nov 24, open; reported with `lighting.ya` set to True, the experimental switch, off here). None of these mods is installed (Measured: none is in `installed/`).
- Conflicting:
  - #23 "有一个多线程问题，看看能不能解决。" (Oct 5, closed): a multithreading problem, linked to a MohistMC report. The maintainer's answer was to set `palette-lock` to `False` under `worldgen.misc` (Measured by WebFetch). This is the palette-lock path (see Mixin scan).
  - #28 (open, Nov 14): "search state retains biome data after server stop" (1.2.0.0 line, not this jar).
- Bugs:
  - #24 "创建世界崩溃" (Oct 16, closed): world creation crash (title only).
  - #21 "大量日志" (Oct 17, closed): log spam (title only).
  - #8 "massive spam of 'failed to save chunk' after generating a world with bye pregen" (Jul 12, closed, 10 comments; title only).
  - #5 "Worldgen completely broken after adding Bye-Pregen to an existing world" (Jun 22, closed; title only). An existing world keeps its own state; the mod changes the generation of new chunks, so the warning applies to worlds that mix generators (inference).
  - #4 "1.20.1服务器崩溃" (Jun 20, closed) and #3 "crash" (Jun 19, closed), #1 "Crash when booting instance" (Jun 19, closed), #11 "Crash" (Jul 11, closed). Title only.
  - #16 "有关FluidPostProcessingFilter的问题" (Aug 20, closed; title only).
- Heavy:
  - #14 "[1.21.1-Neo] Server TPS lag when ByePregen is installed alongside XyCraft & C2ME?" (Jul 30, closed, 11 comments; the NeoForge line, title only). The one report of TPS lag, on another loader and line.
- Game balance: none found in the tracker.
- Complicated: none found in the tracker (the settings are many and experimental: 15 keys, three off by default, title only).
- Reviews on CurseForge: not read (the CurseForge comments are not reachable from this session; WebFetch of the page gives the summary and counts only).

## Checks

Func ~ (source of the same version number, 1.21.1 line; the 1.20.1 jar's Mixins and defaults read from bytecode; not run) · Future ~ (the repository has no 1.20.1 code and the GitHub API was refused; the CurseForge date and the issues were read) · DL ~ (MR not on Modrinth, searched; CF 1,430,640 downloads measured) · Build ✓ (`mods.toml` and the 1.20.1 range read; the jar was not run) · Conf ✓ (151 installed jars with Mixin rows scanned; 196 installed).

## Not checked

- Run in the game: nothing. Loading on Forge 47.4.28, the Mixin apply order, and the hard-conflict pairs above (Harium, ferrite-core, Solix) were not run.
- The repository has no 1.20.1 source. The 1.20.1 jar's code (about 428 classes) was read only as bytecode for defaults, gates and Mixin targets; the method bodies of the 1.20.1 build (the Arena, the density compiler, the palette code) were not read. The 1.21.1 source of the same version number is the behaviour reference, and it differs from the jar (defaults and Mixin lists).
- Performance: no measurement of generation speed, MSPT, stalls, memory or threads. The README's 19 %, 50 %, 30 % and 70 % figures are Claimed and were not checked.
- The 2-row difference in the scanner's hard-conflict count (26 summary, 24 table rows).
- Whether the arena's `Redirect` of `ChunkAccess.<init>` and the chunk serializer `read` Mixins change the data of saved chunks (a worlds-compatibility question; not read in the 1.20.1 bodies).
- Interaction with Distant Horizons and Turbo: not tested (only the shared `ChunkMap.save` hook and the noise-generation overlap were read).
- Fast Noise interaction on `fillFromNoise`: by hand only (names differ; signature inference).
- Installed modded worldgen (Twilight Forest, Deeper and Darker, Terramity and others): not checked whether any of them adds density functions that the density compiler must handle, or whether the compiler falls back for them (the fallback was not read).
- The GitHub repository metadata (`pushed_at`, stars, open issue count) through the API: `gh api` was refused in this session. The issue list came from WebFetch.
- CurseForge comments and the Modrinth page: not reachable (no Modrinth project).
- The CurseForge download counts for the older files were read from the API only.
