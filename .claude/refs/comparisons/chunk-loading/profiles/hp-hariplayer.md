# Profile: HP: HariPlayer (`hp-hariplayer`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3 for this candidate only). Facts only: no ranking, no recommendation, nothing added, removed or updated.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/hp/` (jar `hp.jar`, shallow clone `src/`, Mixin scan `cand.tsv`, overlap report `overlap.md`).

Labels used below: **Measured** (a number or a value read from an API or a tool), **Measured by reading** (read from the jar or the source), **Claimed** (the author's README, the listing or a page), **inference** (my reasoning, not run).

Stopper: none for the file itself (it is a Forge 1.20.1 build). Two hard Mixin conflicts with installed mods were found (section 7); whether they block the merge is the researcher's call.

## 1. Identity

- Name: HP: HariPlayer (Modrinth title `HP: HariPlayer`; the jar's `mods.toml` displayName is `HariPlayer`, modId `hariplayer`). Measured by reading `mods.toml`.
- Slug: `hp-hariplayer`.
- Kind: mod (server-side Java code, Mixins, no resource or shader pack).
- Modrinth: https://modrinth.com/mod/hp-hariplayer (project id `Fqrziv3V`). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/hp-hariplayer (project 1414374). Measured (API).
- Repository: https://github.com/JustHari01/HariPlayer (MIT licence, default branch `main`, no tags). Measured (`git ls-remote`).
- Official site: none. Modrinth `wiki_url` is null. The only other link is a Discord invite (https://discord.gg/atKQ3KrAK3), which is not a wiki. Measured (Modrinth API).
- Origin: a fork of VMP (Very Many Players), credited to ishland and RelativityMC in the README and in `mods.toml` (`credits`). Claimed by the README; the code is VMP's (class names `com.ishland.vmp.*`). Measured by reading.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: **version 2.0**, file `HariPlayer-mc1.20.1-2.0-all.jar`, 1,006,393 bytes.
  - Date: 2026-05-04 19:06 UTC (CurseForge `fileDate`, Measured). The Modrinth version record `Rxjxaqoj` was published 2026-05-11 01:05 UTC (Measured). The two sites give different dates for the same build; both are shown.
  - Release type: `release` on both sites (Measured).
  - Hash: SHA-1 `51d41b624641ed79b54b39f15caac58942f9a9ab`, which matches the jar I downloaded from the Modrinth CDN (Measured). SHA-512 is in the Modrinth record (`ce69d8e8...`). CurseForge MD5 `dc022898d3072b7a0c926ee4067eb169` (Measured).
- Loader and Minecraft range (from `META-INF/mods.toml` in the jar, Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, Forge `versionRange = "[47,)"` (mandatory), Minecraft `versionRange = "[1.20.1,)"` (mandatory). It is a Forge build for 1.20.1. The listings agree: Modrinth `loaders = ["forge"]`, `game_versions = ["1.20.1"]`; CurseForge `gameVersions = ["1.20.1", "Forge", "Server"]`.
- Loads on Forge 1.20.1: yes by reading (the mod metadata and the Mixin config are for 1.20.1). Not run: nothing was started (Measured by reading only).
- Dedicated-server build: Modrinth `environment = dedicated_server_only`, project `client_side = unsupported`, `server_side = required` (Measured). CurseForge tags the newer files `Server` only (the older 2025-12-27 file also carries `Client`, see the older files below). The jar has no `clientSideOnly` flag in `mods.toml` (Measured by reading), but its Mixin config has one `client` entry, `timesource.MixinMinecraftClient`, whose class body is empty (the only line that would act is commented out; Measured by reading the source).
- Other 1.20.1 Forge files (CurseForge): 2026-01-30 `hariplayer-mc1.20.1-0.2.3.jar`, and older ones back to 2025-12-29. Not used.

## 3. Downloads and future

- Downloads (counted 2026-12-07, Measured):
  - Modrinth: 29,309 (project total; the 2.0 version record shows the same number).
  - CurseForge: 12,648 (project total). The 2.0 file on CurseForge: 5,804.
  - The two counters are separate and count differently; neither is a unique-user count.
- Last release: 2.0, 2026-05-04 (CurseForge file date) or 2026-05-11 (Modrinth publish date). Measured. CurseForge project `dateModified` is 2026-10-19 (a page edit, not a file; Measured).
- Last commit on the default branch (`main`): `4ac906b6c6248f87fe700d11dd16159e0ad30d59`, 2026-04-27 08:27 +07:00, message "fix: update artifact path to match custom buildDir" (Measured, shallow clone HEAD). The jar is dated later than that commit, so the source may not be the exact build of the jar (inference). The source has `mod_version = 2.0` in `gradle.properties`, and the repo `mods.toml` matches the jar's apart from the `${version}` placeholder (Measured by reading).
- Issues (GitHub issue list, Measured by reading the pages):
  - #2 "[Question] Compatibility inquiry: Does HariPlayer work alongside Chunk Sending?", open, opened 2026-08-06, no maintainer reply (https://github.com/JustHari01/HariPlayer/issues/2).
  - #1 "Is this compatible with Does It Tick?", open, opened 2026-06-22, no maintainer reply (https://github.com/JustHari01/HariPlayer/issues/1).
  - Only these two issues were listed. No bug report and no closed issue was seen on the list page. Two users asked compatibility questions and got no answer.
- Direction the author states: the README says the mod "focuses on Connectivity and Concurrency (based on VMP)" and points to a Discord for support (Claimed). The Modrinth description is "A server-side optimization mod that improves multiplayer performance through async chunk loading, spatial entity tracking, and network packet efficiency" (Claimed). No roadmap was found.
- Maintenance: one maintainer (Modrinth `followers` 2; the CurseForge author is `Hari_Porter`) (Measured from the APIs; the number of maintainers is inference from the author fields).

## 4. Function

What it is for: server-side optimization for many players (the README: "Massive Scale"; "the server CPU is spent on gameplay, not on iterating through player lists"). Claimed by the README; the code below matches it.

Where it acts (the layer): **runtime** chunk loading, chunk sending, chunk ticketing and entity tracking on the server. It does **not** change world generation: no Mixin targets the chunk generator, the noise, the structure code or the chunk-status pipeline (Measured: the candidate's 37 `ChunkMap` rows, 9 `ChunkMap$TrackedEntity` rows and the others were listed from `cand.tsv`; none is a generator class). Its only biome-related change is an always-on Overwrite of `BiomeManager.getBiome` (see below). It does not pregenerate chunks and it does not keep chunks loaded for a player's base.

Feature list, with the default of each switch (`Config.java`, `VMPMixinPlugin.java`; Measured by reading):

| Feature | Switch (`config/vmp.properties`) | Default | What it does |
|---|---|---|---|
| Async chunks on login | `use_async_chunks_on_login` | on | On login the player's chunks are loaded through a ticket before the player is placed (`MixinPlayerManager`, `MixinServerPlayerEntity`, `MixinServerPlayNetworkHandler`, `AsyncChunkLoadUtil`). |
| Async portal chunks | `use_async_portals` | on | When a player enters a nether or end portal, the destination chunks are loaded through `AsyncChunkLoadUtil.scheduleChunkLoad` before the entity is moved (`chunk.loading.portals.MixinEntity`). |
| Async chunks in some commands | `use_async_chunks_on_some_commands` | **off** | `/tp`, spread-players and function commands (`chunk.loading.commands.*`). Off, so the vanilla command path runs. |
| Chunk sending | none (always on, `PlayerChunkSendingSystem.ENABLED = true`) | on | Replaces vanilla's chunk sending (`chunk.sending.MixinThreadedAnvilChunkStorage` overwrites the send method). Each player has a queue; the queue is sorted by Chebyshev distance from the player's chunk, nearest first (`PlayerState.compare`). `movePlayer` re-sorts it when the player's chunk changes. |
| Send rate limit | `target_chunk_send_rate` | -1 (no limit) | A Guava `RateLimiter` per player when the value is above 0. |
| Ticket propagation | none (always on) | on | Overwrites the chunk ticket propagation (`ticketsystem.ticketpropagator.MixinChunkTicketManager`) and uses Paper's `Delayed8WayDistancePropagator2D` (bundled in the jar under `io/papermc`). |
| Chunk watching | none (always on) | on | Replaces the watching manager and the chunk-watch lookups (`playerwatching.MixinThreadedAnvilChunkStorage`, `MixinTACSCancelSending`, `optimize_nearby_player_lookups`). |
| Optimized entity tracking | `use_optimized_entity_tracking` | on | Array and area-map lookups for entity trackers (`NearbyEntityTracking`, `AreaMap`, the `optimize_nearby_entity_tracking_lookups` mixins). Its staging area (`optimized_entity_tracking_use_staging_area`) defaults to on. This is the "spatial entity tracking" of the listing. |
| Multiple Netty event loops | `use_multiple_netty_event_loops` | on | A separate login event loop (2 threads, `Netty Login IO Thread #%d`) and a play loop with the thread count given as 0 (Netty's default; inference: 2 times the CPU cores), named `Netty Play IO Thread #%d`. The server acceptor thread names are set by `ModifyConstant` in `MixinServerNetworkIo`. |
| Async logging | `use_async_logging` | on | The log appender runs on its own thread. Forced off when OptiFine is present (not installed). |
| Packet priority system | `exp3_use_packet_priority_system` | **off** | Experimental; its mixins are gated off. |
| Block update consolidation | `exp_use_packet_priority_system_block_update_consolidation` | **off** | Experimental. |
| Optimized chunk ticking iteration | `exp_use_optimized_chunk_ticking_iteration` | **off** | `chunk.iteration.*` mixins gated off. |
| Biome pre-cache | `deprecated_precache_biome_lookup` | **off** | Deprecated; `cache_ops.biome.*` gated off. |

Always-on Mixins that have no switch (Measured by reading the plugin: no gate in `shouldApplyMixin`): ticket propagation, chunk watching and chunk sending as above; `general.biome_access` (an Overwrite of `BiomeManager.getBiome`, a copy of the vanilla biome lookup with the same 2x2x2 interpolation; equivalence to vanilla was not checked); `general.spawn_density_cap` and `playerwatching.optimize_nearby_player_lookups` (Overwrites of the mob-cap code: `LocalMobCapCalculator` and `LocalMobCapCalculator$MobCounts`); `general.collections` (an Overwrite of `ClassInstanceMultiMap.m_13533_`, the entity-class map); `general.cache_ops.fluid_state` (an Overwrite of `BlockStateBase.getFluidState`); `entity.move_zero_velocity` (an Inject into `Entity.move`); `networking.no_flush` and `networking.avoid_deadlocks` (the latter off when Raknetify is present, not installed); `chunk.ticking.MixinServerWorld` (a Redirect in `ServerLevel.tickChunk`); and `chunk.loading` for `PoiStorage` and `TeleportTarget`.

The mixins are gated also on other mods (`VMPMixinPlugin`):
- `general.ingredient_matching.MixinIngredient` is off when ModernFix is loaded (installed, see section 7).
- `general.no_locking.MixinPalettedContainer` is off when Harium or Lithium is loaded (Harium installed, see section 7).
- `chunk.loading.async_chunk_on_player_login` is off when C2ME's `IAsyncChunkPlayer` or HariChunk's storage class is present (neither installed; C2ME is not installed).
- `chunk.sending.c2me_notickvd_compat` is on only when HariChunk or C2ME is present (not installed).

How the async part works (`AsyncChunkLoadUtil.java`, Measured by reading):
- A load is a ticket of a private type `vmp_async_chunk_load` at a chosen level (radius 3 by default), then a call to the server's chunk holder for that level. The futures are completed on the server thread (`thenComposeAsync(..., world.getServer())`).
- A `FairAsyncSemaphore` limits the number of loads in flight to 12.
- The chunks themselves are generated by vanilla's chunk executor and pipeline. The mod does not move generation to other threads, and it does not change the generator. So the risk for modded worldgen is about the order in which chunk statuses complete, not about generation running on several threads (inference).

Layer answers (the brief's items 1 and 2):
- Layer: chunk loading (login, portal destinations, optional commands), chunk sending and ordering, ticket propagation, entity tracker lookups, Netty networking. Not world generation, not LOD, not pregeneration.
- Redundancy with Distant Horizons 3.3.3, Turbo 1.6.0 and Fast Noise: none of the three touches the server's chunk loading, sending or ticketing. Distant Horizons has a server-side injection into `ChunkMap.save` (Measured from the index, `distanthorizons Inject save`), which is a save path and not a load path. Turbo draws its ring from the noise on the client side and Fast Noise is the noise library (inference from their descriptions and the index). So HariPlayer adds a server-side change that the installed set does not have.

Fast travel (the brief's item 5), Measured by reading the code:
- Portals: the destination chunks are loaded in advance (async portals, on by default), so a portal jump waits for the destination chunks instead of loading them in the middle of the move. This is the only place where a fast move has its chunks requested before the move.
- Login: the spawn chunks are loaded before the player is placed (on by default).
- Flying, vehicles and running: no code preloads chunks along a movement path. Chunk sending is reordered when the player's chunk changes (nearest first), and there is no rate limit by default, so the order of late chunks is changed but not their arrival time (inference from the code, not measured).
- `/tp` and other teleport commands: vanilla path by default (`use_async_chunks_on_some_commands` is off).
- No measurement was taken, so the effect on late chunks is not known.

Does not / cannot (Measured by reading or Claimed): it does not generate or pregenerate chunks; it does not reduce the view distance or the entity simulation; it has no client code (the client mixin is empty); it has no GUI; it has no config other than `vmp.properties`. The Modrinth and CurseForge descriptions match the code for the three features they name. The README's "Connectivity and Concurrency" and the "Massive Scale" claim are not measured here.

Category: server performance (CurseForge: Server Utility and Performance, Measured).

## 5. Defaults

- Main feature on by default: yes. Login chunk loading, portal chunk loading, the chunk sending queue, optimized entity tracking and multiple Netty loops are on (Measured by reading `Config.java`). Commands, packet priority and the experimental switches are off.
- Config file: `config/vmp.properties`. The mod creates it at start (the `Config` static block writes it with `TRUNCATE_EXISTING` and `Configuration file for VMP`). So a file in `config/defaultoptions/extra/config/` would be created by the mod before Default Options runs and skipped there (the CLAUDE.md rule). A shipped value must go in `config/` and it is overwritten on each start with the normalised keys. Not shipped now (Measured: no `vmp` file in `config/`, `defaultconfigs/` or `extra/config/`).
- Keys that matter for the topic and their defaults: `use_async_chunks_on_login` true, `use_async_portals` true, `use_async_chunks_on_some_commands` false, `target_chunk_send_rate` -1, `use_optimized_entity_tracking` true, `use_multiple_netty_event_loops` true, `use_async_logging` true. Values that would need shipping if the pack wanted a change: none chosen here.
- Key bindings: none. No class in the jar refers to `KeyMapping` (Measured: all 199 classes scanned for the string). The key-binding rule in `.claude/refs/notes.md` does not apply.
- Mixin config: `hariplayer.mixins.json`, 61 Mixin classes, `required: true`, `defaultRequire: 1`, `refmap` `HariPlayer-mc1.20.1-refmap.json`. The repo copy and the jar copy are equal (Measured by reading).

## 6. Dependencies and side

Required (`mods.toml`, Measured by reading):
- Forge `[47,)`: installed (Forge 47.4.28), in range.
- Minecraft `[1.20.1,)`: installed (1.20.1), in range.
- Modrinth and CurseForge list no dependency for the file (Modrinth `dependencies = []`, CurseForge file `dependencies = []`, Measured). So packwiz adds none.

Optional:
- Harium `[1.0.0,)`, `mandatory = false`, `ordering = "AFTER"`, `side = "BOTH"`. Installed: `harium/Harium-mc1.20.1-2.0-cumulative-hotfix-v2.jar` (modId `harium`, in range). Its effect is the load order and the two Mixin gates in section 4.

Bundled inside the jar (no separate install needed; Measured):
- MixinExtras `mixinextras-forge-0.5.4.jar` as Jar-in-Jar (`META-INF/jarjar/metadata.json`, range `[0.5.4,)`). Forge picks the highest bundled version of the same library when two jars carry it (inference from Forge's Jar-in-Jar rule, which the notes use for SimpleBedrockModel; not checked for this pack's installed copies).
- AsyncUtil (`com.ibm.async` 0.1.0) shaded under `com/harimt/hariplayer/deps/asyncutil/`.

Side: **server**. Evidence: Modrinth `dedicated_server_only`, `client_side unsupported`, `server_side required`; CurseForge file `gameVersions` includes `Server` and not `Client` (2.0 file). The jar does not declare `clientSideOnly`, but the only client Mixin is empty.
- Consequence for the pack (inference, not run): a jar present only on a player's PC does nothing in a dedicated-server session. In Prism singleplayer and LAN, the integrated server runs the mod only when it is in the instance, so `side = "server"` would leave it out of singleplayer, and `side = "both"` would put it on the client too. Whichever side is chosen, the decision is the researcher's. This pack has no `side = "server"` mod yet (Measured: `grep` of `mods/*.pw.toml`: 129 `both`, 67 `client`). packwiz's `server` value is not checked here.

## 7. Conflicts with the installed mods

Mods with the same function among the installed set: none found. Installed chunk-related mods are Harium (Lithium-derived collections and no-locking mixins), ModernFix (`ChunkMap` and `Ingredient` mixins), Distant Horizons (`ChunkMap.save`), Fast Noise, Turbo, Structure Layout Optimizer, Async Locator and FerriteCore (`PalettedContainer` Overwrites). Options the installed mods already ship that touch the same code: Harium's `harium-mixin-config-default.properties` sets `mixin.collections.entity_filtering=true`, `mixin.chunk.no_locking=true` and `mixin.collections=true`, so each is on by default (Measured by reading the jar's properties file). The pack ships no Harium config, so these defaults apply.

Mixin scan (`mixin_scan.py` on `hp.jar`, then `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`, Measured):
- Index: the installed index holds rows for 151 jars; the pack has 196 installed jars, so the remaining 45 carry no Mixin (Measured). 
- Candidate: 178 Mixin rows from one jar (`hp.jar`).
- Same class and same method as an installed Mixin: 49 pairs.
- Script hard rule (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method): 6 pairs, on 4 candidate methods. The list:

| Candidate hook (Mixin) | Target | Installed mod on the same method | Active in this pack? |
|---|---|---|---|
| Overwrite `m_13533_` (`general.collections.MixinTypeFilterableList`) | `ClassInstanceMultiMap` | harium (`collections.entity_filtering`, Overwrite, default on) | **Yes (not gated)**: hard conflict 1 |
| Overwrite `m_63084_` (`general.no_locking.MixinPalettedContainer`) | `PalettedContainer` | ferrite-core (Overwrite), harium (`chunk.no_locking`, Overwrite) | No: the candidate's plugin turns this mixin off when Harium is loaded |
| Overwrite `m_63120_` (same mixin) | `PalettedContainer` | ferrite-core (Overwrite), harium (Overwrite) | No: as above |
| Overwrite `test` (`general.ingredient_matching.MixinIngredient`) | `Ingredient` | modernfix (Inject on `test`) | No: the candidate's plugin turns this mixin off when ModernFix is loaded |

- Hard conflict 1 (active): Harium's `entity_filtering` `TypeFilterableListMixin` and the candidate's `MixinTypeFilterableList` both `@Overwrite` `ClassInstanceMultiMap.m_13533_`. Both are on by default. Mixin cannot apply two overwrites of one method as intended; the effect here (a crash at launch or one body silently replaced) was not run (inference).

Hard conflict 2, found by hand: the name scan missed it, because the candidate uses the intermediary name `m_186512_` and the installed row is written `canSpawn`. The candidate's `MixinSpawnDensityCapper` (`playerwatching.optimize_nearby_player_lookups`, always on) has `@Overwrite public boolean canSpawn(SpawnGroup, ChunkPos)` on `LocalMobCapCalculator`. Enhanced Celestials 2 Core (installed, `side = both`, `dev.corgitaco.enhancedcelestials2core.mixin.LocalMobCapCalculatorMixin`) has `@WrapOperation` on `LocalMobCapCalculator.canSpawn` at `INVOKE LocalMobCapCalculator$MobCounts.canSpawn(MobCategory)Z`, with the method `useLunarEventMobCap` (Measured from the jar's class constants). The wrapped call is inside the method the candidate overwrites (inference from the call and the method name: the call is the per-chunk mob cap check). Under the project rule this is a hard conflict: an Overwrite on a method another mod hooks. Mixin's effect was not run.
- Not hard (shared method, different kind or call), notable: `ChunkMap.tick` (ModernFix Inject), `Entity.move` (Create, Harium, Parcool, Touhou Little Maid, Vanilla Backport, Lionfish API), `ServerLevel.tickChunk` (Bedrockoid, Create Steam 'n' Rails, Data Anchor, Harium, Ad Astra), `ServerGamePacketListenerImpl.tick` (Ad Astra, Vanilla Backport), `Mob.checkDespawn` (Botania, LMD), `ServerChunkCache.tickChunks` (Harium Redirect on a different call), `Entity.getTeleportTarget` (Ice and Fire CE), `ClassInstanceMultiMap.<init>` (AsyncParticles, Harium), `ChunkMap$TrackedEntity` (Create Steam 'n' Rails `updatePlayer`, Harium `<init>`), and `DistanceManager`, `ChunkMap` and `ServerEntity` Overwrites of methods named by intermediary names (no installed row with the same name).
- Entity tracking against the listed mods: Immersive Vehicles (`Entity.collide`, `Entity.getEyePosition`), Superb Warfare (`Entity` getters and `setPosRaw` Redirect, `ServerGamePacketListenerImpl.handlePlayerAction`, `Mob.getTarget`), [TaCZ] Timeless and Classics Zero (`ServerPlayer.restoreFrom`, `ServerGamePacketListenerImpl.handlePlayerAction` and `handlePlayerCommand`), Touhou Little Maid (`Entity.move`, `positionRider`, `getBoundingBox`, `Mob.interact`), none on `ChunkMap`, `ChunkMap$TrackedEntity`, `ServerEntity` or the tracker lookups (Measured from the index). So the tracker changes do not share a method with those mods. Interactions through the movement hooks (`Entity.move` for Touhou Little Maid and Create; `ServerGamePacketListenerImpl` for Superb Warfare and TaCZ) are not hard by the scan (inference that they stay separate, not run).
- Worldgen check (the brief's thread-safety question): no Mixin on the generator, the noise or structures. The `BiomeManager.getBiome` Overwrite (always on) is a copy of the vanilla biome lookup. No installed row hooks `BiomeManager.getBiome` (only ModernFix accessors; Measured). Twilight Forest, Deeper and Darker and the other modded generators are not run against it.
- Chunk-loading relations with mods not installed: Chunk Sending (someaddons, issue #2 above), Does It Tick (issue #1), C2ME and HariChunk (both gate HariPlayer's login loading off, see section 4), Raknetify (gates a networking mixin off), Carpet, Krypton, Valkyrien Skies 2 (a position transformer exists in the source, `ValkyrienSkies2ShipPositionTransformer`; not installed, Measured by reading the source).

## 8. Issues

- Compatibility: GitHub #2 (Chunk Sending, open, no reply) and #1 (Does It Tick, open, no reply). Both are questions, not confirmed conflicts (https://github.com/JustHari01/HariPlayer/issues/2, https://github.com/JustHari01/HariPlayer/issues/1).
- Conflicting (from the Mixin scan, not reported by users): the two hard conflicts of section 7.
- Bugs: no bug report in the tracker. Not read: CurseForge comments (the page is blocked here).
- Heavy: none reported. The source has no measured cost.
- Complicated: the config file is rewritten on every start, so the pack cannot ship values in `extra/`. Also the jar bundles a MixinExtras copy; it is the Forge Jar-in-Jar case, not a separate mod.
- Game balance: not applicable (no gameplay change).

## 9. Checks

`Func` ✓ (source and jar read: features, defaults, gates) · `Future` ~ (last commit 2026-04-27 and the jar is later, so source-to-jar match is partly by `mod_version` and `mods.toml`; two open issues with no reply) · `DL` MR+CF ✓ (Modrinth 29,309; CurseForge 12,648; counted 2026-12-07) · `Build` ✓ (Forge 1.20.1, mods.toml read, hash matched; not run) · `Conf` ✓ (196 installed jars; the index holds 151 with Mixin rows; 2 hard conflicts active: one by the script, one by hand)

## 10. Not checked

- Not run: no game or dedicated server was started, so neither the Mixin outcome of the two hard conflicts nor the launch with the installed set was seen.
- Source-to-jar match: the repo has no tag for 2.0. The match is by `mod_version = 2.0`, the same `mods.toml` (apart from `${version}`), and the same Mixin list (61 entries, equal). A later source commit than the jar was not seen; the shallow clone holds only HEAD.
- The Enhanced Celestials 2 `require` value and the exact target overload of its `WrapOperation` were not read from the bytecode (only the constant strings were read, with a regex, not a decompiler).
- Netty's default thread count for the play loop (value 0) is taken from Netty's documentation from memory, not checked (Context7 not used).
- packwiz `side = "server"`: its existence and handling in the pack's export were not checked.
- Modrinth and CurseForge pages beyond the API (descriptions, comments, CurseForge comments and the moddex.gg page) were not read; the CurseForge website is blocked here.
- GitHub issues: only the list page and two issue pages were read; closed issues and pull requests were not read in detail, and the GitHub API returned 403 for this repository.
- Performance: no measurement, so the effect on late chunks, tick time, memory or network use is not known. Memory and thread counts are from the code only.
- Modded worldgen thread safety (Twilight Forest, Deeper and Darker, and the others): not tested.
- Valkyrien Skies 2, C2ME, HariChunk, Raknetify and Carpet are not installed, so their gates were read but not exercised.
- Mixin application order (`ordering = "AFTER"` for Harium) and the priority of `hariplayer.mixins.json` (1050) against the installed mods were not checked beyond the scan.
- The biome-lookup copy (`MixinBiomeAccess`) was not compared with vanilla's code line by line.
