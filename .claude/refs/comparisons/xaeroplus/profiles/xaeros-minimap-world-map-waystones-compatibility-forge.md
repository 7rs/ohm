# Profile: Xaero's Minimap & World Map - Waystones Compatibility (`xaeros-minimap-world-map-waystones-compatibility-forge`)

Topic: `xaeroplus`. Date of the reads: 2026-12-07. Facts only: no comparison with other candidates, no ranking, no recommendation.

Labels: **Measured** (a tool output of this run: API, hash, `javap`, `grep`, the Mixin scan), **Measured by reading** (the author's source or the jar's bytecode read by a person or a model, not run), **Claimed** (README, listing, changelog, issue text), **inference** (my reasoning from the above).

Stopper: none. The jar is a Forge build for 1.20.1 (see Release).

Evidence in the work directory `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-minimap-world-map-waystones-compatibility-forge/`: `proj.json`, `versions.json` (Modrinth API), `jar/xaeros_waystones_compatibility-1.1.jar` (and `jar/x/`, the extracted jar), `src/repo/` (clone of `main`, commit `7597017`), `src/master/` (clone of `master`, commit `ae1e7e6`), `mixins.tsv` (empty scan of this jar), `wayx/` (extracted Waystones 14.1.21, for the event senders).

## 1. Identity

- Name: Xaero's Minimap & World Map - Waystones Compatibility. The jar's `mods.toml` shows the display name "Xaero's Map - Waystones Compability" (typo, Measured). Modrinth title and CurseForge title: "Xaero's Minimap & World Map - Waystones Compatibility" (Measured).
- Mod id: `w2w2` (Measured, `mods.toml`). Packages `fr.shoqapik.w2w2` (Measured).
- Slug: `xaeros-minimap-world-map-waystones-compatibility-forge` (Modrinth id `7mLhyqIY`, Measured). CurseForge slug: `xaeros-minimap-world-map-waystones-compability` (with the typo; Measured by WebFetch, the page loaded).
- Kind: mod, client and server (Modrinth `client_side` and `server_side` both `required`, Measured).
- Modrinth: https://modrinth.com/mod/xaeros-minimap-world-map-waystones-compatibility-forge
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeros-minimap-world-map-waystones-compability
- Repository: https://github.com/PreciseModpacker/Xaeros-Waystones-Compatibility (default branch `main`; the GitHub issue page resolves under an older owner name `ArcaneAlloy`, Measured by WebFetch). Modrinth lists the same as "View source" (Measured). Modrinth team: `arcanealloy`, role Owner (Measured). The Modrinth body credits "Shoqapik12" (Claimed).
- Official site: none. Discord: https://discord.gg/RjWCgrnBZz (Claimed, Modrinth body).
- Wiki: none (Modrinth `wiki_url` null, Measured).

## 2. Release

Newest 1.20.1 Forge file (Modrinth, Measured):
- Version `1.1`, Modrinth version id `NujdXicM`, loaders `["forge"]`, game versions `["1.20.1"]`, release type `release`.
- File name: `xaeros_waystones_compatibility-1.1 - 1.20.1.jar`, 325,969 bytes.
- Date published: 2026-03-21T21:44:32Z.
- SHA-1 `d88355bcf6d731c067ed49146a090758356bd028`, SHA-512 `b9df76f1b55cfc5b3f8b1526007366e9165db935…`. The downloaded file matches the SHA-1 and the SHA-512 prefix (Measured).
- CurseForge lists the same build as "Xaero's - Waystones Compatibility - Forge - 1.20.1 - 1.1.jar", dated Mar 20, 2026, release (Measured by WebFetch; the hash was not compared).
- Older 1.20.1 build on Modrinth: `1.0` (2023-09-22), with Xaero's Minimap and Waystones as required dependencies (Measured, API). Not the newest.

Loader and Minecraft range, from the jar (Measured by reading `META-INF/mods.toml`):
- `modLoader="javafml"`, `loaderVersion="[43,)"`.
- Dependency `forge` mandatory, `versionRange="[47,)"`, `side="BOTH"`.
- No Minecraft version range in the file. The 1.20.1 target is from Modrinth's `game_versions` (Claimed). The class files use Forge's SRG method names of 1.20.1 (for example `m_91087_` for `Minecraft.getInstance`, Measured by `javap`), so the jar is a Forge build for the 1.20.1 names (inference).
- `pack.mcmeta` is the template (`pack_format` 9, description "examplemod resources"), and the jar has no assets: it is not a resource pack (Measured).
- Manifest: `Implementation-Version: 1.0.3`, `Implementation-Timestamp: 2026-03-20T20:21:06+0100` (Measured). The `mods.toml` says `version="1.1"`. The two disagree inside the same jar (Measured).

It loads on Forge 1.20.1: yes, inference from the `mods.toml` (javafml, Forge `[43,)` loader and `[47,)` dependency, the installed Forge is 47.4.28 in range). No run was made.

## 3. Downloads and future

- Downloads, Modrinth: 1,447,460 (project total, counted 2026-12-07 by API, Measured).
- Downloads, CurseForge: 16,051,443 on the "Details" panel of the project page, counted 2026-12-07 (WebFetch, Measured by reading the fetched page). Its total covers all loaders and versions the page lists (Forge and NeoForge; inference from the page listing 1.21.1 and 1.19 files too). The two counts are not the same measure.
- Last Forge 1.20.1 release: 2026-03-21 (Modrinth).
- Last upload on any loader: 2026-04-24, NeoForge `2.1.0` for 1.21.1 and 26.1.x (Modrinth versions, Measured). CurseForge "Last updated" Apr 24, 2026 (Measured).
- Last commit on the default branch `main`: 2026-02-12, `7597017`, "Complete description" (Measured, `git clone --depth 1`). The GitHub badge for the Mod List reads this date.
- Last commit on `master`: 2026-03-20, `ae1e7e6`, "Se actualizo dependencias" (Measured). Its `build.gradle` says `version = '1.0.3'`.
- Other remote branches: `neoforge-1.21.1`, `neoforge-26.1.2`, `testing` (Measured, `git ls-remote --heads`). Not read.
- No tags on the remote, no GitHub releases ("There aren't any releases here", Measured by WebFetch).
- Open issues (GitHub, WebFetch on the default filter, 2026-12-07; Measured by reading the page): 9 open. Numbers 3 to 11 (see section 8). Closed issues were not shown.
- Direction the author states (Claimed): the Modrinth body says the mod is the successor of Waystones2Waypoints, which is discontinued, and that a new mod was made for Forge 1.19.2 to 1.20.1. The 1.1 changelog (Modrinth, Claimed) says: no crash in multiplayer, no longer requires Xaero's Minimap as a dependency, "should be compatible" with Xaero's Minimap Fair-Play Edition, and a sharestore multiplayer fix (link to issue 5 of the `ArcaneAlloy` repository). No roadmap.

## 4. Function

What it is: a client and server bridge: when a player activates a Waystone (the `waystones` mod), a waypoint is added to Xaero's Minimap's waypoint list, so it is shown on the minimap and on the World Map (Claimed, Modrinth and CurseForge; the World Map part is inference, see below).

What the jar does (Measured by reading `javap -p -c` of the three classes `W2w2Mod`, `WaystoneActivatedPacket`, `XaeronCompatibility`; the referenced members were checked against the installed jars, see section 7):

1. Server side, `W2w2Mod.onWaystoneActivated(WaystoneActivatedEvent)`: for a player that is not `isLocalPlayer()`, it sends `WaystoneActivatedPacket(waystone.getPos(), waystone.getName())` to that player on channel `w2w2:main`.
2. Client side, `WaystoneActivatedPacket.handlePacket`: an empty name becomes "Unnamed Waystone"; the name `invalid` is dropped; if `xaerominimap` is not loaded, nothing happens. Otherwise `XaeronCompatibility.addWaypoint(pos, name)` creates a new `Waypoint` at (x, y+2, z), with the name, the symbol (first character of the name), a random colour index (`Math.random` times 16), and adds it to the current world's waypoint list. It does not look for an existing waypoint at the same place (Measured: no call to `getWaypoint` in this method). Then it calls `ModSettings.saveWaypoints(current world)`: the file is written on each call.
3. Client side, `W2w2Mod.onWaystonesUpdate(WaystoneUpdateReceivedEvent)` (annotated `@SubscribeEvent`, Measured in the class file): if `xaerominimap` is loaded, it calls `XaeronCompatibility.addWaypoint(pos, name, waystone)`. That method looks for a waypoint at (x, y+2, z) and, if found, renames it and moves it to the waystone's position; if not, it adds one; then saves. This path is not in the public `main` source (see below).
4. Waystones 14.1.21 fires `WaystoneUpdateReceivedEvent` from `UpdateWaystoneMessage` via `WaystoneSyncManager.sendWaystoneUpdate`, which checks `PlayerWaystoneManager.isWaystoneActivated(player, waystone)` (Measured in the Waystones bytecode). So this update is sent for waystones the player has activated (inference from the check; not tested in game).

What it does not do (Measured by the classes): it does not remove a waypoint when a Waystone is removed or renamed by its own path (only the update path renames); it does not read or list all Waystones; it does not touch the World Map classes (no `xaero.map` reference in the jar); it has no Mixin, no keybinding and no config file.

Where the description and the source disagree:
- The source on `main` (version 1.0.1, `build.gradle`, `mods.toml` ranges Forge `[43,)`, Waystones `[11.4.1,)`) has only the activation path and no `WaystoneUpdateReceivedEvent` handler (Measured by reading `src/repo`). The `master` source (version 1.0.3, commit of 2026-03-20) has the update handler and the duplicate check, and the method names match the jar's classes (Measured by grep of `src/master`). But the jar's `mods.toml` does not match `master`'s: `version="1.1"` written in, a different display name, Forge `[47,)` and Waystones `[14.1.20,)`, where `master` has `${file.jarVersion}`, `[43,)` and `[11.4.1,)` (Measured). So the jar was not built from `master` as it stands (inference: the file was edited after the build, or built from another commit that is not public). The 1.1 source is not public (no tag, no release, Measured).
- Fair-Play: the Modrinth body and the CurseForge description say "This mod doesn't support the Xaero's Minimap (Fair-Play Edition)" (Claimed). The 1.1 changelog says it "should be compatible" now (Claimed). GitHub issue #4 "Not compatible with Xaero's Minimap fair-play edition" is open since 2023-12-10 (Measured). The Fair-Play build is not installed here, so this is not tested.
- Waystones versions: the Modrinth 1.1 entry lists no dependencies (Measured, `dependencies: []`), but the jar requires Forge `[47,)` and Waystones `[14.1.20,)` (Measured).

Category: Modrinth categories `game-mechanics`, `transportation`, `utility` (Claimed).

Behaviour that depends on the other mods: the client part does nothing without `xaerominimap` (the check is in the packet handler and in the update handler). The World Map is not referenced by the code: whether the World Map shows these waypoints is inference (the waypoint list is the minimap's; Xaero's shares the list between the minimap and the map, a fact of Xaero's and not read here).

## 5. Defaults

- Settings: the jar has no config file and no config code (Measured: no `ForgeConfigSpec` or config file in the jar). Nothing to set.
- The main feature (a waypoint on activation) is on whenever the jar is loaded on both sides, Waystones is loaded and `xaerominimap` is loaded on the client. There is no switch (Measured by the classes).
- Key bindings: the three classes reference no `KeyMapping` or `KeyBinding` (Measured, 0 references). The mod binds no key, so nothing to compare with the key rule of `.claude/refs/notes.md` line 11 (Measured).

## 6. Dependencies and side

From `mods.toml` (Measured by reading) and the installed index:

| Dependency | Required | Range in the jar | Installed | In range |
|---|---|---|---|---|
| `forge` | mandatory, side BOTH | `[47,)` | Forge 47.4.28 | yes |
| `waystones` | mandatory | `[14.1.20,)` | Waystones `waystones-forge-1.20.1-14.1.21.jar` | yes |
| `xaerominimap` | optional, side CLIENT | `[0,)` | Xaero's Minimap 26.6.0 | yes (no effect without it, see section 4) |
| `xaeroworldmap` | optional, side CLIENT | `[0,)` | Xaero's World Map 1.47.0 | yes (not used by the code) |

Modrinth lists no dependency and says both sides are `required` (Measured). Cloth Config, Kotlin for Forge and YACL are not used by this jar (Measured: no reference).

Side (Measured by reading): the server part (the event handler and the packet send) and the client part (`DistExecutor.unsafeRunWhenOn(Dist.CLIENT, …)` in the packet handler). The network channel `w2w2:main` is a Forge `SimpleChannel` whose client and server accepted-version tests are both `"1"` (Measured, `invokedynamic` on the string `"1"`). Inference from Forge's network rules (not read in the Forge source): a client without the mod has no `"1"` version for this channel, so a server with the mod refuses it. That is the reason the author gives for "both sides" (Claimed). GitHub issue #6 reports that players cannot log in without this mod and Xaero's (section 8), which fits this.

Install side in the pack: `side = "both"` is the Modrinth environment (`client_and_server`). The pack's `side` for this metafile is not set here.

## 7. Conflicts with the installed mods

Same function: no installed mod adds waypoints on Waystone activation (Measured by the names of the 196 installed jars and by the Waystones 14.1.21 classes: the only Waystones integration referenced is `JourneyMapIntegration`, which is not installed as a mod here, and no Xaero reference is in the Waystones jar, Measured by `grep -ril xaero`).

Options the installed mods already ship on the same function: none found for waystone waypoints. Xaero's Minimap 26.6.0 and World Map 1.47.0 are the target of this mod and have their own waypoint settings (`.claude/refs/settings.md` lines 160 and the minimap profile), not read here. `.claude/refs/settings.md` and `.claude/refs/notes.md` have no entry for this mod (Measured by grep of "waystone" and "waypoint"; the Waystones lines there are about warp costs and the title mod).

Mixin scan (Measured, `mixin_scan.py` on the jar): 0 rows. The jar has no `mixins.json`, no `@Mixin` class (the scan found none). Compared with `installed-mixins.tsv` (196 installed jars, 151 with Mixin rows, 11,274 rows; the index file), `mixin_overlap.py` gives no hard conflict and no shared method. Hard conflicts (same Redirect or ModifyConstant call, or an Overwrite on a hooked method): **0**. Installed mods hook these Xaero classes (29 rows): `GuiMap` (Combined Arms, Create), `GuiUpdateAll` (Jtrans), `DropDownWidget` (Combined Arms), `MinimapFBORenderer` (Combined Arms), `MinimapElementMapRendererHandler` and `RadarRenderer` (Combined Arms). None of the Xaero methods this jar calls (`XaeroMinimap.getSettings`, `ModSettings.saveWaypoints`, `WaypointsManager`, `WaypointSet.getList`, `Waypoint` constructor and setters, `IXaeroMinimapClientPlayNetHandler.getXaero_minimapSession`) is among these hooks (Measured, the names as written).

Member check: the jar's calls were checked against the installed jars with `javap` (Measured): the classes `xaero.common.core.IXaeroMinimapClientPlayNetHandler`, `xaero.common.XaeroMinimapSession`, `xaero.common.minimap.waypoints.WaypointsManager`, `WaypointSet`, `Waypoint` (constructor `(int,int,int,String,String,int,int,boolean)` and the setters `setName`, `setSymbol`, `setX`, `setY`, `setZ`), `xaero.minimap.XaeroMinimap.instance`, `ModSettings.saveWaypoints(WaypointWorld)`, and in Waystones 14.1.21 `WaystoneActivatedEvent`, `WaystoneUpdateReceivedEvent`, `IWaystone` (`getPos`, `getName`) all exist with the used signatures. A mismatch is not seen in this check, but the check is a name and signature match, not a run.

Overlap with **XaeroPlus** (not installed, tag 2.37.2 `693f03aa`, cloned with `--depth 1`): a search of every file of the clone (`grep -ri waystone`, excluding `.git`) finds **0** matches. So XaeroPlus at 2.37.2 has no Waystones integration in its source (Measured). The notes of `candidates.md` (line 87) listed a "Waystones integration" of XaeroPlus as an open question: that premise is not in the source (Measured).

Overlap with **Xaero's Maps x Waystones** (`xaeros-maps-x-waystones`, not installed; Modrinth 2.12.1 for 1.20.1 Forge, released 2026-08-30): both react to the Waystones update event `WaystoneUpdateReceivedEvent` and both place waystone markers on the Xaero maps. Its code (Measured by reading `dev/alinco8/xmxw/XMXWClient.kt` of the sources jar) builds its own waypoint set named "Waystones (by XMXW)" from the full list the server sends (`WaystonesListReceivedEvent`), and updates from the update event. This jar adds its own waypoint to the default set on activation. Both can therefore show a marker at the same place (inference: two sets, both drawn). This is an overlap of function, not a Mixin hard conflict: the Mixin scan of Xaero's Maps x Waystones (37 rows on Xaero classes, `MinimapWorld`, `WaypointSet`, `WaypointIO.saveWaypoints` (Redirect), `WaypointTeleport.teleportToWaypoint` (Redirect), `Waypoint` setters) against the installed index gives no hard conflict (Measured, `mixin_overlap.py`, output `{}`). Separately, its `mods.toml` requires `xaerominimap` in the range `(,26.2.0)`, mandatory (Measured by reading). The installed Xaero's Minimap is 26.6.0, which is outside that range (inference: Forge would not load Xaero's Maps x Waystones with the installed Minimap; this is for the profile of that candidate to confirm).

Settings the pack ships that touch this: none for this mod.

## 8. Issues

GitHub open issues (WebFetch of the default filter, 2026-12-07, Measured by reading the list; bodies not read except #4):

- Compatibility:
  - #4 "Not compatible with Xaero's Minimap fair-play edition", open, opened 2023-12-10 (https://github.com/PreciseModpacker/Xaeros-Waystones-Compatibility/issues/4). The body reports that Minecraft does not load with the Fair-Play build installed (a 1.18.2 pack, Forge 40.2.14 in the report). No comments visible.
  - #6 "mod prevents players from logging in without this+xaeros installed", open, opened 2024-09-23 (title only, body not read). Matches the channel analysis in section 6.
  - #7 "Fabric 0.16.5?", open, 2024-10-06 (a question about another loader, title only).
- Conflicting: #4 (above) is the only one with a conflict in the body.
- Bugs:
  - #9 "Crash after re-enter on world", open, 2026-01-10 (title only).
  - #10 "Crash with Epic Fight", open, 2026-01-14, 2 comments (title only; a compatibility crash).
  - #11 "Cannot invoke ... because ... is null during startup", open, 2026-09-17 (title only; the newest open report).
- Heavy: none in the titles.
- Complicated: none in the titles.
- Game balance: none.
- Suggestions (not problems): #5 "Option to not display waypoints as Local", 2024-01-02 (the mod has no option: section 5), #8 "Switch waystone select menu for a map", 2025-05-22. #3 typo in the name, 2023-10-17.
- Modrinth page (Claimed): "This mod doesn't support the Xaero's Minimap (Fair-Play Edition)".

Other facts relevant to the risk (Measured by reading the jar): each activation writes the whole waypoint file of the current world (`saveWaypoints`), and each activation adds a new waypoint without a check (section 4). No performance issue is listed on the issue page.

## 9. Checks

`Func ~` (the jar is read in bytecode and the 1.0.1 and 1.0.3 sources are read, but the 1.1 source is not public and the jar's `mods.toml` differs from `master`); `Future ✓`; `DL MR+CF ✓` (2026-12-07); `Build ✓` (jar hash, `mods.toml` ranges, installed Forge and Waystones in range); `Conf ✓` (196 installed jars scanned against the index of 151 jars with Mixin rows; this jar has 0 rows; 0 hard conflicts).

## 10. Not checked

- Fair-Play behaviour: the Fair-Play build is not installed, so neither the author's "not supported" nor the changelog's "compatible" was tested.
- Runtime: nothing was launched, no waypoint was created in a game, and the behaviour above is from the bytecode.
- The 1.1 source: not public. The check against `master` 1.0.3 compared method names, signatures and `mods.toml` only, not the bytecode of a rebuild.
- Other branches `neoforge-1.21.1`, `neoforge-26.1.2`, `testing` and the commits of `master` before 2026-03-20: not read.
- GitHub: `gh api` on this repository returned 403 ("GitHub access to this repository is not enabled for this session"), so the issue list and the releases come from WebFetch, the closed issues and the bodies (except #4) were not read.
- Forge's network rule for an absent client version: not read in the Forge source (section 6 is inference).
- Waystones: the frequency of `WaystoneActivatedEvent` (on every use or only on the first) and the exact conditions of `sendWaystoneUpdate` callers were not traced beyond the sender classes.
- CurseForge file: its hash and size were not compared with the Modrinth file; the CurseForge page was read by WebFetch, not by its API.
- XaeroPlus (2.37.2): searched by grep only; not run.
- Xaero's Maps x Waystones: read only as far as its `mods.toml`, its Mixin rows and its client source; its jar was not run and its 1.20.1 build is not profiled here.
