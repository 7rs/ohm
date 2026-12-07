# XaeroPlus: candidates (Step 1)

Date: 2026-12-07. Topic: `xaeroplus`. Question: add XaeroPlus (client addon for Xaero's World Map and Minimap) to ohm (Minecraft 1.20.1, Forge 47.4.28, Packwiz), or do "no mod".

Work directory (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus` (`installed/` holds the 196 installed jars, `installed-mixins.tsv` the Mixin rows, `dl_installed.log` and `mixin_scan.log` the run logs).
Script folder: `/home/user/ohm/.claude/refs/comparisons/xaeroplus/scripts/` (`dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py`, copied from `ally-power/scripts/`).

Basis of the filter: Modrinth project and version data (loaders, file names, 1.20.1 versions, dependencies, downloads) and the CurseForge page where it loaded. The Forge build in each jar is **Claimed until read** (the profiler reads `mods.toml`).

Installed and relevant: Xaero's Minimap 26.6.0 (`xaeros-minimap`), Xaero's World Map 1.47.0 (`xaeros-world-map`), Waystones (`waystones`), Cloth Config, Kotlin for Forge and YACL (all installed; see the dependency column). Not installed: JourneyMap, FTB Chunks, WorldTools, xaerolib (as its own metafile), Gateway of Doom, Better Party, Apocalypse Rebooted, Minecraft Transit Railway.

Counted for the fan-out: 17 candidates (XaeroPlus and 16 similar addons), not counting "no mod", so `mod-profiler` runs once for each of the 17 and once for "no mod".

## Candidates

| # | Name | Slug | Kind | Modrinth | CurseForge | Repository | 1.20.1 Forge file the listing shows | Sides (Modrinth) | Downloads (Modrinth) | Required deps (Modrinth) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | XaeroPlus | `xaeroplus` | client addon: extra features of Xaero's WM/MM | https://modrinth.com/mod/xaeroplus | https://www.curseforge.com/minecraft/mc-mods/xaeroplus (page loaded: 24,788,486 downloads, updated Oct 25 2026, 1.20.1 Forge files listed, newest 2.37.2) | https://github.com/rfresh2/XaeroPlus (tag 2.37.2, `693f03a...`) | `XaeroPlus-2.37.2+forge-1.20.1-WM1.47.0-MM26.6.0.jar`, release, 2026-10-25 | client required, server unsupported | 12,569,220 | Xaero's World Map and Minimap (both installed); WorldTools optional |
| 2 | Xaero Zoomout | `xaero-zoomout` | client addon: lower minimum zoom of the World Map | https://modrinth.com/mod/xaero-zoomout | not checked (guessed slug 404) | https://github.com/TerminalMC/XaeroZoomout | `XaeroZoomout-Forge-1.20-1.1.0.jar`, release, 2023-12-31 (game versions 1.20 to 1.20.4) | client required, server unsupported | 9,556,057 | none (World Map optional). Modrinth disclosure type `archived` |
| 3 | Xaero's Minimap & World Map - Waystones Compatibility | `xaeros-minimap-world-map-waystones-compatibility-forge` | client addon: Waystones become waypoints | https://modrinth.com/mod/xaeros-minimap-world-map-waystones-compatibility-forge | not checked | https://github.com/PreciseModpacker/Xaeros-Waystones-Compatibility | `xaeros_waystones_compatibility-1.1 - 1.20.1.jar`, release, 2026-03-21 | both required | 1,447,460 | none listed (Waystones is installed) |
| 4 | Map Link | `maplink` | client addon: downloads and syncs tiles and markers from Bluemap, Dynmap, Pl3xMap, squaremap | https://modrinth.com/mod/maplink | not checked | https://github.com/thebuildcraft/MapLink | `maplink-forge-4.4.0-1.20-1.20.1.jar`, release, 2026-03-08 | client required, server unsupported | 445,027 | Cloth Config (installed); Xaero's optional |
| 5 | Xaero's Maps x Waystones | `xaeros-maps-x-waystones` | client addon: Waystone locations on the maps | https://modrinth.com/mod/xaeros-maps-x-waystones | not checked | https://github.com/alinco8/XaerosMaps-x-Waystones | `xmxw-2.12.1+1.20.1-forge.jar`, release, 2026-08-30 | client required, server unsupported | 354,944 | YACL, Kotlin for Forge, Waystones (all installed), Xaero's Minimap |
| 6 | Xaeros playerposition | `xaeros-playerposition` | client/server addon: shows player positions on the maps (text in Chinese and English) | https://modrinth.com/mod/xaeros-playerposition | not checked | not listed | `xaeros-playerposition-forge-1.3.0+mc1.20.1.jar`, beta, 2026-12-05 | both required | 56,903 | Xaero's World Map and Minimap |
| 7 | Xaero's Maps: Multiplayer+ | `xaeros-maps-multiplayer-plus` | both: multiplayer features for the maps (server part needed) | https://modrinth.com/mod/xaeros-maps-multiplayer-plus | not checked | https://github.com/Alinco8/XaerosMaps-MultiplayerPlus | `xmmp-1.2.4+1.20.1-forge.jar`, release, 2026-10-27 | both required | 46,604 | Xaero's World Map and Minimap, Kotlin for Forge, YACL (installed) |
| 8 | Xaero Head Tracker | `xaero-head-tracker` | client addon: other players' heads on the World Map | https://modrinth.com/mod/xaero-head-tracker | not checked | https://github.com/antoninslc/XaeroHeadTracker | `XaeroHeadTracker-2.3.0-forge-1.20.1.jar`, release, 2026-11-07 | client optional, server required | 36,401 | Xaero's World Map |
| 9 | MapSyncer-for-XaeroWorldmap | `mapsyncer-for-xaeroworldmap` | both: syncs server-side explored areas to the World Map | https://modrinth.com/mod/mapsyncer-for-xaeroworldmap | not checked | https://github.com/RuoChennn/MapSyncer-for-XaeroWorldmap | `mapsyncer-1.0.3-forge-1.20.1.jar`, release, 2026-06-15 | both optional | 31,202 | none listed |
| 10 | Xaero Map Regions | `xaero-map-regions` | both: named regions with borders and icons on the World Map | https://modrinth.com/mod/xaero-map-regions | not checked | not listed | `xaeroregions-forge-1.20.1-1.0.8.jar`, release, 2026-07-20 | both required | 9,119 | Kotlin for Forge (installed), xaerolib (required, not a metafile in the pack), Xaero's World Map |
| 11 | XaeroNav | `xaeronav` | client addon: pathfinding on the minimap | https://modrinth.com/mod/xaeronav | not checked | https://github.com/Narcissus-tazetta/XaeroNav | `xaeronav-1.3.1-forge-1.20.1.jar`, release, 2026-12-01 | client required, server unsupported | 5,502 | none listed |
| 12 | Xaero's World Map: Synchronized | `xaeros-world-map-synchronized` | both: syncs World Map data between players | https://modrinth.com/mod/xaeros-world-map-synchronized | not checked | https://github.com/5w14/xaeros-world-map-synchronized | `xaeromapsync-0.0.1.jar`, alpha, 2026-01-18 | both required | 3,444 | Xaero's World Map |
| 13 | Xaero's World Border | `xaeros-world-border` | both optional: world border shown on the World Map | https://modrinth.com/mod/xaeros-world-border | not checked | not listed | `xaeroworldborder-1.0.0.jar`, beta, 2026-04-26 | both optional | 1,146 | Xaero's World Map |
| 14 | Birdeye for Xaero's Map | `birdeye-for-xaero` | client addon: map opening animation | https://modrinth.com/mod/birdeye-for-xaero | not checked | https://github.com/mifort-github/Birdeye | `birdeye-forge-1.0.0.jar`, release, 2026-08-31 | client required, server unsupported | 768 | Xaero's World Map; Cloth Config optional |
| 15 | Server Waypoint | `server_waypoint` | both optional: server waypoints shown in Xaero's maps and VoxelMap | https://modrinth.com/mod/server_waypoint | not checked | https://github.com/2676959/server_waypoint | `server_waypoint-4.1.0-forge-mc1.20-1.20.1.jar`, release, 2026-12-03 | both optional | 46,276 | none (Xaero's optional) |
| 16 | PocketGPS | `pocketgps` | both: minimap mods show only while the GPS item is carried (optional charge) | https://modrinth.com/mod/pocketgps | not checked | https://github.com/lanAnderson/PocketGPS | `pocketgps-forge-1.20.1-1.1.6.jar`, release, 2025-11-28 | both required | 16,435 | none required (Xaero's and others optional) |
| 17 | Xaero's Map Server Utils | `xaeros-map-server-utils` | server side: server admin turns off the radar, minimap and other Xaero features | https://modrinth.com/mod/xaeros-map-server-utils | not checked | not listed | `xaeros-map-server-utils-1.1.0.jar`, release, 2025-11-29 (loaders include forge) | client optional, server required | 478,157 | none listed |

Notes on the table:
- Row 16 and row 17 restrict Xaero's features rather than add to them. They are included because the pack is hardcore and fairness is part of the question.
- CurseForge: the page for XaeroPlus loaded through WebFetch (Cloudflare blocks `curl`). Its 1.20.1 Forge file list has the same newest file (2.37.2, Oct 25 2026) as Modrinth, so no CurseForge-only newer build. The other slugs were guessed and 404 or were not tried; the profiler checks them.
- Row 6, 10 and 13 have no repository on Modrinth (`source_url` empty).

## "No mod" (config-only fix)

Keep Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0 as installed, with no addon. The pack's own settings are the minimap profile `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (size 120, opacity 90, position in `xaerohud.txt`; see `.claude/refs/settings.md`). The World Map profile is not touched. The config-only fix that a server admin could make is the fairness switches of Xaero's Map Server Utils (row 17), which is itself a candidate. Which XaeroPlus feature these settings already cover is for the profiler to check against the 2.37.2 source and the Xaero's options.

## Excluded

| Name | Slug | Reason |
|---|---|---|
| Xaero Atlases | `xaero-atlases` | Modrinth loader `fabric` only |
| Xaero's Map Chest Tracker Integration | `xaeros-map-chest-tracker-integration` | loaders `fabric`, `quilt` only |
| Xaero Custom Waypoint Colors | `xaero-custom-waypoint-colors` | loader `fabric` only |
| Xaero's UI Tweaks | `xaeros-ui-tweaks` | loader `fabric` only |
| Border Limit Xaero's | `border-limit-xaeros` | loader `fabric` only |
| Kxffies TP | `kxffies-tp` | loader `fabric` only |
| way2wayfabric | `way2wayfabric` | loader `fabric` only |
| Fair Play for Xaero's Maps | `fair-play-for-xaeros-maps` | no Forge (bukkit family, fabric, neoforge, quilt) |
| LOD Server Support | `lod-server-support` | no Forge (fabric, neoforge, paper and others); not a Xaero addon |
| Claim Points | `claimpoints` | no Forge (fabric, neoforge, quilt); claims, not a map addon |
| Harmonia | `wasabiwhisper-harmonia` | adds Cadmus-to-Xaero's compatibility; Cadmus not installed |
| Gateway of Doom X Xaero's Minimap | `gateway-of-doom-x-xaeros-minimap` | required dependency Gateway of Doom is not installed (Modrinth) |
| Gateway of Doom X Xaero's World Map | `gateway-of-doom-x-xaeros-world-map` | required dependency Gateway of Doom is not installed |
| Better Party X Xaero's World Map | `better-party-x-xaeros-world-map` | required dependency Better Party is not installed |
| Apocalypse Minimap Hud | `apocalypseminimaphud` | required dependency Apocalypse Rebooted is not installed; file name says neoforge |
| Project Minimap Hud | `project-minimap-hud` | its description says it shows ProjectE EMC (ProjectE not installed; not a Modrinth dependency: inference from the description); file name says neoforge |
| MTR Map Overlay | `mtr-map-overlay` | required dependency Minecraft Transit Railway is not installed |
| Immersive Minimaps | `immersive-minimaps` | a standalone minimap, not an addon; its file is `-fabric.jar` although the listing shows forge; needs Hoofprint, Surveyor, Asphodel and Connector |
| ATFC Atlas | `atfc-atlas` | adds an overlay for a world type the pack does not have (its description names ATFC, not read); 20 downloads |
| Geotagged Screenshots | `geotagged-screenshots` | screenshot metadata is its main job; the World Map is only the viewer; last update 2023-12-20 |
| Xaero's Minimap (Fair-Play) | `xaeros-minimap-fair` | a different build of Xaero's Minimap (replaces it), not an addon |
| Force Fair-Play | `force-fair-play` | forces the Fair-Play build of Xaero's Minimap; not an addon |
| Open Parties and Claims | `open-parties-and-claims` | a claims mod that integrates with Xaero's; its main function is claims |
| Open Parties and Claims: Warfare | `open-parties-and-claims-warfare` | needs Open Parties and Claims (not installed); its main function is factions |
| Nation | `nation` | nation management; needs Open Parties and Claims (not installed) |
| Hoofprint, VoxelMap-Updated, Diorama, SimpleMap, Dungeon Minimap, Velorise Simple Map, CubeAtlas, Antique Atlas 4, Surveyor, Pl3xMap, squaremap, Map Atlases, Mentalitys | various | standalone maps or minimaps, not addons of Xaero's |
| SeasonHud, PicoHUD, mindshaft, ExplorerKit, Coordinates Bookmark (other minimap-search hits) | various | HUD or bookmark tools, not Xaero's addons |

## Checks done

- Modrinth search (`search_*.json` in the work directory): "xaero", "minimap", "world map", "waypoint map", with the 1.20.1 and Forge facets. 44 hits for "xaero"; all were read.
- Installed index: `dl_installed.py` on `modpacks/ohm/mods` gave 196 metafiles, 196 jars downloaded and hashed (all `ok`), 1214 MB, 0 hash mismatches, 0 download errors. `mixin_scan.py` read the 196 jars: 151 carry Mixin rows (11,274 rows; `installed-mixins.tsv`). Xaero's World Map and Minimap are hooked by Combined Arms (`MixinGuiMap` on `GuiMap`), Create (`XaeroFullscreenMapMixin` on `GuiMap.render`) and Jtrans (`GuiUpdateAll`). These are not yet checked against XaeroPlus's hooks.
- The git tag `2.37.2` of XaeroPlus exists (`git ls-remote`, no clone yet).

## Open for the profiler (not checked here)

- Jar read of every candidate: the Forge build (`mods.toml`), dependencies in range, side, Mixin hooks against the installed index.
- XaeroPlus source at tag 2.37.2: default keys (against the key rule of `.claude/refs/notes.md` line 11), default on or off of each feature, the memory and disk cost (its chunk storage and map writes), the Embeddium and Oculus interaction.
- Fairness features (portal and OldChunks highlighting, Baritone integration, WorldTools integration) and their default. XaeroPlus 2.37.2 has no Waystones integration: its source has no Waystones code (removed in 2.34.0, per the author in issue #318); checked by the profiles of XaeroPlus, the Waystones compatibility addon and Xaero's Maps x Waystones.

## Decision

Pending (user). Nothing was added, removed or updated.

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".
