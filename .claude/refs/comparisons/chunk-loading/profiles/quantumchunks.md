# QuantumChunks (profile, topic chunk-loading)

Kind: mod (server-side Forge mod). Newest 1.20.1 Forge file: `quantumchunks-1.0.jar` (2025-08-10, release, the only 1.20.1 file). It loads on Forge 1.20.1 by its metadata (`mods.toml`: Forge `[47,)`, Minecraft `[1.20.1,1.21)`); it was not started, so no load was observed. Facts only; the comparison is `synth`'s.

Labels: **Measured** (API or hash output of this session), **Measured by reading** (jar bytes, `javap` bytecode, constant pools), **Claimed** (listing, README, page text), **inference** (my reasoning from the labelled facts).

Work directory of this profile: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/quantumchunks/` (jar in `jar/`, unpacked jar in `x/`, `javap` listing in `javap_p.txt`, Mixin scan in `scan/`, Distant Horizons class in `dh/`, ModernFix class in `mf/`).

## 1. Identity

- Name: QuantumChunks (display name in `mods.toml`). Mod id: `mentalchunks`. Package: `mc.mental.mentalchunks`. Version in `mods.toml`: `1.0`. Listed author: Mental (CurseForge), Modrinth team `9gwNotUC`. **Measured** (APIs), **Measured by reading** (`mods.toml`).
- Slug: `quantumchunks`. Modrinth: https://modrinth.com/mod/quantumchunks (project id `QZ0QTOns`). CurseForge: https://www.curseforge.com/minecraft/mc-mods/quantumchunks (project 1324649). **Measured**.
- Repository: none listed on Modrinth or CurseForge (`source_url` null, `sourceUrl` null). No public code, so the behaviour below is read from the jar only. **Measured**.
- Official site, wiki, issue tracker: none listed (`wiki_url`, `issues_url`, `websiteUrl` and `wikiUrl` are null). **Measured**.
- Listing text (Modrinth and CurseForge summary, identical): "Multi-core, region-aware chunk loading for large modded servers". **Claimed**.

## 2. Release

- Newest 1.20.1 Forge file: `quantumchunks-1.0.jar`, Modrinth version `QuantumChunks 1.0` (id `nJkRiVIy`), CurseForge file 6871900. **Measured**.
- Date: 2025-08-10 (CurseForge `fileDate` 2025-08-10T17:09:27Z; Modrinth `date_published` 2025-08-10T17:22:16Z). Release type: `release` on both. **Measured**.
- Size 38,146 bytes. SHA-1 `3bc26605182da3655fdfcfe9fe1d0eff90c1dca1` (computed here, equal to the Modrinth and CurseForge hashes). SHA-512 starts `53d8d5ade1c0161e2800ef227a2c5bf21bdde0b6`, MD5 `c14106f163e56cfccc6b70cdf613cdf2` (CurseForge). **Measured**.
- Loaders: Modrinth `["forge"]`; CurseForge lists Forge. The jar is a Forge build: `META-INF/mods.toml` with `modLoader = "javafml"`, `loaderVersion = "[47,)"`, dependency on `forge` `[47,)` (mandatory), dependency on `minecraft` `[1.20.1,1.21)` with `side = "SERVER"`. No `fabric.mod.json` or `quilt.mod.json`. **Measured by reading**.
- Listing range: Modrinth and CurseForge list 1.20.1 to 1.20.6 as game versions. The jar's own range is `[1.20.1,1.21)`. This profile covers 1.20.1 only; I did not check the 1.20.2 to 1.20.6 claims. **Measured** (listing and jar).
- Class file version: all 19 classes are Java 17 (major 61); the Mixin config says `compatibilityLevel: JAVA_17`. The pack runs Java 17. **Measured by reading**.
- Load on Forge 1.20.1: by metadata yes (see above). Not run. The Mixin config has `"required": true`, so a Mixin target that does not resolve on the running 1.20.1 mappings would stop the load; the target names are in `mentalchunks.refmap.json` and I could not check them against the Minecraft 1.20.1 jar, which is not in the work directory. **Measured by reading** (names), **not checked** (target existence).

## 3. Downloads and future

- Downloads, Modrinth (checked 2026-12-07): project 7,049, the one version 7,049 (`downloads` on the project and on the version). Followers 10. **Measured**.
- Downloads, CurseForge (checked 2026-12-07): project 64,304 (`downloadCount`), file 6871900 has 25,260 downloads, favourites 12. **Measured**.
- Last release: 2025-08-10 on both platforms (16 months before this check). The Modrinth project `updated` field is also 2025-08-10. **Measured**.
- Last commit: none (no repository). **Measured** (no repository field).
- Open and recent issues: none reachable. The project pages list no issue tracker and the jar has no `issueTrackerURL` (commented out in `mods.toml`). **Measured** (metadata).
- Direction the author states: none. The Modrinth body describes the design and a `/quantumchunks` command for checking it; it has no roadmap, and the body names no version after 1.0. **Measured** (page text). The body's images (statistics, config, command output) were not fetched.
- Maintenance reading: a single release with the `initial release` changelog, no repository, no tracker. **Claimed** by the page metadata; the reading is **inference**: the author is not visibly maintaining it.

## 4. Function

Layer: **runtime** (vanilla server chunk generation and I/O, on the executors the game uses for them). It does not touch Distant Horizons' LOD generation, does not pregenerate, does not change chunk sending to the client, does not change tickets or priorities, and does not change noise. **Measured by reading** (the list of classes and methods below).

What it does (from the code, all in the server path):

1. `Mentalchunks.ENABLED` is false at start and becomes true on `ServerStartedEvent`, and false again on `ServerStoppingEvent`. `commonSetup` calls `ChunkWorkerPool.ensureStarted()`, which creates two `BoundedExecutor` pools (`MentalChunks-CPU`, `MentalChunks-IO`). **Measured by reading**.
2. `UtilMixin` (3 Mixin rows, all `@Inject` at `HEAD`, the non-cancelling `setReturnValue` form):
   - `Util.backgroundExecutor()` returns `RegionExecutors.cpuService()` (a `RegionAwareExecutorService` over the CPU pool) when `ENABLED`. The redirect is skipped for a call made from a lighting engine (`LevelLightEngine`, `ThreadedLevelLightEngine`, or a `ca.spottedleaf.starlight` class) unless `redirectLighting` is on. The caller check walks up to 32 stack frames. **Measured by reading**.
   - `Util.ioPool()` returns the IO pool when `ENABLED` and `redirectIo` is on, with the same lighting exception. **Measured by reading**.
3. `ServerChunkCacheRegionContextMixin` (6 injectors: `getChunk`, `getChunkNow`, `getChunkFuture`, each at `HEAD` and `RETURN`): pushes the 32 by 32 chunk region of the requested position on a `ThreadLocal` stack at `HEAD` and pops it at `RETURN`. The region id is `(x >> 5, z >> 5)` packed in a `long`. **Measured by reading**.
4. `ChunkMapRegionContextMixin` (4 injectors on two lambdas of `ChunkMap.scheduleChunkGeneration`, `lambda$scheduleChunkGeneration$27` and `$29`, each at `HEAD` and `RETURN`): the same push and pop for the chunk generation tasks. **Measured by reading**.
5. `RegionAwareExecutorService.execute`: if a region is on the stack, the task goes to a `RegionScheduler` that keeps one `SerialExecutor` per region id; the serial executor runs its queue one task at a time on the CPU pool. If no region is on the stack, the task goes to the CPU pool directly. **Measured by reading**.
6. `BoundedExecutor` is a `ThreadPoolExecutor` with an `ArrayBlockingQueue` and a `CallerRunsPolicy`. Core threads time out when idle (`allowCoreThreadTimeOut(true)`, keep-alive `30`). **Measured by reading**.
7. `/quantumchunks` (permission level 2, so operators) shows CPU use and the number of chunk loads of the last 10 s and 1 min. `/mixindesc` (permission level 2) prints the mod's own Mixin methods. **Measured by reading**.

What it does not do, or cannot (from the code):

- No prefetch, no ticket, no priority: none of the classes references a chunk ticket, a `ChunkTaskPriorityQueueSorter` or a player-direction value. The fast-travel case is in section 4a below.
- No client code: no class references `net/minecraft/client` or a client-only Forge class, no key binding, no network channel. **Measured by reading** (constant pools).
- Chunk-load counting does not work as shipped: `ChunkLoadListener.onChunkLoad` (it calls `ChunkLoadMetrics.recordLoad`) and `PostLoadTasks.onChunkLoad` are not registered; the mod's constructor registers six listeners only (common setup, config reload, command registration, server started, server stopping, level load), and `onLevelLoad` is an empty method. So the `/quantumchunks` load count reads zero, and `PostLoadTasks` never runs. **Measured by reading**.
- `RegionScheduler` keeps every region it has seen in a `ConcurrentHashMap` and never removes one (no `remove` call in the class). The map grows with the area the server has generated. **Measured by reading**. How large it gets is not measured.

Where the description and the source disagree:

- "routes chunk preparation and parts of generation onto a smart worker pool, parallelizing across CPU cores": the parallelism is at the pool level, and the default is **2 CPU threads** (`threads` default 2). The automatic count (`max(2, cores - 1)`) is used only when `threads` is 0 or less, and the config range has a minimum of 2, so Forge should not hand out 0 (**inference**: Forge range check on load, not run). So "multi-core" is not the default. **Measured by reading** (default and branch), **inference** (range check).
- "serializing work inside the same 32x32 region to keep worlds safe and stable": serialization applies only to the task that was submitted while its region is on the stack. `SerialExecutor.drain` runs each task on a pool thread without pushing a region, so any work that task submits afterwards goes to the plain CPU pool, not to its region's queue. **Measured by reading**. "Safe" is not supported by any code or test (the listing claims it).
- "Config (server): config/quantumchunks-server.toml": the mod registers the file as `ModConfig.Type.SERVER`, so Forge stores it per world in `<world>/serverconfig/quantumchunks-server.toml`, not in `config/`. **Measured by reading** (the registration call), **inference** (Forge's folder for SERVER configs).
- "Statistics: smoother TPS and fewer MSPT spikes": no benchmark in the listing text that I could read (the images were not fetched). **Claimed**, not checked.

### 4a. Fast travel (vehicles, flight, teleport)

- The mod has no code for a moving player. It does not read the player's position or speed, and it has no ticket or priority hook. **Measured by reading**.
- A fast mover asks for chunks through the vanilla path (`ServerChunkCache.getChunk` and `scheduleChunkGeneration`). Those calls are the ones the mod wraps with a region. So a late chunk is later only for the reasons vanilla has, plus the pool: the generation work is queued on the 2 CPU threads (or the 3 IO threads for I/O), and under load the submitting thread may run the task itself (`CallerRunsPolicy`, see section 7).
- Whether it helps a fast mover: **inference**, not measured. It can help only when the late chunk is waiting on generation work that the pool runs in parallel with other regions; it cannot make the player's direction get priority, and it has no effect on sending chunks to the client.

### 4b. Thread-safety hazard beside modded worldgen

- Two regions of 32 by 32 chunks can generate at once (each region is one serial queue on the shared pool). Chunks at a region border and chunks in two different regions therefore run in parallel. **Measured by reading** (the per-region queue); the effect on a given worldgen is **inference**.
- A worldgen mod that keeps shared mutable state (static caches, shared maps, a shared random source) could see two calls at once. The records say Twilight Forest needs a thread-safety fork for C2ME (`.claude/refs/notes.md` lines 219-220, **Claimed by the records**). Twilight Forest (4.3.2508) is installed and is a worldgen mod. Deeper and Darker is installed too. I did not read their worldgen code for shared state. **not checked**.
- The serialization does not cover work submitted by a task (section 4 point 5), so a task of a region can run beside another region's task even inside one region. **Measured by reading**.
- Vanilla's own chunk scheduling (its mailbox for worldgen and the status dependencies between neighbouring chunks) is not in the jar, and the Minecraft 1.20.1 jar is not in the work directory, so I could not check how the redirected tasks interact with it. **not checked**.

## 5. Defaults

Config file `quantumchunks-server.toml` (SERVER type, per world). Nothing ships in `modpacks/ohm/` for it. Defaults, read from `MentalChunksConfig` (**Measured by reading**):

| Key | Default | Range | Effect |
| --- | --- | --- | --- |
| `threads` | 2 | 2 to 64 | CPU workers (the `max(2, cores - 1)` auto branch is reached only at 0 or less, which the range does not allow). |
| `ioThreads` | 3 | 3 to 64 | IO workers (the fallback branch is reached only at 0 or less, which the range does not allow). |
| `cpuQueue` | 2048 | 64 to 100000 | CPU queue size. Full: `CallerRunsPolicy`. |
| `ioQueue` | 1024 | 64 to 100000 | IO queue size. Full: `CallerRunsPolicy`. |
| `redirectIo` | true | | Redirect `Util.ioPool()` to the IO pool. |
| `redirectLighting` | false | | Redirect lighting tasks. The comment says "NOT recommended with Starlight". Off by default. |

- Is the main feature on by default? Yes, once a server starts: `ENABLED` is set by `ServerStartedEvent` and nothing turns it off by default. **Measured by reading**. The pool only runs when a task is redirected.
- Key bindings: none. The mod has no client code and registers no `KeyMapping`. The key rule (`.claude/refs/notes.md` line 11) does not apply. **Measured by reading**.
- What would have to be shipped if the pack used it: `defaultconfigs/quantumchunks-server.toml` (per-world server config, applies to new worlds only; the notes call this path for SERVER-type configs). An enforced server value would go there too, not under `config/`. Nothing is shipped now. The values above are what the pack gets without a file.

## 6. Dependencies and side

- Required mods: none. `mods.toml` has only Forge `[47,)` and Minecraft `[1.20.1,1.21)`. Modrinth `dependencies` is `[]`. CurseForge has no relation for file 6871900 (no `dependencies` entries). The Architectury API, Cupboard and Carbon Config are not needed. **Measured by reading** and **Measured** (APIs).
- Forge `[47,)` is satisfied by the pack's Forge 47.4.28. **Measured by reading** (the pack's version in `pack.toml`, read from the repo).
- Optional mods: none declared.
- Side, from the jar: no client classes, no client-only event, no network channel, and `mods.toml` lists Minecraft with `side = "SERVER"` (the Forge dependency is `BOTH`). **Measured by reading**. Platforms: Modrinth `client_side` unsupported, `server_side` required, `environment` `server_only`; CurseForge has no environment data here. **Measured**.
- For this pack: the integrated server (singleplayer and LAN) runs in the client's JVM and loads the client's mods, so the mod must be on the client for singleplayer and LAN to get it. That makes `side = "both"` the value for ohm, not `"server"` (which would leave it out of the client install). **inference** from the integrated-server design; the mod itself does nothing on a client that connects to a remote server, because `ENABLED` is set only by a server starting in the same JVM (**inference**: no `ServerStartedEvent` there).
- Platform display: `displayTest` is not set in `mods.toml`, so the default `MATCH_VERSION` applies (client and server must run the same version). The mod has no network packets, so the check has little to match. **Measured by reading**.

## 7. Conflicts with the installed mods

Mods with the same function: none of the installed mods redirects `Util.backgroundExecutor` or `Util.ioPool` for chunk work, and none has a chunk-scheduling pool. The closest installed levers:

- ModernFix `mixin.feature.cause_lag_by_disabling_threads` (in `modpacks/ohm/config/modernfix-mixins.properties`, not set): default **false** (read from `ModernFixEarlyConfig`). It replaces the `Util` executor with a single-threaded one. It would conflict with this mod's `Util` redirect if turned on. It is off now. **Measured by reading**.
- ModernFix `mixin.perf.thread_priorities` (`UtilMixin`, a `ModifyArg` on `makeExecutor`): changes thread priorities of Util's executors. Its default was not read. It does not touch the chunk path. **not checked** (default).
- Distant Horizons 3.3.3 and Turbo 1.6.0: DH's `MixinUtilBackgroundThread` injects into `Util.backgroundExecutor()` at `HEAD` and calls `setReturnValue(RunOnThisThreadExecutorService)` when `DhApi.isDhThread()`. This mod's handler writes the same return value on the same method. Which one wins depends on handler order, which I did not run. For DH's own threads, this mod's value could replace DH's one-thread executor (**inference** from two handlers writing one return value). **Measured by reading** (both handlers); the effect is **not checked**.
- Turbo's exact pass (`exact_radius` 16, the real generator in the background in singleplayer, `.claude/refs/issues.md` line 477) runs server chunk generation, so if it goes through the redirected executor, this mod's pool would run it (**inference**; Turbo's class that calls the generator was not read).
- Fast Noise (`zfastnoise`) changes the noise sampling of the generator; this mod changes where the generation tasks run. Different layers (**inference** from the classes, not run).
- Harium, Async Locator, Structure Layout Optimizer, ModernFix `remove_spawn_chunks` (`settings.md` line 287) and Embeddium: no conflict found by the scan below.

Options the installed mods already ship (for "no mod" purposes, this is the existing lever):
- Distant Horizons: its worker threads take half of the cores (`issues.md` line 477) and `generation.plan` is set to `SURFACE_ONLY` by Turbo at run time (`settings.md` lines 75-109).
- Turbo `threads` (0, two thirds of the cores) and `exact_radius` 16 (`settings.md` lines 100-101).
- Server `view-distance` and `simulation-distance` (`server.properties`, not shipped; `issues.md` line 467, open).

Mixin scan (`mixin_scan.py` and `mixin_overlap.py` in `.claude/refs/comparisons/chunk-loading/scripts/`, run on this jar and against `installed-mixins.tsv`):
- Candidate rows: 15 (3 `CLASS` rows and 12 `Inject` rows). Mixin classes: `ChunkMapRegionContextMixin` (4 injectors on the two `scheduleChunkGeneration` lambdas), `ServerChunkCacheRegionContextMixin` (6 injectors on `getChunk`, `getChunkNow`, `getChunkFuture`), `UtilMixin` (2 injectors on `backgroundExecutor` and `ioPool`). No `@Redirect`, `@ModifyConstant`, `@ModifyArg` or `@Overwrite`. The config has `"overwrites": {"requireAnnotations": true}` and no `@Overwrite`. **Measured by reading**.
- Installed jars read by the index: **196 jars**, 11,275 Mixin rows (`installed-mixins.tsv`).
- **Hard conflicts: 0** (no `@Redirect` or `@ModifyConstant` on the same call, no `@Overwrite` on a method another mod hooks). **Measured** (`mixin_overlap.py`).
- Same class and method as an installed Mixin: 3 pairs, all soft:
  - `ServerChunkCache.getChunk` (HEAD and RETURN of this mod) against ModernFix `ServerChunkCache_CurrentLoadingMixin` (`Inject` at an `INVOKE` inside `getChunk`). This mod only pushes and pops a region. Not a hard conflict.
  - `Util.backgroundExecutor` (HEAD) against Distant Horizons `MixinUtilBackgroundThread` (`Inject` at `HEAD`, a `setReturnValue`). Two handlers write one return value (see above). Not a hard conflict by the rule; a test is needed.
- The scan compares names as written. The `ChunkMap.scheduleChunkGeneration` lambdas (`lambda$scheduleChunkGeneration$27` and `$29`) are compiled lambda names: an installed mod that renames or moves them would not match by name. ModernFix hooks `scheduleChunkGeneration` itself (not the lambdas): no overlap by name. **inference** for the lambda names (they depend on the Minecraft build).
- Installed jars that reference `backgroundExecutor` as a string (constant-pool match, 8 jars): Botania, Distant Horizons, GeckoLib, ModernFix, Puzzles Lib, Twilight Forest, TaCZ 1.2.0-hotfix, YACL. Most of these are resource-reload or config code (for example TaCZ `ClientAssetsManager`, Twilight Forest `OreMagnetItem`). **Measured** (string match). ModernFix's Mixins are the only ones that touch a chunk path here.
- Installed jars that reference `scheduleChunkGeneration` (1 jar): ModernFix only. **Measured** (string match).
- No installed jar contains the `mc/mental/` package or a `mentalchunks` mod id in its `mods.toml`. **Measured** (zip listing of 196 jars).
- ModernFix `thread_priorities` also hooks `Util` (`ModifyArg` on `makeExecutor`), a different method: no overlap on the method.

## 8. Issues

Tracker: none (see section 1). The listing and the jar state no negative point. What the code shows, which I list as negatives (each is **Measured by reading** unless marked):

- **Bugs (code)**:
  - Chunk-load counter and `PostLoadTasks` are never registered, so `/quantumchunks` shows zero chunk loads. Section 4.
  - `ThreadLocal` region stack: `pop` runs at `RETURN`, not in a `finally`. If `getChunk`, `getChunkNow` or `getChunkFuture` throws, the pop does not run and the thread keeps a stale region (**inference**: standard Mixin `RETURN` semantics, not run). Later tasks on that thread would then be serialized into that region's queue.
  - `RegionScheduler` never removes a region's queue; the map grows with the explored area.
  - `onLevelLoad` is empty.
- **Heavy**:
  - `CallerRunsPolicy` on both pools: when the queue is full (2048 CPU, 1024 IO tasks), the submitting thread runs the task, which can be the server thread if the call comes from there (**inference** for the server thread; the policy itself is measured).
  - A scheduled CPU sampler (`CpuMonitor`) starts with the server; it reads `/proc/stat` on Linux and an MX bean elsewhere. Its cost was not measured.
- **Compatibility**: no issue reported. The worldgen thread-safety question (section 4b) is open and untested; Twilight Forest is the case named by the records (`notes.md` lines 219-220).
- **Conflicting**: none found by the scan (section 7). The Distant Horizons return-value overlap is untested.
- **Complicated**: none reported. The config is one file of six keys.
- **Game balance**: none (the mod changes only where chunk work runs).
- Other negatives: the description's multi-core claim and the default of 2 threads (section 4); the config location in the description (`config/`) and the code (`serverconfig/`).

## 9. Checks

`Func` ✓ (the jar's bytecode read class by class, 19 classes, 4 Mixin classes checked against their config)
`Future` ~ (one release 2025-08-10, no repository, no tracker, no stated direction; maintenance inferred as stopped)
`DL` ✓ (MR+CF: Modrinth 7,049 project downloads; CurseForge 64,304 project downloads and 25,260 on the file, all 2026-12-07)
`Build` ✓ (Forge 1.20.1 by `mods.toml`, Java 17 classes, no dependencies; not started)
`Conf` ✓ (196 installed jars scanned, 0 hard conflicts; 3 soft overlaps, one of them with Distant Horizons on `Util.backgroundExecutor`, untested)

## 10. Not checked

- Not run: no game was started, no server, no singleplayer. The load on Forge 1.20.1, the Mixin application, the Distant Horizons return-value race, the thread count under load and the `CallerRunsPolicy` path are not measured.
- The Minecraft 1.20.1 jar (official or Mojang names) is not in the work directory, so the `refmap` targets and the vanilla scheduling (mailboxes, neighbour dependencies, the executor each caller uses) were not checked against vanilla.
- The Modrinth body images (statistics, config, command output) and the CurseForge gallery were not fetched; the author's benchmark claims are **Claimed**.
- The CurseForge comments and the Modrinth comments were not read (none were reachable through the API used here).
- The Twilight Forest and Deeper and Darker worldgen code was not read for shared state; the thread-safety question stays open.
- Turbo's and Distant Horizons' classes that call the generator in the background were not read to confirm which executor they use; the Turbo effect is **inference**.
- The default of the ModernFix `thread_priorities` option and the period of `CpuMonitor` were not read.
- Mixin application order (the Distant Horizons overlap) and the lambda names' stability across builds were not tested.
- The `mixin_scan.py` run covers only the jar's own Mixins and the installed jars' top level (nested Jar-in-Jar was not scanned for the installed set; this jar has no nested jars).
