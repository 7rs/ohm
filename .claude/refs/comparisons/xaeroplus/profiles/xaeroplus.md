# XaeroPlus: profile

Topic: `xaeroplus`. Candidate: XaeroPlus 2.37.2 (slug `xaeroplus`), date 2026-12-07. Facts only: no ranking, no recommendation.

Stopper: none. The 2.37.2 Forge 1.20.1 jar carries only `META-INF/mods.toml` with a Forge range that holds for Forge 47.4.28 (Measured by reading). It was not run in the game.

Labels: [Measured] = a tool or hash gave it; [Read] = read in the source at tag 2.37.2 or in the jar; [Claimed] = the author's text (README, Modrinth, issue replies); [inference] = my reasoning from what was read.

Work files (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/` (`jar-2.37.2/xp.jar`, `jar-2.37.2/scan.tsv`, `jar-2.37.2/overlap.md`, `src/repo` = clone of tag 2.37.2 at `693f03a`, `src/head` = clone of the default branch at `35171ed`).

## 1. Identity

- Name: XaeroPlus (`displayName` in `mods.toml`). Slug `xaeroplus`. Kind: mod, client-only addon of Xaero's World Map and Xaero's Minimap.
- Modrinth: https://modrinth.com/mod/xaeroplus (project id `EnPUzSTg`). [Measured] Project JSON read 2026-12-07.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeroplus (candidates.md reports the page loaded; not rechecked here).
- Repository: https://github.com/rfresh2/XaeroPlus, default branch `1.20.1`. [Measured] The Modrinth record gives MIT. Author in `mods.toml`: rfresh2. README: "not affiliated or endorsed by xaero96" [Read].
- Official site: none found. Wiki: none (`wiki_url` null on Modrinth; the repository has no wiki link in its README) [Measured].
- Community: Discord https://discord.gg/nJZrSaRKtb, named in the Modrinth record and the README as the place for reports [Claimed].
- Issue tracker: https://github.com/rfresh2/XaeroPlus/issues.
- Modrinth categories: adventure, transportation, utility [Measured].

## 2. Release

- Newest 1.20.1 Forge file on Modrinth: version `2.37.2+forge-1.20.1` (version id `8Ge2TtjV`), release, published 2026-10-25 17:58 UTC.
- File: `XaeroPlus-2.37.2+forge-1.20.1-WM1.47.0-MM26.6.0.jar`, 8,772,590 bytes.
- sha1 `edfe7e11e661a513a25ac60a7bdb517a3cdea879`. sha512 `9bc1ba6fafd92019d81363168edfe1f7bf19938d318398f5afc6ca8b836e83b02419524a53d99964c1c82123f647ce2737fba88c6d5f15944aeb79e97a8daf48`. [Measured] Both match the downloaded jar and the Modrinth record.
- Metadata in the jar [Read]: only `META-INF/mods.toml` (no `fabric.mod.json`, `quilt.mod.json` or `neoforge.mods.toml`). `modLoader = "javafml"`, `loaderVersion = "[47,)"`, dependency `minecraft` `[1.20,)`, dependency `forge` `[47,)`. Forge 47.4.28 is in range.
- Modrinth lists this file for `forge` and `neoforge` [Measured]. The jar is a Forge build only [Read].
- Mixin configs in the jar [Read]: `xaeroplus.mixins.json` (client, `JAVA_17`, `required: true`, 67 classes), `xaeroplus-forge.mixins.json` (one class, `MixinCommandSourceStack`), `xaeroplus-asmworkaround.mixins.json` (plugin `GuiMapAsmWorkaroundMixinPlugin`, no classes). Jar-in-jar: `mixinextras-forge-0.5.5.jar`.
- Note: the default branch carries a newer version that is not on Modrinth: `mod_version=2.37.3` at `35171ed` (2026-12-06) [Measured by reading `gradle.properties`]. The Modrinth list has 2.37.2 as its newest 1.20.1 Forge file.

## 3. Downloads and future

- Downloads, Modrinth: 12,569,220 (all files), read 2026-12-07 from the project JSON [Measured].
- Downloads, CurseForge: 24,788,486, read 2026-12-07 by the researcher through the page (candidates.md) [Claimed by that read; not rechecked here].
- Release activity, Modrinth 1.20.1 Forge files: 59 (2023), 48 (2024), 24 (2025), 43 (2026); 26 of them between 2026-06-11 and 2026-10-25 [Measured]. Newest 2.37.2 (2026-10-25); the project record was updated 2026-11-06 [Measured].
- Last commit, default branch: `35171ed` 2026-12-06 "bump version" [Measured with a shallow clone]. Commits after tag 2.37.2 (`693f03a`, 2026-10-23): `2d56452` "update sqlite" (sqlite-jdbc 3.53.4.0 to 3.54.1.0), `caa42ef` "update gradle", `35171ed` "bump version"; the code diff is 8 files, +50/-6, in the chunk highlight cache handlers, `PaletteNewChunks` (one line) and a new `XPLong2LongOpenHashMap` [Read]. These are not released.
- Other branches on the remote [Measured by `ls-remote`]: `1.19.2`, `1.19.4`, `1.20.1`, `1.20.2`, `1.20.4` and more. The author keeps one branch per Minecraft version.
- Issues: the GitHub API refused this session (HTTP 403, repository access not enabled), so no API counts. The issue pages were read with WebFetch. The sidebar shows 21 open issues [Measured]. Open issues seen (9 of 21): #356 Stronghold rings overlay (2026-11-15); #344 (no title, 2026-09-13); #337 limit chunk load distance for the world map (2026-08-21); #321 beacon overlay settings (2026-07-16); #317 Sodium options icon (2026-07-09); #312 waypoint package sharing (2026-06-25); #301 RGB colour picker for waypoints (2026-04-26); #296 1.21 build needs an older Minimap (2026-04-16); #190 Distant Horizons and waypoint beacons (2025-02-04). Twelve open issues were not seen.
- Direction, stated by the author: a client mod "particularly for use on anarchy servers like 2b2t" [Claimed, README and Modrinth]. In issue replies: Waystones sync was removed in 2.34.0 because Xaero's now has its own (#318, closed 2026-08-26) [Claimed]. Limiting chunk loading to a distance already exists in Xaero's multiplayer map format (#337) [Claimed].

## 4. Function

What it is: an add-on to Xaero's World Map 1.47.0 and Xaero's Minimap 26.6.0 that adds highlights, overlays, waypoint and teleport options, drawing tools and a few performance options [Read: `settings/Settings.java`, `module/ModuleManager.java`]. The mod description in `mods.toml` is "Xaero WorldMap / Minimap Extra Features".

How it works [Read]: it mixes into Xaero's classes (`xaero.map.*`, `xaero.hud.minimap.*`, `xaero.common.*`, `xaero.lib.*`) and into some vanilla classes (`Minecraft`, `Gui`, `LevelRenderer`, `ClientPacketListener`, `BedBlock`, `RespawnAnchorBlock`). Settings are read from `config/xaeroplus.txt` at start (`XaeroPlus.configFile`). The file is written only when a setting changes in the GUI or a toggle key is pressed (`SettingHooks.saveSettings` call sites). The Forge `RegisterKeyMappingsEvent` handler (`forge/.../XaeroPlusForgeClient.onRegisterKeyMappingsEvent`) calls `XaeroPlus.initializeSettings()` once, which loads the file, initializes every setting and enables the Drawing module. So the settings load and the toggle keys register in that one event [Read].

Category: map addon for Xaero's World Map and Minimap (highlights, overlays, waypoints, teleports, drawing, data-folder helpers).

Settings and modules [Read, 134 settings in `Settings.java`, 25 module classes]. Defaults are given in section 5. Grouped by where they appear:

- World map, main (29 settings): draw order; transparent world map background (off); fast zip writes (on); region writes while dimension switched (off); Baritone goal waypoint (on, inert without Baritone); spawn point waypoint (off); pearl waypoints (off); persist dimension switch (on); radar while dimension switched (on); transparent obsidian roof (off, with Y, darkening and snow sub-values); prefer overworld waypoints (off); truly unlimited zoom (off); null overworld dimension folder (on); data folder resolution mode (IP); nether cave fix (on); disable Xaero internet access (off); expanded setting entries (off); teleport fail notifier (on, delay 30 ticks); disable teleportation (off); waypoints list distance column (off); Sodium/Embeddium integration (on); world map UI additions (on, includes middle-click pan); waypoints list UI additions (on); atomic file move and replace (on); optimize region detection lookups (on).
- Chunk highlights (49 settings, each feature with colour, opacity and a disk flag): Palette NewChunks (off); OldChunks (off); portal highlights (off); lava columns (off); Old Biomes (off); NewChunks by liquid (off); WorldTools highlights (on, inert: WorldTools is not installed); portal skip detection (off); breadcrumbs (off). All disk flags (`Save/Load ... to Disk`) are on.
- Overlays (24): Baritone path (on, inert); 2b2t highways (off); show render distance (off); show world border (off); spawn chunks, player spawn chunks, redstone and outer chunks (off); map art grid (off); region grid and text (off); beacons overlay (off).
- Minimap: FPS limiter (off, limit 60); minimap scaling factor (1); size multiplier (1); render Z (0); always render player name on radar (on); always render player icon on radar (on); waypoint beacons (off); waypoint ETA (off); long waypoint initials (off); disable waypoint sharing (off); plain waypoint sharing (off); disable receiving waypoints (off); deathpoint render distance (off); disable waypoint set change tooltip (off); custom cross-dimension teleport format (off, default text `/execute as @s in {d} run tp {x} {y} {z}`).
- Keybindings (26, section 5).

Commands (client) [Read `commands/XPCommandManager.java`]: `/xaeroplus:dataDir` and `/xaeroDataDir`; `/xaeroplus:waypointDir` and `/xaeroWaypointDir`; `/xaeroplus:2b2tAtlasImport` and `/xaero2b2tAtlasImport` (fetches locations from `https://api.blackportal.cloud/api/locations` over HTTP, only when the player types the command); `/xaeroplus:clearDrawings`; `/xaeroplus:resetDrawOrder`; `/xaeroplus:clearSpawnPoints`; `/xaeroplus:clearPearls`.

Where the description and the source disagree:
- Waystones integration (README and the Modrinth text: "Syncs Waystones as temporary waypoints"): no `waystone` string in the source at 2.37.2 or in the jar [Measured]. Removed in 2.34.0 according to #318 [Claimed by the author].
- Baritone integration (README and Modrinth): code present, but it runs only when `BaritoneAPI` is on the classpath (`BaritoneHelper.isBaritonePresent`, `Class.forName`) [Read]. Baritone is not installed, so it is inert here.
- WorldTools integration (README): code present; the module returns at once when `WorldToolsHelper.isWorldToolsPresent()` is false [Read]. WorldTools is not installed, so it is inert here.
- "1.5-3x FPS by limiting the minimap framerate" (Modrinth video): the limiter exists (`minimapFpsLimiter`, off by default). The gain was not measured [Claimed].
- "Portals highlighting" and "OldChunks highlighting" (README): both exist, both off by default [Read].
- "Setting to always view and create waypoints in the Overworld when in Nether" (README): the setting is `Prefer Overworld Waypoints` (off) [Read].

Features that reveal information (relevant to a hardcore pack) [Read unless said]:
- Always-on radar change: `MixinRadarRenderer.forceEntityRadarRenderSettings` sets the radar's name and icon flags to true for every other `Player` entity after Xaero's own per-entity setup (`setupRenderForEntity` RETURN). Default on (both settings). It overrides Xaero's per-entity radar values for players [Read]. The radar's own default for player names and icons was not read (Xaero's source is not in the repository).
- Pearl waypoints (off): tracks thrown ender pearls (`ThrownEnderpearl`) in the loaded entities; the owner is shown only when the owner is also loaded (`Pearls.java` line 72 to 76) [Read]. Saved to `xaeroplus-pearls.json` in the world's map folder while on.
- Spawn point waypoint (off): records respawn points per world (`xaeroplus-respawn-points.json`) [Read].
- Portal highlights (off) and portal skip detection (off, "detects chunks where a portal could have been loaded", README [Claimed]): the detection code was not read in depth. Highlights are saved to disk only when on.
- OldChunks (off) and NewChunks by liquid (off): claimed to tell chunks generated in 1.12.2 or earlier, and newly generated chunks, from the chunk contents (README [Claimed]). Palette NewChunks (off) compares the palette order of chunk data sent before and after the server saves it (`PaletteNewChunks.java` comments, lines 116 to 166) [Read].
- Beacons overlay (off), spawn chunks (off), show render distance (off), show world border (off), 2b2t highways (off, a hard-coded data list) [Read for the gating]. Their mechanisms were not read in depth.
- Breadcrumbs (off): keeps the player's path in memory and on disk when on [Read for the gating].
- Teleports: the world map and waypoint teleports send chat strings through `ClientPacketListener.sendChat` (`MixinMapTeleporter`, `MixinWaypointTeleport`, `MixinPlayerTeleporter`) [Read]. A server accepts them only if the player may run those commands [inference].
- Atlas import (command only, see above): downloads third-party 2b2t locations into a waypoint set [Read].
- Server side: none. The mod is client-only and no packet channel or payload is registered in the source (grep of `ServerboundCustomPayload`, `sendToServer`, `FriendlyByteBuf`: only the teleport chat calls) [Measured by grep]. Server admins cannot turn its features off from the server. The server-side counterpart of Xaero's features is a separate candidate (Xaero's Map Server Utils, candidates.md row 17).
- Xaero's own network calls (version check, Patreon, world map internet) remain on, because `disableXaeroInternetAccess` is off [Read].
- Map persistence: the highlight databases and the drawing database keep data per world (section 4 below and section 5): a chunk seen once stays in the database after restart when the feature was on [Read; the schema has `x, z, foundTime`].

Memory and disk cost [Read unless said]:
- Disk, always on: the Drawing module is enabled at start (`XaeroPlus.initializeSettings`). On each world entered it opens `XaeroPlusDrawing.db` in `WorldMap.saveFolder/<worldId>/` and creates its tables if missing (`DrawingCache.handleWorldChange`, `DrawingDatabase.initializeDb`). One SQLite file per world. The file's size was not measured. [inference for the file creation on first entry.]
- Disk, only while a feature is on: each highlight feature has its own database `XaeroPlus<Feature>.db` (`SavableHighlightCacheInstance.setDiskCache`; events are registered only in `onEnable`). Chunk rows are `(x, z, foundTime)` per dimension (`ChunkHighlightDatabase`). A constant `MAX_HIGHLIGHTS_LIST = 25000` exists; its use was not read.
- Disk, per feature: `xaeroplus-pearls.json` (pearls), `xaeroplus-respawn-points.json` (spawn point).
- Memory: the highlight caches hold chunks in memory while a feature is on; the commit `1c77115` (2026-11-10, "shrink the chunk highlight cache after flushing chunks outside the window") suggests a windowed cache [Claimed by the commit title]. Memory was not measured.
- Map writes: several hooks change Xaero's map write and read path (`MapSaveLoad.saveRegion`, `LeveledRegion.saveCacheTextures`, `LayeredRegionManager.getLayer`, `MapProcessor.run`, `MapTileChunk.readCacheData`, `MapWriter`), some on by default (fast zip writes, atomic move and replace, optimize region detection). Effects were not measured.
- Rendering: the GuiMap render hooks are always installed; their bodies check settings each frame (for example the transparent background branch and the truly unlimited zoom branch). Overlay features add draws only when on [inference from the gating]. The FPS limiter swaps the main render target only when on (`MixinMinecraft.getMainRenderTarget`).
- Reported memory growth: #330 (RAM use rising by about 300 MB per map open in chunk-heavy areas, reporter's 7 GB session) was on 1.21.4 Fabric with XaeroPlus 2.35. The maintainer saw no leak and asked for a heap dump; closed as not planned on 2026-08-26 [Claimed by the issue text]. It does not cover this build.

## 5. Defaults

Main feature: the chunk highlights, overlays, pearl, spawn point, breadcrumbs, the FPS limiter and the radar changes are all off, except the forced radar names and icons (on). The default on-list is:
- null overworld dimension folder, fast zip writes, persist dimension switch, radar while dimension switched, nether cave fix, teleport fail notifier (30 ticks), Sodium/Embeddium integration (adds an "XaeroPlus" page to Embeddium's options), world map UI additions, waypoints list UI additions, atomic file move and replace, optimize region detection lookups, always render player name and icon on the radar.
- Disk flags of the highlight features (on, effective only with the feature on).
- Inert here (the mod is not installed): Baritone goal waypoint, Baritone path sync, WorldTools highlights.

Keybindings: 26 toggles and actions, all registered with `new KeyMapping(translationKey, -1, "XaeroPlus")` (`BooleanSetting.java` line 74), so every one is unbound by default [Read]. They are: switch to Nether, Overworld, End; switch waypoints to Nether, Overworld, End; WorldMap Baritone Goal Here, Baritone Path Here, Baritone Elytra Here; WorldMap Toggle Drawing; WorldMap Rotate Here; and the highlight and overlay toggles (Palette NewChunks, OldChunks, Portals, Lava Columns, Old Biomes, NewChunks, WorldTools highlights, PortalSkip detection, 2b2t Highways, Show Render Distance, Spawn Chunks, Player Spawn Chunks, Map Art Grid, Region Grid, Beacons Overlay).

Key rule (`.claude/refs/notes.md` line 11, `settings.md`): no XaeroPlus default key is bound, so the rule is met as shipped [Read]. Hard-coded keys that are not Controls entries [Read]:
- Ctrl+Z on the world map undoes the last drawing operation (`MixinGuiMap.keyPressed` RETURN, `Screen.hasControlDown() && code == GLFW_KEY_Z`). It is not rebindable and not in the Controls screen. The rule covers Z alone (Xaero's Z is `gui.xaero_enlarge_map`, not XaeroPlus).
- Escape while drawing stops the drawing, and Enter confirms the drawing text entry (`MixinGuiMap.panMouseButtonRelease`, branches on `drawing` and `drawTextEntryActive`, lines 952 and 958) [Read].
- Tab cycles the colour picker fields, with Shift for the reverse (`ColorPickerWidget` line 427) [Read]; it is active while the picker is open [inference from the class].
- Middle mouse button pans the world map (`onInputPress`, when world map UI additions is on).

Shipped config: none. `modpacks/ohm/config/` and `config/defaultoptions/extra/config/` hold no `xaeroplus.txt` [Measured in the pack]. The file is written only after a change, so a `config/defaultoptions/extra/config/xaeroplus.txt` would be copied by Default Options if the mod has not created it by then [inference; the order with the mod's own load was not read, so check the first-launch log for `Populated`].

Shipping a change: the key of each line is the setting name with the `[XP] ` prefix (`SETTING_PREFIX`), then `:` and the value, e.g. `[XP] Always Render Player Name:false` [Read `SettingHooks`, `BooleanSetting`]. Only the listed keys are changed on load [Read `loadXPSettingsFromFile`]. Note: a setting is not overwritten when its line is missing.

## 6. Dependencies and side

From `mods.toml` [Read] with the installed jars (`installed/xaeros-world-map`, `installed/xaeros-minimap`) [Measured]:
- `forge` `[47,)`, mandatory, side CLIENT: installed Forge 47.4.28. In range.
- `minecraft` `[1.20,)`, mandatory, side CLIENT: 1.20.1. In range.
- `xaeroworldmap` `[1.47.0]`, mandatory, exact, side CLIENT: installed Xaero's World Map 1.47.0 (`modId = "xaeroworldmap"`, version 1.47.0). In range.
- `xaerominimap` `[26.6.0]`, optional, ordering BEFORE, side CLIENT: installed Xaero's Minimap 26.6.0 (`modId = "xaerominimap"`). In range. Modrinth lists two required dependencies, which candidates.md names as the World Map and the Minimap; the jar marks the Minimap optional [Measured by comparing]. The source uses Minimap classes in about 20 mixins, and the mixin config is `required: true` [Read]. A missing Minimap would therefore fail the mixin config [inference, not run].
- `xaerobetterpvp` `[26.6.0]`, optional, side CLIENT: not installed (BetterPVP build of Xaero's Minimap). Not applicable.
- `worldtools` `[1.2.0,)`, optional, side CLIENT: not installed. The WorldTools features are inert.
- Modrinth dependency list (required: project ids `NcUtCpym` and `1bokaNcj`; optional: `FlFKBOIX`) [Measured]. candidates.md names them as Xaero's World Map and Minimap, and WorldTools. The mapping of ids to names was not re-read here.
- Xaero's World Map 1.47.0 itself needs `forge [46,48)`, `minecraft`, `xaerolib [1.0,)` (mandatory), and it carries `xaerolib-forge-1.20.1-1.7.3.jar` inside its own jar (`META-INF/jarjar`) [Measured in the installed jar]. So xaerolib is present through the World Map. XaeroPlus does not list xaerolib.
- The version pins are exact for the World Map (`[1.47.0]`) and the Minimap (`[26.6.0]`) in `mods.toml` [Read]. A newer Xaero's build needs a newer XaeroPlus build [inference from the exact range].

Side: `clientSideOnly = true` in `mods.toml`; every dependency entry is side CLIENT [Read]. Modrinth: client required, server unsupported [Measured]. The metafile of the pack would carry `side = "client"` (the project rule for client-only mods). Server: nothing to install.

## 7. Conflicts with the installed mods

### 7a. Same function, and options the installed mods already ship

- No installed mod adds XaeroPlus's features. The installed Xaero's World Map and Minimap are the host (required). The other installed mods that touch the map are: Create (`XaeroFullscreenMapMixin`, a Create feature that draws onto the full-screen map), TaCZ/Superb Warfare Combined Arms (`MixinGuiMap` and `MixinMinimapRadarHide`, overlays and a radar hide), Jtrans (`XaeroUpdateConstructorMixin` on `GuiUpdateAll`, translation of the GUI). None has the same function as XaeroPlus.
- Options that overlap with Xaero's own options (the feature is in both): the teleport options (XaeroPlus's `disableTeleportation` removes teleport right-click entries from the world map and waypoints, `MixinGuiMap` line 1161, `MixinWaypointReader`, `MixinRootConfig`), the radar name and icon (XaeroPlus forces them on, section 4), the waypoint sharing switches (XaeroPlus adds off-by-default switches), the zoom limit (`trulyUnlimitedWorldMapZoom`, off), the transparent background (off), and the dimension radar switch (on).
- Shipped Xaero options (`.claude/refs/settings.md`): `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (`profile_name`, `minimap_size = 120`, `minimap_opacity = 90`; the rest is Xaero's default) and `config/defaultoptions/extra/config/xaerohud.txt` (position). The World Map profile is not shipped. The pack ships no `xaeroplus.txt`, so every XaeroPlus value is its default.

### 7b. Mixin scan against `installed-mixins.tsv`

- Index: `installed-mixins.tsv`, 196 installed jars, 151 of them with Mixin rows, 11,274 rows [Measured by the researcher's scan].
- Candidate: `mixin_scan.py` read `xp.jar` and wrote 247 rows: 68 class rows and 179 method rows (100 Inject, 33 WrapOperation, 13 Redirect, 10 ModifyExpressionValue, 7 ModifyArg, 7 Accessor, 4 Overwrite, 3 WrapWithCondition, 2 Invoker) [Measured].
- `mixin_overlap.py` result: 11 same-method pairs, 0 hard-conflict candidates [Measured]. The pairs are all Inject: `GuiMap.getRightClickOptions` (TaCZ Combined Arms), `MinimapFBORenderer.loadFrameBuffer` (Combined Arms), `RadarRenderer.renderElement` (Combined Arms), `Gui.m_280421_` (Dynamic FPS), `Minecraft.m_91156_` (ImmediatelyFast), `LevelRenderer.m_109599_` (Entity Texture Features and Simply Swords).
- Hard rows (kind `Redirect`, `ModifyConstant` or `Overwrite`) of the candidate, with their targets [Measured]: 13 Redirect rows and 4 Overwrite rows, all on Xaero classes (not obfuscated, so the names as written are exact):
  - Overwrite: `xaero.map.CrashHandler.checkForCrashes`, `xaero.hud.minimap.Minimap.checkCrashes`, `xaero.map.world.MapWorld.getCurrentDimension`, `xaero.lib.client.gui.widget.online.WidgetLoadingHandler.loadWidget`.
  - Redirect: `GuiWaypoints.updateButtons`, `MinimapFBORenderer.renderChunksToFBO` (2), `MinimapRenderer.render`, `GuiSettings.m_7856_`, `MapProcessor.getLeafMapRegion`, `MapProcessor.run`, `MapSaveLoad.saveRegion`, `GuiMap.m_88315_` (2, see below), `SupportXaeroMinimap.waypointExists`, `LayeredRegionManager.getLayer`, `LeveledRegion.saveCacheTextures`.
  - The installed index holds 20 rows whose target is a `xaero.*` class: 14 Inject, 5 Accessor, 1 ModifyArg (Create 5, Jtrans 1, Combined Arms 14). None is Redirect, ModifyConstant or Overwrite, so the candidate's 17 hard rows have no hard partner [Measured by the scan of the target class names]. Installed rows of the other kinds on the same xaero classes: `GuiMap` (Combined Arms inject on `getRightClickOptions`, `init`, `mapClicked`, `mouseClicked`, `keyPressed`, `render` (3 TAIL injects)).
- By hand, because the scan compares names as written:
  - `GuiMap.render`: the jar writes it as `m_88315_` (the SRG name of `render(GuiGraphics, int, int, float)`, the same method that Create's `XaeroFullscreenMapMixin` and Combined Arms hook as `render`). XaeroPlus has 2 Redirects there (PUTFIELD of `cameraX` and `cameraZ`, ordinal 1, `MixinGuiMap` lines 441 and 446), and 10 other hooks (WrapOperation, ModifyArg, WrapWithCondition, Inject). Create's `Accessor` rows read `cameraX`, `cameraZ`, `scale` and `mapProcessor` from the same class. Create and Combined Arms have no Redirect or ModifyConstant on `render`. Not a hard conflict. The interaction of the two field writes with Create's full-screen overlay was not run [inference].
  - `LevelRenderer.renderLevel`: XaeroPlus injects into it (`MixinWorldRenderer`, INVOKE `checkPoseStack`). Installed Inject rows on `renderLevel`: Oculus (19 rows), Create's Flywheel (about 5) and others. The name difference (`m_109599_` in the jar, `renderLevel` in the other rows) hid these pairs from the scan. None is a Redirect, so not hard.
  - Embeddium's `Overwrite` rows on `LevelRenderer` (`m_109821_`, `m_109825_`, `m_172993_`, `m_194338_`, `m_109494_`, `m_109490_`, `m_109732_`, `m_109501_`, `m_202430_`) are not `m_109599_`. Not the same method [Measured by the names].
  - Oculus `Redirect` rows on `ShaderInstance.<init>` (2): XaeroPlus ships five core shader files under `assets/minecraft/shaders/core/xaeroplus/` (`custom_map`, `ellipses`, `highlights`, `lines`, `multi_color_highlights`) that a `ShaderInstance` loads. No mixin overlap. Behaviour with an Oculus shader pack was not run [inference].
  - Distant Horizons: no installed hook on any target of the candidate. DH's rows touch `LevelRenderer.renderClouds`, `renderChunkLayer`, `Minecraft.setInitialScreen`, `Minecraft.close` and others that the candidate does not use [Measured by the names].
  - Vanilla SRG names (`m_91156_`, `m_280421_`, `m_5771_`, `m_6773_`, `m_6227_`, and so on) in the candidate's rows are not resolved to Mojang names. Only Inject and Wrap rows touch them: no Redirect, ModifyConstant or Overwrite on a vanilla class [Measured by kind].
  - The mixin plugin `GuiMapAsmWorkaroundMixinPlugin` adds an ASM extension to the active Mixin transformer when `ClassWriter.setComputeLimits` exists (workaround for ASM 9.11 on the `GuiMap` render method) [Read]. Its interaction with other transformers was not run.
- Keys: no conflict. No installed mod binds a key that XaeroPlus uses, because XaeroPlus binds none by default.

## 8. Issues

Compatibility (issue numbers, URL pattern `https://github.com/rfresh2/XaeroPlus/issues/N`):
- #190 (open, 2025-02-04): Distant Horizons and waypoint beacons. The maintainer's reply: "i don't think is resolvable", because DH has no API to draw beacons at arbitrary depths in its LOD world [Claimed].
- #308 (closed as completed, 2026-06-12): DH "Full - Save Chunks" generator; the map shows every chunk DH generates. The maintainer declined to change how Xaero reads region files and suggested a separate Xaero map; the reporter moved to a newer DH nightly [Claimed].
- #189 (closed, 2025-01-21): DH "incompatibility" reported with an old XaeroPlus build; closed after an update [Claimed].
- #165 (closed, 2024-10-05): crash on zoom-out below 0.5x on 1.20.1 Forge. The reporter found it also without XaeroPlus and with six other mods; the maintainer closed it as a Xaero's-side problem [Claimed].
- #318 (closed, 2026-08-26): Waystones sync broken after an update; the feature was removed in 2.34.0 (Xaero's has it) [Claimed].
- #349 (closed, 2026-10-12, 1.21.5 Fabric): the minimap filled the screen; the cause was other mods (Lunar Client named). Not 1.20.1 [Claimed].
- #296 (open, 2026-04-16): the 1.21 build of XaeroPlus needs an older Minimap. Not this build.
- #211 (closed, 2025-04-03, 7 comments; not read): "Chocolate Edition not opening" with XaeroPlus and Xaero's World Map. The README names BetterPVP as a swap for Xaero's Minimap, and XaeroPlus has an optional `xaerobetterpvp` dependency; the link between this report and BetterPVP was not read.

Conflicting: none reported against an installed Forge mod in the issues read.

Bugs (closed unless marked):
- #345 (2026-10-07): "Disable Teleports" did not remove every teleport right-click option. The fix version was not read.
- #347 (2026-10-08): chunk highlighting did not persist after entering the Nether or switching dimensions.
- #315 (2026-06-30): crash when opening the world map (version not read).
- #300 (2026-06-08): IndexOutOfBounds in Modern UI text layout with Xaero's Minimap (version not read).
- #324 (2026-07-19): Minecraft did not start; #333 (2026-08-26): waypoint icon text out of bounds; #294, #304, #306: crash reports (not read in detail).

Heavy:
- #330 (closed as not planned, 2026-08-26): RAM growth on the World Map in chunk-heavy areas, on 1.21.4 Fabric with XaeroPlus 2.35 and Xaero's World Map 1.44.2. The maintainer saw no leak in testing [Claimed]. Not this build, not measured here.

Complicated: none found in the issues read.

Game balance:
- #337 (open, 2026-08-21): the reporter asks for a limit on how far the world map loads chunks and how many stay on the map (oldest removed), for immersion and modpack balance. The maintainer replied that the limit already exists for multiplayer worlds in Xaero's map, and a singleplayer player can switch Xaero's map to the multiplayer format [Claimed]. Relevant to a hardcore pack because it concerns how much terrain the map shows.

Note on `issues.md` line 478 (Xaero's World Map re-reads chunks it already wrote, `update_chunks` true, unverified): XaeroPlus hooks the map write and read path (section 4) and the candidate does not change `update_chunks`. Whether its hooks change that re-read was not checked [inference].

## 9. Checks

Func ✓ · Future ~ (9 of 21 open issues read, the API was refused; the last commit and the newer 2.37.3 code read) · DL MR+CF ~ (Modrinth read here; the CurseForge figure is the researcher's read, not rechecked) · Build ✓ (mods.toml, hash, Mixin configs read; not run) · Conf ✓ (196 installed jars, 151 Mixin jars, 0 hard conflicts; GuiMap.render and LevelRenderer.renderLevel checked by hand)

## 10. Not checked

- The game was not launched: no Forge load, no Embeddium page, no Oculus shader pack, no Create overlay on the full-screen map, no Combined Arms interplay, no DH. Every "interaction" above is from the names and code.
- No memory or disk measurement. The database and file sizes were not measured. The first-launch log was not checked for `Populated`.
- The default of Xaero's own radar player names and icons was not read (Xaero's source is not in the repository; only its jar).
- The mechanisms of Beacons, PortalSkip, OldChunks, Highways and SpawnChunks were not read beyond their gating and settings.
- The CurseForge downloads and file list were not rechecked here (the researcher's WebFetch, candidates.md).
- GitHub API refused (HTTP 403, repository access not enabled for this session): no stars, no API issue counts. The issue lists come from WebFetch of the issue pages: 25 of 171 results on one page and 9 of 21 open issues seen.
- The unreleased 2.37.3 code on the default branch was read only through its commit diff, not profiled as a release.
- The Modrinth dependency ids (`NcUtCpym`, `1bokaNcj`, `FlFKBOIX`) were not mapped to names by me.
- Open questions for the caller: none for the user. The candidate's Minimap dependency is `mandatory = false` in `mods.toml` but required on Modrinth. This was reported, not resolved.
