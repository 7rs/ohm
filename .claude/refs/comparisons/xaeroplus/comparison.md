# XaeroPlus: comparison

Date: 2026-12-07. Topic: `xaeroplus`. Question: add XaeroPlus 2.37.2 (client addon of Xaero's World Map and Xaero's Minimap) to ohm (Minecraft 1.20.1, Forge 47.4.28), or keep "no mod", or add one of the 16 similar addons.

Inputs: `candidates.md` (17 candidates and "no mod"), the 18 profiles in `profiles/`, and checks made in this run against the jars and source in the work directory `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/`. Labels as in the profiles: Measured (a tool gave it), Measured by reading (jar or source read), Claimed (author, listing or issue text), inference. Nothing was run in a game or on a server.

Pack priorities used for the ranking: performance ("Optimized"), hardcore fairness, the key rule (`.claude/refs/notes.md` line 11), nothing shipped that does not load.

## 1. Result

- Synth recommendation for XaeroPlus: **hold**. Do not add it now. Keep "no mod" (Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0 as installed, no addon) until the user names a feature the pack needs and that feature is measured.
- Why, in five points:
  1. Almost nothing XaeroPlus adds is needed. Its features that are on by default are few (section 2). Most of its features are off by default, and some of its features are the chunk-age and pearl information that a hardcore pack would keep off.
  2. The one function that serves the performance priority is the minimap FPS limiter (off by default). Its 1.5 to 3 times gain is Claimed by the author. Nothing was measured.
  3. One default-on change works against hardcore fairness: XaeroPlus forces the name and the icon of every other player on the radar to show (`MixinRadarRenderer`, both settings default `true`, verified in source). The pack would have to ship both settings as `false` to keep Xaero's own radar choice.
  4. The coupling is exact: the mandatory `xaeroworldmap` range is `[1.47.0]` and the optional `xaerominimap` range is `[26.6.0]` (verified in the jar's `mods.toml`). A `packwiz update` of either Xaero mod then leaves XaeroPlus unable to load until it is updated with them (inference from Forge's range rule, not run).
  5. Its cost is unknown. There is no FPS, memory or disk measurement, and the default-on write-path options (fast zip writes, atomic move and replace, optimize region lookups) change Xaero's map writes without a measured effect.
- Nothing in XaeroPlus is a hard Mixin conflict with the installed set (section 5). It has no server part and sends no packet to the server (verified: no `sendToServer` or `ServerboundCustomPayload` in the source).

## 2. What XaeroPlus adds beyond the installed Xaero's mods

Measured by reading `Settings.java` at tag 2.37.2 (136 `register(` calls in the file; the profile counts 134 settings and 26 key bindings; the counts differ by the method used).

Default on (26 settings with `defaultValue(true)`):
- Forced radar names and icons for other players (2): `Always Render Player Name`, `Always Render Player Icon`. Fairness-relevant (section 1, point 3).
- Map writes and file handling (4): `Fast Zip Writes`, `Atomic File Move And Replace`, `Optimize Region Detection Lookups`, `null OW Dim Dir` (the overworld folder name).
- Map behaviour (5): `Persist Dim Switch`, `Radar While Dim Switched`, `Nether Cave Fix`, `Teleport Fail Notifier`, `WorldMap UI Additions` (middle-click pan, colour picker), `Waypoints List UI Additions`.
- Embeddium: `Sodium/Embeddium Setting Integration` (an XaeroPlus page in Embeddium's options).
- Disk saves (7, effective only while their feature is on): `Save/Load ... to Disk` of the palette NewChunks, OldChunks, portals, lava columns, old biomes, liquid NewChunks and breadcrumbs.
- Highlight sub-settings (3, effective only while their feature is on, which is off): `PortalSkip NewChunks`, `PortalSkip OldChunks Inverse`, `Palette NewChunks Version Upgraded`.
- Inert here (Baritone and WorldTools are not installed): `Baritone Goal Waypoint`, `Baritone Path`, `WorldTools Highlights`.

Default off, the features that XaeroPlus adds (all verified as off in the parsed defaults):
- Performance: `Minimap FPS Limiter` (limit 60), its claimed gain Claimed, not measured.
- View: truly unlimited zoom in and out (experimental), transparent world map background, transparent obsidian roof, minimap scaling factor and size multiplier.
- Highlights of chunks: NewChunks (palette and liquid), OldChunks, portals, lava columns, old biomes, portal skip. These reveal how old a chunk is, which is exploration information.
- Overlays: beacons, spawn chunks, player spawn chunks, show render distance, 2b2t highways, map art grid, region grid, world border, redstone and outer chunks.
- Waypoints and tracking: pearl waypoints (ender pearls of loaded entities), spawn point waypoints, breadcrumbs, waypoint beacons, waypoint ETA, disable or plain waypoint sharing, prefer overworld waypoints, cross-dimension teleport format.
- Teleport: `Disable Teleportation` (off; issue #345 says it missed some options, fix not read).
- A drawing tool (Ctrl+Z undo is hard-coded on the map screen).

Not in XaeroPlus (verified): Waystones (no `waystone` string in the 2.37.2 source; removed in 2.34.0 per the author, issue #318), a server part, a default key, a shipped config.

Installed Xaero's mods already cover (Claimed or Measured by reading the option lists, see the no-mod profile): cave mode, the entity radar, waypoints and deathpoints, Waystones on the minimap (`SupportWaystones` in Minimap 26.6.0, Measured), cursor coordinates, server render distance overlay (`display_server_chunk_radius`), zoom beyond the limit (`unlimited_zoom_out`, experimental, off), the minimap size and opacity.

## 3. Ranking per function

Best first. "No mod" means the installed Xaero's option or nothing.

| Function | Ranking | Basis |
| --- | --- | --- |
| Zoom beyond the World Map limit | 1. no mod (`unlimited_zoom_out`, built in, experimental, off, not in the pack); 2. Xaero Zoomout 1.1.0 (archived, redundant since World Map 1.42.0 per the author); 3. XaeroPlus truly unlimited zoom (off) | Zoomout's only target is `GuiMap.changeZoom` (one Inject row). Its effect beside World Map 1.47.0 was not run. |
| Minimap frame-rate limit (performance) | 1. XaeroPlus FPS limiter (the only candidate with one; off; 60 by default) | No other candidate or Xaero option has one (verified by the no-mod option list). Gain Claimed, not measured. |
| Waystones on the maps | 1. Xaero's Minimap 26.6.0 native integration (installed); 2. Waystones compatibility addon w2w2 (adds a waypoint on activation; duplicates the native set in principle; Fair-Play not supported, Claimed); 3. Xaero's Maps x Waystones 2.12.1 (does not load with Minimap 26.6.0: `xaerominimap (,26.2.0)` mandatory, Measured in the jar) | The native gate `getWithConfigCheck` and its default were not read. The xmxw profile reads the Minimap option `waypoints_all_sets` as off by default (Measured, bytecode) and the pack does not set it, so Waystone waypoints are not drawn at first launch unless the player turns it on (inference). |
| Other players' positions on the maps | No candidate is fair by default. Least exposure: Xaero Head Tracker (sharing is opt-in per player, the server game rule `xaeroheadtracker:allow_sharing` turns it off); most: Xaeros playerposition (every player's position, dimension and the world seed, every second, to every player; no server switch; Measured in `onServerTick`, `irem 20`, `sendSnapshot`) | Head Tracker keeps the last position of a leaver for 7 days (Measured by reading). |
| Terrain shared between players | No candidate is fair by default. All three share explored terrain without an exploration gate: Xaero's World Map: Synchronized (alpha, `ServerSyncManager` sends the registry to each joiner), MapSyncer (whole saved world, operator generates the cache), Xaero's Maps: Multiplayer+ (tiles written by the client, server part needed, cave layers on by default) | Multiplayer+ is the only one with a server-side setting to switch its cave layers off, and it reveals no positions (Measured). |
| Server-enforced fair play (switch Xaero's features off for players) | 1. Xaero's Map Server Utils (the only server-side switch; a chat message the client honours; the 1.20.1 load is not verified, its datapack says `pack_format` 4, Measured); 2. PocketGPS (client-side item gate; the player chooses; no server part) | Server Utils also turns off what it names (radar, cave mode, minimap); XaeroPlus draws are gated by its `DrawManager` under forced fair-play (Measured in XaeroPlus source). |
| Hide the minimap until an item is carried | PocketGPS only (client-only; `NO_MINIMAP` and `NO_WORLD_MAP` effects; `need_power` false by default) | The effect names exist in Minimap 26.6.0 and World Map 1.47.0; the render path was not read (Not checked). |
| Route guidance on the maps | XaeroNav only (A* route drawn through walls, `NO_DEPTH_TEST`) | A fairness question for the user (section 7). |
| Named regions with borders | Xaero Map Regions only (operators create by default) | A separate function, not an XaeroPlus alternative. |
| Server waypoints | Server Waypoint only (server and client; 4.1.0 released 2026-12-03) | A new server feature set, not an alternative to XaeroPlus. |
| World border overlay | Xaero's World Border only | The World Map has no border class (verified by scan of its class names). Other border add-ons were named but not profiled (section 8). |
| Map opening animation | Birdeye only | Rejected: hard conflict (section 5). |

Lightest in code (Mixin rows of the candidate jar, from the scans): 0 for PocketGPS, World Border, Head Tracker, Server Utils, MapSyncer (no Mixin). 2 for Zoomout. 9 for World Map: Synchronized. 6 for Map Regions. 13 for playerposition. 9 for Multiplayer+. 23 for XaeroNav. 32 for Birdeye. 37 for Xaero's Maps x Waystones. 69 for Map Link. 95 for Server Waypoint. 247 for XaeroPlus (67 classes in `xaeroplus.mixins.json`, the heaviest of the set).

## 4. Per-candidate checks

Marks: Func = read of the function (source or jar); Future = maintenance; DL = downloads; Build = Forge 1.20.1 build and dependencies; Conf = Mixin scan against the 196 installed jars (the index holds 151 jars with Mixin rows, 11,274 rows; 0 hard conflicts unless stated). "Jars" is the candidate jar scanned plus the 196 indexed. Check marks: ✓ done and clean, ~ done with a limit, ✗ failed.

| # | Candidate (slug) | Func | Future | DL (MR / CF) | Build | Conf (hard) | Candidate Mixin rows | Synth verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | XaeroPlus (`xaeroplus`) | ✓ | ~ 2.37.2 on 2026-10-25, default branch 2.37.3 unreleased | 12,569,220 / 24,788,486 | ✓ (xaeroworldmap `[1.47.0]` exact) | ✓ (0) | 247 | Hold |
| 2 | no mod (`no-mod`) | ~ | – | – | ✓ (installed jars) | ✓ (0) | 0 | Keep (current state) |
| 3 | Xaero Zoomout (`xaero-zoomout`) | ✓ | ✓ archived; 1.1.0 is 2023-12-31 | 9,556,219 / 1,898,892 | ~ not launched | ✓ (0) | 2 | Reject |
| 4 | Xaero's Minimap & World Map - Waystones Compatibility (`xaeros-minimap-world-map-waystones-compatibility-forge`) | ~ 1.1 source not public | ✓ 1.1 on 2026-03-21 | 1,447,460 / 16,051,443 | ✓ (forge `[47,)`, waystones `[14.1.20,)`) | ✓ (0) | 0 | Reject |
| 5 | Map Link (`maplink`) | ✓ | ~ 4.4.0 on 2026-03-08; main 2026-10-30 | 445,027 / none found | ✓ (cloth config) | ✓ (0) | 69 | Hold |
| 6 | Xaero's Maps x Waystones (`xaeros-maps-x-waystones`) | ✓ | ~ 2.12.1 on 2026-08-30, archived (Claimed) | 354,953 / 2,028,078 | ✗ (xaerominimap `(,26.2.0)` mandatory vs 26.6.0) | ✓ (0) | 37 | Reject |
| 7 | Xaeros playerposition (`xaeros-playerposition`) | ✓ | ~ 1.3.0 beta on 2026-12-05; repo not read | 56,903 / 23,271 | ✓ (Xaero deps listed optional in jar, required on Modrinth) | ✓ (0); one target class absent from Minimap 26.6.0 | 13 | Reject |
| 8 | Xaero's Maps: Multiplayer+ (`xaeros-maps-multiplayer-plus`) | ✓ | ✓ 1.2.4 on 2026-10-27; main 2026-12-05 | 46,604 / 107,031 | ✓ (yacl mandatory; pack has it client-side) | ✓ (0) | 9 | Reject (fairness: terrain) |
| 9 | Xaero Head Tracker (`xaero-head-tracker`) | ✓ | ~ 2.3.0 on 2026-11-07; 1 open issue (Fabric) | 36,401 / 39,727 | ✓ (xaeroworldmap `[1.44.2,)`) | ✓ (0; no Mixin) | 0 | Reject (fairness: positions) |
| 10 | MapSyncer-for-XaeroWorldmap (`mapsyncer-for-xaeroworldmap`) | ✓ | ✓ 1.0.3 on 2026-06-15; main 2026-12-01 | 31,204 / none found | ✓ | ✓ (0; no Mixin) | 0 | Reject (fairness: whole saved world) |
| 11 | Xaero Map Regions (`xaero-map-regions`) | ✓ | ~ 1.0.8 on 2026-07-20; one squashed commit | 9,119 / 17,008 | ✓ (xaeroworldmap `[1.44.2,)`, kotlin) | ✓ (0) | 6 | Hold (separate function) |
| 12 | XaeroNav (`xaeronav`) | ✓ | ~ 1.3.1 on 2026-12-01; commits 2026-12-05 | 5,502 / 8,673 | ✓ (both Xaero deps optional) | ✓ (0) | 23 | Hold (user decision: through-wall routes) |
| 13 | Xaero's World Map: Synchronized (`xaeros-world-map-synchronized`) | ✓ | ~ alpha 0.0.1 on 2026-01-18, one open issue | 3,444 / none found | ~ `loadRegion` signature differs from World Map 1.47.0 (Measured) | ✓ (0) | 9 | Reject |
| 14 | Xaero's World Border (`xaeros-world-border`) | ~ bytecode read, not run | ✓ beta 1.0.0 on 2026-04-26; no repo | 1,146 / none found | ✓ (xaeroworldmap `[1.40.11,)`) | ✓ (0; no Mixin) | 0 | Hold |
| 15 | Birdeye for Xaero's Map (`birdeye-for-xaero`) | ✓ | ~ 1.0.0 on 2026-08-31; last commit 2026-08-30 | 768 / ~1,910 | ✓ (needs xaerolib `[1.0.42,)`, provided by World Map's jar-in-jar) | ✗ (2 hard: Key Binding Patch `Overwrite` on `KeyMapping.click` and `set`) | 32 | Reject |
| 16 | Server Waypoint (`server_waypoint`) | ✓ | ✓ 4.1.0 on 2026-12-03 | 46,276 / 52,570 | ✓ (forge `[46,)`, minecraft `[1.20,1.20.1]`) | ✓ (0) | 95 | Hold |
| 17 | PocketGPS (`pocketgps`) | ✓ | ✓ 1.1.6 on 2025-11-28 (one year) | 16,435 / 62,520 | ✓ (forge `[46.0.1,)`) | ✓ (0; no Mixin) | 0 | Hold |
| 18 | Xaero's Map Server Utils (`xaeros-map-server-utils`) | ~ server datapack read | ✓ 1.1.0 on 2025-11-29 (CurseForge shows Jul 12, 2026, unresolved) | 478,157 / 22,009 | ✗ not verified: datapack `pack_format` 4 (1.20.1 uses 15, Measured) | ✓ (0; no Mixin) | 0 | Hold (test the 1.20.1 load first) |

Counts for the Conf column: the index holds 151 jars with Mixin rows (11,274 rows) of 196 installed. The server_waypoint and Zoomout profiles wrote 152: the index's own log says 151 (`mixin_scan.log`), so 151 is used here.

## 5. Conflicts

Installed set, by the project rule (same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method):
- XaeroPlus: 0 hard conflicts. Its Overwrite rows are on `CrashHandler.checkForCrashes`, `Minimap.checkCrashes`, `MapWorld.getCurrentDimension` and `WidgetLoadingHandler.loadWidget`; the index has no row on any of those. Its Redirect rows on Xaero classes: `GuiMap.render` (two `PUTFIELD` of `cameraX` and `cameraZ`, `MixinGuiMap` lines 441 and 446, with a `// todo: verify` comment), `GuiSettings`, `GuiWaypoints.updateButtons`, `MinimapRenderer.render`, `LayeredRegionManager.getLayer`, `LeveledRegion.saveCacheTextures`, `MapProcessor.run` and `getLeafMapRegion`, `MapSaveLoad.saveRegion`, `MinimapFBORenderer.renderChunksToFBO` (INVOKE `translate`), `SupportXaeroMinimap.waypointExists`. Checked by hand: none of these is the same call as an installed Redirect or ModifyConstant. Create's accessors read `cameraX` and `cameraZ` of the same class (not hard, but a runtime interaction that was not run).
- Same-method pairs (not hard) with installed mods, from the scan: `GuiMap.getRightClickOptions` (Combined Arms), `MinimapFBORenderer.loadFrameBuffer` (Combined Arms), `RadarRenderer.renderElement` (Combined Arms), `Gui.render` (Dynamic FPS), `Minecraft` (ImmediatelyFast), `LevelRenderer.renderLevel` (Oculus, Flywheel and others, Inject).
- Shader: XaeroPlus ships five core shaders under `assets/minecraft/shaders/core/xaeroplus/`. Oculus has two Redirects on `ShaderInstance.<init>`. Behaviour with a shader pack was not run.
- Distant Horizons: no installed hook on any target of XaeroPlus. Issue #190 (open, Claimed): waypoint beacons cannot be drawn in DH's LOD world, and the maintainer says it is not resolvable. The beacons overlay is off.
- Key Binding Patch: XaeroPlus binds no key by default (every `KeyMapping` is created with key -1, verified). Its hard-coded keys are on the map screen only (Ctrl+Z undo, Escape and Enter in drawing, Tab in the colour picker, middle mouse pan): allowed by the key rule's "limited to a screen" wording.

Pairs that could be installed together with XaeroPlus (`mixin_overlap.py` run here on each candidate's scan, XaeroPlus as the candidate):
- Map Link: 22 same-method pairs (MapWriter `loadPixel` and `onRender`, WaypointRenderer `renderElement`), 0 hard.
- XaeroNav: 9 pairs (GuiMap `getRightClickOptions`, MinimapFBORenderer `renderChunksToFBO`, WaypointReader `getRightClickOptions`), 0 hard. The XaeroPlus Redirect on `renderChunksToFBO` is at `translate`, not the call XaeroNav wraps.
- Server Waypoint: 5 pairs (GuiMap `getRightClickOptions`, GuiWaypoints List `drawWaypointSlot`, WaypointReader, WaypointMapRenderer `drawSetChange`), 0 hard. XaeroPlus injects at HEAD of `drawSetChange`; Server Waypoint redirects the `getName` call inside it.
- Playerposition, Multiplayer+, Map Regions, World Synchronized: 0 pairs each.

Installed pair Birdeye with Key Binding Patch (hard, verified in the index): Key Binding Patch's `KeyMappingMixin` overwrites `m_90835_` (`click`) and `m_90837_` (`set`), and Birdeye injects at HEAD into the same two methods. Key Binding Patch is what gives TaCZ's interact combination (`.claude/refs/notes.md` line 13).

World Map Synchronized against World Map 1.47.0 (Measured by `javap`): `MapSaveLoad.loadRegion` in 1.47.0 is `(MapRegion, HolderLookup, Registry, Registry, BiomeGetter, boolean, int)`, the candidate handler takes `int` as its sixth argument. The `MapWriter.writeChunk` handler omits the last of 23 parameters. The jar's Mixin config is `required: true`, so a rejected injection would stop the game at start (inference: Mixin's type check was not run).

## 6. Settings needed for XaeroPlus, if the user adds it

- Keep, or set, the radar settings: `[XP] Always Render Player Name:false` and `[XP] Always Render Player Icon:false` (the key is the setting name with the `[XP] ` prefix; the file is `config/xaeroplus.txt`). Default `true`, and it changes what other players look like on the radar.
- Keep every highlight, overlay, pearl, spawn point, breadcrumb and beacon setting off (their defaults are off; nothing to ship).
- Keep all 26 keybindings unbound (defaults; nothing to ship in `keybindings.txt`).
- Decide the default-on write options by measurement: `Fast Zip Writes`, `Atomic File Move And Replace`, `Optimize Region Detection Lookups`.
- Only if the minimap FPS limiter is wanted: `[XP] Minimap FPS Limiter:true` and the limit, after a measured frame-time run (procedure in `docs/benchmark.md`).
- Placement: the mod writes `xaeroplus.txt` only after a setting changes (profile reading), so a copy in `config/defaultoptions/extra/config/` would be copied by Default Options if the mod has not created it first. Check the first-launch log for `Populated` for that file (CLAUDE.md rule). Any value that must be enforced goes in `config/`.
- Version coupling: `xaeroworldmap` `[1.47.0]` is exact. A Xaero update must come with a XaeroPlus update, and the `update-reviewer` step after `packwiz update` must check it.

## 7. Open questions for the user

- Is shared terrain acceptable on the hardcore server (Multiplayer+, World Synchronized, MapSyncer)? The answer decides three rejections.
- Is route guidance that draws through walls acceptable (XaeroNav)?
- Is the forced radar change of XaeroPlus acceptable with the two settings off (section 6)?
- Which feature, if any, is wanted from XaeroPlus? Without one, "no mod" is the answer.
- Should Server Utils (the server-side switch) be tested on 1.20.1 before a decision?

## 8. Not checked

- No game was started. Every interaction above is from names, bytecode and source. The mixin apply behaviour of the candidate's `Redirect` and `Overwrite` rows was not run.
- No FPS, frame time, memory, GC or disk measurement for XaeroPlus or any candidate. The DB and file sizes were not measured.
- The XaeroPlus 2.37.3 code on the default branch was read only through its commit diff (8 files, +50/-6).
- CurseForge: the counts are WebFetch summaries, not the API (Cloudflare). Map Link, World Synchronized, World Border and MapSyncer had no CurseForge page or count; the Map Regions and Zoomout CurseForge counts are WebFetch summaries.
- GitHub API refused for the repositories in this session (HTTP 403). Issue counts and dates come from WebFetch of the issue pages; closed issues were mostly not read.
- Whether XaeroPlus's map write and read hooks change the chunk re-read recorded in `.claude/refs/issues.md` line 478 (`update_chunks`, unverified): not checked.
- The XaeroPlus open issues beyond the nine read (21 open in total), issue #337 in full, and the source of its chunk-load limit.
- Other border add-ons named in the World Border profile (Shuu's Xaero Map World Border, Xaero Border View, Shrinkin Zone) were not profiled: they are not in the candidate list.
- The native Waystones option of Minimap 26.6.0 (its gate and its default in the pack) was not decompiled.
- Xaero's Minimap 26.6.0 Fair-Play edition was excluded from the candidates as a replacement, not an addon; its effect on the candidates was not checked.

## 9. Stale statements in the records (reported, not edited)

- `.claude/refs/notes.md` line 162 and `.claude/refs/issues.md` line 253 say Combined Arms hooks Xaero's `GuiMap`. Correct (Measured in the index).
- No record in `.claude/refs/` says that Jtrans hooks `GuiMap`. The index and `candidates.md` line 80 say Jtrans hooks `xaero.lib.client.gui.GuiUpdateAll` (Measured). The Zoomout profile quotes a notes entry for it that does not exist in the records, and the Multiplayer+ profile corrects the brief: the claim came from the brief, not from the records.
- No record mentions XaeroPlus or the Waystones integration of Minimap 26.6.0. No stale statement found.
- `candidates.md` line 87 said XaeroPlus has a Waystones integration. Corrected in this run (the line now says XaeroPlus has none). The XaeroPlus, Waystones-compatibility and Waystones-x-Xaero's profiles agree.

## 10. Files

- This file: `/home/user/ohm/.claude/refs/comparisons/xaeroplus/comparison.md`.
- Edited: `/home/user/ohm/.claude/refs/comparisons/xaeroplus/candidates.md` (line 87 only).
- Scan output made in this run: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/overlap-synth/` (XaeroPlus against each candidate's scan).
- Not edited: `index.md`, `notes.md`, `issues.md`, `settings.md`, `pack.toml`, `mods/`, `config/` and every other record.

Decision: pending (user).
