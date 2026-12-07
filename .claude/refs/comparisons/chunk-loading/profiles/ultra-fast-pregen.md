# Ultra Fast Pregen (`ultra-fast-pregen`)

Topic: chunk-loading. Profile by mod-profiler, 2026-12-07. Facts only: no ranking, no recommendation.
Labels: **Measured** (API, hash, jar file, script run on the files), **Measured by reading** (source read at tag v16), **Claimed** (author's README, CHANGELOG, COMPATIBILITY.md, CurseForge text), **inference** (my reasoning from read facts, not run).

Top of the profile:
- **Loads on Forge 1.20.1: yes** (mods.toml of the newest 1.20.1 Forge file: Forge `[46,)`, Minecraft `[1.20,1.20.5)`; Forge 47.4.28 and 1.20.1 are in range). Not run. No stopper for the profile.
- **Eight hard-conflict rows** by the project rule (an `@Overwrite` on a method that the candidate hooks), in 7 methods of three installed mods: Harium (4 rows), ModernFix (3 rows) and Solix (1 row). `mixin_overlap.py` reports 0 because it compares names as written (Mojmap in the candidate, SRG in the installed jars). Section 7 lists them. Nothing was run, so the start-up effect is not known.

## 1. Identity

- Name: Ultra Fast Pregen. Slug: `ultra-fast-pregen`. Kind: **mod** (Forge jar, a server-side batch pregenerator with commands; no client code in the jar).
- Modrinth: none. (`candidates.md`: Modrinth search found no project. Not searched again here.)
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/ultra-fast-pregen (project 1747341). **Measured** (CurseForge API).
- Repository: https://github.com/Pongsapat3791/Ultra-Fast-Pregen. CurseForge `sourceUrl` is the same. **Measured**. Shallow clone at tag `v16` (commit `027ea85`, which the tag points to). **Measured by reading.**
- Official site: none besides the CurseForge page. CurseForge `wikiUrl` and `issuesUrl` are null. **Measured** (API).
- Author: `authors="Developer"` in the jar's `mods.toml` (a placeholder). The repository and the package name point to Pongsapat3791. **Measured by reading.**
- License: `LGPL-3.0` in `mods.toml`. The repository's `LICENSE` file was not read beyond its presence. **Measured by reading** (mods.toml).
- Other files of the same project: a NeoForge 1.20.1 file (`ultrafastpregen-neoforge-1.20.1-16.jar`, CurseForge file 9768885) and a Fabric 1.20.x file. Not used here.

## 2. Release

- Newest 1.20.1 Forge file: CurseForge file **9677961**, `ultrafastpregen-forge-1.20-1.20.4-16.jar`, 768,367 bytes, file date **2026-11-18** (03:37:57 UTC), release type **release** (1). CurseForge `gameVersions`: 1.20, 1.20.1 to 1.20.4, Forge, Client, Server. **Measured** (API).
- Hash: sha1 `cd414f93d4b18dc3cad44cc69038743745e43aa9`, md5 `4e46d7c91780aefc68c7387bbcec1f63`. The file downloaded from the CurseForge CDN matches both API hashes. **Measured**.
- Previous Forge 1.20 file: 9391210, `ultrafastpregen-forge-1.20-1.20.4-15.1.jar`, 2026-11-01. **Measured** (API).
- Loader and Minecraft range (`META-INF/mods.toml`, read from the jar): `modLoader="javafml"`, `loaderVersion="[46,)"`; `forge` mandatory `[46,)`; `minecraft` mandatory `[1.20,1.20.5)`; both `side="BOTH"`; mod version `1.20-1.20.4-16`. **Measured by reading.** Loads on Forge 47.4.28 and Minecraft 1.20.1 per these ranges (not run).
- `displayTest="IGNORE_ALL_VERSION"` with the comment "Server side only: players join with or without it". No `clientSideOnly`. **Measured by reading.**
- Class files are Java 17 (class version 61). **Measured.**
- The jar's manifest has `Main-Class` `io.github.pongsapat3791.ultrafastpregen.link.tool.MergeTool`, a standalone tool entry. Not run; it does not change what the mod loads as a Forge mod (inference from `mods.toml`).
- Jar contents: 358 entries, 67 Mixin classes (`pregen.mixins.json`), no `META-INF/jarjar` (no bundled library). **Measured**.

## 3. Downloads and future

- Downloads: **4,064** on CurseForge (CurseForge API, read 2026-12-07). Modrinth: none. Project `dateCreated` 2026-10-16, `dateModified` 2026-11-25, `dateReleased` 2026-11-23 (the project's latest file date). **Measured** (API).
- Last release: version 16 (the CHANGELOG's top entry); the 1.20.1 Forge file of 16 is dated 2026-11-18. **Measured** (API file date) and **Claimed** (CHANGELOG).
- Last commit: `027ea85`, 2026-11-25 16:46 (+07:00), "Ultra Fast Pregen 16: a NeoForge 1.20.1 file of its own". The clone is `--depth 1`, so only this commit and the tag `v16` are visible; the history before it was not read. **Measured by reading.**
- Issues: the GitHub API answered 403 for this session ("GitHub access to this repository is not enabled for this session"), so `gh api` could not list the issues. A WebFetch of `https://github.com/Pongsapat3791/Ultra-Fast-Pregen/issues` returned a summary: "No results matched your search", 0 open. **Unverified** (one page summary, not the list). No issue number was read.
- Direction the author states (**Claimed**, README and CHANGELOG): version 16 is "faster again" on every version from 1.20 to 26.3 on Fabric, NeoForge and Forge; the Link and Manager mods of earlier versions became parts of this mod; Moonrise is "not supported yet".
- Maintenance signal, from the files only: versions 14, 14.1, 15, 15.1 and 16 in the CHANGELOG; the 1.20.1 Forge file moved from 15.1 (2026-11-01) to 16 (2026-11-18). **Measured** (dates) and **Claimed** (changelog).

## 4. Function

**What it is for**: pregenerating a server's world in batches, so players do not wait for chunk generation in an area that was generated before they walk there. Category: pregeneration (batch). CurseForge categories: Server Utility, World Gen, Performance (**Claimed**, listing).

**What it does** (**Measured by reading** `src/main/java/com/example/pregen/` at v16, `ports/forge-1.20.1/build.gradle` which compiles the shared sources into the Forge jar, and the README; the jar contains these classes):
- `/pregen start` with an area (square, circle, radius, world border or spawn, the literals in `PreGenCommand.java`). The area is cut into tiles of `batch_size` blocks (default 1000). One batch is generated in RAM with the worker threads, then written to the region files through the server's IO worker (`DynamicBatchPreGen`, `WorldChunkIO`).
- Stage order per batch (README "How it works"; the code was not traced step by step): structure starts and references; biomes, noise and surface; carvers; features (in a 9-phase order); light (Minecraft's light engine, on worker threads for tiles of 8 x 8 chunks, or on the server's engine when a batch holds chunks the server has loaded or another mod changes the light engine); initial mob spawning; saving.
- Terrain: a "fused" path for Stage 2 (biomes, noise, surface) in the mod's own classes (`FastNoiseFill`, `DensityBounds`, `SurfaceBiomes`, and others). It is used only when no other mod's mixin changes the steps it replaces; otherwise Minecraft's own per-status path (`WorldgenCompat.chooseTerrainPath`). The test is at run time, by the mixin configs that touch the classes (`terrainMixinConfigs`, `foreignMixinConfigs`).
- Threads: `parallel_steps=true` runs structure starts, carvers and features on all threads. `parallel_features=auto` keeps features on all threads unless another mod's mixin touches `ChunkGenerator.applyBiomeDecoration` or `WorldgenRandom` (`featurePlacementMixins`, at run time). With `always`, they run on all threads regardless.
- Safety net: a batch that fails on the fast paths is generated again the Minecraft way (README; `SAFE_MODE_RETRY_CHECK` in the author's test suite, not run here).
- Mixins: 67 classes, all `required: true`, no client or server split. They touch common worldgen and server classes: `NoiseBasedChunkGenerator.doFill` (two injects), `NoiseChunk` (`<init>`, `wrap`, `fillSlice`, `computePreliminarySurfaceLevel`, others), `SurfaceRules$Context` (`updateY`, `<init>`), `SurfaceSystem` and its `SurfaceSystem$1`, `StructurePiece.generateBox` (two redirects), `WorldGenRegion` (`getChunk`, `getBlockState`), `ServerChunkCache.getChunk` and `getChunkForLighting`, `ServerLevel`, `MinecraftServer`, `Block.isShapeFullBlock`, `LevelLightEngine.getRawBrightness`, `ThreadedLevelLightEngine`, `OreFeature.place`, `PerlinNoise.getValue`, and accessors and invokers of `ChunkMap`, `IOWorker`, `RegionFileStorage`, `NoiseChunk` and `MinecraftServer`. **Measured** (`cand.tsv`).
- Commands: `/pregen` with `start`, `stop`, `status`, `resume`, `reset`, `set <key> <value>` (`threads`, `batch_size`, `parallel_features`, `skip_existing_chunks`, `resume_after_restart`, `depth`), `profile`, and `ufp`, `ufplink`, `ufpmanager` on or off. Permission: operator level 2 or the singleplayer world's owner (`requires(hasPermission(2) || isSingleplayerOwner)`); switching a part on or off needs level 4 or the singleplayer owner. **Measured by reading.** Works on the integrated server (singleplayer), by the owner check.
- Two other parts in the same jar, both **off by default**: **Link** (`/ufplink`: pregen in a separate world of this server, or hand the run to other servers that send their chunks back, encrypted; Claimed in README) and **Manager** (`/ufpmanager`: a web page with a token to start and watch runs; `/api/health`). Code: `shared/java/.../link`, `shared/java/.../manager`. **Measured by reading** (defaults `ufplink=off`, `ufpmanager=off`).

**What it does not do or cannot do** (**Claimed** unless marked):
- It does not change vanilla chunk loading, ticket handling, chunk sending or the view distance. **inference**: the mixins into `ChunkMap` are accessors and invokers only (`cand.tsv`), and the two hooks on `ServerChunkCache` serve and light chunks while a run is on (method names; not read in code).
- It does not feed Distant Horizons on 1.20.1: "The 1.20.1 and 1.21.1 builds do not send chunks to DH (the LoD export is in the 26.x builds); DH runs alongside them without errors" (COMPATIBILITY.md lines 1396 to 1398). The 1.20.1 Forge test set used DH 3.3.3 (COMPATIBILITY.md line 1414).
- A chunk that no server has loaded yet holds the state Minecraft settles when a chunk first ticks (mushrooms standing in daylight, unflowed water and lava). A chunk the server is holding (players nearby) does not get features that reach into it (README "Limitations"; measured by the author).
- Moonrise is not supported (not installed here).
- Fast travel is not covered by the mod (section 4a below).

**How it works, and where the description and the source disagree**: the CurseForge summary says "so players never wait on chunk generation". The README and the code say that players still generate chunks outside the pregenerated area, and that a run uses every core, so players online slow down ("with players online, lower `threads` by 1 to 2"). Both are in the author's own text; the summary is the broader claim.

**4a. Fast travel** (**inference**, not measured): the pregen front does not move with the player. A player who teleports, flies or uses an elytra into an area that a run has already saved gets those chunks from disk, read by Minecraft's own loader. A player who goes beyond the saved area still generates chunks as before. While a run is on, its worker threads share the CPU with the server's tick, so late chunks can come later with players online. Not measured.

**Speed claims** (**Claimed**, the author's runs; the machines were not checked): Ryzen 5 7500F, Windows 11, NeoForge 26.1.2 for the README table; Forge 1.20.1 "Ultra Fast Pregen alone" 165.3 chunks/s overworld, 286.8 nether, 737.6 end (COMPATIBILITY.md, the Forge 1.20.1 table, about line 113); Forge 1.20.1 overworld 4,000 x 4,000 blocks 231.7 (version 15.1) to 329.8 (version 16) chunks/s, +42% (COMPATIBILITY.md line 755). Not reproduced.

## 5. Defaults

- Main feature: `ufp=on`. A run starts only with `/pregen start`. `resume_after_restart=true`.
- Config file: `config/ultrafastpregen.conf`. The mod creates it, re-reads it on each `/pregen start`, and appends any missing key with its default (`PreGenConfig.java`). **Measured by reading.** Defaults:

| Key | Default | What it does (author's comment, read in `PreGenConfig.java`) |
|---|---|---|
| `ufp` | `on` | The pregenerator itself. |
| `ufplink` | `off` | Link part. |
| `ufpmanager` | `off` | Manager part (web page). |
| `batch_size` | `1000` | Tile edge in blocks, allowed 512 to 10000 (README). Memory grows with the square: about 1.0 GB live heap at 750, 1.4 GB at 1000, 2.4 GB at 1500 (author's measurement, config comment). |
| `threads` | `max` | "max" = every core the JVM sees (`availableProcessors`, capped at 128); or a number 1 to 128. Hardware-dependent. |
| `resume_after_restart` | `true` | Continue a run cut short by a server stop or crash. |
| `parallel_steps` | `true` | Structures, carvers and features on all threads. False if a worldgen mod crashes in those steps. |
| `parallel_features` | `auto` | Features on all threads, except when another mod's mixin touches feature placement (BCLib and similar). |
| `release_memory_each_batch` | `true` | A GC after each batch (pause of about 0.1 to 0.2 s). |
| `skip_existing_chunks` | `true` | Generate only missing chunks. |
| `depth` | `full` | `full` = all the way (terrain, features, light, mobs); `features` and `terrain` are faster but leave work to the first load. |
| `terrain_pipeline` | `auto` | Fast fused path only when no other mod changes the steps it replaces. |

- Which keys matter for this pack: `threads` (follows the CPU, so it is not a shipped value under the pack's rules), `batch_size` (memory), `depth` (how much work is left for the first load), `parallel_steps` and `terrain_pipeline` (the mod's safety switches). The pack ships nothing for this mod today (no `config/ultrafastpregen*` file; `modpacks/ohm/config/` has none).
- Default key bindings: **none.** The jar has no `KeyMapping` and no class that references `net/minecraft/client` (**Measured**). The key rule (`notes.md` line 11) has nothing to check here.

## 6. Dependencies and side

- Required mods: `forge [46,)` (Forge 47.4.28 installed: in range) and `minecraft [1.20,1.20.5)` (1.20.1: in range). No other mod is required and none is optional (`mods.toml`, CurseForge `dependencies` empty). **Measured.**
- Installed mods it needs: none. No library to install: Cupboard, Carbon Config and the others are not needed. **Measured** (no `META-INF/jarjar`).
- Side: **both**, as far as the jar shows. No `clientSideOnly`; the mixins target common classes; the `displayTest` comment says server side only, and players join with or without it. **Measured by reading.** CurseForge lists Client and Server (**Claimed**). **inference**: on a client-only install the common-class mixins would still load; the mod does nothing until `/pregen` is used.
- If added: `side = "both"` in the metafile (inference from the jar; not set, the metafile does not exist).

## 7. Conflicts with the installed mods

**Same function**: no installed mod pregenerates chunks. Chunky, Chunksmith and Genesis are not installed, and `notes.md` lines 218 to 223 record them as admin tools. Fast Noise (`zfastnoise`) speeds the noise, not the pregeneration. Distant Horizons 3.3.3 and Turbo for DH 1.6.0 draw distant terrain and do not pregenerate chunks. No installed option replaces a pregenerator: `modernfix-mixins.properties` only sets `mixin.perf.remove_spawn_chunks=true` (a spawn-chunk change, not pregeneration). **inference** from the installed list and the shipped config.

**Mixin scan of this jar** (scripts in `.claude/refs/comparisons/chunk-loading/scripts/`):
- `mixin_scan.py` on `ufp.jar`: 208 rows: 69 CLASS, 63 Accessor, 52 Inject, 13 Invoker, 11 Redirect. **Measured.**
- Installed index `installed-mixins.tsv`: 11,274 rows from **151 jars** (the `installed/` folder has 196 jars; the other 45 have no Mixin row). **Measured.**
- `mixin_overlap.py` (names as written): 31 pairs on the same class and method; **0 hard conflicts** by name. **Measured.** This is not enough: the candidate's names are Mojmap and the installed jars use SRG.
- `mixin_resolve.py` (new in this topic's scripts folder; reads the candidate's refmap from the jar and resolves each hooked method to its SRG name): **8 hook rows on 7 methods** that an installed `@Overwrite` also replaces. **Measured** by the script; the Mixin behaviour when both apply was not run.

| Installed mod (switch and default) | Overwritten method (SRG = Mojmap) | Candidate hook (its method) |
|---|---|---|
| Harium, `world.chunk_access`: `mixin.world.chunk_access=true` in its default properties; no Harium file in `modpacks/ohm/config/` | `ServerChunkCache.m_7587_` = `getChunk(int, int, ChunkStatus, boolean)` | `Inject`, `ServerChunkCacheMixin`, `getChunk` (`pregen$serveGridChunk`) |
| Harium, `gen.chunk_region`: `mixin.gen.chunk_region=true` | `WorldGenRegion.m_6325_` = `getChunk(int, int)` | `Redirect`, `WorldGenRegionChunkCacheMixin`, into `getChunk(II)` (`pregen$cachedChunk`) |
| Harium, `gen.chunk_region` | `WorldGenRegion.m_8055_` = `getBlockState` | `Redirect`, `WorldGenRegionChunkCacheMixin`, into `getBlockState` (`pregen$cachedChunkForRead`) |
| Harium, `shapes.blockstate_cache`: `mixin.shapes.blockstate_cache=true` | `Block.m_49916_` = `isShapeFullBlock` | `Inject`, `BlockMixin`, `isShapeFullBlock` (`pregen$isShapeFullBlockPerWorker`) |
| ModernFix, `perf.worldgen_allocation`: not in ModernFix's default-override list, so on by default (**inference**); the shipped `modernfix-mixins.properties` does not touch it | `NoiseChunk.m_209213_` = `wrap(DensityFunction)` | `Inject`, `NoiseChunkMixin`, `wrap` (`pregen$wrapWithoutLookup`) |
| ModernFix, `perf.worldgen_allocation` | `SurfaceRules$Context.m_189576_` = `updateY` | `Inject` (`pregen$moveSupplier`) and `Redirect` (`pregen$reuseSupplier`), `SurfaceRulesContextMixin` |
| Solix (a Starlight light-engine port, `ca.spottedleaf.starlight`): its switches were not read | `LevelLightEngine.m_75831_` = `getRawBrightness` | `Inject`, `LevelLightEngineMixin`, `getRawBrightness` (`pregen$noSkyLightWhileFeatures`) |

- Under the project rule (an `@Overwrite` on a method that another mod hooks) these eight rows are hard conflicts. Expected effect (**inference**, not run): the overwrite replaces the body that the candidate's redirect or inject works on, so the candidate's hook is skipped, or start-up fails. Which one happens depends on the Mixin version and the apply order, and was not tested. Harium's `ChunkRegion` and ModernFix's `worldgen_allocation` act on the chunk generation path the candidate's features run on.
- Other overlaps (shared, not hard): Irons' Spells, Bedrockoid, Harium (`Block.<init>`, `WorldGenRegion.<init>`), ModernFix (`ServerChunkCache.getChunk`, `SurfaceSystem.buildSurface`), Cataclysm (`OreFeature.place`), Uranus (`MinecraftServer.<init>`), Almanac (`Commands.<init>`), FastQuit (`MinecraftServer.stopServer`), Turbo for DH (`StructureTemplate$Palette.<init>`, an inject, not a hard hit).

**Interaction with the installed worldgen mods** (**inference**, from the runtime checks in `WorldgenCompat.java`, not run):
- Fast Noise (`zfastnoise`) mixes into `NoiseBasedChunkGenerator` (two redirects and a wrap on populate-noise and populate-biomes methods). Harium, ModernFix, Irons' Spells and VanillaBackport also touch that class, and Irons' Spells and ModernFix touch `NoiseChunk`; Irons' Spells and YUNG's API touch `Beardifier`. The candidate's cell-skipping fill is turned off when another mod's mixin touches those classes outside its list of neutral mixins. So in this pack the candidate most likely runs Minecraft's own per-status terrain path, and the Stage 2 speed-up of the README is not reached. The start-up log names the mods.
- `ChunkGenerator` is touched by one installed config, `tacz-combined-arms`, via `tryGenerateStructure` (not `applyBiomeDecoration`). So `parallel_features=auto` keeps features on all threads (**inference**).
- Turbo for DH 1.6.0: its only hook on the candidate's classes is the `StructureTemplate$Palette` inject. No hard overlap with the candidate.
- Distant Horizons 3.3.3: its inject on `ChunkMap` is not one of the candidate's hooks. No overlap.
- Threads: the pack's notes say DH, Turbo and Embeddium's chunk builders already exceed the core count while distant terrain is generated (`issues.md` line 477, `by design`). A run with `threads=max` on the same PC adds its own pool on top (**inference**).

**Options the installed mods already ship that cover the same job**: none (see the start of this section).

## 8. Issues

Sources: the author's README, CHANGELOG and COMPATIBILITY.md (**Claimed**); the issue list could not be read (see section 3, **unverified**).

- **compatibility**: the author tested the 1.20.1 Forge build with Canary, Noisium, FerriteCore, ModernFix and Distant Horizons 3.3.3 (COMPATIBILITY.md lines 110 to 121). Not tested with Harium, Solix, Turbo for DH, Fast Noise, Embeddium or Oculus (**inference** from the list). Moonrise is refused by the mod (not in this pack).
- **conflicting**: the eight hard rows of section 7 (**Measured** by name resolution; not run).
- **bugs** (author's own "Limitations", **Claimed**): single blocks differ from a vanilla server where features of neighboring chunks overlap, on one of three servers tested (about 1% more andesite; cause not known); the edge of an area made by version 15.1 or older lacks features that the chunks outside place inward (fixed by running the same start again with 16); unloaded chunks keep mushrooms in daylight and unflowed water and lava until first tick.
- **heavy**: "It uses every core: with players online, lower `threads` by 1 to 2" (README). Memory: about 1.4 GB live heap at `batch_size` 1000, and the server needs twice that for garbage (config comment).
- **complicated**: three switchable parts in one jar (ufp, Link, Manager), plus a web page with a token for Manager. Link and Manager are off by default.
- **game balance**: `parallel_features=always` makes features of other mods land in other places and some kinds rarer (measured by the author in Prominence II, COMPATIBILITY.md). The pack's `auto` default avoids it for mods that keep feature state.

## 9. Checks

Func ✓ (source at v16 and jar read; not run) | Future ~ (CurseForge dates and the repository's last commit read; issue list not readable: API 403, one page summary) | DL ~ (CF only, 4,064; no Modrinth project) | Build ✓ (Forge 1.20.1 file read, hash matches CurseForge, mods.toml read, no dependency, no bundled library) | Conf ~ (208 rows scanned against the index of 151 installed jars; 8 hard rows by name resolution, 0 by name alone; the start-up result not run; Solix's switches not read)

## 10. Not checked

- **Issue list**: GitHub API 403 for this session (`gh api`); the only view was a WebFetch summary ("No results matched", 0 open). No issue number was read. CurseForge `issuesUrl` is null.
- **Modrinth**: not searched again (`candidates.md` says none).
- **History**: the clone is `--depth 1` (one commit, tag `v16`). Earlier versions, the release cadence beyond the file dates, and other branches were not read.
- **Jar equals the source**: the jar was not rebuilt. The classes in the jar match the names of the Forge port's sources; the bytes were not compared.
- **Nothing was run**: no server, no start-up log, no Mixin application, no run of `/pregen`, no test with Distant Horizons, Turbo, Harium, Solix or Fast Noise, no fast-travel measurement, no thread or memory measurement on this machine.
- **Solix**: its switches and default config not read, so its overwrite may be off.
- **Harium** `NoiseBasedChunkGenerator.m_6337_` (an overwrite in the installed index): the method it replaces was not identified.
- **ModernFix `worldgen_allocation`**: on by default by inference (not in the default-override list of `ModernFixEarlyConfig`), not read from a switch file.
- **Author's speed numbers**: not reproduced; the machines of the Forge 1.20.1 runs were not read.
- **The `ultrafastpregen-neoforge-1.20.1-16.jar` file** (CurseForge 9768885): not downloaded.
- **Repository LICENSE**: only the `LGPL-3.0` of `mods.toml` is recorded.
