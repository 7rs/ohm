# Profile: Xaero Head Tracker (`xaero-head-tracker`)

Topic: `xaeroplus`. Date of the data: 2026-12-07. Facts only: no comparison, no ranking, no recommendation.
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaero-head-tracker/` (jar, source clones, scan output).
Stopper: none. The 2.3.0 Forge 1.20.1 jar loads on Forge 47.4.28 by its `mods.toml` (Measured by reading); it was not run in a game.

Label key: **Measured** (run or hashed by me), **Measured by reading** (read in the jar or the source), **Claimed** (author or listing), **inference**.

## 1. Identity

- Name: Xaero Head Tracker. Slug: `xaero-head-tracker`. Kind: mod (one jar with server and client code; Forge build of the 1.20.1 branch).
- Modrinth: https://modrinth.com/mod/xaero-head-tracker (project id `ckFfIvjk`, Measured through the Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeroheadtracker (project id 1597062, Claimed by the repository README; the page loaded through WebFetch).
- Repository: https://github.com/antoninslc/XaeroHeadTracker, MIT (Measured through the Modrinth license field). The Forge 1.20.1 code is on branch `v2/forge/1.20.1`; the default branch `master` holds the Fabric 26.2 code (Measured by reading the `master` tree and its `gradle.properties`).
- Official site: none listed. Discord: https://discord.gg/ChJVNk7mw (Modrinth field). Wiki: none (Modrinth `wiki_url` is empty).
- Author: Modrinth team member `souhou` (Owner, Measured through the Modrinth members API).

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge (Modrinth): version `2.3.0+forge-1.20.1`, file `XaeroHeadTracker-2.3.0-forge-1.20.1.jar`, published 2026-11-07 (00:04 UTC), release type `release`, status listed. Measured through the Modrinth API.
- Hash: sha1 `22602c8e0d19131966b872a1da9fd7ea72f53e8d`. The downloaded jar (296,530 bytes) has the same sha1 as the Modrinth file entry (Measured). sha512 is listed by Modrinth and was not recomputed.
- Earlier 1.20.1 Forge files: 2.2.0+forge-1.20.1 (beta, 2026-11-05), 2.1.1+forge-1.20.1 (beta, 2026-10-24).
- Loader and range as `META-INF/mods.toml` reads in the jar (Measured by reading):
  - `modLoader="javafml"`, `loaderVersion="[47,)"`, mod `xaeroheadtracker`, version `2.3.0`.
  - Dependencies: `forge` `[47,)` mandatory, side BOTH; `minecraft` `[1.20.1,1.21)` mandatory, side BOTH; `xaeroworldmap` `[1.44.2,)` mandatory, ordering AFTER, side CLIENT.
  - The jar's `MANIFEST.MF` has no `MixinConfigs` entry and `mods.toml` has no `[[mixins]]` section.
- Loads on Forge 1.20.1: yes by its metadata (Measured by reading). Not run in a game (Not checked).
- Class file version 61 (Java 17), Measured with `javap -v`.
- Note: the `mods.toml` description is in French ("Suivi des têtes de joueurs sur la carte Xaero."). The English lang file is inside the jar (Measured by reading).
- The Modrinth version list has 40 versions (Measured through the API). Only the 1.20.1 Forge files were read in detail.

## 3. Downloads and future

- Downloads, Modrinth: 36,401 for the project and 530 for the 2.3.0 Forge 1.20.1 file (Measured through the API, 2026-12-07).
- Downloads, CurseForge: 39,727 total, "39.7K" on the header (WebFetch of the project page, 2026-12-07; Claimed by the page, read through a summarizer).
- Last release: 2.3.0, 2026-11-07 (all loaders). Last commit on the default branch `master`: 2026-11-17, "README: 2.3.0 en release" (Measured through a bare clone with blob filter). Last commit on `v2/forge/1.20.1`: 2026-11-07, `ab0ad3c`, "Version 2.3.0 : derniere position des partageurs deconnectes" (Measured).
- Tags: `2.3.0` (Fabric commit `a7ee6c6`), `2.2.1`, `2.2.0`, `2.1.2-fabric-26.3`, `2.1.1+forge-1.20.1`. No tag for the Forge 2.3.0 build; the jar is built from the branch head (Measured through `ls-remote`; the jar's `mods.toml` version and contents match that branch's source, Measured by reading).
- Open issues on GitHub: 1. #1 "fabric 1.21.1 requires java 25, server runs on java 21", opened 2026-08-20, Fabric, not Forge (Measured through WebFetch of the issue list). No closed issues are shown on that page. The issue list was read through WebFetch, not the API (`gh` is not authorised for this repository in this session).
- Recent issues for the Forge 1.20.1 build: none found.
- Direction stated by the author (Claimed, README on `master`): one branch per loader and Minecraft version; Fabric builds all its versions from one branch; current release 2.3.0; a dev command `/xht simulate` fakes a second player in the dev client. The Modrinth body has an "Ideas for new features" section that was cut off in the read: not read in full.
- Releases: the Modrinth body says jars are on GitHub releases; not read.

## 4. Function

What it is for (Claimed by the Modrinth body and the README; the source agrees on the points below): it shows other players' heads, names and status on Xaero's World Map, at any distance, when those players share their position through the server. Status is "Live" or the time since the last update.

What it does (Measured by reading the source at `v2/forge/1.20.1`):
- Client: `XaeroHeadTrackerClient.onScreenRenderPost` draws each visible player on each frame of a screen whose class name contains "GuiMap". It reads the map's camera and scale (`cameraX`, `cameraZ`, `scale`, `screenScale`) by reflection. Xaero's World Map 1.47.0 has these private `double` fields (Measured with `javap` on the installed jar), and `GuiMap.hiddenUI`, `getMapProcessor()`, `getMapWorld()`, `getCurrentDimensionId()`. It draws only players in the dimension the map shows (the map's dimension button is followed).
- Client: key H opens the mod's settings (`ConfigScreen`) on the map or in the game. A click on the box x 7 to 23, y 32 to 48 of the map (when `hiddenUI` is off) also opens it.
- Client: a per-server store in `config/xaeroheadtracker_players.json` (keyed by server address, or by the world folder in single player) holds the players you tick, "show other players", your sharing choice and who you share with. `config/xaeroheadtracker.json` holds the head, name and global sharing switches. Both files are written by the client (`ModConfig.charger` at client setup writes the default file when none exists).
- Server: registers the network channel `xaeroheadtracker:main` (protocol "2") and a channel for last positions (accepts a missing client). Every 20 server ticks (1 second) it sends each sharing player's name, UUID, x, y, z and dimension to each member of that player's audience. Audience null (set by "everyone") means every player.
- Server: when a sharing player logs out, the server keeps their last position, dimension, time and skin for 7 days (`PositionsAbsents`, `DUREE_ABSENT` = 7 days) and writes it to `xaeroheadtracker_last_positions.json` in the world folder. It sends those to every player who joins and is in the audience.
- Server: game rule `xaeroheadtracker:allow_sharing`, default true. When it is set false, every player receives a stop message, the stored last positions are cleared, and no position is sent (`XaeroHeadTracker.java`, Measured by reading).
- Server: dev commands `/xht simulate ...` exist only when `FMLEnvironment.production` is false (client side; not in the release jar by its code, Measured by reading).

What it does not do or cannot do (Measured by reading):
- No mixin on Forge 1.20.1 (the code says so in a comment, and the jar has no mixin class). The Fabric build uses one (`GuiMapAccessor`); the Forge jar ships a client mixin config file, `xaeroheadtracker.client.mixins.json`, that names `GuiMapAccessor`, but no class of that name is in the jar and nothing registers the config, so it is not loaded.
- No Forge config (`registerConfig` is not called). Options are JSON files in `config/`, not a Forge config screen.
- No distance, dimension-crossing or time limit other than the 7-day window and the dimension filter. The 1-second rate and the 7-day window are constants.
- No position is hidden from the admin: the server always knows positions (vanilla); the mod only decides which clients get them.

How it works, in short: the server reads each sharing player's position every second and sends it to the audience. The client keeps the positions it receives, filters them by its own selection, and draws them on the map.

Category: map addon (social/utility on Modrinth: `social`, `utility`, Measured through the API).

Where the description and the source disagree:
- Modrinth: "Your position is only sent if you choose to share it." Source: the global default `ModConfig.sharePosition` is `true`, so each client tells the server it shares on join. The audience default is empty (`reglages(true)` sets `shareWithEveryone = false` and the server's audience set is empty), so no other player receives the position by default (Measured by reading). The position does get stored for 7 days on logout, even with an empty audience: `PositionsAbsents.ajouter` is called with an empty set when the player was sharing (Measured by reading). So "sent" is true, "shown to others" is false, but the server file keeps the last position of a player who shared, whoever they picked.
- Modrinth: "Compatible with Xaero's Minimap: a nearby player drawn by its radar is not displayed twice." Not checked in code.
- README on `master` and the Modrinth body: "The mod must be installed on both the client and the server." The Modrinth field says `client_side: optional`, `server_side: required`. See section 6.

## 5. Defaults

- Key: H (GLFW key code 72, Measured in the jar's bytecode of `XaeroHeadTrackerClient$ClientModEvents`). Translation key `key.xaeroheadtracker.open_settings` ("Head Tracker Settings"), category `key.category.xaeroheadtracker.parametres` ("Xaero Head Tracker"). The mod registers it through `RegisterKeyMappingsEvent`.
- Key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50 to 53): H is not a function key, number, R, Z, X, C, V, G, B, Tab or left Alt. It is one of the keys the rule leaves to the mod's default. The pack's `config/defaultoptions/keybindings.txt` (50 lines) and `extra/options.txt` have no `key.keyboard.h` entry, so the mod's H stays. Compliant (inference from the rule text and the files).
- Not checked: whether another installed mod's default is also H (a clash would show only in game or in a full scan of the 196 jars' defaults).
- Head display: `showHeads = true`, `showNames = true` (`ModConfig`, Measured by reading).
- Show other players: `showOthers = false` and no player ticked: every player is hidden by default (`PlayerVisibilityConfig.estVisible`). The main feature (seeing others) is therefore off until a player ticks someone or turns "show other players" on. Nothing is set by the pack: the choice is per player and per server address, so it cannot be shipped in `extra/config/` without a server key. (inference)
- Share own position: global `sharePosition = true` (the client announces sharing on join); audience "everyone" false and the selected list empty, so nobody receives it (Measured by reading).
- Server game rule `allow_sharing`: true (on) in a new world. The pack cannot set it: game rules are saved in the world (`level.dat`), not in a file the pack ships (inference; the mod has no Forge config).
- Last positions: stored for 7 days after a sharing player logs out, to everyone in their audience (default: no one).
- Whether the main feature is on by default: the head display is on, but no player is shown, so the feature shows nothing until a player chooses. Nothing to enable in the shipped settings.

## 6. Dependencies and side

- Xaero's World Map: required (`mandatory=true`, `side=CLIENT`, range `[1.44.2,)`). Installed: 1.47.0, in range (Measured by the `mods.toml` read and the installed metafile). Xaero's World Map is client-side only in this mod's metadata, so the server does not need it.
- Forge `[47,)`: installed Forge 47.4.28, in range.
- Minecraft `[1.20.1,1.21)`: 1.20.1, in range.
- Xaero's Minimap: not required. Its compatibility is claimed (see section 4); not checked.
- xaerolib: not required by the mod at runtime. The source imports only `xaero.map.gui.GuiMap` and `xaero.map.graphics.MapRenderHelper` from Xaero's packages (Measured by reading). The compile dependency `xaerolib-forge 1.7.3` is `modImplementation` in the build file, not in `mods.toml`. The installed World Map 1.47.0 jar holds no `xaero/lib` classes (Measured with `unzip -l`), so the pack's xaerolib situation is the same as before. Not needed for this mod.
- Required mods that are not installed: none.
- Side (Measured by reading): both. The jar holds server classes (`XaeroHeadTracker`, the payloads, `PositionsAbsents`, which run on the server) and client classes (`name.modid.client.*`, annotated `Dist.CLIENT`). The server part is needed for anyone to see anyone. Metafile `side = "both"` is the match: Modrinth's environment is `server_only_client_optional`, which means server required, client optional.
- Client without the mod on a server with it (inference, not tested): the main channel is created with `VERSION_PROTOCOLE::equals` for both sides and without `acceptMissingOr`. In Forge, that generally means a client without the channel is refused at the handshake, which would contradict the Modrinth "client optional" flag and the author's "optional for the other players" text in the Modrinth body. Not checked in a game. For ohm this does not change anything: every client gets the pack.
- Server: does not need Xaero's World Map (`mods.toml`, `side=CLIENT`).

## 7. Conflicts with the installed mods

Same function among installed mods: none found in the installed jars by name. Installed Xaero's World Map 1.47.0 and Xaero's Minimap 26.6.0 do not carry this feature under the names checked. Not checked: whether World Map 1.47.0 has its own "show players" option (not read in the jar).

Mods in the candidate's neighbourhood (for the researcher; not compared here): the other XaeroPlus-family addons listed in `candidates.md` (rows 1 to 17), which show or sync player positions in different ways (for example Xaero's Maps: Multiplayer+ and Xaeros playerposition). Not read.

Options the installed mods already ship: the pack's Xaero's Minimap profile and `xaerohud.txt` (see `.claude/refs/settings.md`, Xaero's Minimap section). The world map profile is not touched. The pack ships nothing for player display.

Mixin scan (Measured):
- Script: `mixin_scan.py` on the candidate jar, output `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaero-head-tracker/cand.tsv`: 0 Mixin rows, "0 rows from 0 jars" (the jar registers no Mixin config).
- `mixin_overlap.py` against `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/installed-mixins.tsv`: no output rows, so no overlap.
- Hard conflicts: 0 (no `@Redirect` or `@ModifyConstant` or `@Overwrite` from this jar, since it has no Mixin). The index holds 196 installed jars, of which 151 carry Mixin rows (11,274 rows).
- The installed hooks on Xaero's `GuiMap` (Combined Arms `MixinGuiMap`, Create `XaeroFullscreenMapMixin` on `GuiMap.render`, Jtrans `GuiUpdateAll`) are not touched by the candidate's jar. The candidate draws through the Forge event `ScreenEvent.Render.Post` after the screen renders, and through the reflection of four fields (Measured by reading). Not checked in a game.
- Event-level interplay, not a Mixin: the candidate intercepts the key H and the click box x 7 to 23, y 32 to 48 on any GuiMap screen (cancels the event). It could take a click or a key that another mod or Xaero's own map UI uses at that spot. Not checked (no layout read of World Map 1.47.0).
- Reflection risk: the field names are read at run time from `GuiMap` of World Map 1.47.0. The mod's dependency range starts at 1.44.2; the field names were checked only in 1.47.0 (Measured with `javap`). Inference: a World Map version with other field names would throw at draw time (`IllegalStateException`, "Champ GuiMap introuvable").

Resource packs and shader packs: not applicable.

## 8. Issues

Compatibility:
- GitHub #1 "fabric 1.21.1 requires java 25, server runs on java 21" (open, 2026-08-20). It concerns the Fabric build and does not apply to the Forge 1.20.1 jar. (Measured through WebFetch.)
- Modrinth: the candidate requires the server to run the mod and the client to run it for heads. The author says so in the body ("Install the mod on the server, and on the clients that want to see player positions"), and the Forge build's client-without-mod case is an inference (section 6).

Game balance (the main point for a hardcore pack; Measured by reading unless marked):
- Anyone who sets sharing to "everyone" shares their live position (x, y, z, dimension, every second) with every player on the server who has the mod, at any distance. It is the mod's stated purpose ("at any distance").
- A player who leaves keeps being visible for 7 days, with the last position and skin, to every player in the audience, including players who join after the leave (`PositionsAbsents.envoyer`).
- Even a player who chose "selected players" reveals their position to each player they ticked, live and for 7 days after logout.
- The server admin can turn all of it off with the game rule `xaeroheadtracker:allow_sharing` (default on). It must be set per world, by the admin, with `/gamerule` (the name has a colon; the vanilla command with a colon name was not tested: unverified).

Heavy:
- Not measured. Server side: one send per sharing player per second to each receiver (the loop is O(sharers × players)). Client side: one draw per tracked player per frame on the map. No profiling was run.

Bugs and fragility:
- The reflection on private fields of Xaero's `GuiMap` (section 7). Works with 1.47.0 (Measured by `javap`). Not run.
- The Forge jar ships a dead client mixin config (`xaeroheadtracker.client.mixins.json`, naming a class not in the jar). Harmless at run time (not registered), but a packaging leftover (Measured).
- "Players who left before you joined also appear": the 7-day store is in the world file, saved at logout and on the server's shutdown (`sauvegarder` on each change). Not tested.
- The client writes `config/xaeroheadtracker.json` and `config/xaeroheadtracker_players.json` at its own setup (inference: the same timing as Chloride and Oculus per `CLAUDE.md`; the pack ships no file for it, so nothing to skip).
- The gamerule default `true` means a server that does not set it shares by default when any player chooses "everyone" (Measured by reading).

Complicated:
- Three levels of sharing settings (global switch, per-server choice, per-player audience), plus a viewer list per server key (Measured by reading). The per-server key is the lower-cased address, so a change of address creates a new empty settings set (inference).

Conflicting: none found by name in the installed jars (section 7).

## 9. Checks

`Func` ✓ (source read at `v2/forge/1.20.1`; not run) · `Future` ~ (one release, 2.3.0 on 2026-11-07, 1 open GitHub issue that is Fabric; the Forge branch has no commit after 2026-11-07; no roadmap for Forge) · `DL` MR+CF ✓ (Modrinth 36,401; CurseForge 39,727) · `Build` ✓ (jar read: `mods.toml`, sha1 matches Modrinth, class version 61; not run in a game) · `Conf` ✓ (0 hard conflicts against the 196 installed jars, 151 with Mixin rows; the candidate jar has no Mixin rows) · Default keys: H, compliant with the key rule.

## 10. Not checked

- Not run: no game, no server, no client-server handshake, no `/gamerule` test. The reflection, the H key, the click box and the channel handshake are read, not measured.
- The "client without the mod" case (section 6) is inference from Forge's network rules; not tested.
- The full Modrinth body (its "Ideas" and feedback sections) and the CurseForge description and comments: not read in full. The CurseForge page was read through WebFetch, a summarizer, and the numbers are as it reported them.
- GitHub issues were read through WebFetch, not `gh` (`gh api` returned a repository access error in this session). Closed issues: none were shown by the page; not confirmed through the API.
- The v2/forge/1.20.1 branch was read at head `ab0ad3c` (a shallow clone). The jar was matched to that branch by its `mods.toml` and file list, not by a build.
- Whether another installed mod's default key is H: not checked.
- Whether Xaero's World Map 1.47.0 or Xaero's Minimap 26.6.0 already shows other players on the map: not read.
- The eye button box (x 7 to 23, y 32 to 48) against the World Map 1.47.0 layout: not read.
- The Xaero's Minimap radar duplicate claim (Modrinth): not read.
- The scan of mixins: the script counted this jar as having no Mixin config, so the overlap output is empty by construction; the check was not exercised on a jar with rows.
- The Fabric build, the NeoForge builds and the v1 tags: out of scope.
