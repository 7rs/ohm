# Profile: Server Waypoint (`server_waypoint`)

Topic: `xaeroplus`. Date: 2026-12-07. Facts only: no comparison with other candidates, no recommendation.
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/server_waypoint/` (`jar/server_waypoint.jar`, `src/` shallow clone at tag `4.1.0`, `src_master/` shallow clone of `master`, `versions_1201_forge.json`, `project.json`, `mixins_self.tsv`, `overlap.md`).

Stopper: none found. The 4.1.0 jar for 1.20.1 Forge is the newest file and its `mods.toml` matches Forge 47.4.28 and Minecraft 1.20.1. It was not loaded in a game, so "loads" is unverified (see Not checked).

## 1. Identity

- Name: Server Waypoint. Slug: `server_waypoint`. Kind: mod (server and client; both sides optional).
- Modrinth: https://modrinth.com/mod/server_waypoint (project id `UyBaYBa7`). Claimed: the description says "Sync server waypoints to Xaero's maps and VoxelMap, and teleport to waypoints on other servers behind Velocity."
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/server-waypoint (project id 1416929 from the README badge). Read through WebFetch (Measured by reading the page, not by the API).
- Repository: https://github.com/2676959/server_waypoint (default branch `master`, MIT, 13 stars, WebFetch). `gh api` was refused for this repository (HTTP 403: GitHub access not enabled for this session), so the repository was read through `git clone` only.
- Official site and wikis: none separate. The Modrinth `wiki_url` points to the repository README, and the README is not a wiki under the Mod List rule. Repository docs (`docs/tips/server-guide.md`) are a repository file, not an official wiki. Discord: https://discord.gg/tKtSSYDkHx (Modrinth field, Claimed).
- Author: `2676959` (Modrinth team `tkc5w8RC`). Licence: MIT (`LICENSE` in the repository, Measured by reading the clone).

## 2. Release

The newest file for Minecraft 1.20.1 on Forge (Modrinth API, 5 Forge files for 1.20.1 in total):

- Version: 4.1.0 (the Modrinth version name is "Server Waypoint 4.1.0 Forge (Minecraft 1.20-1.20.1)").
- File name: `server_waypoint-4.1.0-forge-mc1.20-1.20.1.jar`, size 3,422,756 bytes.
- Date published: 2026-12-03 08:49:15 UTC. Release type: release (`version_type: release`, status listed).
- Hash (Measured by reading the downloaded file, the same as the Modrinth record): SHA-1 `4ddb6bfbe0f170e0f3097ec2711b744b4688179f`; SHA-512 starts `4f8f2d4d08fca3592466f33cf0f10d30030beaf2f0544f4c09bed23cec05f19cb04087ae86630ed013f3c79fd1ea00466acf7f0894c7690e52481f060a608fc6`. Modrinth record: loaders `["forge"]`, game versions `["1.20","1.20.1"]`.
- `META-INF/mods.toml` (Measured by reading the jar): `modLoader = "javafml"`, `loaderVersion = "[46,)"`, `license = "MIT"`, mod id `server_waypoint`, version `4.1.0`, `displayTest = "IGNORE_SERVER_VERSION"`. Dependency `forge` `[46,)` mandatory; dependency `minecraft` `[1.20,1.20.1]` mandatory. So: a Forge build for 1.20.1, with the loader range of Forge 47.
- The jar ships a Mixin config `server_waypoint-common.mixins.json` (plus `server_waypoint-common.refmap.json`) and bundles `META-INF/jarjar/mixinextras-forge-0.5.4.jar` (Measured by reading).
- The Forge build is a "1.20.1 Forge" build: the Forge class `ServerWaypointForge` in the jar uses `newSimpleChannel` (the `<= 1.20.1` branch of the source), not `ChannelBuilder` (Measured by reading the class constant pool).
- Older 1.20.1 Forge files on Modrinth, for context: 4.0.1 (2026-10-28), 4.0.0 (2026-10-15), 3.0.4 (2026-08-24), 3.0.3 (2026-05-26). The CurseForge file list for 1.20.1 shows the same 4.1.0 Forge file (Dec 3, 2026, release). It lists 16 files for 1.20.1 in total (Forge and Fabric, 4.1.0 back to 2.8.4).

## 3. Downloads and future

Download counts (counted on 2026-12-07):
- Modrinth: 46,276 total (API, Measured). Followers 46. Per 1.20.1 Forge file, same day: 4.1.0 = 35, 4.0.1 = 233, 4.0.0 = 64, 3.0.4 = 422, 3.0.3 = 1,655.
- CurseForge: 52,570 total (WebFetch of the project page, Measured by reading the page; the page header shows 52.5K).

Last release: 4.1.0 on 2026-12-03 (Modrinth). Project updated 2026-12-03 08:52 UTC (Modrinth `updated`). Earlier release cadence (Modrinth): 3.0.3 May 26, 3.0.4 Aug 24, 4.0.0 Oct 15, 4.0.1 Oct 28, 2026, then 4.1.0.

Last commit: `master` head `f90b640f` "Merge pull request #39 from 2676959/4.1.0", 2026-12-03 03:26 -0500 (Measured, `git clone --depth 1` of `master`). The tag `4.1.0` now resolves to `f90b640f` (`git ls-remote`). When I cloned at first, `--branch 4.1.0` gave `fb5d938f` ("chore(release): prepare Server Waypoint 4.1.0", 2026-12-02 22:00 -0500), which is an ancestor of `f90b640f`. The two trees are identical (`git diff --quiet` gave no difference), so the source read below is the source of the tag. The tag appears to have been moved or re-pointed after my first clone, which I could not explain (inference: a re-tag at the merge).

Open issues: 0 (WebFetch of the issue tracker, "Open 0"). Closed issues: 13 (WebFetch of `is:issue is:closed`, titles and dates only, no bodies read). Pull requests and comments not read.

Stated direction (Claimed): the 4.1.0 changelog adds private waypoints on the server, local waypoints on the client, a server-side world marker and a status bar in the waypoint manager. The README has a per-version support table: "Feature availability by Minecraft version" (for 4.0.0). No roadmap was found in `README.md` or `CHANGELOG.md` (grep for roadmap, planned, next, future, todo).

## 4. Function

What it is for (Claimed, README and Modrinth): shared and private waypoint lists on a Minecraft server, browsed and edited through clickable chat (`/wp`, alias `/waypoint`). Navigation is through the chat menu, the action bar and an in-world marker. The optional client mod adds a waypoint manager (a screen), local waypoints on the client, and sync to Xaero's Minimap and Xaero's World Map.

What it does (Measured by reading the source at the tag, `mods/versions/1.20.1-forge` build of the same tree):
- Server side: stores waypoint lists per dimension as JSON files on the server (`defaultconfigs/server_waypoint/waypoints/` on Forge, README). Commands: `/wp list`, `add`, `edit`, `remove`, `navigate`, `tp`, `upload`, `reload`, `private`, `remote`, `help`. Permission levels are per command (see Defaults).
- Client side (only with the mod): the waypoint manager screen, local waypoints (profiles), client settings (`C` inside the manager), the teleport key on a hovered waypoint in the manager, and automatic sync of shared waypoints on multiplayer servers (the server sends the lists to the client; packet classes `WaypointListUpdateMessage`, `DimensionWaypointData` in `core/network`). The sync is by Forge's network channel `server_waypoint:main` (`ServerWaypointForge.PACKET_CHANNEL`).
- Xaero's integration: the World Map right-click menu gets Server Waypoint actions (`XaeroWorldMapGuiMapMixin`, a `TAIL` inject on `xaero.map.gui.GuiMap.getRightClickOptions`); shared waypoints appear in Xaero's Minimap and World Map sets; the upload command `/wp upload xaero` copies the client's map waypoints to the server (needs permission, default level 2).
- Navigation: a server-side text-display marker (floating label) and an in-world marker (4.1.0 changelog, Claimed for the marker's behaviour); a `world_marker` navigation method. Server mixins on item entities, item frames, armour stands, allays, inventories, crafting and cartography menus, decorated pots and `CompassItem.useOn` (the last cancels using a navigation item on a lodestone, Measured by reading `CompassItemNavigationMixin`). Only `CompassItem` was read in detail.
- Chat sharing: a Xaero's Minimap waypoint shared in chat is offered as a server waypoint (`AddWaypointFromChatSharing`, default true).

What it does not do (Claimed by the README, and matching the source where checked):
- VoxelMap sync, upload and editing are not available on Forge 1.20.1: the README table lists Forge only for 1.21.11 and later. In the 1.20.1 jar the Mixin config has no `voxelmap` mixins (Measured by reading `server_waypoint-common.mixins.json`), and `MapModMixinPlugin` only gates `xaeros_minimap`, `xaeros_worldmap` and `voxelmap` packages.
- Chat item icons and player heads: 1.21.9 and later only (README). On 1.20.1 the chat shows text or initials.
- Cross-server teleport needs the Velocity plugin. The pack has no proxy, so this part does not apply here.
- The teleport command `/wp tp` requires operator level 2 by default, and the README says teleporting needs operator permission by default. The teleport key in the manager calls the same teleport (not read: `teleportToWaypoint` was not found by name in `common/src`).

How it works, in short: the server holds the lists and writes its own state; the client holds a cache (`ClientWaypointCollections`), a sync tracker (`ClientSynchronizationTracker`) and a local profile store. The Forge build registers a `SimpleChannel` with a protocol string (`ProtocolVersion`), and the 4.1.0 changelog says the protocol changed from 4.0.x. For a Forge server and a Forge client with different protocol versions "the loader refuses the connection with a channel version mismatch" (Claimed: CHANGELOG 4.1.0, "Before you update").

Where the description and the source disagree: the Modrinth description says "teleport to waypoints on other servers behind Velocity" (cross-server, not used here). The README says "Chat icons ... do not require the client mod" and the Forge row for VoxelMap is a 1.21.11+ row, while the Modrinth 1.20.1 Forge file is listed as supporting 1.20.1 (the file is the 1.20.1 build, so the feature set differs by version, as the README says). `Features.noXaerosMod` is forced off on a Forge server with `xaerominimap` or `xaeroworldmap` loaded (`ServerWaypointForge` lines 145-147), so the server-side Xaero world id packet is not sent when Xaero's mods are on the server (Measured by reading).

Category: server and client utility (waypoints, navigation and map integration). Not a gameplay or balance mod by its own design; it does add navigation hooks on item and container interactions (see above).

## 5. Defaults

Server defaults (Measured by reading `common/src/main/java/_959/server_waypoint/config/*.java` and `default_config.json` of the tag):
- Command permission levels (`CommandPermission`): `add` 0, `edit` 0, `remove` 0, `navigate` 0 (every player); `tp` 2 (operator); `reload` 2; `upload` 2; `uploadDelete` 4; private: `privateList`, `privateAdd`, `privateEdit`, `privateRemove`, `privateNavigate` 0, `privateTp` 2; remote list and remote teleport use the constants `REMOTE_LIST_DEFAULT_LEVEL` and `REMOTE_TP_DEFAULT_LEVEL` (not read).
- `default_config.json` (the shipped default): `defaultPageLimit` 10, `defaultNavigationMethods` `["actionbar"]`, `CommandPermission` add/edit/remove/navigate 0, `AddWaypointFromChatSharing.enable` true.
- `Features` (not all in the JSON): `addWaypointFromChatSharing` true, `sendXaerosWorldId` true (forced off when Xaero's mods are on the server), `compressChunkedMessages` true, `waypointUploadPlatforms` all supported targets (Xaero and VoxelMap), `broadcastFeedback` `ALL` (waypoint change announcements to all players; `OPS` and `OFF` are the other values, Measured by reading `BroadcastFeedback`).
- Main feature on by default: the server part is on. Automatic sync of shared waypoints to a client with the mod: default on (README: "On multiplayer servers, automatic sync keeps shared waypoints up to date", Claimed; the default value of the sync switch in `ClientConfig` was not read).
- Config file on the server (Forge): `defaultconfigs/server_waypoint/config.json` (README; created on first start). Per-world server config is not in `serverconfig/`. The file is created by the mod on first start, so a `config.json` shipped in `defaultconfigs/` would be needed for a pack default (not tested).

Client defaults (Measured by reading `ServerWaypointForgeClient.registerKeyBindings` and `ClientConfig`):
- The manager key: `server_waypoint.waypoint_manager_gui.keybind`, default `InputConstants.KEY_RSHIFT` (Right Shift), registered with `RegisterKeyMappingsEvent` (a normal `KeyMapping`, so Key Binding Patch, Controlling and `keybindings.txt` can see it). Category: the literal `key.category.server_waypoint.mod_name` on 1.20.1.
- The teleport key (inside the manager only, for a hovered waypoint): `ClientConfig.DEFAULT_TELEPORT_KEY` = `key.keyboard.t` (`T`). It is not a `KeyMapping`: `WaypointKeyboardHandlerMixin.keyPress` (HEAD, cancellable) passes the key to the open manager or client settings screen only; outside those screens it returns false.
- `C` inside the manager opens client settings when no text box has focus (`WaypointManagerScreen`, keyCode `KEY_C`). It is a key limited to a screen.

Key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50-53):
- Right Shift: the rule does not restrict Shift alone (it restricts Shift+number and left Alt). The pack's `keybindings.txt` and `extra/options.txt` have no `key.keyboard.right.shift` entry (grep, Measured). A scan of the default keys of the other 195 installed jars was not done.
- `T`: not on a restricted key, and the binding works only inside the manager screen, which the rule allows as "limited to a screen".
- `C` inside the manager: limited to a screen, allowed under the rule.
- The mod does not register any binding on the restricted keys outside a screen. Its keys do not need a `key_` line or a `keybindings.txt` line.

## 6. Dependencies and side

Required (Measured by reading `mods.toml`; the Modrinth record agrees):
- Forge `[46,)`, mandatory. Installed: Forge 47.4.28 (pack.toml). In range.
- Minecraft `[1.20,1.20.1]`, mandatory. Installed: 1.20.1. In range.
- No other required mod.

Optional (Measured by reading `mods.toml`; Modrinth lists two optional dependencies with project ids `NcUtCpym` and `1bokaNcj`, not resolved to slugs):
- `xaerominimap` `[25.2.6,)`, not mandatory, side CLIENT. Installed: Xaero's Minimap 26.6.0 (`xaerominimap-forge-1.20.1-26.6.0.jar`, `mods.toml` modId `xaerominimap`). In range.
- `xaeroworldmap` `[0,)`, not mandatory, side CLIENT. Installed: Xaero's World Map 1.47.0 (`xaeroworldmap`). In range.
- Note: the candidate's `gradle.properties` builds against Xaero's Minimap `forge-1.20.1-25.3.13`, `xaerolib 1.1.15` and World Map `1.40.2_Forge_1.20` (Measured by reading `mods/versions/1.20.1-forge/gradle.properties`). The pack ships 26.6.0 and 1.47.0. The Mixin targets were checked by class name and method name only (see section 7), not by signature.

Libraries bundled by the candidate (Measured): `mixinextras-forge-0.5.4` in `META-INF/jarjar`. In the installed jars, 24 of the 196 contain a jarjar `mixinextras` of some version (0.2.0-beta.8, 0.3.6, 0.4.1, 0.5.0, 0.5.3, 0.5.4, 0.5.5 and others, Measured by listing). Which copy Forge keeps was not checked.

Xaero's Minimap and World Map bundle `xaerolib-forge-1.20.1-1.7.3.jar` as jarjar, so `xaero.lib` classes exist at runtime without a separate `xaerolib` metafile (Measured by listing the nested jar).

Side (Measured by reading the jar): the jar has both a server entry (`ServerWaypointForge`, `WaypointServerMod`, `server` mixins `PlayerManagerMixin`, `ServerPlayerEntityMixin`) and client classes (`common/client`, `client` mixins). The mod's own `mods.toml` sets no side restriction. Modrinth `client_side` and `server_side` are both `optional` and the environment is `client_and_server`. Side for the pack metafile, if added: `both` (the rule uses `both` unless client-only). The server needs the mod for the server features; the client needs it only for the manager, local waypoints, markers and Xaero's integration.

Config of the pack's server: Forge reads `defaultconfigs/server_waypoint/` (README). Not present in ohm; not added by this profile.

## 7. Conflicts with the installed mods

Mods with the same function: none found by name among the installed jars (the Xaero's jars are the map mods the candidate integrates with; Waystones is installed and is a different function). Not checked by content of all 196 jars. Options the installed mods already ship for waypoints: `.claude/refs/settings.md` "Xaero's Minimap" section (lines 147-160) lists `xaerohud.txt` and the minimap profile (position and display), and the world map and waypoint keys were not touched. Xaero's own waypoint sync to a server was not read.

Mixin scan (`mixin_scan.py` on the candidate jar, then `mixin_overlap.py` against `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/installed-mixins.tsv`, output `.../server_waypoint/overlap.md`):
- The candidate jar has 95 Mixin rows (the scan's output: "95 rows from 1 jars"; the Mixin config lists 13 common, 26 client and 2 server mixin classes, counted in the config file).
- The installed index holds Mixin rows of 152 of the 196 installed jars (unique jar names in the TSV; the other 44 have no Mixin rows, so they are not in the index).
- Result: 97 same-method pairs, hard-conflict candidates: 0.
- Hard-kind hooks of the candidate (Redirect, ModifyConstant or Overwrite): one Redirect, `XaerosMinimapWaypointMapRendererMixin` on `xaero.hud.minimap.waypoint.render.WaypointMapRenderer.drawSetChange` (INVOKE `WaypointSet.getName()`). No installed jar hooks `WaypointMapRenderer`, so no overlap.
- Shared methods (not hard, per the scan), with the installed kinds: `KeyboardHandler.keyPress` (candidate Inject at HEAD; chloride Inject, debug-keybind Inject and ModifyArg, punchymoves Inject, small-ships Inject); `LevelRenderer.renderLevel` (candidate Inject at `RenderSystem.applyModelViewMatrix()V`; installed: chloride Redirect at `ClientLevel.entitiesForRendering()`, flerovium Redirect at `Long2ObjectMap.long2ObjectEntrySet()`, obe WrapOperation, create-steam-n-rails WrapWithCondition at `renderHitOutline`, and several Inject). The call sites differ from the candidate's call, so no same-call hook was found by reading the `@At` targets (read by hand). `Gui.render` (candidate Inject at HEAD; embeddium Redirect at `Minecraft.useFancyGraphics()`, different call). `ClientPacketListener.handleLogin` and `handleSetSpawn` (Xaero's Minimap and World Map, both Inject). `GuiMap.getRightClickOptions` (candidate TAIL inject; `tacz-combined-arms` Inject, not Redirect).
- Target classes present in the installed jars (Measured by listing): `xaero/map/gui/GuiMap.class`, `xaero/map/MapProcessor.class`, `xaero/map/mods/gui/Waypoint.class`, `xaero/map/mods/gui/WaypointReader.class`, `xaero/map/gui/IRightClickableElement.class` (World Map 1.47.0); `xaero/common/gui/GuiWaypoints.class` and `GuiWaypoints$List.class`, `xaero/common/minimap/waypoints/Waypoint.class`, `xaero/hud/minimap/waypoint/render/WaypointMapRenderer.class`, `xaero/hud/minimap/world/state/MinimapWorldStateUpdater.class` (Minimap 26.6.0); `xaero/lib/client/gui/widget/dropdown/DropDownWidget.class` is inside the nested `xaerolib-forge-1.20.1-1.7.3.jar` of Minimap (Measured). Method names `getRightClickOptions` and `drawSetChange` are in the classes' constant pools. Signatures were not compared, so a changed signature in 26.6.0 or 1.47.0 would not show here (inference: none found by reading names).
- Names are compared as written by the scan; a Mixin plugin (`MapModMixinPlugin`) can skip the Xaero mixins when the mod is not loaded, and at runtime they are loaded because the mods are installed (inference from the plugin source).

Other conflicts found by reading:
- Key: the manager key is Right Shift, the teleport key is `T` (inside the manager only). Nothing in the pack binds either by `keybindings.txt` or `options.txt` (grep).
- The `xaerominimap` network channel: the candidate sends on `xaerominimap:main` (`XAEROS_WORLD_ID_CHANNEL` in `MessageChannelID`) for the Xaero's world id. Whether Xaero's Minimap 26.6.0 listens on the same channel was not checked; a runtime test is needed (not run).
- The server: `Features.noXaerosMod` becomes false on a Forge server with Xaero's loaded (Xaero's are `side = both` in the pack), so the server does not send the world id. Measured by reading.
- `defaultconfigs/`: the mod writes `defaultconfigs/server_waypoint/` on the Forge server, which is the pack's `defaultconfigs/` folder (pack root). If installed, the server creates `defaultconfigs/server_waypoint/config.json` in the server root (README). This only matters for a pack that ships files in `defaultconfigs/`.
- The Forge client channel: 4.1.0 changed the protocol. A client with a different build cannot join a Forge server with a Forge client mismatch (CHANGELOG 4.1.0). The pack's clients get the same build, so this is a note for a future update, not a conflict now.

## 8. Issues

Open issues: 0. Closed issues read by title and date (13, WebFetch of the closed filter, no bodies read). Positives in the tracker are not listed here.

- Compatibility:
  - #37 "Startup crash with MiniMOTD" (closed 2026-11-19), probably the crash that the 4.1.0 changelog calls a NeoForge startup crash, so it may not apply to Forge (inference from the title and date). Not read in the body.
  - #22 "Found Xaero's mod sharing waypoint with invalid dimension minecraft:overworld" (closed 2026-10-28). Xaero's integration (title only).
  - #15 "Voxelmap" (closed 2026-10-15, title only). Likely VoxelMap, which has no Forge 1.20.1 support (README).
- Conflicting: none named.
- Bugs:
  - #38 "Startup warnings for 4.0.1 / 26.3 about a removed ItemRenderer mixin target and VoxelMap mixins" (closed 2026-12-03). Warnings at startup, not a crash (title).
  - #16 "Client map gets reset after installing the plugin" (closed 2025-11-07, Chinese title). Body not read.
  - #12 "Teleport failure for non-OP players caused by the execute command" (closed 2025-09-23, Chinese title). Teleport for non-operators.
  - #34 "1.21.11Paper掉tps" (closed 2026-10-28). Paper 1.21.11, not this build.
  - #30 "bug with velocity" (closed 2026-08-24). Velocity, not used here.
- Heavy:
  - #35 "Oversized command trees for /wp list and /wp remote cause server lag on login and cross-dimension teleport" (closed 2026-10-28). Server lag on login and teleport (title). Fixed in a later build? Not checked.
- Complicated: none named. Interface points: the manager and its keys (no issue on them).
- Game balance: none. The server's default permissions let every player add, edit, remove and navigate; teleporting is operator-only by default (README, source).
- Not in the tracker: #8 (LuckPerms request, closed 2025-07-27), #10 (i18n request, closed), #21 "26.1？" (closed).

## 9. Checks

`Func ✓ | Future ✓ | DL MR+CF ✓ | Build ✓ | Conf ✓ (152 of 196 installed jars indexed; 0 hard conflicts)`

## 10. Not checked

- Loading in a game: the jar was not run with Forge 47.4.28, so "loads on Forge 1.20.1" is read from `mods.toml` and the bytecode, not tested. Xaero's Mixin targets were not run.
- Signature check of the Xaero's targets against 26.6.0 and 1.47.0: only names were compared, and the candidate was built against 25.3.13 and 1.40.2.
- The Forge handshake for a client without the mod: the 1.20.1 channel uses `NetworkRegistry.newSimpleChannel` with `equals` predicates, so Forge's handling of a missing channel was not read in Forge's source. Inference: a client without the mod is probably refused by Forge. Not tested.
- GitHub: `gh api` refused (HTTP 403). Issues, commits and the repository page were read through WebFetch and `git clone` only. Issue bodies, pull requests and comments were not read. The 13 closed issues are by title.
- The tag `4.1.0` moved from `fb5d938f` to `f90b640f` between my clone and my check (both trees identical). I did not confirm which commit the uploaded jar was built from, only that the Modrinth hash matches the file I downloaded.
- The teleport path: `teleportToWaypoint` (the manager's teleport) and the operator check of `/wp tp` were not read in full.
- Server-side hooks on item and container interactions (item entities, item frames, armour stands, allays, inventories, crafting, cartography, decorated pots): only the names were read, and only `CompassItem.useOn` was read in detail.
- Default keys of the other 195 installed jars against `RSHIFT` and `T`: not scanned.
- `mixinextras` bundled copies: which version Forge keeps was not checked.
- The CurseForge download count is from a WebFetch page view (the header's "52.5K" and the details' "52,570"). The CurseForge file list for 1.20.1 shows the 4.1.0 Forge file, but no file name, so the file name is from Modrinth.
- Modrinth's two optional dependency project ids (`NcUtCpym`, `1bokaNcj`) were not resolved to slugs.
- The Modrinth `wiki_url` (the README) was not counted as a wiki. The repository docs (`docs/tips/server-guide.md`) were not read.
- The client's sync default (`ClientConfig`) and the Xaero's waypoint sync setting of the installed Xaero's jars were not read.
