# XaeroNav: profile (Steps 2 and 3)

Date: 2026-12-07. Topic: `xaeroplus`. Candidate 11 of the comparison (`candidates.md`, row 11). Facts only: no comparison with other candidates, no recommendation.

Status: the file `xaeronav-1.3.1-forge-1.20.1.jar` loads on Forge 1.20.1 by its `mods.toml` (Measured by reading). It is not a stopper. Nothing was run in the game.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeronav/` (jar in `jar/`, shallow clone of tag `v1.3.1` in `src/XaeroNav/`, Mixin rows of the jar in `cand.tsv`, overlap in `overlap.md`).

## 1. Identity

- Name: XaeroNav. Slug: `xaeronav`. Kind: mod (client-only navigation overlay for Xaero's World Map and Minimap). Author: Prason (`mods.toml`).
- Modrinth: https://modrinth.com/mod/xaeronav (project id `cCo2cAHW`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeronav (project id 1677485, from the README badge). Page read through WebFetch on 2026-12-07.
- Repository: https://github.com/Narcissus-tazetta/XaeroNav (MIT, `license` on Modrinth and `LICENSE`).
- Official site: none found. Modrinth `wiki_url` is empty; `discord_url` empty. Docs live in the repository (`docs/how-routing-works.md`, `docs/architecture/`), which is not a wiki, so the Sites column gets `-`. (Measured: Modrinth API; Claimed: no site in README.)
- Modrinth `client_side` = required, `server_side` = unsupported.

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth version list, read 2026-12-07):

- Version: `1.3.1-forge-1.20.1` (Modrinth version id `6oiI1Fml`).
- File: `xaeronav-1.3.1-forge-1.20.1.jar`, 1,745,986 bytes.
- Published: 2026-12-01 07:26:09 UTC (Modrinth `date_published`). Release type: `release`.
- Hash (Measured): SHA-1 `08ce1f8f3b20cfdbd8b19e39fba33ef06afe1e99`, which matches the file I downloaded from the Modrinth CDN and hashed locally. SHA-512 `90d037e8bdf8ab9592ea245dca15f743504f3559bffa25bbb5f9021ec3ecda8d5b7a12333b021cf8e6a1b44e4fda92eab45c84b0d336c1b11f1a57603cf0b5c6`.
- Loader and range as `mods.toml` reads them in the jar (Measured by reading): `loaderVersion = "[46,)"`, dependency `forge` `[46,)` mandatory, `minecraft` `[1.20,1.20.1]` mandatory. Only `META-INF/mods.toml` of Forge is present; no `fabric.mod.json` in the jar. The Modrinth listing tags the Forge file with `forge` only, so this is a Forge jar and not a Fabric jar mis-tagged.
- Pack fit: Forge 47.4.28 and Minecraft 1.20.1 are in range.
- Earlier 1.20.1 Forge builds on Modrinth: 0.3.0 (2026-09-19) to 1.3.0 (2026-11-29), 12 builds in total. Previous one: 1.3.0 (2026-11-29).
- CurseForge: the 1.20.1 Forge file was not seen on the CurseForge page through WebFetch (the page lists Forge files for 26.1.2, 26.2 and 26.3; the main file is the Fabric 1.19.2 build, 2026-12-01). Not confirmed on CurseForge.

## 3. Downloads and future

- Downloads: Modrinth 5,502 (API, counted on 2026-12-07). CurseForge 8,673 (the Details number, WebFetch, counted on 2026-12-07; the summary shows 8.6K).
- Last release: 1.3.1 for all loaders, 2026-12-01 (Modrinth). Changelog `changelogs/1.3.1.md` (Measured by reading the tag): Diorama 0.10.0 crash fix and Diorama rotation fix. Nothing about Forge 1.20.1.
- Last commit: `fbfcf9651d89c366f73192d3ed353dcda4669842`, 2026-12-05 23:40 +0900 (2026-12-05 14:40 UTC), subject "refactor: move goal standability out of PathfindingState and share center distances" (Measured: `git fetch --depth 1 origin HEAD`). It is after the tag `v1.3.1` and not part of the jar.
- Tags: v0.1.2 to v1.3.1 (`git ls-remote`). Release cadence from the tags and Modrinth: 1.0.0 (2026-10-31), 1.1.0 (2026-11-12), 1.2.0 (2026-11-22), 1.3.0 (2026-11-29), 1.3.1 (2026-12-01) for 1.20.1 Forge.
- Repository spans many versions: the `stonecutter` build has nodes for Minecraft 1.16.5 to 26.3, Fabric, Forge and NeoForge (`build.*.gradle.kts`, `.run/`). Measured by reading.
- Open issues: 0. Closed: 19 (last closed 2026-11-18, #124). Read through WebFetch of the issue list; the GitHub API was not reachable (see Not checked). Claimed as shown by the fetch tool.
- Direction stated by the author: README says the mod is multi-loader and lists the Xaero versions it supports (Claimed). No roadmap file in the tag's tree (Measured by reading the file list).
- Maintenance signal: commits on 2026-12-05, release on 2026-12-01, 1.20.1 builds every few weeks since September (Measured: Modrinth and git).

## 4. Function

What it is for (README, Claimed; consistent with the source): "Google Maps-style shortest path overlay for Xaero's Map and Minimap" (`mods.toml` `description`). It finds a route you can walk to a destination and draws it in the world, on Xaero's World Map and on Xaero's Minimap, with HUD guidance at the top of the screen.

What it does (Measured by reading the source at `v1.3.1`):
- Pathfinding: A* over the terrain (`pathfinding/astar`, `pathfinding/navgraph`). The move set in README: walk, climb, descend, swim, ride boat or minecart, ladders and vines, jump gaps of 1 to 3 blocks, dig, and place blocks to bridge (`jumpGapEnabled`, `diggingEnabled`, `bridgingEnabled`, config `XaeroNavConfig.java`).
- Destination input: right-click on the World Map "Navigate Here" (`GuiMapRightClickMixin`), right-click on a waypoint (`WaypointReaderMixin`), `/xaeronav goto x y z`, a keybind (unbound by default), click on coordinates in chat (`ChatComponentMixin` turns chat coordinates into links, on by default).
- Stops (up to 10) via `/xaeronav via` and map right-click.
- Long distances: coarse route from Xaero's map data (only explored terrain), then the detailed search for loaded chunks. Where there is no known route a dotted line goes toward the destination (`straightLineEnabled`).
- Rendering: the route is drawn in the world with `NavRenderTypes`. The route overlay uses `NO_DEPTH_TEST` (Measured by reading `NavRenderTypes.java` lines around 62, 143, 218), so the route and the "dig here" outlines are drawn through walls. The World Map draw uses `GuiMapMixin` (WrapOperation on `endBatch`), the minimap `MinimapFBORendererMixin`.
- Trains: Minecraft Transit Railway and Create Railways Navigator suggestions (not installed, inactive). Create Aeronautics vehicle guidance (NeoForge 1.21.1 only in README, not in this jar).
- Rails memory: it stores the rails it has seen per world and dimension in `<game dir>/xaeronav/rails/` (`RailMemory.java` line 323, `RailStore.java` lines 177 and 185; Measured by reading).
- Debug command `/xaeronav debug` writes `latest.log` and copies to the clipboard (README, Claimed; the README warns that it contains coordinates and the seed).

What it does not do:
- It does not move the player. The source has no input injection (no `forwardImpulse`, `leftImpulse`, `setDown` on a key mapping, no `setDeltaMovement`), no movement or player-action packets, no `gameMode` calls (Measured by grep of `src/main/java`, the only hits were `handleInput` and a spectator check). The README says "You move, dig, and place blocks yourself" and the CurseForge page says "This mod does not support auto-walking" (Claimed, consistent with the source).
- It does not route beyond the loaded chunks; the detailed search is capped by render distance (README, "Known limitations", Claimed).
- It is not a server mod and sends nothing to the server (Measured: no packets).
- It is not a minimap or a map: it needs Xaero's World Map or Minimap for the map drawing and the right-click menu; without them only the in-world route and the keybinds work (README, Claimed; the mixin config is `required: false`).

How it works, short (Measured from `docs/how-routing-works.md` and the code, not read in full): the search runs in a background thread on the loaded chunks; a navigation graph of the loaded area is built in background worker threads (see Performance under Defaults); the route is re-planned when the player leaves it by `deviationThresholdBlocks`.

Category: client navigation and pathfinding overlay for Xaero's maps (author's README, Claimed).

Where the description and the source disagree:
- Forge version: README says "Minecraft 1.20.1, on Forge 47.4.23+". `mods.toml` says `forge` `[46,)`. The README is the stricter claim; the pack's 47.4.28 meets both.
- Config table: README `[display]` table does not list `dangerDashedEnabled`; the source defines it (`XaeroNavConfig.java` line 329, default `true`).
- Performance memory: README says the graph uses "up to about 270 MB" (150 MB under a 2.5 GB heap). The comment in `NavGraph.java` (line 77) says a real coastal load had 14.8 million nodes and "about 900 MB" before the floor cut. The two numbers are not reconciled in the code (Measured by reading the comment; not measured).
- Installation text: README says "Forge 47.4.23+" for 1.20.1 and "Xaero's World Map 1.46.0 / Minimap 26.5.0" as minimum on 1.20.1. The installed Xaero's are above both (see Dependencies).

Hardcore fairness (inference from the source, not tested): the route is drawn through walls within the loaded area, with dig outlines and hazard colours (lava adjacency, void below, water flow) for segments that are not visible yet. The coarse route uses Xaero's map data. Within render distance the client already holds those chunks, so the new information is what is drawn through solid blocks, not what is loaded. Beyond the loaded area it does not draw terrain. Whether that counts as unfair is the researcher's and the user's decision.

## 5. Defaults

Default settings (Measured by reading `config/XaeroNavConfig.java` at v1.3.1; config file `config/xaeronav-client.toml`, client type, created when the mod loads):

- Main feature: the pathfinder does nothing until a destination is set; then it is on (no switch to turn it on or off). `flightRoutingEnabled` true.
- `[display]` defaults on: `hudEnabled` true, `straightLineEnabled` true, `goalMarkerEnabled` true, `chatCoordinateLinksEnabled` true, `netherShortcutHintEnabled` true, `transitSuggestionsEnabled` true (inactive here, no MTR or CRN), `dangerDashedEnabled` true. `chatCoordinateShiftViaEnabled` false.
- `[pathfinding]` defaults: `diggingEnabled` true, `bridgingEnabled` true, `lavaBridgingEnabled` true, `jumpGapEnabled` true, `avoidRiskyJumps` true, `blockBudgetEnabled` true, `strictLimits` false (limits loosen when no route fits, with a warning), `fallDamageToleranceEnabled` false, `deepLookAheadEnabled` true, `costToGoGuideEnabled` true, `routingMode` QUALITY, `maxBridgeRunBlocks` 96, `maxLavaBridgeRunBlocks` 30, `maxVoidBridgeRunBlocks` 96, `maxSubmergedTicks` 250, `deviationThresholdBlocks` 4.0, `arrivalRadiusBlocks` 3.0, `groundLevelY` 60, `elytraFlyingMinGroundClearanceBlocks` 4, `flightClearanceDetourBlocks` 12, `mountLeaveBehindTicks` 200, `vehicleWidthBlocks` 0, `blockBudgetReserve` 0.
- Chat effect: with the default `chatCoordinateLinksEnabled` true, any chat line with three numbers that look like coordinates becomes a clickable link (README; source `ChatComponentMixin`, `ModifyVariable` on `addMessage`). It does not change the text other than the link (inference from the mixin name; not run).
- Performance defaults (Measured by reading `NavGraphGuide.java` lines 109 and 116): background graph workers `max(1, cores - 1)`, rebuild workers `max(1, cores / 2 - 1)`. `routingMode` QUALITY rebuilds the graph every 8 blocks walked; BALANCED every 48; LIGHT every 96 on one thread (README, Claimed; the numbers match the source comments). The transit worker is a single thread (`TransitService.java`).
- Heap: README requires at least 2 GB of Java heap (Claimed); the pack's own heap is set in the launcher, not here.

Keybinds (Measured by reading `client/XaeroNavKeys.java` lines 47 to 66): five mappings, all default to `GLFW_KEY_UNKNOWN` (unbound): `key.xaeronav.goto_looking_at`, `key.xaeronav.clear`, `key.xaeronav.toggle_hud`, `key.xaeronav.open_config_screen`, `key.xaeronav.goto_map_cursor` (the last works only in the World Map screen). Category `key.categories.xaeronav`.
- Against the key rule (`.claude/refs/notes.md` line 11): no default key, so nothing is taken from the restricted keys. No line is needed in `config/defaultoptions/keybindings.txt`. A player who binds one of them takes a key of their own choice.
- Not checked in the jar: the constant `GLFW_KEY_UNKNOWN` was read in the source at the tag, not in the class file of the jar.

Config file (inference): the mod registers its client config in `ForgeEntry.java` line 62, so Forge writes `config/xaeronav-client.toml` when the mod loads, before Default Options runs. A shipped copy would have to go into `config/`, not `config/defaultoptions/extra/config/`, as with Chloride and Oculus (`CLAUDE.md`, Rules). The pack does not need to ship it: the defaults above are the ones it runs with.

## 6. Dependencies and side

Dependencies as `mods.toml` reads them (Measured by reading):

| Dependency | Mandatory | Range | Side | Installed | In range |
|---|---|---|---|---|---|
| forge | yes | `[46,)` | both | Forge 47.4.28 | yes |
| minecraft | yes | `[1.20,1.20.1]` | both | 1.20.1 | yes |
| xaeroworldmap | no | `[1.46.0,)` | client, AFTER | World Map 1.47.0 (`xaeroworldmap-forge-1.20.1-1.47.0.jar`) | yes |
| xaerominimap | no | `[26.5.0,)` | client, AFTER | Minimap 26.6.0 (`xaerominimap-forge-1.20.1-26.6.0.jar`) | yes |
| diorama | no | `[0.8.1,)` | client, AFTER | not installed | not needed |

- Required mods besides Forge and Minecraft: none. Modrinth lists none (Measured by reading the Modrinth `dependencies` of the file: empty).
- Kotlin for Forge, YACL, Cloth Config, Waystones: not dependencies of this jar.
- Jar-in-Jar: `META-INF/jarjar/mixinextras-forge-0.5.5.jar` (Measured). Many installed jars also carry MixinExtras inside (the scan of the installed jars lists at least 40 with nested MixinExtras copies, the list was cut there). Not checked how Forge picks among them in this pack.
- Side: `client` (Modrinth required/unsupported, and the source). The `@Mod` entry in `mods.toml` has no side restriction and the Forge client setup is in a `Dist.CLIENT` nested class (`ForgeEvents.java` line 91). The README says the jar is harmless on a dedicated server (Claimed, not run). The metafile should be `side = "client"`.
- Pack side: nothing to install on the server.

## 7. Conflicts with the installed mods

Same function among installed mods: none found. No installed mod draws routes or runs pathfinding on Xaero's maps (Measured by the installed index and the list of installed mods; Xaero's own waypoints are shown but are not routes).

Options that installed mods already ship that do the same: none for routes. The only fairness option of the installed Xaero's stack is the server side of Xaero's Map Server Utils, which is not installed (candidate row 17, not read here).

Mixin scan (`mixin_scan.py` on the jar, then `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`):
- Index: 196 installed jars; the Mixin index holds rows from 151 of them (11,274 rows). Scanned 151 jars with Mixin rows (all 196 are present, 45 have none).
- Hard conflicts (same `Redirect` or `ModifyConstant` call, or `Overwrite` on a hooked method): 0.
- Candidate hooks (23 rows: 11 classes with injectors plus accessors and the class rows):
  - `xaero.map.gui.GuiMap` `keyPressed(III)Z`, Inject HEAD (`GuiMapKeyMixin`) and `tacz-combined-arms` `MixinGuiMap` `keyPressed`, Inject HEAD: same method, not hard. Read by hand: two HEAD injectors on the same method can cancel each other, and the order of two mods is not set by this scan. Affects the World Map keys, including `goto_map_cursor` and the keys of Combined Arms.
  - `GuiMap` `render`, WrapOperation on `endBatch` (`GuiMapMixin`, `at INVOKE ordinal 0`) and `create` `XaeroFullscreenMapMixin` Inject `render` at an INVOKE of `blit`, and `tacz-combined-arms` Inject `render` TAIL (two rows). Same method, not hard. Read by hand: different call points in the method, so no call is replaced.
  - `GuiMap` `getRightClickOptions`, ModifyReturnValue RETURN (`GuiMapRightClickMixin`) and `tacz-combined-arms` Inject `getRightClickOptions` RETURN: same method, not hard. Both change the menu list; the order decides the result (inference).
  - `xaero.common.minimap.render.MinimapFBORenderer` `renderChunksToFBO`, WrapOperation `endBatch` (`MinimapFBORendererMixin`): the installed index has `MinimapFBORenderer` `loadFrameBuffer` TAIL from Combined Arms; different method, no overlap.
  - `xaero.map.mods.gui.WaypointReader` `getRightClickOptions`, ModifyReturnValue RETURN (`WaypointReaderMixin`): no installed hook on that class.
  - `net.minecraft.client.gui.screens.Screen` `handleComponentClicked` Inject HEAD (`ScreenClickMixin`): no installed hook on that method (the installed Screen hooks are `isPauseScreen`, `onClose`, `init`, `render` and others under other names).
  - `net.minecraft.client.gui.components.ChatComponent` `addMessage(...)` (5 arguments, ModifyVariable at HEAD, `ChatComponentMixin`): the installed index has ImmediatelyFast Inject on `ChatComponent` `m_280165_` (an SRG name, not resolved by the scan) and Placebo ModifyConstant on `logChatMessage`. The scan does not compare them. Read by hand: `logChatMessage` is a different method name. ImmediatelyFast's `m_280165_` is not resolved here, so whether it is the same method is open (`–`, not checked).
  - Xaero's accessors (`RightClickOptionAccessor`, `GuiMap` accessors of Create): not a conflict; accessors are not compared by the scan.
- The candidate's own mixin config is `required: false` and a plugin (`XaeroNavMixinPlugin`) verifies the Diorama hooks only. The World Map and Minimap hooks fail silently if the injected method changes, and only that feature stops (`mods.toml` comment; Measured). In-game success of the hooks on World Map 1.47.0 and Minimap 26.6.0 was not checked.
- Shared class with the installed Xaero's jars: none beyond Xaero's own classes.

## 8. Issues

Source: the GitHub issue list and issues read through WebFetch (the API was not reachable; see Not checked). Titles are as the fetch tool gave them; several are Japanese and translated by the tool.

- Open issues: none (0).
- Heavy / performance:
  - #54 "パフォーマンス面" (performance aspects; the body reads that navigation may be heavy, no measurement), label question, closed 2026-09-24 by PR #64. No maintainer reply shown.
  - #51 "経路探索のspeed" (speed of the initial route search), enhancement, closed 2026-09-24 by PR #65. The maintainer's reply (2026-09-23, Claimed) reports PR #53: benchmark total 219 s to 193 s (about 12%), routes identical in 31 cases. GPU rejected; early cutoff rejected (changed routes in some cases).
- Bugs (all closed):
  - #32 "経路が消えるバグ" (route disappears), closed 2026-09-03.
  - #30 "エリトラ検知バグ" (elytra detection), closed 2026-09-03.
  - #83 "I forgot to update HUD", closed 2026-10-03.
  - #46 "ツタの中での挙動" (behaviour in vines), #45 "洞窟内から地上へ向かう際の挙動" (cave to surface), #27 "水中洞窟での挙動" (underwater cave), #28 "謎の帰ってくる挙動" (strange return), #29 "水面ギリギリの挙動" (at the water surface), #55 "水の中での挙動" (in water, enhancement). All closed Sep 2026.
- Complicated / route quality (all closed): #26 "直角な動きが多すぎる" (too many right-angle moves), #33 "無駄な動き" (wasteful moves), #31 "経路が直感的ではない" (route not intuitive), #47 "経路おかしい" (route wrong).
- Compatibility: none in the tracker. Conflicting: none in the tracker. Game balance: none in the tracker. README has no issue list.
- Reviews: not read (the Modrinth page has no reviews in the API; CurseForge reviews not read).
- Note: #124 (closed 2026-11-18) and #121 "Diorama mod への対応" (closed 2026-11-11) are feature requests, not negatives.

## 9. Checks

`Func ✓ | Future ~ (issues and releases read through WebFetch, not the API) | DL ✓ MR+CF (CurseForge number from WebFetch) | Build ✓ (jar hash, mods.toml, Forge 1.20.1 range; not run in game) | Conf ✓ (196 installed jars, 151 with Mixin rows in the index; 0 hard conflicts; 4 same-method hooks not hard)`

## 10. Not checked

- Running it: no game start, so no check that the jar loads with Forge 47.4.28, Xaero's World Map 1.47.0 and Minimap 26.6.0 in the pack, and no check that the Xaero hooks apply (they are `required: false` and fail silently).
- GitHub API: `gh api` and `curl` to `api.github.com` both returned HTTP 403 "GitHub access to this repository is not enabled for this session". The repository's commits, releases, issue numbers and dates came from `git ls-remote`, the shallow clone of the tag and of HEAD (`git fetch --depth 1`), and WebFetch of the GitHub pages. No pull request list, no issue comment threads, no reviews.
- CurseForge 1.20.1 Forge file: not seen through WebFetch (the page summary lists other files). CurseForge download count and "updated" date read from the WebFetch summary.
- Jar and source match: the jar's SHA-1 matches the Modrinth file, and the source is the clone of tag `v1.3.1`; the jar was not rebuilt from the source, so the match is by tag and version only (inference).
- Constants read in source, not in the jar's class files (keybind `GLFW_KEY_UNKNOWN`, config defaults).
- Performance: no measurement of CPU, memory or frame time. The memory numbers are the README's and a source comment, which disagree.
- Fairness: not tested in a run; the "through walls" finding is from the render type only.
- Xaero's Map Server Utils (the server side of the fairness question, candidate row 17): not read, so whether a server can turn off XaeroNav's use of Xaero's map data is not known.
- `ImmediatelyFast` `m_280165_` on `ChatComponent`: the SRG name could not be resolved, so the chat hook overlap is open.
- The installed jars' own MixinExtras copies: how many and which version Forge uses in this pack was not checked.
- Open questions for the researcher (not decided here): whether the through-walls route and the hazard colours count as a fairness issue for ohm; and whether a client-only route tool fits the pack's hardcore rule (a user decision).
