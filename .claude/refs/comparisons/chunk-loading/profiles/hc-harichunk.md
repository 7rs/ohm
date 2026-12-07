# Profile: HC: HariChunk (hc-harichunk)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Facts only; no ranking, no recommendation.

No stopper. The newest 1.20.1 Forge file loads by its `mods.toml` (loader `javafml`, `loaderVersion = "[47,)"`, Minecraft `[1.20.1,1.21)`, Forge `[47,)`). Not run in the game.

Labels: Measured (API or hash), Measured by reading (jar bytecode, `mods.toml`, Mixin rows), Claimed (listing or description), inference.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/hc-harichunk/` (jar, extracted sub-jars under `nested/`, `cand.tsv` the candidate Mixin rows, `overlap.md` the script output).

## 1. Identity

- Name: HC: HariChunk. Slug: `hc-harichunk`. Kind: mod (Forge 1.20.1, Java 17 per the CurseForge description, Claimed).
- Modrinth: none (search and slug check, see `candidates.md`). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/hc-harichunk (project 1416801). Measured (API).
- Repository (from the CurseForge project): https://github.com/JustHari01/HariChunk-Forge. Not readable from this session: `gh` answers 403 ("GitHub access to this repository is not enabled for this session") and a shallow clone was refused (no credentials). WebFetch of the URL answered 404. So no source beyond the jar.
- The jar's `mods.toml` `displayURL` is https://github.com/JustHari01/HariChunk (a different path). Measured by reading.
- Official site or wiki: none (CurseForge `wikiUrl` empty, `issuesUrl` empty). Measured (API).
- Author on CurseForge: Hari_Porter. Jar authors: HariMT, RelativityMC, ishland, sjhub. Credits: "Based on C2ME by RelativityMC and ishland; Forge port work by sjhub." Measured by reading (`mods.toml`), Claimed (CurseForge description).
- Upstream: C2ME (RelativityMC/C2ME-forge). The jar's packages are `com.ishland.c2me.*` and its config file is `config/c2me.toml`, the same names as upstream C2ME. Measured by reading.

## 2. Release

Newest file for 1.20.1 on Forge (CurseForge file list with `gameVersion=1.20.1` and `modLoaderType=1`):

- File: `harichunkF-1.0.2-hotfix-all.jar`, file id 8551691.
- Date: 2026-08-01 04:03:49 UTC (CurseForge `fileDate`). Measured (API).
- Release type: release (1). Measured (API).
- Size: 1,739,059 bytes. Measured.
- Hashes: sha1 `e362a897fc57cc3e9f27005f0eea79e3eda7ce3b`, md5 `9bc1067320fccdc6eafb3d963a0958e8`, sha256 `6e84fe8ae640850952de5d6a1e5fd4f03953eef050316cf7fb638804a0b6bc96`. The sha1 and md5 of the downloaded file match the API. Measured.
- Loader and range: `modLoader = "javafml"`, `loaderVersion = "[47,)"`, Minecraft `[1.20.1,1.21)`, Forge `[47,)`, `mods.toml` version `1.0.2-hotfix`, modId `harichunk`. Measured by reading (`META-INF/mods.toml`). The CurseForge listing says Client and Server and game versions 1.20.1 and Forge. Measured (API).
- Earlier files (Measured, API): `harichunkF-1.0.2-all.jar` (2026-07-31), `harichunkF-1.0.1-all.jar` (2026-07-05), `harichunkF-1.0.0-all.jar` (2026-06-15) and `harichunk-mc1.20.1-1.0.5.jar` (2026-03-25; this one declares two dependencies, CurseForge ids 890127 and 889079, and 1.0.2-hotfix declares none).

## 3. Downloads and future

- Downloads: CurseForge 237,784 (counted on 2026-12-07 through the API). Modrinth: not listed. Measured.
- Created on CurseForge: 2025-12-31. Last project update (`dateModified`): 2026-10-20. Latest file: 2026-08-01, so no file for about four months. Measured (API).
- Last release on CurseForge: 2026-08-01 (1.0.2-hotfix). Four files in 47 days (2026-06-15 to 2026-08-01). Measured (API).
- Last commit, releases, open and recent issues: not read. The repository is not readable from this session (see section 1), and CurseForge comments are not in the API. Not checked.
- Direction the author states: "experimental" (CurseForge description: "HariChunk changes chunk scheduling and I/O across threads. Back up worlds before testing"). Claimed.

## 4. Function

What it is for (Claimed, CurseForge summary and description): "An experimental Forge 1.20.1 C2ME fork that parallelizes chunk generation and I/O for faster world generation." It aims to "parallelize selected world-generation work and move chunk reads and writes off the main thread"; "Results depend on hardware, world, workload, and other installed mods; some setups may see little or no benefit." Claimed.

What the jar contains (Measured by reading): a base module and 20 feature modules in `META-INF/jarjar/` (one `harichunkF-*` jar per module, plus `asyncutil`, `threadly`, `exp4j`, MixinExtras 0.5.0 and mixin-tools 1.2.6), one root `c2me.mixins.json` that is empty and lists the nested configs through the modules. Jar-in-Jar means no separate library is needed. The 21 modules, grouped by the layer they touch:

- Generation (gen): `threading-worldgen` (redirects `NoiseBasedChunkGenerator` `fillFromNoise` and `createBiomes` executors to `Util.backgroundExecutor`, and `ChunkGenerator.createBiomes`), `fixes-worldgen-threading-issues` (87 Mixin rows: structure pieces, `StructureStart`, `StructureCheck`, `ChunkStatus`, random sources), `opts-worldgen-vanilla` (aquifer, end biome cache), `opts-worldgen-general` (random factories), `fixes-worldgen-vanilla-bugs`.
- I/O and serialization: `threading-chunkio` (26 rows, async chunk reads and writes), `opts-chunkio` (limit of the NBT data cache), `rewrites-chunkio`, `rewrites-chunk-serializer` (replaces chunk saving), `fixes-chunkio-threading-issues`.
- Loading and tickets: `notickvd` (no-tick view distance: `DistanceManager` add, remove and purge player tickets, `ChunkMap` ticking; 27 rows), `opts-chunk-access` (async chunk requests no longer block the server thread), `fixes-general-threading-issues` (`ChunkHolder`, `DistanceManager`), `threading-lighting`.
- Scheduling: `opts-scheduling` (37 rows: auto-save, chunk task scheduling, tick interval).
- Micro-optimizations: `opts-allocs` (39 rows: NBT, `MaterialRuleList`, surface rules allocation), `opts-math` (Perlin and improved noise).
- Client and server utilities: `client-uncapvd` (client, render distance cap), `server-utils`, `compat-immersivepetroleum`.

Category: performance (chunk generation, I/O and scheduling). Measured by reading.

Where the description and the source disagree: the description says "chunk generation and loading" and "I/O" are parallelized. The bytecode shows the generation executor redirects and the I/O module, but the no-tick view distance module (the loading part of "loading") is off by default (section 5). Measured by reading.

Mechanism of the parallel part (Measured by reading): the worldgen module redirects the executor that runs noise filling and biome creation from `Util.backgroundExecutor()`. It does not change the order of chunk status stages or the chunk send path: no candidate hook names `ChunkMap.playerLoadedChunk` as an Inject; its Overwrite of that method is in the `notickvd` module (see section 7).

What it does not do (inference from the hooks it has): it does not change chunk sending to the client as far as the class list shows (the candidate's `ChunkMap` targets are the scheduling and loading methods; the one Overwrite on the send path, `playerLoadedChunk`, is in `notickvd`, which is off by default). The send path was not traced method by method (inference). It does not batch-pregenerate chunks (no pregeneration command or scheduler in its modules). It does not change how Distant Horizons draws its LODs.

Fast-travel case (inference from the code): when a player moves fast or teleports, the chunks needed ahead of them are produced by the vanilla `ChunkMap` pipeline. The gain from HariChunk is on the generation step only when the generator is the bottleneck (the noise and biome parts run on the executor, the structure-piece and feature parts stay on the server path while `threadedWorldGen.allowThreadedFeatures` is false). `maxScheduledChunkTasks` caps how many generation tasks are queued at once, so a burst of new chunks is limited by it (inference from its description and name). Not tested in the game.

## 5. Defaults

Measured by reading (`base/ModuleEntryPoint` and the module entry points, bytecode). The first argument of `getBoolean(ZZ)` and `getLong(JJ, ...)` is read as the default (inference from the boolean `fixes.disableLoggingShutdownHook` whose comment fits `true`). The config file is `config/c2me.toml`, created by the mod. Nothing is shipped by the pack.

Switches and defaults:

| Key | Default | Note |
| --- | --- | --- |
| `threadedWorldGen.enabled` | computed: on when `globalExecutorParallelism >= 3` | not a constant (Measured by reading) |
| `threadedWorldGen.allowThreadedFeatures` | false | placed features stay on the server path (inference) |
| `threadedWorldGen.asyncScheduling` | true | |
| `threadedWorldGen.reduceLockRadius` | true | |
| `ioSystem.async` | false | `threading-chunkio` module; `radon` declared incompatible |
| `ioSystem.replaceImpl` | false | `rewrites-chunkio` module |
| `ioSystem.recoverFromErrors` | false | |
| `ioSystem.gcFreeChunkSerializer` | false | `rewrites-chunk-serializer`; declares `architectury` incompatible (Architectury API is installed) |
| `noTickViewDistance.enabled` | false | `notickvd` module off |
| `noTickViewDistance.compatibilityMode`, `ensureChunkCorrectness` | true | used only when the module is on |
| `noTickViewDistance.maxConcurrentChunkLoads` | not decoded | |
| `generalOptimizations.optimizeAsyncChunkRequest` | true | `opts-chunk-access` module |
| `generalOptimizations.autoSave.delay`, `autoSave.mode`, `midTickChunkTasksInterval` | delay 20000 (ms); others not decoded | `opts-scheduling` |
| `vanillaWorldGenOptimizations.useEndBiomeCache` | false | |
| `vanillaWorldGenOptimizations.optimizeAquifer` | not decoded | |
| `fixes.enforceSafeWorldRandomAccess` | false | the switch for the worldgen random-access fix |
| `fixes.disableLoggingShutdownHook` | true | `incompatibleMod` `textile_backup` |
| `ioSystem.chunkDataCacheLimit` / `SoftLimit` | 32678 / 8192 | `opts-chunkio` |
| `ioSystem.chunkStreamVersion` | 3 (not all args decoded) | |
| `clientSideConfig.modifyMaxVDConfig.enabled` | true | client only; `incompatibleMod` `bobby` (not installed) |
| `clientSideConfig.modifyMaxVDConfig.maxViewDistance` | `getDefaultMaxVD()`, memory based; fallback 16 when the memory value is negative | not decoded in full |
| `threadPoolPriority` | 5 (range 1 to 10 per the comment) | |
| `globalExecutorParallelism` | computed from the expression below | |
| `defaultGlobalExecutorParallelismExpression` | see below | |
| `maxScheduledChunkTasks` | not decoded | |

The default parallelism expression (`base`, `DEFAULT_EXPRESSION`, Measured by reading), evaluated by exp4j with the variables `is_windows`, `is_j9vm`, `is_client`, `cpus`, `mem_gb`:

`max(1, min( if(is_windows, cpus/1.6 - if(is_client,2,1), cpus/1.3 - if(is_client,2,1)), if(is_j9vm, (mem_gb - if(is_client,0.6,0.2))/0.5, (mem_gb - if(is_client,1.0,0.5))/0.75) ))`

On Linux with HotSpot (`is_windows` and `is_j9vm` false), the server default is `max(1, min(cpus/1.3 - 1, (mem_gb - 0.5)/0.75))` and the client default is `max(1, min(cpus/1.3 - 2, (mem_gb - 1.0)/0.75))`. The result is an int (inference from `tryEvaluateExpression`, which returns int). Examples (inference from the formula):

- Server, 8 cores, 16 GB: min(5.15, 20.67), so 5. Client, 8 cores, 16 GB: min(4.15, 20), so 4.
- Client needs 7 cores or more (7/1.3 - 2 = 3.38, 3) to reach the threshold 3 of `threadedWorldGen.enabled`; with 6 cores it is 2 and the worldgen threading is off. Server needs 6 cores (6/1.3 - 1 = 3.6, 3).

So the thread count is hardware dependent. It is not shipped (the pack's rule: no hardware-dependent values).

Default key bindings: none. The jar has no `KeyMapping` class (0 files reference `KeyMapping`, Measured by reading). The rule in `.claude/refs/notes.md` line 11 does not apply.


## 6. Dependencies and side

- Required: Forge (`[47,)`) and Minecraft (`[1.20.1,1.21)`). Both installed in range. No other `mods.toml` dependency (CurseForge file dependencies: none for 1.0.2-hotfix). Measured by reading and API.
- Bundled through Jar-in-Jar (no separate install): asyncutil 0.1.0, threadly 7.0, exp4j 0.4.8, MixinExtras 0.5.0, mixin-tools 1.2.6, and the HariChunk modules. Measured by reading (`META-INF/jarjar/metadata.json`). Installed MixinExtras copies elsewhere in the pack (Punchy! Moves, Create) are bundled too, so Forge's Jar-in-Jar keeps one version (inference from how Forge resolves ranges).
- Installed, relevant to the chunk layer: Architectury API (the `rewrites-chunk-serializer` declares it incompatible: the feature is off by default), Distant Horizons 3.3.3, Turbo 1.6.0, Fast Noise 1.0.13, ModernFix 5.27.91, Harium 2.0, FerriteCore 6.0.1 (see section 7).
- Side: both. The CurseForge listing says Client and Server. The `mods.toml` has no `clientSideOnly`; the server modules run in the dedicated server; the client-only module `client-uncapvd` has its own switch and mixin config (`me_client_uncapvd.mixins.json`). Measured by reading and API. Set `side = "both"` if the pack adds it.

## 7. Conflicts with the installed mods

Mods with the same function, or options the installed mods already ship: no installed mod is a C2ME fork (C2ME is not installed; the `c2me.toml` file name is C2ME's). Options the installed mods already ship that cover the same layer:

- ModernFix (`mixin.perf.*`): `remove_spawn_chunks` (see `.claude/refs/settings.md` line 287) and `dynamic_dfu`. Different functions.
- Fast Noise (`zfastnoise`): noise work in `NoiseBasedChunkGenerator` (same class, see below). Its settings are not in `config/` (not checked here).
- Distant Horizons and Turbo: LOD generation and the ring from the noise (`.claude/refs/settings.md` lines 75 to 109). Different layer (the LOD worker, not the chunk generator); the Turbo `exact_radius` real-generator redraw uses the vanilla generator, so the threaded generation would apply to it too (inference).
- If C2ME (either port) is added beside it: both write `config/c2me.toml` and both ship `com.ishland.c2me` (inference from the jar). Not installed.

Mixin scan (Measured by reading):

- `mixin_scan.py` on the jar: 462 rows from 21 nested jars (`cand.tsv`).
- `mixin_overlap.py` against `installed-mixins.tsv`: 151 installed jars have Mixin rows (the index holds 196 jar files; the rest have none). The script reports 86 same-class, same-method pairs and 5 "hard" rows by its rule. The script compares names as written: the candidate's Overwrites use SRG names (`m_...`) and most installed Mixins use Mojmap names, so I mapped the candidate's Overwrites by their declared signatures (`javap` on the mixin classes) and added 3 hard rows the script could not see.

Hard conflicts (same call hooked with `@Redirect`, or `@Overwrite` on a method another mod hooks), with the module of the candidate and its default state:

1. `net.minecraft.nbt.CompoundTag` `copy()` (SRG `m_6426_`): `@Overwrite` in `opts-allocs` (`MixinNbtCompound`) and Harium's `NbtCompoundMixin` `@Overwrite` on the same method. Module on by default (inference, no switch). HARD, default on.
2. `CompoundTag.<init>()V`: `@Redirect` of `Maps.newHashMap()` in `opts-allocs` (`MixinNbtCompound`, `redirectNewHashMap`) and Harium's `@Redirect` of the same call. HARD (same call), default on.
3. `MaterialRuleList` `m_207387_`: `@Overwrite` in `opts-allocs` (`MixinChainedBlockSource`) and ModernFix `MaterialRuleListMixin` `@Overwrite`. HARD, default on.
4. `SurfaceRules$Context` `m_189576_`: `@Overwrite` in `opts-allocs` (`MixinMaterialRuleContext`) and ModernFix `SurfaceRulesContextMixin`. HARD, default on.
5. `SurfaceRules$SequenceRule` `m_183550_`: `@Overwrite` in `opts-allocs` (`MixinMaterialRulesSequenceBlockStateRule`) and ModernFix `SequenceRuleMixin`. HARD, default on.
6. `net.minecraft.server.level.ChunkHolder` `addSaveDependency(String, CompletableFuture)` (SRG `m_200416_`, signature from `MixinChunkHolder`): `@Overwrite` in `fixes-general-threading-issues` and ModernFix's `@Inject` on `addSaveDependency` (`recheckSuspensionAfterNeighbor`). Found by hand. HARD, module without a switch (inference: on).
7. `ChunkMap.playerLoadedChunk` (SRG `m_214908_`, private void with a `MutableObject`, `LevelChunk` and `ServerPlayer` argument, from the `notickvd` mixin): `@Overwrite` in `notickvd`, and `@Inject` by alltheleaks (`atl$clearSmallshipsVariables`) and data-anchor (`dataAnchor$onPlayerLoadedChunk`). Found by hand. The argument order in the candidate's declaration was not matched against the 1.20.1 method (not checked). HARD, but only when `noTickViewDistance.enabled` is on (default off).
8. `ChunkMap.save(ChunkAccess)` (SRG `m_140258_`, signature from `rewrites-chunk-serializer` `MixinThreadedAnvilChunkStorage`): `@Overwrite` in `rewrites-chunk-serializer`, and Distant Horizons' `@Inject` on `ChunkMap.save` (`onChunkSave`, At `ChunkSerializer.write`). Found by hand. HARD, but only when `ioSystem.gcFreeChunkSerializer` is on (default off).

Summary: 6 hard rows are active with the defaults (rows 1 to 6: harium 2 rows on `CompoundTag`, ModernFix 4 rows, the `ChunkHolder` row), and 2 are active only with a switch turned on (rows 7 and 8). Whether a hard Overwrite outright breaks the game is not run (inference: Mixin applies one overwrite and warns or fails for the other). Not tested.

Other overlaps (shared, not hard):

- Fast Noise (`zfastnoise`, `zenxarch` mixins): on `NoiseBasedChunkGenerator` a `@Redirect` of `m_213974_` (`Set.add`, and a lock call) and `@Redirect` of `m_224291_`, `@WrapMethod` of `m_224324_` (`populateNoise`). The candidate's threaded worldgen redirects `Util.backgroundExecutor()` inside `fillFromNoise` and `createBiomes` of the same class. The calls differ, so not hard. The method `m_213974_` is one of the two methods with an `Executor` parameter; its exact name is not mapped here (inference). The candidate's `opts-worldgen-vanilla` `@Overwrite` `m_247703_` (static `createFluidPicker`) is not hooked by Fast Noise. Turbo: none on the same method.
- Turbo for Distant Horizons 1.6.0: `StructureTemplate$Palette.<init>` `@Inject` in both. Shared.
- Distant Horizons 3.3.3: `ChunkMap.save` (row 8 above). Its client hooks (`LevelRenderer`, `FogRenderer`, `Minecraft`) are not on candidate targets.
- ModernFix 5.27.91: 21 shared rows (`ChunkMap.schedule`, `processUnloads`, `prepareAccessibleChunk`, `ServerChunkCache.getChunk`, `ChunkHolder.updateFutures`, `ServerLevel.<init>`), plus rows 3 to 6 above.
- Harium 2.0: 17 shared rows (`ServerChunkCache.tickChunks` Redirect and WrapOperation, `LevelChunk.<init>`, `Level.markAndNotifyBlock`, `SectionStorage.<init>`), plus rows 1 and 2.
- Structure Layout Optimizer, Async Locator, Superb Warfare, Twilight Forest and Deeper and Darker: no same-method row in the index. The structure classes the candidate hooks (`StructureStart`, `StructurePiece`, `StrongholdPieces`, `JungleTemplePiece`) were checked for same-class rows of installed jars: none in the index beyond what the script reports. Mod-level thread safety of their worldgen code (static state, shared `RandomSource`) cannot be read from the Mixin index. Not checked.
- Client `client-uncapvd`: its `OptionInstance` accessors and `Options.<init>` inject, and a `ModifyConstant` on Sodium's (Embeddium's) general page. No installed row on the same method.

Installed Mixins that would collide with a `ModifyConstant` or `Redirect` of the candidate: none beyond the rows above.

Thread-safety hazards with the installed worldgen mods (Measured by reading the switches; the hazard itself is inference):

- The threaded worldgen runs the noise and biome parts off the server thread when `globalExecutorParallelism >= 3`. Modded worldgen that uses shared state in those parts (Twilight Forest, Deeper and Darker, Ice and Fire CE, Goety are installed) is not guarded by a switch except `fixes.enforceSafeWorldRandomAccess`, which is off by default.
- `threadedWorldGen.allowThreadedFeatures` is off by default, so features (placement) stay on the server thread. The hazard is the noise and biome part only.
- Fast Noise's lock and `Set.add` redirects sit in the same generator methods; the order of the two mods' redirected calls on the worker threads was not tested.

Other facts: no new library to install. Cupboard and Carbon Config are not needed (the candidate has no dependency).

## 8. Issues

No issue tracker was readable (repository inaccessible, CurseForge comments not in the API). Negative points from the listing and the description, and from the jar:

- Experimental (Claimed): "Back up worlds before testing"; "some setups may see little or no benefit" (CurseForge description).
- Conflicting (Measured by reading): 8 hard Mixin rows, 6 active with the defaults (section 7).
- Compatibility (Measured by reading): `rewrites-chunk-serializer` declares Architectury incompatible (installed); `fixes.disableLoggingShutdownHook` declares `textile_backup` incompatible (not installed); `client-uncapvd` declares `bobby` incompatible (not installed). 
- Bugs: none read. Not checked (no tracker).
- Heavy: the default thread count is one parallel worker per 1.3 cores (minus 1 or 2) and memory based, so a machine with a busy render or server thread can compete with it. The description says "may compete harder with render/server threads" (the `threadPoolPriority` comment, Measured by reading).
- Complicated: 21 modules, 20 config switches with mixed defaults, and an experimental fork of C2ME. Inference from the jar.
- Game balance: none stated.

## 9. Checks

`Func` ~ (jar bytecode read; the repository and its README were not readable), `Future` ~ (CurseForge dates only; no commit or issue data), `DL` ✓ (CurseForge only; Modrinth has no project), `Build` ✓ (`mods.toml`, file hash matched, loader and range read), `Conf` ✓ (151 installed jars with Mixin rows; 8 hard rows, 6 active by default).

## 10. Not checked

- Source of the candidate: the repository could not be cloned (`gh` 403 "GitHub access to this repository is not enabled for this session", no credentials for `git clone`), and WebFetch answered 404. Everything about behaviour is from bytecode of the jar.
- Last commit, releases on GitHub, open and recent issues, and CurseForge comments: not read (no access; not in the API).
- Comparison with the C2ME Forge port (`concurrent-chunk-management-engine-forge`): not read here; the candidate's jar is C2ME's code base, so the comparison belongs to that profile.
- Behaviour in the game: nothing was run. The Mixin hard-conflict rows are not confirmed by running; the mapping of SRG names to methods is by signature, not by a mapping file (`m_213974_`, `m_247703_` not named). The `playerLoadedChunk` argument order (row 7) and the `maxScheduledChunkTasks` default were not checked.
- Some switches' argument order (the first argument as default) is inference; `threadedWorldGen.enabled` and `ioSystem.async` are read from their last two arguments.
- Modern MixinExtras and other Jar-in-Jar copies: not compared with the installed copies (Punchy! Moves, Create).
- Java 17 runtime: not checked on the pack's Prism instance.
