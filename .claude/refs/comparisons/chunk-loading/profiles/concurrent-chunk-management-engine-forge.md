# Profile: Concurrent Chunk Management Engine - Forge (C2ME Forge port)

Topic: chunk-loading. Slug: `concurrent-chunk-management-engine-forge`. Profiled 2026-12-07 by mod-profiler (Steps 2 and 3, one candidate). Facts only: no ranking, no recommendation, nothing added, removed or updated.

Evidence (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/c2me/` (the jar in `jar/`, the Mixin scan `cand.tsv`, the overlap `overlap.md`, the upstream clone `src-upstream/c2me` at `ver/1.20.1` 9519f81 (2026-05-22), and the clone `src-c2mef/c2meF` at 588682494 (2025-09-13)).

Stopper: none. The file loads on Forge 1.20.1 (`mods.toml`: Minecraft `[1.20.1,1.21)`, Forge `[47,)`; the pack has Forge 47.4.28). Not run in the game.

Correction to the candidate row: `candidates.md` gives the file as `release`. The CurseForge API gives `releaseType` 2 for this file. On the same API, Chunk Sending's Forge file gives 1, so 1 is release and 2 is beta. The listing's "release" was wrong, and the file is a beta by the platform's enum (Claimed for the enum meaning, Measured for the value).

## 1. Identity

- Name: Concurrent Chunk Management Engine - Forge (`displayName` in `mods.toml`: "Concurrent Chunk Management Engine (Forge)"). Modid `c2meforge`, plus a second `[[mods]]` entry with modid `c2me` in the same jar (see section 6).
- Slug: `concurrent-chunk-management-engine-forge`. Kind: mod.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/concurrent-chunk-management-engine-forge (project 1610389, author Makki132 per the API). Measured through the API.
- Modrinth: none for this project. The Modrinth project `c2mef` (https://modrinth.com/mod/c2mef, "Concurrent Chunk Management Engine for Forge", repository `sj-hub9796/c2meF`) is a different project, see section 7.
- Repository: none listed (`links.sourceUrl` is null on CurseForge). The port's source was not found in a public repository (Claimed: a search found none; the search named `YatopiaMC/C2ME-forge`, which is a separate project, not checked).
- Upstream: the original C2ME Fabric, https://github.com/RelativityMC/C2ME-fabric (MIT; `ver/1.20.1` read, shallow clone). The jar's `mods.toml` names "RelativityMC, ishland (Fabric); Forge port" as authors and "Unofficial Forge port of C2ME" as the description (Measured by reading the jar).
- Official site: none listed (CurseForge `websiteUrl` is the CurseForge page). Wiki: none (`wikiUrl` null).
- Other links in the jar: `issueTrackerURL` = https://discord.gg/s7BYs6Njj5 (a Discord invite, not an issue list). License: MIT (`mods.toml`).
- Listing summary (CurseForge API, Claimed): "This is a ported version of C2ME Fabric to Forge." A search snippet of the CurseForge page calls it a community port that the original C2ME team did not make or endorse (Claimed, search snippet only; the page itself was not read).

## 2. Release

- Newest file for 1.20.1 on Forge: `c2meforge-0.2.0-forge.9.9.6-all.jar`, CurseForge file 9387498 (Measured, API).
- Date: 2026-10-31T18:59:17Z (API `fileDate`). Release type: CurseForge `releaseType` 2 (beta by the enum; see the correction above).
- Size: 1,400,830 bytes.
- Hashes (the jar read, Measured): sha1 `29ad8a207749081458221e7d97b1201c2181d62d`, md5 `ae16b1734cca337e7803d293288a5603`, sha256 `e73681883b2c867049800f8b2f7bdcbbbda6c9a44eb5e165c0513914364abfc6`. The sha1 and md5 match the API's CurseForge hashes. Not on Modrinth, so no Modrinth hash.
- `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, `license="MIT"`. Mod `c2meforge`, version `0.2.0-forge.9.9.6`. Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1,1.21)` mandatory, both `side="BOTH"`. No other dependency. Mod `c2me` is a compatibility alias (its text: "Not a separate mod - this is the same jar").
- The jar's Manifest and `c2me-build.properties` agree: version `0.2.0-forge.9.9.6`, build stamp 2026-10-31T19:38:21.
- Bundled Jar-in-Jar (Measured, `META-INF/jarjar/metadata.json`): mixinextras-forge 0.3.6, asyncutil 0.1.0, threadly 7.0, exp4j 0.4.8. So no separate library to install.
- Loads on Forge 1.20.1: yes by `mods.toml` (not run).

## 3. Downloads and future

- CurseForge downloads: 556,077 for the project, read 2026-12-07 through the API (`downloadCount`). Downloads of the newest file: 38,784. Older builds have more: 9.9.3 has 133,437 and 9.4 has 10,053 (Measured, API).
- Modrinth downloads: none for this project. The Modrinth `c2mef` project has 420,489 downloads on 2026-12-07 (Measured, Modrinth API), but it is another project (section 7). Not added to this profile's count.
- Files for 1.20.1 on Forge: 21 builds, from `0.2.0-forge.1` (2026-07-14) to 9.9.6 (2026-10-31) (Measured, API). Twelve of them came between 2026-09-14 and 2026-10-31; none in the 37 days to 2026-12-07.
- Last release: 2026-10-31. CurseForge `dateModified` 2026-11-13 (Measured). The API has no changelog text.
- Last commit: not checkable. No repository is listed, and the port's source is not public. The upstream `ver/1.20.1` last commit is 2026-05-22 (`fix: GHA again`, read by `git ls-remote` and a shallow clone). That is the original C2ME's date, not the port's (Measured).
- Open and recent issues: not checked. There is no public issue list. CurseForge comments are not reachable through the API and the CurseForge website is blocked from this session.
- Direction the author states: Claimed, none found in the listing beyond the summary. The jar has no changelog.
- Maintainer activity from the file history: a build every few days in Sept and Oct 2026, then none (Measured, dates above).

## 4. Function

What it is for (Claimed, the description, read in the jar): "Improves chunk generation, I/O and loading performance via multi-core parallelism."

What it does, from the jar's Mixin configs and module code (Measured by reading the class and mixin names and the upstream source of the same modules, which the port's jar matches by name; the port's bytecode was read only for the defaults named below):

- Layer: the server side of chunks. It does not change the client renderer, the Distant Horizons LOD generator, or the batch pregeneration of a tool.
- Worldgen threading (`threading.worldgen`, `fixes.worldgen.threading_issues`, `opts.worldgen.*`): chunk generation runs on a pool of worker threads (`GlobalExecutors`, "C2ME worker #n" threads, `Executors.newFixedThreadPool`). Features and decorations can run in parallel (`threadedWorldGen.allowThreadedFeatures`). The noise, aquifer and surface code is reworked (`opts.allocs`, `opts.worldgen.cellproof`, `opts.worldgen.vanilla`, `opts.worldgen.surface`, `opts.math`). Structure weight and the Beardifier are changed (`opts.worldgen.vanilla` `structure_weight`).
- Chunk I/O (`threading.chunkio`, `opts.chunkio`, `rewrites.chunkio`, `rewrites.chunk_serializer`, `fixes.chunkio`): region reads and writes move to threads. A chunk-data cache holds NBT until it is written. The serializer rewrite is experimental and off by default (section 5).
- Lighting (`threading.lighting`): light updates run on a separate thread pool, unless the `lightbench` mod is loaded (Measured, the module's `enabled` expression).
- Scheduling and chunk access (`opts.scheduling`, `opts.chunk_access`, `notickvd`): chunk tasks run in the middle of a server tick (`midTickChunkTasksInterval`), an async chunk request no longer blocks the server thread (`opts.chunk_access`, the `ServerChunkCache.getChunk` Inject), and chunks outside the simulation distance load without ticking (`notickvd`).
- Fixes for vanilla threading bugs (`fixes.general.*`, `fixes.worldgen.*`): deadlock and threading fixes, and a check that stops the game on off-thread world random use (`fixes.enforceSafeWorldRandomAccess`, default true; section 5).
- Port additions that are not in upstream 1.20.1 (Measured: no `twilight` string in the upstream sources, and the module directory names of the jar are the upstream ones plus `compat`): `c2me-compat-twilightforest` (`TFCavesCarver` Inject and two `MinotaurMaze`/`HedgeMaze`/`DarkTower` WrapOperation hooks, `required: false`, applies only when `twilightforest` is loaded: `TwilightForestCompatMixinPlugin` checks the Forge `LoadingModList`), `c2me-compat-chunky` and `c2me-compat-lostcities` (not installed here).
- Mixin count: 29 Mixin configs, 180 Mixin classes, 639 Mixin rows (`cand.tsv`): 241 CLASS rows, 85 Redirect, 42 Overwrite, 150 Inject, 65 Accessor, 29 Invoker, 12 WrapOperation, 9 ModifyArg, 2 ModifyConstant, 2 ModifyReturnValue, 2 ModifyVariable.
- Name overlap with the upstream and with the Modrinth `c2mef` source (Measured by names only): 117 of the jar's 180 Mixin class names exist in both the upstream `ver/1.20.1` tree and the `c2meF` tree (both trees have the same 117). 63 Mixin class names exist in neither. The jar is therefore the same base as the upstream 1.20.1 with 63 new or Forge-specific Mixin classes and the port's compat modules. The name match does not show the code is the same.
- Config: one file `config/c2me.toml`, created by the mod at launch (`ConfigSystem` reads the config directory, Measured in the jar). It has a `version` key (upstream: 3) and resets the file on a version mismatch (upstream behaviour, Claimed for the port).

What it does not do or cannot do (Measured by reading and Claimed where marked):
- It does not change the vanilla ticket or view-distance rules. No module in the jar changes the distance that tickets are created at: the `notickvd` ticket changes only what is ticked (Measured by name and the Mixin targets; the behaviour not run).
- It does not prefetch. No module of the jar requests chunks ahead of a player (Measured by module names; inference that none does).
- It does not change chunk sending to the client. No module of the jar is named for the send path (Measured by names; the candidate "Chunk Sending" is a separate mod).
- It does not pregenerate: no batch tool in the jar (Measured by names).
- It has no keybinding and no GUI of its own. The jar contains no `KeyMapping` class and no `registerKeyBinding` (Measured, constant-pool search). The only client-side Mixins are `c2me-client-uncapvd` (targets `me.jellysquid.mods.sodium.client.gui.SodiumGameOptionPages` and the `net.caffeinemc` class, `@Pseudo`, so an absent target is skipped; Embeddium 0.3.31 has the first and not the second class, Measured) and `c2me-splash` (the `SplashManager` class, by name).

How it works (Measured by the upstream source of the same modules and by the jar's class names): worldgen requests go to the worker pool, the server thread waits on a future instead of running the generator, and the modules each replace one step. The effect is throughput: more chunks are finished per second when generation is the bottleneck. It does not reduce the number of chunks a player needs, and it does not change the order in which the server asks for them.

Where the description and the source disagree: the description says "chunk generation, I/O and loading", and the module list covers those plus lighting and tick scheduling. The jar's `mods.toml` says "Unofficial Forge port", the CurseForge summary says "ported version of C2ME Fabric to Forge". No disagreement on function was found.

Category: performance, add-on (CurseForge categories: Performance, Addons; Measured, API).

## 5. Defaults

Config file: `config/c2me.toml`. Created by the mod at first launch. Nothing is shipped in the pack (no `config/c2me.toml`, no `defaultoptions` file). Default values read from the upstream source of the same keys (the port's jar has the same key names; its bytecode defaults were read only for the switches marked "port"):

- `globalExecutorParallelism` (worker threads): from the expression `defaultGlobalExecutorParallelismExpression`. The port's expression (Measured: the constant pool of `com/ishland/c2me/base/ModuleEntryPoint.class`, which differs from the upstream expression):
  `max(1, min( if(max(0, 9 - cpus), cpus, cpus*0.85 - if(is_client,1,0)), if(is_j9vm, (mem_gb - if(is_client,1.0,0.6))/0.35, (mem_gb - if(is_client,1.5,1.0))/0.6) ))`, cast to an integer. `cpus` is the logical processor count, `mem_gb` the maximum heap in GiB, `is_client` 1 on the client. Not shipped: it is hardware dependent.
  - Worked values on HotSpot (Java 17, G1; computed from the expression, not run): the client with Prism's default heap of 4096 MiB (about 4.0 GiB) gives `(4.0 - 1.5) / 0.6` = 4.17, so 4 workers on any core count up to about 16 (4 with 8, 12 or 16 cores). The client with 8 GiB gives 10.8 for the heap term: 8 workers on 8 cores, 9 on 12 cores. A server with 4 GiB gives `(4 - 1)/0.6` = 5, so 5 workers on 8 cores. A server with 2 GiB gives 1.
  - The heap term limits the pool on the client at Prism's default, not the core count. Hardware-dependent, so this pack ships no value (the rule of `CLAUDE.md`).
  - The start-up log line (Measured, the class string): "[C2ME-Forge] worldgen workers: {} on {} logical processors (globalExecutorParallelism in c2me.toml overrides)". The count of the log is the measure to read on a real launch.
- `threadedWorldGen.enabled`: on when the pool has 3 or more workers (upstream `globalExecutorParallelism >= 3`; the key is in the port's jar). At 2 workers or fewer it is off.
- `threadedWorldGen.allowThreadedFeatures`, `reduceLockRadius`, `asyncScheduling`: `true` (upstream).
- `ioSystem.async` (threaded chunk I/O): `true` (upstream; key in the port's jar).
- `ioSystem.replaceImpl` (optimised I/O implementation): on when the pool has 2 or more workers (upstream).
- `ioSystem.gcFreeChunkSerializer` (experimental chunk serializer that "replaces the way your chunks are saved"): `false` (upstream). Off, so the save format is unchanged.
- `ioSystem.chunkStreamVersion`: `-1`, the vanilla default (upstream). The compression of the region files is unchanged.
- `ioSystem.chunkDataCacheSoftLimit` 8192, `ioSystem.chunkDataCacheLimit` 32678 (upstream, entries not bytes; the key names are in the port's jar; the size in bytes was not measured).
- `generalOptimizations.midTickChunkTasksInterval`: `100000` ns, `-1` disables (upstream; key in the port's jar).
- `noTickViewDistance.enabled`: `true` (upstream; key in the port's jar). `noTickViewDistance.maxConcurrentChunkLoads`: the pool size plus 1 (upstream).
- `fixes.enforceSafeWorldRandomAccess`: `true`, the port's jar has the key; the upstream default is `true` and "fail hard" (the game stops with the crash "Accessing LegacyRandomSource from multiple threads"). Port default read only from upstream.
- `generalOptimizations.optimizeAsyncChunkRequest` (upstream default `true`): the key is NOT found in the port's jar (not in the constant pool), so the port may have removed or renamed it. Not resolved.
- `clientSideConfig.modifyMaxVDConfig.enabled` (upstream default `true`): not found in the port's jar either. Not resolved.

Is the main feature on by default: yes. The worldgen pool, the threaded I/O, the lighting pool and the no-tick ring are on at the defaults, with the pool-size conditions above (Measured by the `enabled` expressions and the upstream defaults).

Key bindings: none (section 4). The rule of `.claude/refs/notes.md` line 11 does not apply: nothing to check.

Config to ship: none. If a value must be fixed for the pack, it goes in `config/c2me.toml` (the mod creates it at launch, so `extra/config/` would be skipped by Default Options: `CLAUDE.md`, Rules). Never ship a per-machine `globalExecutorParallelism`.

## 6. Dependencies and side

- Required mods: Forge (`[47,)`, installed 47.4.28, in range) and Minecraft (`[1.20.1,1.21)`, in range). No mod is required (Measured, `mods.toml`).
- Optional mods named by the jar (Measured): none in `mods.toml`. The compat modules name Twilight Forest (installed), Chunky (not installed) and Lost Cities (not installed).
- Jar-in-Jar: mixinextras-forge 0.3.6, asyncutil 0.1.0, threadly 7.0, exp4j 0.4.8 (section 2). MixinExtras here is a second copy of the one Create and Punchy! Moves carry. Not checked whether the copies differ (the Mixin scan and the `installed` jars were not compared on this point; Create and Punchy! Moves' copies are inside their own jars).
- Side: `both`. `mods.toml` has no `clientSideOnly` and the dependency sides are `BOTH` (Measured). The server modules (worldgen, I/O, lighting, scheduling) are in the common Mixin configs, and the client-only Mixins are in the `client` array of `c2me-client-uncapvd` (Measured) and the splash config (`c2me-splash`, its target `SplashManager` by name). Inference: the mod runs on a dedicated server and on the integrated server of a singleplayer world, which is the same jar.
- Metafile: `side = "both"` is the right value for the pack (not checked against the metafile, which does not exist yet).
- Forge 1.20.1 build: yes (section 2).

## 7. Conflicts with the installed mods

Same function among the installed mods (Measured by the installed index `installed-mixins.tsv` and the mod slugs):
- None of the installed mods is a C2ME fork or a chunk generation engine. The installed mods with a related function are:
  - Fast Noise (`zfastnoise`): noise population in `NoiseBasedChunkGenerator` (Redirect on `populateBiomes` and `fillFromNoise`, WrapMethod on `populateNoise`). Same class as the port's worldgen noise rework. See the Mixin table below.
  - Turbo for Distant Horizons 1.6.0 (`dhturbo`): draws the distant ring from the noise, and its `exact_radius` 16 runs the real generator in the background in singleplayer (`.claude/refs/settings.md`, Turbo section). It shares the generator with the port but no method by name.
  - Distant Horizons 3.3.3: generates distant LODs. Its own generation threads are in section 7 below.
  - ModernFix 5.27.91: `perf.worldgen_allocation` (`MaterialRuleList`, `SurfaceRules`) and `bugfix.chunk_deadlock`, and its own `mixin.perf.*` allocation fixes. Same methods as the port's `opts.allocs` and `fixes.general.deadlock`. Section 7 below.
  - Harium 2.0: `alloc.nbt` (`NbtCompoundMixin`) and the chunk and tick Mixins of Lithium (`mixin.chunk`, `mixin.alloc.chunk_ticking`). Same classes as the port, and the NBT `CompoundTag` overlap is a hard conflict (section 7 below).
  - Structure Layout Optimizer, FerriteCore, Async Locator, Architectury API: not a chunk engine; Architectury API is a dependency of Load My Chunks (a separate candidate).
- Options the installed mods already ship that do part of the same job: ModernFix `mixin.perf.remove_spawn_chunks` (`config/modernfix-mixins.properties`, `settings.md`), Harium's Lithium options (`mixin.alloc.nbt`, `mixin.chunk`, default on; no `config/lithium.properties` shipped), Turbo's `exact_radius` (`settings.md`). None of them is a thread pool for chunk generation.

Mixin scan (names as written, `mixin_scan.py` and `mixin_overlap.py` from `.claude/refs/comparisons/chunk-loading/scripts/`): the index `installed-mixins.tsv` holds 11,274 rows from 152 of the 196 installed mod folders (the other folders have no Mixin row: resource packs, shader packs, libraries without Mixins, or a jar with no Mixin). The overlap file is `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/c2me/overlap.md`.

- Same class and method as an installed Mixin: 111 pairs. Hard-conflict candidates (the project rule: the same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a method another mod hooks): 6. Each is listed below with the installed mod, its kind and whether it is active by default (read from the installed defaults, Measured):

  | # | Port hook (class, method, kind) | Installed mod (kind) | Active by default? |
  |---|---|---|---|
  | 1 | `ChunkMap.protoChunkToFullChunk`, Redirect of `CompletableFuture.thenApplyAsync` (`fixes.general.deadlock` `MixinChunkMap`) | ModernFix `ChunkMapLoadMixin` (Redirect, same call) | ModernFix `disableIfModPresent("mixin.bugfix.chunk_deadlock", "c2me", "dimthread")` (Measured, `ModernFixEarlyConfig` bytecode): the mixin is off when `c2me` is loaded. The port's alias `c2me` makes that true (inference: `ModernFixPlatformHooks.modPresent` was not read for Forge). So expected off. |
  | 2 | `CompoundTag.<init>()`, Redirect of `Maps.newHashMap()` (`opts.allocs`, `MixinNbtCompound`) | Harium `NbtCompoundMixin` (Redirect, same call) | Yes: `mixin.alloc.nbt=true` in `assets/harium/harium-mixin-config-default.properties` (Measured), and no override in `config/`. Active. |
  | 3 | `CompoundTag` SRG `m_6426_`, `@Overwrite` (`MixinNbtCompound`) | Harium `NbtCompoundMixin` (Overwrite, same SRG name `m_6426_`) | Yes, as row 2. Mojmap name not resolved, so the same method is inferred from the same SRG name. Active. |
  | 4 | `MaterialRuleList` SRG `m_207387_`, `@Overwrite` (`MixinChainedBlockSource`) | ModernFix `MaterialRuleListMixin` (Overwrite) | Not in ModernFix's default-override table (Measured): on by default (inference). Active. |
  | 5 | `SurfaceRules$Context` SRG `m_189576_`, `@Overwrite` (`MixinMaterialRuleContext`) | ModernFix `SurfaceRulesContextMixin` (Overwrite) | As row 4. Active. |
  | 6 | `SurfaceRules$SequenceRule` SRG `m_183550_`, `@Overwrite` (`MixinMaterialRulesSequenceBlockStateRule`) | ModernFix `SequenceRuleMixin` (Overwrite) | As row 4. Active. |

  So 6 by the rule, of which 5 are active by reading the defaults and 1 is expected to be switched off by ModernFix when `c2me` is present. Rows 4 to 6 are the port's `opts.allocs` and ModernFix's `worldgen_allocation` replacing the same vanilla methods: two `@Overwrite`s on one method conflict at load. Not run; what Mixin does on that conflict was not read.
- Other same-method pairs (not hard by the rule, shared methods): ModernFix Inject, WrapOperation and ModifyArg on `ChunkMap` (tick, processUnloads, schedule, scheduleChunkGeneration, prepareAccessibleChunk), `ServerChunkCache` (getChunk, tick, tickChunks) and `ChunkAccess`/`ChunkSerializer`; Harium Inject and Redirect on `ServerChunkCache` (`tickChunks`, `tick`), `WorldGenRegion` and `SectionStorage`; `ChunkSerializer` read/write with Architectury API, Data Anchor, Leaves Be Gone, Solix and Vanilla Backport (Injects and Redirects on the same methods); `NoiseChunk` and `NoiseBasedChunkGenerator` with Irons Spells 'n Spellbooks (Inject, Redirect, WrapOperation); `Beardifier.compute` with Yung's API; `ChunkMap.save` with Distant Horizons (Inject); `StructureTemplate$Palette.<init>` with Turbo (Inject); `Options.<init>` with BetterF3 (Inject); `Level.setBlock` and `markAndNotifyBlock` with Bedrockoid and Harium (ModifyArg/Inject); `Entity.setRemoved` with Vanilla Backport; `MinecraftServer.saveAllChunks` and `stopServer` with FastQuit (Inject, WrapWithCondition); `ServerLevel.tickBlock` with Leaves Be Gone; `ServerLevel.<init>` with Ad Astra, Harium and ModernFix. Shared, not conflicting by name: they need a test in a launch.

Named cases the brief asked for (Measured by the index rows):
- Fast Noise (`zfastnoise`, 1 Mixin class, 4 hook rows on `NoiseBasedChunkGenerator`): `populateBiomes` (SRG `m_224291_`, Redirect, `zenxarch$populateBiomes`), `fillFromNoise` (`m_213974_`, two Redirects, `zenxarch$cancelLock`, `zenxarch$cancelAdd`), `populateNoise` (`m_224324_`, WrapMethod). The port's hooks on the same class are `doFill` (`m_224284_`, Overwrite, `opts.worldgen.cellproof`, the java method has the descriptor `(Blender, StructureManager, RandomState, ChunkAccess, int, int)` and the lambda `lambda$doFill$0`, so the name is `doFill` by its descriptor) and `createFluidPicker` (`m_247703_`, static Overwrite, `opts.worldgen.vanilla`), plus `threading` Mixins on the class. By method name: no overlap with Fast Noise. By call path: `doFill` is an Overwrite, so it replaces the body that Fast Noise's `populateNoise` WrapMethod expects to be called from. Whether the body still calls `populateNoise` was not checked (not read), so this is unverified. Both are noise population on the same generator (the same reason `notes.md` gives for Noisiumed).
- Turbo (`dhturbo`, 1 row): `StructureTemplate$Palette.<init>` Inject (the port's `opts.allocs` or `threading` hooks the same class, not the same method by name; the Turbo row is Inject). Not hard.
- Distant Horizons 3.3.3 (1 row): `ChunkMap.save` Inject. Not hard. DH's own C2ME path is in section 7 below.
- ModernFix (section above): rows 1, 4, 5, 6 are hard; row 1 expected off.
- Structure and worldgen mods (no hard conflict by name): Twilight Forest (no row on the port's worldgen classes; the port's compat hooks TF's `TFCavesCarver` and the maze components, which TF does not hook itself, so no overlap by name), Deeper and Darker (no row on the same classes), Terramity (no row), End Remastered (`endrem`, no row), L_Enders Cataclysm (hooks `Beardifier`, `GeodeFeature`, `OreFeature`, `StructureTemplate`, `WorldGenRegion`; the port hooks `Beardifier` in its `structure_weight` mixin: same class, not the same method), Ice and Fire CE (`WorldGenRegion`), Uranus (`ChunkStatus`, 1 row; the port's `MixinChunkStatus` Overwrites `m_280308_`, and `overlap.md` lists no same-method pair, so no shared method by name), Goety and Touhou Little Maid (`StructureTemplate`, shared class only), Structure Layout Optimizer (`StructureTemplate`, shared class only). None of these is hard by name.

Thread-safety hazard with the installed worldgen mods (the port's behaviour, Measured by the port's code and config keys; no mod was run):
- The worldgen pool runs chunk generation off the server thread. A mod that keeps shared state in a feature, structure or biome code path, and that runs in the same generator, can race. The port's `fixes.enforceSafeWorldRandomAccess` (default true) stops the game with a crash when off-thread code uses the world random source. So a mod's worldgen code that uses the world random source on a worker is a crash, not a silent race, with the default.
- The port's threaded-worldgen module (`threadedWorldGen`) also runs features in parallel (`allowThreadedFeatures`). Mods with global caches in feature code are the risk. Installed worldgen mods were not read for that (the installed mod code was not decompiled: the brief rule).
- Twilight Forest: the port adds a compat module (`c2me-compat-twilightforest`, section 4) that only applies when `twilightforest` is loaded (`TwilightForestCompatMixinPlugin`). So the port has an own patch for TF's cave carver and maze components. Whether it covers every TF generation path was not checked. The Modrinth `c2mef` note (notes.md 219-220: "Twilight Forest needs a separate thread-safety fork") is not re-read here: the `c2meF` source tree has no `twilight` string (Measured by search).
- Deeper and Darker, Terramity, End Remastered: no compat in the port, no installed-index hook on the same classes that the port's worldgen Mixins touch, so the hazard is only what their code does, not checked.

Relation to the other C2ME builds (Measured, by names and by the clones):
- The original C2ME Fabric (`RelativityMC/C2ME-fabric`, branch `ver/1.20.1`, 9519f81, 2026-05-22): the source for the 117 shared Mixin class names. No TF, Chunky or Lost Cities compat in it. The port's module directory names are the upstream's, its jar has 63 Mixin classes not in upstream (section 4).
- The Modrinth `c2mef` (repository `sj-hub9796/c2meF`, commit 588682494, 2025-09-13, message "0.2.0+alpha.12"; Modrinth 0.2.0+alpha.12 on 2025-09-13, 411,751 downloads on that version and 420,489 on the project, Measured, Modrinth API): its source has the same 117 Mixin class names as upstream, and no compat module. The port is newer (9.9.6, 2026-10-31), so the relation is inference: the port is built on the same 1.20.1 base, but whether it descends from `c2meF` was not established.
- The two Forge builds are different projects (different author, different file, different download counts, and the CurseForge project has no Modrinth link).

Distant Horizons and Turbo (Measured by the DH 3.3.3 and Turbo 1.6.0 jars and the port's mods.toml):
- DH detects C2ME by `IModChecker.isModLoaded("c2me")` in `ChunkFileReader` and `ChunkFileReader_forge` (bytecode: `ldc "c2me"`). The port's alias `[[mods]] modId="c2me"` makes that check true, so DH takes its "C2ME detected" chunk-reading path. The port's `mods.toml` comment says this is the intent. The path's behaviour was not run.
- DH's C2ME accessor (`IC2meAccessor`) is bound in `FabricMain` only (Measured: the only class that references it besides `DhInternalServerGenerator`, `AbstractModInitializer` and the accessor interface). `ForgeMain` has no C2ME binding. Inference: on Forge the accessor is `null`, so `DhInternalServerGenerator` takes its "C2ME missing, DH is set to use MC's internal server" path (the warning string, bytecode), and the C2ME-specific calls are skipped (the `ifnull` checks in `AbstractModInitializer`). So the alias helps the chunk-reading path, and the server-generation path stays vanilla on Forge. Not run.
- DH's client init counts the live threads named `c2me-worker` or containing `c2me` (bytecode, `AbstractModInitializer`) and logs the logical processor count with them. The port names its workers "C2ME worker #n" (one string in the jar), which lowercase to a name containing `c2me`, so the count sees them (inference from the strings).
- Turbo: no C2ME reference in its jar (Measured, the `c2me` search). Turbo's exact pass (`exact_radius` 16, singleplayer) calls the integrated server's real generator, so it would run on the port's worker pool when C2ME is loaded (inference).
- DH's own threads and the `issues.md` line 477 record (`by design`): DH uses half the cores, Turbo two thirds, Embeddium its builders, and together they exceed the core count. The port adds its own pool (`globalExecutorParallelism`, section 5), which is four workers at Prism's default 4 GiB heap. So the port adds a fourth generator pool that competes for the same cores. This is an inference from the numbers (not measured): the port adds to a load that `issues.md` already records as above the core count.

Other installed mods that touch the same chunk code and are on the same side (Measured by the index): ModernFix (`chunk_deadlock` and `nbt_memory_usage` are switched off by the `c2me` check, section 7 row 1); Harium's `alloc.nbt` (row 2 and 3, active).

Overlap with Fast Noise, Turbo, DH and ModernFix in one line: Fast Noise 0 same-method pairs (1 class shared, and an unverified Overwrite interaction on `doFill`), Turbo 1 non-hard pair, DH 1 non-hard pair, ModernFix 4 hard rows (1 expected off).

## 8. Issues

No public issue tracker or repository exists for the port, so no issue numbers can be cited. Known negative points from the files and the code, under the headings that apply:

- Compatibility: the `c2me` alias changes how two installed mods behave (ModernFix turns off `mixin.bugfix.chunk_deadlock` and `mixin.perf.nbt_memory_usage`, DH takes its C2ME chunk-reading path). Both are read from the jars (Measured) and their effects were not run. Source: jar (`mods.toml` alias comment; `ModernFixEarlyConfig`).
- Conflicting: 6 hard-conflict rows by the project rule with Harium (2) and ModernFix (4), section 7. Five are active by reading the defaults. Source: `overlap.md`.
- Bugs: none found in a tracker, because none is public. In the code: the `fixes.enforceSafeWorldRandomAccess` default `true` crashes the game when a mod uses the world random source off-thread (upstream default, the port's key present). Not run.
- Heavy: the worker pool is 4 threads at Prism's default heap on the client, and it is added to DH's and Turbo's threads (section 7). Computed from the expression, not measured. The chunk-data cache holds up to 32678 entries (upstream default) before writes are forced: the size in memory is not measured.
- Complicated: 25 modules with their own switches (`enabled` expressions), a Java expression for the default thread count, and a `c2me.toml` of about 20 keys. The keys `generalOptimizations.optimizeAsyncChunkRequest` and `clientSideConfig.modifyMaxVDConfig.enabled` of upstream are not in the port's jar (section 5).
- Game balance: none found. The mod changes timing, not rules; that the worldgen output is unchanged is inference from the design, not measured (the description, "improves chunk generation, I/O and loading performance", is Claimed). Not verified: the `structure_weight` and `Beardifier` Mixins touch the worldgen output path, so the seed parity of worldgen should be checked by a run (the pack's `structure-layout-optimizer` notes say seed parity matters).

## 9. Checks

`Func` ✓ (read from the jar's `mods.toml`, Mixin configs and class names, and the upstream source of the same modules; not run) · `Future` ~ (CurseForge dates and build history read; no repository, no issue list, no commit history of the port) · `DL` ~ (CurseForge only: 556,077 project, 38,784 newest file; the Modrinth `c2mef` is another project) · `Build` ✓ (1.20.1 Forge jar: `mods.toml` `[1.20.1,1.21)` and `[47,)`, hashes match the API; side `both`; no required dependency; Jar-in-Jar carried) · `Conf` ~ (name-level scan of 152 installed mod folders with Mixin rows, out of 196 installed: 6 hard rows, 111 same-method pairs; the worldgen overlap read by hand, not run).

## 10. Not checked

- Not run: no game, no server, no timing. The thread count, the speed-up, the crash path of `enforceSafeWorldRandomAccess`, the DH path and the Mixin conflict outcomes are all from reading.
- Port source: none public. The port's own defaults were read from the upstream `ver/1.20.1` source (same key names in the jar), except the expression (read from the jar's bytecode) and the `enabled` switches of the modules (read from the upstream source, the port's bytecode not read per module).
- CurseForge comments, the CurseForge page text and the port's issues: the CurseForge website is blocked here and the API has no comment or issue endpoint. The Discord tracker named in `mods.toml` was not joined.
- Mojmap names of the SRG methods `m_6426_`, `m_207387_`, `m_189576_`, `m_183550_`, `m_224291_`, `m_213974_`, `m_224324_` and `m_224284_` were not resolved from a mapping file; the names were matched as written, and `doFill` is named by its descriptor and lambda.
- The ModernFix `modPresent` implementation for Forge (`ModernFixPlatformHooks`) was not read, so row 1 is inferred to be off.
- Installed mod code was not read for thread safety (the brief's rule: no decompiling of the installed jars). The worldgen hazard in section 7 is a risk, not a measurement.
- The Mixin `Overwrite` conflict behaviour of Mixin itself (which of two `@Overwrite`s wins, or whether the load fails) was not read.
- DH's `ModAccessorInjector` null path and the Forge side of DH's C2ME calls were read as bytecode only.
- The MixinExtras copy in the port's jar was not compared with the copies in Create and Punchy! Moves.
- Turbo's and Fast Noise's own options were not changed or measured; they are in `.claude/refs/settings.md`.
- The Modrinth `c2mef`'s Twilight Forest claim in `notes.md` was not re-verified: its source has no TF reference, but the claim may refer to a different file.
