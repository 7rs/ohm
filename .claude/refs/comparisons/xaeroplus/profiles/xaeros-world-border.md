# Profile: Xaero's World Border (`xaeros-world-border`)

Topic: `xaeroplus`. Date of the reads: 2026-12-07. Facts only; no comparison and no recommendation (the researcher's `synth` run does that). Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-world-border/` (jar, unzipped copy, own Mixin scan, overlap output).

The jar loads on Forge 1.20.1 by its metadata (read, not run). No stopper found.

## 1. Identity

- Name: Xaero's World Border. Slug: `xaeros-world-border`. Kind: mod (client and server classes, no resource pack or shader). Measured by reading (jar).
- Modrinth: https://modrinth.com/mod/xaeros-world-border (project id `vfOkGQEG`, status `approved`, author Alazi, owner of the project team; Modrinth account created 2024-04-10). Measured (API).
- CurseForge: no page found. The slug guess `https://www.curseforge.com/minecraft/mc-mods/xaeros-world-border` returns HTTP 404 (WebFetch). A CurseForge search for "xaero's world border" lists three other projects (Shuu's Xaero Map World Border, Xaero Border View, Shrinkin Zone - Xaero's World Map add-on) and not this one. Measured (WebFetch), inference that the mod is not on CurseForge.
- Repository: none. Modrinth `source_url` is empty, and a GitHub repository search for the name and author finds none. Measured (API, `gh api search`). The Last Updated badge for `docs/modlist.md` would be `-`.
- Official site, wiki, Discord, issue tracker: none listed on Modrinth (`wiki_url`, `discord_url`, `issues_url` all empty). Measured (API).
- License: MIT (Modrinth and `mods.toml`). Measured.

## 2. Release

- Newest file for 1.20.1 on Forge: `xaeroworldborder-1.0.0.jar`, the only version on Modrinth. Version 1.0.0, release type `beta`, published 2026-04-26 10:38:53 UTC (version `date_published`; project published 2026-04-26 10:15:43 UTC). Size 28,177 bytes. Measured (API, file download).
- Hash: sha1 `cbf0355ce771c3e0ee3dd955125a2536e861fde3` (computed locally, equal to the Modrinth value); sha512 `1e069738baa169058bba028fac1c908aabad018cd9e76662d2e0515d3f2e3eab1c21109119554a5b3c46287359cdbc5c1886b719a0899216f7ef4ec70803e452`. Measured.
- Loader and ranges from the jar's `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, `minecraft` `[1.20.1,1.21)`, `forge` `[47,)`. It is a Forge build, not a Fabric one. The Modrinth listing shows game versions 1.20.1 to 1.20.6 (Claimed by the author).
- Loads on Forge 1.20.1: yes by metadata and by the classes it references (Forge `DistExecutor`, `MinecraftForge.EVENT_BUS`, Forge network `SimpleChannel`; Measured by reading). Not run in game: `unverified`.
- Jar contents (Measured by reading): 17 classes under `dev/alazi/xaeroworldborder/`, `META-INF/mods.toml`, `MANIFEST.MF`, `pack.mcmeta`. No `*.mixins.json`, no Mixin annotation, no `config` or key class.

## 3. Downloads and future

- Downloads, Modrinth: 1,146 (project API, counted 2026-12-07; the search index shows 1,145). Followers: 2. Measured (API).
- Downloads, CurseForge: not available (no page). `DL` is MR only.
- Last release: 2026-04-26 (the only version). Project `updated`: 2026-04-26 10:38:53 UTC. About 7.5 months with no change. Measured (API).
- Last commit: not available (no repository). Measured.
- Issues: no issue tracker linked. The Modrinth comment thread (id `Zh5NoaFe`) has 0 messages. Measured (API).
- Direction stated by the author: none beyond the Modrinth description (Claimed). The description says the mod "adds world border rendering directly to Xaero's World Map" and "works on client only, but can use server data (when installed on server) for better accuracy". The second sentence fits the server classes (see section 4).

## 4. Function

- What it is for: it draws the world border (the edge of the playable area) on the Xaero's World Map screen. Its `mods.toml` description: "Shows the current Minecraft world border on Xaero's World Map." Measured (jar), and the Modrinth description agrees (Claimed).
- How it works (Measured by reading the bytecode, not run):
  - At startup `XaeroWorldBorder` registers `ServerBorderSync` on the Forge event bus and runs the client part through `DistExecutor` (`CLIENT` only).
  - The client entrypoint, on the client tick at phase END, once `xaero.map.WorldMap.loaded` is true and `WorldMap.mapElementRenderHandler` is not null, adds a `WorldBorderElementRenderer` to the World Map's `MapElementRenderHandler` (public API: `xaero.map.element.MapElementRenderHandler.add`). Then it sets a static flag so this runs once.
  - The renderer's `shouldRender(location, hovered)` returns true only for location index 3 and `hovered == false`. In the World Map 1.47.0 `ElementRenderLocation` static init, index 3 is `WORLD_MAP` (index 0 `IN_MINIMAP`, 1 `OVER_MINIMAP`, 2 `IN_WORLD`, 4 `WORLD_MAP_MENU`). So it draws on the World Map screen only: not on the minimap, not in the world, not on the map's menu.
  - Border data: `WorldBorderSnapshot.visible()` decides whether to draw. The bytecode compares the width and depth of the border with `5.999999E7`; the border is hidden only when both reach that value (read from the comparisons; the exact branch was not run). The client takes the border of the viewed dimension from its cache, and when the cache has none it reads the client level's own `WorldBorder`.
  - Server part (`server/ServerBorderSync`, `network/ModNetwork`): on the server tick (END phase) it sends a `BorderSyncPacket` with every dimension's border every `RESYNC_INTERVAL_TICKS` = 100 (constant value read from the class: 5 s), and on player login and on dimension change. Channel `xaeroworldborder:main`, protocol `"1"`, with `acceptMissingOr("1")` on both sides (so a client without the mod and a server without it can connect: inference from the accept predicate).
- What it does not do (Measured by reading): it draws nothing on the minimap, sets no border, enforces no limit, sends no waypoints, adds no keys, no commands, and no config.
- Where the description and the source disagree: no real disagreement. The Modrinth text "works on client only" is contradicted by the server classes, but the same text then says the server part is used when installed on a server. The jar has a server part in both cases.
- Dead code (Measured by reading, inference from the constant pool): `dev/alazi/xaeroworldborder/client/WorldBorderMapOverlay` is in the jar, reads `xaero.map.gui.GuiMap` private fields `cameraX`, `cameraZ`, `scale`, `lastViewedDimensionId` by reflection, and draws on `ScreenEvent.Render.Post` for a `GuiMap` screen. No other class of the jar references it, so it is not registered. The drawing that runs is the element renderer above. The four field names do exist in World Map 1.47.0 (read with `javap`), so the reflection would work if it were registered.
- Category: Modrinth `adventure`, `utility`. Client map addon with an optional server part (Modrinth categories, Claimed).

## 5. Defaults

- Settings: none. No `ForgeConfigSpec`, no `ModConfig`, no config file in the jar (Measured by reading). The main function (drawing the border) is on as soon as the jar is installed and the World Map is open. There is no switch in the mod. Nothing to ship in `config/`.
- Key bindings: none. The jar has no `KeyMapping` class and no key strings (Measured by reading). Nothing to check against the key rule of `.claude/refs/notes.md` line 11.
- Pack settings: `modpacks/ohm/config/` and `config/defaultoptions/extra/` have no border or World Map setting (Measured: grep of the whole pack directory for "border", no hit in pack files except the name of Cubes Without Borders in the candidate listing). `.claude/refs/` mentions "border" only for Cubes Without Borders and the Chloride fullscreen mode (grep, Measured). Whether a world border is set in the played worlds (a command, a datapack, the server's world) is not in the repository: not checked.

## 6. Dependencies and side

Required mods (from `mods.toml`, Measured by reading; Modrinth lists the same one required dependency, Xaero's World Map, project `NcUtCpym`):

| Dependency | Range in the jar | Side in the jar | Ordering | Installed | In range |
| --- | --- | --- | --- | --- | --- |
| `forge` | `[47,)` | BOTH | NONE | Forge 47.4.28 | yes |
| `minecraft` | `[1.20.1,1.21)` | BOTH | NONE | 1.20.1 | yes |
| `xaeroworldmap` | `[1.40.11,)` | CLIENT | AFTER | Xaero's World Map 1.47.0 (`xaeroworldmap-forge-1.20.1-1.47.0.jar`; its `mods.toml` has `[46, 48)` for Forge) | yes |

No other dependency (no Cloth Config, Kotlin, YACL, xaerolib). Nothing to add.

Side: `both` (Measured by reading). `mods.toml` has no `side` key for the mod, and the classes for both dists are present: client classes (`client/*`, `WorldBorderMapOverlay`, the element renderer) and server classes (`server/ServerBorderSync`, `network/*`). The Modrinth fields `client_side` and `server_side` are both `optional` (Claimed). The client part does nothing without Xaero's World Map (the renderer is added to its handler). The server part runs without any client dependency, and `xaeroworldmap` is declared as CLIENT only, so a dedicated server needs no Xaero's World Map (inference from `mods.toml`). A server without the mod sends nothing, and a client falls back to its own border (see section 4).

Pack side: no metafile exists (not added). The jar gives `both` (above) and Modrinth lists both sides as optional (Claimed), so a metafile built by packwiz would carry the platform value (`both` or `unknown`, not read).

## 7. Conflicts with the installed mods

Same function among the installed mods:

- No installed mod draws the world border. The Xaero's World Map 1.47.0 and Xaero's Minimap 26.6.0 jars contain no class or string with "border" or "WorldBorder" (Measured: scan of all class files, 0 hits each). The installed `cubes-without-borders` is a window mode mod (its name matches "borders" only).
- Options already shipped by the installed mods: none for a world border. The pack ships no World Map setting that would show the border (no `xaero/worldmap` file in `config/`; the minimap profile is the only Xaero setting shipped, see `.claude/refs/settings.md`).
- Similar mods found on CurseForge and Modrinth but not profiled here (listed only so the researcher knows of them; no judgement): Shuu's Xaero Map World Border (CurseForge `shuus-xaero-map-world-border`, a GitHub repository `DragonOfShuu/Shuus-Xaero-World-Border`), Xaero Border View (CurseForge `xaero-border-view`), Shrinkin Zone (CurseForge `shrinkin-zone-xaeros-world-map-add-on`). Border Limit Xaero's is Fabric only (its Modrinth slug is in `.claude/refs/comparisons/xaeroplus/candidates.md`, Excluded).

Mixin scan (Measured):
- The candidate jar has 0 Mixin rows (`mixin_scan.py` on the jar: 0 rows; no `mixins.json`, no `org/spongepowered` or `com/llamalad7` annotation in any class). Its only hooks are Forge event subscriptions and the World Map's public API (not Mixin hooks).
- Index: `installed-mixins.tsv` built from the 196 installed jars (151 with Mixin rows, 11,274 rows).
- `mixin_overlap.py` on the candidate's rows against the index: no hard conflict (no `Redirect`, no `ModifyConstant`, no `Overwrite`), no shared method. Output empty (`overlap.md` in the work directory).
- Read by hand, not by the scan: the candidate calls World Map API classes (`xaero.map.WorldMap`, `xaero.map.element.MapElementRenderHandler`, `xaero.map.element.render.ElementRenderer`, and their methods). Those are not hooks, so the scan does not see them. The World Map 1.47.0 hooks by the installed mods (Combined Arms, Create and Jtrans on `GuiMap`) are on the map screen's own methods, and the candidate does not hook them. No overlap found on the class the feature depends on (`WorldMap` and its element handler). An update of Xaero's World Map that renames `MapElementRenderHandler.add`, `ElementRenderer` or the `WorldMap.mapElementRenderHandler` field breaks the link at load, not at run time.
- The reflection names (`cameraX`, `cameraZ`, `scale`, `lastViewedDimensionId` on `GuiMap`) are read by the unregistered overlay only (section 4), so they do not run.

Other conflicts: none found in the records (`.claude/refs/notes.md`, `.claude/refs/issues.md`: no entry on a world border, no entry on Xaero's World Map beyond the Chloride and Cubes Without Borders fullscreen notes, which concern the window and not the map).

## 8. Issues

- Compatibility, conflicting, bugs, heavy, complicated, game balance: no issue found. There is no issue tracker, no repository, no comment thread (0 messages, Modrinth thread `Zh5NoaFe`), and no review text on CurseForge (no page). Checked 2026-12-07. Nothing to cite.
- Structural risks read from the code (Measured by reading, not run): (a) the element path depends on the World Map API and on `WorldMap.loaded` and `mapElementRenderHandler`; (b) the mod is one release, with no update since 2026-04-26; a World Map update that changes the API breaks it until the author updates (inference).

## 9. Checks

`Func` ~ (the function was read from the bytecode and the description; not run in game) | `Future` ✓ (Modrinth dates, one version, no repository) | `DL` MR (Modrinth 1,146 on 2026-12-07; CurseForge not found) | `Build` ✓ (`mods.toml` and classes read; not run) | `Conf` ✓ (the index holds 196 installed jars, 151 with Mixin rows; the candidate has 0 Mixin rows, 0 hard conflicts)

## 10. Not checked

- In-game run: nothing was started. The render path, the `visible()` branch and the position of the border on the map are read from the bytecode, not seen (`unverified`).
- CurseForge: the slug page is 404 and the search shows no entry for this mod, so no CurseForge download count or file list. The search result list is from WebFetch of a search page, not of the CurseForge API (Cloudflare blocks curl).
- Modrinth version history beyond 1.0.0 and the Modrinth "Dependencies" tab of the project other than the one required dependency: not read further (the version list has only 1.0.0).
- The World Map 1.47.0 and Minimap 26.6.0 jars were read from `installed/` (their class names and the four fields); the mod's own behaviour with other World Map versions was not checked.
- Whether a world border is set in any played world (a command, a datapack or the server's world): the repository has no world data, so it is not known whether the pack's worlds use a border at all.
- The author's intent beyond the Modrinth text: no repository, no site, no discord, nothing else to read.
