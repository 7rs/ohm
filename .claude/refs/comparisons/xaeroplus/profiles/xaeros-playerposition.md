# Profile: Xaeros playerposition (slug `xaeros-playerposition`)

Date: 2026-12-07. Topic: `xaeroplus`. Facts only: no comparison with other candidates and no recommendation (the researcher's `synth` run decides).
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-playerposition/` (jar `jar/pp-1.3.0.jar`, extracted `x/`, javap output `xpp_main.javap`, Mixin rows `cand.tsv`, overlap output `overlap.md`).

Labels: **Measured** (a hash, a count or a value that the tool returned), **Measured by reading** (read from the jar's bytecode, manifest, `mods.toml`, mixin config or lang files), **Claimed** (author's text or a listing), **inference** (my conclusion from the measured facts).

## Stopper

None. The newest 1.20.1 Forge file (`forge-1.3.0+mc1.20.1`) is a Forge build: `META-INF/mods.toml` with `modLoader="javafml"`, `loaderVersion="[47,)"`, and the Minecraft range `[1.20.1,1.21)`. The jar has no `fabric.mod.json` and no `quilt.mod.json`. It loads on Forge 47.4.28 for Minecraft 1.20.1 (Measured by reading). Not tested in a running game.

## 1. Identity

- Name: Xaeros playerposition (`displayName="Xaero Player Position"` in `mods.toml`, Measured by reading). Mod id `xaeros_playerposition`. Author: liyueovo (`authors` in `mods.toml`; Modrinth team `2F8B55cU`).
- Kind: mod (client and server parts, see section 6).
- Modrinth: https://modrinth.com/mod/xaeros-playerposition (project id `dNLZ9VjB`, status `approved`, license MIT). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeros-playerposition (read through WebFetch, a summarizing reader, not raw HTML; Claimed).
- Repository: none listed on Modrinth (`source_url` null). The jar names `https://github.com/liyueovo/xaeros-playerposition/issues` as the issue tracker (`issueTrackerURL` in `mods.toml`, Measured by reading). The repository itself could not be read (section 10).
- Official site: none found. Wiki: none found (Modrinth `wiki_url` null, Measured).

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth API, Measured):

- Version: `forge-1.3.0+mc1.20.1` (version id `THZYXtKv`), release type **beta**, published **2026-12-05T18:16:06Z**.
- File: `xaeros-playerposition-forge-1.3.0+mc1.20.1.jar`, 98,799 bytes.
- Hash: sha1 `8b92a57b1566defc7b4db1bea0fe2be29103db4e` (Modrinth) = sha1 of my download (Measured, match); sha512 `4ecfbb4a216ef9a03c5b1c1d7630f7e598aa7173f745385a6eaebb37ba52b3d842b5391b4a7df831abf08e546769b2e5af0e631d2f462d74ec2a03a0cde54866`.
- Environment (Modrinth): `client_and_server`. Loaders: `forge` only. Game versions of this file: `1.20.1` only.
- The jar's manifest `Implementation-Timestamp` is 2026-12-03T22:10:29+0800 (Measured by reading).
- Older 1.20.1 file: `forge-1.0.0+mc1.20.1` (`xaeros_playerposition-1.0.1.jar`, 2026-08-31, beta). Not profiled.
- Loader and Minecraft range as `mods.toml` reads: `modLoader="javafml"`, `loaderVersion="[47,)"`, Minecraft `[1.20.1,1.21)` (Measured by reading). Consistent with the listing.
- Mixin config `xaeros_playerposition.mixins.json`: `required: false`, `minVersion 0.8`, `compatibilityLevel JAVA_17`, `defaultRequire 0`. Resource `pack.mcmeta` `pack_format 15`.

## 3. Downloads and future

- Downloads, Modrinth: **56,903** project downloads (API, read 2026-12-07; Measured). The version `1.3.0` shows 103 downloads.
- Downloads, CurseForge: **23,271** (about 23.2K, the page as the WebFetch reader summarized it, 2026-12-07; Claimed, approximate). The two counts differ, which is normal across sites.
- Last release: 1.3.0, 2026-12-05 (Modrinth). Previous: 1.0.0 (2026-08-31). Project created 2026-04-22 (`published`). Project `updated` 2026-12-05T18:16:26Z (Measured). The newest files of the project are for 26.3, 26.2, 26.1.2, 26.1.1, 26.1, 1.21.1, 1.20.6, 1.20.4, 1.20.2 and 1.20.1, all published within seconds on 2026-12-05 (Measured, version list). That is one build per Minecraft version, so the 1.20.1 file is a port of the same release.
- Last commit: **not checked** (no repository readable, section 10).
- Open and recent issues: **not checked**. The tracker is on GitHub (`liyueovo/xaeros-playerposition`); `gh api` answered 403 ("GitHub access to this repository is not enabled for this session") for the repository, the issues and the tags. Modrinth `issues_url` is null.
- Direction the author states: the Modrinth description (Chinese, the first half of the body) describes the function, and says in the Chinese text that the mod shows the player's current X/Y/Z and offers a one-click copy or send of the position text (Claimed). The English part repeats the function. The jar does not contain these strings (section 4).

## 4. Function

What it is for (Claimed, Modrinth body, and `mods.toml` description: "Shows player positions and heads on Xaero's Minimap and World Map. Includes an optional player whitelist filter."). Measured by reading the jar:

- **Shows other players on Xaero's maps.** The server sends every online player's entry to every online player, and the client draws the players on Xaero's Minimap and World Map (heads, a red arrow, a label). Entries carry UUID, name, dimension id, x, y, z and a float (`PlayerPositionsPayload`, `write`: uuid, name, dimensionId, three doubles, one float). Measured by reading.
- **Whitelist filter** (client only): a client file `xaeros-playerposition-client.json` in the Forge config directory (`FMLPaths` config dir, `PlayerFilterConfig.FILE`). Fields: `whitelistOnly` (boolean, Java default false, so all players are shown until the player changes it), `allowedPlayers` (set of names), `headSize`, `arrowScale` (default 0.5 in the constructor as read), `arrowVerticalMode`, `arrowSpacing`. The screen `PlayerFilterScreen` opens with the key below. Measured by reading.
- **Filter does not change what the server sends.** The whitelist is applied on the client in `PlayerFilterConfig.shouldRender`. The server's snapshot contains all players (section 6). Measured by reading (the server path has no check of a whitelist).
- **Teleport request between players**: a button "Request to teleport to this player" in the social interactions screen (`SocialInteractionsEntryMixin` on vanilla `PlayerEntry`, lang `screen.xaeros_playerposition.social.teleport`). The client sends `TeleportRequestPayload(targetUuid)` to the server. The server asks the target to accept with `/tpaccept <requester>` or decline with `/tpdeny <requester>` (chat buttons). Accepting teleports the **requester** to the accepting player's position (`ServerPlayer.teleportTo`-style call on the accepter's level and position, after a cancellable `EntityTeleportEvent.TeleportCommand`). Cooldown 100 ticks per requester, request expires after 1200 ticks (Measured by reading the constants and the call order). The target must accept, so this is not a forced move.
- **Teleport across dimensions**: the call takes the accepter's `ServerLevel`, so a requester may be moved into another dimension. inference from the method signature, not run.
- Position text copy/send, and X/Y/Z display: **not found** in the jar. `en_us.json` and `zh_cn.json` contain no coordinate or copy string, and no clipboard call is in the jar. The label mixin `XaeroTrackedPlayerLabelDistanceMixin` appends a distance to the tracked-player label (Measured by reading). So the Modrinth text's claim of coordinates and copy is not in this jar (Claimed text vs Measured jar; disagreement).
- Marker panel (`MapMarkerPanel`, `MarkerButtonPlacer`, lang `screen.xaeros_playerposition.panel.*`): head size, arrow size, arrow position, arrow spacing, reset. Client only.

What it does not do, or cannot do (Measured by reading):

- No server-side setting. The jar has no server config (no `ModConfig`/`ForgeConfigSpec` class in the list; only the client JSON). The server cannot turn off the position broadcast or the seed broadcast (section 6). Measured by reading.
- No server-side permission or restriction on who receives positions (all online players).
- No dimension, distance or party limit on the position data.

Category: client and server, player tracking and map overlay (inference from the description).

How it works (Measured by reading, `XaerosPlayerPosition.onServerTick`): on each server tick in the END phase, when the tick counter is a multiple of 20 (once a second), the server removes expired teleport requests and then builds a snapshot of all online players, and sends it to every player. The same snapshot path runs at `PlayerLoggedInEvent`.

Where the description and the source disagree:

- Coordinates and copy/send text (Modrinth Chinese text) are not in the jar (section above).
- The Modrinth body lists **Fabric API** as a required dependency (`### 依赖 - Fabric API`, and the English text). The jar is Forge only and `mods.toml` has no Fabric dependency. The Modrinth dependency list (section 6) does not list Fabric API. The body text is therefore out of date or copied (inference).
- The Modrinth body says "This is a client-side functional mod". The jar is not client only: the server sends the positions and the seed, and the listing says `client_and_server` (section 6).
- The Modrinth body says "no cheats or hacks and does not bypass server restrictions". Measured by reading: the server sends every player's position and the world seed to every player each second (section 6), which is outside what a vanilla client receives. That is a fact about the data, not a judgement of the author's intent.

## 5. Defaults

- Main feature on by default: yes. The position broadcast runs on the server with no switch (section 6). On the client, `whitelistOnly` defaults to false, so every player is shown (Measured by reading, constructor and `Data` fields). The social interactions button and the request flow exist without any setting.
- Client config file: `xaeros-playerposition-client.json` in the Forge config directory. Not shipped in `modpacks/ohm/config/`. Created by the mod at first use (`Files.createDirectories`, `save`, Measured by reading). The pack does not ship it.
- Key bindings (Measured by reading `XaerosPlayerPositionClient.registerKeyMappings`):
  - `key.xaeros_playerposition.open_filter` ("Open Player Filter"), category `key.category.xaeros_playerposition.keybinds`, **default key code -1 (`InputConstants.UNKNOWN`, unbound)**. The mod ships no default key.
  - Against the key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50-53): the mapping has no key, so it cannot take a key that the rule keeps free. The default is unbound, so no key rule applies. Nothing needs to be added to `config/defaultoptions/keybindings.txt`. If the pack wants a key for it, that is a new choice and falls under the rule (the rule's keys are F, number keys, R, Z, X, C, V, G, B, Tab, left Alt). Not checked against the pack's `options.txt`: no change proposed.
- Mixins active with the default settings: the four client Mixins are applied when their target classes exist (section 7). The social button and the minimap changes are not switched off by any setting.

## 6. Dependencies and side

Dependencies from `mods.toml` (Measured by reading), with the Modrinth listing (Claimed/Measured from API):

| Dependency | `mods.toml` | Modrinth listing | Installed in ohm | In range |
| --- | --- | --- | --- | --- |
| Forge | mandatory, `[47,)`, side BOTH | (not listed) | Forge 47.4.28 | yes |
| Minecraft | mandatory, `[1.20.1,1.21)`, side BOTH | (not listed) | 1.20.1 | yes |
| Xaero's Minimap (`xaerominimap`) | **mandatory=false**, `[26.4.2,)`, ordering AFTER, side CLIENT | required (project `1bokaNcj`, slug `xaeros-minimap`) | yes: `xaeros-minimap`, `xaerominimap-forge-1.20.1-26.6.0.jar` (modId `xaerominimap`, version 26.6.0, Measured) | yes (26.6.0 >= 26.4.2) |
| Xaero's World Map (`xaeroworldmap`) | **mandatory=false**, `[1.45.0,)`, ordering AFTER, side CLIENT | required (project `NcUtCpym`, slug `xaeros-world-map`) | yes: `xaeros-world-map`, `xaeroworldmap-forge-1.20.1-1.47.0.jar` (modId `xaeroworldmap`, version 1.47.0, Measured) | yes (1.47.0 >= 1.45.0) |

- The `mods.toml` comment says "Xaero's mods are optional. Integration is discovered at runtime." So at the Forge layer the Xaero dependencies are optional; the listing says required. Both are installed, so this does not change the install in ohm. Without Xaero's mods the mod's Mixin targets would be missing (inference: the Mixin config is `required: false`, so the mod would start and do nothing, not checked).
- No other required mod. Kotlin, YACL, Cloth Config are not needed by this mod (not in its dependency list). Measured: they are not in `mods.toml`.
- The Modrinth dependency IDs were resolved by project id: `NcUtCpym` = `xaeros-world-map`, `1bokaNcj` = `xaeros-minimap` (Measured, API).

Side (Measured by reading the jar, plus the listing):

- Client part: the `client/` package (rendering, Mixins into `xaero.*` and `PlayerEntry`, key mapping, filter screen).
- Server part: `XaerosPlayerPosition` (common class, `@Mod`), `onServerTick`, `onPlayerLoggedIn`, `onRegisterCommands` (`/tpaccept`, `/tpdeny`), and the network messages sent from the server (`PlayerPositionsPayload`, `WorldSeedPayload`) and received on the server (`TeleportRequestPayload`). The mod is loaded on both sides.
- In ohm the metafile would need `side = "both"` (the listing is `client_and_server`; Modrinth `client_side` required, `server_side` required). The server must run it: without it on the server, no positions arrive (inference from the server code path; not run).
- Forge network: a `SimpleChannel` with protocol `"1"` (`PROTOCOL`), registered on both sides. Measured by reading. The compatibility of the handshake between a client with the mod and a server without it is not checked (not run).

## 7. Conflicts with the installed mods

### Same function

- Installed Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0 are the hosts; the mod extends them. No installed mod shows other players' positions on those maps through another channel: installed mods are checked against the names in `.claude/refs/list.md` (not opened in this profile; the only shipped option of this function is the Xaero's own player radar setting, not read here).
- Installed mods with a related function, from the index (not profiled, named only): Create's Xaero hook (`XaeroFullscreenMapMixin`, `XaeroFullscreenMapAccessor`), Combined Arms (`tacz_sewv`, `MixinGuiMap`). These do not show players.
- The pack's own settings of Xaero's Minimap (`.claude/refs/settings.md`, the minimap profile) are unchanged by this mod's client file.

### Mixin scan (`mixin_scan.py` and `mixin_overlap.py`)

Scan of the jar (Measured by the script): **13 Mixin rows** from 1 jar. The config lists 4 client Mixins:

| Mixin class | Target class | Kind | Method | Installed Xaero or vanilla |
| --- | --- | --- | --- | --- |
| `SocialInteractionsEntryMixin` | `net.minecraft.client.gui.screens.social.PlayerEntry` | Inject TAIL | `<init>`, `render`, `children` | vanilla |
| `XaeroGuiMapArrowScaleMixin` | `xaero.map.gui.GuiMap` | ModifyVariable HEAD | `drawArrowOnMap`, `drawFarArrowOnMap` | World Map 1.47.0 (`xaero/map/gui/GuiMap.class` present, Measured) |
| `XaeroTrackedPlayerLabelDistanceMixin` | `xaero.hud.minimap.player.tracker.PlayerTrackerMinimapElementRenderer` | Inject RETURN | `renderElement(...)` | Minimap 26.6.0 (present, Measured) |
| `XaeroTrackedPlayersMinimapMixin` | `xaero.hud.minimap.player.tracker.PlayerTrackerMinimapElementRenderer` and `xaero.common.minimap.radar.tracker.PlayerTrackerMinimapElementRenderer` | CLASS, Inject HEAD `shouldRender` (2 rows) | `shouldRender` | the first is present in 26.6.0; **the second is absent** from `xaerominimap-forge-1.20.1-26.6.0.jar` (checked by listing the jar: only `xaero/hud/minimap/player/tracker/PlayerTrackerMinimapElementRenderer` exists) |

Overlap with the installed index (`installed-mixins.tsv`, 196 installed jars scanned, 151 of them carry Mixin rows, 11,274 rows):

- `mixin_overlap.py` found **0 pairs** on the same class and method with any installed mixin (`overlap.md` is empty of pairs). **Hard conflicts: 0.** A hard conflict in the project rule is a `@Redirect` or `@ModifyConstant` on the same call, or an `@Overwrite` on a hooked method. This jar has no `Redirect`, `ModifyConstant` or `Overwrite` (Measured by the script's kind column).
- On `xaero.map.gui.GuiMap` the installed hooks are: Create (`XaeroFullscreenMapMixin`, `Inject render`, and `XaeroFullscreenMapAccessor`, four accessors), Combined Arms (`tacz_sewv` `MixinGuiMap`, `init`, `mapClicked`, `mouseClicked`, `mouseReleased`, `mouseScrolled`, `keyPressed`, `removed`, `render` x3, `getRightClickOptions`). The candidate's `ModifyVariable` targets `drawArrowOnMap` and `drawFarArrowOnMap`. These methods are not in the installed list. Shared class, different methods: no overlap of the same method (Measured by the script). The script compares names as written; the bodies of those methods were not read.
- `PlayerEntry` (vanilla social screen) and `PlayerTrackerMinimapElementRenderer` (Minimap) have **no** installed Mixin row (Measured by grep of `installed-mixins.tsv`).
- Jtrans (`GuiUpdateAll`) and XaeroPlus are not on any class of this mod.
- Read by hand: the Mixin hooks of this mod at `GuiMap.drawArrowOnMap` are a `ModifyVariable` on the arrow scale. Create's `render` hook injects into the fullscreen map's `blit`, a different method. No overlap found by hand either. Not run in a game.

### Keys

See section 5: one mapping, unbound by default. No overlap with the key rule.

### Resource pack

Not a resource pack. Its `pack.mcmeta` is only the mod's own resources (`pack_format 15`, Measured).

## 8. Issues

No issue tracker could be read (section 10). From the Modrinth body and the jar, the author's own negative points (Claimed):

- **bugs / visual**: "In some cases, it is necessary to press the Tab key in order for the player's avatar to appear." (Modrinth body, "Instructions for Use"). Tab is the player list key in the pack (`key.playerlist` is unbound by the key rule; the Tab is free in ohm). The Tab press shows the avatars: the player's avatar needs Tab in some cases (Claimed).
- **visual**: "The large map display will show multiple duplicate avatars." (Modrinth body). "Avatars without a white border are the player's current position, and those with a white border are anomalies, which can cause some visual problems." (Claimed.)
- **bugs**: the changelog of the newest version says "修复bug / 同步功能 / Fix bug" (Modrinth version changelog, 1.3.0: "Bug fixes, sync feature"). Claimed, no detail.
- **compatibility (dependency text)**: the Modrinth body names Fabric API as a dependency (section 4). Claimed text, not the jar.

Items the author did not list but the jar shows (Measured by reading, not an issue report):

- **fairness / hardcore**: every online player's position, dimension, name and UUID is sent to every player every second (section 6). The server has no switch for this. The client whitelist does not stop the data from arriving (it only hides it on screen). In a hardcore world this gives each player the position of every other player, in every dimension, whatever the distance.
- **fairness / hardcore**: the world seed is sent to every player every second (`WorldSeedPayload`, from `XaerosPlayerPosition.createSnapshot`, `ServerLevel.getSeed()`). The seed is then stored on the client (`PlayerPositionStore.serverWorldSeed`). Measured by reading. Which level is read (the main level) is from the call (`MinecraftServer.m_129783_`, not named in the jar): inference that it is the overworld, not checked.
- **fairness**: teleport requests to any online player (`/tpaccept`, `/tpdeny`; the requester is moved to the accepting player). It needs the accepter's consent, but the request button is on every player entry in the social screen (Measured by reading).
- **heavy**: a full snapshot of all players each second, with a payload per player: the cost in bandwidth and CPU grows with the player count. Not measured (inference from the code path).

Category mapping for the rules of the candidate table: **game balance** (hardcore fairness, above), **compatibility** (the Mixin hook on a Xaero class that is absent from 26.6.0, section 7), **heavy** (inference, not measured), **bugs** (Claimed, Modrinth text), **complicated** (none noted), **conflicting** (no hard conflict, section 7).

## 9. Checks

`Func ✓ · Future ~ · DL MR+CF ~ · Build ✓ · Conf ✓ (196 installed jars scanned)`

- `Func` ✓: jar code read (javap, mixin config, lang files, strings).
- `Future` ~: release and listing dates read (Modrinth API); the GitHub repository (commits, issues, tags) could not be read (403).
- `DL` MR+CF ~: Modrinth count read through the API (56,903); CurseForge count (23,271) read through WebFetch, approximate; CurseForge 1.20.1 file not seen (the page showed only 26.x files in the reader's summary).
- `Build` ✓: Forge 1.20.1 build confirmed from `mods.toml` and the jar hash matched the listing. Not run in a game.
- `Conf` ✓: 196 installed jars scanned, 151 with Mixin rows, 0 hard conflicts (0 pairs on the same method).

## 10. Not checked

- **GitHub repository** (`liyueovo/xaeros-playerposition`): `gh api` returned 403 "GitHub access to this repository is not enabled for this session". Not read: commit history, tags and whether the repository matches the 1.3.0 jar, issues and pull requests, the `Future` of the repository. Open issues: not checked. The `issueTrackerURL` in `mods.toml` is the only pointer.
- **CurseForge** file list: read through WebFetch only (summarized text, not the raw page); the 1.20.1 file list was not visible.
- **Behaviour in game**: nothing was run. Not checked: the render, the Tab behaviour, the duplicate avatars, the Mixin application on the real Xaero 26.6.0 (the missing second target class of `XaeroTrackedPlayersMinimapMixin` is a static finding, not a log), the handshake with a server that lacks the mod, the cost per tick.
- **Seed and position on the server**: read from the bytecode, not run against a server. The level the seed comes from is inferred.
- **Teleport**: read from the bytecode; the exact result of the teleport (position, dimension, cancel by another mod's `EntityTeleportEvent`) was not run.
- **Modrinth body** text on Fabric API: the jar does not show Fabric, so the claim is treated as a text error (inference).
- **Installed mods' own settings** (Xaero's player radar and whether another option already hides players on the maps): not read in this profile; only the jar of this candidate and the Mixin index were read.
- **Other installed mods** that show player positions: not read (the index holds only the Mixin rows).
