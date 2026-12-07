# Profile: MapSyncer-for-XaeroWorldmap (topic `xaeroplus`)

Date of the facts: 2026-12-07. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/mapsyncer-for-xaeroworldmap/`. Facts only: no comparison with other candidates, no recommendation.

Blocking: none. The jar is a Forge 1.20.1 build (`mods.toml` read, loader `javafml`, `[47,)`), so it does not stop the profile. It was not run in a game.

## 1. Identity

- Name: MapSyncer-for-XaeroWorldmap (`mods.toml` displayName `MapSyncer`, modId `mapsyncer`). Measured by reading.
- Slug: `mapsyncer-for-xaeroworldmap`. Kind: mod (client and server parts in one jar).
- Modrinth: https://modrinth.com/mod/mapsyncer-for-xaeroworldmap (project id `AW5A8Q2T`). Measured (API).
- CurseForge: no page found. The slug URL returned HTTP 404 (WebFetch), and a web search did not find a page for this project. The search showed a different project, "Unified Xaero Worldmap" (`curseforge.com/projects/1704237`, Navrelis/Obscura, Fabric/Forge/NeoForge for 26.x, no 1.20.1 Forge file listed), which is not this candidate. Measured by search/fetch; not a proof that no page exists.
- Repository: https://github.com/RuoChennn/MapSyncer-for-XaeroWorldmap (the Modrinth `source_url`). Read with `git clone` and `git ls-remote`. The GitHub API and `gh` return HTTP 403 "access to this repository is not enabled for this session", so the issue list and the release page were read through WebFetch of the HTML page only.
- Official site: none found. Modrinth lists no wiki, no Discord, no issues URL. The author's bilibili video is linked from the Modrinth body (https://www.bilibili.com/video/BV1ziLn6AE8G/), a video, not a site or wiki.
- Author: `Ruo_Chen` (Modrinth user RuoChennn, sole owner of the project). Claimed (author metadata), read in `mods.toml` (`authors="Ruo_Chen"`).
- Other platforms (not the candidate's scope, listed as the author states): Fabric and NeoForge builds, 1.21.x and 26.1. Claimed (Modrinth body).

## 2. Release

Newest file for 1.20.1 Forge on Modrinth: version `1.0.3`, file `mapsyncer-1.0.3-forge-1.20.1.jar`, 311,927 bytes, published 2026-06-15 10:52 UTC, release type `release`, status `listed`. Measured (API).
- SHA-512: `68b1ae0ee8640ab4ecffcdbd4edc53d96b362f6d44dfe9fb7704c04070a79b41b7ecbc3b6f74be6708671960df0ac4bcbd4ac84ffbe37585766f78e957ab216d`. SHA-1: `67dc40f9f23fced5d9a97bd008e1b02e04a2931a`. Measured: I downloaded the jar from the CDN URL in the API and both hashes match the API values.
- The only other 1.20.1 Forge file: `1.0.2` (`mapsyncer-1.0.2-forge-1.20.1.jar`, published 2026-05-31, 175 downloads). Measured (API).
- `mods.toml` in the jar (Measured by reading): `loaderVersion="[47,)"`, `license="GPL-3.0"`, modId `mapsyncer`, version `1.0.3`. Dependencies: `forge` required, `[47,)`, side BOTH; `minecraft` required, `[1.20,1.20.2)`, side BOTH. No other dependency. The `mods.toml` of the jar is identical to the one at the tag `V1.0.3` (commit `b6d904613f30e21e8612d54bed267d303a70811e`, 2026-06-13), apart from line endings.
- Loads on Forge 1.20.1: Claimed from `mods.toml` and the classes (javafml, Forge 47 range, Minecraft 1.20.x range, the Forge event bus and SimpleChannel code are in the jar). Not run: the load is inference.
- Modrinth lists `game_versions` 1.20, 1.20.1, 1.21.1, 1.21.11, 26.1, 26.1.1, 26.1.2 for the project. The 1.20.1 Forge file is the only one in its range with `loaders: ["forge"]`. Measured (API).
- License: Modrinth says `LGPL-3.0-only`; the jar's `mods.toml` and the Modrinth body ("License: GPL-3.0") say GPL-3.0. The two statements disagree. Measured (API and jar).

## 3. Downloads and future

Downloads (count on 2026-12-07):
- Modrinth: project 31,204 (API `downloads`; the caller's figure 31,202 was an earlier count). Version 1.0.3: 5,350. Version 1.0.2: 175. Measured.
- CurseForge: no page, so no count. DL is Modrinth only.

Last release and last commit:
- Modrinth project `updated` 2026-06-16; newest version published 2026-06-15. Measured (API).
- Repository tags: `V1.0.0`, `v1.0.1`, `1.0.2`, `V1.0.3` (2026-06-13 merge), `1.0.4beta1`, `1.0.4beta2`, and one tool tag. Measured (`git ls-remote --tags`).
- Branch `v1.0.4` (HEAD `b3af810`, 2026-07-21, `mod_version=1.0.4`). Branch `main` (HEAD `269d116`, 2026-12-01, "docs: add GitHub issue template requiring version and logs"). Branch `dev-v1.0.3` (HEAD `a131dfd`, 2026-07-01, `mod_version=1.0.3`, newer than the jar; not the source of the jar). Measured (shallow clones). The last commit on the default branch (`main`) is 2026-12-01: this is the date for the Mod List badge, to be checked by the researcher.
- The README says "V1.0.4 Beta version is available on github release page"; the 1.0.4 beta is not on Modrinth (no version above 1.0.3 for 1.20.1). Claimed (Modrinth body), and the tags confirm the beta tags exist. Measured for the tags.
- GitHub Releases page and per-release notes: not read (the API is blocked; the HTML page was not fetched).

Issues (open count read from the GitHub issue page through WebFetch, not the API; the page reported "Open 3 (3)"):
- #33 "memory overflow with large maps", open, opened 2026-12-01 (page text). Read through WebFetch.
- #32 "[NeoForge 26.3] Player kicked on join: Payload mapsyncer:server_installed may not be sent to the client!", open, opened 2026-11-05. NeoForge, not this jar. Read through WebFetch.
- #30 a request for a Paper/Folia server plugin version, open, opened 2026-10-09. Read through WebFetch.
- Closed issues: not read. The branch name `fix/issue-28-client-sync-oom` suggests an issue 28 about client sync out of memory, status unknown (inference from the branch name).

Direction the author states (Claimed, Modrinth body and README_EN): cross-loader support (Forge, Fabric, NeoForge) for 1.20.1 through 26.1; a "Known Issues" table with one line: cave rendering inaccuracies, mostly in the Nether ("under investigation").

## 4. Function

What it is for: "Syncs server-side explored areas to client's Xaero World Map." (`mods.toml` description; Claimed as the author's text, read in the jar). The Modrinth body and README_EN describe the use case as "players joining an established server, or servers using Chunky for map pre-generation: sync the map to players and eliminate redundant exploration time."

What it does (Measured by reading the source at tag `V1.0.3`, `mc-1.20.1/shared` and `libs/common`):
- Server, `/mapsyncer generate` (command `CacheGenerateCommand`, `requires(source -> source.hasPermission(4))`, operator level 4 only): scans the world's region files (`region/r.X.Z.mca`) of every dimension (`RegionScanner.scanAllDimensions`) and converts them into Xaero region zips in `server_map_cache/<dim>/` in the server folder (`ConversionOrchestrator.getCacheDir`, `Path.of("server_map_cache")`). A cache file per region, plus `generation_cache.properties` (timestamps and hashes). The conversion reads blocks and the height map and writes colour data for the map: it does not send raw chunk NBT.
- Server, sync: when a client asks (automatic on join, or `/mapsyncer sync` on the client), the server compares the client's region hashes and timestamps with its cache and sends the regions that differ, in batches of up to `maxSyncPacketSize` bytes, split into payloads (`ServerSyncHandlerLogic`).
- Client: each received region is written as a whole zip `<rx>_<rz>.zip` into `xaero/world-map/Multiplayer_<ip>/mw$<worldId>/` (or the legacy `XaeroWorldMap/` path), with a temp file and `Files.move(..., REPLACE_EXISTING)` (`XaeroMapDataHandler.writeChunkData`, tag V1.0.3). The client then asks Xaero to reload the region through reflection (`XaeroReflectionHelper`, `xaero.map.WorldMapSession`, `MapProcessor`, `MapSaveLoad.requestLoad`, and others).
- Auto sync: the client gets a `server_installed` payload on join (`PlayerJoinHandlerLogic.onPlayerJoin`) and syncs by itself when `autoSyncEnabled` is true (client default `true`, the code reads `define("autoSyncEnabled", true)` at dev HEAD; the tag was not checked for this line).

What it does not do or cannot do (Measured by reading):
- It does not filter by player exploration. The region list is built from the cache of the whole dimension (`discoverDimensionsFromCache` for "sync all", and the client's dimensions otherwise), then only sorted by distance to the player (`sortByViewDistancePriority`, a sort, not a filter, at the tag). There is no per-player data read: no `playerdata`, no advancements, no per-player explored chunks.
- It does not sync entities, inventories, or live changes between `/mapsyncer generate` runs unless `incrementalUpdateMode` is TICK or SCHEDULED (default DISABLED, read in `ModConfig` at dev HEAD).
- It does not run without the Xaero's World Map client mod (the reflection targets are in Xaero). Modrinth says Xaero's World Map 1.40.11+ is required on the client; the jar declares no such dependency (see section 6).
- It does not reveal in-game data beyond what Xaero displays (map colours per block, cave layers).
- Server-side Xaero is not needed (Modrinth body, "Server Requirements").
- The client's own map of a server is replaced region by region when the server sends that region (see the write above). The client keeps its own regions where the server sends nothing.

Where the description and the source disagree:
- Modrinth body and README_EN: `incrementalUpdateIntervalTicks` default 200 (README_EN table line 114 says 6000). The tag `V1.0.3` has `defineInRange("incrementalUpdateIntervalTicks", 200, 20, 72000)` (read). The dev HEAD has 6000 and range 2400–72000 (`ModConfig` line 330 of `dev-v1.0.3`, read). The jar matches the tag, so the default in the jar is 200. Measured by reading.
- Modrinth body: "Server Requirements: Xaero's World Map is NOT required on the server." Matches the source (the server does not import Xaero classes in the shared code path read; not exhaustively checked).
- License: see section 2.
- "explored areas" (description) against the data: the cache is made from saved region files, so the map includes every chunk saved in the world (also chunks generated by other players, by world spawn, and by Chunky pre-generation, which the Modrinth body recommends). Measured by reading (the scan reads region files, not player data).

Category: client and server sync tool for a map mod; Modrinth categories `management`, `utility`, `worldgen` (Measured, API).

## 5. Defaults

Client config (`ModConfig.ClientConfig`, file under the game's config folder when the client config is created; Forge `client` section, Measured at tag and dev HEAD):
- `hashThreads`: default half of available processors, minimum 1; range 1 to the processor count. Hardware-dependent value: do not ship (the pack rule).
- `mapRegionLoadIntervalTicks`: default 1 (dev HEAD, range -1 to 100; at the tag not checked).
- `autoSyncEnabled`: true (dev HEAD; tag not checked).

Server config (`ModConfig.ServerConfig`, per-world `serverconfig/mapsyncer-server.toml`, Forge config type SERVER; Measured):
- `enableDebugLogging` false; `maxConcurrentRegions` 4 (1–16); `maxSyncPacketSize` 262144 (65536–1048576); `syncSpeedLimitKBps` 1024 (0–10240, 0 = unlimited); `incrementalUpdateMode` DISABLED; `incrementalUpdateIntervalTicks` 200 at the tag (20–72000), 6000 at dev HEAD; `scheduledUpdateHour` 4; `scheduledUpdateMinute` 0; `default_scan_mode` SURFACE; `default_cave_start` 63; `dimension_configs` default list.

Main feature on by default: the sync itself is on for the client (`autoSyncEnabled` true) but it has nothing to send until a server operator runs `/mapsyncer generate`, because the cache is not built by itself when the mode is DISABLED (read). So the feature is off in effect on a fresh server until an operator generates the cache.

Key bindings: none. The jar has no `KeyMapping` or `KeyBinding` class (`b'KeyMapping'` and `b'KeyBinding'` absent in the class bytes; Measured). The mod adds chat commands only (`/mapsyncer`, a client command). Key rule of 2026-11-27 (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50–53): nothing to check, no default key.

Shipped settings in the pack today: none. `modpacks/ohm/config/` has no `mapsyncer-*` file (not checked in the pack tree in this profile; the candidate is not installed). The pack's `config/defaultoptions/extra/config/` is not touched by this candidate.

## 6. Dependencies and side

- `forge`: required, `[47,)`, side BOTH. Installed: Forge 47.4.28 (in range). Measured against `mods.toml`.
- `minecraft`: required, `[1.20,1.20.2)`, side BOTH. Installed: Minecraft 1.20.1 (in range).
- Xaero's World Map: not declared in `mods.toml` (no `[[dependencies.mapsyncer]]` for `xaeroworldmap`). Modrinth lists it as required on the client (1.40.11+, body text, Claimed). Installed: `xaeroworldmap` 1.47.0 (Forge 1.20.1 file `xaeroworldmap-forge-1.20.1-1.47.0.jar`, `loaderVersion [46,48)`). The 1.47.0 classes that the client reflects into exist (`xaero/map/WorldMapSession`, `MapProcessor`, `file/MapSaveLoad`, `region/MapRegion`, `LeveledRegion`, `world/MapWorld`, `world/MapDimension`, `region/LayeredRegionManager`, `MapLayer`, `LeveledRegionManager`, `BranchLeveledRegion`) and the method names it looks up (`getCurrentSession`, `getMapProcessor`, `getMapSaveLoad`, `getLeafMapRegion`, `requestLoad`, `cancelRefresh`, `isRefreshing`, `setHasHadTerrain`, `setRegionDetectionComplete`) appear in the 1.47.0 class files. Measured (names only; the signatures were not compared, so the reflection is not proven to work with 1.47.0).
- No other dependency (no Cloth Config, no Kotlin, no YACL, no Xaero's Minimap).
- Side: both. The jar's `@EventBusSubscriber` lists `Dist.CLIENT` and `Dist.DEDICATED_SERVER`, the server handler and the client handler are both in the jar, and `mods.toml` has no `clientSideOnly`. Measured by reading. Modrinth: `client_side` optional, `server_side` optional. Consequences (Measured by reading the code): a client without the mod joins normally (the server does not send the payload to clients without it: the Forge handshake gating, read in the changelog at the tag and in `ForgeNetworkHandler`; not fully traced); a server without the mod cannot provide the cache, and the client command reports `mapsyncer.sync.server_not_installed`.
- Required mods not installed: none. Required mods missing from the jar: none; the Xaero dependency is a runtime need that Forge does not check (inference from the missing `mods.toml` entry).

## 7. Conflicts with the installed mods

Same function among the installed mods: none. Xaero's World Map 1.47.0 and Xaero's Minimap 26.6.0 show the map but do not sync server map data (Claimed by name; the options of Xaero's World Map were not read for a server sync option, so the "none" is by name). The other candidates of the topic are not read here.

Options the installed mods already ship that touch this function: not checked.

Mixin scan (`mixin_scan.py` on the jar, then `mixin_overlap.py` against `installed-mixins.tsv`):
- The jar has no Mixin config and no Mixin class: the scan wrote 0 rows (`/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/mapsyncer-for-xaeroworldmap/scan/cand.tsv`, header only). No `org/spongepowered` reference in its class files (Measured by bytes).
- Index: 11,274 rows from 151 jars (of the 196 installed jars, 45 have no Mixin rows). Measured.
- Hard conflicts (Redirect or ModifyConstant on the same call, or Overwrite on a hooked method): 0. The overlap report is empty (`scan/overlap.md`).
- Hooks on Xaero's `GuiMap` (Combined Arms, Create, Jtrans): not touched by this candidate (no Mixin). The candidate reads and writes Xaero's `MapProcessor` and `MapSaveLoad` through reflection, not through Mixin, so the `GuiMap` hooks do not overlap with it. Inference: no runtime conflict is expected from Mixin; a runtime conflict in the Xaero reload path is not checked.
- Resource pack and shader pack checks: not applicable (a mod).

## 8. Issues

Negative points from the tracker (WebFetch of the GitHub issue page, the API is blocked; cited by number):
- Bugs / heavy: #33 "memory overflow with large maps" (open, 2026-12-01). The repository's branch `fix/issue-28-client-sync-oom` points to an earlier client out-of-memory issue (#28, status not read). Compatibility note: the code has `Executors` pools and holds a per-player state map (`ServerSyncHandlerLogic`), so memory on large worlds is plausible; not measured.
- Compatibility: #32 "[NeoForge 26.3] Player kicked on join: Payload mapsyncer:server_installed may not be sent to the client!" (open, 2026-11-05). NeoForge, not 1.20.1 Forge. Cited for the handshake risk.
- Compatibility (Forge 1.20.1): no 1.20.1 issue found in the three open issues; the closed list was not read.
- Known issues (author, Modrinth body): cave rendering anomalies, mostly the Nether, "under investigation" (Claimed).
- Complicated: the server needs a manual `/mapsyncer generate` by an operator before anything syncs (the default mode is DISABLED; read). Server cache must be regenerated when terrain changes (unless TICK or SCHEDULED).
- Conflicting: no conflict found with the installed mods (section 7).
- Game balance (hardcore): the data reveals terrain of the whole saved world to every player who has the mod and joins (section 9). Not a balance bug of the author's; a property of the feature.
- Not found: the bug tracker's closed issues, and the GitHub Releases notes.

## 9. Hardcore fairness

Facts (Measured by reading, tag `V1.0.3`):
- The sync list is built from the server's cache of the saved world, per dimension. The only per-player inputs are the client's hashes and timestamps and the player's position (for the send order). No check of whether the requesting player has ever been in or seen a region.
- Anything that is saved as a region file is sent: chunks generated by other players, by the world spawn, and by Chunky pre-generation (Modrinth body recommends it for the server).
- Other players' exploration is included, because it is the same region file. Measured by reading (no player filter in `ServerSyncHandlerLogic`).
- The data sent is map colour per block and cave layer (not raw chunk NBT). The `BlockColorMapper` and `BlockPropertyResolver` produce the colours (read names only).
- Who can make the cache: only an operator (permission level 4) through `/mapsyncer generate` (read: `requires(source -> source.hasPermission(4))`). Who can request a sync: any joined player with the mod. In the source read, `requires(...)` appears only in the server generate command; the client `/mapsyncer` command (`forge/.../client/MapSyncerCommand.java`) has no permission gate on `sync` (its `requires(source -> false)` line is on one sub-command, not read in full). Inference for the sync path: no operator gate.
- With `autoSyncEnabled` (default true) a player with the mod gets the cache on join without any action once the operator has generated it.
- Net effect: a player with the mod sees the saved map of the server, not only the part they explored. On a hardcore server this removes the exploration cost for every joined player, including of areas another player has explored. Facts, not a ruling.

## 10. Disk and network cost

- Server disk: one Xaero region zip per saved region in `server_map_cache/<dim>/`, plus `generation_cache.properties`. Size: not measured (no world on this machine).
- Client disk: one zip per received region in `xaero/world-map/Multiplayer_<ip>/mw$<worldId>/` (the server's regions, replacing any file of the same name). Size: not measured.
- Server CPU at generate time: `maxConcurrentRegions` 4 (1–16) conversion threads, `MIN_PRIORITY` threads (changelog, tag). Measured by reading.
- Network per player: `syncSpeedLimitKBps` 1024 (1 MiB/s) default, 0 = unlimited, per player (`speedLimitBytesSent` is keyed by player UUID). Packets up to 256 KB. A full sync of a large world at 1 MiB/s takes time proportional to the cache size; not measured.
- Client CPU at sync: `hashThreads` half the processors by default (hardware-dependent, not shipped).

## 11. Checks

`Func` ✓ (read the source at tag `V1.0.3`, the jar, and the description of the author). `Future` ✓ (Modrinth API, repository tags and branch heads by `git ls-remote` and shallow clones, issues by WebFetch). `DL` ~ (MR only: 31,204 downloads and the version counts; no CurseForge page found, the slug 404s). `Build` ✓ (Forge 1.20.1 jar read: `mods.toml`, `javafml`, `[47,)`, the file hash matches the API; not run in game). `Conf` ✓ (196 installed jars scanned against the index of 151 jars with Mixin rows: 0 Mixin rows in the candidate, 0 hard conflicts).

## 12. Not checked

- Runtime: the jar was not loaded in a game. The Xaero 1.47.0 reflection path (method signatures, the reload call) was not run.
- CurseForge: no page found for this project; the search gave only an unrelated project.
- GitHub API and `gh`: blocked for this repository (HTTP 403). The issue list is from the HTML page through WebFetch (three open issues, closed issues not read). The Releases page was not read.
- The `dev-v1.0.3` and `v1.0.4` branches were read only for the fields listed (versions, commit dates); their behaviour is not the jar's.
- Disk size of the server cache and the client regions: not measured (no world).
- The full closed-issue list and the bilibili video: not read.
- Options of Xaero's World Map 1.47.0 that might duplicate a server sync: not read.
- Pack configs: the candidate is not installed; no `modpacks/ohm/config/` file was read for it.
- The handshake gating for clients without the mod was read in the changelog and `ForgeNetworkHandler` only in part.
- Licence: the GPL-3.0 (jar) and LGPL-3.0-only (Modrinth) statements disagree; the licence file in the repository was not read.
