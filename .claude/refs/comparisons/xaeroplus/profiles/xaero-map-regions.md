# Profile: Xaero Map Regions (`xaero-map-regions`)

Topic: `xaeroplus` (row 10 of `candidates.md`). Date of the data: 2026-12-07. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaero-map-regions/` (jar, extracted classes, `javap` output, shallow clone `src/`, `scan.tsv`, `overlap.md`). Nothing was added, removed or updated in the pack.

Stopper: none. The 1.20.1 Forge file loads on Forge 1.20.1 by its `mods.toml` (Measured by reading). Not run in a game.

## 1. Identity

- Name: Xaero Regions (Modrinth title "Xaero Map Regions"; `displayName` in `mods.toml`: "Xaero Regions").
- Slug: `xaero-map-regions` (Modrinth), mod id `xaeroregions` (`mods.toml`).
- Kind: mod (Forge, client and server).
- Modrinth: https://modrinth.com/mod/xaero-map-regions (project id `1PguXp5G`, team owner `AxelEncore`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaero-map-regions (author `Axel_Encore`, license MIT). Measured (WebFetch).
- Repository: https://github.com/AxelEncore/Xaero-Regions. Listed on CurseForge only; Modrinth has no `source_url` (Measured, API and WebFetch). The repository is public and has one commit, see section 3.
- Author in `mods.toml`: `EncoreCraft` (Measured by reading the jar). Author on Modrinth and CurseForge: `AxelEncore` / `Axel_Encore` (Measured).
- Official site, wiki, docs: none found. Modrinth `wiki_url` and `discord_url` are null; no wiki or docs page was found (Measured, API). The Modrinth page links only its own tabs.
- Issue tracker: the CurseForge "Issues" link points to `legacy.curseforge.com/minecraft/mc-mods/xaero-map-regions/issues` (Measured, WebFetch, not loaded in full). GitHub Issues of the repository: none (Measured, WebFetch).

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth lists one, the only 1.20.1 version of the project):

- Version: 1.0.8 (`mod_version=1.0.8` in `version.properties` of the repository, Measured by reading).
- File: `xaeroregions-forge-1.20.1-1.0.8.jar`, 284,255 bytes.
- Date: 2026-07-20 10:53 UTC (Modrinth `date_published`, Measured, API). CurseForge shows July 20, 2026 and tags the file "Latest release" (Measured, WebFetch).
- Release type: release (Modrinth and CurseForge "R"; the CurseForge letter is not defined on the page).
- Hash: SHA-1 `c97d58346921251687d080e5f74dc7e7da334a47`. I downloaded the file from the Modrinth CDN and computed it: it matches the Modrinth hash (Measured).
- Loader: `forge` only (Modrinth `loaders`, and `META-INF/mods.toml` present, no `neoforge.mods.toml`: Measured by reading the jar). Minecraft: `game_versions` `1.20.1` (Modrinth); the 1.21 and 1.21.1 builds are NeoForge only (1.0.4 to 1.0.8 for NeoForge, Measured, API).
- `mods.toml` (Measured by reading the jar): `modLoader="kotlinforforge"`, `loaderVersion="[4.11,)"`, `license="MIT"`. Dependencies:
  - `forge` `[47.4.20,)` mandatory, side BOTH. Installed Forge 47.4.28: in range.
  - `minecraft` `[1.20.1,1.20.2)` mandatory, side BOTH. In range.
  - `kotlinforforge` `[4.11,)` mandatory, side BOTH. Installed Kotlin for Forge 4.12.0: in range.
  - `xaeroworldmap` `[1.44.2,)` mandatory, ordering AFTER, side CLIENT. Installed Xaero's World Map 1.47.0: in range.
  - `travelerstitles` `[1,)` optional, ordering AFTER, side CLIENT. Installed Traveler's Titles 4.0.2 (`travelerstitles` modId, version string `1.20-Forge-4.0.2`): in range (inference: the leading `1.20` satisfies `[1,)`; not run).
  - No `xaerolib` entry in the jar's `mods.toml` (Measured by reading). See section 6.
- Manifest: `MixinConfigs: xaeroregions.mixins.json` (Measured). Mixin config: `required: false`, `defaultRequire: 0`, `compatibilityLevel: JAVA_17`, one client mixin class `GuiMapMixin` (Measured by reading).
- Packaging: `pack.mcmeta` `pack_format` 15 (a resource pack part, Measured). Assets: three language files (`en_us`, `ru_ru`, `zh_cn`). No config file ships in the jar.

## 3. Downloads and future

Downloads:

- Modrinth: 9,119 (API `downloads`, read 2026-12-07). Followers 20.
- CurseForge: 17,008 ("17.0K" on the page, WebFetch, read 2026-12-07).

Last release and activity:

- Last release, any loader: 1.0.8 on 2026-07-20 (Modrinth; NeoForge 1.21.1 and Forge 1.20.1 on the same day). Earlier: 1.0.5 on 2026-07-20 (NeoForge), 1.0.4 and 1.0.3 on 2026-05-17, 1.0.2 on 2026-05-16 (NeoForge 1.21 and 1.21.1 only). Project `published` 2026-05-16; `updated` 2026-07-20 (Measured, API). Age of the 1.20.1 file at the date of this profile: about 4.5 months.
- Repository: one commit, `41338e3b50daa86d00cfcc7557ee42283441c92d`, committer date 2026-07-25 13:01 +03:00, message `first commit` (Measured, `git clone --depth 1` and `git log`; the GitHub page shows "1 Commit"). The history is a single squashed snapshot, so the earlier development is not visible. No tags and no releases on GitHub (Measured, `git ls-remote --tags`: no tag; WebFetch: Releases empty). 1 star, 0 watchers, 0 forks (WebFetch).
- Open and recent issues: none. The GitHub issue list is empty (`is:issue`, 0 results, WebFetch). The CurseForge issue tracker was not read (legacy page). No issue or review text was found on Modrinth (the Modrinth v2 API has no comment list).
- Direction stated by the author: none found. The repository has no README at its root (the clone lists none; WebFetch shows no README text). The Modrinth description does not state a roadmap. The repository's `build.gradle` and `gradle.properties` target NeoForge 1.21.1 (`minecraft_version=1.21.1`, `neo_version=21.1.220`), and the Forge 1.20.1 build is a separate folder `forge1201/` (Measured by reading the clone). So the 1.20.1 Forge build is a port of the main NeoForge code (Measured by reading the file layout; inference for the port wording).
- Source-to-jar match: the repository has no tag for 1.0.8, so the jar cannot be matched to a commit. The `forge1201/` `mods.toml` is the same as the jar's except the version placeholder `${mod_version}` (Measured by diff). The key codes and the defaults that are read in section 5 are the same in the clone and in the jar (Measured by reading both). The clone is dated 2026-07-25, five days after the jar: its code may differ from 1.0.8 outside the points checked.

## 4. Function

What it is for (Claimed, Modrinth description): named regions with boundaries, names and icons drawn on Xaero's World Map, stored on the server, for builds and servers.

What the code does (Measured by reading the jar, cross-checked against the clone):

- Region drawing on the World Map screen. Key codes are read from `RegionToolController.onKeyPressed` (see section 5). A region is a freeform polygon of points, with a name, an ARGB colour, an opacity, a category, and an icon. Icons are predefined pixel icons (`PredefinedPointIcons`) or PNG files that a player uploads (`IconUploadPayload`, `IconValidator`, `IconStorage`). The client folder for uploads is `.minecraft/xaeroregions/upload-icons` (lang file `xaeroregions.message.icon_folder`).
- Server side: regions are stored in `SavedData` (`RegionSavedData`, Measured by reading). Every mutation packet is checked on the server (`RegionMutationSecurity`, `RegionPermissions`). The server sends a full sync to the connected clients (`FullSyncPayload`).
- Permissions: `RegionPermissions.grant`: `canCreateRegions = operator || allowNonOperatorRegionCreation`; `canManageAllRegions = operator`. `operator` is `player.hasPermissions(operatorPermissionLevel)`, default level 2 (Measured by reading the jar and the clone). A non-operator can edit or delete only a region the player created, if non-operator creation is allowed (`canManage`).
- Point markers: `/region createpoint <player> <mode> <icon> <label> <x> <y> <z>`, modes `waitenter` and `waitcommand`, `/region delpoint`, `/region hide` and `/region visible` per player (Claimed, Modrinth; the command classes `RegionCommands` exist in the jar, the syntax was not run).
- Display: labels of fixed size, label hiding for tiny or overlapping labels, colour fill and outline without labels, a fade of 1.5 s for newly explored parts (Claimed, Modrinth). Fog of war through the explored data of Xaero's map: the mod reads `xaero.map.WorldMapSession` (string in the jar, Measured by reading the class constants) and `xaero.map.gui.GuiMap` through reflection and a Mixin (`XaeroFogVisibility`, `XaeroMapAccess`).
- Title on entering a region: its own title overlay, or Traveler's Titles through `TravelersTitleBridge` when `travelerstitles` is loaded (`ModList.get().isLoaded("travelerstitles")`, Measured by reading the clone). Traveler's Titles is installed in the pack, so the bridge would run here (inference, not run).
- Performance features (Claimed, Modrinth): visible-window culling, render distance cap, fog-of-war LOD, cached triangulation, merged chunk rectangles, batched fills. Not measured.

What it does not do or cannot do:

- It does not show regions on the minimap (Xaero's Minimap is not hooked; the jar's Mixin targets only `GuiMap`, Measured).
- It does not work without the client mod: players without it see no overlay (Claimed, Modrinth; the server sends the data to the clients that have the mod, inference from the registration of the payloads).
- It is not a key-mapping mod: no `KeyMapping` is registered (no `key.xaeroregions` entry in the lang file, no `KeyMapping` class reference in the jar, Measured).
- It draws only the map of the world that Xaero's World Map shows; it has no world border or claim logic.
- Not checked in game: whether the stated performance holds on a large map.

Category: client overlay and server data (regions, markers). Closest in the pack's context: none installed (Xaero's World Map is the base, not a region tool).

Description versus source (Measured):

- Modrinth says `R` opens the region drawing "when the player is an operator in creative mode". The code checks only the permission level (`RegionPermissions.grant`) and the server flag. No creative-mode check is in the jar or the clone. The same page says "Creative mode is not required." So the creative wording is not what the code does.
- Modrinth says `T` "edits the manageable region under the cursor, or opens the region manager when no region is under the cursor". The bytecode of `RegionToolController.onKeyPressed` matches: `T` calls `editRegionAtCursor(screen, false)` and opens the manager on a miss (Measured by reading the key branch, see section 5).
- SkinMC (through WebFetch) says the mod is tested with World Map 1.40.16 and XaeroLib 1.1.15, and Modrinth with World Map 1.44.2 or newer. The installed World Map is 1.47.0. Not tested by the author with 1.47.0 as far as the pages say (Claimed).

## 5. Defaults

Shipped defaults (Measured by reading the jar, `javap -c` of `ClientDisplaySettings`, `ClientDisplayOptions`, `RegionServerConfig`, `RegionPermissionPolicy`, and the same values in the clone):

Client (`config/xaeroregions-client.properties`, written by the mod on save; the file is not in the pack):

| Key | Default | Note |
| --- | --- | --- |
| `showRegionNames` | true | fallback when the key is missing or invalid |
| `showRegionIcons` | true | |
| `declutterMarkers` | true | |
| `maxRenderDistanceBlocks` | 8192 | clamped to 0 to 1000000 |
| `minRegionMarkerSizePixels` | 10 | clamped to 0 to 128 |

Server (`config/xaeroregions-server.properties`, created at load when missing, Measured by reading `RegionServerConfig`):

| Key | Default | Note |
| --- | --- | --- |
| `operatorPermissionLevel` | 2 | clamped to 0 to 4 |
| `allowNonOperatorRegionCreation` | false | only operators create regions |

So the main feature (drawing regions) is on, but only operators can create regions by default. Non-operators get no create right. Operators manage all regions. Whether the features are on or off is decided by the server file for creation.

Keys (Measured by reading `RegionToolController.onKeyPressed` in the jar, and the same key codes in `forge1201/.../RegionToolController.kt` of the clone). They are Forge `ScreenEvent.KeyPressed` handlers, active only when the Xaero map screen is open (`XaeroMapAccess.isMapScreen`), not `KeyMapping`s:

| Key (GLFW code) | Function, while the Xaero map is open | Condition |
| --- | --- | --- |
| R (82) | start a region selection | `canCreate()` (server permission and a player) |
| Shift+R (82 with shift) | open the region manager | `canCreate()` and shift down |
| P (80) | add a point while selecting | selecting; also middle mouse click |
| Enter (257) and keypad Enter (335) | finish the polygon, open the editor | selecting |
| E (69) | edit the region under the cursor | `canCreate()` |
| T (84) | edit the region under the cursor, or open the manager | `canCreate()` |
| Backspace (259) and Delete (261) | remove the last point | selecting |
| Esc (256) | cancel the selection | selecting |

Against the key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50-53):

- None of these keys is a `KeyMapping`. `keybindings.txt`, `options.txt` (`key_` lines) and Key Binding Patch cannot see or change them (Measured by reading: no `KeyMapping` class reference, no `key.` entry). They keep their hard-coded keys.
- R is one of the keys the rule reserves for the reload keys of TACZ and Superb Warfare. Here R acts only while the Xaero map screen is open, and only with the create permission. The rule's wording is about keys that fire in the game, not on a screen. Inference: a reload does not fire while a Xaero map screen is open, so the rule is not broken in play. Not tested in game.
- E and T are not in the rule's restricted lists (Z, X, C, V, G, B, Tab, left Alt). Their use is limited to the map screen and to the create permission, so they match the "a screen only" type of key the rule allows for those keys. Not in the rule's list, so no action needed on the rule's terms (inference).
- The function keys, number keys and Shift+number are not used.
- The mod's keys are set by the code, not by the pack: no shipped change is needed to keep them.

Config files shipped by the pack: none. The mod writes `config/xaeroregions-client.properties` when the display settings are saved and `config/xaeroregions-server.properties` at server load. Per the CLAUDE.md rule, a client file under `config/defaultoptions/extra/config/` would only be read if the file does not exist when Default Options runs; the mod does not create the client file at start-up (it is written on save), so the rule's timing concern does not apply here (inference from `ClientDisplaySettings.ensureLoaded` and `save`).

## 6. Dependencies and side

| Dependency | Source | Required? | Installed? | In range? | Side (mods.toml) |
| --- | --- | --- | --- | --- | --- |
| Forge | jar | yes | 47.4.28 | `[47.4.20,)` yes | BOTH |
| Minecraft | jar | yes | 1.20.1 | `[1.20.1,1.20.2)` yes | BOTH |
| Kotlin for Forge | jar (`kotlinforforge`) and Modrinth (`kotlin-for-forge`) | yes | 4.12.0 | `[4.11,)` yes | BOTH |
| Xaero's World Map | jar (`xaeroworldmap`) and Modrinth (`xaeros-world-map`) | yes | 1.47.0 | `[1.44.2,)` yes | CLIENT |
| Traveler's Titles | jar (optional), Modrinth (optional) | no | 4.0.2 | `[1,)` yes (inference) | CLIENT |
| XaeroLib | Modrinth only (`xaerolib`, required) | not in the jar's `mods.toml` | see below | see below | - |

XaeroLib (Measured unless marked):

- What it is: "Library containing shared code for Xaero's Minimap and World Map" (Modrinth description, Claimed). Modrinth project `ZaQIxZKn`, license `LicenseRef-All-Rights-Reserved`, client required, server optional, loader `forge`, downloads 614,840 (API, read 2026-12-07), team `bDnyauSJ`.
- The candidate's Modrinth 1.20.1 file lists it as required. The candidate's jar does not use it: no reference to `xaero.lib` in any class, the Mixin config, or the `mods.toml` (Measured by reading the jar).
- The XaeroLib project on Modrinth has no 1.20.1 file. Its 15 versions are for Minecraft 1.12.2 and 1.16.5 only (Modrinth API read 2026-12-07). A packwiz install of it for 1.20.1 from Modrinth is therefore not possible.
- The installed Xaero's World Map 1.47.0 declares `xaerolib` as mandatory `[1.0,)` (its `mods.toml`) and carries XaeroLib `1.7.3` inside its jar (`META-INF/jarjar/xaerolib-forge-1.20.1-1.7.3.jar`, compressed 491,741 bytes). Xaero's Minimap 26.6.0 carries the same copy (Measured by reading). So the library is already in the pack, through the installed World Map and Minimap. No new install is needed for this candidate to load (inference from the jar-in-jar data, not run).
- Cost: about 0.5 MB compressed, nested in two installed jars (World Map and Minimap). A separate metafile would be a second copy of the same library. Not checked whether Forge loads a duplicate.

Side (Measured by reading `mods.toml` and the class sets):

- The mod is needed on the client and on the server: the dependencies `forge`, `minecraft` and `kotlinforforge` are BOTH. The jar has server classes (`RegionServerEvents`, `RegionNetwork`, `RegionCommands`, `RegionSavedData`) and client classes (`client.*`). So `side = "both"` is right for the metafile (matches Modrinth `client_side` and `server_side` both required).
- The World Map is CLIENT only for this mod, so a server does not need Xaero's World Map for this mod to load (Measured by reading `mods.toml`).
- Server install: Kotlin for Forge and this mod, from the pack's `both` metafiles. The server does not need Xaero's World Map (CLIENT side).

Dependencies of this mod that the pack has to add (the researcher decides):

- None for loading on Forge 1.20.1, as far as the jar says. The Modrinth `xaerolib` entry is not needed by the jar (see above).
- `packwiz modrinth add` would add the Modrinth `xaerolib` entry as a dependency. Its 1.20.1 file does not exist, so the add would fail or pick another version. Not tested (inference from the API result).

## 7. Conflicts with the installed mods

Installed jars scanned: 196 (`installed/`). The Mixin index (`installed-mixins.tsv`) holds 151 of them with Mixin rows (11,274 rows) (`mixin_scan.log`, Measured).

Mixin scan of the candidate (`mixin_scan.py` on the jar, `scan.tsv`; `mixin_overlap.py` against the index, `overlap.md`):

- Mixin config `xaeroregions.mixins.json`, mixin class `com.example.xaeroregions.client.mixin.GuiMapMixin`, target `xaero.map.gui.GuiMap` (the target is a string in `@Mixin`, read by the scanner).
- Injectors (5, all `@Inject`, no `@Redirect`, no `@ModifyConstant`, no `@Overwrite`, no Accessor or Invoker):
  - `mouseClicked` at HEAD, `cancellable=true`
  - `mouseReleased` at HEAD, `cancellable=true`
  - `mouseScrolled` at HEAD, `cancellable=true`
  - `render` at TAIL
  - `removed` at HEAD
- Hard-conflict rows: 0 (the overlap tool reports `hard-conflict candidates: 0` for 8 same-method pairs).

Same-method pairs with installed Mixins (`overlap.md`, all "no" for hard):

| Target | Method | Installed mod (kind) |
| --- | --- | --- |
| GuiMap | mouseClicked | tacz-combined-arms (Inject) |
| GuiMap | mouseReleased | tacz-combined-arms (Inject) |
| GuiMap | mouseScrolled | tacz-combined-arms (Inject) |
| GuiMap | render | create (Inject, `XaeroFullscreenMapMixin`, an INVOKE on `blit`), tacz-combined-arms (Inject) |
| GuiMap | removed | tacz-combined-arms (Inject) |

Not a hard conflict, but worth knowing (Measured by reading both jars, not run):

- Combined Arms (`tacz_sewv-0.1.8.jar`, `com.neoalive.tacz_sewv.mixin.client.MixinGuiMap`) also injects at HEAD into `mouseClicked` with `cancellable=true`, and into `mouseReleased` and `mouseScrolled`, and into `mapClicked`. Both mods can cancel the same click. Which one runs first, and whether the second still runs after a cancel, depends on Mixin's order of the injectors, which is not checked here. A click inside the map that Combined Arms and the region tool both want could go to one of them. Not tested in game.
- Create's `XaeroFullscreenMapMixin` injects into `GuiMap.render` at an INVOKE point, not at the TAIL that the candidate uses. No hard conflict.
- Jtrans (`jtrans-1.9.1.jar`) hooks `xaero.lib.client.gui.GuiUpdateAll`, a XaeroLib class, not `GuiMap` (Measured, `installed-mixins.tsv`). No overlap with this candidate.

Same function as an installed mod: none. The pack has Xaero's World Map and Xaero's Minimap, neither with region or named-area drawing. Waystones and the Xaero's maps are not region tools (Measured by reading the installed index and the metafiles, inference from their names). No option of an installed mod does the same job (the Xaero's World Map 1.47.0 has no region feature in the jar; not read in full).

Entries of `.claude/refs/notes.md` and `.claude/refs/issues.md` that touch this mod: none found for "Regions" (grep in the notes for `xaero` gave the Combined Arms entry at notes line 162 and the Traveler's Titles entry at line 266).

Coupling with the installed Xaero's World Map 1.47.0: the candidate's Modrinth and SkinMC tests are for 1.40.16 and 1.44.2. The World Map's internal names (`GuiMap` methods, `WorldMapSession`) are used by reflection and by the Mixin. The mixin config has `defaultRequire: 0`, so a missed target is not fatal to the game (Measured from the config; the Mixin behaviour is inference). A Xaero update that renames these methods would silently drop the injections. Not checked in game.

## 8. Issues

No issue is recorded in any tracker that was read (GitHub: 0 issues, WebFetch; Modrinth: no comment API). Negative points that were found:

- compatibility: the stated tests are with World Map 1.44.2 (Modrinth) and 1.40.16 (SkinMC). The installed 1.47.0 is newer than both and is not stated as tested (Claimed, both pages). Reflection and a Mixin into `xaero.map.gui.GuiMap` depend on Xaero's internal names (Measured by reading).
- conflicting: the cancellable click injections on `GuiMap` overlap with Combined Arms (section 7). Not tested in game.
- bugs: none recorded. The clone holds an author's `analysis/` folder with a run log (`runClient-final-last-50.log`); it was not read, so any crash it shows is not known.
- heavy: the author states performance features for large maps (Claimed, Modrinth); no measurement was made. The render path does triangulation and chunk culling each frame (Measured by reading the class names; cost not measured).
- complicated: the install needs Kotlin for Forge and Xaero's World Map on the client, and Kotlin for Forge on the server (Claimed, Modrinth). The 1.20.1 metadata of the listing names XaeroLib as a requirement, which the jar does not use and which has no 1.20.1 file (section 6).
- game balance: operators create regions by default; non-operators need `allowNonOperatorRegionCreation=true` in `config/xaeroregions-server.properties` (default false, Measured). The player-side stop is server-side only.

## 9. Checks

`Func ✓ · Future ~ (one squashed commit 2026-07-25, no release since 2026-07-20, no issues, no stated direction) · DL ✓ MR+CF (9,119 and 17,008, 2026-12-07) · Build ✓ (Forge 1.20.1 jar read: mods.toml, dependency ranges, sides, Mixin config; sha1 matches) · Conf ✓ (196 installed jars scanned, 151 with Mixin rows, 0 hard conflicts; 8 same-method pairs, 2 with cancellable clicks)`

## 10. Not checked

- In-game behaviour: nothing was run. No Forge client or server was started. Effects of the click and render order with Combined Arms, the title overlay with Traveler's Titles, the fog-of-war LOD on Xaero's 1.47.0, and the performance claims are not measured.
- The repository is one squashed commit dated after the jar (2026-07-25; jar 2026-07-20), with no tag. The source matches the jar only on the points read (`mods.toml` apart from the placeholder, key codes, defaults). The rest of the code was read in the clone only, not compared with the jar class by class.
- The GitHub API (`gh api`) was refused for this repository ("GitHub access to this repository is not enabled for this session", HTTP 403), so the issues, the commits and the releases come from WebFetch of the GitHub pages.
- The CurseForge issue tracker (legacy page) and the full CurseForge file list were not read; CurseForge data comes from the WebFetch summary of the page.
- Kotlin stdlib version bundled in Kotlin for Forge 4.12.0 (the `kotlin/KotlinVersion` class read did not return a version) and whether the mod's Kotlin metadata matches it: not checked.
- Xaero's World Map 1.47.0 internals (the `GuiMap` method names, `WorldMapSession`, the explored-data class): not verified against the installed jar beyond the class names.
- Whether Forge accepts a duplicate nested copy of XaeroLib (the World Map and Minimap carry one each): not tested.
- Whether Traveler's Titles's version string `1.20-Forge-4.0.2` matches `[1,)` in Forge's own parser: inferred, not run.
- Wiki and official site: none found; not searched beyond the Modrinth and CurseForge pages and the repository.
- The `.claude/refs/notes.md` entries for other mods were read only by grep for `xaero` and `Regions`, not in full.
