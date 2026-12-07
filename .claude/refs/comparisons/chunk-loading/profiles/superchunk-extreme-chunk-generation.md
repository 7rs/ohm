# Profile: SuperChunk - Extreme chunk generation

Topic: chunk-loading. Slug: `superchunk-extreme-chunk-generation`. Written 2026-12-07 by mod-profiler (Steps 2 and 3 for one candidate). Facts only; no ranking. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/superchunk/` (jar, shallow and blob-filtered clones, Mixin scan `cand.tsv`, overlap `overlap.md`).

Labels: **Measured** (API, hash, script output), **Measured by reading** (source or jar read by hand), **Claimed** (author's README, NOTICE, comments, issue replies, listing), **inference** (my reasoning from the above). Nothing was run: no game, no server, no Mixin apply.

## 1. Identity

- Name: SuperChunk - Extreme chunk generation. Slug: `superchunk-extreme-chunk-generation`. Kind: mod (Forge 1.20.1 jar; Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/superchunk-extreme-chunk-generation (project 1614456). Measured through the CurseForge API.
- Modrinth: none. A Modrinth search for "superchunk" (mod project type) returned no hit on 2026-12-07 (Measured).
- Repository: https://github.com/TheProKnightGamer/SuperChunk (MIT? no: LGPL-3.0; the GitHub sidebar says "LGPL-3.0", Measured by WebFetch). Default branch `main` is the NeoForge 1.21.1 build. The Forge 1.20.1 build is on branch `forge-1.20.1` (Measured: `git ls-remote --heads`; README of the repository says so, Claimed).
- Issues: https://github.com/TheProKnightGamer/SuperChunk/issues (the `issueTrackerURL` in `mods.toml`). The `gh` API was not available for this repository in this session (403); the issue list was read by WebFetch (see section 8).
- Official site and wiki: none. The CurseForge API gives an empty `wikiUrl`; the only site is the CurseForge page and the GitHub repository (Measured).
- Source matched to the jar: commit `d003a51` on `forge-1.20.1` (2026-11-07 10:15 CST, the last commit before the release). Basis: all 7 `*.mixins.json` files of the jar, and `superchunk-dh.mixins.json` and `accesstransformer.cfg`, are byte-identical to that commit (sha1 compared, Measured). The tagged release commit `1e19ca0` ("Bump SuperChunk to 0.6.1", 2026-11-04) is earlier. No git tag exists for 0.6.1.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: `superchunk-forge-1.20.1-0.6.1.jar`, CurseForge file 9502713. Measured (API).
- Date: 2026-11-08 00:19:45 UTC (CurseForge `fileDate`). Release type: release (`releaseType` 1). Size 6,626,212 bytes.
- Hash: sha1 `e4d3e9896024c88c7b192c4b6c7afe5bbea088a7`, md5 `63d8a52bbb6146b48d5b2005128f89f7`. The downloaded file (from `edge.forgecdn.net`) matches both (Measured).
- Older 1.20.1 Forge files on CurseForge: 0.6.0 (2026-10-31, beta), 0.5.0 (2026-10-17, beta). The CurseForge files list for 1.20.1 and Forge has no newer file. The source branch is at version 0.7.0 (commit `332fb7e`, 2026-11-30, "SuperChunk 0.7.0 (port)"), not released as a file (Measured by git).
- Loader and range (Measured by reading the jar): `META-INF/jarjar/superchunk-core.jar` holds `META-INF/mods.toml`: `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `[[dependencies]] forge [47,48)` mandatory, `minecraft [1.20.1]` mandatory. Forge 47.4.28 is inside the range.
- The outer jar has no `mods.toml`. It registers a locator (`META-INF/services/net.minecraftforge.forgespi.locating.IDependencyLocator` -> `dev.superchunk.loader.SuperChunkBootstrapLocator`). That class extracts the nested core jar, and the nested LWJGL core, to `<gamedir>/.superchunk-bootstrap/` at boot (Measured by reading `SuperChunkBootstrapLocator.java`, `extractToCache`). It writes files into the game directory on first run of each version.
- Loads on Forge 1.20.1: not run. Reading the descriptors, the jar is built for Forge 47 on 1.20.1 (inference from `mods.toml` and the `forge-1.20.1` source, which build `superchunk-<version>-shell.jar` according to its README, Claimed). No stopper found.
- Metadata of the jar itself: `Automatic-Module-Name: dev.superchunk.bootstrap` (Measured). The `META-INF/NOTICE` of the jar is the NeoForge 1.21.1 text ("SuperChunk is a single, standalone NeoForge 1.21.1 mod"), not a Forge one (Measured). It is the same text as the `main` branch.

## 3. Downloads and future

- Downloads, CurseForge (API, read 2026-12-07): mod total 32,785; file 9502713 (0.6.1) 83; file 9389404 (0.6.0) 0; file 9231879 (0.5.0) 0. Measured.
- Downloads, Modrinth: not listed (no project).
- GitHub (WebFetch, 2026-12-07): 7 stars, licence LGPL-3.0, 1 open issue, 1 open pull request, no releases listed. Claimed by a summarising fetch, not by the API.
- Last release: 0.6.1, 2026-11-08 (CurseForge). Newer work exists on the branch but is not released: 0.7.0 port commit 2026-11-30 (see section 2).
- Last commit on `forge-1.20.1`: `bb2413e`, 2026-12-05 19:56 CST (= 2026-12-06 01:56 UTC), "Declare Chunk Sending 3.0+ and Lumenite incompatible (GitHub #39)". Last commit on `main`: `68a0636`, 2026-12-06 15:43 CST (merge of PR #45). Measured by git.
- Commits on `forge-1.20.1`: 36 in the history fetched (blob-filtered clone). Commits after the 0.6.1 jar: 22 (`d003a51` is the jar's commit; `1e19ca0..d003a51` is 4 commits, so the 0.6.1 jar was built after 4 commits from the 0.6.x bump). The jar therefore lacks the fixes of 2026-11-16 to 2026-12-05 (including the fixes of issues #35 and #39, section 8). Measured by git.
- Open issues: 1 (#42, "does this mod work with cubic chunks well?", opened 2026-12-05, no maintainer reply). Measured (WebFetch listing; summarising fetch).
- Recent issues (WebFetch listing, 18 results, 17 closed): #43 (closed 2026-12-06, crash with Collections of Optimizations again), #39 (closed 2026-12-06, rendering, Chunk Sending), #36 (closed 2026-11-25, NTM Decentralized crash), #35 (closed 2026-11-25, crash with the "Villager Guard gunners" mod). Full list in section 8.
- Author's direction (Claimed): the NeoForge 1.21.1 build is "the original and the source of truth" and the Forge port follows it; the branch README says the port "is at parity with 0.6.1", but the branch is at 0.7.0 (inconsistent, Measured). The `main` branch has `GPU-AHEAD-PLAN.md` (not read).

## 4. Function

- Kind of mod: a merged chunk-performance mod. The jar carries the sources and Mixins of (Measured by reading the jar manifest, `NOTICE` and `mods.toml`):
  - C2ME (ishland, MIT): threaded chunk system, chunk I/O and worldgen, the density-function compiler (`c2me-*.mixins.json`).
  - VMP, Very Many Players (ishland, MIT): player chunk watching and sending (`vmp.mixins.json`, package `com.ishland.vmp`).
  - FlowSched (ishland, MIT): scheduler vendored with C2ME.
  - ScalableLux (LGPL-3.0; a Starlight fork): lighting (`scalablelux.mixins.json`, package `ca.spottedleaf.starlight`).
  - Noisium (fork, LGPL-3.0-or-later): worldgen block storage (`noisium.mixins.json`).
  - Lithium (LGPL-3.0, per NOTICE): game-logic rules (`superchunk-lithium.mixins.json`, 220 mixin classes, plus `superchunk-lithium-forge.mixins.json`).
  - Its own: the OpenCL GPU worldgen offload (package `dev.superchunk.gpu`, off by default), the Distant Horizons batch hooks (`superchunk-dh.mixins.json`), and the predictive chunk generation (`player.predictiveGen`, package `dev.superchunk.predictive`).
- Claimed: "Unified worldgen + chunk performance super-mod with an OpenCL GPU worldgen offload" (`mods.toml`). The CurseForge summary: "The most extreme chunk generation mod using extremely modified source files from the best chunk generation mods + more." The summary is the author's marketing; the code is as listed above (Measured by reading the NOTICE and the source tree).
- Category on CurseForge: Performance and World Gen (API).

Answers to the brief:

1. Layer. Several, all at once:
   - Runtime chunk loading and sending (vanilla chunk map, tickets, sending): C2ME's chunk system and no-tick view distance (`c2me-rewrites-chunk-system`, `c2me-notickvd`), VMP's player watching (overwrites `ChunkMap.updatePlayerStatus`, `ChunkMap.move`, `ChunkMap.getPlayers`, `ChunkFilter.isChunkInRange`, Measured by reading `src/main/java/dev/superchunk/com/ishland/vmp/mixins/playerwatching/`), and the predictive corridor (section 5).
   - Worldgen speed: C2ME's threaded generation and I/O, Noisium storage, Lithium rules, the density-function compiler; the GPU offload only when `gpu.enabled=true`.
   - Lighting: ScalableLux (Starlight fork), which replaces the light engine of vanilla.
   - Distant Horizons: patches DH 3.3.3's own batch generator (`dh pregen`) and rough surface generator; the patches are gated per method by hash and apply only to the DH code they were checked against (`DhFastPaths`, DH 3.3.3 Forge hashes; Measured by reading). Enabled by default when DH is installed (`superchunk.compat.distantHorizons` and `superchunk.dh.batchPrefetch` default `true`, Measured).
   - Batch pregeneration: the compatibility with Chunky (author tested Chunky r200, Claimed in PORT-NOTES) and the `pregen.chunkyWorkingCount` key (`auto`). It does not ship its own pregen tool.
2. Redundancy with the installed set (Measured by the Mixin scan and by reading, section 7):
   - Turbo 1.6.0 draws the distant terrain from the noise and hooks DH's LOD queues (`LodQuadTree`, `WorldGenerationQueue`, `FullDataSourceV2.updateFromOneBelowDetailLevel`); it hooks no chunk-loading or chunk-sending method. Nothing shared at the same method (script).
   - Fast Noise (`zfastnoise`) speeds the noise fill of `NoiseBasedChunkGenerator` (its Redirects are inside `fillFromNoise` and `populateNoise`). SuperChunk also touches `NoiseBasedChunkGenerator` (`fillFromNoise` and `createBiomes` HEAD injects, `doFill`, `buildSurface`). The same intent (noise fill) at the same class; see section 7.
   - Distant Horizons draws the LODs. SuperChunk does not replace DH's LOD drawing, but patches DH's batch generator.
   - Not covered by DH, Turbo or Fast Noise: chunk loading and sending around the player (C2ME chunk system, VMP, predictive), the light engine, the chunk I/O. Inference from the hooks listed.
3. Where it works: both sides. `mods.toml` has no `clientSideOnly` and both dependencies are `side = "BOTH"` (Measured). The Mixin configs have client entries: `superchunk.mixins.json` (`client.MixinOptionsExtendRenderDistance`, `client.MixinSodiumRenderDistanceCap`), `scalablelux.mixins.json` (`client.multiplayer.ClientPacketListenerMixin`, `client.world.ClientLevelMixin`), `superchunk-lithium.mixins.json` (2 client classes). Measured by reading. The server part runs on a dedicated server and in the integrated server of a singleplayer world (inference from the design: the chunk system is server code).
   - The render-distance mixins widen the render distance slider cap to `client.maxRenderDistance` (default 64) in Embeddium's option page; they do not change the render distance (Measured by reading the name and the config description).
4. Cost and risk:
   - Threads: C2ME runs its chunk system and a global executor (`c2me.globalExecutorParallelism`, default C2ME's own); the predictor runs on the `c2me-sched` thread (Measured by reading). No thread count is shipped.
   - Memory and disk: the nested core jar is 6.2 MB and the LWJGL core 0.8 MB, extracted to `.superchunk-bootstrap/` in the game directory (Measured). The GPU path needs OpenCL and is off by default. The author writes that large GPU kernels are limited by free memory (Claimed, issue #39 reply).
   - Config file rewritten by the mod: `config/superchunk.properties` (created on first run with 58 documented keys; Measured by the `def(` count). The mod also rewrites `config/lithium.properties` on every boot (section 7).
   - Mixins against the installed set: section 7 (hard rows, Harium, solix, ModernFix, ferrite-core, Structure Layout Optimizer).
   - Thread safety with modded worldgen: section 7 (Twilight Forest and the chunk-holder reads), plus the author's list.
   - New library: none. No mod must be installed beside it (section 6).
   - Forge 1.20.1 build and dependencies: section 6.
   - Side: both (section 3 above and section 6).
   - Release type and date: release, 2026-11-08 (section 2).
   - Downloads and maintenance: section 3.
5. Fast travel. Yes, for one case, and it is in the code (Measured by reading `src/main/java/dev/superchunk/config/PredictiveGen.java` and `src/main/java/dev/superchunk/predictive/PredictiveGenTracker.java`):
   - The tracker measures each player's horizontal position change per tick in `ChunkMap.tick()` (the vanilla per-tick path), not `getDeltaMovement`, because the author says that is unreliable for elytra and vehicles. It smooths it with an exponential moving average.
   - Below `minSpeedBps` (default 8 blocks per second, above vanilla walking and sprinting speed, inference from vanilla values) nothing is published. Above it, every `recomputeIntervalTicks` (10 ticks) it computes a corridor from the current position to the position projected `lookaheadSeconds` (4 s) ahead, `corridorWidthChunks` (5) wide, nearest first, at most `maxPredictedChunks` (64) chunks per player.
   - Those chunks get tickets through the C2ME no-tick pipeline (a level-33 ticket with the FlowSched target, Claimed in the class javadoc and matched to `NoTickSystem`), under their own in-flight budget (`maxConcurrentPredictedLoads`, 8), so they do not use the main budget. Tickets are removed when the player turns, slows, disconnects or changes dimension.
   - Teleport: a per-tick displacement above 16 blocks (squared distance above 256 in one tick) is treated as a teleport and resets the velocity average to zero (Measured: `TELEPORT_DISTANCE_SQ = 16.0 * 16.0`). So a teleport gets no prediction. Flight, vehicles and elytra below 16 blocks per tick are predicted (inference from the 16-block threshold in 1 tick = 320 blocks per second).
   - It does not raise the view radius; it adds a narrow corridor. Its effect on arrival time of chunks was not measured here.
   - Other fast-movement flags (Measured): `player.fullSpeedLoading` (default `false`; when on, it raises chunks per tick to 64 and unacked batches to 10, and the no-tick view distance concurrent loads to 128); `player.priorityBias` (default `false`); `player.sendAtChunkSending` (default `false`, and the code says it is inert on 1.20.1: "INERT AS A FLAG", the fix is unconditional with the notickvd port, Measured in `PlayerLatency.logBootLine`).
   - The author's own description of the predictive module: "the brute-force fix is raising the whole view radius", and the predictor targets the path (Claimed).
6. Config (`config/superchunk.properties`, Measured in `SuperChunkConfig.java`, `def(` calls, 58 keys). The keys that matter for chunk loading, with the default:
   - `player.predictiveGen` = `true` (on). `player.predictiveGen.lookaheadSeconds` 4; `.maxPredictedChunks` 64; `.minSpeedBps` 8; `.maxConcurrentPredictedLoads` 8; `.corridorWidthChunks` 5; `.recomputeIntervalTicks` 10; `.hitWindowSeconds` 10; `.logMetrics` false.
   - `player.fullSpeedLoading` = `false`; `.chunksPerTick` 64; `.maxUnackedBatches` 10; `.noTickVdMaxConcurrentLoads` 128.
   - `player.sendAtChunkSending` = `false` (inert on 1.20.1); `player.priorityBias` = `false`; `player.latencyMetrics` = `false`.
   - `c2me.chunkSystem.suppressGhostMushrooms` = `true` (the author's comment: "On because this version sends such chunks to players before they tick"); the other `c2me.*` keys are `default`, which means C2ME's own default applies (C2ME's default values were not read).
   - `gpu.enabled` = `false`; the other 18 `gpu.*` keys apply only when it is on.
   - `lithium.*` (5 rules, see section 7): `gen.cached_generator_settings` false, `chunk.serialization` false, `chunk.no_locking` true, `world.tick_scheduler` false, `world.chunk_access` false. Four of them are forced to `false` in code whatever the file says (Measured).
   - `lighting.parallelism` `-1` (auto); `pregen.chunkyWorkingCount` `auto`; `client.maxRenderDistance` 64; `logging.verbose` false.
   - Which would have to be shipped: nothing is required; the defaults run as shipped. Settings that change the server's behaviour are enforced ones and would go under `config/` (CLAUDE.md, Rules). The file is created by the mod at first boot, before Default Options runs, so the copy in `config/defaultoptions/extra/config/` would be skipped (inference from the rule of `CLAUDE.md`; the mod writes the file in its constructor, Measured by `SuperChunkConfig.applyEarly`). A shipped `config/superchunk.properties` must be a full file with the format marker `# superchunk-config-format: 3`, or the mod rewrites it and keeps a `.bak` (Measured by `upgradeDocumentation`).
7. Default key bindings: none. The source has no `KeyMapping` or key registration (a search of `src/main/java` for `KeyMapping`, `registerKey` and `KeyBinding` finds no file, Measured). Nothing to check against the key rule.

## 5. Defaults

- Main feature on by default: the C2ME chunk system and VMP (server, always installed as Mixins with runtime flags off or on as in section 6), the lighting engine, the Lithium rules, the predictive corridor (`player.predictiveGen` true). Off by default: the GPU offload (`gpu.enabled` false), `player.fullSpeedLoading`, `player.priorityBias`, `player.latencyMetrics`, `logging.verbose`, the DH hooks are on only when DH is installed (`superchunk.dh.batchPrefetch` true).
- Measured, from the code paths: a `SuperChunk.java` branch disables the GPU caches when the GPU is off (`setEnabled(false)`, `setBatchEnabled(false)`, and the `BiomeClimateCache`), so with the GPU off the GPU seams inside `NoiseBasedChunkGenerator` pass through (Measured by reading `SuperChunk.java` around line 219 and `MixinNoiseBasedChunkGeneratorGpuSeam`).
- ModernFix: `ModernFixCompat.apply()` is called at mixin-plugin load (Measured by reading `SuperChunkMixinPlugin.onLoad`). The author says it turns off four ModernFix chunk patches when SuperChunk is present: `mixin.bugfix.chunk_deadlock`, `mixin.perf.release_protochunks`, `mixin.bugfix.paper_chunk_patches`, `mixin.perf.nbt_memory_usage` (Claimed, `src/compatibility.txt`, ModernFix entry). The pack's `config/modernfix-mixins.properties` sets only `mixin.perf.remove_spawn_chunks=true` (Measured), so the pack's ModernFix is affected by that compat, not by the file. Kill switch: `-Dsuperchunk.compat.modernfix=false` (Claimed).

## 6. Dependencies and side

- Required mods: none. CurseForge lists no dependency (API, Measured). The `mods.toml` lists only Forge and Minecraft as mandatory (Measured). Forge 47.4.28 is in `[47,48)`; Minecraft 1.20.1 is in `[1.20.1]`. Both installed.
- Optional mods that must be absent: `mods.toml` declares `betterchunkloading`, `scalablelux`, `c2me`, `noisium` and `starlight` as optional with the range `(,0.0.0)`. Forge refuses to start when one of them is installed (Measured by reading; Claimed as the author's intention, with the Mixin mechanism described in the comments). None is installed: the installed folders have no such id (Measured against the 196 folders). The installed `solix` declares modId `solix`, so it does not trigger this rule.
- Optional mods that act when present: `radium`, `canary`, `lithium` (ordering BEFORE, mandatory false). None installed. Harium is a Lithium fork with its own id (`harium`).
- Bundled libraries (Jar-in-Jar, Measured by reading the core jar `metadata.json`): asyncutil 0.1.0, exp4j 0.4.8, jctools-core 4.0.5, lwjgl-opencl 3.3.3 (plus LWJGL 3.3.3 natives for Linux and Windows), MixinExtras 0.4.1, reactive-streams 1.0.4, RxJava 3.1.12. No new library is to be installed. No installed jar (196 checked) contains `org/lwjgl/` classes or a nested LWJGL (Measured). The bundled LWJGL 3.3.3 is not compared with the LWJGL that Minecraft 1.20.1 ships (not read).
- Side: both (`mods.toml`, section 4). The pack metafile needs `side = "both"` (inference, CLAUDE.md "Side").

## 7. Conflicts with the installed mods

Installed mods with the same job: none of the installed mods is a chunk-system replacement. Overlapping jobs (no ranking):
- Fast Noise: the noise fill (same class, see below).
- ModernFix: chunk patches of vanilla (SuperChunk turns four of them off, section 5). ModernFix's `mixin.perf.remove_spawn_chunks` (pack config) is a different patch.
- Harium (Lithium fork): the same Lithium rules and `BlockPos` overwrites (below).
- Solix 0.3.7 (`solix`, installed): a Starlight/ScalableLux light engine (Measured: `mods.toml` says "Light engine for Forge 1.20.1 based on Starlight (Spottedleaf) with ScalableLux's (RelativityMC) parallel light scheduler"). It is the same job as the bundled ScalableLux.
- Structure Layout Optimizer, ferrite-core: a Redirect and an Overwrite on the same call (below).

Options the installed mods already ship (for the pack, not for a "no mod" choice): ModernFix's four chunk options (above); Harium's Lithium rules (`harium-mixin-config-default.properties`: `mixin.chunk.serialization=true`, `mixin.world.tick_scheduler=true`, `mixin.world.chunk_access=true`, `mixin.chunk.no_locking=true`, `mixin.gen.cached_generator_settings=false`, Measured); Solix has no config read here.

Mixin scan (Measured by `mixin_scan.py` and `mixin_overlap.py` from `.claude/refs/comparisons/chunk-loading/scripts/`):
- SuperChunk jar: 1,506 Mixin rows (including the nested core jar), 151 Mixin methods' owners among the classes, see below.
- Installed index `installed-mixins.tsv`: 11,274 rows from 151 installed jars that carry Mixin configs (of the 196 installed jars).
- Same class and same method as an installed Mixin: 590 pairs.
- Hard-conflict rows (names as written; Redirect or ModifyConstant on the same call, or Overwrite on a method another mod hooks): 101 rows in `overlap.md`. Hard-cause entries by installed mod (a row can name several): Harium 69, Solix 30, ModernFix 4, FerriteCore 2, Structure Layout Optimizer 1.
- Quoted hard rows (the SRG names are as written in the Mixins):
  - `ChunkMap` `m_140184_` Overwrite by SuperChunk (VMP's `updatePlayerStatus`, inference: the second and third `@Overwrite` of VMP's `MixinThreadedAnvilChunkStorage` are `m_140184_` and `m_140192_` in the scan, and the file has `updatePlayerStatus` (line 126) before `move` (line 155)), and Harium's `ThreadedAnvilChunkStorageMixin` Overwrite `m_140184_` (Lithium `player_chunk_tick`). Both overwrite one method of the chunk map. This is a hard conflict under the rule.
  - `LevelLightEngine` (13 Overwrite rows) and `ThreadedLevelLightEngine` (9 Overwrite rows) by SuperChunk's ScalableLux and by Solix's Overwrites on the same SRG names. Hard.
  - `LevelChunk.setBlockState` and `ChunkAccess.initializeLightSources` and `ProtoChunk.setBlockState` Redirects on `ChunkSkyLightSources.update` and `ChunkSkyLightSources.fillFrom`: Solix Redirect on the same call (and Harium's Redirect on `LevelChunk.setBlockState`). Hard.
  - `ClientPacketListener.handleLightUpdatePacket`, `readSectionList`, `handleForgetLevelChunk`, `handleLevelChunkWithLight`: Redirects of `queueLightUpdate` or `queueSectionData` by ScalableLux and by Solix (Hard, same call).
  - `BlockPos` (12 Overwrite rows, e.g. `m_7494_`, `m_6630_`, `m_122012_`), `Direction` (`m_122429_` to `m_122431_`), `Mth` (`m_14031_`, `m_14089_`), `AABB`, `VoxelShape`, `CubeVoxelShape`, `Entity` (`m_146897_`, `m_20199_`), `PoiManager`, `Brain`, `EntityTickList`, `WeightedRandomList`, `LevelChunk` (`m_8055_`, `m_62814_`), `Level.m_8055_`: Lithium's fast_blockpos and related Overwrites in SuperChunk and in Harium (Hard, Overwrite).
  - `CompoundTag` `m_6426_` Overwrite by SuperChunk (c2me allocs) and by Harium. Hard.
  - `EntityCollisionContext.<init>` ModifyConstant by Harium (hard row, with SuperChunk's hook on the same constant).
  - `SurfaceRules$Context` `m_189576_`, `SurfaceRules$SequenceRule` `m_183550_`, `MaterialRuleList` `m_207387_`: Overwrites by ModernFix (and Noisium for `MaterialRuleList`). Hard.
  - `PalettedContainer` `m_63084_` and `m_63120_`: Overwrites by FerriteCore and Harium (and SuperChunk's hooks). Hard.
  - `JigsawPlacement$Placer.tryPlacingChildren`: Redirect `Shapes.joinUnoptimized` by Structure Layout Optimizer and by SuperChunk. Hard.
  - `Biome` `m_47505_` Overwrite by Harium and ModernFix.
  - `PoiSection.add` and `ChunkMap$TrackedEntity.<init>` Redirects by Harium (hard as the rule states).
- Fast Noise (`zfastnoise`): 0 hard rows by the script. Its Mixins are on `NoiseBasedChunkGenerator` only: a Redirect on `populateBiomes` (`m_224291_`, at `ChunkAccess.m_183442_`), two Redirects on `fillFromNoise` (`m_213974_`, at `LevelChunkSection.m_62981_` and at `Set.add`), a WrapMethod `populateNoise` (`m_224324_`). SuperChunk has an Inject at HEAD of `fillFromNoise` (cancellable) and of `createBiomes`, plus `doFill` Injects. The script compares names as written, so the SRG `m_213974_` is not matched with `fillFromNoise`: by hand, the Fast Noise Redirects and the SuperChunk HEAD inject are in the same method but at different calls (not the same call, so not a hard conflict under the rule). The SuperChunk inject returns early when batching is off (`ChunkGridCache.isBatchEnabled()`), and with the GPU off batching is off (Measured by reading `SuperChunk.java`). Inference: the two do not interact while the GPU is off; with the GPU on, the SuperChunk inject can cancel `fillFromNoise` and then Fast Noise's Redirects inside it do not run (not tested).
- Turbo (`turbo-for-distant-horizons`): 0 hard rows. Turbo's Mixins are on DH classes (`FullDataSourceV2.updateFromOneBelowDetailLevel` Inject, `LodQuadTree`, `WorldGenerationQueue`, `DhClientLevel.shouldDoWorldGen`, `ServerLevelModule$LodRequestState`), and `StructureTemplate$Palette.<init>` Inject. SuperChunk hooks `FullDataSourceV2.removeUnusedIdsAndRemap` (Overwrite) and `updateFromDataSource` (WrapMethod), `DhDataInputStream.create` (Redirect), `LodDataBuilder.createFromChunk` (Redirect and Inject), `StepBiomes.generateGroup` and `StepNoise.generateGroup` (Redirects), `AbstractWorldGenStep.getChunkWrappersToGenerate` (Inject), `FullDataOcclusionCuller.isTranslucent` (Overwrite). No same method with Turbo (script). Turbo's `FullDataSourceV2.updateFromOneBelowDetailLevel` and SuperChunk's `FullDataSourceV2.updateFromDataSource` are different methods.
- Distant Horizons 3.3.3: SuperChunk overwrites `FullDataSourceV2.removeUnusedIdsAndRemap` and `FullDataOcclusionCuller.isTranslucent`, and patches the batch generator. No installed Mixin hooks those two methods (Measured by the index). `DhLitWorldGenRegion_forge.m_6325_` is an Overwrite by SuperChunk, with no installed hook on it.
- Thread-safety and modded worldgen (Measured by reading `compatibility.txt` of the `main` branch and the `forge-1.20.1` `PORT-NOTES.md`; the author's tests were on NeoForge 1.21.1 first and then ported):
  - Twilight Forest 4.8.3345 (installed `the-twilight-forest`): the mushroom `canSurvive` hook of TF reads eight neighbours one chunk out. On the NeoForge build the read was beyond the legal radius and threw from `WorldGenRegion.getChunk`; the author fixed it. On the Forge 1.20.1 port the radius is one chunk, so the read fits, and any throw in `canSurvive` is caught and the block is kept (Measured by reading `GhostMushroomCheck.java`: "Any failure of a canSurvive call is treated as it survives"). The setting that calls it is `c2me.chunkSystem.suppressGhostMushrooms` (default `true`).
  - Fluid filter save race (C2ME `ServerBlockTicking.upgradeToThis` on the worldgen thread), fixed 2026-10-24 (Claimed, PORT-NOTES).
  - The author's compatibility list (`main` branch, NeoForge) names Twilight Forest, Distant Horizons, ModernFix, Fast Noise and FerriteCore. It does not name Deeper and Darker, The Aether, Terramity, Endrem, Create, Botania, Mekanism, Structure Layout Optimizer, Vanilla Backport or Waystones (grep, Measured): no test by the author on those, as far as the list shows (inference).
- Harium: `harium` reads `config/lithium.properties` (its class holds the string `lithium.properties`, Measured). SuperChunk writes `config/lithium.properties` on every boot ("Owns the file", the code of `SuperChunkConfig.writeLithium`). It always writes `mixin.gen.cached_generator_settings=false`, `mixin.chunk.serialization=false`, `mixin.world.tick_scheduler=false`, `mixin.world.chunk_access=false` (forced in code), and `mixin.chunk.no_locking=true` (from `lithium.chunk.no_locking`). Harium's default file has `chunk.serialization=true`, `world.tick_scheduler=true`, `world.chunk_access=true`. Inference: installing SuperChunk switches off three Harium rules (serialization, tick scheduler, chunk access) and keeps `no_locking` on; the names are the same Lithium rule names. Not run. A pack file `config/lithium.properties` would be overwritten at each boot.
- Solix and SuperChunk: both light engines are installed at the same time. Solix's `mods.toml` says "Solix replaces all of them; remove the other light engine" for starlight, scalablelux and lucis. The author's note in `mods.toml` (Claimed, reproduced on the port with Starlight Forge 1.1.2) says that two light engines apply together, Mixin skips several overwrites, and the hybrid saves no light (0 SkyLight/BlockLight sections in 1,089 chunks). Inference: Solix behaves like Starlight here (both Overwrite the same `LevelLightEngine` methods), so the same result is expected. This is the main conflict of this candidate with the installed set.
- Structure Layout Optimizer: one hard row (Redirect on `Shapes.joinUnoptimized` in `JigsawPlacement$Placer.tryPlacingChildren`, with SuperChunk's Redirect on the same call).
- Mixin rule (author's note, Claimed): a Redirect conflict on the same vanilla call can stop the launch with "Critical injection failure" (reproduced on NeoForge with Noisium's redirect, `mods.toml` comment). Inference: the same-call Redirects in section above (Solix, Structure Layout Optimizer) can stop the launch, not tested.

## 8. Issues

Source: GitHub issue list read by WebFetch (summarised by a small model, so the wording is not the author's; numbers and dates were checked against the listing only). `gh` was not authorised for the repository.

Compatibility:
- #35 "Crash incompatibility with villager guard gunners" (opened by a user; closed 2026-11-25): crash on world creation with a Villager Guard Gunners mod; the maintainer's reply: fixed on the `forge-1.20.1` branch for the next Forge release. The fix is commit `43fd07b` (2026-11-24), after the 0.6.1 jar, so the jar has it not. The pack's `guard-villagers` is a different mod (inference from the name).
- #39 "Strange rendering behaviour." (closed 2026-12-06): with Embeddium-free Chunk Sending, no chunks reach the client; the maintainer's reply: Chunk Sending 3.0 and newer and Lumenite are now declared incompatible in the next release and warned at startup (commit `bb2413e`, 2026-12-05, after the 0.6.1 jar). Chunk Sending is not installed. Relevant to the other candidate in this topic (Chunk Sending), not checked here.
- #31 "incompat with Collections of Optimizations" (closed 2026-11-05) and #43 "crash with collections of optimizations mod again" (closed 2026-12-06): Collections of Optimizations is not installed.
- #36 "Crash with NTM: Decentralized mod" (closed 2026-11-25) and #19 "Incompatible with performant" (closed 2026-10-20): mods not installed.
- #8 "Lithium implementation breaks Roxy/Voxy chunk ingestion" (closed 2026-10-06): Voxy is not installed.
- #27 "vs incompat" (closed 2026-11-04): title only, not read.

Bugs:
- #7 "Watchdog Crash" (closed 2026-10-05): a server deadlock on a chunk future during Lithium's entity collision checks; the maintainer says a broken chunk left its waiters hanging, fixed "as of 0.4.0" (PRs #9, #12, #13). In 0.6.1 (after 0.4.0) so the fix is in the jar (inference from the version; the reporter's mods named were ModernFix, Sable and others).
- #4 "Twilight Forest Incompatibility" (closed 2026-09-02): crash on a NeoForge 1.21.1 server with Twilight Forest; resolved by the author, no fix detail. The pack has Twilight Forest (see section 7 for the Forge 1.20.1 path).
- #6 "Leaves no longer decay with superchunk installed" (closed 2026-09-23): reported on an old NeoForge build (0.3.0); closed as "Solved!" with no cause in the thread that was read (WebFetch, two pages). Leaves Be Gone is installed in the pack (`leaf-decay`): whether this applies to the Forge 1.20.1 build is not known (not tested).
- #42 (open): question on cubic chunks, no reply. Not a bug report.

Heavy: no performance report read in the issue list. The author's notes mention the GPU and memory cases, off by default (issue #39 reply, Claimed).

Conflicting: Harium, Solix, ModernFix, FerriteCore and Structure Layout Optimizer (section 7). Not issues in the tracker; from the Mixin scan.

Complicated: 58 keys in `superchunk.properties`, with documented descriptions, and the mod writes the Lithium and C2ME files too (Measured).

Game balance: none reported.

## 9. Checks

`Func ✓ · Future ✓ · DL ~ (CurseForge only: 32,785 mod downloads, file 83, on 2026-12-07; no Modrinth project) · Build ✓ (jar and mods.toml read, not run; Forge 47.4.28 in range) · Conf ✓ (151 installed jars with Mixins scanned; 196 installed)`

## 10. Not checked

- Not run: no game, no dedicated server, no Mixin apply. Every "conflict" is the scan result, and every "works" is a reading.
- The overlap script compares names as written. SRG names (`m_xxxxx_`) in one mod and Mojmap names in another are not matched, so some overlaps are missed. Checked by hand: Fast Noise (section 7). Not checked by hand for: other SRG/Mojmap pairs.
- The Overwrite and Redirect winners at apply time (which Mixin overwrite wins, whether Mixin skips or fails) are not run; the author's notes say "skips" for overwrites and "Critical injection failure" for a Redirect (both Claimed).
- The C2ME default values behind `c2me.*` `default` (for example `c2me.noTickViewDistance.enabled`), the ScalableLux and Solix config files, and whether Solix reads any file that SuperChunk writes (`scalablelux.properties`) were not read.
- GitHub `gh` API was not authorised (403). The issue list and issue texts come from WebFetch, a summarising fetch: check the numbers and wording before quoting them.
- CurseForge website (Cloudflare) not read; the CurseForge API was used for numbers and files.
- The licence of each bundled library (RxJava, jctools, LWJGL, MixinExtras, asyncutil, exp4j, reactive-streams) was not read from their own licence files. The NOTICE of the jar gives the licences of C2ME, FlowSched, VMP (MIT) and Lithium, ScalableLux, Noisium (LGPL). The NOTICE is the NeoForge text (Measured); the MIT and LGPL attributions in it are as the author writes them (Claimed).
- The LGPL-3.0 redistribution duty (the pack distributes the jar; source must be available for the combined work): the matching source is commit `d003a51` on `forge-1.20.1` (inference from the matched Mixin configs). Whether the pack needs a source link or notice is for the researcher (not a legal opinion).
- Fast-travel effect on chunk arrival: no measurement; the mechanism is read from the code only.
- The pack's own `config/superchunk.properties` and `config/lithium.properties` do not exist (Measured: the folder has no such file), so any shipped file would be the first.
- The `forge-1.20.1` branch README says "at parity with 0.6.1"; the branch is at 0.7.0 with 36 commits since. The 0.7.0 build was not downloaded (it is not released on CurseForge).
- The GPU path (off by default) and the OpenCL offload: not read in depth; only its default and its seams were read.
