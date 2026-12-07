# Profile: Better Chunk Loading (`better-chunk-loading-forge-fabric`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3). Facts only: no ranking, no recommendation.

Top line: the 1.20.1 Forge file loads on Forge 47.4.28 (mods.toml read from the jar). It needs Cupboard 4.2, which is not installed. No stopper for loading. One hard conflict found by hand that the name scan missed: Harium overwrites the method that this mod redirects (section 7).

Labels: **Measured** (a tool or a command gave it), **Measured by reading** (read in the source or the jar), **Claimed** (author or listing text), **inference** (my reasoning from the read facts). Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/bcl/`. Source clones: `repo-bcl-1.20.1/` (branch `1.20.1`, head `70653baa`), `repo-cupboard-1.20.1/` (branch `1.20.1`, head `ebc9a896`). Nothing was run.

## 1. Identity

- Name: Better Chunk Loading. Mod id `betterchunkloading`, mods.toml displayName `betterchunkloading mod`. Author: someaddons (Measured by reading, mods.toml `authors`).
- Slug: `better-chunk-loading-forge-fabric`. Kind: mod, server-side logic (no client feature).
- Modrinth: none. Searched Modrinth for "better chunk loading" with the Forge and 1.20.1 filters: no project (Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/better-chunk-loading-forge-fabric (project 899487) (Measured, CF API).
- Repository: https://github.com/someaddons/betterchunkloading. Its default branch `main` holds only an "Initial commit" (2023-08-06) and an issue template. The code is on the branches `1.20.1` (Forge), `fabric1.20.1`, `neo1.21`, `fabric1.21` and older ones (Measured, `git ls-remote`, shallow clones). The 1.20.1 tree has no README and no LICENSE file (Measured).
- Official site and wiki: none. CurseForge `wikiUrl` is empty (Measured, CF API). Issue tracker: the repository's issues.
- Required library: Cupboard, CurseForge 326652, repository https://github.com/someaddons/cupboard (Measured, CF API and mods.toml).

## 2. Release

- Newest 1.20.1 file for Forge: `betterchunkloading-1.20.1-5.4.jar`, CurseForge file 6210180, uploaded 2025-02-19 17:03:30 UTC, release type 1 (release). CF tags: 1.20.1, Forge, NeoForge, Server (Measured, CF API).
- Hashes of the downloaded file (`edge.forgecdn.net`, 55,968 bytes): sha1 `cd7e61a4f5eca956094e0844560382ca58d79bc6`, md5 `0ec0d97c0f52b5b13762b293189487af`. Both equal the CF hashes (Measured).
- Source match: the jar's manifest says `Implementation-Version: 1.20.1-5.4` and `Implementation-Timestamp: 2025-02-19T17:35:01+0100`; the `1.20.1` branch head is commit `70653baa`, "5.4: Ensure that water conversion gamerule setting is loaded early", 2025-02-19 (Measured by reading).
- `mods.toml` (Measured by reading the jar): `modLoader="javafml"`, `loaderVersion="[36,)"`, `[[mods]] modId="betterchunkloading"`, `license="ARR"`. Dependencies: `forge [30,)` mandatory, `minecraft [1.20,1.30)` mandatory, `cupboard [1.20.1-1.4,)` mandatory. All three have `side="BOTH"`. No `clientSideOnly`. So it is a Forge 1.20.1 build (`javafml`), it accepts Forge 47.4.28, and the Cupboard range accepts Cupboard 4.2 (inference: Maven version order, `1.20.1-1.4` < `4.2`).
- Other files on CF (Measured, CF API, a list of 38 files for all versions and loaders): 5.5 is `betterchunkloading-fabric-1.20.1-5.5.jar` (CF 6396752, 2025-04-07), tagged Fabric, 1.20.1, Server only, so not a Forge file. 5.3 (2025-01-27) and 5.2 (2024-12-19) carry Forge tags too. The newest Forge file is 5.4.
- Stopper: none.

## 3. Downloads and future

- Downloads: CurseForge 31,006,230 (CF API, counted 2026-12-07). Modrinth: no project, 0 (Measured).
- Dates: CF `dateReleased` 2025-04-07 (as the API gives it), CF `dateModified` 2026-11-12 (page metadata, not a file). Last file: 5.5 Fabric, 2025-04-07 (Measured, CF API).
- Last commit: `1.20.1` 2025-02-19 (5.4); `fabric1.20.1` 2025-04-07 (5.5, "Fix log spam"); `neo1.21` 2025-02-19 (Measured, shallow clones). No Forge 1.20.1 release in about 22 months.
- Issues (GitHub). The API answers 403 for this session, so I read the issue pages through a fetch tool, which summarises them. Titles and dates are Measured by that fetch; bodies and comments are Claimed as summarised:
  - Open: #48 "Post-processing queue: typo in the edge test holds back almost every chunk; queue stalls; level 31 ticket never removed; sync chunk load in applyToChunk" (opened 2026-11-29, no maintainer reply). #47 "NPE in ChunkLoadingTask.removeTicketfor on player logout when the chunk holder is gone (crashes the server)" (2026-11-11, no reply; the reporter's build is 1.21.1 NeoForge). #46 "Soft incompatibility with Dimensional Doors" (2026-05-21, no reply). #43 "Internal server hangs" (2025-06-27; two users; no maintainer reply). #42 "cannot launch minecraft" (2025-04-14; not read).
  - Closed in 2026 without a release seen: #44 "Concurrent Chunk Management Engine (C2ME) x BetterChunkLoading" crash (2026-01-11), #45 "Rare chunk-related crash" (2026-05-01).
  - Last maintainer reply seen: #33 (2024-11, a link to #28 and a close; the report is a 1.21.1 Fabric crash when jumping with an elytra).
- Direction stated: the CF summary only ("Predicts player movement to pre-load chunks and increases chunk load speed", Claimed). The repository states no roadmap.

## 4. Function

**Layer: runtime.** It acts on vanilla full-chunk loading around players: the server's ticket system, the order of chunk tasks in the chunk worker queue, and the wait in `ServerChunkCache.getChunk`. It does not change noise, biomes, structures or chunk I/O formats. It makes no LODs and does no batch pregeneration. Smaller effects: water and lava source conversion, fluid post-processing, region-file cache size, and mob path recomputation (all Measured by reading the mixins).

**What the mixins hook** (`betterchunkloading.mixins.json`: 12 mixins in `mixins`, one in `client`, the dev-only `OptionsDevMixin`; Measured by reading):

1. `DistanceManager.updatePlayerTickets`: `@ModifyArg` on the call `PlayerTicketTracker.updateViewDistance(I)`, and `ChunkMap.setViewDistance`: `@ModifyArg` on `DistanceManager.updatePlayerTickets(I)`. With `enableSmartChunkLoading`, the vanilla player-ticket radius is set to 3 (the code comment says vanilla uses 4). `ChunkMap.viewDistance` (the server view distance) is not changed. Chunk sending (`ChunkMap.updateChunkTracking`, `PlayerChunkSender`) is not hooked (Measured: no such row in the mixin list).
2. Own ticket ring per player (`chunk/PlayerChunkData.java`): a `ChunkLoadingTask` adds tickets of type `bcl_player_<name>` at level FULL minus 2 for every chunk in a disc of radius `chunkMap.viewDistance` around the player's chunk. The list is sorted by distance to the predicted centre (Measured by reading).
3. Prediction (`enablePrediction`): the direction is the mean of the last six positions sampled at chunk changes. With fewer than two samples per half, `calculatePlayerMovementVec` returns `Vec3(48,0,0)`, i.e. east (Measured by reading). The predicted centre is the player plus `direction × 16 × max(3, viewDistance − 2·predictionarea)` blocks, stepping back 16 blocks up to 30 times while the chunk there is not loaded. Its ring has radius `predictionarea` and tickets of type `bcl_pred_` at level FULL minus 1, skipping chunks already in the view ring. With the server view distance 10 and `predictionarea` 7 the centre is 48 blocks (3 chunks) ahead (Measured by reading the formula; the view distance 10 is inference, see section 10).
4. The chunk-tracking trigger: `EventHandler.onPlayerTick` calls `onChunkChanged` every 3 ticks on the server side only (`!level.isClientSide`) (Measured by reading).
5. `optimizeWaiting` (`ServerChunkCacheMixin`): `@Redirect` of the call `getChunkFutureMainThread` inside `ServerChunkCache.getChunk`. When a chunk future is not done, it adds a second future and moves the chunk to the front of the queue (Measured by reading).
6. Newest-first queue (`ChunkTaskPriorityQueueMixin`): `@Redirect` of `List.add` in `submit` and of `List.addAll` in `resortChunkTasks`, which insert at index 0. Every chunk task that goes through this queue runs in newest-first order, including tasks of other mods if they use it (inference).
7. `enableSmartPostProcessing` (`LevelChunkPostProcessMixin`): `@Inject` at HEAD of `LevelChunk.postProcessGeneration`. If a chunk has fluid or block edge updates, its post-processing waits until the neighbours are loaded (ticket at FULL minus 1, then a queue in `EventHandler`).
8. `WaterFluidMixin`, `LavaFluidMixin`: `@Overwrite` of `canConvertToSource`, returning static fields that copy the game rules `waterSourceConversion` and `lavaSourceConversion` at server start and every 40 ticks (Measured by reading).
9. `preventWalkUnloaded` (`PlayerMovementNoUnloaded`): `@Inject` in `ServerGamePacketListenerImpl.handleMovePlayer`, after `ensureRunningOnSameThread`, cancelling the player's movement packet when the chunk at the projected position (up to 16 blocks ahead, 4 times the move delta) is not loaded on the server. Vehicles (`handleMoveVehicle`) are not hooked (Measured by reading).
10. `PathRecomputeChunkLoadPrevention`: `@Inject` at HEAD of `PathNavigation.recomputePath`, cancelling the recompute when the target chunk is not loaded. No config switch (Measured by reading).
11. `RegionFileStorageMixin`: `@ModifyConstant` of the constant 256 to 1024 in `RegionFileStorage.getRegionFile`, `require = 0` (Measured by reading). In vanilla that constant is the region-file cache size (inference): up to 1024 region files may stay open.
12. `ChunkTaskPriorityQueueSorterMixin`: an extra poll in `pollTask` for queues whose name contains "worldgen", only with `enableFasterChunkTasks` (default off).

**Does not:** change the generator, the noise, the structures, the biomes; add LODs; pregenerate; add a client feature (`BetterChunkLoadingClient` is empty, Measured by reading).

**Where it runs:** the server event handlers check `!isClientSide`. The integrated server of a singleplayer or LAN world is a server, so it runs there (Measured by reading the code; inference for the integrated server's `isClientSide`). A client alone does nothing. The config file is the same for the integrated server and a dedicated server (section 5).

**Fast-travel case (teleport, flight, vehicles), from the code:**

- Teleport or a change of dimension, or a jump of more than 10 chunks (`onChunkChanged`): the tracker resets, the previous prediction is cancelled, and a ring of radius 4 is queued. The next call (3 ticks later, with `lastChunk` null) queues the full radius, and the radius-4 task is replaced (Measured by reading). So the radius-4 ring lasts about 3 ticks.
- After a teleport there is no direction (zero vector), so the prediction does not move and the ring is filled nearest-first from the player (Measured by reading the sort; inference for the result).
- Pace of the ring: `ChunkLoadingTask.tick()` adds one chunk per tick on average at a good tick time. Each tick adds `loaded / (100 × 7 × tpsMod)` to a cooldown, where `tpsMod` = 4 at 40 ms or less, falls linearly to 0.2 at 100 ms, and the ms per tick is the server's `MSTP` (average of the last 40 ticks). Each tick with cooldown above 1 waits and subtracts 1 (Measured by reading). Result: the rate does not follow the player's speed. It falls as the ring grows and as the ms per tick rises. At 100 ms the ring stops growing once `loaded` exceeds 140 (`100 × 7 × 0.2`) (Measured by reading the formula; the runtime effect is inference).
- Prediction pace: `loadSpeedModifier` is `10 × predictionLoadingSpeed`, so it stops only above about 200 loaded chunks at 100 ms (inference from the same formula).
- Flight, elytra and vehicles: `onChunkChanged` runs on each chunk change through the 3-tick check, so a fast player gets a new prediction every few ticks. Each prediction task replaces the last one and reuses the tickets it can (`syncWithLastTask`) (Measured by reading). The loader adds about one chunk per tick, i.e. about 20 chunks per second at good tick times, and the chunk generator is not sped up. So the ring can be filled earlier, but chunks that are still to be generated arrive at the generator's speed (inference). The code does not use the player's speed (see section 5, `playerMovementSpeed`).
- `preventWalkUnloaded` (default on) applies to fast player movement: a player move into a chunk not loaded on the server is cancelled. Section 8.

**Redundancy with Distant Horizons 3.3.3, Turbo 1.6.0 and Fast Noise (`zfastnoise`):**

- None of the three paces or orders the server's full-chunk tickets around players. DH draws LODs. Its internal server generator (the `DhInternalServerGenerator` classes) references `ServerChunkCache.getChunkFuture` and a `Ticket` type (Measured by a byte scan of class constant pools in `DistantHorizons-3.3.3-1.20.1-fabric-forge.jar`; not decompiled). Turbo's far ring comes from noise; its exact-radius ring reads saved chunk data (Measured by class names only, `dhturbo-forge-1.20.1-1.6.0.jar`).
- Fast Noise's jar has no reference to the chunk names checked (Measured by the same scan). It speeds noise only (inference from the name and the scan).
- What BCL adds that they do not show: the timing and order of the near full-chunk ring and of the prediction ahead of the player. Whether that matters beside DH is not measured.
- Shared resource: the chunk worker queue (newest-first, section 4 item 6) and the server tick budget. DH's internal generator may be pushed back by newer player requests while the player moves (inference, not measured).

**Category:** chunk loading and chunk generation scheduling on the server (Claimed: "chunk loading" in the listing; the code agrees).

## 5. Defaults

Config file (Measured by reading Cupboard): `config/betterchunkloading.json`. The `CupboardConfig` writes JSON, one object per key with a `desc:` text. It is created when missing at `ServerStartedEvent` (server) and when the title screen opens (client) (`CupboardConfig.initloadAll`, Measured by reading). It is not a serverconfig TOML, so `defaultconfigs/` does not apply to it.

| Key | Default | Range | What it does |
| --- | --- | --- | --- |
| `enablePrediction` | `true` | bool | Predicted ring ahead of the player (item 3). Runs even when `enableSmartChunkLoading` is off. |
| `predictionarea` | `7` | 2 to 32 | Radius of the predicted ring, in chunks. |
| `predictionLoadingSpeed` | `1.0` | 0.01 to 10 | Pace of the predicted ring (`10 × value`). |
| `enableSmartChunkLoading` | `true` | bool | Ticket ring around the player (items 1 and 2). Off: the vanilla radius (no change) and no ring. |
| `smartChunkLoadingSpeed` | `1.0` | 0.01 to 10 | Pace of the ring (`7 × value`). |
| `optimizeWaiting` | `true` | bool | Item 5 and the queue move of item 5. |
| `enableSmartPostProcessing` | `true` | bool | Item 7. |
| `enableFasterChunkTasks` | `false` | bool | Item 12. |
| `preventWalkUnloaded` | `true` | bool | Item 9 (player movement packets). |
| `debugLogging` | `false` | bool | Logs only. |

- Not in the file: `convertWaterSource` and `convertLavaSource` (static, copied from the game rules at server start and every 40 ticks, Measured by reading).
- Not read from config at all: the items 10 and 11 (path recompute prevention and the region cache constant), and the `Command`s.
- Command `/betterchunkloading` (permission level 2, Measured by reading `Command.java`): `printPlayerTicks`, `setviewdist <n>` (changes the server's chunk view distance at run time, not saved), `genChunkAt`, `loadchunk <pos>`.
- Is the main feature on by default: yes (`enablePrediction` and `enableSmartChunkLoading` are `true`).
- Key bindings: none. Neither BCL nor Cupboard has a `KeyMapping` or `KeyBinding` (Measured by grep of both source trees). The key rule (`.claude/refs/notes.md` line 11) has nothing to check.
- Shipping: the settings are server-enforced gameplay settings, so under `config/` if the pack changes them (`config/betterchunkloading.json`, not `config/defaultoptions/extra/config/`), because the file is written at startup and the rule of `.claude/refs/notes.md`/CLAUDE.md skips copies of files that exist first. Nothing is shipped now (Measured: no such file in `modpacks/ohm/config/`).

## 6. Dependencies and side

- **Cupboard** (CurseForge 326652), required by BCL. **Not installed** (no metafile in `modpacks/ohm/mods/`). Newest 1.20.1 Forge file: `cupboard-1.20.1-4.2.jar`, CF file 8889041, 2026-09-15, release, CF tags Client, 1.20.1, Forge, NeoForge, Server (Measured, CF API). Downloaded to `.../bcl/cupboard-jar/`: 33,422 bytes, sha1 `db25dfc4935b7f1bde62c69f13a7b70e2ecd9f2f`, equal to the CF hash (Measured). CF downloads 222,261,797 (Measured). Not on Modrinth (search found no project of that name, Measured). Source: `ebc9a896`, 2026-09-15, "4.2: Improve config's readability" (Measured by clone and manifest timestamp). `mods.toml`: `forge [30,)`, `minecraft [1.19,1.30)`, no other mandatory dependency, `side="BOTH"`, `license="ARR"` (Measured by reading). It has 18 classes and no nested jar.
- Installed mods that require Cupboard: none. The 196 jars were read (Measured). `jtrans` lists it as optional with `ordering="AFTER"` only.
- CurseForge only: both files have to come from CurseForge (`packwiz curseforge add`). The CF API gives a download URL for each file (Measured, CF API `downloadUrl` present), so the `.mrpack` export may need no manual download (inference, not run).
- Licence: both `mods.toml` say `license="ARR"` (all rights reserved), and neither repository has a LICENSE file (Measured). Cupboard issues #18 (2024-09-20) and #19 (2024-10-15) ask for permission to include Cupboard in a modpack (titles only, Measured by the fetch; replies not read).
- **Side:** BCL is `both`. The mods.toml has no `clientSideOnly`, the server needs it, and the integrated server runs it in singleplayer (Measured by reading). Its one client mixin (`OptionsDevMixin`) only acts when `IN_DEV` (not production), so the shipped jar does nothing on a client alone (Measured by reading). Cupboard is `both` (mods.toml `BOTH`; CF tags Client and Server).
- Cupboard mixins (`cupboard.mixins.json`: 5 mixins, `required: false`, `defaultRequire: 0`, Measured by reading). These run always unless noted:
  1. `ServerLevel.addEntity` `@Inject` at HEAD (`ServerAddEntityMixin`): an `addEntity` from a thread that is not the server thread is queued and returns `true`; the queue is emptied only by a later server-thread `addEntity` (Measured by reading). Entities that a worker thread adds may wait until then (inference). Its config switch `logOffthreadEntityAdd` only controls logging.
  2. `Entity.load` `@Inject` ×2 (`EntityLoadMixin`): a NaN rotation is reset to 0 always; a NaN position is replaced only with `skipErrorOnEntityLoad` (default `false`); the crash-report path is cancelled only with that switch too.
  3. `Commands.performCommand` `@Redirect` of `Logger.isDebugEnabled` (`CommandExceptionLoggingMixin`): command errors are logged while `showCommandExecutionErrors` (default `true`).
  4. `ServerChunkCache.getChunkFutureMainThread` `@Inject` at INVOKE `getProfiler` (`ChunkLoadDebug`): logs only with `debugChunkloadAttempts` (default `false`).
  5. `ThreadingDetector.makeThreadingException` `@Redirect` of `Stream.of` (`ThreadingDetectorMixin`): changes the crash text only (lists all threads).
- Cupboard config `config/cupboard.json` (Measured by reading `CommonConfiguration`): `showCommandExecutionErrors` true, `displayConfigReload` true, `debugChunkloadAttempts` false, `logOffthreadEntityAdd` true, `skipErrorOnEntityLoad` false, `forceHeapDumpOnOOM` false. The last switch sets a HotSpot option at start when true.

## 7. Conflicts with the installed mods

**Index:** `<work dir>/installed/` holds 196 jars; `<work dir>/installed-mixins.tsv` has rows from 151 of them (Measured).

**Script results** (`mixin_scan.py` on `bcl-5.4.jar` and `cupboard-4.2.jar`, then `mixin_overlap.py` against the index; outputs in `.../bcl/cand_bcl.tsv` and `.../bcl/overlap.md`):

- 43 Mixin rows (BCL 32, Cupboard 11). Same-method pairs with installed mixins: BCL 8, Cupboard 6.
- Hard-conflict rows (the same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): **0** for each jar.
- Shared, not hard (name as written): `ServerPlayer.<init>` (alltheleaks `Inject` TAIL, modernfix `WrapWithCondition` on INVOKE); `ServerPlayer.restoreFrom` (timeless-and-classics-zero `Inject` RETURN); `ServerGamePacketListenerImpl.handleMovePlayer` (irons-lib `ModifyArg` on another call, parcool `Inject` RETURN, vanillabackport `Inject` HEAD and INVOKE); `ServerChunkCache.getChunk` (modernfix `Inject` at INVOKE `getChunkFutureMainThread`, see below); `Entity.load` (balm, data-anchor, improved-mobs `Inject`); `CrashReport.forThrowable` (asyncparticles `Inject`).

**Hard conflict found by hand (the name scan cannot see it):**

- Harium `harium/Harium-mc1.20.1-2.0-cumulative-hotfix-v2.jar`, class `me.jellysquid.mods.lithium.mixin.world.chunk_access.ServerChunkManagerMixin`: `@Overwrite public ChunkAccess m_7587_(int, int, ChunkStatus, boolean)` on `ServerChunkCache` (`javap` of the class, Measured). The BCL refmap maps this mod's `getChunk` target to the same SRG name: `Lnet/minecraft/server/level/ServerChunkCache;m_7587_(IILnet/minecraft/world/level/chunk/ChunkStatus;Z)Lnet/minecraft/world/level/chunk/ChunkAccess;` (Measured, refmap in the BCL jar). BCL `@Redirect`s a call inside that method (`ServerChunkCacheMixin`, `optimizeWaiting`). Harium's `mixin.world.chunk_access` defaults to `true` (`assets/harium/harium-mixin-config-default.properties`, Measured), and the pack has no Harium config (Measured).
- Result (inference, not run): Harium replaces the method body. BCL's `mixinPriority` is 200 and Harium's is the default 1000; I take Mixin to apply the lower value first (inference, not read in Mixin's source). The redirect is then probably discarded (the `optimizeWaiting` path is silently inactive), or Mixin reports an error at launch because the redirect target is missing (`defaultRequire` 1 in BCL's config). Which one happens is decided only by a launch in a scratch instance and its log. By the project rule (an `@Overwrite` on a method another mod hooks) it is a hard conflict.
- The script missed it because the two annotations use different names (`getChunk` in BCL's refmap, `m_7587_` in Harium's class). Harium's other `ServerChunkManagerMixin` rows (`tickChunks`, `tick`, `initChunkCaches`) are not on BCL's methods.

**Same call, not hard (by hand):**

- ModernFix `ServerChunkCache_CurrentLoadingMixin` `@Inject` (cancellable) at INVOKE `getChunkFutureMainThread` inside `getChunk`, the call BCL redirects (Measured by reading the class). It is in ModernFix's mixin list (`modernfix-modernfix.mixins.json`, Measured). The pack's `config/modernfix-mixins.properties` only sets `mixin.perf.remove_spawn_chunks` (Measured); the default of `bugfix.chunk_deadlock` was not read.
- Harium `EntityNavigationMixin` `@Inject` at INVOKE_ASSIGN of `createPath` (`findPathTo` in Harium's names, `m_7864_`) inside `recomputePath` (`m_26569_`, Measured by the Harium refmap). BCL injects at INVOKE `createPath` in the same method (`PathRecomputeChunkLoadPrevention`). Two injects, not hard. The name scan missed it too (Yarn-style name in the annotation).
- Simply Swords `ServerPlayerPityMixin` `@Inject` TAIL on `restoreFrom` (`m_9015_`), and BCL's RETURN inject on the same method: two injects, not hard.

**Not on the same methods (checked by name and by SRG):** DistanceManager, ChunkMap (the Harium `Overwrite m_140184_` is a different SRG name from BCL's `m_140167_`), ChunkTaskPriorityQueue, ChunkTaskPriorityQueueSorter, RegionFileStorage, LevelChunk.postProcessGeneration, WaterFluid and LavaFluid `canConvertToSource`. Distant Horizons hooks `ChunkMap.save` and `ServerPlayer.changeDimension`/`setServerLevel`; Turbo hooks `createRetrievalQueue`. None is on a BCL hook.

**Cupboard against installed mixins (name scan):** no hard row. Cupboard's `ServerLevel.addEntity` has no installed mixin on that method (Measured: `ChunkMap.addEntity`, `PersistentEntitySectionManager.addEntity` and `ClientLevel.addEntity` are other classes).

**Same function installed:** no installed mod runs a chunk-ticket ring, prediction or queue reorder (checked by the list of installed worldgen and chunk mods in `modpacks/ohm/mods/`: Aether, Async Locator, Bedrockoid, Better Biome Blend, Botania, Deeper and Darker, End Remastered, Ice and Fire CE, L'Enders Cataclysm, Terramity, The Twilight Forest, True Ending, Structure Layout Optimizer). Not installed: C2ME (both ports), Lithium, Noisium, Carbon Config.

**Thread safety with modded worldgen:** BCL adds no worldgen thread. Its code runs on the server thread (ticks, ticket changes), and it only changes the order of the chunk tasks (inference: the status pipeline does not depend on task order). Cupboard's off-thread `addEntity` queue could delay entities that a worldgen-thread mod adds; which installed mod does that was not checked.

**Settings already shipped that interact:** `modpacks/ohm/config/modernfix-mixins.properties` (`mixin.perf.remove_spawn_chunks`, see above). No Distant Horizons or Embeddium setting covers chunk tickets; `.claude/refs/settings.md` lines 75 to 109 cover DH and Turbo (Measured by reading the records, not changed).

## 8. Issues

**Compatibility**
- Needs Cupboard, a new library (section 6). Not installed.
- #46 "Soft incompatibility with Dimensional Doors" (open, 2026-05-21): dungeon pockets with missing or cut chunks; disabling prediction and smart chunk loading did not help (Claimed, summary). Dimensional Doors is not installed.
- #44 C2ME crash (closed 2026-01-11) and #40 "CraftTweaker + C2ME. Mixin apply failed" (closed 2025-04-07): C2ME is not installed.
- #34 "crash with lithium" (closed 2024-11-01), #26 and #28 (Lithium crashes, closed): Lithium is not installed; Harium is a Lithium port, so the family matters (inference).
- #16 "Very weird visual glitches with Embeddium and Better Chunk Loading" (closed 2024-02-28, old version). Embeddium 0.3.31 is installed; no open Embeddium report was found by the title search (Measured, title search: 1 result).
- Harium `m_7587_` overwrite (section 7): conflicting, hard by the project rule.

**Conflicting**
- Harium (section 7).

**Bugs** (the source of 1.20.1 read against each report; the reports mostly describe the 1.21 builds, whose code is the same in these places, Measured by reading the 1.20.1 source):
- #48 (open, no reply): all four claims hold in the 1.20.1 source.
  - `LevelChunkPostProcessMixin.onPost`: the last term of the edge test is `(blockpos.getX() - 1) >> 4 != chunkPos.z`, while the z-edge term is missing. That term is true for almost every chunk, so such chunks wait for their neighbours (Measured by reading; the effect on speed is inference).
  - `EventHandler.onServerTick`: the loop does `break` at the first entry that is not ready, so the entries behind it wait (Measured by reading).
  - The ticket at FULL minus 2 (level 31) added after 1200 ticks is removed by `applyToChunk` only at FULL minus 1 (Measured by reading), so it stays until its timeout.
  - `applyToChunk` calls `level.getChunk(x, z)` with no `hasChunk` check on the 90-second path, which loads a chunk synchronously on the server thread (Measured by reading).
- #47 (open, no reply): `PlayerChunkData.ChunkLoadingTask.removeTicketfor` calls `chunkSource.getVisibleChunkIfPresent(pos).getFullChunk()` with no null check (Measured by reading the 1.20.1 source). It is reached on logout through `cancel()`. The report's trigger is a player far outside the loaded world on a 1.21.1 server with a physics mod (Claimed). Not reproduced here.
- #43 "Internal server hangs" (open since 2025-06-27): two users say that turning predictive chunk loading off stopped the hangs (Claimed, comments read through the fetch summary). No maintainer answer. Not reproduced here.
- #42 "cannot launch minecraft" (open, 2025-04-14): not read.
- #39 "The new fluid spreading optimization causes bugs with forceloaded chunks" (closed 2025-04-07): related to item 7 and item 8 (fluid spreading). The fix is not identified here.
- #37 "Chunk Freeze" and #38 "Crash Server issue" (both closed 2025-01-27): not read.
- #33 (elytra jump crash, closed 2024-11-01): reported on 1.21.1 Fabric; not this build.

**Heavy** (inference from the code; none measured)
- Each chunk change of a player recomputes the prediction: a list of about 150 entries is built and sorted, and `predictionTask.tick()` runs at once (Measured by reading `checkPrediction`).
- The predicted and ring chunks reach the full status earlier, so generation starts earlier, and when the player turns, the chunks predicted in the other direction are generated too (inference).
- The ring stops growing above `loaded > 700 × tpsMod` (section 4): about 140 chunks at 100 ms per tick (Measured by reading the formula).
- The region-file cache rises from 256 to 1024 (item 11): more open files (inference).

**Complicated**
- Several mechanisms interact: the ticket levels 31, 32 and 33, the newest-first queue, the Overwrite of the water and lava conversion, the MSTP pacing, and the post-processing queue. Its own `IN_DEV` code paths are off in the shipped jar.

**Game balance**
- `preventWalkUnloaded` (default `true`): the server cancels a player's move packet when the projected chunk is not loaded, so the player is held until the chunk is in (Measured by reading: the packet is cancelled; the client-side effect is inference: a rubber-band correction). Vehicles are not affected. Fast flight and elytra are player movement (inference: they are the case that moves into new chunks fastest).
- Prediction loads chunks in front of the player, so it may generate chunks the player does not reach (inference).

## 9. Checks

Func ✓ · Future ~ (no Forge release since 2025-02-19; the 2026 issues have no maintainer reply; issues read through a fetch summary) · DL ~ (CF only: 31,006,230 on CF; no Modrinth project) · Build ✓ (mods.toml read; Forge 47.4.28 in range; needs Cupboard 4.2, not installed) · Conf ~ (196 jars in the index, 151 with Mixin rows; script: 0 hard for BCL and Cupboard; by hand: 1 hard, Harium `m_7587_` on `ServerChunkCache.getChunk`; 2 same-call injects not hard, ModernFix and Harium)

## 10. Not checked

- Runtime: nothing was run. The Harium result and the Mixin ordering (what happens to a Redirect inside an Overwritten method) were not tested; a launch in a scratch instance and its log would decide it.
- Vanilla values were not read from a decompile: the ticket levels (FULL = 33 and the levels 31 and 32 are read from the mod's numbers and issue #48), the region-file cache constant 256, and the vanilla player-ticket radius 4 (from the mod's comment).
- Integrated server view distance: assumed 10 (vanilla default; the pack ships no `server.properties`, Measured by search of `.claude/refs/`), so the ring and prediction sizes in section 4 are for 10.
- Distant Horizons and Turbo: only class names and constant pools (byte scan), not decompiled. Their interaction is inference.
- GitHub: the API returns 403 for this session. Issue bodies and comments were read through a summarising fetch (#43, #46, #47, #48, #33 and the list); #42, #37, #38, #36 and the rest of the closed list were not read.
- Cupboard issues: 25 of 36 read (page 1), all closed, through the fetch summary; page 2 not read. #35 "Spams file open and closes so much it exceeds linux file watcher limit" (closed 2026-07-08, title marked Crash) is relevant to a Linux server and was not read.
- CurseForge comments and reviews: the site is blocked (Cloudflare); the moddex page the user gave answers 403 to fetchers (brief). Not read.
- ModernFix `bugfix.chunk_deadlock` default: not read. Harium's mixin plugin rules for auto-disabling mixins: not read.
- Default Options and config creation: Cupboard writes `betterchunkloading.json` when missing (title screen or server start). The order against Default Options was not checked, so a shipped file could be skipped; no file is shipped.
- Export: the `.mrpack` and CurseForge zip were not built.
- Branches other than `1.20.1`: `fabric1.20.1` and `neo1.21` were dated, not compared.
- The Cupboard `Client` side: `ClientConfigCompat` and `CupboardClient` were not read (inference that they add no gameplay).
- Open question for the researcher: is the Harium overwrite of `getChunk` active in the pack (`mixin.world.chunk_access`)? Needs a launch with `-Dmixin.debug` or the log, in a scratch instance.
