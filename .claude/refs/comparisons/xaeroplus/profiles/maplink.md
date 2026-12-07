# Profile: Map Link (`maplink`)

Date of the checks: 2026-12-07. Topic: `xaeroplus`. Candidate 4 of `candidates.md`. Facts only: the comparison and the recommendation belong to the `synth` run.

Stopper: none found. The Forge 1.20.1 file loads by its metadata (`mods.toml`, Modrinth's 1.20.1 tag); it was not run in a game or on a server.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/maplink/` (jar, source clone at tag `v4.4.0`, Mixin scan).

## 1. Identity

- Name: Map Link (formerly "Remote Player Waypoints for Xaero's Map"). Slug `maplink`. Authors: `the_build_craft` (`mods.toml`). License GPL-3.0-or-later. Measured by reading (Modrinth API, `mods.toml`).
- Kind: mod (client addon of Xaero's Minimap and Xaero's World Map). Modrinth categories: adventure, social, utility.
- Modrinth: https://modrinth.com/mod/maplink (project id `kiByZ6gx`). Measured (Modrinth API).
- CurseForge: not found. https://www.curseforge.com/minecraft/mc-mods/maplink and https://www.curseforge.com/minecraft/mc-mods/map-link returned HTTP 404 through WebFetch, and a web search found no CurseForge page for Map Link. Measured (404) and not checked further.
- Repository: https://github.com/thebuildcraft/MapLink (default branch `main`, tags `v4.1.2` to `v4.6.0`). Measured by `git clone` and `git ls-remote`. The GitHub API was refused for this repository in this session ("GitHub access to this repository is not enabled", HTTP 403), so repository metadata (stars, open issue count) is not read.
- Official site: none. Modrinth shows no wiki, Discord or donation URL (`wiki_url`, `discord_url` empty). The README links only to Modrinth. The `displayURL` in `mods.toml` is the Modrinth page. Wiki: none found.

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth, the list of 521 versions filtered for `forge` and `1.20.1`):

- Version `4.4.0`, file `maplink-forge-4.4.0-1.20-1.20.1.jar`, release type `release`, published 2026-03-08 22:08 UTC. Measured (Modrinth API).
- Size 1,955,783 bytes. SHA-1 `6f3748b8520649b00db41af7acdebd9c56690d83`, SHA-512 starts `56d6415d82d57861`. The downloaded file matches Modrinth's SHA-1 and the SHA-512 prefix. Measured (download and hash).
- No newer 1.20.1 Forge file exists on Modrinth. 4.5.0, 4.5.1 and 4.6.0 (the newest, 2026-09-20) list only Minecraft 26.x and 1.21.x. Measured (Modrinth API).
- Loader and Minecraft range as `mods.toml` reads them in the jar: `modLoader = "javafml"`, `loaderVersion = "*"`, `modId = "maplink"`, `version = "4.4.0"`. The `minecraft` dependency is `versionRange = "[1.20, 1.20.1,)"`. This is not a plain Maven range (it has three parts), so the parser of Forge 47 is the open point (see section 10). Measured by reading.
- Other files in the jar: `META-INF/jars/mixinextras-forge-0.5.0.jar` (jar-in-jar, MixinExtras 0.5.0), `maplink.forge.mixins.json` (16 client Mixins, `required: true`, plugin `ForgeMixinPlugin`), `maplink.accesswidener` (4 entries: `PlayerTabOverlay.decorateName`, three `WorldCoordinates` fields). Measured by reading.

## 3. Downloads and future

- Downloads on Modrinth: 445,027 in total, counted on 2026-12-07; 5,914 for the 4.4.0 file. 390 followers. Measured (Modrinth API).
- Downloads on CurseForge: not checked (page not found, see section 1).
- Last release on Modrinth: 4.6.0 for 26.x, 2026-09-20. Last 1.20.1 Forge release: 4.4.0, 2026-03-08. Measured (Modrinth API).
- Last commit on `main`: `595f7f4` on 2026-10-30 (merge of PR #131, squaremap shapes). Measured by `git clone --depth 1`. The commit page (WebFetch) also lists commits of 2026-10-05 (squaremap rectangles, polylines and circles; null checks for marker tooltips, which the message says fixes #119). Claimed (WebFetch summary of the page).
- Open issues: 19 on the first page of the issue list (WebFetch summary, 2026-12-07). Titles paraphrased by the tool; the closed count is not shown and the GitHub API is refused, so labels and counts are not checked. Claimed (summary of the page).
  - Newest: 134 "Cache markers locally for reuse and fallback" (2026-10-23), 133 "server sends location but doesn't receive others' (1.21.1 NeoForge)" (2026-10-22), 132 "typing breaks when entering an IP for a server link" (2026-10-06).
  - Oldest still open on the page: 5 "Load missing map parts from online map" (2024-04-18, enhancement, 11 comments).
- Direction stated by the author: README: tile download for Bluemap only, "other maps in future updates"; the 4.4.0 changelog says the same. Open enhancement requests include Pl3xMarkers (99), command-based player locators (98), a password-protected Dynmap (51), and a default map link (115). Measured by reading (README, changelog) and Claimed (issue titles).

## 4. Function

What it is for: it adds the data of a web map to Xaero's Minimap and Xaero's World Map. The web map is one that the server runs: Bluemap, Dynmap, LiveAtlas, Pl3xMap or squaremap. It shows players (as Xaero's tracked players or as waypoints), markers and area overlays (claims) from that map, and it shows the AFK time of players in the tab list. Measured by reading (`mods.toml`, `ModConfig`, `UpdateTask`, `PlayerListHudMixin`).

How it works (Measured by reading, source tag `v4.4.0`, not run):
- It works only per server, from the server entries of its config (`general.serverEntries`: map type, the server IP, the web map link, marker layers and visibility). The entry is matched by the exact server IP in lower case (`CommonModConfig.getCurrentServerEntry`).
- The slow update task runs every 1 s. It requests the web map's player positions and, when marker or area overlays are on, its marker sets. The delay is clamped between 1 s and `maxUpdateDelay` (default 2,000 ms, allowed 1,000 to 4,000), and the Dynmap, Pl3xMap and squaremap connections can raise it to the map's own update rate. HTTP timeout is 10 s.
- The fast task runs every 100 ms. It turns the positions into Xaero waypoints and tracked players. Mixins hook the render and update methods of Xaero's Minimap and World Map for these waypoints (the `client` list of `maplink.forge.mixins.json`).
- Tile download: `/maplink download_tiles <chunksX> <chunksZ> <centerX> <centerZ>` fetches the web map's tiles and writes them into Xaero's World Map chunk cache (`TileConverter`, `ChunkCache`, `MapWriter` hooks). `maxChunkArea` (default 500,000 chunks) limits one run. A `stop_tile_rendering` command stops it.
- AFK: the tab list shows `[AFK: ...]` or `[???]` for players, from the player positions of the web map (`PlayerListHudMixin`, `MapConnection`). It requires a live connection (`AbstractModInitializer.connected`).

What it does not do, or cannot do:
- It does not show player, marker or claim data from a server that has no entry, or whose web map is down. The source clears the player positions before the connection check (`FastUpdateTask.runUpdate`), so the client's own player data is not drawn either. The code says: "Don't use client-side data if not connected to an OnlineMap to comply with Modrinth's content rules". Measured by reading.
- It shows only the players that the web map shows (`FastUpdateTask`: "Only show players that are visible on the OnlineMap"). Measured by reading.
- It has no server part. Modrinth: server unsupported.
- It has no function of its own for the map image beyond the tile download above.
- Friend list, AFK and marker settings are client-side; the server does not get them.

Does it do anything useful when the server has no web map? Measured by reading: no. Without a server entry it makes no HTTP request, shows no player or marker waypoint, and shows no AFK state in the tab list (`connected` stays false). It sends one chat message per join: "Could not find a web map link for this server. Make sure to add it to the config ... [ignore this server]" (not in singleplayer, and not once an ignore is set). The tile download needs a connection; the source of the command's error path was not read (see section 10). No web map mod is installed in the pack (no Bluemap, Dynmap, Pl3xMap, squaremap or LiveAtlas in `installed/`), so the server must run one for this mod to do anything; whether the server does is not known.

Description and source disagree:
- Modrinth description: "Downloads and converts tiles ... from Bluemap, Dynmap, Pl3xMap or Squaremap". README: tile download "Bluemap only". Source: `downloadTiles` is implemented in all five connections (BlueMap, Dynmap, LiveAtlas, Pl3xMap, SquareMap). The four non-BlueMap implementations were read only for their signature and the Dynmap loop; they were not run.
- The `mods.toml` description and `gradle.properties` description omit tiles ("Synchronizes player positions, marker positions and area overlays ..."). Measured by reading.
- README compatibility: "Xaero's Minimap and Xaero's Better PvP + Fair Play Versions". The code tests `xaero.minimap.XaeroMinimap` or `xaero.pvp.BetterPVP` for the minimap and `xaero.map.WorldMap` for the World Map (`AbstractModInitializer`). The Modrinth optional dependencies include "Xaero's Minimap (Fair-Play)" (`xaeros-minimap-fair`, project `JkSi2Fzx`). Not installed here.
- The Mixin list of the candidate includes "forge.mods.xaerominimap.SupportModsMixin" and "forge.mods.xaeroworldmap.SupportModMixin": the Mixin plugin applies every Forge Mixin unless a NeoForge class exists (`ForgeMixinPlugin.shouldApplyMixin`), so the plugin does not test whether Xaero's is present. The `mods.toml` declares no Xaero dependency.

Category: client addon (map data and tab list).

## 5. Defaults

Defaults read from `ModConfig.java` at tag `v4.4.0` (the config file name in `config/` was not read):

- `general.enabled = true`. `general.serverEntries` is empty: the main feature is off on every server until a player adds an entry. Measured by reading. The pack ships no entry (no MapLink file in `modpacks/ohm/config/` or `defaultconfigs/`; the pack has no Map Link metafile yet).
- `general.maxUpdateDelay = 2000`, `general.defaultY = 64`, `general.invisibilityRecovery = true`, `general.ignoreCertificatesUseAtYourOwnRisk = false` (when true, all HTTPS requests trust any certificate: `HTTP.java`), `general.debugMode = false`, `general.maxChunkArea = 500000`, `general.blocksPerChunkThreshold = 128`.
- Player waypoints: `enablePlayerWaypoints = true`, `showPlayerWaypointsAsTrackedPlayers = true`, `enablePlayerIconWaypoints = true`, `showPlayerWaypoints = ALWAYS` (minimap, world map and HUD), `hidePlayersInRange = false`, `maxPlayerWaypoints = 40` (minimap), `1000` (world map).
- Markers and areas: `enableMarkerWaypoints = true`, `enableMarkerIcons = true`, `enableAreaMarkerOverlay = true`, `showMarkerWaypoints = ALWAYS`.
- AFK: `showAfkInTabList = true`, `showAfkTimeInTabList = true`, `timeUntilAfk = 120` (s), `hideAfkMinutes = false`.
- Friends: `friendList` empty; `overwriteFriendWaypointColor = false`.
- Main feature on by default: only the built-in parts (tab AFK text and the code paths) are on; the map data needs a server entry, so it is off by default.

Keys: the source has no `KeyMapping` or key binding (`grep` for `KeyMapping`, `KeyBinding`, `registerKey` in `common/` and `forge/` gives no hit), and the English and Chinese language files have no key or binding string (270 keys, none with "key" or "bind"). So the mod has no default key. Measured by reading. Its commands are `/maplink ignore_server`, `set_afk_time`, `download_tiles`, `stop_tile_rendering` and others (`AbstractModInitializer.registerClientCommands`). The key rule of 2026-11-27 (`.claude/refs/notes.md` line 11) has nothing to check here.

## 6. Dependencies and side

Required (`mods.toml`, Measured by reading):
- Forge `[0,)`, mandatory. Installed: Forge 47.4.28. In range.
- Minecraft `[1.20, 1.20.1,)`, mandatory, ordering AFTER. Installed: 1.20.1. The string is unusual (see section 10).
- Cloth Config (`cloth_config`) `[0,)`, mandatory, side BOTH. Installed: `cloth-config-11.1.136-forge.jar` (modId `cloth_config`, version 11.1.136, its own Forge range `[45,)`). In range; installed.

Optional on Modrinth (not declared in `mods.toml`, so Forge does not require them to load):
- Xaero's Minimap (`xaeros-minimap`, project `1bokaNcj`): installed, 26.6.0 (`xaerominimap-forge-1.20.1-26.6.0.jar`).
- Xaero's World Map (`xaeros-world-map`, project `NcUtCpym`): installed, 1.47.0 (`xaeroworldmap-forge-1.20.1-1.47.0.jar`).
- Xaero's Minimap (Fair-Play) (`xaeros-minimap-fair`, project `JkSi2Fzx`): not installed.
- Version fit: the `v4.4.0` build compiles against Xaero's Minimap 25.3.10 and World Map 1.40.11 (`gradle.properties`, `default_xaeros_*_version`). The pack runs 26.6.0 and 1.47.0. Whether the Mixin targets still match was checked only by name (class present, method name string present in the class file of each installed Xaero jar, all 14 classes and their methods). Runtime behaviour on the newer Xaero's is not tested. Measured by reading (weak check) and inference.
- Without Xaero's installed, the Xaero Mixins would fail to find their targets (`required: true`). Inference, not run; the pack has Xaero's installed.

Side: client. Modrinth: client required, server unsupported. `mods.toml`: `side = "CLIENT"` and `clientSideOnly = "false"` in the same `[[mods]]` block (the two keys disagree, and Forge's use of `side` here was not checked). The jar also has a dedicated-server entry point and server commands (`ForgeMain`, `ForgeServerProxy`), but its Mixins are in the `client` list (which Mixin applies on the client only), and the server does nothing with the map (no server entries, no connection). Measured by reading. Not run on a server. For the metafile, the platform says client, the jar says client: the decision is the researcher's.

## 7. Conflicts with the installed mods

Mods with the same function installed: none. The pack has no Bluemap, Dynmap, Pl3xMap, squaremap, LiveAtlas, JourneyMap or VoxelMap (`installed/` listing, Measured). Xaero's Minimap and World Map have their own player and waypoint features (the tracked players, the radar, the waypoints). The pack's minimap profile is shipped (size 120, opacity 90, position), and the World Map profile and the radar keys are not touched (`settings.md`, Xaero's Minimap section). Which Xaero options would overlap with Map Link's player icons was not checked option by option.

Mixin scan against the installed index (`installed-mixins.tsv`, 196 installed jars, 151 with Mixin rows, 11,274 rows; `mixin_scan.py` on the candidate jar gives 69 rows: 16 CLASS, 22 Inject, 22 WrapOperation, 4 Accessor, 3 ModifyExpressionValue, 2 ModifyVariable; `mixin_overlap.py` with the substring `maplink` gives no same-method row):
- Hard conflicts (same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): 0. The candidate has no Redirect, ModifyConstant or Overwrite row. Measured by scan.
- Same method hooked by an installed jar: none.
- Shared target class: `net.minecraft.client.gui.components.PlayerTabOverlay`. Map Link hooks `getNameForDisplay(PlayerInfo)` (SRG `m_94549_`). ImmediatelyFast (`immediatelyfast/ImmediatelyFast-Forge-1.5.5+1.20.4.jar`, 3 rows) hooks the method `m_280406_`. The two SRG names are different methods, so no same-method overlap (inference from the SRG names; the ImmediatelyFast method was not mapped by name).
- Xaero's target classes (`xaero.map.MapWriter`, `xaero.map.mods.gui.WaypointReader`, `xaero.hud.minimap.waypoint.render.*`, `xaero.common.mods.SupportMods`, and the others, 15 in all): no installed jar has a row on any of them. The installed Xaero's classes that carry rows are `xaero.map.gui.GuiMap` (Create, Combined Arms), `xaero.lib.client.gui.GuiUpdateAll` (Jtrans), and classes of Combined Arms (`MinimapFBORenderer`, `MinimapElementMapRendererHandler`, `RadarRenderer`, `DropDownWidget`). Measured by target-class match.
- The Create, Combined Arms and Jtrans hooks on `GuiMap` are not hooks of Map Link. Map Link does not hook `GuiMap`.
- Limit: the scan compares class and method names as written. A Mixin that a plugin disables at load is not known.

Options the installed mods already ship that do the same: not compared here (no installed web map option exists; the options are Xaero's, not read).

## 8. Issues

Negative points from the tracker (WebFetch summary of https://github.com/thebuildcraft/MapLink/issues, first page, 2026-12-07; titles paraphrased; each to be checked by hand):

- Compatibility:
  - 90 "Cloudflare bot protection blocks the mod" (2026-01-12, 15 comments).
  - 51 "Use with a password-protected Dynmap" (2025-06-09, enhancement, 2 comments).
- Bugs:
  - 133 "Server sends location but doesn't receive others'" (1.21.1 NeoForge; the summary calls it location sharing failing between players).
  - 132 "Typing breaks when entering an IP for a server link" (2026-10-06).
  - 95 "World not showing" (2026-02-21, 3 comments).
  - 93 "Not working" report (2026-02-05, 7 comments).
  - 26 "Unable to display server punctuation" (2024-08-20, 16 comments).
- Heavy: none reported by title. Inference from the source: a 100 ms fast task and one or more HTTP requests per second while connected (section 4). Not measured.
- Disk: 134 "Cache markers locally for reuse and fallback" (2026-10-23): a request for a local cache, which would add disk use.
- Conflicting: none reported. Complicated: none reported. Game balance: none reported.
- Source-level point (not an issue): `FastUpdateTask` and the player list show only players the web map shows, by design (section 4).

## 9. Checks

`Func` ✓ (source read at tag `v4.4.0`, the jar's Mixins read; not run), `Future` ~ (Modrinth dates and the `main` commit read by clone; issues only from a page summary, and the GitHub API was refused for this repo), `DL` MR (CurseForge page not found), `Build` ✓ (jar and `mods.toml` read, hashes match Modrinth; not loaded in a game), `Conf` ✓ (196 installed jars in the index, 151 with Mixin rows, 11,274 rows; 0 hard conflicts; name-level only).

## 10. Not checked

- Not run: no game, no dedicated server, no web map. Load on Forge 47.4.28, the Mixin application against Xaero's 26.6.0 and 1.47.0, the marker and player display, and the server side were not tested.
- The `minecraft` range `[1.20, 1.20.1,)`: how Forge 47's version-range parser reads it was not checked. The mod's own 1.20.1 build and Modrinth's 1.20.1 tag say it targets 1.20.1.
- The `side` key versus `clientSideOnly`: which one Forge reads was not checked.
- CurseForge: no page found (404 for two slugs, no search hit). No CurseForge download count.
- GitHub API refused for this repository in this session (HTTP 403): no repository stars, no open and closed issue counts, no labels, no closed issues. The issue list is a page summary.
- The config file name in `config/` and its keys were not read.
- Marker request throttle (`getWaypointPositions` with `forceRefresh`) was not read in full; the request rate for markers and areas is only known to be on the same tick as the player request.
- Disk size of a tile download and the memory or CPU cost of the fast task: not measured.
- Whether `/maplink download_tiles` works with no connection: the command's error path was not read.
- The Xaero options that overlap with Map Link's player icons and tracked players: not compared option by option.
- The behaviour of the Xaero Mixin targets on Xaero's 26.6.0 and 1.47.0 (checked by name only; the build targets 25.3.10 and 1.40.11).
- Java bytecode of the Mixin methods was not decompiled; the rows of the scan are as the scan reads them.
