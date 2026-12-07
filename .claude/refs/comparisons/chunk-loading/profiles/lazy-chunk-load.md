# Profile: Lazy Chunk Load (`lazy-chunk-load`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3 for this candidate only; facts, no ranking).
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/lazy-chunk-load/` (jar in `dl/`, extracted copy in `x/`, Mixin scan in `scan/`). Nothing was run from the jar.

Labels: Measured (a command or hash I ran), Measured by reading (read from the jar's class files or `mods.toml` or the Mixin config with `javap`/`strings`), Claimed (author's text), inference.

No stopper: the 1.20.1 Forge file loads on Forge 47 and Minecraft 1.20.1 as its `mods.toml` reads.

## 1. Identity

- Name: Lazy Chunk Load (`mods.toml` `displayName`). Mod id `lazychunkload`. Author `hxwi1` (`mods.toml`, Measured by reading). Modrinth team `ldYWsxKP`.
- Kind: mod (Forge, server-side chunk loading throttle and preload).
- Slug: `lazy-chunk-load` (Modrinth). Modrinth: https://modrinth.com/mod/lazy-chunk-load (project id `ZsyQkd1s`, Measured, Modrinth API v2).
- CurseForge: none found. Searched the CurseForge API (`/v1/mods/search`, gameId 432) for `lazy chunk load`, `lazychunkload` and `lazy chunk`: the results are `LazyChunkLoading` (1511475, a different project; its 1.20.1 listing has 0 files per the candidate list) and `Shadowed's No More Lazy Chunk Loader` (1632754, a different project). Measured.
- Repository: none. The Modrinth project JSON has `source_url: null`, `issues_url: null`, `wiki_url: null`, `discord_url: null`, `website_url: null` (Measured). The jar has no source link in its `mods.toml`. The README (Modrinth body) names no repository.
- Official site and wikis: none listed (Measured, as above). `docs/modlist.md` Sites column: `-` (inference from the absence of any link).

## 2. Release

Newest file for 1.20.1 on Forge (Modrinth version list, Measured):

- Version: 1.3.0
- File name: `lazychunkload-forge-1.3.0.jar` (size 54555 bytes)
- Date: 2026-07-19 (Modrinth `date_published` 2026-07-19T10:53:28Z)
- Release type: release (Modrinth `version_type`)
- Hash (Measured, this download from the Modrinth CDN): sha512 `23459bd359f9b773c8e0a86a1056fed3617b5748c9bfa9c238516b6a2d5b623148aecb3833b428d935bc86e14f0bc949b000a084193044479853e76eb97c0bb1`; sha1 `7838971ab636968fb40f353c087e7c5b46dc9e84` (matches the Modrinth file record).
- Loader and Minecraft range from the jar (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`, forge dependency `[47,)`, minecraft dependency `[1.20.1,1.21)`. The jar is a Forge build. `META-INF/MANIFEST.MF` has `Implementation-Version: 1.3.0`. The Mixin config is `lazychunkload.mixins.json`.
- The Modrinth file record says `loaders: ["forge"]`, `game_versions: ["1.20.1"]`, matching the jar.
- Loads on Forge 1.20.1: yes, as `mods.toml` reads (Measured by reading). Not run in a game (not checked, see section 10).

## 3. Downloads and future

- Modrinth downloads (project total, all versions, counted on 2026-12-07): 20193 (Measured, API). The project's `followers`: 29. Category `optimization`, additional categories `game-mechanics`, `management`.
- Modrinth downloads of the 1.20.1 Forge versions (per version, Measured): 1.3.0 Forge 3125; 1.2.0 Forge 699; 1.1.0 Forge 25. The project total is mostly the Fabric and NeoForge files (for example, 1.3.0 Fabric 26.x 3925, 1.3.0 NeoForge 1.21.1 6143).
- CurseForge downloads: none (no project found).
- Project dates (Modrinth): published 2026-06-17, updated 2026-07-19 (Measured).
- Release history on Modrinth, 1.20.1 Forge: 1.1.0 (2026-06-18), 1.2.0 (2026-06-24), 1.3.0 (2026-07-19). No newer Forge 1.20.1 file as of 2026-12-07 (Measured).
- Last commit: not known. No repository is listed, so no last-commit date (`docs/modlist.md` shows `-`).
- Open and recent issues: no issue tracker is listed (`issues_url` null). Not checked.
- Direction, Claimed (Modrinth body and changelog of 1.3.0): the 1.3.0 release added NeoForge 1.21.1, Fabric 1.21.x and Fabric 26.1 builds and an independent 26.1 core. The Forge 1.20.1 file is the same 1.3.0 release (the changelog lists its fixes for the unload default; the 1.20.1 Forge line has no separate changelog). Inference: the author's work went to the other loaders in July 2026 and the 1.20.1 Forge line got the same build.
- Changelog 1.3.0 (Claimed, Modrinth): unload strategy (off by default), hotspot tracking, dimension whitelist and blacklist, a stats collector, and a fix of a regression that came from the unload default being on (the default was then changed to off). The changelog states the default is off: confirmed in the config defaults below.

## 4. Function

What it is for (Claimed, Modrinth description): "The vanilla chunk loading system schedules a massive number of chunks around the player all at once, causing instant server CPU overload and TPS collapse." It throttles that load by CPU use and preloads ungenerated chunks when the player stands still.

What the jar does (Measured by reading the class files and the Mixin config):

The layer is the server's chunk ticket and chunk loading system, plus a background preload of chunks. It is not world generation, not LOD generation and not pregeneration of a whole area. The three Mixins (`lazychunkload.mixins.json`, common, `required: true`, `client: []`, `server: []`) are:

1. `MixinServerChunkCache` on `ServerChunkCache.runDistanceManagerUpdates` (the method is `m_8489_()Z` in the refmap, read from `lazychunkload.refmap.json`). A Redirect replaces the call `DistanceManager.runAllUpdates(ChunkMap)` (`m_140805_`) in that method. Logic as read in the bytecode: if the scheduler says "in the critical path" (a chunk request on the main thread), the update always runs; otherwise, if `ChunkLoadScheduler.shouldThrottleMain()` is true, the update returns false and is skipped for that tick; otherwise it runs. So the throttle is a per-tick on/off of the whole ticket update, not a per-chunk budget. This is the step where tickets turn into chunk load tasks.
2. `MixinServerChunkCache` on `ServerChunkCache.getChunkFutureMainThread` (`m_8456_`), HEAD and RETURN: `enterCriticalPath()` and `exitCriticalPath()`. This marks a main-thread chunk request, so the throttle above does not apply inside it.
3. `MixinChunkMap` on `ChunkMap.tick(BooleanSupplier)` at HEAD: calls `ChunkLoadScheduler.resetTickCounter()`.
4. `MixinMinecraftServer` on `saveAllChunks` (HEAD and RETURN): `ChunkLoadScheduler.pause()` and `resume()`, so chunk loading pauses during a save.

Other parts (Measured by reading, names of the classes and their string constants): `LazyChunkLoad` (Forge event handler, `TickEvent.ServerTickEvent` and `ServerAboutToStart`/`ServerStopping`): once per server tick it reads the CPU and MSPT load (`CpuMonitor`, `MsptMonitor`, `MemoryMonitor`), calls `ChunkLoadScheduler.processPreload(level)` for each level, `PlayerTracker.onPlayerTick`, `UnloadStrategy.tick` (only when unload is enabled), `ChunkyIntegration.tick`, and `EmergencyLoader.loadAround`. `ChunkLoadScheduler` holds the preload queue (`MAX_QUEUE_SIZE` 500, `SCAN_BATCH` 200, `MAX_PRELOAD_PER_TICK_IDLE` 2, `MAX_PRELOAD_PER_TICK_BUSY` 1, `PRELOAD_COOLDOWN_MS` 3000). `MovementPredictor` predicts the player's path 2 seconds ahead (`PREDICT_HORIZON_SECONDS` 2.0, 4 samples, `MIN_PREDICT_SPEED` 0.5) for ordering. `HotspotTracker` saves to `lazychunkload_hotspots.json` (from the strings of the class).

The preload is generation, not a speed-up of generation. It asks the server for chunks that do not exist yet, so the vanilla generator (and every installed generation mod on it) runs for them. Inference from `processPreload` and the README's "preloads ungenerated chunks": the preload calls the same `ServerChunkCache` path as vanilla, so it uses the installed noise and structure code. The jar contains no Mixin on the generator (`NoiseBasedChunkGenerator`, `ChunkGenerator`, structures or I/O). Measured by the Mixin list above.

Description versus source (where they differ):

- Config file name. The README says `config/lazychunkload.json` and `config/lazychunkload-runtime.json`. The jar registers its main config as `ModConfig.Type.COMMON` through Forge's `ForgeConfigSpec` (Measured by reading `LazyChunkLoad`), so the main file is a TOML file under the Forge naming for a common config (inference: `lazychunkload-common.toml`, the Forge default; not read from a file). The runtime file `lazychunkload-runtime.json` is read by `RuntimeConfig` (Measured, string constant). So the README's `.json` main config does not match the jar. The default values in the README table match the code's defaults for the keys checked (see section 5).
- The README says the preload runs when the player stands still and "uses idle CPU". The code has `preload_speed_threshold` (default 0.22) and `ChunkLoadScheduler` `preloadThrottled`/`isPreloadingThrottled` (Measured by strings). Inference: the preload is paused while the player moves fast; this is the key name, not traced in full.
- "Does not modify chunk generation algorithms": true for the Mixins listed (none on the generator). The preload does generate chunks (above).
- "Fully compatible with optimization mods like C2ME, Lithium, and VulkanMod": Claimed, not tested. The jar's conflict detector (`ModConflictDetector`) lists C2ME, FasterChunk, FastLoad, ServerCore, tick-rate mods, Folia and Geyser as "conflicts or compat" (Measured by strings in the class), so the author expects those to matter; the content of those lists was not fully read.
- The README says singleplayer "works perfectly fine". Claimed. The Mixins target the server (`MinecraftServer`, `ServerChunkCache`, `ChunkMap`), which the integrated server runs in the client JVM (inference). Not run.

## 5. Defaults

Config (ForgeConfigSpec, defaults read from the static initializer of `LazyChunkLoadConfig`, Measured by reading the `ldc`/`iconst` values; `defineInRange(name, default, min, max)`):

| Key (section) | Default | Range | Meaning (from the jar's comments) |
| --- | --- | --- | --- |
| `cpu_threshold` (loading) | 0.85 | 0.1 to 1.0 | CPU use below this: chunk loading unlimited |
| `mspt_threshold` | 45.0 | 0 to 50 | MSPT above this throttles even at low CPU; 0 disables (comment) |
| `memory_threshold` | 0.85 | 0 to 1 | heap use above this throttles (comment: to avoid Full GC) |
| `max_budget` | 50 | 1 to 500 | ticket updates per tick at the threshold |
| `min_budget` | 2 | 0 to 50 | ticket updates per tick at 100 percent CPU (read as the budget floor; the Mixin uses on/off per tick, see section 4) |
| `warmup_ticks` | 200 | 0 to 1200 | throttling off for this many ticks after server start |
| `distance_weight` | 0.5 | 0 to 1 | priority of closer chunks |
| `direction_weight` | 0.4 | 0 to 1 | priority of chunks ahead |
| `aging_weight` | 0.1 | 0 to 1 | priority of chunks unloaded long ago |
| `direction_multiplier` | 5.0 | 1 to 20 | direction bonus |
| `speed_threshold` | 0.1 | 0 to 10 | speed above which the player is "moving" |
| `aging_factor_ms` | 10000 | 1000 to 120000 | ms counted as "aged" |
| `prediction_weight` | 0.3 | 0 to 1 | weight of the predicted path |
| `hotspot.enabled` | true | | hotspot tracking |
| `hotspot.threshold` | not read (the default argument is not in the bytecode I read) | 1 to 100 | accesses to mark a hotspot |
| `hotspot.retention_ms` | 30000 | 5000 to 300000 | retention of hotspots |
| `preload.enabled` | true | | background preload |
| `preload.delay_seconds` | 1 | 0 to 30 | standing still before preload starts |
| `preload.radius` | 64 | 1 to 128 | preload radius in chunks |
| `preload.speed_threshold` | 0.22 | 0 to 10 | (name only; its effect traced by name, see section 4) |
| `unload.enabled` | false | | unload strategy (off, changed in 1.3.0) |
| `unload.always_on` | false | | unload even when memory is fine |
| `unload.interval_ms` | 30000 | 1000 to 600000 | |
| `unload.batch_size` | 50 | 1 to 5000 | |
| `unload.min_age_ms` | 120000 | 1000 to 600000 | |
| `unload.min_distance` | 16 | 1 to 64 | |
| `dimensions.whitelist`, `dimensions.blacklist` | empty | | dimension filter (set of strings) |
| `debug.log_loading` | false | | log loading detail |
| `debug.performance_tips` | true | | performance tips in the log |

Runtime file (`lazychunkload-runtime.json`, read by `RuntimeConfig`; defaults from the README table, not re-read in the constructor): `limit_enabled` false (true disables CPU limits), `tips_disabled` false.

The preload is on by default and the unload is off by default. The main feature (throttle plus preload) is on with the defaults. Measured by the defaults above.

Settings that would have to ship, if any (inference): none is needed for the default behaviour. A per-key change would be under `config/` (enforced server setting) for the server. The pack has no shipped setting for this mod. The file would be `config/lazychunkload-common.toml` (inference from the Forge name; not in `.claude/refs/settings.md`).

Default key bindings: the jar has no `KeyMapping` and no key strings (checked with `grep` of the classes for `KeyMapping`, `key.` and `Keybind`: no hit). No key binding is added by this mod. The key rule of `.claude/refs/notes.md` line 11 does not apply.

## 6. Dependencies and side

Dependencies (Measured by reading `META-INF/mods.toml` in the jar; the Modrinth version record also has `dependencies: []`):

- Forge `[47,)`, mandatory, `side="SERVER"`. Installed: Forge 47.4.28 (pack.toml). In range.
- Minecraft `[1.20.1,1.21)`, mandatory, `side="SERVER"`. In range.
- No other mod is required. No library is needed. Cupboard, Carbon Config and the C2ME ports are not needed. The optional names in the mod's code (C2ME, FasterChunk, FastLoad, ServerCore, Chunky) are conflict or compatibility checks only, not dependencies (Measured by reading `ModConflictDetector`). Chunky is also read by reflection (`ChunkyIntegration`, `org.popcraft.chunky.ChunkyProvider`, optional).

Side:

- Jar: the Mixin config has `"client": []` and `"server": []` with the three Mixins under `"mixins"` (common). The `mods.toml` dependencies say `side="SERVER"`. No `clientSideOnly` and no `displayTest` line in `mods.toml` (Measured by reading).
- Modrinth listing: `client_side: unsupported`, `server_side: required`, file `environment: server_only` (Measured, API). The listing is consistent with the Mixins targeting the server.
- The pack needs it on a PC in singleplayer or LAN (the integrated server runs the Mixins in the client JVM; inference from the target classes) and on the dedicated server. So the pack value is `side = "both"`. packwiz, reading the Modrinth `server_only` environment, would write `side = "server"` (inference from the environment field; not run). With `server`, the PC instance would not get the jar. Set by hand, as with the other server-only mods, if it is added.
- The README says clients do not need the mod. That is Claimed, and it is for multiplayer clients only: the integrated server of a singleplayer world does need it.

## 7. Conflicts with the installed mods

Same function among the installed mods: none that throttles or preloads chunk tickets. The installed mods that touch the chunk path are listed under the Mixin overlap below. Not installed and of the same family: the Better Chunk Loading, Chunk Sending and the other candidates of this topic (other profiles).

Options that the installed mods already ship (for the chunk path): ModernFix `mixin.perf.remove_spawn_chunks` (`.claude/refs/settings.md` line 287) removes the spawn-chunk load. Not the same job (it does not throttle or preload). Harium (Lithium) ships chunk-path Mixins: `alloc.chunk_ticking` (Redirect on `ServerChunkCache.tickChunks`), `world.chunk_access` (Overwrite on `getChunk`), `world.player_chunk_tick` (Overwrite on `ChunkMap` `m_140184_`) (Measured, installed-mixins.tsv).

Mixin scan (Measured): `mixin_scan.py` on the candidate jar gives 9 rows (3 Mixin classes, 6 injector rows, 0 Overwrite, 0 ModifyConstant, 1 Redirect). `mixin_overlap.py` against `<work dir>/installed-mixins.tsv` (11275 rows from the 196 installed jars, Measured) reports:

- Same class and method as an installed mixin: 3 pairs, hard-conflict candidates: 0 (by name as written).
  - `ChunkMap.tick`: ModernFix (Inject). Kind Inject on both: shared, not hard.
  - `MinecraftServer.saveAllChunks`: Fastquit (Inject). Shared, not hard.
- The Redirect of this candidate is on `ServerChunkCache.runDistanceManagerUpdates` (the refmap resolves it to `m_8489_()Z`). The installed index contains no Redirect on `DistanceManager.runAllUpdates`, so no hard conflict by name.

Read by hand, because the scan compares names as written (per the brief):

- Harium `world.chunk_access` `ServerChunkManagerMixin` (Lithium) has an Overwrite on `m_7587_`. The Harium class declares `public ChunkAccess m_7587_(int,int,ChunkStatus,boolean)`, which is `ServerChunkCache.getChunk(int,int,ChunkStatus,boolean)` by its signature (Measured by `javap`). Its refmap maps its `tick()Z` Inject and `initChunkCaches()V` Inject to `m_8489_()Z` and `m_8488_()V`. Not a hard conflict by the rule (the candidate does not hook `getChunk` or `m_7587_`), but the candidate's hook `getChunkFutureMainThread` (`m_8456_`) is not called on Harium's `getChunk` path. Measured by bytecode: Harium's `m_7587_` calls its own `getChunkBlocking`/`getChunkOffThread`, which never call `m_8456_`. So on the Harium path the critical-path flag (`enterCriticalPath`) is not set. Harium's `getChunkBlocking` calls `m_8489_()` (`runDistanceManagerUpdates`) directly (Measured in bytecode), so the candidate's Redirect still runs there, but without the critical-path flag: if the throttle is on at that moment the ticket update is skipped, and the blocking loop of Harium waits for the next tick. Effect on game speed or a stall: inference, not run.
- Harium `world.chunk_access` also has an Inject HEAD on `tick()Z` (`m_8489_`, the same method as the candidate's Redirect host). The candidate's Redirect is on an INVOKE inside that method, not on the HEAD, so they are shared, not a hard conflict by the rule. Harium's HEAD inject (`preTick`) only updates a time field (Measured in bytecode), so it does not cancel the method.
- ModernFix `chunk_deadlock` `ServerChunkCache_CurrentLoadingMixin` Injects `getChunk` (installed; Measured in the installed index). Not on the candidate's hooks. Noted for the researcher: this is an installed pair that the candidate does not change.
- Distant Horizons (`distanthorizons` 3.3.3): its server Mixins are on `ChunkMap.save` (Inject) and on `ChunkGenerator` (CLASS rows only in the index; not read in full). None on the candidate's methods (`runDistanceManagerUpdates`, `getChunkFutureMainThread`, `ChunkMap.tick`, `saveAllChunks`). Shared classes: `ChunkMap` (the candidate's `tick` Inject; DH's `save` Inject). Not hard by the rule.
- Fast Noise (`zfastnoise`): Redirects on `NoiseBasedChunkGenerator` methods (`m_224291_`, `m_213974_`). The candidate does not touch the generator. No overlap.
- Turbo for Distant Horizons: not in the Mixin index rows read here. Turbo's chunk path: not read (its Mixins were not checked against the candidate by hand; the scan found no name match).
- The Mixin scan's row counts: 196 installed jars read, the scan covers names as written only. Names of SRG-only targets in the installed rows (`m_...`) were compared by hand for the chunk classes (above).

Thread-safety and worldgen mods (Twilight Forest, Deeper and Darker and the others installed in `modpacks/ohm/mods/`): the candidate does not change the generator or the chunk threads. Its work runs on the server thread (`ServerTickEvent`, the `ChunkMap.tick` Inject, the `ServerChunkCache` calls on the main thread; Measured by the hooks). The preload asks the same main-thread path as vanilla, so the modded generators see the same calls as they do now (inference). No thread-safety hazard is known for this candidate. Not tested with the modded worldgen.

Other conflicts: the candidate reads `ChunkyIntegration` (Chunky's `ChunkyProvider` by reflection). Chunky is not installed (not in the pack). Measured.

## 8. Issues

No issue tracker is listed (Modrinth `issues_url` null; no repository). Reviews: the Modrinth page shows 29 followers. No review text was read. Negative points found in the author's own text (Claimed):

- Compatibility: the README says "fully compatible with optimization mods like C2ME, Lithium, VulkanMod" (Claimed, not tested). The jar's conflict detector knows about C2ME, FasterChunk, FastLoad, ServerCore, tick-rate mods, Folia and Geyser (Measured by strings).
- Bugs fixed in 1.3.0 (Claimed): a performance regression from the unload default being on. The default is now off, so this is a fixed problem, not an open one.
- The config file name in the README (`.json`) does not match the jar's Forge config (`.toml`), see section 4.
- Heavy: the preload can generate up to 64 chunks of radius around the player when idle (the default), so it uses server CPU and disk when the server is idle (Measured: default `preload.enabled` true, radius 64, with the queue and per-tick limits above). Its effect on TPS was not measured.
- Complicated: 30-plus keys in two files (section 5).
- Game balance: the mod changes only the timing of chunk loading; it does not change the terrain or the mob or player balance (inference from the Mixins).
- Items not checked: no open issue, no review, no test in a game.

## 9. Checks

`Func` ✓ (jar read: Mixins, config, classes), `Future` ~ (Modrinth dates and changelog only; no repository, no issue tracker: last commit and issues not checked), `DL` MR (Modrinth only; CurseForge project not found by the API search), `Build` ✓ (Forge 1.20.1 file and its `mods.toml` read, dependencies read: Forge and Minecraft only), `Conf` ✓ (Mixin scan of this jar against 196 installed jars, 11275 rows: 0 hard conflicts by name; 3 shared pairs; one hand-read overlap with Harium, see section 7).

## 10. Not checked

- In-game behaviour: nothing was run (the jar is untrusted; no server or client started). The throttle's effect on the fast-travel case and on the late chunks is not measured.
- The fast-travel case in code, in short: the throttle skips the whole ticket update of a tick when CPU, MSPT or memory is over its threshold (unless warmup or in the critical path). The emergency loader loads a radius of 4 chunks (`DEFAULT_EMERGENCY_RADIUS` 4, at most 64 chunks a call) when the player changes dimension, respawns, or stands in an unloaded chunk (the reason strings `dimension-change`, `respawn` and "in unloaded chunk" are in `LazyChunkLoad`, Measured by strings). Beyond the 4-chunk ring the ordinary throttled ticket path applies. Whether a vehicle or flight at speed gets the ring in time: not measured. The mechanism is in the code, the timing is not.
- The full `ChunkLoadScheduler.processPreload` and `ChunkTask` ordering was not read line by line (strings and bytecode calls only). The preload's exact call (which `ServerChunkCache` method) was not confirmed beyond the names above.
- The `preload.speed_threshold` meaning was read from its name and the class strings, not traced.
- The CurseForge project does not exist under this name (API search), so no CurseForge download count.
- The Harium interaction (section 7): read from bytecode, not run. A stall with Harium's `getChunk` path is an inference.
- Turbo for Distant Horizons and Distant Horizons: their Mixins were not read in full against the candidate's methods beyond the names in the index.
- The Modrinth `server_only` environment and the `side` value of packwiz: read from the listing, not from a packwiz run.
- The main config's file name on disk was not read (no file is created by a run).
- No repository: no source read, no clone. Behaviour is from the jar's class files only (decompiled by reading `javap -c` output and string constants, not by a decompiler).
