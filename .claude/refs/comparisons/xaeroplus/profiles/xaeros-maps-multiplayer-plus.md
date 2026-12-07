# Profile: Xaero's Maps: Multiplayer+ (`xaeros-maps-multiplayer-plus`)

Date: 2026-12-07. Topic: `xaeroplus`. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-maps-multiplayer-plus/` (jar, clone, README, Mixin rows). Facts only; no ranking.

Top line: **the 1.20.1 Forge file loads on Forge 1.20.1** (Measured by reading: `META-INF/mods.toml` in the jar, `modLoader = "kotlinforforge"`, Forge `[46,)`, pack has 47.4.28). No stopper found on the Forge side. One fit issue for the pack's server: `yet_another_config_lib_v3` is a mandatory dependency and the pack ships YACL as `side = "client"` (see section 6).

## 1. Identity

- Name: Xaero's Maps: Multiplayer+ (`modId` `xmmp`, `displayName` in `mods.toml`).
- Slug: `xaeros-maps-multiplayer-plus` (Modrinth project id `stTaMuWa`).
- Kind: mod (Forge, Fabric, NeoForge builds; the 1.20.1 build is Forge only).
- Modrinth: https://modrinth.com/mod/xaeros-maps-multiplayer-plus
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeros-maps-multiplayer-plus (project id 1525919 from the badge in the README; read with WebFetch, `curl` is blocked by Cloudflare).
- Repository: https://github.com/Alinco8/XaerosMaps-MultiplayerPlus (license MIT, Measured by API on Modrinth: `license.id = MIT`).
- Official site: none listed (Modrinth `wiki_url` and `discord_url` empty). Wiki: none (the CurseForge page lists none, WebFetch). The README is the only documentation.
- Issues: https://github.com/Alinco8/XaerosMaps-MultiplayerPlus/issues

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Measured, Modrinth API):

- Version: `1.2.4+1.20.1-forge`, release type `release`, published 2026-10-27T21:06:50Z.
- File: `xmmp-1.2.4+1.20.1-forge.jar`, 8,639,752 bytes.
- Hash: sha1 `dfc6bd54dec43bff623f1fb86f389f7f8eb5c819`. Downloaded to the work directory and hashed here: the same sha1 (Measured).
- Git tag of the source: `v1.2.4` = commit `8c747323ece9c0f185e5280390f1d4b8c38847bf` (2026-10-27T21:05:34Z, "chore(release): v1.2.4").
- Loader and range, read from the jar (Measured by reading `META-INF/mods.toml`): `modLoader = "kotlinforforge"`, `loaderVersion = "4.12.0"`. Dependencies: `forge` `[46,)` mandatory; `kotlinforforge` `[4,)` mandatory; `yet_another_config_lib_v3` `[3,)` mandatory; `xaeroworldmap` `[1.40,)` not mandatory; `xaerominimap` `[25,)` not mandatory. No `fabric.mod.json` and no `neoforge.mods.toml` in this jar, so it is a Forge-only build. The `mods.toml` has no `side` field.
- Minecraft range: the build is for 1.20.1 (`Stonecutter-Node-Project: 1.20.1-forge` in the manifest). Modrinth lists this file for `1.20` to `1.20.4` (Claimed by the listing).
- Earlier 1.20.1 Forge files on Modrinth (all release): 1.2.3 (2026-10-19), 1.2.2 (2026-10-15), 1.2.1 (2026-10-15), 1.2.0 (2026-10-13), 1.1.2, 1.1.1, 1.1.0, 1.0.1, 1.0.0, 0.4.0, 0.3.2, 0.3.1, 0.3.0, 0.2.2, 0.2.1, 0.2.0. The newest is 1.2.4.
- CurseForge: the page (WebFetch, 2026-12-07) shows its recent files as 26.x builds and no 1.20.1 Forge file in the visible list ("19 Versions" more are not shown). Not verified on CurseForge; the Modrinth file is the one profiled.

## 3. Downloads and future

- Downloads, Modrinth: 46,604 (API, 2026-12-07; the same figure as the brief).
- Downloads, CurseForge: 107,031 (WebFetch of the page, 2026-12-07, shown as "107.0K"; the figure is from a rendered page, not the API). Measured by reading the page, not the API.
- Last release: 1.2.4, 2026-10-27 (Measured). The release tag `v1.2.4` was made on that date.
- Last commit on the default branch `main`: `faa26d1d173b815a9cb6d290a5a220aa418e5c4f`, 2026-12-05T17:17:01+09:00, "chore(deps): update dependency thedarkcolour:kotlinforforge-neoforge to v6.5.0" (a Renovate dependency bump on the NeoForge line; Measured with `git clone --depth 1 --branch main`).
- Open issues: 3 shown (WebFetch, 2026-12-07; the page shows "Open 3 (3)"). Pull requests: 5 shown. The Closed tab shows no closed issues in the WebFetch rendering (not verified; the GitHub API returned 403 for this session, see section 10).
  - #118 "Waypoint set sync" (opened 2026-12-07, feature request from a user, label Backlog, no reply). Its first sentence: "I am very looking forward to waypoint sync, which will make things easier on the server".
  - #77 "Mod won't work" (opened 2026-10-17, bug, 8 comments, open). See section 8.
  - #9 "Dependency Dashboard" (Renovate, opened 2026-10-02, not a bug).
  - #5 "[README] updates may be slower for a while" (pinned notice, opened 2026-09-23; not in the open count).
- Direction the author states (Claimed, README section "Planned", repository `main`): make the Xaero's features that need a server work with the standalone and plugin variants too (for example player icons on the map); server-side map generation (for areas not yet loaded); waypoint set sync; direct waypoint sharing; server-managed waypoint sets. None of these is in the 1.2.4 source (Measured by reading: no waypoint or player-position packet exists, see section 4).
- Activity: the last feature-bearing change is 1.2.x (2026-10-13 to 2026-10-27, 1.2.0 to 1.2.4). No release for 1.20.1 since 2026-10-27 (about 6 weeks before 2026-12-07). Interpreted: maintained, but slower since October (inference).

## 4. Function

What it is for (Claimed, Modrinth description): "Adds more multiplayer features to Xaero's Minimap/World Map". The source (Measured by reading, tag v1.2.4) shows one function: **it syncs Xaero's World Map tiles between the players of one server**.

How it works (Measured by reading):
- The client uploads the map tiles it writes to its World Map (`onTileWritten` in `XMMPClient`), per dimension and per layer: surface (`SURFACE`) and the cave layers (`FULL_CAVE`). Each tile is a 16x16 grid of block states with heights, top height, biome, light, glowing flag and overlays (`XaeroController.readBlocksOrNull`, `TilePayloadCodec.BlockData`).
- The server stores them per dimension under the world save: `<world>/xmmp/world_map/<namespace>/<path>/` (`XMMPServer.onServerStarted`, `ServerSession.getRegionStore`).
- A client joining a dimension receives a region index (revisions), then chunk data for regions it asks for (`S2CRegionIndex`, `S2CChunkData`, `S2CRegionSyncDone`). Requests are rate-limited (`regionRequestRateLimit` 10/s, burst 20; upload 200/s, burst 64).
- The server does not generate terrain. Only tiles that some client has explored and uploaded exist on the server (Measured by reading; the README lists server-side generation as planned).
- Cave layers: with `syncCaves` on (default), the mod forces Xaero's cave mode to the full-cave value in both the World Map (`MapDimensionMixin`) and the Minimap (`SupportXaeroWorldmapMixin`, `ModifyReturnValue` on `getCaveModeType`). The README FAQ says the World Map's own cave layers then stop working (Claimed by the README; the mixin code is Measured by reading).
- Standalone and plugin variants: the README describes a Bukkit-style plugin (`xmmp-plugin.jar`) and a separate standalone server (`xmmp-standalone.jar`, default port 25580). In the Forge jar, standalone is used only when a world has a `serverAddress` in the client config; the default is empty, so the mod uses the Minecraft connection (Measured by reading `ClientPacketSender.create`).
- Update checker: on join, the client asks the Modrinth API for newer versions of project `stTaMuWa` when `checkUpdate` is true (default true; Measured by reading `ClientSession` and `UpdateChecker`). The mod sends this request to Modrinth, not to the server.

What it does not do (Measured by reading the packets, the server and the entrypoints):
- No player positions, names or icons are sent. The packets are handshake, dimension sync, region index, region request, chunk data, region-sync done, chunk upload and upload/download acks (`core/network/packet/`). Player icons on the Minimap are a Xaero's Minimap feature (Claimed by the README: set `everyone_tracks_everyone` to `true` in `config/xaero/lib/common.cfg`); this mod does not change that setting (no reference to it in the source; the pack's shipped Xaero config does not set it either).
- No waypoint sync, no waypoint sharing, no server-managed waypoint sets (all in the README "Planned" list).
- No permission or whitelist check on who may upload or download (grep for permission, op, whitelist: no hits). Any player with the mod on a server that runs the server part shares and receives tiles.
- No per-area, per-player or per-dimension switch in the config; the only switch on the shared data is `syncCaves`.
- No keybindings: the source has no `KeyMapping` or `KeyBinding`.
- No dependency on Waystones, Baritone or WorldTools (grep: no hits in `src`, `core`, `plugin`, `standalone`).

Category: multiplayer map sync (an addon of Xaero's World Map and Minimap). Client and server.

Description and source disagreement: the description says "more multiplayer features" in general, and the source has only tile sync. The README's planned list names player icons for standalone and plugin, which shows that player icons are not part of the mod's own sync.

## 5. Defaults

Client (`config/xmmp.toml`, `XMMPConfig`, Measured by reading):
- `flushInterval = 5000` ms (cursor store flush).
- `checkUpdate = true` (Modrinth version check on join).
- `downloadWindow = 128` (chunk downloads in flight).
- `worlds = {}` (no standalone server address; standalone off).
- No client switch turns off the tile upload or the download. The client sends `isWorldMapLoaded` in the handshake (`ClientSession.onHandshake`), so the sync is on whenever the World Map is loaded and the server has the part.

Server (`config/xmmp-server.toml`, `ServerConfig`, Measured by reading; the file is written at first server start by `ConfigIO.loadOrInit`):
- `enableChunkValidation = true`, `regionFlushInterval = 30000` ms, `maxDownloadWindow = 256`, `downloadRateLimit = 200.0`, `downloadBurst = 64.0`.
- `shared.syncCaves = true` (cave layers are synced by default; README FAQ confirms "it is by default").
- `shared.uploadWindow = 64`, `uploadRateLimit = 200.0`, `uploadBurst = 64.0`, `regionRequestRateLimit = 10.0`, `regionRequestBurst = 20.0`.

Main feature on by default: yes, on a server with the server part and a client with World Map loaded: surface tiles and cave layers are uploaded and downloaded (Measured by reading the defaults and the handshake). Not run in the game.

Keys (against the key rule of `.claude/refs/notes.md` line 11 and `.claude/refs/settings.md` lines 50 to 53): the mod registers **no key binding** (grep for `KeyMapping`, `KeyBinding`, `registerKey` in `src`, `core`, `standalone`: no hits). Nothing to check against the function keys, number keys or the Z, X, C, V, G, B, Tab and left Alt rule. The mod's only menu is its YACL config screen, under the Mods menu (`ConfigScreen.kt`).

Shipped settings in the pack: none. The pack has no `config/xmmp*` file and no `extra/config/` copy.

## 6. Dependencies and side

Required mods (from the jar's `mods.toml`, Measured by reading; Modrinth dependency list in brackets, Claimed):

| Mod | Range in `mods.toml` | Mandatory | Installed | In range | Side in the pack |
| --- | --- | --- | --- | --- | --- |
| Forge | `[46,)` | yes | Forge 47.4.28 | yes | pack |
| Kotlin for Forge (`kotlinforforge`) | `[4,)` | yes | `kotlin-for-forge`, file `kotlinforforge-4.12.0-all.jar` (version from the file name; its `mods.toml` was not found in the jar) | yes (by file name) | `both` (metafile) |
| YACL (`yet_another_config_lib_v3`) | `[3,)` | yes | `yacl`, file `yet_another_config_lib_v3-3.6.6+1.20.1-forge.jar` | yes (by file name) | **`client` (metafile)** |
| Xaero's World Map (`xaeroworldmap`) | `[1.40,)` | no (Modrinth: required) | `xaeros-world-map`, `xaeroworldmap-forge-1.20.1-1.47.0.jar` (`mods.toml` read: 1.47.0) | yes | `both` |
| Xaero's Minimap (`xaerominimap`) | `[25,)` | no (Modrinth: optional, also the Mixins below) | `xaeros-minimap`, `xaerominimap-forge-1.20.1-26.6.0.jar` (version from the file name) | yes | `both` |

- The Modrinth dependency list (Claimed) also names these, and nothing else. The bundled `dev.alinco8.xmmp.core` library and the MixinExtras and zstd-jni libraries are jar-in-jar, so they need nothing installed.
- Conflict-looking point (inference from Forge's rules): the `mods.toml` lists YACL as mandatory with no `side` field, and a Forge `side` field defaults to both sides. So a dedicated server must also have YACL installed. The pack's YACL is `side = "client"`, so the pack's server would not install it. If the candidate is added, YACL needs `side = "both"` in its metafile, and the YACL jar would have to load on a dedicated server (not checked; see section 10).
- Mixin config: `xmmp.mixins.json` has `"client": []` and four `compat` mixins. The Mixin plugin applies each `compat.<modId>.*` mixin only when that mod is loaded (`MixinPlugin.shouldApplyMixin`, Measured by reading). So without Xaero's World Map or Minimap the compat mixins are skipped.
- Side of the mod: both client and server (Claimed by Modrinth: `client_side` required, `server_side` required). Measured by reading: the common entrypoint registers the network channel and the server session on both sides; the client part runs from `ForgeEntrypointClient`. The pack side: `both` (the mod's metafile is not yet written; if added, `side = "both"`).
- Server part: the server uses the `core`/`server` code only. No class of that code imports `xaero.*` (grep of `core/src/main/kotlin/.../core/server` and `src/main/kotlin/.../server`: no hits). So a dedicated Forge server without Xaero's installed should load the server part (Measured by reading; the server was not started).
- Network: the Forge channel `xmmp:main` uses protocol version `"3"` (`XMMP.PACKET_VERSION`), accepted when missing or equal (`NetworkRegistry.acceptMissingOr("3")`). A client without the mod is accepted by the server; a client with another protocol version is refused by the channel (inference from Forge's `acceptMissingOr`; not run). The version `3` was read at tag v1.2.4 only; older 1.2.x builds were not compared.
- Server config location: `config/xmmp-server.toml` on the server, created at first start. It is not in `defaultconfigs/` (that folder is for `serverconfig/`, and this file is a plain config).
- Client config: `config/xmmp.toml` is written when the mod loads its config at init (`XMMP.onInitialize` calls `XMMPConfig.HANDLER.load()`, and `TomlConfigSerializer.load` saves the default file when it does not exist; Measured by reading). The mod therefore creates this file before Default Options runs (inference from the CLAUDE.md rule for Chloride and Oculus). A pack copy would go under `config/`, not `config/defaultoptions/extra/config/`, if one were ever wanted.

## 7. Conflicts with the installed mods

Same function among installed mods: none found. No installed mod syncs map tiles between players (inference from the installed list and from `.claude/refs/notes.md` and `.claude/refs/settings.md`; the comparison is the researcher's). Xaero's World Map and Minimap, the two mods this one extends, have no server sync in the installed versions (Claimed by the Xaero's names; not checked in their code).

Options that the installed mods already ship that interact:
- Xaero's World Map cave layers: while `syncCaves` is on, this mod forces the cave mode, and the README says the World Map cave layers are then disabled (Claimed by the README; the mixin code Measured by reading). The pack ships no Xaero's World Map cave setting (grep of `config/xaero` for cave: no hit; `config/xaero` has only `minimap`).
- Xaero's Minimap `everyone_tracks_everyone` (player icons): not set by this mod and not shipped by the pack. Its default in the installed Minimap was not read (see section 10).

Mixin scan against the installed index (`<work dir>/installed-mixins.tsv`):
- The index holds 196 installed jars (`dl_installed.py`: 196 metafiles, 196 jars, all hashes ok), and 151 of them carry Mixin rows, 11,274 rows (`mixin_scan.log`).
- The candidate jar: 9 Mixin rows in one jar (`mixin_scan.py`): `SupportXaeroWorldmapMixin` (CLASS, `ModifyReturnValue` on `getCaveModeType` of `xaero.common.mods.SupportXaeroWorldmap`), `MapDimensionMixin` (CLASS, `ModifyReturnValue` on `getCaveModeType` of `xaero.map.world.MapDimension`), `MapPixelAccessor` (CLASS, two `Accessor` for `light` and `glowing` on `xaero.map.region.MapPixel`), `MapWriterMixin` (CLASS, `WrapOperation` on `writeChunk` of `xaero.map.MapWriter`, INVOKE).
- `mixin_overlap.py` output: no rows. **Hard conflicts (same `Redirect` or `ModifyConstant` call, or `Overwrite` on a hooked method): 0** of the 196 installed jars. No installed row targets `xaero.map.MapWriter`, `xaero.map.world.MapDimension`, `xaero.map.region.MapPixel` or `xaero.common.mods.SupportXaeroWorldmap`. Hooks on the Xaero's classes in the index are on `xaero.map.gui.GuiMap` (Combined Arms `tacz_sewv-0.1.8.jar` 11 Inject and 2 CLASS; Create `create-1.20.1-6.0.8.jar` 4 Accessor, 2 CLASS, 1 Inject), `xaero.lib.client.gui.GuiUpdateAll` (Jtrans `jtrans-1.9.1.jar`, ModifyArg and CLASS), `xaero.lib.client.gui.widget.dropdown.DropDownWidget`, `xaero.hud.minimap.radar.render.element.RadarRenderer`, `xaero.common.minimap.render.MinimapFBORenderer` and `xaero.hud.minimap.element.render.map.MinimapElementMapRendererHandler`.
- Correction to the brief: the index shows Jtrans on `GuiUpdateAll`, not on `GuiMap`. Combined Arms and Create hook `GuiMap`.
- Member names that the candidate's mixins use exist in the installed jars (string search of the class files: `getCaveModeType` in `MapDimension` and in `SupportXaeroWorldmap`, `writeChunk` in `MapWriter`, `light` and `glowing` in `MapPixel`). Descriptors and the runtime were not compared.
- Mixin names are compared as written; the overlap check is by name and by class. A dependence on `GuiMap` is absent in the candidate.
- Mixin version risk (inference): the candidate's Mixins target Xaero's internals of World Map 1.47.0 and Minimap 26.6.0 (`required: true` in its mixin config). A Xaero update that renames one of these members would fail the candidate's Mixins.
- MixinExtras: the candidate jar-in-jars `mixinextras-forge-0.5.5.jar`. 50 installed jars also bundle MixinExtras (versions 0.2.0 to 0.5.5, counted from the jar names). Forge keeps one copy by its jar-in-jar rules (inference; not run).

## 8. Issues

Issue tracker, read 2026-12-07 (WebFetch; GitHub API 403):

- Bugs:
  - #77 "Mod won't work" (open, 8 comments, reported 2026-10-17 by a user). Versions in the report: Minecraft 26.2, Xaero's Maps: Multiplayer+ 1.2.2, NeoForge; "Reproducible with no other mods: Yes". The reporter's server and client did not sync after one player walked away. The author asked for logs; on 2026-10-19 the author wrote "I had found the cause and would release a fix" and asked the reporter to test 1.2.3; on 2026-11-01 the reporter said the server had been taken down and testing was not possible. Still open at 2026-12-07. Not on 1.20.1 Forge; the cause was not published in the thread as read.
- Compatibility: none in the tracker as read. The one confusion in #77 is that the reporter looked for a `.cfg` file of this mod; the author answered that the `.cfg` belongs to Xaero's, not to this mod.
- Conflicting: none listed.
- Heavy: none listed (no performance issue in the tracker as read). Not measured in the game.
- Complicated: the setup has three forms (mod on a server, Bukkit-style plugin, standalone server). The README's standalone steps need a second process and a port (README "Standalone mode", Claimed).
- Game balance: not in the tracker. The feature itself shares explored terrain between players by default, including cave layers (`syncCaves = true`; section 4). Whether that matters for the hardcore fairness question is the researcher's decision; this profile reports only the fact: it reveals terrain that other players explored and uploaded, not their positions.

## 9. Checks

`Func` ✓ (jar and source at tag v1.2.4 read; behaviour not run in the game). `Future` ✓ (Modrinth, GitHub clone and README, issue list by WebFetch). `DL` MR+CF ~ (Modrinth by API; CurseForge count from the rendered page, not the API). `Build` ✓ (Forge 1.20.1 jar, `mods.toml` read, sha1 matched, dependencies in range by `mods.toml`; kotlinforforge `mods.toml` not read). `Conf` ✓ (Mixin scan against 196 installed jars; 0 hard conflicts; `mixin_overlap` run on the index).

## 10. Not checked

- The game itself: no client or server was started. The sync, the cave layer switch, the upload and the Mixin application are read from source and jar, not run.
- GitHub API: `gh` and `api.github.com` returned 403 for this session ("GitHub access to this repository is not enabled"). Repository data came from `git clone --depth 1` (tag `v1.2.4` and `main`), `raw.githubusercontent.com` (README) and WebFetch of the issue pages. The closed issues and the 5 pull requests were not read.
- CurseForge: the API was not reached (Cloudflare); only the rendered page was read. Its 1.20.1 Forge file list was not confirmed.
- Kotlin for Forge: its `mods.toml` was not found in `kotlinforforge-4.12.0-all.jar` (the metadata sits elsewhere or is not read by the scan); its version is taken from the file name.
- YACL on a dedicated server: whether the installed YACL 3.6.6 loads on a server without the client is not checked (the candidate needs it on both sides; see section 6).
- Xaero's Minimap default for `everyone_tracks_everyone`: the default in the installed jar was not read (the setting is in `config/xaero/lib/common.cfg`, which the pack does not ship).
- Performance and disk: the server's `world/xmmp/world_map` size and the client's cursor and tile cost were not measured.
- Older 1.2.x builds: their `PACKET_VERSION` and whether the server accepts a mix of versions were not compared (only v1.2.4 was read).
- Mixin descriptors: the candidate's injection targets were checked by member name only.
- Whether the mod's `updateJSONURL` or the Modrinth check runs for the pack: not checked (a network call on join when `checkUpdate` is true, Measured by reading).
