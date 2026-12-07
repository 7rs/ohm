# Profile: no mod (no-mod)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/nomod/` (jars extracted there, the vanilla 1.20.1 server jar and the Forge 47.4.28 universal jar downloaded there; nothing was run).

Scope of this profile: what the installed mods and the vanilla options already give for chunk loading, chunk sending and chunk generation. Not a comparison and not a recommendation.

Labels: Measured (API, hash or tool output), Measured by reading (bytecode, mods.toml, default files, lang files), Claimed (author text, tooltips, docs, records), inference.

**Stopper: none.** The candidate is not a jar. Nothing here needs a Forge build check.

## 1. Identity

- Name: no mod. Slug: `no-mod`. Kind: no mod (the pack as installed, plus vanilla and Forge options).
- Modrinth and CurseForge: none (not applicable).
- Repository: none.
- The installed jars this profile reads, with their pages (Measured, Modrinth API):
  - Distant Horizons (DH) 3.3.3: https://modrinth.com/mod/distanthorizons (project id uCdwusMi). Source: https://gitlab.com/distant-horizons-team/distant-horizons, issues on GitLab, wiki https://gitlab.com/distant-horizons-team/distant-horizons/-/wikis/home (platform fields).
  - Turbo for Distant Horizons 1.6.0: https://modrinth.com/mod/turbo-for-distant-horizons (hPK04GEA). Source: https://github.com/Pocky-l/dhturbo.
  - Fast Noise (`zfastnoise`) 1.0.13: https://modrinth.com/mod/zfastnoise (OnlVIpq5). Source and issues: https://codeberg.org/ZenXArch/FastNoise.
  - ModernFix 5.27.91 and Harium 2.0: hash checked only (see section 2); no page read.
- Vanilla and Forge: Minecraft 1.20.1, Forge 47.4.28 (the pack's `pack.toml`).

## 2. Release

Installed files of the pack, checked by hash against their metafiles (Measured: the first 20 hex digits of the jar's SHA-512 match the `hash` of `mods/*.pw.toml`; the full value was not compared):

| Mod | File | Modrinth version | Date (Modrinth) | Type | Loads on Forge 1.20.1 (from `mods.toml`, Measured by reading) |
| --- | --- | --- | --- | --- | --- |
| Distant Horizons | `DistantHorizons-3.3.3-1.20.1-fabric-forge.jar` | 3.3.3-1.20.1 (6UnEfsRQ) | 2026-09-29 | release | Yes: `modLoader` javafml, `loaderVersion "*"`, Minecraft `[1.20],[1.20.1]`. A Fabric and Forge jar, the Forge metadata is read. |
| Turbo for DH | `dhturbo-forge-1.20.1-1.6.0.jar` | 1.6.0+1.20.1-forge (5wIYd7Fs) | 2026-11-07 | release | Yes: javafml `[47,)`, Minecraft `[1.20.1,1.20.2)`. |
| Fast Noise | `zfastnoise-1.0.13+1.20+forge.jar` | 1.0.13+1.20+forge (WVek23EE) | 2026-07-09 | release | Yes: javafml `[1.20-46.0.14,)`, Minecraft `[1.20,1.21)`. Carries MixinExtras 0.5.0 as Jar-in-Jar. |
| ModernFix | `modernfix-forge-5.27.91+mc1.20.1.jar` | not read | not read | not read | Not read beyond the hash. |
| Harium | `Harium-mc1.20.1-2.0-cumulative-hotfix-v2.jar` | not read | not read | not read | Not read beyond the hash. |

Newer build not installed (Measured, Modrinth version list for DH with the filters 1.20.1 and Forge): **3.4.0-1.20.1, release, published 2026-12-03.** The pack has 3.3.3. Turbo 1.6.0 declares DH `[3.3.3,3.4)` (its `mods.toml`, `mandatory=false`, `ordering=AFTER`), so 3.4.0 is outside Turbo's declared range. Whether Forge refuses Turbo with 3.4.0 was not run (inference from the range). The record `.claude/refs/notes.md` line 222 says "DH 3.3.3 is the newest 1.20.1 build (checked 2026-11-24)"; that is out of date since 2026-12-03 (Measured).

Vanilla and Forge are not files of this candidate: the vanilla 1.20.1 server jar and the Forge 47.4.28 universal jar were read for their defaults (sections 5 and 4).

## 3. Downloads and future

- DH (Modrinth project, counted 2026-12-07, Measured): 39,042,450 downloads; project `updated` 2026-12-03 (the 3.4.0 release). CurseForge not read.
- Turbo (Modrinth, 2026-12-07): 14,214 downloads; `updated` 2026-12-04. CurseForge not read.
- Fast Noise (Modrinth, 2026-12-07): 10,519,036 downloads; `updated` 2026-11-13. CurseForge not read.
- Last commit, last release of the repositories: not read (no clone was made; see section 10).
- Issues: the records only. The GitLab, GitHub and Codeberg trackers were not read for this profile (the API gives their URLs, Measured).
- Direction the authors state: not read.

## 4. Function

What the installed set does for chunks, by layer (Measured by reading the jars unless marked):

**Distant Horizons 3.3.3** (client and server module; `clientSideOnly="true"` and `side="BOTH"` in its `mods.toml`, Measured by reading). It draws level-of-detail (LOD) terrain beyond the vanilla render distance, from its own data. Its config tooltip (Claimed, DH text): "in single player LODs will be created outside the vanilla render distance".

- Who generates. Two generators (Measured by reading the class names and calls):
  - `DhChunkGenerator` runs DH's own steps (noise, surface, biomes, features, structure start and reference) on DH's mimic region objects (`common/wrappers/worldGeneration/step/*`). Its noise step calls the game's chunk generator `populateNoise` (intermediary name in the call; inference that this is Mojang's `populateNoise`).
  - `DhRoughSurfaceGenerator` makes the rough surface first (the `SURFACE_THEN_CHUNKS` plan).
  - `DhInternalServerGenerator` asks the game's own server for each chunk (`requestChunkFromServerAsync`, then `releaseChunkFromServerAsync`) and builds the LOD from it. This is the mode "Full - Save Chunks" (the tooltip, Claimed).
  - `DhWorldGenerator` chooses between them by the chunk generator mode (the `INTERNAL_SERVER` reference is in `DhWorldGenerator$1`).
- Server side (Measured by reading `AbstractDhServerLevel`, `ServerLevelModule`, `LodRequestModule`): a dedicated server or an integrated server answers the clients' LOD requests and generates LOD data for them within its request distance (section 5). The server uses its own copy of the common config (`Config$Common$WorldGenerator.generatorPlan`).
- Batch pregeneration command: `/dh pregen status|start|stop`, with `start <dimension> <x> <z> <chunkRadius>` (Measured: the command strings; the help text "Start pregeneration around a block position"; "Starting pregen. Progress will be in the server console."). It runs `IDhLevel.getFullDataProvider()` (Measured by reading `PregenManager`), so it writes DH's LOD data, not vanilla chunks (inference: no chunk save call was read in `PregenManager`).
- Limit by radius: `generation.bounds.radiusInChunks` (the chat name) is the field `generationMaxChunkRadius`. Its code comment (Measured): "If this value is set to 0, generation bounds are disabled and the render distance will be used." Its default is 0 (Measured by reading `Config$Common$WorldGenerator`).
- Pauses. `ThreadPoolUtil.worldGenThreadsCanRun()` is false while `cameraMovingFast()` or `chunkBuilderOverloaded()` holds, or while `limitIfServerUnhealthy` is on and the server thread is not healthy (Measured by reading). `cameraMovingFast()` is true when `pauseIfMovingQuickly` is on and the rolling average of the camera speed is above `20.0` (Measured by reading `ClientApi` and `RenderUtil`: the speed is the distance over the elapsed seconds, so blocks per second; the average's window was not read). `chunkBuilderOverloaded()` is true when the chunk-to-LOD builder queue holds more than 1000 tasks (Measured).

**Turbo for Distant Horizons 1.6.0** (`side="both"`, Measured by reading `mods.toml`). A DH addon.

- Surface pass (`enabled`, default true): it sets DH's generator plan to `SURFACE_ONLY` through the DH API at run time (`applyPlan`, `followPlanChanges`, Measured by reading; the plan is not written to the DH config file). It draws the distant terrain from the world's noise and surface rules (`VanillaSurface`, `ProfileTerrain`, `GroundCover`, `RealStructures`, `FakeTrees`, Measured by class names).
- Exact pass (`exact_radius`, default 16, range 0 to 256, Measured by reading `Config`): it builds real terrain for the chunks between the render distance and the radius, from the game's `NoiseBasedChunkGenerator` noise and surface methods, on its own `ProtoChunk` objects (`ExactChunks`, Measured by the calls), then writes the result into DH's data (`overwriteChunkDataAsync` in `ExactRefiner`). It does not write vanilla chunks (inference from the calls: no chunk save was read). Singleplayer only by default: `exact_radius_server` (the dedicated server) is a separate key (settings.md: default 0).
- Hold (Measured by reading `ExactGate`): the exact pass waits while the player moves faster than 10 blocks per second (`MAX_SPEED` 10.0, over a window of positions; the "player moving" reason), and while a server tick takes longer than 35 ms (the "server busy" reason, float `35.0f`; the field name is not read).
- Threads (Measured by reading `Config`): `threads` 0 means two thirds of the CPU cores (its tooltip, Claimed by Turbo: "0 = two thirds of the CPU cores"). Its own background pool is not measured.
- Other keys (`real_chunks_nearby`, `share_worldgen`, `excluded_dimensions`, the look keys): section 5.

**Fast Noise 1.0.13** (`side="both"`, `clientSideOnly=false`, Measured by reading). It replaces parts of the vanilla noise chunk generation with its own code (`FastWorldgen.populateNoise`, `populateBiomes`, `FastChunkSection`, its heightmap accessor). Its Mixins (Measured in the jar, `zfastnoise.mixins.json`):
- `perf.noise.NoiseChunkGeneratorMixin` on `NoiseBasedChunkGenerator`: two `@Redirect`s on the call `m_213974_` and one `WrapMethod` on `m_224324_` (`zenxarch$populateNoise`).
- `perf.biome.NoiseChunkGeneratorMixin`: one `@Redirect` on `m_224291_` (biome population).
- Switches: `config/zfastnoise.mixin.properties`, created at first launch by the mod (`createFile`). Both keys `mixin.perf.noise` and `mixin.perf.biome` default to `true` (Measured by reading `FastNoiseConfig.<clinit>`).
- It runs on both the server and the client, so it also affects the chunks of DH's generator when that generator calls the game's noise path (inference from the call in `StepNoise`).

**Vanilla options (Measured by reading the 1.20.1 server jar, Mojang's obfuscated code; the names of the settings are the strings):**
- `view-distance` default 10 and `simulation-distance` default 10 (`server.properties` reader). These are server settings. The pack ships no `server.properties` (see section 5).
- `max-tick-time` default `TimeUnit.MINUTES.toMillis(1)`, that is 60000 ms (the watchdog of a stalled server tick).
- The client keys `renderDistance` and `simulationDistance` (pack: 8 and 8) are in `options.txt`. The record says `simulationDistance` applies to singleplayer only (`.claude/refs/issues.md` line 63, by design).

**Forge 47.4.28** (Measured by reading `ForgeConfig$Server`, `ForgeConfig$Client` in the universal jar). Chunk-related keys:
- `ForgeConfig$Client.alwaysSetupTerrainOffThread`, default `false`, client only: "Enable Forge to queue all chunk updates to the Chunk Update thread" (its own text: may raise FPS, may cause rendering lag). Not shipped (no `forge-client.toml` in the pack).
- `ForgeConfig$Server` has no chunk key (its keys: removeErroringBlockEntities, removeErroringEntities, fullBoundingBoxLadders, zombie summon chances, permissionHandler, advertiseDedicatedServerToLan, useItemWithDurationZero).
- Forge's chunk-ticket API (`ForgeChunkManager`) is code for mods; it has no config.

**ModernFix 5.27.91** (`config/modernfix-mixins.properties`, Measured by reading the jar's `ModernFixEarlyConfig` override list and the `en_us.json` descriptions). Chunk and spawn options:
- `mixin.perf.remove_spawn_chunks`: "Completely removes spawn chunks from the game" (its text). Shipped `true` (records, settings.md line 287). The records say it is off by default.
- `mixin.feature.stalled_chunk_load_detection`: default `false` (override list, Measured). Its text: a detection aid for chunk-load freezes, may cost some performance.
- `mixin.bugfix.chunk_deadlock`, `mixin.bugfix.entity_load_deadlock`, `mixin.bugfix.paper_chunk_patches` (a Paper patch for chunk-load memory and futures, 1.18 and newer), `mixin.bugfix.remove_block_chunkloading` (Forge PR 8583: the zombie pigmen that keep chunk 0,0 loaded), `mixin.perf.ticking_chunk_alloc`, `mixin.perf.potential_spawns_alloc`, `mixin.perf.chunk_meshing` (its text: no effect with a mod that replaces chunk rendering, such as Embeddium), `mixin.perf.optimize_surface_rules` (its injection is at `NoiseBasedChunkGenerator.buildSurface`, Measured in the Mixin index). None of these is in the override list, so they are on by default (inference from the list, not from the code of the option gate).
- `mixin.perf.nuke_empty_chunk_sections` is 1.16 only (its text).

**Harium 2.0** (`assets/harium/harium-mixin-config-default.properties`, Measured by reading the default file; the pack has no `config` file for Harium, so the defaults apply, inference). Chunk-related defaults:
- On: `mixin.chunk`, `mixin.world.chunk_access`, `mixin.world.chunk_tickets`, `mixin.world.chunk_ticking`, `mixin.util.chunk_access`, `mixin.gen.chunk_region`, `mixin.alloc.chunk_ticking`, `mixin.alloc.chunk_random`, `mixin.collections.mob_spawning`, `mixin.world.block_entity_ticking`.
- Off: `mixin.gen.cached_generator_settings` (its `NoiseBasedChunkGenerator` Overwrite is therefore inactive), `mixin.experimental` (the master switch; its sub-keys are then inactive), `mixin.world.block_entity_ticking.sleeping` and `...support_cache`.
- What each switch changes was not read; the effect of the ones that are on is not measured.

**Vanilla sending (Claimed, not verified in code).** The server sends the chunks inside `view-distance` around each player, and the client keeps the chunks inside its render distance. The obfuscated server jar does not show the sending class by name, so the pacing of chunk packets in 1.20.1 was not read.

**What no installed option does (inference from sections above):** none of the installed options changes how the vanilla client or server orders or paces the chunk packets. DH and Turbo add their own distant LOD layer and its generation; Fast Noise speeds the noise fill of the vanilla generator (on the chunks the generator makes); ModernFix and Harium cut allocation and ticking cost around the chunk maps.

**Fast travel (a player moving faster than chunks arrive), with the installed set.** The vanilla part is Claimed and inference (the sending path was not read, section 10); the DH and Turbo gates are Measured by reading.
- Vanilla terrain: the server sends the chunks inside `view-distance` as they come into range. A player who moves faster than they arrive (vehicles, flight) sees the leading edge of the terrain missing until the chunk packets come in (inference: the client draws what it holds). A long teleport shows the loading screen; a fast move does not (inference).
- Vanilla terrain, server side: chunks not generated yet are generated on the server's worker threads when they are requested, so a fast mover asks for them faster. Fast Noise makes that generation cheaper (its switches are on). No installed option paces the chunk sending (no batching was found by name in the obfuscated 1.20.1 code; Claimed).
- DH LOD ring (chunks beyond the render distance, to 64 chunks): new LOD data is not generated while the average camera speed is above 20 blocks per second (`pauseIfMovingQuickly`, Measured by reading). LOD data already made is still drawn (inference). So during a fast move the ring beyond the render distance keeps its old LOD or shows nothing where no LOD exists yet (inference, not run).
- Turbo, singleplayer: the exact pass (real terrain for the ring from 8 to 16 chunks) waits while the player moves faster than 10 blocks per second and while a server tick is above 35 ms (`ExactGate`, Measured by reading). Turbo's surface-only terrain still draws in that ring while the exact pass waits (inference from the plan split).
- Dedicated server and multiplayer: a client's LOD requests go to the server, rate limited by `generation.requestRateLimit` (default 20 per second) and bounded by `generation.maxRequestDistance` (default 4096, minimum 256) and by the sync-on-load limits (Measured by reading the defaults). A fast mover therefore waits for the server's answers as well as for the vanilla chunks.
- What the player sees, summarised (inference, not run): a moment of missing terrain at the leading edge; in the LOD ring, far terrain that is missing, low-detail or stale until the speed drops under the gates above. No time to fill was measured.

**Where the description and the source disagree:**
- DH's tooltip says distant generation is "in single player". The server does run its LOD generation for clients (the server module, `maxGenerationRequestDistance`, `requestRateLimit`), so the tooltip covers only the local generator. Both statements are DH's own; the code is as read above.
- The DH `mods.toml` says `clientSideOnly="true"`, but the jar has the server module and `/dh` server commands. The pack installs DH on the server too (`side = "both"`).

**Pregeneration routes (no mod):**
- `/forge generate <pos> <count> [dim] [interval]` (Measured by reading `GenerateCommand` and `ChunkGenWorker`: the literal `generate`, the arguments `pos`, `count`, `dim`, `interval`; the worker is a `WorldWorkerManager` worker that calls the game's `getChunk(x, z, ChunkStatus, boolean)`, so it uses the vanilla generator and the chunks are saved). The permission level 4 is the benchmark document's claim (`docs/benchmark-mods.md` line 85); the command reads `iconst_4` in its class (inference for the permission).
- `/dh pregen start <dimension> <x> <z> <chunkRadius>` (Measured by reading `PregenCommand`; the example in `docs/benchmark.md` line 58, `minecraft:overworld 0 0 256`, uses the same shape). It writes DH's LOD data (section 4, DH), not vanilla chunks. Its permission level was not read.
- A world border: not read (vanilla `/worldborder` is outside the obfuscated server jar as readable names). Claimed in general use: it limits how far players go and does not pregenerate chunks. Not checked here.

## 5. Defaults

Defaults read from the jars (Measured by reading), with the pack's shipped value where one exists.

Distant Horizons 3.3.3 (common config, `config/DistantHorizons.toml`; the pack ships only the client file `config/defaultoptions/extra/config/DistantHorizons.toml`, so a dedicated server runs these defaults):
- `generation.plan` (`generatorPlan`): `SURFACE_THEN_CHUNKS`. Other values: `SURFACE_ONLY`, `CHUNKS_ONLY`, `DISABLED` (DH's enable switch in the UI is `plan != DISABLED`, inference).
- `generation.chunkMode` (`chunkGeneratorMode`): `FEATURES` ("Generate everything except structures"). Others: `PRE_EXISTING_ONLY`, `INTERNAL_SERVER` ("Full - Save Chunks": asks the local server to generate each chunk; the most compatible, may cause server lag, Claimed by DH).
- `generation.bounds.radiusInChunks` (`generationMaxChunkRadius`): 0 (min 0, max 2147483647), "ONLY_IN_FILE" appearance. Centre `generation.bounds.centerChunk` x and z: 0 and 0.
- `limitIfServerUnhealthy`: true. `pauseIfMovingQuickly`: true. `surfaceRegenMaxDistancePercent`: read in code, not checked.
- `threading.numberOfThreads`: `ThreadPresetConfigEventHandler.getDefaultThreadCount()` (depends on the hardware). Client preset `common.threadPreset` (`threadPresetSetting`): `BALANCED` ("3. Balanced").
- Server common keys (`Config$Server`, min, default, max as read from `setMinDefaultMax`): `generation.requestRateLimit` 1, 20, 100 (LOD requests per second from a client). `generation.maxRequestDistance` 256, 4096, 4096 (the request distance around a player; the unit was not read). `realTimeUpdates.enable` true, `realTimeUpdates.playerDistance` 32, 256, 4096. `syncOnLoad.enable` true, `syncOnLoad.rateLimit` 1, 50, 100, `syncOnLoad.maxRequestDistance` 256, 4096, 4096. `common.playerBandwidthLimit` and `common.globalBandwidthLimit`: 0 (no limit).
- Note: the record says `maxGenerationRequestDistance` has a lower bound of 256 (`.claude/refs/issues.md` line 62, unverified); the read confirms a minimum of 256 and a default of 4096.

Turbo 1.6.0 (`config/dhturbo-common.toml`, created by the mod; nothing shipped):
- `enabled` true. `threads` 0 (min 0, max 64). `exact_radius` 16 (the `<clinit>` sequence reads min 0, default 16, max 256). `real_chunks_nearby` false. `full_resolution` false. `fake_trees`, `real_trees`, `ground_cover`, `vanilla_surface` true. The values of `exact_radius_server` (0), `share_worldgen` (true) and `excluded_dimensions` (empty) are as `.claude/refs/settings.md` lines 95-107 state them; they were not re-read from the bytecode here.
- `real_chunks_nearby` tooltip (Turbo's text): on = "detailed terrain near you is drawn fast first, then replaced by real chunk generation (slower, uses more CPU)"; off = "everything stays fast".
- `share_worldgen` tooltip (Turbo's text): a server without DH sends the seed to clients with Turbo. The pack's server has DH.

Fast Noise: `mixin.perf.noise` true, `mixin.perf.biome` true (read in `<clinit>`).

ModernFix: `mixin.perf.remove_spawn_chunks` true (pack); `mixin.feature.stalled_chunk_load_detection` false (override list).

Harium: as in section 4 (the default file).

Forge: `ForgeConfig$Client.alwaysSetupTerrainOffThread` false.

Vanilla: `view-distance` 10 and `simulation-distance` 10 (server, `server.properties`, not shipped); `max-tick-time` 60000 ms (not shipped). Client `renderDistance` 8 and `simulationDistance` 8 (`config/defaultoptions/extra/options.txt`, settings.md line 17).

Integrated server distances: not read. The obfuscated server jar has no readable integrated server class, and the client jar was not downloaded. The records say `simulationDistance` of `options.txt` applies to singleplayer (issues line 63, by design); the view distance of the integrated server was not checked.

Key bindings: none of the chunk mods registers a key that the pack ships, with one exception that is off in the shipped game (Turbo, below). DH has no `KeyMapping` (grep of its jar: none). Fast Noise has none. Harium and ModernFix were not checked for key mappings.
- Turbo: `ForgeClient.onRegisterKeys` registers `key.dhturbo.toggle` (GLFW 296, F7) and `key.dhturbo.clear_lods` (GLFW 297, F8), category `key.categories.dhturbo`, only when `DhTurbo.DEBUG` is true. `DEBUG` is `isDevelopment() || Boolean.getBoolean("dhturbo.debug")` (Measured by reading `DhTurbo.<clinit>`). So they are not registered in the pack unless the game runs in development or with `-Ddhturbo.debug=true` (inference that the pack's production game has `isDevelopment()` false). The key rule (`.claude/refs/notes.md` line 11) does not apply to them, because they are not mappings of the shipped game. Their defaults F7 and F8 are in the function-key range the rule leaves to the mods.

## 6. Dependencies and side

- Distant Horizons: required Forge `[0,)` and Minecraft `[1.20],[1.20.1]` (installed, in range). Optional Oculus `[1.8.0,)` on the client (installed Oculus 1.8.0, in range). Side: `side = "both"` in the metafile; the jar's `clientSideOnly="true"`, `side="BOTH"` (Measured by reading). The server runs it.
- Turbo for DH: required Forge `[47,)` (installed 47.4.28), Minecraft `[1.20.1,1.20.2)` (installed in range). DH `[3.3.3,3.4)` marked optional (`mandatory=false`, `AFTER`), installed 3.3.3 is in range. The Turbo comment in its `mods.toml` says CurseForge lists DH as required. Side `both` (Measured by reading).
- Fast Noise: Forge `[1.20-46.0.14,)` (in range), Minecraft `[1.20,1.21)` (in range), MixinExtras 0.5.0 inside the jar. Side `both`; `clientSideOnly=false` (Measured by reading).
- ModernFix and Harium: side `both` in the metafiles (not read from their jars).
- No new library is needed for any of the candidates in this profile (the no-mod option needs none).

## 7. Conflicts with the installed mods

Same function, and options the installed mods already ship (no mod means: which installed option does the job, its default, and what the pack ships):

- LOD range: DH `lodChunkRenderDistanceRadius` 64 (client, shipped in `config/defaultoptions/extra/config/DistantHorizons.toml`; default not read).
- Distant generation plan: DH `generation.plan` default `SURFACE_THEN_CHUNKS` (not shipped to the server; Turbo sets `SURFACE_ONLY` at run time, Measured by reading). Turbo `real_chunks_nearby` false (not shipped; the default is in the bytecode).
- Exact real terrain radius: Turbo `exact_radius` 16 (not shipped; singleplayer only).
- Noise fill speed: Fast Noise `mixin.perf.noise` and `mixin.perf.biome`, both true (not shipped; created at first launch).
- Spawn chunks: ModernFix `remove_spawn_chunks` true (shipped, `config/modernfix-mixins.properties`, enforced).
- Chunk ticking and allocation: ModernFix and Harium switches above (ModernFix `ticking_chunk_alloc`, `potential_spawns_alloc`; Harium `alloc.chunk_ticking`, `alloc.chunk_random`, `world.chunk_ticking`, `world.chunk_tickets`). Same job by name (inference); not shipped.
- Server view and simulation distance: vanilla 10 and 10 (default, not shipped). The client keys are shipped (8 and 8).
- Client chunk building off-thread: Forge `alwaysSetupTerrainOffThread` false (not shipped). Embeddium is installed and its chunk builder has its own threads (not read).
- Duplicate: Harium's chunk items and ModernFix's chunk items are the same job in part (inference from the names). No record says the two conflict.
- Records: `.claude/refs/notes.md` line 220 rejects Noisiumed (same job as Fast Noise, both mix into `NoiseBasedChunkGenerator` noise population). Line 219 rejects DH SeedGen (it replaces DH's generator and overlaps 16 DH classes). Line 223 keeps Fast Noise because Turbo's exact pass and DH's generator still run the real generator.

Mixin scan. No jar: the candidate is not a jar, so `mixin_scan.py` and `mixin_overlap.py` were not run for it. Read by name from `<work dir>/installed-mixins.tsv` (196 installed jars, the index as written; names are compared as written, obfuscated where the index has them):

- `NoiseBasedChunkGenerator`: Fast Noise `@Redirect` on `m_213974_` (two rows in `perf.noise`) and `@Redirect` on `m_224291_` (`perf.biome`), `@WrapMethod` on `m_224324_` (`perf.noise`). Harium (Lithium's `cached_generator_settings`) `@Overwrite` on `m_6337_`, default off (`mixin.gen.cached_generator_settings=false`). ModernFix `@Inject` on `buildSurface` (`optimize_surface_rules`). Irons' Spells `@Inject` on `createNoiseChunk`.
- `NoiseChunk`: ModernFix `@Overwrite` on `m_209213_` (`worldgen_allocation`). No other installed row on that method.
- `ServerChunkCache`: Harium `@Inject` on `initChunkCaches()V`, `tick()Z`, `tick(...)V` and `@Redirect` on `tickChunks` (two rows), and `@Overwrite` on `m_7587_` (switches not read); ModernFix `@Inject` on `getChunk` and the `chunk_deadlock` injection.
- `ServerLevel.tickChunk`: Harium `@Redirect` (three rows); Bedrockoid and Steam 'n' Rails `@WrapOperation` on the same name; Ad Astra `@Inject`. No second `@Redirect` or `@ModifyConstant` on it.
- `ChunkMap`: ModernFix `@Redirect` on `protoChunkToFullChunk`, `@Inject`s and a `@WrapOperation` (`schedule`); Harium `@Overwrite` on `m_140184_`; DH `@Inject` on `save`; Data Anchor and All The Leaks `@Inject` on `playerLoadedChunk`; Steam 'n' Rails `@Redirect` on `getPlayers|lambda$setViewDistance$0`.
- Hard conflicts by the project rule (same `@Redirect` or `@ModifyConstant` on the same call from two mods, or `@Overwrite` on a method another mod hooks), among these rows: none found by name. The Harium `@Overwrite` on `NoiseBasedChunkGenerator.m_6337_` is off by default; the ModernFix `@Overwrite` on `NoiseChunk.m_209213_` has no other hook in the index.
- Turbo and DH touch only their own classes in the chunk path (DH's `ChunkMap.save` inject; Turbo's rows are on `FullDataSourceV2` and `FullDataToRenderDataTransformer`). No overlap by name with a vanilla chunk class beyond `ChunkMap.save`.
- Count: 196 installed jars in the index. Not run as a scan (no candidate jar).
- Not known: how the Fast Noise `m_213974_` Redirects and the Harium `tickChunks` Redirects interact at run time (not run); the mixin config defaults of Harium's ServerChunkCache rows were not read.

Thread-safety with modded worldgen: the pack has Twilight Forest, The Aether, Deeper and Darker, Botania and others (`installed/`). DH's FEATURES mode does not generate structures (its tooltip, Claimed); its tooltip warns of "world generator bugs or instability when paired with certain world generator mods" (Claimed, DH's own text). Turbo's `excluded_dimensions` leaves a level to DH when Turbo cannot read its terrain (settings.md, Measured by reading the chat text). Not tested in the game.

## 8. Issues

Negative points from the records and the readings above, with their status in `.claude/refs/issues.md`:

- Heavy: DH's tooltip says the distant generation "can use a large amount of CPU" (Claimed). Turbo's exact pass and worker threads: `issues.md` line 477 (`by design`): DH, Turbo and Embeddium's builders together exceed the core count.
- Heavy and open: dedicated server `view-distance` and `simulation-distance` are 10 by default, so each player keeps 441 chunks loaded and ticking; `server.properties` is not shipped and the README has no step for it (`issues.md` line 467, `open`).
- Compatibility, open: DH 3.4.0 is out (2026-12-03), outside Turbo's declared range `[3.3.3,3.4)` (Measured, section 2). Not run.
- Compatibility, unverified: whether clients stay within their own 64 chunks against the server's request distance (`issues.md` line 62, `unverified`). The read: server default 4096, minimum 256; the request distance is not compared to the LOD radius here.
- Complicated: DH's generator plan and mode, Turbo's plan override and `real_chunks_nearby` interact (settings.md lines 91 and 103; Measured by reading the override call).
- Conflicting (records): DH SeedGen and Noisiumed rejected (`notes.md` lines 219-220).
- Bugs: none read in the trackers (not checked).
- Game balance: not applicable.
- Harium: the effect of its chunk switches was not read (no record).

## 9. Checks

`Func ~` (the installed set's chunk functions read from the jars; the integrated server's distances and the vanilla sending path not read) · `Future ~` (Modrinth dates, DH 3.4.0 found; no tracker or commit read) · `DL ~` (Modrinth only for DH, Turbo and Fast Noise; CurseForge not read) · `Build ~` (`mods.toml` read for DH, Turbo and Fast Noise; ModernFix and Harium not read) · `Conf –` (no jar: the Mixin scan was not run; names read from the index, 196 jars).

## 10. Not checked

- The integrated server's view and simulation distance: the Mojang server jar is obfuscated, and the client jar was not read.
- The vanilla chunk packet pacing in 1.20.1 (the sending class is not found by name in the obfuscated jar). The fast-travel case is therefore Claimed and inference, not measured.
- The fast-travel case in the game: not run. The fast-travel paragraph in section 4 is code reading and inference.
- Fast-travel in the code of DH and Turbo: the thresholds (20 blocks per second for DH's world gen pause, 10 for Turbo's exact pass) are read; the speed windows and the "settle" time were not timed.
- Source: no shallow clone was made. Behaviour is from the bytecode of the installed jars, not from the source at the tag. The DH source at 3.3.3 and the Turbo source at 1.6.0 were not read.
- DH 3.4.0: not downloaded. Only the Modrinth version record (date, type) was read. Its content and whether Turbo 1.6.0 loads with it were not run.
- ModernFix and Harium `mods.toml`, side, Modrinth and CurseForge pages: not read (the hash matches only).
- CurseForge numbers for DH, Turbo and Fast Noise: not read.
- Harium's chunk-switch effects, and the ModernFix option gates for the default-on ones (inference from the override list).
- Embeddium's chunk builder threads: not read.
- `forge generate` permission: inference from `iconst_4` in the command class; the benchmark document claims 4.
- `/dh pregen` permission level: not read.
- World border behaviour in 1.20.1: not read.
- The `exact_radius_server`, `share_worldgen` and `excluded_dimensions` defaults: taken from `.claude/refs/settings.md`, not re-read from the bytecode.
- The unit of DH's `generation.maxRequestDistance` and the window of the camera speed average: not read.
- The Turbo `ExactRefiner` threads and `ExactGate` settle time: read partly (the reasons and the speed constant), not timed.
- The stored-mode of the DH sqlite data and its size: not read.
