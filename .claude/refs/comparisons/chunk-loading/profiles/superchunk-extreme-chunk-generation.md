# Profile: SuperChunk - Extreme chunk generation

Topic: chunk-loading. Slug: `superchunk-extreme-chunk-generation`. Written 2026-12-07 by mod-profiler (Steps 2 and 3 for one candidate). Facts only; no ranking. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/superchunk/` (jar, clones, Mixin scan `cand.tsv`, overlap `overlap.md`).

Labels: **Measured** (API, hash, script output), **Measured by reading** (source or jar read by hand), **Claimed** (author's README, NOTICE, comments, issue replies, listing), **inference** (my reasoning from the above). Nothing was run: no game, no server, no Mixin apply.

## 1. Identity

- Name: SuperChunk - Extreme chunk generation. Slug: `superchunk-extreme-chunk-generation`. Kind: mod (Forge 1.20.1 jar). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/superchunk-extreme-chunk-generation (project 1614456). Measured through the CurseForge API.
- Modrinth: none. A Modrinth search for "superchunk" (mod project type) returned no hit on 2026-12-07. Measured.
- Repository: https://github.com/TheProKnightGamer/SuperChunk. Licence LGPL-3.0 (GitHub sidebar, WebFetch; `mods.toml` says LGPL-3.0-only). Default branch `main` is the NeoForge 1.21.1 build. The Forge 1.20.1 build is on branch `forge-1.20.1` (Measured with `git ls-remote --heads`; the `main` README says so, Claimed).
- Issues: https://github.com/TheProKnightGamer/SuperChunk/issues (the `issueTrackerURL` in `mods.toml`). The `gh` API did not answer for this repository in this session (403); the issue list was read by WebFetch (section 8).
- Official site and wiki: none. The CurseForge API gives an empty `wikiUrl`. The CurseForge page and the GitHub repository are the only sites. Measured.
- Source matched to the jar: commit `d003a51` on `forge-1.20.1` (2026-11-07 10:15 CST, the last commit before the release). Basis: the seven `*.mixins.json` files of the jar (`superchunk`, `superchunk-dh`, `vmp`, `c2me-base`, `noisium`, `scalablelux`, `superchunk-lithium-forge`) and `accesstransformer.cfg` are byte-identical to that commit (sha1 compared, Measured). The commit `1e19ca0` ("Bump SuperChunk to 0.6.1", 2026-11-04) is earlier and has the same `mods.toml` template. No git tag exists for 0.6.1.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: `superchunk-forge-1.20.1-0.6.1.jar`, CurseForge file 9502713. Measured (API).
- Date: 2026-11-08 00:19:45 UTC (CurseForge `fileDate`). Release type: release (`releaseType` 1). Size 6,626,212 bytes.
- Hash: sha1 `e4d3e9896024c88c7b192c4b6c7afe5bbea088a7`, md5 `63d8a52bbb6146b48d5b2005128f89f7`. The file downloaded from the CurseForge CDN matches both. Measured.
- Older 1.20.1 Forge files on CurseForge: 0.6.0 (2026-10-31, beta), 0.5.0 (2026-10-17, beta). No newer file on CurseForge. The branch is at version 0.7.0 (commit `332fb7e`, 2026-11-30, "SuperChunk 0.7.0 (port)"), not released as a file. Measured.
- Loader and range (Measured by reading the jar): `META-INF/jarjar/superchunk-core.jar` holds `META-INF/mods.toml` with `modLoader = "javafml"`, `loaderVersion = "[47,)"`, forge `[47,48)` mandatory and minecraft `[1.20.1]` mandatory. Forge 47.4.28 is in range.
- The outer jar has no `mods.toml`. It registers a locator (`META-INF/services/net.minecraftforge.forgespi.locating.IDependencyLocator` names `dev.superchunk.loader.SuperChunkBootstrapLocator`). That class extracts the nested core jar and the nested LWJGL core to `<gamedir>/.superchunk-bootstrap/` at boot (Measured by reading `extractToCache`). So the first start of each version writes files into the game directory.
- Loads on Forge 1.20.1: not run. The descriptors say Forge 47 on 1.20.1, and the branch README says the port ships as one `superchunk-<version>-shell.jar` in `mods/` (Claimed). No stopper found by reading.
- The jar's `META-INF/NOTICE` is the NeoForge 1.21.1 text ("SuperChunk is a single, standalone NeoForge 1.21.1 mod"), the same text as on `main` (Measured). The attributions in it are the author's (Claimed).

## 3. Downloads and future

- Downloads, CurseForge (API, read 2026-12-07): mod total 32,785; file 9502713 (0.6.1) 83; file 9389404 (0.6.0) 0; file 9231879 (0.5.0) 0. Measured.
- Downloads, Modrinth: none (no project).
- GitHub (WebFetch, 2026-12-07): 7 stars, 1 open issue, 1 open pull request, no releases listed. Claimed by a summarising fetch, not by the API.
- Last release: 0.6.1, 2026-11-08 (CurseForge). Newer work is on the branch but not released: the 0.7.0 port commit of 2026-11-30 (section 2).
- Last commit on `forge-1.20.1`: `bb2413e`, 2026-12-05 19:56 CST (= 2026-12-06 01:56 UTC), "Declare Chunk Sending 3.0+ and Lumenite incompatible (GitHub #39)". Last commit on `main`: `68a0636`, 2026-12-06 15:43 CST (merge of PR #45). Measured by git.
- Commits on `forge-1.20.1` after the jar's commit `d003a51`: 10 (2026-11-16 to 2026-12-05), including the fixes of issues #35 and #39 (section 8). The 0.6.1 jar does not have them. History fetched: 36 commits on the branch. Measured by git.
- Open issues: 1 (#42, "does this mod work with cubic chunks well?", opened 2026-12-05, no maintainer reply). Measured (WebFetch listing).
- Recent issues (WebFetch listing: 18 results, 17 closed): #43 (closed 2026-12-06, crash with Collections of Optimizations again), #39 (closed 2026-12-06, Chunk Sending), #36 (closed 2026-11-25, NTM Decentralized crash), #35 (closed 2026-11-25, crash with a "Villager Guard gunners" mod). Full list in section 8.
- Author's direction (Claimed): the NeoForge 1.21.1 build is "the original and the source of truth", and the Forge port follows it. The branch README says the port "is at parity with 0.6.1", but the branch is at 0.7.0 (inconsistent, Measured). `main` holds `GPU-AHEAD-PLAN.md` (not read).

## 4. Function

- What it is: a merged chunk-performance mod. The jar carries the sources and Mixins of (Measured by reading the jar, `NOTICE` and `mods.toml`):
  - C2ME (ishland, MIT): threaded chunk system, chunk I/O and worldgen, the density-function compiler (`c2me-*.mixins.json`).
  - VMP, Very Many Players (ishland, MIT): player chunk watching and sending (`vmp.mixins.json`, package `com.ishland.vmp`).
  - FlowSched (ishland, MIT): the scheduler vendored with C2ME.
  - ScalableLux (LGPL-3.0; a Starlight fork): the lighting engine (`scalablelux.mixins.json`, package `ca.spottedleaf.starlight`).
  - Noisium (fork, LGPL-3.0-or-later): worldgen block storage (`noisium.mixins.json`).
  - Lithium (LGPL-3.0 per NOTICE): game-logic rules (`superchunk-lithium.mixins.json`, 220 mixin classes, and `superchunk-lithium-forge.mixins.json`).
  - Its own code: the OpenCL GPU worldgen offload (package `dev.superchunk.gpu`, off by default), the Distant Horizons batch hooks (`superchunk-dh.mixins.json`), and the predictive chunk generation (`player.predictiveGen`, package `dev.superchunk.predictive`).
- Claimed description: "Unified worldgen + chunk performance super-mod with an OpenCL GPU worldgen offload" (`mods.toml`). The CurseForge summary reads "The most extreme chunk generation mod using extremely modified source files from the best chunk generation mods + more." That is the author's marketing; the code is as listed above.
- Category on CurseForge: Performance and World Gen (API).

Answers to the brief:

1. Layer. Several at once:
   - Runtime chunk loading and sending (the vanilla chunk map, tickets, sending to the client): C2ME's chunk system and no-tick view distance (`c2me-rewrites-chunk-system`, `c2me-notickvd`), VMP's player watching (overwrites of `ChunkMap.updatePlayerStatus`, `ChunkMap.move`, `ChunkMap.getPlayers` and `ChunkFilter.isChunkInRange`, Measured by reading `com/ishland/vmp/mixins/playerwatching/`), and the predictive corridor (section 5).
   - Worldgen speed: C2ME's threaded generation and I/O, Noisium storage, Lithium rules and the density-function compiler. The GPU offload runs only when `gpu.enabled=true`.
   - Lighting: ScalableLux (a Starlight fork) replaces the vanilla light engine.
   - Distant Horizons: patches DH 3.3.3's own batch generator (`dh pregen`) and its rough surface generator. Each patch is gated on the hash of the DH method it relies on, so it applies only to the DH code it was checked against (`DhFastPaths`, DH 3.3.3 Forge hashes, Measured by reading). It is on by default when DH is installed (`superchunk.compat.distantHorizons` and `superchunk.dh.batchPrefetch` default `true`, Measured).
   - Pregeneration: the author tested compatibility with Chunky r200 and `dh pregen` (Claimed, `PORT-NOTES.md`). It has the key `pregen.chunkyWorkingCount` (default `auto`). It ships no pregen tool of its own.
2. Redundancy with the installed set (Measured by the Mixin scan and by reading; details in section 7):
   - Turbo 1.6.0 draws distant terrain from the noise. Its hooks are on DH's LOD queues and quad tree (`LodQuadTree`, `WorldGenerationQueue`, `FullDataSourceV2.updateFromOneBelowDetailLevel`). It hooks no chunk loading or sending method. No method is shared with SuperChunk (script).
   - Fast Noise (`zfastnoise`) speeds up the noise fill of `NoiseBasedChunkGenerator`. SuperChunk also hooks `NoiseBasedChunkGenerator` (HEAD injects on `fillFromNoise` and `createBiomes`, `doFill`, `buildSurface`). The two have the same aim (the noise fill) on the same class. See section 7.
   - Distant Horizons draws the LODs. SuperChunk does not replace that drawing; it patches DH's batch generator.
   - Not covered by DH, Turbo or Fast Noise: chunk loading and sending around the player (C2ME's chunk system, VMP, the predictive corridor), the light engine and the chunk I/O (inference from the hooks listed).
3. Where it works: both sides. `mods.toml` has no `clientSideOnly`, and both dependencies are `side = "BOTH"` (Measured). The Mixin configs also have client entries: `superchunk.mixins.json` (`client.MixinOptionsExtendRenderDistance`, `client.MixinSodiumRenderDistanceCap`), `scalablelux.mixins.json` (`client.multiplayer.ClientPacketListenerMixin`, `client.world.ClientLevelMixin`), `superchunk-lithium.mixins.json` (two client classes). The server part runs on a dedicated server and in the integrated server of a singleplayer world (inference: the chunk system is server code).
   - The render-distance mixins widen Embeddium's slider cap to `client.maxRenderDistance` (default 64). They do not change the render distance in use (Measured by the names and the config description).
4. Cost and risk:
   - Threads: C2ME runs its chunk system and a global executor (`c2me.globalExecutorParallelism`, default C2ME's own); the predictor runs on the `c2me-sched` thread (Measured by reading). The pack ships no thread count.
   - Memory and disk: the nested core jar is 6.2 MB and the LWJGL core about 0.8 MB, extracted to `.superchunk-bootstrap/` in the game directory (Measured). The GPU path needs OpenCL and is off by default. The author writes that the GPU kernel size limit now depends on free memory (Claimed, issue #39 reply).
   - Config files the mod writes: `config/superchunk.properties` (created on first run with 58 documented keys, Measured by counting the `def(` calls) and `config/lithium.properties` (rewritten on every boot, section 7).
   - Mixins against the installed set: section 7.
   - Thread safety with modded worldgen: section 7.
   - New library: none. Forbidden neighbours: section 6.
   - Forge 1.20.1 build and dependencies: section 6. Side: both (section 3 and section 6). Release type and date: section 2. Downloads and maintenance: section 3.
5. Fast travel. Yes, for one case, in the code (Measured by reading `src/main/java/dev/superchunk/config/PredictiveGen.java` and `src/main/java/dev/superchunk/predictive/PredictiveGenTracker.java`):
   - The tracker measures each player's horizontal position change per tick in `ChunkMap.tick()` (the vanilla per-tick player path), not `getDeltaMovement`, which the author says is unreliable for elytra and vehicles. It smooths the change with an exponential moving average.
   - Below `minSpeedBps` (default 8 blocks per second; above vanilla walking and sprinting, inference from the vanilla speeds) nothing is published. At or above it, every `recomputeIntervalTicks` (10 ticks) the predictor computes a corridor from the current position to the position `lookaheadSeconds` (4 s) ahead, `corridorWidthChunks` (5) wide, nearest chunks first, at most `maxPredictedChunks` (64) per player.
   - Those chunks are ticketed through C2ME's no-tick pipeline (the class javadoc: a level-33 ticket with the FlowSched target, matched to `NoTickSystem`). They use their own in-flight budget (`maxConcurrentPredictedLoads`, 8), so they do not take the main budget. Tickets are removed when the player turns, slows, disconnects or changes dimension.
   - Teleport: a per-tick displacement above 16 blocks (squared distance above 256 in one tick, `TELEPORT_DISTANCE_SQ = 16.0 * 16.0`) is treated as a teleport and resets the velocity average to zero. A teleport therefore gets no prediction. Flight, vehicles and elytra below 16 blocks per tick are predicted (inference from the threshold: 16 blocks per tick is 320 blocks per second).
   - It adds a narrow corridor; it does not raise the view radius. The effect on chunk arrival time was not measured.
   - Other fast-movement flags (Measured): `player.fullSpeedLoading` (default `false`; when on, it raises chunks per tick to 64, unacked batches to 10 and no-tick concurrent loads to 128); `player.priorityBias` (default `false`); `player.sendAtChunkSending` (default `false`, and the code says it is inert on 1.20.1: "INERT AS A FLAG", the fix being unconditional with the no-tick port, `PlayerLatency.logBootLine`).
   - The author's own description: the brute-force fix is "raising the whole view radius", and the predictor loads only the path (Claimed, class javadoc).
6. Config (`config/superchunk.properties`, Measured in `SuperChunkConfig.java`, 58 `def(` keys). Keys that matter for chunk loading, with defaults:
   - `player.predictiveGen` = `true` (on). `player.predictiveGen.lookaheadSeconds` 4; `.maxPredictedChunks` 64; `.minSpeedBps` 8; `.maxConcurrentPredictedLoads` 8; `.corridorWidthChunks` 5; `.recomputeIntervalTicks` 10; `.hitWindowSeconds` 10; `.logMetrics` false.
   - `player.fullSpeedLoading` = `false`; `.chunksPerTick` 64; `.maxUnackedBatches` 10; `.noTickVdMaxConcurrentLoads` 128.
   - `player.sendAtChunkSending` = `false` (inert on 1.20.1); `player.priorityBias` = `false`; `player.latencyMetrics` = `false`.
   - `c2me.chunkSystem.suppressGhostMushrooms` = `true` (author's comment: "On because this version sends such chunks to players before they tick"). The other `c2me.*` keys are `default`, so C2ME's own default applies (C2ME's values not read).
   - `gpu.enabled` = `false`; the other `gpu.*` keys act only when it is on.
   - `lithium.*` (five rules, section 7): `gen.cached_generator_settings` false, `chunk.serialization` false, `chunk.no_locking` true, `world.tick_scheduler` false, `world.chunk_access` false. Four of them are forced to `false` in code whatever the file says (Measured).
   - `lighting.parallelism` `-1` (auto); `pregen.chunkyWorkingCount` `auto`; `client.maxRenderDistance` 64; `logging.verbose` false.
   - Which would have to be shipped: nothing, the defaults run as they are. A setting that changes the server's behaviour is enforced, so it goes under `config/` (CLAUDE.md, Rules). The mod writes `superchunk.properties` at first boot, before Default Options runs, so a copy under `config/defaultoptions/extra/config/` would be skipped (inference from CLAUDE.md, and the write happens in the mod's own path, Measured by `SuperChunkConfig`). A shipped `config/superchunk.properties` must carry the marker `# superchunk-config-format: 3`; otherwise the mod rewrites it and keeps a `.bak` (Measured by `upgradeDocumentation`).
7. Default key bindings: none. A search of `src/main/java` for `KeyMapping`, `registerKey` and `KeyBinding` finds no file (Measured). Nothing to check against the key rule.

## 5. Defaults

- On by default: the C2ME chunk system and VMP (server; Mixins that run with runtime flags, section 6), the ScalableLux light engine, the Lithium rules, the predictive corridor (`player.predictiveGen` true), and the DH batch hooks when DH is installed.
- Off by default: the GPU offload (`gpu.enabled` false), `player.fullSpeedLoading`, `player.priorityBias`, `player.latencyMetrics`, `logging.verbose`.
- With the GPU off, a branch in `SuperChunk.java` (around line 219) calls `setEnabled(false)`, `setBatchEnabled(false)` and `BiomeClimateCache.setEnabled(false)` (Measured). The GPU seams in `NoiseBasedChunkGenerator` then return without acting (`MixinNoiseBasedChunkGeneratorGpuSeam` returns early when batching is off).
- ModernFix: `ModernFixCompat.apply()` is called at mixin-plugin load (Measured by reading `SuperChunkMixinPlugin.onLoad`). The author says it turns off four ModernFix chunk patches when SuperChunk is present: `mixin.bugfix.chunk_deadlock`, `mixin.perf.release_protochunks`, `mixin.bugfix.paper_chunk_patches`, `mixin.perf.nbt_memory_usage` (Claimed, `compatibility.txt`, ModernFix entry). The pack's `config/modernfix-mixins.properties` sets only `mixin.perf.remove_spawn_chunks=true` (Measured), so those four keep their defaults in the file and are switched off by the compat. Kill switch: `-Dsuperchunk.compat.modernfix=false` (Claimed).

## 6. Dependencies and side

- Required mods: none. CurseForge lists no dependency (API). The `mods.toml` lists only Forge and Minecraft as mandatory (Measured). Forge 47.4.28 is in `[47,48)`, Minecraft 1.20.1 in `[1.20.1]`. Both installed.
- Optional mods that must be absent: `mods.toml` declares `betterchunkloading`, `scalablelux`, `c2me`, `noisium` and `starlight` as optional with the range `(,0.0.0)`. The author says Forge then refuses to start (Claimed; the mechanism is as the comments describe). None is installed: the installed folders have no such id (Measured against the 196 folders). `solix` declares its id as `solix`, so it does not trigger the rule.
- Optional mods that act when present: `radium`, `canary`, `lithium` (ordering BEFORE, not mandatory). None installed. Harium is a Lithium fork with its own id (`harium`).
- Bundled libraries (Jar-in-Jar, Measured from the core jar's `metadata.json`): asyncutil 0.1.0, exp4j 0.4.8, jctools-core 4.0.5, lwjgl-opencl 3.3.3 (with LWJGL 3.3.3 natives for Linux and Windows), MixinExtras 0.4.1, reactive-streams 1.0.4, RxJava 3.1.12. No new library has to be installed. None of the 196 installed jars contains `org/lwjgl/` classes or a nested LWJGL (Measured). The bundled LWJGL 3.3.3 is not compared with the LWJGL that Minecraft 1.20.1 ships (not read).
- Side: both (`mods.toml`, section 4). The pack's metafile needs `side = "both"` (inference, CLAUDE.md "Side").

## 7. Conflicts with the installed mods

Installed mods with the same job: none replaces the chunk system. Overlapping jobs (no ranking):
- Fast Noise: the noise fill (same class, see below).
- ModernFix: vanilla chunk patches. SuperChunk turns four of them off (section 5). ModernFix's `mixin.perf.remove_spawn_chunks` (pack config) is a different patch.
- Harium (a Lithium fork): the same Lithium rules and `BlockPos` overwrites (below).
- Solix 0.3.7 (`solix`, installed): a Starlight and ScalableLux light engine (Measured: its `mods.toml` says "Light engine for Forge 1.20.1 based on Starlight ... with ScalableLux's ... parallel light scheduler"). It does the job of the bundled ScalableLux.
- Structure Layout Optimizer, FerriteCore: a Redirect or an Overwrite on the same call or method (below).

Options the installed mods already ship (no "no mod" option here): ModernFix's four chunk options (section 5); Harium's Lithium rules in `harium-mixin-config-default.properties` (`mixin.chunk.serialization=true`, `mixin.world.tick_scheduler=true`, `mixin.world.chunk_access=true`, `mixin.chunk.no_locking=true`, `mixin.gen.cached_generator_settings=false`, Measured). Solix's options were not read.

Mixin scan (Measured with `mixin_scan.py` and `mixin_overlap.py` from `.claude/refs/comparisons/chunk-loading/scripts/`):
- SuperChunk jar: 1,506 Mixin rows (the nested core jar included).
- Installed index `installed-mixins.tsv`: 11,274 rows from 151 installed jars that carry Mixin configs, out of the 196 installed jars.
- Same class and same method as an installed Mixin: 590 pairs.
- Hard-conflict rows (names as written: Redirect or ModifyConstant on the same call, or Overwrite on a method another mod hooks): 101 rows in `overlap.md`. Hard-cause entries by installed mod (a row can name several mods): Harium 69, Solix 30, ModernFix 4, FerriteCore 2, Structure Layout Optimizer 1.
- Quoted hard rows (names as written in the Mixins, SRG names where the mod uses them):
  - `ChunkMap` `m_140184_`: an Overwrite by SuperChunk's VMP and an Overwrite by Harium's `ThreadedAnvilChunkStorageMixin` (Lithium `player_chunk_tick`). Inference: `m_140184_` is VMP's `updatePlayerStatus`, because in VMP's `MixinThreadedAnvilChunkStorage` the two `@Overwrite` methods are `updatePlayerStatus` (first) and `move` (second), matching `m_140184_` and `m_140192_` in the scan. Hard under the rule.
  - `LevelLightEngine` (13 Overwrite rows) and `ThreadedLevelLightEngine` (9 Overwrite rows): Overwrites by SuperChunk's ScalableLux and by Solix on the same SRG names. Hard.
  - `ChunkSkyLightSources` calls: the Redirect on `ChunkSkyLightSources.update` in `LevelChunk.setBlockState` (also `ProtoChunk.setBlockState`) and the Redirect in `ChunkAccess.initializeLightSources`: Solix Redirects on the same calls. Hard. Harium also Redirects in `LevelChunk.setBlockState`.
  - `ClientPacketListener` `handleLightUpdatePacket`, `readSectionList`, `handleForgetLevelChunk` and `handleLevelChunkWithLight`: Redirects of `queueLightUpdate`, `queueSectionData` and `queueLightRemoval` by SuperChunk's ScalableLux and by Solix. Hard.
  - `BlockPos` (12 Overwrite rows, `m_7494_`, `m_6630_`, `m_122012_` and others), `Direction` (`m_122429_` to `m_122431_`), `Mth` (`m_14031_`, `m_14089_`), `AABB`, `VoxelShape`, `CubeVoxelShape`, `Entity` (`m_146897_`, `m_20199_`), `PoiManager`, `Brain`, `EntityTickList`, `WeightedRandomList`, `LevelChunk` (`m_8055_`, `m_62814_`) and `Level.m_8055_`: Overwrites by SuperChunk's Lithium fast_blockpos and related rules and by Harium. Hard.
  - `CompoundTag` `m_6426_`: Overwrite by SuperChunk (C2ME allocations) and by Harium. Hard.
  - `EntityCollisionContext.<init>`: ModifyConstant by SuperChunk and by Harium (`ModifyConstant` on the same constant). Hard.
  - `PoiSection.add` and `ChunkMap$TrackedEntity.<init>`: Redirects by SuperChunk on the same calls as Harium's Redirects. Hard.
  - `SurfaceRules$Context` `m_189576_`, `SurfaceRules$SequenceRule` `m_183550_`, `MaterialRuleList` `m_207387_`: Overwrites by SuperChunk and by ModernFix (`MaterialRuleList` also by Noisium). Hard.
  - `PalettedContainer` `m_63084_` and `m_63120_`: Overwrites by FerriteCore and Harium, and by SuperChunk's code (the script lists them). Hard.
  - `JigsawPlacement$Placer.tryPlacingChildren`: Redirect on `Shapes.joinUnoptimized` by Structure Layout Optimizer and by SuperChunk. Hard.
  - `Biome` `m_47505_`: Overwrites by SuperChunk, Harium and ModernFix on one method. Hard.
- Fast Noise (`zfastnoise`): 0 hard rows by the script. Its Mixins are on `NoiseBasedChunkGenerator` only: a Redirect on `populateBiomes` (`m_224291_`, at `ChunkAccess.m_183442_`), two Redirects inside `fillFromNoise` (`m_213974_`, at `LevelChunkSection.m_62981_` and at `Set.add`), and a WrapMethod on `populateNoise` (`m_224324_`). SuperChunk has a cancellable HEAD inject on `fillFromNoise` and on `createBiomes`. The script compares names as written, so `m_213974_` is not matched with `fillFromNoise`; by hand, the two sets are in the same method but at different calls, so not a hard conflict under the rule. The SuperChunk inject passes through when batching is off, and with the GPU off batching is off (Measured). Inference: they do not interact while the GPU is off. With the GPU on, the SuperChunk inject can cancel `fillFromNoise`, and then Fast Noise's Redirects inside it do not run (not tested).
- Turbo (`turbo-for-distant-horizons`): 0 hard rows. Turbo's Mixins are on DH classes (`FullDataSourceV2.updateFromOneBelowDetailLevel` Inject, `LodQuadTree`, `WorldGenerationQueue`, `DhClientLevel.shouldDoWorldGen`, `ServerLevelModule$LodRequestState`) and on `StructureTemplate$Palette.<init>` (Inject). SuperChunk hooks `FullDataSourceV2.removeUnusedIdsAndRemap` (Overwrite) and `updateFromDataSource` (WrapMethod), `DhDataInputStream.create` (Redirect), `LodDataBuilder.createFromChunk` (Redirect and Inject), `StepBiomes.generateGroup` and `StepNoise.generateGroup` (Redirects), `AbstractWorldGenStep.getChunkWrappersToGenerate` (Inject) and `FullDataOcclusionCuller.isTranslucent` (Overwrite). No method is shared with Turbo (script).
- Distant Horizons 3.3.3: SuperChunk overwrites `FullDataSourceV2.removeUnusedIdsAndRemap` and `FullDataOcclusionCuller.isTranslucent`, and patches the batch generator. No installed Mixin hooks those two methods (Measured by the index). Its Overwrite of `DhLitWorldGenRegion_forge.m_6325_` has no installed hook on it either.
- Thread safety and modded worldgen (Measured by reading `src/compatibility.txt` on `main` and `PORT-NOTES.md` on the branch; the author's tests were on NeoForge 1.21.1 first, then ported):
  - Twilight Forest 4.8.3345 (installed `the-twilight-forest`): its mushroom `canSurvive` hook reads eight neighbours at y-1 in the chunks next to the mushroom. On the NeoForge build that read was outside the legal radius of the region and threw; the author fixed it (Claimed). On the Forge 1.20.1 port the radius is one chunk, so the read fits. Any exception from `canSurvive` is caught and the block is kept (Measured by reading `GhostMushroomCheck.java`: "Any failure of a canSurvive call is treated as it survives"). The switch is `c2me.chunkSystem.suppressGhostMushrooms` (default `true`).
  - Fluid filter save race (C2ME `ServerBlockTicking.upgradeToThis` on the worldgen thread): fixed 2026-10-24 (Claimed, `PORT-NOTES.md`).
  - The author's compatibility list (`main`, NeoForge) names Twilight Forest, Distant Horizons, ModernFix, Fast Noise and FerriteCore. It does not name Deeper and Darker, The Aether, Terramity, Endrem, Create, Botania, Mekanism, Structure Layout Optimizer, Vanilla Backport or Waystones (grep, Measured). So those were not tested by the author (inference from the list).
- Harium reads `config/lithium.properties`: a class of Harium whose name has `Config` or `Plugin` holds the string `lithium.properties` (Measured). SuperChunk writes `config/lithium.properties` on every boot (`SuperChunkConfig.writeLithium`, "Owns the file"). It always writes `mixin.gen.cached_generator_settings=false`, `mixin.chunk.serialization=false`, `mixin.world.tick_scheduler=false` and `mixin.world.chunk_access=false` (forced in code), and `mixin.chunk.no_locking=true` (from `lithium.chunk.no_locking`). Harium's default file has `chunk.serialization=true`, `world.tick_scheduler=true` and `world.chunk_access=true`. Inference: with SuperChunk installed, three Harium rules are switched off (serialization, tick scheduler, chunk access) and `no_locking` stays on. Not run. A pack file `config/lithium.properties` would be overwritten at each boot.
- Solix and SuperChunk: both light engines are installed at once. Solix's `mods.toml` says that Solix replaces starlight, scalablelux and lucis and that the other light engine must be removed (Claimed). The author's note in SuperChunk's `mods.toml` (Claimed; reproduced on the Forge port with Starlight Forge 1.1.2+1.20 on 2026-10-06) says two light engines apply together, Mixin skips several overwrites, and the hybrid saves no light (0 SkyLight or BlockLight sections in 1,089 generated chunks). Inference: Solix does the same job and Overwrites the same `LevelLightEngine` methods, so the same result is expected. This is the main conflict of this candidate with the installed set. Not run.
- Structure Layout Optimizer: one hard row (Redirect on `Shapes.joinUnoptimized` in `JigsawPlacement$Placer.tryPlacingChildren`, with SuperChunk's Redirect on the same call).
- Launch risk (Claimed): the author's `mods.toml` comment says a Redirect on the same vanilla call stopped the NeoForge build with "Critical injection failure" (Noisium's redirect against the bundled copy). Inference: the same-call Redirects listed above (Solix, Structure Layout Optimizer, Harium) can stop the launch too. Not tested.

## 8. Issues

Source: the GitHub issue list and issue pages, read by WebFetch (a summarising fetch: the numbers and dates come from the listing, the wording from a small model). `gh` was not authorised for the repository.

Compatibility:
- #35 "Crash incompatibility with villager guard gunners" (closed 2026-11-25): a world crashes on creation with a "Villager Guard gunners" mod. The maintainer says it is fixed on `forge-1.20.1` for the next Forge release. The fix is commit `43fd07b` (2026-11-24), after the 0.6.1 jar, so the jar lacks it. The pack's `guard-villagers` is a different mod (inference from the names; not checked).
- #39 "Strange rendering behaviour." (closed 2026-12-06): the reporter's terrain did not load with Chunk Sending installed (no chunks reach the client). The maintainer says Chunk Sending 3.0 and newer and Lumenite are declared incompatible in the next release, with a warning at startup (commit `bb2413e`, 2026-12-05, after the 0.6.1 jar). Chunk Sending is not installed; it is the candidate `chunk-sending-forge-fabric` of this topic, not checked here.
- #31 "incompat with collection of optimizations" (closed 2026-11-05) and #43 "crash with collections of optimizations mod again" (closed 2026-12-06): Collections of Optimizations is not installed.
- #36 "Crash with NTM: Decentralized mod" (closed 2026-11-25) and #19 "Incompatible with performant" (closed 2026-10-20): not installed.
- #8 "Lithium implementation breaks Roxy/Voxy chunk ingestion" (closed 2026-10-06): Voxy is not installed.
- #27 "vs incompat" (closed 2026-11-04): title only, not read.

Bugs:
- #7 "Watchdog Crash" (closed 2026-10-05): a server deadlock while a chunk future was awaited during Lithium's entity collision checks. The maintainer says a broken chunk left its waiters hanging and that it "should be fixed as of 0.4.0" (PRs #9, #12, #13). That is before 0.6.1 by version; the Forge port's code for those PRs was not checked (inference).
- #4 "Twilight Forest Incompatibility" (closed 2026-09-02): a crash on a NeoForge 1.21.1 server with Twilight Forest; closed by the author with no fix detail. The pack has Twilight Forest; the Forge path is in section 7.
- #6 "Leaves no longer decay with superchunk installed" (closed 2026-09-23): reported on NeoForge with SuperChunk 0.3.0; the closing reply is "Solved!" and the cause is not in the text read (two WebFetch pages). Leaves Be Gone is installed (`leaf-decay`). Whether this affects the Forge 1.20.1 build is not known (not tested).
- #42 (open): a question about cubic chunks, no reply. Not a bug report.

Heavy: no performance report in the issue list. The GPU and memory notes (issue #39 reply, Claimed) concern the GPU path, which is off by default.

Conflicting: Harium, Solix, ModernFix, FerriteCore and Structure Layout Optimizer (section 7). Found by the Mixin scan; none of them is in the tracker.

Complicated: `superchunk.properties` has 58 keys with descriptions, and the mod also writes `lithium.properties` and the C2ME and ScalableLux settings (Measured).

Game balance: none reported.

## 9. Checks

`Func ✓ · Future ✓ · DL ~ (CurseForge only: 32,785 mod downloads, file 83, on 2026-12-07; no Modrinth project) · Build ✓ (jar and mods.toml read, not run; Forge 47.4.28 in range) · Conf ✓ (151 installed jars with Mixins scanned, of 196 installed)`

## 10. Not checked

- Not run: no game, no dedicated server, no Mixin apply. Each conflict is a scan result, each "works" is a reading.
- The overlap script compares names as written. SRG names (`m_xxxxx_`) in one mod and Mojmap names in another are not matched, so some overlaps are missed. Checked by hand: Fast Noise (section 7). Other SRG/Mojmap pairs were not checked by hand.
- Which Overwrite wins at apply time, and whether Mixin skips or fails a second Overwrite or Redirect: not run. The author's notes say "skips" for overwrites and "Critical injection failure" for a Redirect (Claimed).
- The C2ME values behind `c2me.*` `default` (for example `c2me.noTickViewDistance.enabled`), the ScalableLux and Solix config files, and whether Solix reads any file SuperChunk writes (`scalablelux.properties`): not read.
- GitHub `gh` API not authorised (403). The issue list and issue texts come from WebFetch, a summarising fetch: check numbers and wording before quoting them.
- CurseForge website (Cloudflare) not read; the CurseForge API was used for numbers and files.
- The licence of each bundled library (RxJava, jctools, LWJGL, MixinExtras, asyncutil, exp4j, reactive-streams) was not read from its own licence file. The jar's NOTICE gives the MIT (C2ME, FlowSched, VMP) and LGPL (Lithium, ScalableLux, Noisium) attributions (Claimed).
- LGPL-3.0 duties on redistribution (the pack distributes the jar; the source of the combined work must be available): the matching source is commit `d003a51` on `forge-1.20.1` (inference from the matched Mixin configs). Whether the pack needs a source link or notice is for the researcher; this is not a legal opinion.
- Fast-travel effect on chunk arrival: not measured. The mechanism is read from the code only.
- `config/superchunk.properties` and `config/lithium.properties` do not exist in the pack (Measured), so any shipped file would be the first.
- The branch README says "at parity with 0.6.1"; the branch is at 0.7.0 with 10 commits after the jar's commit. The 0.7.0 build was not downloaded (not released on CurseForge).
- The GPU path (off by default) was read only for its default and its seams, not in depth.
