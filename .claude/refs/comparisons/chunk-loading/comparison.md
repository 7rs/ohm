# Comparison: chunk loading, chunk sending, chunk generation and pregeneration

Topic: `chunk-loading`. Written 2026-12-07 by mod-researcher (`synth` run) from the 27 profiles in `profiles/` (26 candidates and `no-mod`). Facts only where labelled; the decision is the user's.

Question (the user, 2026-12-07, Japanese; answered in English here): "How is it? Is everything other than a batch tool such as Chunky meaningless in the end, because Distant Horizons does the loading?" The candidate under the question is Better Chunk Loading (https://moddex.gg/mod/better-chunk-loading-forge-fabric, the CurseForge project 899487; the moddex page was not fetched, it answers 403).

Labels: **Measured** (a tool, API or hash gave it, or a file was read by a script in this run), **Measured by reading** (source or bytecode read in a profile), **Claimed** (author or listing text), **inference** (reasoning, not run). Nothing was run in a game or on a server. Work folder: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/`.

Checks this run did itself (Measured): DH 3.3.3 jar contains the config key `pauseIfMovingQuickly` and the methods `cameraMovingFast`, `worldGenThreadsCanRun` (string scan of the installed jar, read only); Turbo 1.6.0 jar contains `ExactGate` with `MAX_SPEED`; Harium 2.0 overwrites `ServerChunkCache.m_7587_` (`getChunk`) in `world.chunk_access` and its default is `true` (installed index and the default properties file); Modrinth lists DH 3.4.0-1.20.1 as a release of 2026-12-03; the CurseForge file list shows `downloadUrl` null for Chunk Prefetcher, Shadowed's NMLCL, HariChunk, Driftload (chunk-lite) and HariPlayer's CurseForge file; Better Chunk Loading's `smartChunkLoadingSpeed` is read (see Records), Chunkwarm's `flyAhead` default is `true` (constructor bytecode).

## 1. Answer to the question

Not meaningless, but the premise is only half right: Distant Horizons (DH) does not load the chunks a player walks on. Layer by layer:

1. **Vanilla near ring (inside the view distance).** Vanilla loads, generates and sends these chunks. DH does not put vanilla chunks into the world in the pack's mode. DH's `chunkGeneratorMode` is `FEATURES` (default, `generation.chunkMode`); only `INTERNAL_SERVER` ("Full - Save Chunks") asks the game's server for each chunk, and the pack does not use it (Measured by reading, no-mod profile). Turbo's exact pass builds its own `ProtoChunk` objects and writes DH's data, not vanilla chunks (inference from the calls, not run). So the chunks that arrive late when a player moves fast are vanilla's, and DH has no hand in them.
2. **DH far ring (LOD, beyond the render distance up to 64 chunks).** DH generates LOD data for it, from noise (Turbo sets `generation.plan` to `SURFACE_ONLY`, the rough path) and, in singleplayer, from real terrain for the ring 8 to 16 chunks (Turbo `exact_radius` 16). DH also pauses. Measured: the DH 3.3.3 jar has `pauseIfMovingQuickly` and `cameraMovingFast`/`worldGenThreadsCanRun` in `ThreadPoolUtil`; the no-mod profile read the gate: DH's world-generation threads stop while the camera's rolling average speed is above 20 blocks per second (default `pauseIfMovingQuickly` true). Turbo's exact pass waits above 10 blocks per second and while a server tick is over 35 ms (`ExactGate`, read in the profile). So during fast travel the LOD layer is exactly the one that stops.
3. **So the gap in the fast-travel case.** Nothing installed sends or generates the vanilla near ring ahead of a fast mover, and DH's own pause is not addressed by any candidate. Every profile says the fast-travel effect of its candidate is inference: no candidate was measured on late chunks, and the records have no issue about late chunks while flying (`.claude/refs/issues.md` has the open view-distance point at line 467 and the worker-thread point at line 477 only).
4. **Candidates that do something real on the vanilla layer** (ranked in section 3). They change the order or the timing of work at the move (ticket rings ahead, sending order, fly-ahead generation), not the cost of generating a chunk. Each one's effect on arrival time is unmeasured.
5. **Pregeneration.** A batch tool (or the vanilla `/forge generate`) is the only route in this set that moves generation of vanilla chunks out of the moment of the move: the chunks are on disk before the player walks in. It helps the near ring only where the area was explored before; it does not change the DH far ring under the pack's plan (section 4). `/dh pregen` fills DH's LOD data, not vanilla chunks, and only on a dedicated server.
6. **No-install lever, already recorded as open.** A dedicated server keeps `view-distance` and `simulation-distance` at 10 by default, which is 441 chunks per player against 289 for the pack's client values of 8 (`.claude/refs/issues.md` line 467). Measured by reading the vanilla default; the effect on arrival time is not measured. The integrated server's values were not read.

So: a batch tool is the only route that takes the generation out of the move, but it is not a route the records accept (section 4). The runtime candidates are not meaningless in principle, but none is shown to matter in this pack, and the two most-cited ones carry hard Mixin rows (section 6).

## 2. What the installed set already covers

| Installed | Layer | What it does (measured where marked) | Gap left |
| --- | --- | --- | --- |
| Distant Horizons 3.3.3 | DH LOD | Draws LOD beyond the render distance; generates LOD in `FEATURES` mode; `pauseIfMovingQuickly` on | Does not load vanilla chunks; pauses above 20 blocks/s |
| Turbo for DH 1.6.0 | DH LOD ring | `SURFACE_ONLY` plan from noise; exact pass 8 to 16 chunks with real terrain, singleplayer only (`exact_radius` 16, `exact_radius_server` 0); pauses above 10 blocks/s (Measured by reading) | Exact pass only in singleplayer; pauses at speed |
| Fast Noise 1.0.13 | Noise fill | Speeds `NoiseBasedChunkGenerator` noise and biome fill (both switches true) | Speeds generation, does not order it |
| ModernFix 5.27.91 | Spawn, allocation, deadlock | `remove_spawn_chunks=true` (shipped); `worldgen_allocation` default (on by inference) | Does not change tickets or sending |
| Harium 2.0 | Chunk access and ticking | `world.chunk_access` (Overwrite of `ServerChunkCache.getChunk`, default true, Measured), `chunk.serialization`, `alloc.chunk_ticking`, `gen.chunk_region` (defaults true) | Competes for the same methods as several candidates (section 6) |
| Architectury API, FerriteCore, Structure Layout Optimizer, Async Locator | Library, palettes, structures, locating | Not chunk loaders | none for this topic |
| Embeddium 0.3.31 | Client chunk build | Replaces the vanilla chunk renderer | none for this topic |

## 3. Layers and what each candidate does (per layer)

Labels per row: "real" means the code acts on that layer as shipped (Measured by reading, the profile); "not real" means nothing active by default; "only with" means a switch or a dependency is needed.

### 3a. Vanilla near ring: loading, generation requests, sending

| Candidate | Action | As shipped | Note |
| --- | --- | --- | --- |
| Better Chunk Loading 5.4 | Own ticket ring around the player (view radius, FULL minus 2), prediction ring ahead (`predictionarea` 7, about 3 chunks ahead at view 10), newest-first queue, `preventWalkUnloaded` | Real, default on (`enablePrediction`, `enableSmartChunkLoading`, `preventWalkUnloaded` true) | Needs Cupboard; hard row with Harium (section 6); open #48 (queue stall), #43 (hang); no Forge release since 2025-02-19 |
| Lazy Chunk Load 1.3.0 | Ticket throttle by CPU and MSPT, idle preload (radius 64), emergency ring of 4 chunks on dimension change or respawn | Real, default on (preload true, unload false) | The throttle skips a whole ticket update when CPU is above 0.85 or MSPT above 45; on a loaded server it can slow the ring |
| NiceLight Async Loader 5.2.8 | Velocity prefetch: walking 3, sprinting 5, flight 18 chunks, tickets 60 ticks; idle rings of radius 3 | Real, default on | Its "async" keys have no reader (`enableAsyncChunkLoading`, `enableFastChunkDispatch`, `enableMultiThreadUnthrottler`) |
| Chunkwarm 1.10.0 | Fly-ahead: players faster than 11 blocks/s get `FULL` requests just beyond the view distance (8 chunks, 24 in flight, budget 20 ms per tick, 200 blocks/s cap) | Real, default on (`flyAhead` true, Measured in the constructor). The in-game status text says "off" and is wrong for the default | No Mixins; teleports excluded |
| SuperChunk 0.6.1 (merged) | Predictive corridor: ahead of players at 8 blocks/s or more, 4 s lookahead, 5 chunks wide, tickets through its C2ME no-tick pipeline; teleports (above 16 blocks per tick) excluded | Real, default on (`player.predictiveGen` true) | A merged mod of C2ME, VMP, ScalableLux, Lithium and Noisium code; 101 hard rows with Harium and Solix (section 6) |
| Unium 2.0.1 | `flightNoWait` (creative flight, spectator and teleport do not wait for unfinished terrain); previews while chunks load; `prefetch` off | Real: `flightNoWait` true; prefetch is not shipped (`prefetch` false) | 7 hard rows (section 6); PolyForm Shield licence |
| HP: HariPlayer 2.0 | Async chunk load on login and portals (12 loads in flight), chunk send queue nearest-first, optimized entity tracking, ticket propagation replaced | Real, default on; send rate limit off (-1) | Server only (Modrinth dedicated_server_only); 2 hard rows (section 6); issue #2 (Chunk Sending) unanswered |
| Chunk Sending 4.1 | Send queue per player, nearest first and along the look direction, cap 15 chunks per player per tick (45 in singleplayer, 3 times), packet cache for 5 minutes | Real, default on | Needs Cupboard; 0 hard rows; a chunk not loaded yet waits in the queue (it does not make generation sooner) |
| Three Dash 0.6.0 | Chunk send pacing: 20 ms of packets per player per tick, nearest first, holds back when the tick is long (45 ms) | Real, default on (`chunk_send_budget_ms` 20) | Its `ChunkMap.move` pacing hook is a hard row with Harium (section 6) |
| Load My Chunks 1.2.5.1 | Keeps chunks loaded and ticking; overtick shutoff at 5 ms per chunk | Real, but the function is keeping chunks loaded, not speed (Measured by reading) | Architectury needed (installed); `required: true` Mixins target C2ME classes (section 6) |
| Chunk Schedudeler 0.9.1 | Keeps the chunks of a placed block forced, at most 8 groups per 80 ticks | Real for keeping loaded; no speed (Measured by reading) | Beta, last change 2024-12-17 |
| Chunk Optimization 1.0.2 | (Its chunk loading claim is not in the code; see 3b) | Not on this layer | - |
| Driftload 1.03 (client) | Upload cap, render-distance clamp, directional unload, memory unload | Not real: every gate is off by default, and the upload cap switches itself off under Embeddium (Measured by reading) | Client only |
| QuantumChunks 1.0 | Runs chunk generation and I/O on its own region pools (2 CPU threads, 3 I/O threads by default) | Real on the pool, not on fast travel (no ticket or priority hook) | Last release 2025-08-10; default 2 threads |
| Chunk Prefetcher (1.0.1 beta) | Claimed: buffer of prepared chunks, fast-movement settings | Not checked: no jar (CurseForge `downloadUrl` null, CDN denied) | Claims only |
| Shadowed's NMLCL (1.0.3 beta) | Claimed: async threading and throttling of lazy chunk loading | Not checked: no jar (`downloadUrl` null) | Claims only |

### 3b. World generation (noise, features, structures, I/O of the generator)

| Candidate | Action | As shipped | Note |
| --- | --- | --- | --- |
| C2ME Forge port 0.2.0-forge.9.9.6 (beta) | Worker pool for worldgen, threaded chunk I/O, lighting pool, no-tick ring | Real, default on, pool 4 workers at a 4 GiB client heap (Claimed formula, computed) | 6 hard rows (5 active); the `c2me` alias changes ModernFix and DH behaviour |
| HC: HariChunk 1.0.2-hotfix | C2ME fork: worldgen executor, async I/O (off with Harium), no-tick | Real for noise and biome on workers; `allowThreadedFeatures` false | 8 hard rows (6 active); experimental (author) |
| FastChunkGen 0.48 | Worldgen pool, micro-optimisations, ticket slots, mid-tick chunk tasks | Real, default on; async chunk I/O off because Harium is present (source) | 6 hard rows; open #37 (crash above render distance 48), #41 (slow generation), #44 (freeze) |
| ChunkOpt (Gvoper) 1.1 | Generation waves on workers, chunk I/O and packet work, spawn ticket redirects | Real, default on (no switch to turn it off) | Modrinth only, licence ARR (forbids third-party hosting, Claimed); 3 hard rows (section 6) |
| Bye?Pregen 1.1.3.3 | Generation cost: arena storage, surface cache, placed-feature local optimisations, flat cache | Real, default on for the worldgen arena and surface cache (Measured by reading the 1.20.1 jar) | The repository has 1.21.1 code only; its scanner hard rows are gated off by Harium and YA lighting (section 6) |
| TerrainGraph 0.1.3 | Memoises density functions inside each `NoiseChunk` | Real, default on; the author's gain is measured with ByePregen 1.1.2.4 only | 0 hard rows; second traversal needs ByePregen 1.1.2.4 exactly (not 1.1.3.3) |
| Three Dash 0.6.0 | Structure template cache, ring position memo, jigsaw hooks (off by default), autosave slicing | Real: structure and tick work, default on (`enabled` true) | 5 applied hard rows with Harium and ferrite-core (section 6); the 8x claim is for C2ME and Lithium on 26.x |
| NiceLight 5.2.8 | Structure generation speed-ups, spawn radius 3, unload batch 200 | Real, default on | 1 hard row by hand with YUNG's API (`prepareLevels` constants) |
| SuperChunk 0.6.1 | C2ME, VMP, ScalableLux, Lithium and Noisium code in one jar | Real, default on | 101 hard rows; two light engines (Solix and ScalableLux) |
| Unium 2.0.1 | Parallel surface, carvers, structures, features; noise and biome passes | Real, default on | 7 hard rows |
| Chunk Optimization 1.0.2 | Skip-and-retry budget for gated features (20 per tick at 20 TPS) | Real, but harmful: the skipped feature is missing from the chunk; the retry has no producer (Measured by reading) | Holes in Waystones and Ice and Fire ore; no Mixin |
| Driftload, Chunk Prefetcher, Shadowed's NMLCL | - | Not in this layer or not checked | - |

### 3c. Distant Horizons LOD generation

- No candidate changes DH's own generator or its pause gates. The DH-related candidates are SuperChunk (a DH batch patch, hash-gated to DH 3.3.3's methods, on when DH is installed, Claimed in the profile) and Turbo (installed).
- C2ME Forge sets the `c2me` mod id, so DH takes its C2ME chunk-reading path on Forge (Measured by reading DH's bytecode; behaviour not run).
- Under the pack's plan (`SURFACE_ONLY`, the rough path), DH does not read chunks from disk (Measured by reading DH 3.3.3 source, `loadChunksFromDisk = false` for the rough generator). So nothing that makes vanilla chunks faster changes the far LOD ring under the current plan (inference from the plan mapping; DH's core plan source is not in the clone).

### 3d. Batch pregeneration

See section 4.

### 3e. Ranking by layer (the synth's view; "lightest" and "best" are said here only)

- Vanilla near ring, the lightest with a real effect and no hard row: **Chunk Sending** (30 KB jar, Cupboard 33 KB, 0 hard rows, server only, effect on sending order only).
- Vanilla near ring, the one that reaches the fast mover's ring ahead: **Chunkwarm** (fly-ahead, no Mixins, no library, budget 20 ms per tick, default on), with the caveat that its speed claim is for a few milliseconds per tick and is not measured.
- Vanilla near ring, the most complete but the most conflicting: **Better Chunk Loading** (ring plus prediction plus post-processing, Cupboard, open stall and hang reports, one hard row).
- Generation, the lightest with no hard row: **TerrainGraph** (0 hard rows; gain only measured with ByePregen 1.1.2.4).
- Generation, the one most often cited and most conflicting: **C2ME Forge** (beta on CurseForge; 6 hard rows, 5 active).

## 4. Pregeneration: is a batch tool the only meaningful route

Routes that create vanilla chunks ahead of a player:

| Route | Writes vanilla chunks | Runs on | Mixins and hard rows | Library | Last 1.20.1 Forge file | Downloads (CF / MR) | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chunky 1.3.146 | Yes, through the vanilla generator and `getChunkFutureMainThread` (Measured by reading) | Dedicated server and singleplayer (no client code) | 0 Mixins; 0 hard rows | none | 2024-05-06 (stale on 1.20.1; the repository is on 26.x, last commit 2026-11-28) | 43.6 M / 21.1 M | GPL-3.0. `chunky trim` deletes chunks outside the selection. Records say admin tool (`notes.md` line 221) |
| Chunk-Pregenerator 4.6.1 | Yes, through the vanilla chunk tickets; fast existence check reads region headers | Dedicated and singleplayer; commands need op or cheats | 0 hard rows; 5 same-method shared | Carbon Config 2.1.0 (required, 1.3 MB) | 2026-12-06 (active); 11 open issues, incl. a 1.20.1 JourneyMap incompatibility (#144) | 29.6 M / not this project on Modrinth | Its `C` key (Create Waypoint, in-game) breaks the key rule (`notes.md` line 11); no public source |
| Ultra Fast Pregen 16 | Yes; writes region files through the server's I/O worker | Dedicated (threads `max`) and singleplayer owner | 8 hard rows by name resolution: 4 Harium (active by default: `world.chunk_access`, `gen.chunk_region` x2, `shapes.blockstate_cache`), 3 ModernFix, 1 Solix | none | 2026-11-18 | 4,064 / not on Modrinth | Refuses Moonrise; falls back to vanilla generation for some steps when another mod touches them |
| Chunkwarm 1.10.0 | Yes, `FULL` requests through `getChunkFuture` (vanilla path) | Dedicated and singleplayer (op 2 or cheats) | 0 Mixins | none | 2026-12-04 (11 Forge files since 2026-11-10) | 616 / not on Modrinth | Resumes after restart (`chunkwarm.json` in the world); the "dead" `generate` method is unused |
| `/forge generate` (vanilla Forge command) | Yes, through the vanilla `getChunk` in a `WorldWorkerManager` worker | Dedicated and singleplayer | none | none | in Forge 47.4.28 | - | Permission level 4 (inference from `iconst_4`); the rate was not measured; it is the no-install route |
| `/dh pregen` (DH 3.3.3) | No: writes DH's LOD data through `PregenManager` (Measured by reading) | Dedicated server only (Measured by reading) | - | none | in DH 3.3.3 | - | Default radius 32 chunks; under Turbo's plan it draws the rough path (inference) |

Disk, estimate from one sample (Chunky profile: 4 non-empty region files, 8.3 KiB per chunk on average, Estimate, not measured on a run): circle of radius R blocks holds about pi times (R/16) squared chunks:

- radius 500 blocks (Chunky's default in master): about 3,070 chunks, about 25 MiB
- 2,000 blocks: about 49,100 chunks, about 0.4 GiB
- 5,000 blocks: about 307,000 chunks, about 2.4 to 2.5 GiB
- 10,000 blocks: about 1.23 million chunks, about 9.7 GiB

Pregeneration cost in time was not measured. One record fact bears on it: a user report of mobs lagging during Chunky runs (Chunky issue #474, closed, Claimed), and the Chunk-Pregenerator issue about memory growth during pregeneration (#133, closed).

What pregeneration does to DH under Turbo's `SURFACE_ONLY` plan (inference, from the plan mapping and the DH 3.3.3 source at tag 3.3.3):

- The DH rough path (the `SURFACE_ONLY` plan) does not read chunks from disk, so the chunks Chunky writes do not change the LOD ring. The far ring is drawn from noise either way.
- Turbo's exact pass (8 to 16 chunks, singleplayer) would read saved chunks if it runs DH's full path. That was not confirmed: the plan-to-path mapping and Turbo's source were not read (the clone has no `core` module).
- DH's full path, with the pack's default `FEATURES` mode, reads existing chunks from disk (`createEmptyOrPreExistingChunkWrapperAsync`, Measured by reading the DH 3.3.3 source). So a pregenerated area speeds DH only where DH takes the full path.

Is a batch tool the only meaningful route? For the vanilla near ring, among the routes examined, yes: every other candidate changes the order or cost of work at the moment of the move, and none moves the generation itself out of that moment. For the DH far ring under the pack's plan, no route helps (the ring is noise). The records (`notes.md` line 221) say Chunky, Chunksmith and Genesis are admin tools and not part of the pack. Choosing a pregeneration tool reverses that recorded decision, so it is the user's call.

## 5. Singleplayer (integrated server) versus dedicated server

- The same jars run on both. The integrated server is the server, so a server-side candidate runs in singleplayer and LAN as on a dedicated server, with the same config files (Measured by reading the profiles; the integrated server's view distance was not read).
- Turbo's exact pass runs only in singleplayer by default (`exact_radius_server` 0 on a dedicated server). On the dedicated server the DH LOD ring is served by the server for each client: `generation.requestRateLimit` 20 per second and `maxRequestDistance` 4096 (Measured by reading the DH server defaults), so the far-ring generation cost is on the Linux server.
- Chunk Sending multiplies its cap by 3 on the integrated server (Measured by reading `EventHandler`); a dedicated server gets the base value.
- Commands: Chunkwarm, Chunk-Pregenerator and Ultra Fast Pregen need op 2 on a server; in singleplayer that is the cheats or owner setting.
- Client-side parts: Driftload (client only), Unium previews (side both; the preview features need Unium on the client), StutterFix (client targets, see 6). Most candidates are server-only in effect and `side = "both"` in the metafile because the integrated server needs them; this is the rule of `CLAUDE.md`, and the profiles agree.

## 6. Conflicts (Mixin scan, names and by hand)

Scan method: `mixin_scan.py` on each candidate jar, then `mixin_overlap.py` against `installed-mixins.tsv` (196 installed jars, 151 with Mixin rows, 11,274 rows). A hard row is a `@Redirect` or `@ModifyConstant` on the same call, or an `@Overwrite` on a method another mod hooks (the project rule). "Active" is read from the default of the switch or the gate.

Limits of the script, as the profiles found them (say this in every use):
- It compares names as written. SRG names (`m_xxxxx_`) in one jar and Mojmap names in another are not paired. Hard rows found by hand: Better Chunk Loading vs Harium (`getChunk` is `m_7587_`), Three Dash (SRG `PalettedContainer` and `BlockPos` rows), C2ME Forge (`CompoundTag.m_6426_`, `MaterialRuleList.m_207387_`), HariChunk (`ChunkHolder.addSaveDependency`, `ChunkMap.playerLoadedChunk`, `ChunkMap.save`), StutterFix (Overwrite of `Util.backgroundExecutor`, `m_183991_`, against DH's HEAD inject), Unium (`ServerChunkCache.getChunk`, `PalettedContainer.pack`, `BlockableEventLoop.waitForTasks`), HariPlayer (`LocalMobCapCalculator.canSpawn`, Enhanced Celestials' WrapOperation).
- It misses same-constant `@ModifyConstant` pairs when the ordinal differs: NiceLight and YUNG's API on `MinecraftServer.prepareLevels` (constants 11 and 441).
- It does not decode a plugin's runtime gate: a row shown as hard can be off by a gate (Bye?Pregen's Harium and YA gates; ModernFix `worldgen_allocation`, default by inference).

### 6a. Hard rows that are active by default (per candidate)

| Candidate | Hard rows | Active by default | Partner |
| --- | --- | --- | --- |
| Better Chunk Loading | `ServerChunkCache.getChunk` (Redirect inside it) vs Harium `getChunk` Overwrite | Yes (Harium `world.chunk_access` true; BCL's Redirect is on by default). The outcome at launch was not run: Mixin may drop the redirect or fail | Harium |
| Chunk Sending | 0 | - | - |
| Ultra Fast Pregen | 8 (listed in 4) | 4 Harium, 3 ModernFix (`worldgen_allocation` default), 1 Solix (switch not read) | Harium, ModernFix, Solix |
| Chunk-Pregenerator | 0 | - | - |
| Chunky, Chunkwarm | 0 (no Mixins) | - | - |
| C2ME Forge | 6 | 5 (Harium `CompoundTag` x2; ModernFix `MaterialRuleList`, `SurfaceRules` x2 by default; the sixth, `chunk_deadlock`, is expected off by the `c2me` alias) | Harium, ModernFix |
| HariChunk | 8 | 6 (Harium `CompoundTag` x2, ModernFix x3, ChunkHolder by hand); the other 2 need a switch | Harium, ModernFix, DH (switch) |
| FastChunkGen | 6 | 2 with Harium (`CompoundTag`) for sure; 4 with ModernFix are gated by `worldgen_allocation`, which FCG switches off at run time (order not verified) | Harium, ModernFix |
| ChunkOpt (Gvoper) | 3 | 2 (ModernFix Redirects on `prepareLevels`, `remove_spawn_chunks` is shipped true); 1 (`Beardifier.compute` Overwrite vs YUNG's API Inject) | ModernFix, YUNG's API |
| HariPlayer | 2 | 2 (Harium `ClassInstanceMultiMap.m_13533_` Overwrite, `entity_filtering` default true; Enhanced Celestials 2 Core WrapOperation vs HP's Overwrite of `LocalMobCapCalculator.canSpawn`, by hand) | Harium, Enhanced Celestials 2 |
| Three Dash | 6 | 5 (`PalettedContainer` acquire and release vs ferrite-core and Harium; `Level.getBlockState`, `WorldGenRegion.getBlockState`, `Brain`, `ChunkMap.move` vs Harium; `keep_paletted_lock` off by default cancels the lock) | Harium, ferrite-core |
| Bye?Pregen | 24 to 26 by the scanner | 0 with the gates (Harium turns off the palette and tick-list rows; the YA lighting rows are off); the shared rows stay | Harium, Solix (YA only) |
| SuperChunk | 101 | Most (Harium 69, Solix 30, ModernFix 4, FerriteCore 2, SLO 1) | Harium, Solix, ModernFix, FerriteCore |
| Unium | 7 | 6 (Harium 2, ModernFix 3, Dynamic FPS 1; Solix 1 is client and its switch was not read) | Harium, ModernFix, Dynamic FPS, Solix |
| TerrainGraph | 0 | - | - |
| NiceLight | 1 by hand | Yes (YUNG's API `prepareLevels` constants; both mods' ModifyConstant apply) | YUNG's API |
| Chunk Optimization | 0 (no Mixins) | - | - |
| Load My Chunks | 0 hard; 1 soft (Data Anchor `Level.tickBlockEntities`); launch risk: 2 `required: true` Mixins target C2ME classes, C2ME absent (launch test needed, profile) | - | Data Anchor, C2ME (absent) |
| Lazy Chunk Load | 0 hard; 3 soft (ModernFix Inject on `ChunkMap.tick`, FastQuit on `saveAllChunks`, Harium's `getChunkBlocking` calling `runDistanceManagerUpdates` without the critical-path flag) | - | - |
| Chunk Schedudeler | 0 (no Mixins) | - | - |
| QuantumChunks | 0; 3 soft (DH HEAD handler on `Util.backgroundExecutor` writes the same return value) | - | DH |
| Driftload | 0 | - | - |
| StutterFix | 1 by hand: Overwrite of `Util.backgroundExecutor` vs DH's HEAD inject (21 pairs by script, 0 hard) | Yes | DH |
| HC / C2ME / FCG overlap with Harium | see above | | |

### 6b. Pairs that could be installed together (run in this topic)

Overlap reports are in `pairs/` (the scripts are in `scripts/`). The index was the installed set plus the second candidate's rows.

| Pair | Hard rows | Shared method (not hard) | Functional overlap |
| --- | --- | --- | --- |
| Chunk Sending x Better Chunk Loading | 0 | none (CS: `playerLoadedChunk`, `ServerPlayer.tick`, `LevelChunk`, `ServerEntity`) | Both need Cupboard (one copy) |
| Chunk Sending x HariPlayer | 0 | none | Both reorder sending nearest-first |
| Better Chunk Loading x HariPlayer | 0 | `ChunkMap.setViewDistance` (BCL ModifyArg; HP Inject and Redirect); `getChunk` (ModernFix only) | Both change login and view ticket loading |
| Better Chunk Loading x Lazy Chunk Load | 0 | `ServerChunkCache.getChunk` only with ModernFix | Both are ticket throttles and prefetch |
| Better Chunk Loading x NiceLight | 0 | none | Both prefetch tickets ahead |
| HariPlayer x Lazy Chunk Load | 0 (the script's 4 YES rows are HP against Harium and ModernFix: one active, `ClassInstanceMultiMap`, and three gated off by HP's plugin; the Enhanced Celestials pair is by hand) | `ChunkMap.tick` (Inject) | Both load around players |
| Chunk-Pregenerator x Ultra Fast Pregen | 0 | `ServerLevel.<init>` (Redirect vs Ad Astra, Harium, ModernFix), `MinecraftServer.createLevels` (AE2) | Two pregenerators fight for the same chunks and threads |
| TerrainGraph x Bye?Pregen | 0 | `NoiseChunk.<init>` (ModifyArg vs ByePregen's Inject, Redirect and ModifyArg; Iron's Spells Inject) | TerrainGraph's second traversal needs ByePregen 1.1.2.4 exactly |
| Chunkwarm or Chunky with anything | 0 (no Mixins) | none | Pregen does not touch the Mixin set |

Families that should not be combined without a test (inference from the profiles):
- The C2ME family: C2ME Forge, HariChunk, FastChunkGen, SuperChunk (its own C2ME code) and C2ME itself. All write `c2me`-named config and hook the same chunk classes. HariChunk and C2ME Forge both write `config/c2me.toml`.
- Light engines: Solix (Starlight), ScalableLux (inside SuperChunk). The SuperChunk author reports the hybrid saves no light in 1,089 chunks (Claimed, Starlight Forge test).

## 7. Settings needed if one candidate is added

- Better Chunk Loading: Cupboard 4.2 (CurseForge 326652, licence ARR, 33 KB, required `[1.20.1-1.4,)`). Config `config/betterchunkloading.json`, written at startup (Measured by reading Cupboard), so it is a `config/` file, not `extra/config/`. The Harium decision (`mixin.world.chunk_access`) would be a Harium switch, read from `config/lithium.properties` (the file name is a string in Harium's class, Measured by the SuperChunk profile; not verified against Harium's loader). Keys that matter: `enablePrediction`, `predictionarea` 7, `enableSmartChunkLoading`, `smartChunkLoadingSpeed` 1.0, `preventWalkUnloaded` true (holds a move into an unloaded chunk; the player waits).
- Chunk Sending: Cupboard 4.2 (as above). Keys `maxChunksPerTick` 15 and `maxChunksPerTickAll` 80 (Cupboard file name not read). Restart needed for `cacheChunkPackets` and `ItemFrameMaps.enabled` (inference).
- Chunkwarm: nothing shipped; `config/chunkwarm.json` is written by the server on the first tick (Measured by reading); `budgetMs` 20, `flyAhead` true, `fasterThan` 11.0, `chunksAhead` 8.
- Chunky: nothing shipped; `chunky` JVM property `maxWorkingCount` must not be shipped (hardware value, pack rule).
- HariPlayer: `config/vmp.properties` is rewritten on every start, so it cannot be shipped under `extra/`.
- Lazy Chunk Load: `config/lazychunkload-common.toml` (inferred file name, not read); defaults are fine.
- C2ME Forge: never ship `globalExecutorParallelism` (hardware value).
- Dedicated server, the no-install lever: `server.properties` `view-distance` and `simulation-distance` (not shipped; the README has no step for it; `issues.md` line 467 is open). Setting both to 8 gives 289 chunks per player against 441 (arithmetic, Measured). The effect on the fast mover is not measured.

## 8. Per-candidate checks (the marks for `.claude/refs/comparisons/index.md`)

Marks: Func (✓ read in source or jar, ~ partial or claims, – not read); Future (✓ current and maintained, ~ stale or thin, ✗ no release for 12+ months or open defect without reply); DL (CF / MR counts, 2026-12-07); Build (✓ metadata read, Forge 47.4.28 in range; ~ dependency not installed; – no jar); Conf (hard rows active by default, scan count in brackets); "packwiz" = which platform packwiz can add from.

| Candidate (slug) | Layer | Func | Future | DL CF / MR | Build and dependencies | Conf | packwiz |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Better Chunk Loading (`better-chunk-loading-forge-fabric`) | runtime | ✓ | ✗ (last Forge 2025-02-19; #48, #43, #47 open) | 31,006,230 / - | ~ Cupboard 4.2 not installed | 1 active hard (Harium getChunk) | CF (URL present) |
| Chunk Sending (`chunk-sending-forge-fabric`) | runtime (send) | ✓ | ✓ (2026-10-03; 0 open issues by WebFetch) | 76,378,223 / - | ~ Cupboard 4.2 not installed | 0 hard [24 same-method] | CF |
| Chunk Prefetcher (`chunk-prefetcher`) | runtime | – | ~ (2026-03-08 beta; no repo) | 1,672 / - | – | – | manual (CF URL null) |
| Shadowed's NMLCL (`shadowed-s-no-more-lazy-chunk-loader`) | runtime | – | ~ (2026-11-14 beta; no repo) | 5,447 / - | – | – | manual (CF URL null) |
| Chunk Schedudeler (`chunk-schedudeler`) | runtime (keep loaded) | ✓ | ✗ (2024-12-17 beta) | 18,798 / 4,048 | ✓ | 0 (no Mixins) | CF or MR |
| QuantumChunks (`quantumchunks`) | runtime (pool) | ✓ | ✗ (2025-08-10 only) | 64,304 / 7,049 | ✓ | 0 hard [3 soft] | CF or MR |
| Load My Chunks (`load-my-chunks`) | runtime (keep loaded) | ✓ | ✓ (2026-07-15; 7 open issues) | 278,501 / 49,979 | ✓ Architectury; C2ME Mixin targets (launch risk) | 0 hard [151 scanned] | CF or MR |
| Lazy Chunk Load (`lazy-chunk-load`) | runtime | ✓ | ~ (2026-07-19; no repo or tracker) | - / 20,193 | ✓ | 0 hard [3 soft] | MR only |
| HP: HariPlayer (`hp-hariplayer`) | runtime (server) | ✓ | ~ (2026-05-04; 2 open, no reply) | 12,648 / 29,309 | ✓ (Harium optional) | 2 active hard | MR (CF URL null) |
| NiceLight (`nicelight-async-loader`) | runtime and gen | ✓ | ~ (2026-09-10; no repo) | 3,512 / - | ✓ | 1 hard by hand (YUNG's API) | CF |
| Driftload (`driftload`) | runtime (client) | ✓ | ~ (2026-07-01; repo not readable) | 3,863 / - | ✓ (client) | 0 hard (features off) | manual (CF URL null) |
| Chunk Optimization (`chunk-optimization`) | gen | ✓ | ~ (2026-04-03; no repo) | 106,738 / - | ✓ | 0 (no Mixins) | CF |
| ChunkOpt Gvoper (`chunkopt`) | gen and network | ~ | ~ (2026-12-06; one maintainer) | - / 1,245 | ✓ (Architectury installed) | 3 (2 active ModernFix, 1 active YUNG) | MR (licence ARR) |
| C2ME Forge (`concurrent-chunk-management-engine-forge`) | gen and I/O | ✓ | ~ (2026-10-31 beta; none since) | 556,077 / - | ✓ | 6 hard [5 active] | CF |
| HC: HariChunk (`hc-harichunk`) | gen and I/O | ~ | ~ (2026-08-01; repo not readable) | 237,784 / - | ✓ | 8 hard [6 active] | manual (CF URL null) |
| FastChunkGen (`fastchunkgen`) | gen | ✓ | ✗ (2026-12-05; open #37, #41, #44) | 580,601 / - | ✓ | 6 hard [2 active for sure] | CF |
| Bye?Pregen (`bye-pregen`) | gen | ~ (1.20.1 bytecode; repo is 1.21.1) | ~ (2026-10-16; 3 open) | 1,430,640 / - | ✓ | 0 active with gates [24 to 26 scanned] | CF |
| TerrainGraph (`terraingraph`) | gen | ✓ | ~ (2026-10-03; one commit) | 6,963 / - | ✓ | 0 hard | CF |
| Three Dash (`three-dash-structure-optimizer`) | gen and tick | ✓ | ~ (2026-11-25 1.20.1; 26.x newer) | 3,274 / - | ✓ | 5 active hard [6 by SRG] | CF |
| SuperChunk (`superchunk-extreme-chunk-generation`) | gen, runtime, light | ✓ | ~ (0.6.1 2026-11-08; 10 commits since) | 32,785 / - | ✓ (nested core Forge `[47,48)`) | 101 hard (script) | CF |
| Unium (`unium`) | gen and load | ✓ | ~ (2.0.1 2026-12-03; 1 open crash report) | 28,454 / - | ✓ | 7 hard [6 active] | CF |
| Chunkwarm (`chunkwarm`) | runtime and pregen | ✓ | ✓ (1.10.0 2026-12-04; 11 files in 25 days) | 616 / - | ✓ | 0 (no Mixins) | CF |
| Chunky (`chunky-pregenerator-forge`) | pregen | ✓ | ~ (2024-05-06 on 1.20.1) | 43,562,318 / 21,074,292 | ✓ | 0 (no Mixins) | CF or MR |
| Chunk-Pregenerator (`chunkpregenerator`) | pregen | ~ | ✓ (4.6.1 2026-12-06; 11 open) | 29,637,904 / - | ~ Carbon Config not installed | 0 hard [5 shared] | CF |
| Ultra Fast Pregen (`ultra-fast-pregen`) | pregen and gen | ✓ | ~ (16 on 2026-11-18; issues not readable) | 4,064 / - | ✓ | 8 hard [4 Harium active] | CF |
| StutterFix Reforged (`stutterfix-reforged`) | gen (threads) | ✓ | ~ (2026-09-04; 0 open by WebFetch) | 8,926 / 901 | ✓ (client targets) | 1 hard by hand (DH HEAD inject) | MR or CF |
| no mod (`no-mod`) | - | ✓ | - | - | - | - | - |

Jars: 24 candidate jars read and scanned (Mixin scan against 196 installed jars, 151 with Mixin rows), plus the two libraries they need (Cupboard 4.2, Carbon Config 2.1.0); 2 candidates not obtained (Chunk Prefetcher, Shadowed's NMLCL); the "no mod" profile read DH, Turbo, Fast Noise and the vanilla server and Forge jars.

Side (the metafile value the profiles give): both for the server-side mods (the integrated server needs them); client for Driftload; the server-only Modrinth or CurseForge environment of Chunk Sending, Chunk Optimization, Lazy Chunk Load, HariPlayer, QuantumChunks and FastChunkGen's CurseForge tag is not a reason to set `server` (the rule in `CLAUDE.md` keeps `client` or `both`); StutterFix is client (its Modrinth and CurseForge environments say client).

## 9. Records

Checked against the jars or the profiles (read only; nothing written there):

- `.claude/refs/notes.md` line 222: "DH 3.3.3 is the newest 1.20.1 build (checked 2026-11-24)". Stale: DH 3.4.0-1.20.1 is a release of 2026-12-03 (Measured, Modrinth version list). Turbo 1.6.0 declares DH `[3.3.3,3.4)`, so 3.4.0 is outside its declared range (Measured by reading `mods.toml`; whether Turbo refuses 3.4.0 was not run).
- `.claude/refs/notes.md` line 221: Chunky, Chunksmith and Genesis are admin tools and not part of the pack. Still the recorded decision; a pregen route reverses it.
- `.claude/refs/notes.md` line 11 (key rule): Chunk-Pregenerator's `C` key (Open Create Waypoint, IN_GAME, Measured by reading `ClientHandler`) is outside the allowed keys of the rule; the profile says so and leaves the decision to the user.
- `.claude/refs/issues.md` line 467: server view and simulation distance 10 by default, open. Still true (vanilla default, Measured by reading the server jar in the no-mod profile).
- `.claude/refs/issues.md` line 477: worker threads (DH, Turbo, Embeddium) exceed the core count, by design. Still the recorded decision; the candidates that add pools (C2ME Forge, HariChunk, FastChunkGen, QuantumChunks, Ultra Fast Pregen) would add to it.
- `.claude/refs/notes.md` lines 219 and 220 (C2MEF and Noisiumed rejected): not re-checked here.
- The main session's note that Better Chunk Loading's speed variable is "written but never read": **wrong for 1.20.1**. `smartChunkLoadingSpeed` is set into `loadSpeedModifier` (`chunk/PlayerChunkData.java` line 338, `7 * smartChunkLoadingSpeed`) and read in the cooldown (line 402, `loaded / (100 * loadSpeedModifier * tpsMod)`). `predictionLoadingSpeed` is read the same way (line 628, `10 * ...`). The profile's section 4 is right.
- The main session's note on Chunkwarm, "Fly-ahead is off" in the status text: the text is printed only when `flyAhead` is false, and `flyAhead` is true by default (constructor bytecode). The text is misleading, not the default.

## 10. Corrections made to `candidates.md` (its owner is this run)

- C2ME Forge port: release type is beta (CurseForge releaseType 2; the first listing said release).
- Chunk-Pregenerator: its Modrinth project `3PDHuC6e` is another project (owner XAVI333, no 1.20.1 version), so the candidate has no Modrinth project.
- StutterFix Reforged: CurseForge project 1663160 exists; repository `https://github.com/manel740/StutterFix-Reforged`.

## 11. Not checked (consolidated)

- No run: no game, no server, no Mixin apply, no timing. Every "works" is a reading. The fast-travel effect of every candidate is inference; no late-chunk measurement exists.
- Whether Mixin applies Better Chunk Loading's redirect when Harium's Overwrite is present (the launch test would decide); whether Load My Chunks' `required` Mixins fail without C2ME (launch test without C2ME).
- DH's plan-to-path mapping for `SURFACE_ONLY` (the `core` source is not in the clone), so the reach of Chunky's chunks into DH is inference.
- DH's pause thresholds (20 and 10 blocks per second) are from the no-mod profile's bytecode read, not re-read here. Turbo's ExactGate constants were not re-read.
- Pregeneration cost in time and mob lag; Chunky's disk figure is an estimate from one world sample.
- The integrated server's view and simulation distance; `/forge generate`'s rate and its permission (inference from `iconst_4`).
- The CurseForge website and the GitHub API (both blocked or 403 for these repositories): issue lists are WebFetch summaries (Better Chunk Loading, Chunk Sending, Chunky, Chunk-Pregenerator, Unium, StutterFix, SuperChunk, HariPlayer, Load My Chunks, FastChunkGen).
- Bye?Pregen's 1.20.1 hard-row gates and the 2-row difference in its scanner count; NiceLight's ModifyConstant pair (by hand).
- Solix's switches (Unium's and SuperChunk's client and light rows) were not read.
- The licences of the bundled libraries (SuperChunk and C2ME forks) were not read; the PolyForm Shield licence of Unium and the ARR licence of ChunkOpt (Gvoper) and Better Chunk Loading and Cupboard are Claimed from the metadata, not a legal opinion.
- Modded worldgen thread safety (Twilight Forest, Deeper and Darker, Ice and Fire, Goety): not tested by any profile.

## 12. Recommendation (the decision is the user's)

Hold. Add none of these now.

- Nothing in the set is measured to help the case the user asks about (late vanilla chunks at speed), and DH's own gate is the layer that pauses on fast movement. The user should first decide whether the case is a problem for this pack: one measurement in a scratch instance (a flight or elytra run at about 20 to 40 blocks per second, with chunk arrival logged, with and without one candidate) would settle it. Nothing in the records says it is a problem today.
- If the measurement shows late chunks, the lightest candidate with a real effect and no hard row is Chunk Sending (runtime, Cupboard, 0 hard rows). Chunkwarm is the lightest route to fly-ahead and to pregeneration, with no Mixins and no library, but its speed claim is not measured and its release pace (11 files in 25 days) is not a maintenance record.
- Do not add Better Chunk Loading until its Harium `getChunk` overwrite is resolved (a Harium switch, which is a settings change, or a patch in the mod's code) and its open stall (#48) and hang (#43) reports are answered: it also has no Forge release since 2025-02-19.
- Do not add a C2ME fork, SuperChunk, or Unium to get a chunk gain: each has 6 to 101 hard rows, most active by default, and they are the same family.
- A pregeneration tool reverses a recorded decision (`notes.md` line 221). If the user wants it, Chunkwarm (no Mixins, no library) is the smallest; Chunky is the most used and has the oldest 1.20.1 build. The disk cost at a 2,000-block radius is about 0.4 GiB (estimate).
- The no-install lever already recorded as open (`issues.md` line 467): dedicated server `view-distance` and `simulation-distance` 8 (289 chunks per player instead of 441). It is a gameplay and server change the user must decide; its arrival effect is not measured.
- The record to fix when the user decides: `notes.md` line 222 (DH 3.4.0 exists; Turbo declares `[3.3.3,3.4)`).

Decision: pending (user).
