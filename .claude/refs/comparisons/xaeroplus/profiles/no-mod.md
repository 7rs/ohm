# Profile: no mod (config only)

Topic: xaeroplus. Date: 2026-12-07. Written by mod-profiler for the candidate "no mod" (slug `no-mod`).
Scope: keep Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0 as installed, with shipped config only. No jar of this candidate exists. This profile states what the installed Xaero options already cover, what the pack leaves at default, what shipped config can change, and what no config can do. It does not compare candidates and does not recommend.

Stopper: none. The two installed jars are Forge 1.20.1 builds by their `mods.toml` and their hashes match the metafiles (see Release).

Label key: Measured = run or counted by a tool; Measured by reading = read from a jar's class, lang or config file, or from source; Claimed = author's text; inference = my reasoning from the above.

## 1. Identity

- Kind: no mod (config only). Candidate of the topic, not a file.
- Installed instead, two mods with the pack's metafiles:
  - Xaero's Minimap, slug `xaeros-minimap`, Modrinth project `1bokaNcj` (https://modrinth.com/mod/xaeros-minimap), CurseForge https://www.curseforge.com/minecraft/mc-mods/xaeros-minimap, site https://chocolateminecraft.com/minimap2.php, FTB Wiki https://ftb.fandom.com/wiki/Xaero%27s_Minimap (the Sites and Links columns of `docs/modlist.md`).
  - Xaero's World Map, slug `xaeros-world-map`, Modrinth project `NcUtCpym` (https://modrinth.com/mod/xaeros-world-map), CurseForge https://www.curseforge.com/minecraft/mc-mods/xaeros-world-map, site https://chocolateminecraft.com/worldmap.php, FTB Wiki https://ftb.fandom.com/wiki/Xaero%27s_World_Map (`docs/modlist.md`).
- Repository: none public for either (the Mod List shows `-`; Claimed, not checked).

## 2. Release (the installed files)

- Xaero's Minimap: `xaerominimap-forge-1.20.1-26.6.0.jar`, Modrinth version `dB6E0CY9`. sha512 of the jar equals the `hash` of `mods/xaeros-minimap.pw.toml` (Measured). `mods.toml`: `loaderVersion = "[46, 48)"`, Forge `[46, 48)`, Minecraft `[1.20, 1.20.1]`, `modLoader = "javafml"` (Measured by reading). Optional `openpartiesandclaims [0.32.4,)` and `xaeroworldmap [1.44.0,)`; mandatory `xaerolib [1.0,)`, which the jar carries inside (`META-INF/jarjar/xaerolib-forge-1.20.1-1.7.3.jar`, Measured). Release type and date: not checked.
- Xaero's World Map: `xaeroworldmap-forge-1.20.1-1.47.0.jar`, Modrinth version `KtEupJvB`. sha512 equals `hash` of `mods/xaeros-world-map.pw.toml` (Measured). `mods.toml`: the same Forge and Minecraft ranges (Measured by reading). Optional `xaerominimap [26.4.0,)` and `xaerobetterpvp [26.4.0,)`; mandatory `xaerolib [1.0,)`, carried inside the jar (Measured). Release type and date: not checked.
- Both metafiles set `side = "both"`. The jars contain server code: the server builds and sends the rules packet (`xaero.common.events.CommonEvents` builds `ClientboundRulesPacket` from the server's enforced profile), so the server needs them too (Measured by reading; the pack's `both` is consistent with this).

## 3. Downloads and future

Not checked. This profile covers the shipped config of the two installed mods, not their maintenance.

## 4. Function

What the installed mods already do (Measured by reading the lang files and the option classes):

- Xaero's Minimap: an in-HUD minimap with an entity radar (categories, icons, names), waypoints in the minimap and in the world (in-world icons, distance text), deathpoints, sub-world/multiworld handling, cave mode (automatic and manual), slime chunks, chunk grid, light overlay, claims overlay (through Open Parties and Claims, optional, not installed), Waystones waypoints (`xaero/hud/compat/mods/SupportWaystones`, with the installed `waystones` mod), and teleport commands for waypoints.
- Xaero's World Map: a fullscreen map written from the chunks the client loads (`load_new_chunks`, `update_chunks`), with waypoints, cave mode, map teleport and cross-dimension teleport commands, dimension toggle (a button on the screen), tracked players, minimap radar on the map, PNG export, cursor coordinates, server chunk radius overlay, and a hop-to-coordinates field.
- Client side: both mods draw on the client. The server side sends the rules packet (section 5) and runs the same jars.

What no config of them does (Measured by reading the option lists and classes; the absence of a key is Measured, the cause is inference):

- No FPS cap for the minimap: neither option list has an fps, framerate or render-rate key (0 matches in `MinimapProfiledConfigOptions` and `WorldMapProfiledConfigOptions`).
- No highlight of new chunks, old chunks, portal chunks, lava columns, liquid new chunks, or old biomes, and no drawing tool: none of these terms is in either lang file or option list.
- No breadcrumbs, spawn-chunk or world-border overlay, 2b2t highways, map-art grid, beacons overlay, pearl waypoints, waypoint ETA, or Baritone or WorldTools link.
- No transparent WorldMap background, no transparent obsidian roof (the Ceiling of cave mode is a different thing), no "always overworld waypoints from the nether" switch.
- Xaero's "Further Zoom-out" and "Unlimited Zoom" are experimental (see the table below).

Where description and source disagree: none checked for this candidate (no author text of "no mod").

## 5. Defaults

Defaults are the values in the class `<clinit>` (`MinimapProfiledConfigOptions`, `WorldMapProfiledConfigOptions`, Measured by reading the bytecode). "Pack" is what `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` and `xaerohud.txt` ship now. The World Map profile is not shipped: its defaults apply.

Minimap (profile `default`):

| Key | Default | Pack | Note |
| --- | --- | --- | --- |
| `minimap_size` | 0 (Auto) | 120 | Size in pixels |
| `minimap_opacity` | 100 | 90 | |
| `minimap_zoom` | 1 | not shipped | |
| `minimap_further_zoomout` | false | not shipped | Lang: "Experimental! Not enabled by default due to potentially bad performance" |
| `minimap_safe_mode` | 0 | not shipped | CPU version of the renderer, not a rate limit |
| `display_minimap` | 1 | not shipped | Main switch |
| `display_radar` | 1 | not shipped | Entity radar |
| `radar_hide_invisible_entities` | 1 | not shipped | |
| `waypoints_on_minimap` / `waypoints_in_world` | 1 / 1 | not shipped | |
| `deathpoints` / `old_deathpoints` / `delete_reached_deathpoints` / `switch_auto_waypoints_on_death` | 1 / 1 / 1 / 1 | not shipped | |
| `tracked_players_on_minimap` / `tracked_players_in_world` | 1 / 1 | not shipped | Shows players whose location is shared (lang: "usually your party") |
| `hide_waypoint_coordinates` | 0 | not shipped | Coordinates shown |
| `minimap_cave_mode_allowed` | 1 | not shipped | |
| `minimap_auto_cave_mode` | 2 | not shipped | Meaning of the values not read |
| `minimap_cave_mode_depth` | 30 | not shipped | |
| `minimap_slime_chunks` | 0 | not shipped | Key unbound |
| `minimap_light_overlay_type` | 0 | not shipped | Key unbound |
| `minimap_chunk_grid` | -1 | not shipped | Meaning of -1 not read |
| `minimap_display_world_map_chunks` | 1 | not shipped | Minimap uses the chunks of the World Map |
| `minimap_display_redstone` / `minimap_display_flowers` / `minimap_display_stained_glass` | 1 / 1 / 1 | not shipped | |
| `hide_minimap_under_screen` / `hide_minimap_under_f3` | 1 / 1 | not shipped | |
| `discovered_waystone_waypoints` / `other_waystone_waypoints` | 1 / 1 | not shipped | Active with the installed `waystones` mod |
| `hide_world_names` | 1 | not shipped | "Hide IPs/World Names" |

Minimap key bindings (the Xaero `KeyMapping` registrations in `XMinimapKeyMappings` and `XMinimapControlsRegister`, read from the bytecode; Measured by reading). Code 89 is Y, 85 is U, 90 is Z, 66 is B, 334 is keypad +:

| Mapping | Default key | Pack | Key rule (`.claude/refs/notes.md` line 11) |
| --- | --- | --- | --- |
| `gui.xaero_minimap_settings` | Y | kept | Not restricted |
| `gui.xaero_waypoints_key` | U | kept | Not restricted |
| `gui.xaero_enlarge_map` | Z | unbound (`key_` line in `config/defaultoptions/extra/options.txt`) | Restricted: Z |
| `gui.xaero_new_waypoint` | B | unbound (`key_` line) | Restricted: B |
| `gui.xaero_instant_waypoint` (Quick Waypoint) | keypad + (334) | kept | Keypad left to the mods |
| Zoom in/out, toggle map, toggle waypoints, toggle slime chunks, toggle grid, toggle light overlay, toggle entity radar, reverse radar, manual cave mode, switch waypoint set, display all sets, tracked players, claims | unbound (-1) | unchanged | |

World Map key bindings (`xaero/map/controls/ControlsRegister`, Measured by reading): open map M (77), open settings `]` (93), quick confirm right Shift (344), world map server settings, zoom alternatives, toggle dimension, toggle tracked players and claims: unbound (-1). The pack does not change them. M, `]` and Right Shift are not in the list of restricted keys of the rule. Their conflicts with the other installed mods' defaults were not checked (see Not checked).

World Map (profile `default`, not shipped):

| Key | Default | Note |
| --- | --- | --- |
| `load_new_chunks` | 1 | Adds chunks to the non-world-save (multiplayer) maps |
| `update_chunks` | 1 | Updates chunks on the non-world-save maps. `.claude/refs/issues.md` line 478 (unverified): it re-reads chunks it already wrote |
| `display_coordinates` | 1 | Cursor coordinates |
| `display_server_chunk_radius` | false | Boolean: square overlay of the server render distance |
| `unlimited_zoom_in` / `unlimited_zoom_out` | false / false | Lang: "Not actually unlimited"; the out option is "Experimental" |
| `force_fast_map_writing` | false | Lang: "Bad for performance but good for mapping out servers at very high movement speeds" |
| `map_writing_distance` | -1 (Unlimited) | Range option |
| `map_teleport_allowed` | 1 | Right-click "Teleport Here" |
| `display_tracked_players` | 1 | |
| `display_minimap_radar` | 1 | |
| `cave_mode_allowed` | 1 | |
| `auto_cave_mode` | -1 | |
| `display_opac_claims` | 1 | Needs Open Parties and Claims (not installed) |
| `skip_world_render` | 1 | |
| `detect_ambiguous_y` | 1 | |

Per-world server options (`RootConfig`, Measured by reading): `teleportationEnabled` true, `usingDefaultTeleportCommand` true, `ignoreHeightmaps` false, `ignoreServerLevelId` false, `usingMultiworldDetection` false. Lang: "Once disabled, it can be enabled back only through the config file!" for teleportation.

Teleport formats (Measured by reading): waypoint `/tp @s {x} {y} {z}` (rotation variant `/tp @s {x} {y} {z} {yaw} ~`); map `/tp @s {x} {y} {z}`; map cross-dimension `/execute as @s in {d} run tp {x} {y} {z}`; player `/tp @s {name}`. All need cheats or operator rights on the server.

Server rules (Measured by reading `CommonEvents` and `ClientboundRulesPacket`): the server sends `allowCaveModeOnServer`, `allowNetherCaveModeOnServer` and `allowRadarOnServer`, computed from the server's enforced profile. A server can therefore turn the radar and the cave modes off for the client. Which config file the server reads was not located.

Is the main feature on by default? Yes for both mods (display, radar, waypoints, deathpoints, cave mode, World Map writing). The pack does not change any of these.

## 6. Dependencies and side

- Xaero's Minimap: `xaerolib` (carried inside the jar). Optional: Open Parties and Claims (not installed), Xaero's World Map (installed, 1.47.0 is in range `[1.44.0,)`).
- Xaero's World Map: `xaerolib` (carried inside). Optional: Xaero's Minimap (installed, 26.6.0 in range `[26.4.0,)`), BetterPVP (not installed), Open Parties and Claims (not installed).
- Side: both, per the metafiles and the server code of the jars (see Release). No client-only marker in the `mods.toml`.
- The installed `waystones` mod enables the Waystones support of the minimap (inference from the class `SupportWaystones` and the option keys).

## 7. Conflicts with the installed mods

Mods with the same function that are installed: none found among the 196 installed jars by name or by function (the other Xaero-named addons are not installed; the work-directory names are other candidates, not installed mods).

Mixin scan (no jar, so no `mixin_scan.py` run for this candidate). The index `installed-mixins.tsv` (11,274 rows, 151 distinct jars with Mixin rows, 196 installed) holds these rows whose target class is a Xaero class (Measured):

- `create-1.20.1-6.0.8.jar`: 7 rows, `xaero.map.gui.GuiMap` (accessors `getCameraX`, `getCameraZ`, `getScale`, `getMapProcessor`; `Inject` into `render` by `XaeroFullscreenMapMixin`).
- `jtrans-1.9.1.jar`: 2 rows, `xaero.lib.client.gui.GuiUpdateAll` (`ModifyArg` into `<init>`, the text of the update screen).
- `tacz-combined-arms/tacz_sewv-0.1.8.jar`: 20 rows, `xaero.map.gui.GuiMap` (`Inject` into `init`, `mapClicked`, `mouseClicked`, `mouseReleased`, `mouseScrolled`, `keyPressed`, `removed`, `render`, `getRightClickOptions`), `xaero.common.minimap.render.MinimapFBORenderer` (`loadFrameBuffer` TAIL), `xaero.hud.minimap.radar.render.element.RadarRenderer` (`renderElement`), `DropDownWidget` (accessor `scroll`). `.claude/refs/notes.md` line 162 records the optional Xaero's Minimap mixin config of Combined Arms.
- Hard conflicts (the same call hooked with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method) against the Xaero classes: 0. The 29 rows with a Xaero target are kinds `Inject` (14), `CLASS` (9), `Accessor` (5) and `ModifyArg` (1); none is `Redirect`, `ModifyConstant` or `Overwrite` (Measured). The scan compares names as written.

## 8. Coverage of the XaeroPlus features by the installed mods

Column "Xaero option" is the option of the installed mods. "Shipped by config alone" means a key in a file of `config/` could set it. Facts: XaeroPlus defaults are read from `common/.../settings/Settings.java` at tag 2.37.2 (Measured by reading).

| XaeroPlus feature (XaeroPlus default) | Xaero option (default; pack) | Covered | Shipped by config alone |
| --- | --- | --- | --- |
| Minimap FPS Limiter (off, limit 60) | none | No | No: needs code |
| Minimap scaling factor, size multiplier (1, 1) | `minimap_size` (Auto; 120), `minimap_zoom` (1), `minimap_further_zoomout` (off, experimental) | Partly | Yes |
| Drawing tool (keybind off) | none | No | No |
| NewChunks highlighting, palette NewChunks (off) | none (`load_new_chunks` adds chunks, it does not highlight) | No | No |
| OldChunks highlighting (off) | none | No | No |
| Portal highlights, portal skip detection (off) | none | No | No |
| Transparent obsidian roof (off) | none | No | No |
| Transparent WorldMap background (off) | none | No | No |
| Show render distance (off) | `display_server_chunk_radius` (false) | Yes | Yes |
| Truly unlimited WorldMap zoom (off) | `unlimited_zoom_in`, `unlimited_zoom_out` (false, experimental) | Partly ("not actually unlimited") | Yes |
| Dimension switching keys (off) | toggle-dimension button on the map (no key), `gui.xaero_toggle_dimension` unbound | Partly | Yes, through the keys (kept unbound) |
| Waypoint beacons (off), waypoint ETA (off), spawn point (off), pearl waypoints (off), breadcrumbs (off) | none | No | No |
| Disable waypoint sharing / receiving (off) | "Share" action only; no toggle found | No | No |
| Deathpoints render distance limit (off) | deathpoints on/off (1) | Partly | No (no distance option found) |
| Cross-dimension waypoint teleport format | `default_waypoint_teleport_format`, cross-dimension map format | Yes (same kind) | Yes (text) |
| Disable teleportation (off), teleport fail notifier (on) | `teleportationEnabled` (on, per world; "enable back only through the config file") | Partly | Partly (per-world file, location not read) |
| Prefer overworld waypoints (off) | none | No | No |
| Cross-dim cursor coordinates (off) | Cursor Coordinates on the map (`display_coordinates` 1), no cross-dimension option | Partly | Not read |
| Fast zip writes (on) | `force_fast_map_writing` (false) | Partly (a different option, not the same mechanism) | Yes |
| Region writes while dimension switched (off) | none (`map_writing_distance` limits distance, default unlimited) | No | Yes (distance only) |
| Disable Xaero internet access (off) | `allowInternetAccess` in the xaerolib defaults (true) | Partly | Not read (file location) |
| Always render player name / icon on radar (on) | radar categories: Names and Icons per category | Partly | Yes (per category) |
| Region grid (off) | chunk grid only (`minimap_chunk_grid` -1) | No (chunk, not region) | Not read |
| Show world border (off), spawn chunks (off), highways (off), lava columns (off), old biomes (off), map art grid (off), beacons overlay (off), Breadcrumbs (off) | none | No | No |
| Baritone goal and path sync (on), Baritone map keys (off), WorldTools highlights (on) | none; Baritone and WorldTools are not installed | No | No |
| Waystones (in the README) | `discovered_waystone_waypoints` (1) | Yes (with the installed `waystones`) | Yes |
| Slime chunks (not a XaeroPlus feature) | `minimap_slime_chunks` (0), key unbound | (Xaero only) | Yes |

Pack state: the pack ships only `minimap_size` 120, `minimap_opacity` 90, `profile_name` Default and the position of the minimap. All other keys above are at their defaults.

## 9. Options that could be changed by shipped config alone

These are client files of `config/` (the rule of `CLAUDE.md`: a client setting goes in `config/defaultoptions/extra/config/`; a file the mod writes before Default Options runs goes in `config/`). The pack's minimap profile is in `extra/`; its "Populated" line of the first-launch log was not read in this profile.

Settings that a shipped file could change (they exist in the jars; the effect was not run):

- Minimap: `minimap_further_zoomout` (experimental; the mod says it may cost performance), `minimap_zoom`, `minimap_size` (already 120).
- World Map: `unlimited_zoom_in`, `unlimited_zoom_out` (experimental), `display_server_chunk_radius` (a view option, no data), `force_fast_map_writing` (its own lang text says bad for performance), `map_writing_distance` (integer, -1 is unlimited), `update_chunks` and `load_new_chunks` (these change what is written to the map; `update_chunks` is the setting of `.claude/refs/issues.md` line 478).
- Information settings, see section 10 (a shipped file could turn them off).

Not changeable by a file of this pack: the server-side rules (`allowRadarOnServer`, cave rules) and the fair-play message (`fairPlayOnlyMessageReceived`), which the server sends.

## 10. Xaero options that restrict information or affect fairness in a hardcore setting

Read from the defaults above and the code paths (Measured by reading unless stated):

1. Entity radar (`display_radar` 1). The default categories show players, living mobs, and hostile mobs (the hostile category is displayed unless an old radar config says otherwise, in `EntityRadarDefaultCategories`). Entity number cap 100 per category. Invisible entities are hidden by `radar_hide_invisible_entities` 1. The radar shows what is loaded around the player, so it reveals mobs through walls within the loaded range (inference). The server can switch it off (`allowRadarOnServer`) and the "No Entity Radar" effect does too. Forced fair play (a server message) returns early in `RadarStateUpdater` and turns the radar off.
2. Tracked players (`tracked_players_on_minimap` 1, `tracked_players_in_world` 1, `display_tracked_players` 1). Lang: "players whose locations are shared with you in one way or another (usually your party)". With no sharing mod or server feature, nothing is shown (inference). With a party or claims mod that shares positions, they show through walls.
3. Waypoint and deathpoint coordinates: `hide_waypoint_coordinates` 0, so waypoint coordinates are shown; the waypoint teleport is on (`teleportationEnabled` true per world). Teleport commands are `/tp` and need cheats or operator rights; the server decides.
4. Map teleport: `map_teleport_allowed` 1 ("Teleport Here" on right-click on the World Map), the player teleport `/tp @s {name}`. Same condition.
5. Coordinates: the World Map cursor coordinates `display_coordinates` 1; the minimap info display (coordinates, light level, chunk coordinates, overworld coordinates) is a configurable list, whose default content was not read.
6. Light level: the light overlay shows light levels in the map area; the key is unbound and the type default is 0 (off). Light level information shows where mobs can spawn (inference).
7. Slime chunks: `minimap_slime_chunks` 0 (off), key unbound.
8. Cave mode: `minimap_cave_mode_allowed` 1 and `cave_mode_allowed` 1; automatic cave mode on the minimap (2) and the World Map (-1). Cave mode draws underground terrain that the client has loaded; it does not draw terrain the client has not loaded (inference from the chunk-based writing).
9. Map record: the World Map writes every chunk the client loads (`load_new_chunks` 1). Multiplayer maps are "non-world-save maps" (lang text): they are stored apart from the world save. Whether they survive a server world reset or a player death was not read (inference: a separate folder, not checked).
10. Deathpoints: `deathpoints` 1, `old_deathpoints` 1, `switch_auto_waypoints_on_death` 1 (an auto sub-world waypoint is created on death). The marker shows the death location.
11. Waypoint sharing: a player can share a location or a waypoint in the chat (manual). Received waypoints show a chat message.
12. Hide world names: `hide_world_names` 1 hides IPs and world names in the folder list (the server address is kept out of the UI).
13. Fair play: the Fair-Play build of the minimap and the "Fair Play for Xaero's Maps" server mod are candidates of this topic, not installed (`.claude/refs/comparisons/xaeroplus/candidates.md`). Xaero's Map Server Utils (candidate row 17) is not installed.

## 11. Issues

Negative points recorded for the installed mods in this pack (`.claude/refs/`):

- Heavy: World Map re-reads chunks it already wrote (`update_chunks` true). `.claude/refs/issues.md` line 478, `unverified`.
- Compatibility: Combined Arms (tacz-combined-arms) adds optional Xaero's Minimap and World Map mixins and hooks `GuiMap` and `RadarRenderer` (installed; the index rows above). `.claude/refs/notes.md` line 162. No conflict with a hard hook (section 7).
- Create's Xaero compat mixins hook `GuiMap` (accessors and a render inject). No hard hook (section 7).

Not read: the issue tracker and reviews of Xaero's Minimap and World Map (no candidate-specific issue list for "no mod").

## 12. Checks

Func ~ (option names, defaults and the XaeroPlus settings read from the jars and the 2.37.2 source; no option was run in game) | Future – (installed mods not checked) | DL – | Build ✓ (installed jars: sha512 match the metafiles; `mods.toml` read; not run in game) | Conf ✓ (the index was read for the 196 installed jars: 151 jars with Mixin rows, 0 hard conflicts with Xaero's classes; no jar of this candidate to scan)

## 13. Not checked

- The Xaero in-game behaviour of each option (none was run). Every "Covered" is a name and a default, not a test.
- The minimap's first-launch log: whether Default Options wrote `Populated` for `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (the rule in `CLAUDE.md` asks for it).
- The meaning of `minimap_auto_cave_mode` values, `minimap_chunk_grid` -1, `minimap_shape`, `display_server_chunk_radius` (boolean: read), the minimap info display default, and the Xaero per-world config file path (`RootConfig` is read, its file was not located).
- The key defaults of Y, U, M, `]`, right Shift and keypad + against the other installed mods' defaults (only the rule's restricted keys were checked).
- Whether XaeroPlus's fast zip writes and Xaero's `force_fast_map_writing` change the same code path (not read in the XaeroPlus source beyond the setting name).
- The claim of XaeroPlus's README that the FPS limiter gives 1.5 to 3 times the FPS: Claimed, not measured.
- The XaeroPlus source used is the clone at tag 2.37.2 that is in the caller's scratch directory; the Forge jar of XaeroPlus was not read for this profile. The 1.20.1 Forge release of 2.37.2 (date 2026-10-25) is in the caller's Modrinth data (`versions_1201.json`, Claimed).
- The server-side config file of the rules packet and the Xaero's Map Server Utils (not installed).
- Whether a non-world-save multiplayer map survives a server world reset or a player death (folder logic not read).
- The rate of the minimap render (no option exists; no measurement).
