# Profile: Chunk-Pregenerator (slug `chunkpregenerator`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3, facts only, no ranking). Work directory (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading`. The jar is in `<work dir>/pregen-cf/Chunk-Pregenerator-1.20-4.6.1.jar` (not run; read as a zip and with `javap`).

Top line: no stopper found. The jar is a Forge 1.20.1 build by its `mods.toml` (Measured by reading) and loads on Forge 47.4.28 by its version ranges (inference, not run in the game). It needs Carbon Config, which is not installed.

Labels used below: Measured (a value read from a file, a hash or a platform API), Measured by reading (read from the jar's bytecode, config JSON or `mods.toml`; the source is not public), Claimed (the author's description, the wiki or the issue tracker's own text), inference (my reasoning from the facts; not run).

## 1. Identity

- Name: Chunk-Pregenerator. Mod id `chunkpregen` (Measured by reading, `mods.toml`). Author: Speiger (CurseForge author id 8232409, Measured).
- Slug: `chunkpregenerator` (CurseForge project 267193, Measured).
- Kind: mod (Forge, `modLoader = "javafml"`, Measured by reading).
- Modrinth: no project of this mod. The Modrinth project that the search returns for "Chunk Pregenerator" is `3PDHuC6e` (slug `chunk-pregenerator`), owned by XAVI333 (Measured: project and members API). It is a different project: no 1.20.1 version (its versions are 1.21.x and 26.x), license CC-BY-NC-ND-4.0, 107,113 downloads (2026-12-07). The Modrinth user Speiger has projects `ic2classic`, `scavenge`, `salutation`, `carbon-config`, `born-in-a-barn` and `texfix`, and no Chunk Pregenerator (Measured). A Modrinth file of this mod does not exist, so the CurseForge jar is the only source.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunkpregenerator (Measured, API).
- Repository: none listed. CurseForge `sourceUrl` is null (Measured). The source is not published; the jar is the only thing read (Measured).
- Issue tracker and wiki: https://github.com/TinyModularThings/Chunk-Pregenerator-Issue-Tracker (issues and GitHub wiki, Measured by the CurseForge `issuesUrl` and `wikiUrl`). The repository itself is not readable through `gh` here (HTTP 403, Measured).
- Official site: none beyond CurseForge (Claimed: the CurseForge page names the wiki as the documentation). The wiki names a "Supporter Version" with its own pages (Claimed, WebFetch summary of the wiki home page).

## 2. Release

- Newest 1.20.1 Forge file: `Chunk-Pregenerator-1.20-4.6.1.jar`, CurseForge file id 10096602, uploaded 2026-12-06T20:36:30Z, release type 1 (release) (Measured, API).
- Hashes: sha1 `987d4c006e6b868e2055800ed16971cec482e992`, md5 `c9343616f5953e01335af30bb825119d`. The downloaded jar matches both (Measured, `sha1sum` and `md5sum`). Size 1,671,791 bytes (Measured).
- Game versions on CurseForge: `1.20.1`, `Forge`, `Client`, `Server` (Measured, API). The jar's `mods.toml` has no `clientSideOnly` and no Fabric or NeoForge metadata (Measured by reading the jar's entries).
- Loader and range from `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[46,)"`, `displayTest="IGNORE_ALL_VERSION"`, dependencies `forge [46,)` and `minecraft [1.20,)` (both mandatory, side BOTH), and `carbonconfig [1.20-2.0.0,)` (mandatory, ordering BEFORE, side BOTH). The `MANIFEST.MF` gives `Implementation-Version: 1.20-4.6.1`.
- Previous 1.20.1 files (CurseForge, all release, all Forge 1.20.1): 4.6.0 (2026-12-05), 4.5.4 (2026-08-27), 4.5.3 (2026-06-24), 4.5.2.1 (2026-06-01), 4.5.2 (2026-05-23) (Measured, API).
- Loads on Forge 1.20.1: yes by the metadata (inference). It has not been run.

## 3. Downloads and future

- Downloads: CurseForge 29,637,904 (counted 2026-12-07, Measured, API). Modrinth: none for this mod (see Identity).
- Last release: 4.6.1 on 2026-12-06, the day before this profile; 4.6.0 the day before that (Measured). CurseForge project `dateModified` 2026-12-06T20:45 (Measured).
- Last commit: not checkable. No public repository (see Identity).
- Issues (the issue tracker, read through WebFetch: a summary of the page, not the raw page; check it in a browser before a decision): 11 open and 131 closed (Measured via WebFetch summary).
  - Open, most recent first: #146 "It doesn't happen" (2026-11-07), #145 "World Map data (terrain/tile rendering) is not syncing" (2026-08-19, bug), #144 "Forge 1.20.1 Incompatibility with JourneyMap v6.x" (2026-08-12, bug), #143 (suggestion: mod entity support), #142 "The TP button doesn't work" (2026-07-17, bug), #140 (menu lighting bugs), #139 ("Show Mods" shows the wrong mod, bug), #138 "Tracker Overlay is not showing up" (2026-07-16, bug), #3 (suggestion: FTB Chunks support), #2 and #1 (known-bug pages, `documentation` and `wontfix`).
  - Closed, recent: #147 "My game is crash with new version of Chuck Pregenerator" (closed 2026-12-06, bug; the closing reason and the version it was fixed in are not read), #137 "Retrogen not working" and #136 "1.20.1 Keybind/Permission Issues" (both closed 2026-06-24, labels `1.18-1.21`, "Done for next patch").
- Direction (Claimed, CurseForge description): a 26.1 to 26.3 line is in early access with "a huge speedup", and "the next version ... will be released on Curseforge soon". The 1.20.1 line continues in the 4.x files above (Measured: the files list).

## 4. Function

- What it is for (Claimed, CurseForge description and wiki): pre-generating chunks in batch, so that the player does not wait for generation while exploring. The description calls it a server tool with optional client features, usable in single-player too.
- Where it sits (Measured by reading the jar, its Mixin config `chunkpregen.mixins.json`): the layer is batch pregeneration, not the player's chunk loading. Its server Mixins touch the storage and the distance manager, not the generator's noise:
  - `ServerLevelMixin`: a Redirect of the `WorldOptions.seed()` call inside `ServerLevel.<init>`, and `ServerSeedMixin`: a ModifyArg of the `ServerLevel` constructor call in `MinecraftServer.createLevels`. Both feed the per-dimension seed of `SeedManager`.
  - `ServerChunkProviderMixin` (invokers `runDistanceManagerUpdates` and `getVisibleChunkIfPresent`, accessor `distanceManager`), `TicketManagerMixin` (accessor of the ticket throttler), `ChunkManagerMixin` (invoker `getChunks`, accessor `progressListener`), `ChunkHolderMixin` (accessor `currentlyLoading`).
  - `RegionFileMixin` (invokers `getOffset` and `createChunkInputStream`, accessor `file`), `RegionFileCacheMixin`, `RegionSectionCacheMixin`, `IOWorkerMixin`, `ChunkLoaderMixin`, `ChunkSectionMixin`, `BlockStateMixin`, `EntityMixin`, `LevelStemMixin`, `DedicatedServerMixin`, `ServerPropertiesMixin`, `MinecraftServerMixin`, `ServerPlayerMixin` (Inject `getExitPortal` at TAIL). Accessors and invokers only in most of them.
  - Its task engine calls the vanilla generator through the server's chunk tickets. Its fast existence check reads region-file headers (`getOffset`, `createChunkInputStream`) and does not decompress chunks (inference from the invoker names and the class names `BaseChunkScanTask` and `BaseChunkAdvScanTask`; the description says the check is "much faster ... less accurate").
  - The generation thread pool is `CHUNK_PROCESS_QUEUE`, a `ThreadPoolExecutor` with core and maximum size equal to `Runtime.availableProcessors()` and core timeout on, named "Pregen Chunk Task Queue" (Measured by reading `ChunkPregenerator.<clinit>`).
- Commands (Claimed by the wiki's Commands page, read through WebFetch; the lang keys confirm the names, Measured): `/pregen start gen radius|expansion|worldborder` with shape `SQUARE` or `CIRCLE`, centre, radius in chunks, dimension, and generation type (`NORMAL_GEN`, `FAST_CHECK_GEN` (the default), `POST_GEN`, `TERRAIN_ONLY`, `BLOCK_POST`, `RETROGEN`); `/pregen stop|pause|resume|continue|clear [TaskId]`; `/pregen tasklist gen|deletion`; `/pregen start delete radius|expansion|trim|timedtrim` (chunk deletion); `/pregen start benchmark ...`; `/pregen utils dimension enable|disable|info`; `/pregen info listen|unlisten|autolisten`; `/pregen retrogen show|add|remove`. The lang file says commands need OP or cheats (Measured: `command.chunk_pregen.error.missing_permission`). The wiki says the profiler UI needs a supporter subscription (Claimed).
- Size guards (Measured, lang file): a task above 500 chunks radius is refused unless expanded; an expansion above 1 million chunks, or a deletion above 1 billion, is refused; a task that would take more than 80 % of free storage is warned, and one that would overflow storage is cancelled. The key `enable-memory-protector` is in the config (see Defaults). The mod's own memory and storage behaviour is not tested.
- Server start (Measured by reading `ChunkPregenerator.onServerStart`, dedicated server only):
  - If `disable-watchdog-override` is false and the server's maximum tick time is below 600000 ms, it raises the watchdog to 10 minutes (log line "Upgraded Server Watchdog time from 1 Minute to 10 Minutes").
  - If `disable-disk-protection` is false, it calls `setSyncChunkWrites(false)` on the dedicated server settings: the vanilla `sync-chunk-writes` property is switched off in memory for the whole run. The config text says the same ("Chunk Pregen disables this change ..."). Whether it is written back to `server.properties` was not read.
  - If there is one CPU, it logs the Docker warning (when `show-docker-warning` is on).
- Client (Measured by reading, 9 client Mixins and `pregenerator/client`, about 205 classes): a map and minimap, an admin map (`[`, `]`, `.`, `=`, `-`, `O` and `P` keys, see section 5), a waypoint manager and a "Pregen" tab in the create-world screen (Mixins `CreateNewWorldMixin`, `GameTabMixin`, `WorldTabMixin`, and others). It also has a warning on the multiplayer server text while a task runs (`enable-login-warning`, Measured by the config key).
- What it does not do or cannot do (inference or Measured):
  - It does not change the noise, the biome or the structure generator. It runs the vanilla generator with the same seed (by default, see below). It does not replace Turbo, Distant Horizons or Fast Noise.
  - It does not make a player's chunks arrive faster. It hooks no player tracking, no chunk sending and no ticket creation for players (the Mixin list in section 4; Measured). See the fast-travel case below.
  - It does not create LODs and does not hook Distant Horizons' LOD code (Measured: the shared targets with DH are in section 7).
  - It does not tell a player whether the chunk they walk into is pre-generated (inference).
- How it works in the case of fast movement (vehicles, flight, teleport): a player's chunks are loaded by vanilla from region files when they are on disk, and generated otherwise. Pregeneration only moves the generation earlier, so the chunks of a fast route are on disk when the player arrives. The mod adds no priority for the player's chunks: the Mixin list has no hook on the player-driven load path, and the wiki's "priority" command is for 1.12.2 or older only (Claimed). With a task running, the chunks around the player compete with the task for the same worker threads (inference; see issues.md line 477 for the pack's own worker-thread note).
- Seeds (Measured by reading `SeedManager`): `pregen_seeds.json` in the server's config folder can give a dimension its own `seed` (and `structure_seeds`). When a dimension has no entry, the seed is put in with `putIfAbsent` from the current server (inference: the world's own seed). The Turbo overlap in section 7 depends on this default.
- Category (Claimed): tools, batch pregeneration (the mod's own categories: "Performance", "Server Utility", "Dimensions" on CurseForge).
- Description against source: they agree for the main claims (multi-threaded generation through `CHUNK_PROCESS_QUEUE`, dimension seeds, the dimension enable and disable, the server watchdog and disk protection). The description's "Pregen got a huge speedup" is about the 26.x line; the 1.20.1 code was not compared with the 26.x one. The POI cleaning note ("If a Lithium Port is installed this might crash the game", lang key) is the author's own warning (Claimed).

## 5. Defaults

- The main feature is off until an operator starts a task. The mod does nothing at start except the three server-start actions above (Measured by reading). `auto-restart-tasks` defaults to false (Measured by reading `PregenConfig.init`), so a task does not resume after a restart.
- Config: Carbon Config, folder `pregen` (Measured: `ConfigSettings.withFolder("pregen")`). The file names were not read; they are inside Carbon Config's config directory. Defaults read from the bytecode of `PregenConfig.init` (Measured by reading; the default is the first constant after the key name):

| Key (section) | Default | What it does (the config text, Claimed unless said) |
|---|---|---|
| `common.advanced-commands` | `true` on a client, `false` on a server (`Dist.isClient()`) | Better command arguments with autocompletion and `^`/`~` centres; "requires the mod on the client too" |
| `generator.threading-rule` | `3` (range 0 to 5) | Dimensions generated in parallel, "1 dimension per 10 - (value x 2) CPU threads" (formula from the text, inference for the value 3: one per 4 threads) |
| `generator.advanced-thread-scheduler` | `false` | Split terrain and post-processing steps |
| `generator.player-limit` | `1` | Pause when the player count reaches the limit (range not read) |
| `generator.auto-restart-tasks` | `false` | Continue tasks after a server restart |
| `generator.deleter.deletion-time` | `10` | Milliseconds per tick for the deleter |
| `tweaks.enable-login-warning` | `true` | Server preview text warns while a task runs (client) |
| `tweaks.disable-disk-protection` | `false` | `false`: sync chunk writes are switched off on a dedicated server (see Function) |
| `tweaks.disable-watchdog-override` | `false` | `false`: the dedicated server watchdog is raised to 10 minutes |
| `tweaks.disable-poi-memory-leak-fix` | `false` | Turns off the mod's point-of-interest fix (the default value was read from the bytecode; the fix was not read) |
| `tweaks.enable-memory-protector` | `true` | Memory guard (its action was not read) |
| `tweaks.required-free-memory` | `384` (unit not read; the name suggests MB) | Free memory the guard keeps |
| `tweaks.show-docker-warning` | `true` | Log warning for one CPU |
| `tweaks.force-server-translation` | `false` | Server texts in the server language (client) |
| `customization.tooltip-delay` | `200` (ms, client) | Tooltip delay |

  - Which keys matter for the pack: `threading-rule`, `player-limit` and `auto-restart-tasks` (how many tasks and when they run), `disable-disk-protection` and `disable-watchdog-override` (two server-level changes that change the vanilla safety of a dedicated server), and `enable-memory-protector` with `required-free-memory`. The pack ships none of them (`.claude/refs/settings.md` has no section for this mod). If it were shipped, the server values would go under `config/` (enforced server settings), and `threading-rule` should not be a hardware-dependent value (the rule in CLAUDE.md on thread counts).
  - Nothing else is shipped with the mod: the jar's own `pack.mcmeta` (`pack_format` 12) belongs to the jar, not to `resourcepacks/` (inference: Forge does not list it as a pack for the pack list).
- Default key bindings (Measured by reading `MapKeys` and `ClientHandler`, with the default key codes as `bipush` constants; the key rule is `.claude/refs/notes.md` line 11). All mappings are created with `KeyConflictContext.IN_GAME` (Measured), in the category `Chunk-Pregenerator`:

| Action (lang key) | Default key | Against the key rule |
|---|---|---|
| Options Gui (`key.chunk_pregen.key`, the mod's UI button) | `I` (73) | Not in the reserved list: left to the mod's default |
| Toggle Hud Surface Type (`map.toggleSurface`) | `[` (91) | Not reserved |
| Toggle Hud Cave Type (`map.toggleCave`) | `]` (93) | Not reserved |
| Toggle MiniMap (`map.toggleMap`) | `.` (46) | Not reserved |
| Zoom Hud Map In (`map.zoom_in`) | `=` (61) | Not reserved |
| Zoom Hud Map Out (`map.zoom_out`) | `-` (45) | Not reserved |
| Open Waypoint Manager (`map.manager`) | `O` (79) | Not reserved |
| Open Create Waypoint (`map.create`) | `C` (67) | Violates the rule: C is reserved for keys limited to an item, a ride or a screen. This key is in-game (`IN_GAME`), so it is not limited. Either it is rebound, or the rule is revisited. Not decided here. |
| Open Admin Map (`map.key`) | `P` (80) | Not reserved |

  - Field note (Measured by reading `MapKeys.registerKeys`): three of the `putstatic` lines store into `ZOOM_OUT` (after the create and admin-map keys), and the fields `OPEN_MAP` and `OPEN_CREATE_WAYPOINT` are never assigned. No other class reads them. The keys still run through the `ACTIONS` map that `create` fills (inference). Effect not tested.
  - A mod-registered mapping is registered at `RegisterKeyMappingsEvent`, so `keybindings.txt` may not reach it (the rule in notes.md line 11; not checked against Default Options' timing).

## 6. Dependencies and side

- Required: Forge (`[46,)`, installed as 47.4.28), Minecraft (`[1.20,)`), Carbon Config (`[1.20-2.0.0,)`, mandatory). Carbon Config is not installed (checked against `modpacks/ohm/mods/`, Measured; and the installed jars listing, see section 7).
- Carbon Config, candidate row `898104` (the CurseForge id of the dependency):
  - Latest 1.20.1 Forge file: `CarbonConfig-1.20-2.1.0.jar`, CurseForge file id 10066671, 2026-12-05, release. Size 1,287,179 bytes, sha1 `e2739f042870bc6e04501c4d8f0716ffbf718ef1`. The same file is on Modrinth (project `carbon-config`, `1jDdpgcc`, version 2.1.0, same size and sha1; Measured). Its 1.20.1 line has 2.0.0 (2026-03-29), 2.0.1, 2.0.2, 2.0.2.1, 2.1.0 and 1.2.8.2 (2026-02-05) (Measured, API).
  - Version check: Chunk-Pregenerator asks for `[1.20-2.0.0,)`. Carbon 2.1.0 (`Implementation-Version: 1.20-2.1.0`) is inside it (inference from Forge's version order; not run). Carbon 1.2.8.2 is not.
  - Its `mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[46,)"`, `modId="carbonconfig"`, `authors="Meduris, Speiger"`, license Apache-2.0; dependencies forge `[46,)` and minecraft `[1.20,)`, both mandatory, side BOTH. No other mod is required.
  - Its jar: 380 entries, 325 classes, 2.27 MB unpacked. Packages: `carbonconfiglib` with `gui` (about 170 classes in its GUI packages), `config`, `impl`, `networking`, `utils` and two optional plugin packages (`plugins/jei` with 9 classes and `plugins/iceberg` with 2). It bundles one jar: `META-INF/jarjar/Primitive Collections-0.8.9.jar` (range `[0.8,0.9)`, Measured).
  - Mixins: none. No mixin config in the manifest and no Mixin annotations in its classes (Measured: the scan gives 0 rows for this jar).
  - Side: both. Its `mods.toml` has no `clientSideOnly`, and its GUI and networking packages are both sides (Measured by reading). The `carbonconfiglib/plugins/jei` package is a JEI plugin: it is not checked whether it is active with the installed JEI 15.56.0.205 (inference).
  - Downloads: CurseForge 14,236,895 (counted 2026-12-07, Measured). Modrinth 719,086 (2026-12-07, Measured). Its last update 2026-12-05 (Modrinth) and 2026-12-06 (CurseForge project date, Measured).
  - Its own issue tracker: `https://github.com/Carbon-Config-Project/CarbonConfig/issues`; 0 open issues (Measured, WebFetch summary).
  - Cost of the new library (Measured): about 1.3 MB of jar, 2.3 MB unpacked; no Mixin; one bundled library (Primitive Collections 0.8.9). No installed jar contains a `carbonconfiglib` or `speiger` collections class (Measured: a listing of the 196 installed jars). Remove it together with Chunk-Pregenerator (the only user in the pack).
- Side of Chunk-Pregenerator (Measured by reading `mods.toml`: the dependency `side = "BOTH"`; the jar has no `clientSideOnly`): both. The server needs it for the commands and the tasks; a client-only install has no tasks. The client part (map, admin map, waypoint manager, create-world tab) is optional in practice (Claimed: "optional client features"). The `advanced-commands` option "requires the mod on the client too" (Claimed by its config text). The Modrinth environment of the other project is `server_only`, which is not this project (Measured).
- Server need: it runs on the dedicated server (the pack's Linux server) and in the integrated server of a single-player world (inference: the server events are the same).

## 7. Conflicts with the installed mods

- Same function installed: no installed mod pregenerates chunks in batch (the installed mods' chunk-related rows are Turbo, DH, Fast Noise, Harium, ModernFix, Structure Layout Optimizer, Async Locator; `.claude/refs/notes.md` lines 218-223). Chunky, Chunksmith and Genesis are rejected or admin tools (notes.md line 221).
- Options the installed mods already ship that do part of the job (for the no-mod comparison, not a conflict): Turbo for DH's `exact_radius` (default 16, singleplayer, redraws the ring from 8 to 16 chunks with the real generator in the background) and `exact_radius_server` (default 0); DH's `lodChunkRenderDistanceRadius` 64 (settings.md line 81); the server's `view-distance` and `simulation-distance` (`issues.md` line 467, not shipped).
- Mixin scan (`mixin_scan.py` on the candidate, then `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`):
  - Candidate: 30 Mixin classes (21 common, 9 client) with 75 rows (`pregen-scan/cand.tsv`).
  - The index holds Mixin rows for 151 jars (of the 196 folders in `installed/`); 11,274 rows. The overlap script reports 0 hard conflicts (a Redirect or ModifyConstant on the same call, or an Overwrite of a hooked method) and 5 pairs on the same method (`pregen-scan/overlap.md`).
  - Shared method, not a hard conflict:
    - `ServerLevel.<init>`: the candidate's Redirect on `WorldOptions.seed()` (INVOKE) against Ad Astra (Inject TAIL), Harium (Inject TAIL), ModernFix (ModifyExpressionValue at NEW, and WrapOperation on `ensureStructuresGenerated`). Different calls in the method, so no hard conflict (Measured from the at_targets of the index).
    - `MinecraftServer.createLevels`: the candidate's ModifyArg on the `ServerLevel` constructor against Applied Energistics 2 (Inject TAIL). Different points, no hard conflict.
  - Shared class, different method (read by hand, because these are the classes the feature depends on): `ServerChunkCache` (Harium Overwrite `m_7587_`, which is not the invoked `getVisibleChunkIfPresent` `m_8364_` of the candidate; Harium's Redirects on `tickChunks`; ModernFix's Inject on `getChunk`), `ChunkMap` (Harium Overwrite `m_140184_`, not the candidate's invoker `getChunks` `m_140416_`; ModernFix's Redirect of `protoChunkToFullChunk` and others; Steam Rails, Data Anchor and DH's Inject on `ChunkMap.save` RETURN), `ChunkHolder` (ModernFix Overwrite `m_140085_` and `m_212234_`; the candidate has an accessor on a field, not a method), `IOWorker` (Steam Rails Inject on `store` HEAD; the candidate has an accessor on `storage`), `SectionStorage` (Harium Inject on `<init>` RETURN; the candidate has an accessor on `storage` and `worker`), `Entity` and `Minecraft` (accessors on both sides; many mods). No hard conflict on these.
  - Carbon Config: 0 Mixin rows. Its classes are not in any installed jar (listing of 196 jars).
- Distant Horizons 3.3.3 (`MixinMinecraft`, `MixinServerPlayer`, `MixinChunkMap`): shared target classes `Minecraft`, `ServerPlayer` and `ChunkMap`, but different methods: DH's Redirect of `setInitialScreen` and Inject on `close` (Minecraft), Inject on `changeDimension` HEAD and `setServerLevel` RETURN (ServerPlayer), Inject on `ChunkMap.save` RETURN (the candidate's `ServerPlayerMixin` injects `getExitPortal`, and its ChunkMap invoker is `getChunks`). No hard conflict.
- Turbo for DH 1.6.0: no shared target class with the candidate (Measured from its Mixin rows). Its targets are DH's LOD classes (`LodQuadTree`, `WorldGenerationQueue`, `FullDataSourceV2` and others). Overlap by behaviour, not by Mixin: the candidate generates real chunks in the background, and Turbo's `exact_radius` redraws the ring with the real generator. The chunks that pregen writes are the ones the Turbo exact pass would otherwise generate, so the two stop duplicating each other within the pregenerated radius (inference). Both use worker threads (issues.md line 477): the candidate's pool is one thread per CPU thread (Measured), so the two can fully load the CPU at once (inference). The seed: by default the pregenerated level uses the world's own seed (section 4), so the Turbo distant terrain (drawn from the world's noise) and the pregenerated chunks match (inference). A `pregen_seeds.json` entry for an overworld that differs from the world seed would make them disagree (inference).
- Fast Noise (`zfastnoise`): its Mixins are on `NoiseBasedChunkGenerator` and `Heightmap` (its own Redirects and WrapMethod on `NoiseChunkGenerator` methods). The candidate has no Mixin on the generator. No overlap (Measured from the target classes).
- ModernFix: `mixin.perf.remove_spawn_chunks` (settings.md line 287) is a different feature. ModernFix's `ChunkHolder` and `ChunkMap` Overwrites are on methods the candidate does not hook. The candidate's `disable-poi-memory-leak-fix` concerns the same POI area as ModernFix's fixes (inference from the names; not compared).
- Worldgen mods installed (Twilight Forest, Deeper and Darker, Aether, Ad Astra, Create and others): the candidate calls their generators through vanilla's worker path, the same path as the player's chunks. Its thread-safety is the vanilla one: the mod adds no thread-safety guarantee of its own, and the description does not mention modded thread safety (Claimed, description). No modded generator is checked here. The C2ME rows (not installed) do not apply.
- Structure Layout Optimizer and Async Locator: the candidate's structure-related Mixins are `ServerSeedMixin`, `LevelStemMixin` (accessor of `generator`) and `ServerLevelMixin` (seed). Async Locator and Structure Layout Optimizer hook structure code that the candidate does not (inference from the target lists; not compared method by method).
- Mods that do the same batch job but are not installed and not candidates here: none found in the pack.

## 8. Issues

Read through WebFetch (summaries of the GitHub issue pages; check the raw pages before a decision):

- Compatibility: #144 "Forge 1.20.1 Incompatibility with JourneyMap v6.x" (open, 2026-08-12, bug). JourneyMap is not installed; it is a 1.20.1 Forge signal of the author's own tracker.
- Conflicting: none named with an installed mod. #119 "Add carbonconfig as a forge dependency in mods.toml" (closed 2025-12-13) is now in `mods.toml` (Measured).
- Bugs: #147 "My game is crash with new version of Chuck Pregenerator" (closed 2026-12-06; the closing note is not read), #145 World Map data not syncing (open), #142 TP button (open), #140 menu lighting (open), #139 Show Mods wrong mod (open), #138 Tracker Overlay not showing (open), #136 "1.20.1 Keybind/Permission Issues" (closed 2026-06-24, "Done for next patch"), #137 Retrogen not working (closed 2026-06-24), #123 "[1.20.1] Log spam" (closed 2025-12-17), #135 "Crush when using an End gateway" (closed 2026-06-03, "Done for next patch"), #134 "Admin map ... only in straight lines" (closed as duplicate), #132 "only pregenerates lines of chunks" (closed 2026-06-01), #125 "Retrogen issues in latest versions" (closed 2026-04-06, "Done for next patch").
- Crashes at start or on load (closed; each is a crash report of a past version): #116 "Crash on startup" (2025-10-22), #122 "Task stuck on Preparing" (2025-12-13), #126 "Crashing on 1.16.5 server" (2026-04-27), #127 "Crash when using hotkey to open" (2026-04-11), #128 "The latest 4.4.5.2 is still crashing on server startup" (2026-04-27), #129 "BMC 57.5 - Crash on server load" (2026-05-05), #131 "Crash after pressing 'O'" (2026-05-23; `O` is the waypoint-manager key of this mod, see section 5).
- Heavy: #133 "Memory usage continuously increases during pregeneration until OutOfMemoryError crash" (closed 2026-06-01, label `1.18-1.21`, bug). The memory guard in section 5 is the mod's answer to it (inference from the key name). #120 "A server running in Docker always shows 0B of disk" (2025-11-13).
- Complicated: none as an issue. Claimed in the description: massive generation (over 400 chunk radius) and storage (a 1000-chunk radius takes "3 digit GB", "at least 1 TB free" advice; Claimed), and it warns that modded worlds "will make it worse".
- Game balance: none.
- Distant Horizons, Turbo, Lithium, C2ME and the watchdog: not named in any issue read (WebFetch summary, which says so for DH, Lithium, C2ME and the watchdog).

## 9. Checks

`Func ~` (behaviour read from the jar's bytecode and the config; no public source; the wiki and description are Claimed), `Future ~` (no repository, so no last commit; the issue list read through a WebFetch summary), `DL ~` (CurseForge 29,637,904; no Modrinth project for this mod, see Identity), `Build ✓` (`mods.toml`, hash, the file's game versions, the Carbon dependency checked on its own jar), `Conf ✓` (151 jars with Mixin rows scanned, 0 hard conflicts; Carbon Config's jar has 0 Mixins and no installed jar carries its classes, against the 196 folders).

## 10. Not checked

- Runtime: nothing was run. Every "works" or "crashes" above is from the code, the jar or an issue, not from a game or a server.
- Source: no public repository. The behaviour was read from the bytecode of about six classes (`ChunkPregenerator`, `PregenConfig`, `MapKeys`, `ClientHandler`, `SeedManager`, and the `ServerPropertiesMixin` user), not from source. The task engine (`pregenerator/common/generator`) and its thread use were not traced beyond the pool sizes.
- Distant Horizons: whether DH's own server LOD generation reacts to chunks written by pregeneration (needs DH's code, not read beyond its Mixin rows). The Turbo overlap is by reasoning, not measured.
- Carbon Config: the file names and paths its `pregen` folder uses; its JEI plugin's effect with the installed JEI; its config defaults.
- Config: the unit of `required-free-memory`, the range of `player-limit`, what the memory protector does, what `disable-poi-memory-leak-fix` changes, and whether `sync-chunk-writes` is written to `server.properties` (not read).
- Closed issues: the reasons and versions of the closures (#147, #136, #137, #133) were not read; they came from a WebFetch summary.
- Wiki: the Known Issues page for 1.14 and newer (issue #2) and the FAQ were not read. The "Supporter Version" pages were not read.
- CurseForge website: not used (blocked by Cloudflare here); the API was used. Modrinth: checked by API for the same name (different project).
- The mod's 26.x line: not compared with 1.20.1.
- Open questions for the researcher and the user: the `C` key (section 5) against the key rule; whether the pack wants this mod at all (the researcher decides).
