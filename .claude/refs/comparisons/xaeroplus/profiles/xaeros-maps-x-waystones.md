# Profile: Xaero's Maps x Waystones (`xaeros-maps-x-waystones`)

Topic: `xaeroplus`. Date of the facts: 2026-12-07. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xmxw/`. Nothing was added, removed or updated; nothing from the jar or the clone was run.

**Stopper (top of the profile).** The newest 1.20.1 Forge file, `xmxw-2.12.1+1.20.1-forge.jar`, declares a mandatory dependency on `xaerominimap` with range `(,26.2.0)` (read from its `META-INF/mods.toml`). The installed Xaero's Minimap is `xaerominimap-forge-1.20.1-26.6.0.jar` (version 26.6.0, read from its `mods.toml`), which is outside that range. The previous file, `2.12.0`, declares `xaerominimap` as `type = "incompatible"` with `[26.2.0,)`, so 26.6.0 is excluded there too. Inference (FML's rule for mandatory and incompatible mods; not run): with 2.12.1 or 2.12.0 installed next to Xaero's Minimap 26.6.0, Forge 47.4.28 refuses to start the game. The file's own README (Claimed) says the mod is not needed for Minecraft 26.2.0 and above, because Xaero's Minimap 26.2 and later supports Waystones itself. The sections below fill the facts of 2.12.1 and say, where it matters, what the older file 2.11.1 declares.

## 1. Identity

- Name: Xaero's Maps x Waystones. Slug: `xaeros-maps-x-waystones`. Kind: mod (client addon for Xaero's Minimap and World Map, Forge 1.20.1 build; the repository also builds Fabric and NeoForge). Measured by reading the jar and the clone.
- Modrinth: https://modrinth.com/mod/xaeros-maps-x-waystones (project id `iv2jCzkP`, team `nv7CS1k5`, status `approved`, license MIT, `client_side = required`, `server_side = unsupported`). Measured (Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeros-maps-x-waystones (project id `1340197`, from `stonecutter.properties.toml` in the clone). The page was read through WebFetch (curl is blocked by Cloudflare): Claimed, from a model summary. Its 1.20.1 Forge file list was not shown.
- Repository: https://github.com/alinco8/XaerosMaps-x-Waystones (author Alinco8, default branch `dce208a`, tag `v2.12.1`). Cloned with `git clone --depth 1` into the work directory. Measured by the clone.
- Official site: none found. Wiki: none (Modrinth `wiki_url` is empty). Discord: none. Donation: Ko-fi (`https://ko-fi.com/alinco8`, Modrinth data).
- Note: `gh api` was refused for this repository in this session (HTTP 403, GitHub access not enabled). Every GitHub read was therefore done through the clone, the public Modrinth API and WebFetch.

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth, Measured by API; the loader list of the file is `['forge']`):

- Version: `2.12.1+1.20.1-forge` (name "2.12.1 for forge 1.20.1"), version type `release`.
- File name: `xmxw-2.12.1+1.20.1-forge.jar`, size 129,287 bytes.
- Date: 2026-08-30T11:49:32Z (`date_published`).
- SHA-1: `e395d1459b48965dc9e11f43cec1846a806c5407`. SHA-512: `ecfd18fda88ac1c1a1c5ef69ed1b72f5be1fcf7bec46eccbcf491a201994aac182fe49f938f5051ed03165a22c894f9f548d6e4fec41962df53a972361fe9d33`. Both hashes were checked against the downloaded file (Measured).
- Loader and range as `mods.toml` reads in the jar (Measured by reading): `modLoader="kotlinforforge"`, `loaderVersion="[4,)"`, `[[mods]] modId="xmxw"`, `version="2.12.1+1.20.1-forge"`. Forge is a dependency `[46,)`, so 47.4.28 passes. The file declares no `minecraft` dependency of its own; its dependencies imply 1.20.1 (Balm `[1.20,1.21)`, Waystones `[1.20,1.21)` in their own files, and YACL `[1.20,1.20.1]`).
- Forge build: yes, it is a Forge 1.20.1 jar (`META-INF/mods.toml`, Mixin config `xmxw.mixins.json`, `ForgeEntrypointClient`). It loads on Forge 1.20.1 as a file. It does not load with the installed Xaero's Minimap 26.6.0, see the stopper.
- Older 1.20.1 Forge files (Modrinth, Measured by API): 2.12.0 (2026-08-27, declares Minimap `incompatible [26.2.0,)`), 2.11.1 (2026-06-30, no Minimap entry), 2.11.0, 2.10.1, 2.10.0, 2.9.0, 2.7.5 down to 2.1.0. I downloaded all 1.20.1 Forge files and read the dependency block of each (SHA-512 matched for all). Only 2.12.1 and 2.12.0 name `xaerominimap`. 2.11.1 declares Forge, Waystones `[14,)`, Balm `[7,)` and YACL `[3,)`, all of them in range with the installed jars. Whether 2.11.1 works with Minimap 26.6.0 was not run: see Checks.

## 3. Downloads and future

- Downloads, Modrinth: 354,953 (counted 2026-12-07, Measured by API). The candidate listing shows 354,944 earlier the same day.
- Downloads, CurseForge: 2,028,078 (the "Details" section of the page, 2026-12-07). Claimed: WebFetch summary, not read in the raw page. The page shows "Last updated Aug 30, 2026" and no 1.20.1 Forge file in its visible list.
- Last release: 2.12.1 on 2026-08-30 (Modrinth). Tag `v2.12.1` on the same commit as the clone's HEAD.
- Last commit on the default branch: `dce208a` "chore(release): v2.12.1", 2026-08-30 20:50 +0900 (Measured: clone HEAD and its commit date).
- Repository status: "was archived by the owner on Aug 30, 2026. It is now read-only" (Claimed, from the GitHub page through WebFetch). New issues cannot be opened there.
- Open issues: the GitHub search `is:issue is:open` returned 0 results (Claimed, WebFetch of the search page). The search of all issues shows 31 results; 25 were read in the summary, all closed (see Issues). Six were not shown.
- Direction stated by the author (Claimed, README and the comment on issue #45, 2026-08-27): Waystones support is "added natively to Xaero's Minimap itself" from 26.2.0; the mod is not needed for 26.2.0 and above. The archive makes this the last state. Minecraft 1.20.1 has no newer file.

## 4. Function

What it is for (Claimed, Modrinth description): "Lets you see Waystone locations on Xaero's Minimap/World Map". The source agrees on the purpose (Measured by reading, `XMXWClient.kt`, `mixin/compat/*`): it puts Waystones on the maps as waypoints.

How it works (Measured by reading the clone at `v2.12.1`, Kotlin and Java sources):

- It listens for two Balm events of Waystones: `WaystonesListReceivedEvent` (the full list) and `WaystoneUpdateReceivedEvent` (one changed waystone). These events are fired on the client when the server sends the Waystones data. Whether the server sends only activated waystones was not checked (see Not checked).
- It keeps the waystones of type `waystones:waystone` only. Other types are dropped (`if (waystoneType.toString() != "waystones:waystone") continue`). Shared stones (sharestones) and other blocks are not shown. The README says the same (Claimed: "Currently, only Waystones are supported").
- It creates one waypoint set in Xaero's Minimap named `Waystones (by XMXW)` (`XMXW_WAYPOINT_SET_NAME`) and fills it per dimension. Each waypoint is named by the config format `{name} [W]` (default), with the symbol `☰` (default).
- The waypoints of the set are read-only: mixins on Minimap's `WaypointSet.add` and `Waypoint` setters cancel edits of a waypoint that has a waystone id, and show a toast (`XMXWToasts.moddedWaypointNotEditable`). Measured by reading `WaypointSetMixin.java` and `WaypointMixin.java`.
- On the World Map side, a mixin injects into the World Map's `WaypointReader.getRightClickOptions` (the right-click menu of a waypoint; the body was not read), and on Minimap's `WaypointTeleport.teleportToWaypoint` it changes the dimension prefix of the teleport command for its waypoints and sets the dimension division to 1.0 for them (Measured by reading `WaypointTeleportMixin.java`). A teleport from these waypoints therefore runs a command (inference from the `/execute in ... run` prefix; whether a player may run it on a server was not checked).
- It does not check whether the player has activated a waystone: the source has no reference to an activation state (`grep` for `Activated`, `isWaystoneActivated`, `discover` in `src/main`: no hit). Xaero's Minimap 26.6.0 does check it in its own Waystones class (`xaero.hud.compat.mods.SupportWaystones` calls `PlayerWaystoneManager.isWaystoneActivated`, Measured by `javap`). That is a difference of behaviour in the two integrations; its effect on a hardcore player was not run.
- It does not run a server part (`server_side = unsupported`, Modrinth). The server needs Waystones (installed). The check of the Waystones client events comes from `Balm.getEvents()`.
- The update checker (`UpdateChecker.kt`) requests `https://api.modrinth.com/v2/project/iv2jCzkP/version` on client start through `ForgeEntrypointClient` (`checkUpdate`), unless `disableUpdateCheck` is true (default `false`). Measured by reading. It sends the mod version in the request only (the request was read in source; no personal data was seen).

What it does not do or cannot do (Claimed unless marked):

- Shared stones, other waystone types and the activation state (see above; the last one by the code, Measured).
- Minecraft versions other than 1.20.1 in this file. The repository builds 26.2 and later for NeoForge and Fabric; these are not in this file.
- Its own Minimap-version fix: the file requires Xaero's Minimap below 26.2.0 (2.12.1) or declares 26.2.0 and above as incompatible (2.12.0).
- The Modrinth list says "Read first": "If waypoints are not visible, enable 'Render All Waypoint Sets' in Xaero's Minimap settings" (Claimed). "If you see 'YACL is not installed' despite having it installed, try downgrading YACL" (Claimed).

Where the description and the source disagree: none found for 2.12.1 except the stated version range. The README calls the mod "a mod that integrates ... with Waystones" (Claimed); the source is the same.

Category: client addon (map waypoints for Waystones). Not a map, not a Waystones addition for gameplay: it shows locations.

Mixin list of 2.12.1 (Measured, `xmxw.mixins.json`, client list): `compat.xaerominimap.WaypointIOMixin`, `MinimapDimensionHelperMixin`, `WaypointSetMixin`, `MinimapWorldMixin`, `MinimapWorldStateMixin`, `WaypointTeleportMixin`, `WaypointMixin`; `compat.xaeroworldmap.SupportXaeroMinimapMixin`, `WaypointReaderMixin`, `MapWorldMixin`, `WaypointMixin`; `MinecraftServerAccessor`. `injectors.defaultRequire = 1`, `required = true`, one `MixinPlugin` (`shouldApplyMixin` logic not read).

## 5. Defaults

Config file: `config/xmxw.json` (JSON5, created by the mod; the pack does not ship it, Measured: `modpacks/ohm/config/` has no `xmxw*` file). Defaults (Measured, `XMXWConfig.kt`):

| Key | Default | What it does |
| --- | --- | --- |
| `waypointTitle` | `☰` | symbol of the waypoints |
| `waypointNameFormat` | `{name} [W]` | name format |
| `waypointColorCandidates` | all colours `true` | colours used for the waypoints |
| `waypointVisibility` | `LOCAL` | Minimap visibility type of the waypoints |
| `waypointOffsetX/Y/Z` | `0` | offset of the waypoint positions |
| `disableUpdateCheck` | `false` | the update check runs (see Function) |
| `warnOnAllSetsDisabled` | `true` | a toast when all waypoint sets are disabled |

Is the main feature on by default: the set is created when the Waystones list arrives, so the waypoints exist by default. Whether they are drawn depends on Xaero's Minimap's own option `waypoints_all_sets` (id `waypoints_all_sets`, display `gui.xaero_render_all_wp_sets`). Its default is `false` (Measured: `MinimapProfiledConfigOptions` bytecode, `iconst_0`). The pack does not set it: no `waypoints_all_sets` line in `modpacks/ohm/config/defaultoptions/extra/config/xaero/`. So by default the Waystone waypoints are not drawn unless the player turns that option on (inference from the default and the README's "Read first"). The option's effect on the render was not run.

Key bindings: the mod registers no key mapping. Measured: no `KeyMapping`, `keybind`, `InputConstants`, `GLFW` or `KeyMap` reference in `src/main` (0 hits), and no key class in the jar. The key rule (`.claude/refs/notes.md` line 11) has nothing to check for this mod. The issue tracker has "The shortcut for the custom waypoint menu is still using the default key" (#37, closed); the key it means was not read, because the mod has no mapping in its code.

## 6. Dependencies and side

Required, read from the jar's `META-INF/mods.toml` (Measured), with the installed jar in `<work dir>/installed/`:

| Dependency | Range in the file | Mandatory | Installed | In range |
| --- | --- | --- | --- | --- |
| `forge` | `[46,)` | yes | Forge 47.4.28 (pack) | yes |
| `waystones` | `[14,)` | yes | `waystones-forge-1.20.1-14.1.21.jar` (`waystones.pw.toml`) | yes |
| `balm` | `[7,)` | yes | `balm-forge-1.20.1-7.3.44.jar` (`balm.pw.toml`) | yes |
| `yet_another_config_lib_v3` (YACL) | `[3,)` | yes | `yet_another_config_lib_v3-3.6.6+1.20.1-forge.jar` | yes |
| `xaerominimap` (Xaero's Minimap) | `(,26.2.0)` | yes | `xaerominimap-forge-1.20.1-26.6.0.jar` (version 26.6.0) | **no** (stopper) |

Notes:

- Balm is a mandatory dependency in the file, but Modrinth's list of required dependencies for 2.12.1 has four entries (Xaero's Minimap, Kotlin for Forge, YACL, Waystones) and no Balm (Measured by API). packwiz would not add Balm from Modrinth's list for this file. Balm is installed here (`balm.pw.toml`, `side = "client"`), so the gap has no effect on this pack. Read from the jar and the listing.
- Kotlin for Forge (the language loader of the file, `kotlinforforge` `[4,)`): installed `kotlinforforge-4.12.0-all.jar` (`kotlin-for-forge.pw.toml`). Its range is met by the file name. Its own metadata was not read.
- Xaero's World Map is not a dependency in `mods.toml`, but the file's Mixins target World Map classes (`xaero.map.*`). The installed World Map is `xaeroworldmap-forge-1.20.1-1.47.0.jar`. All of those targets exist in it (Measured, see Conflicts).
- Xaero's Minimap 2.12.1 requires `xaerominimap` 26.6.0 to be out of range; the file 2.11.1 has no Minimap entry at all.
- Side: client. Measured: the Mixin config has only a `client` list; the entrypoint is `ForgeEntrypointClient`; the mod has no server code. Modrinth: `client_side = required`, `server_side = unsupported`. The pack's `side` for a metafile would be `"client"` (not in the pack yet).
- Modrinth's `mods.toml` lists `xmxw` `loaderVersion` of Kotlin for Forge; no other side field.

## 7. Conflicts with the installed mods

### Mods with the same function

- Xaero's Minimap 26.6.0 (installed) has its own Waystones integration. The class `xaero.hud.compat.mods.SupportWaystones` registers for `KnownWaystonesEvent` and `WaystoneUpdateReceivedEvent` through Balm, and adds waypoints from Waystones; a mixin `xaero.common.mixin.waystones.MixinPlayerWaystoneManager` is also in the jar (Measured by `unzip -l` class names and `javap -p`, bytecode of `SupportWaystones` read). The Modrinth description and the author's comment on issue #45 (Claimed) say that this is the native support from 26.2.0. The function is the same: Waystones become Minimap waypoints. Whether the Minimap's own option is on by default was not read (its gate is `getWithConfigCheck`). So with both at once there could be two sets of the same waystones (inference; not run).
- XaeroPlus 2.37.2 (candidate 1): its source at tag `2.37.2` has no reference to Waystones (Measured: `grep -rli waystone` over the whole clone, no file). So XaeroPlus does not overlap this mod, although the candidates file expected a Waystones integration in it. That expectation was not confirmed.
- `xaeros-minimap-world-map-waystones-compatibility-forge` (candidate 3, not installed): jar `xaeros_waystones_compatibility-1.1 - 1.20.1.jar`, modId `w2w2`, classes `W2w2Mod`, `WaystoneActivatedPacket`, `XaeronCompatibility`; no Mixin config in the jar (read from its file list). It adds Waystones as waypoints on activation and on updates (Measured: its `W2w2Mod` methods `onWaystoneActivated` and `onWaystonesUpdate`). Its function is the same as this mod's, on the activation event. It is not installed, so no conflict with the installed set; if both were added, both would add Waystone waypoints (inference). Its dependencies: Forge `[47,)`, Waystones `[14.1.20,)`, Minimap and World Map optional.

### Options the installed mods already ship

- Xaero's Minimap `waypoints_all_sets`: default `false` (Measured, bytecode); the pack does not set it (`config/defaultoptions/extra/config/xaero/` has no such line). Consequence: the Waystone set is not drawn at first launch unless the player turns the option on (inference).
- Xaero's Minimap's own Waystones option: its key and default were not read (the gate `getWithConfigCheck` was not decompiled).
- Waystones (installed, `waystones.pw.toml`): free warps. The pack keeps the XP multipliers at 0.0 (`.claude/refs/issues.md` line 439, `by design`). This mod does not change warps.

### Mixin scan against the installed index

- Scanned: the candidate jar `xmxw-2.12.1+1.20.1-forge.jar` with `mixin_scan.py`, 37 Mixin rows on 12 target classes (`<work dir>/xaeroplus/xmxw/scan/xmxw.tsv`). Against `<work dir>/installed-mixins.tsv` (the index of the 196 installed jars, 151 of them with Mixin rows, 11,274 rows) with `mixin_overlap.py`: **0 hard conflicts**, and no shared row at all. No installed jar hooks any of the 12 target classes (`xaero.hud.minimap.*`, `xaero.common.minimap.waypoints.Waypoint`, `xaero.map.world.MapWorld`, `xaero.map.mods.*`, `net.minecraft.server.MinecraftServer`). The installed Xaero hooks are on other classes (Combined Arms on `MinimapFBORenderer`, `RadarRenderer`, `MinimapElementMapRendererHandler`; Create and Combined Arms on `GuiMap`). Names are compared as written, so this is only a name check.
- Targets against the installed jars (Measured by `javap`): the 11 Xaero classes exist in Minimap 26.6.0 and World Map 1.47.0. Of the methods the Mixins name, all exist except `Waypoint.setInitials` and `Waypoint.setWaypointColor` (in `WaypointMixin`'s `@Inject` method list, not in Minimap 26.6.0's `Waypoint`). The inject names other methods too, so the injector should still apply (inference; not run). The same two names are missing in 2.11.1.
- Run for 2.11.1 too (`scan211/`): the same 12 targets, the same 0 shared rows, the same two missing names.
- For a resource pack or a shader pack this check does not apply.

### Other conflicts

- The Sable issue (#45, Waystones Sable on a contraption) is not a conflict between installed mods; the pack has no Sable.
- The pack's Waystones use: the free warps of `.claude/refs/issues.md` line 439 are not affected by this mod (no warp code in the source).
- The Minimap profile of the pack, `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (`.claude/refs/settings.md`): it sets no key of this mod; the mod's own config is absent.

## 8. Issues

Source: the GitHub issue list of the repository, read through WebFetch (25 of 31 issues visible; the page shows closed dates) and the single issues #27, #44 and #45 (WebFetch summaries, Claimed). Open issues: 0 (search result). The repository was archived on 2026-08-30.

- Compatibility: #45 "Sable and contraption problem" (opened 2026-07-12 by a reporter on NeoForge 1.21.1 with Xaero's mod 2.11.1, Create Aeronautic and Waystones Sable; a Waystone on a contraption is drawn about 20 km away; closed "as completed" on 2026-08-27 with the comment that Xaero's Minimap 26.2.0 and later support Waystones natively; no fix in the repository; not 1.20.1). #43 "Mod doesn't work at all in Fabric in 2.9.0" (Fabric, closed; not applicable to Forge).
- Conflicting: the 26.2.0 range of this file (stopper above). Also #45 as above.
- Bugs: #40 "Waypoints stay when switching dimensions through the world map" (priority Urgent, closed 2026-03-21); #41 "Waypoints through Dimension Toggle are displayed at incorrect coordinates" (closed 2026-04-08); #42 "Waypoints Set bleeding within Xaero's World Map search feature" (priority High, closed 2026-04-24); #37 "The shortcut for the custom waypoint menu is still using the default key" (closed 2026-04-25; the key was not read); #17 "No Waypoints in World Map View?" (closed 2026-01-23).
- Crash: #38 "Game doesn't start with latest version of XMXW" (priority Urgent, closed 2026-03-16; version and loader not read); #29 "Failed to decode packet 'clientbound/minecraft:custom_payload'" (priority High, closed 2026-01-26); #27 "[1.20.1 Forge] Crash on game launch" (mod 2.3.3, Forge 47.4.4, closed 2026-01-24; the reporter says 2.3.4 fixed it, with the commit "fix: obfuscate mixins for forge"; the page does not tie the closure to the commit; Claimed); #24 "Mod causes crashes when trying to load" (closed 2026-01-23, no label; details not read); #44 "Setting the `waypoints_all_sets` parameter to `true` does not resolve the crash on the server" (Minecraft 1.21.1, mod 2.10.0, NeoForge; closed 2026-05-06 in commit `f2538ef`; not 1.20.1).
- Heavy: none listed among the 25 visible issues (the page was not searched for "performance").
- Complicated: #39 "Option to disable xmxw's waypoint sets" (closed 2026-04-24), #34 "Hide specific waypoints" (closed 2026-03-14), #36 "Waypoint icon mode" (closed 2026-03-14), each as a feature request.
- Game balance: none listed. Not checked whether the waypoints show Waystones the player has not activated (see Function; the code takes every waystone of the list).
- The README's Read-first note on YACL (see Function) is a known issue the author names, not a tracker entry.

## 9. Checks

`Func ✓ · Future ~ · DL MR+CF ~ · Build ~ · Conf ✓ (196 jars, 0 hard conflicts)`

- `Func ✓`: read from the source at `v2.12.1` and the jar (Measured by reading).
- `Future ~`: last release, last commit and archive status are measured or read; the "archived", "0 open issues" and issue details are WebFetch summaries of GitHub pages, because `gh` was refused for the repository (Claimed).
- `DL MR+CF ~`: Modrinth count measured (API); CurseForge count is a WebFetch summary, and the CurseForge file list was not read.
- `Build ~`: the jar was read (loader, `mods.toml`, Mixins, hashes) and all 1.20.1 Forge files were read. The newest file fails its dependency on the installed Xaero's Minimap 26.6.0 (stopper); the older 2.11.1 declares no Minimap entry, but it was not run.
- `Conf ✓`: Mixin scan of the candidate jar against the installed index of 196 jars (151 with Mixin rows): 0 hard conflicts, 0 shared rows. Target and method names checked with `javap` against Minimap 26.6.0 and World Map 1.47.0.

## 10. Not checked

- Nothing was run: no game, no Forge start, no Mixin apply. The Forge refusal of 2.12.1 and 2.12.0 is an inference from FML's dependency rule.
- Whether 2.11.1 works with Xaero's Minimap 26.6.0 (its two Mixin method names absent in 26.6.0 are not fatal by inference; not run).
- Whether Xaero's Minimap's own Waystones option is on by default, and what the mod's waypoints look like next to it: the gate `getWithConfigCheck` and the key of that option were not decompiled.
- Whether the Waystones server data includes unactivated waystones (the server side of Waystones was not read).
- The CurseForge file list and its 1.20.1 Forge files (curl is blocked; WebFetch showed none).
- The six issues of the 31 that were not visible, and the full text of the issues beyond the summaries.
- The ModdableWaypoint API (`api/`) for other mods, and the `MixinPlugin`'s `shouldApplyMixin` logic (bytecode, not read): whether the World Map Mixins apply without World Map.
- `XMXWClient.kt` lines after 200 and `XMXWWorldData.kt` (save-file use): not read in full.
- Kotlin for Forge's own `mods.toml` (the installed jar's metadata was not located).
- The keybinding issue #37's key: the mod registers none, so the key rule has nothing to check here.
- Whether the mod's teleport command is available to a player on a server (the command is not checked).
