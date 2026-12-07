# Profile: Xaero's Map Server Utils (`xaeros-map-server-utils`)

Topic: `xaeroplus`. Candidate 17 of `candidates.md`. Date of the data: 2026-12-07. Facts only: no ranking, no recommendation.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-map-server-utils/` (`jar/` the Forge jar, `dp/` the datapack zip, `jx/` and `dpx/` the unzipped copies, `project.json`, `versions.json`, `mixin_cand.tsv`, `overlap.md`). XaeroPlus source (tag 2.37.2): `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeroplus-src/repo`. Installed Xaero's Minimap and World Map read from `installed/`, unzipped to `mm-x/` and `wm-x/` in the topic's work directory.

**Top line: kind is a server datapack, not a client mod. Loads on Forge 1.20.1: not verified (no game run).** The Forge jar is a Forge build (`mods.toml` present, no Minecraft range) that carries a datapack with `pack_format` 4, which is far older than the 1.20.1 data pack format. Whether Forge 1.20.1 loads that datapack is not checked. The Forge jar is the file this profile treats as the candidate. No stopper was proven, but this is the first thing to check in a game.

## 1. Identity

- Name: Xaero's Map Server Utils (Modrinth title); the Forge `mods.toml` displayName is the same.
- Slug: `xaeros-map-server-utils` (Modrinth). Modrinth project ID `YJgkgKMm`.
- Kind: a data pack (server functions and an autorun scoreboard) that is wrapped as a Forge, Fabric, Quilt and NeoForge mod jar. Modrinth lists the project as `mod` and also ships a separate `datapack` file per version. Measured by reading (the jar's `data/` folder, `pack.mcmeta`, `mods.toml`).
- Author: xxtg666 (Modrinth team `pUf8UUWF`; `authors` in `mods.toml`). License: MIT (Modrinth, `mods.toml`).
- Modrinth: https://modrinth.com/mod/xaeros-map-server-utils (the jar's `displayURL` points to https://modrinth.com/datapack/xaeros-map-server-utils, the datapack page). Measured (API `project.json`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/xaeros-map-server-utils-mod-version (title "Xaero's Map Server Utils (Mod Version)", project ID 1607114, found by search and WebFetch). A datapack page also exists: https://www.curseforge.com/minecraft/data-packs/xaeros-map-server-utils (named in a search result, not fetched). The slug `mc-mods/xaeros-map-server-utils` returned HTTP 404 (WebFetch). Claimed (WebFetch summary, a model read of the page).
- Repository: none. Modrinth `source_url` is null, `issues_url` null, `wiki_url` null, `discord_url` null. The CurseForge page shows no source or issue link (WebFetch). Measured (API).
- Official site: none. Wikis: none.
- Sites column (for `docs/modlist.md`): no Site, no wiki. Not decided here.

## 2. Release

Newest file for Minecraft 1.20.1 with loader Forge, from Modrinth `versions.json`:

- Version: `1.1.0` (Modrinth version ID `E7slFfkn`), name "Release v1.1.0".
- File name: `xaeros-map-server-utils-1.1.0.jar` (the `+mod` version; Modrinth version_number `1.1.0+mod`). Size 18,846 bytes.
- SHA-1: `b6f70ed932ac5bde687eb56e3929a89266c9a485` (Modrinth). Downloaded and matched: `sha1sum` gave the same value (Measured). SHA-512 `d0619c18ed2032c0bbfb…` matched the first characters of `sha512sum` (Measured).
- Date: 2025-11-29 13:09:22 UTC (Modrinth `date_published`). Release type: `release`. Modrinth status `listed`.
- Loaders on Modrinth: fabric, forge, neoforge, quilt. The Forge one is a Forge build: `META-INF/mods.toml` with `modLoader = 'javafml'` and `loaderVersion = '[25,)'` (Measured by reading). `[25,)` includes Forge 47 (inference from the range). No `[[dependencies]]` table, so no Minecraft or Forge version range is declared in the jar (Measured by reading).
- Game versions on Modrinth for this file: 1.16 through 1.21.11 and 26.1 to 26.3, a list that includes `1.20.1` (Modrinth tag, Claimed). The jar does not limit itself to any Minecraft version.
- Other versions on Modrinth: `1.0.1+mod` (2025-02-05, same list), `1.0.0+mod` (2024-08-28, same range). Datapack files: `1.1.0` (`xaeros-map-server-utils.zip`, sha1 `37e9234204e5afbfca9e669d8b61d7a21d3f73e0`, identical `data/` folder to the jar: `diff -rq` empty, Measured), `1.0.1`, `1.0.0`.
- Loads on Forge 1.20.1: not verified (no game run). What is read: a Forge `mods.toml` with an open loader range and no Minecraft range; `pack.mcmeta` `pack_format` 4 (Measured by reading). The data pack format of 1.20.1 is 15 (Claimed from the Minecraft version table, not read in this run); 4 is the format of 1.13 and 1.14. Forge's handling of a mod's data folder with an older `pack_format` was not read. Unverified risk: the functions may not load or may be marked incompatible. The check is in a 1.20.1 Forge dev run or a first-launch log (`latest.log`: a line about the data pack or `xaeros-map-server-utils`).

## 3. Downloads and future

- Downloads, Modrinth (counted 2026-12-07, Modrinth API): project 478,157; this Forge file `1.1.0+mod` 247,732; the datapack file `1.1.0` 30,520. Measured (API).
- Downloads, CurseForge: "22.0K", 22,009 in the Details section of the mod-version page (WebFetch, the date of the count is not stated). Claimed (WebFetch summary).
- Last release: 1.1.0, 2025-11-29 (Modrinth). No newer version on Modrinth in its list, as of 2026-12-07. Measured (API).
- CurseForge "Last updated": Jul 12, 2026, and "Latest release" for `xaeros-map-server-utils-1.1.0.jar` with version 26.3 (WebFetch). This does not match Modrinth's 2025-11-29. Claimed (WebFetch summary, not resolved).
- Last commit: no repository. `-`.
- Open issues: no issue tracker is linked (Modrinth `issues_url` null, the CurseForge page has a generic "Report" link only). Not checked.
- Direction the author states: the Modrinth body gives the usage, not a roadmap. The 1.1.0 changelog reads "New feature: Automatically execute functions when players join the server" (Modrinth `changelog`). Claimed.
- Published on Modrinth 2024-08-21; project followers 213 (Modrinth API).

## 4. Function

What it is for: a server administrator can switch off, for players, the features of Xaero's Minimap that give information in hardcore or competitive play (cave mode, the entity radar, the whole minimap) (Modrinth description; the jar's `mods.toml` description is the same text). Claimed by the author, then checked below.

How it works (Measured by reading the datapack, `data/xaero/function/`):

- The datapack has no switch of its own. Each function only runs `tellraw @a` with a message. `fairxaero.mcfunction` sends a `[fairxaero] ...` line with a hidden marker made of `§`-coded characters (`§f§a§i§r§x§a§e§r§o`, the letters of the word); `nominimap` sends `§n§o§m§i§n§i§m§a§p`; `xaerowmnetherisfair` and `resetxaero` do the same with their own names.
- The client side does the switch: Xaero's Minimap 26.6.0 reads system chat (`ClientEvents.handleClientSystemChatReceivedEvent`, then `handleChatMessage` with `contains(...)`), and sets its flags on `MinimapProcessor` (`setNoMinimapMessageReceived`, `setFairPlayOnlyMessageReceived`, `setConsideringNetherFairPlayMessage`). Measured by reading the class names and calls (`javap`-free strings and bytecode names). The literal marker strings were not found as text in the jar (the `§` byte pattern is not in `ClientEvents.class`), so the exact match is not read. Not checked.
- `HudMod.isFairPlay()` (Xaero's Minimap, `xaero/common/HudMod.class`): returns `loadedClient` and the session's `MinimapProcessor.getForcedFairPlay()` (`javap -c`, the first branches read; the end of the method was not printed). Measured by reading (partly).
- The effects that Xaero's Minimap's code shows (Measured by reading the names and the lang keys, not traced one by one): the fair-play state forces cave mode off (`isFairPlayForCaveMode`), turns the entity radar off (`RadarStateUpdater.isFairPlay`), and redirects the client options with the text `gui.xaero_config_redirect_fairplay`: "Disabled by fair-play mode enforced by the server!". The `xaerowmnetherisfair` message sets `consideringNetherFairPlayMessage`, which lets World Map cave mode work in the Nether while the minimap is fair-play (Modrinth text; the flag exists in code).
- World Map 1.47.0 has the same kind of fair-play code (`WorldMapClientConfigUtils`, `WorldMapConfigOptionClientRedirectors`, `events/ClientEvents`, `MapProcessor`, `SupportXaeroMinimap`, names only). Modrinth says the cave mode of the World Map is also turned off by `fairxaero`. Claimed by the author; the World Map gating was not traced.
- `silent/` variants (`silent/fairxaero`, `silent/nominimap`, `silent/xaerowmnetherisfair`, `silent/resetxaero`): the same tellraw with the marker only, so the player gets a blank line instead of text (Measured by reading).
- Autorun (`data/xaero/function/autorun/`): a scoreboard objective `xa_autorun` on `custom:leave_game`; `tick` runs `onjoin` for each player that has no tag or a score of 1 or more; `onjoin` sends the chosen message to that player; `set/disabled` (mode 0) is the default (Measured by reading). The tick runs for every player each game tick (`execute as @a`), a small cost (inference).

What it does not do or cannot do (Measured by reading):

- No server config file, no config key, no packet of its own: its only channel is a chat message the client reads. Nothing is written to `config/` on the server or the client.
- It does not change the client's saved options. The fair-play state is set only while the client holds the flag; Xaero's client options are overridden by the redirect while it holds. How the flag is cleared (`resetxaero` text is the only reset in the datapack) was not traced.
- It switches off only what Xaero's code gates. Items it does not gate (not read in this run): Xaero's waypoints, the map's own tile data, other mods' overlays.
- Who may run the functions: `/function` needs operator level 2 in vanilla (Claimed from the vanilla command rule, not checked in this run). The autorun is set by any player who can run the `set` function as operator.
- The players can see the marker text as a chat line if the function is not `silent/` (Measured by reading).

Category: server-side fairness switch for client mods (Claimed by the author's description; a datapack, not a mod with Java code).

Where the description and the source disagree: the Modrinth body says the functions "disable" features. In the jar they only send a message, and the client decides. The description does not say so. Measured by reading.

## 5. Defaults

- Datapack: the autorun is off (`set/disabled` sets mode 0, the default per the Modrinth text and the code). The four main functions do nothing until a server admin runs them. Measured by reading.
- Main feature (server-side switches): off until run. The features are not on by default.
- Client: no client config is shipped by this candidate. Xaero's Minimap's own fair-play state is off until the server sends the message.
- Default key bindings: none. The candidate has no `KeyMapping` (no class with keys, no keybinding entry in the jar, no key in the datapack). Measured by reading. Key rule (`.claude/refs/notes.md` line 11): nothing to check here.

## 6. Dependencies and side

- Required mods: none. `mods.toml` has no `[[dependencies]]` table. `quilt.mod.json` depends only on `quilt_resource_loader` (Quilt, not Forge). `fabric.mod.json` depends on `fabric-resource-loader-v0` (Fabric). Modrinth lists no required dependencies. Measured by reading (jar) and Modrinth API.
- Installed? Not needed: no required mod. Xaero's Minimap 26.6.0 and World Map 1.47.0 (installed) are the mods whose features it switches. They are not required by its metadata.
- In range: no range to check. The Forge loader range `[25,)` accepts Forge 47 (inference).
- Side: Modrinth `client_side` `optional`, `server_side` `required`, `environment` `server_only` (API). The jar: no client code (the only class is `com/modrinth/YJgkgKMm/ModrinthWrapper`, an `@Mod` class with no methods), `mods.toml` declares no side. So the Forge jar is a both-sides file in practice; the datapack part is read by the server (inference from the Forge data-loading model, not read in this run). For the pack's `side` field: the decision is the researcher's; the Modrinth values are the facts.

## 7. Conflicts with the installed mods

Same function among the installed mods: no installed mod ships a server-side fairness switch (installed list checked by name: `installed/` has Xaero's Minimap and World Map, no fair-play or radar mod). Measured (directory listing).

Options the installed mods already ship (Xaero's Minimap 26.6.0 and World Map 1.47.0): Xaero's fair-play mode itself is built in (the server's message switches it). Xaero's Minimap's cave mode and entity radar are client options with their own defaults, shipped by the pack in `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (size 120, opacity 90; see `.claude/refs/settings.md`). This candidate does not change that file.

Mixin scan against `<work dir>/installed-mixins.tsv`:

- The candidate jar has no Mixin: no class under `org/spongepowered/asm/mixin` and no `mixins.json` (Measured by reading; the `jar/` listing has 66 entries, all of `data/`, `META-INF/`, `com/modrinth/` and the two manifests). `mixin_scan.py` on the jar wrote a TSV with the header only and reported `0 rows`. `mixin_overlap.py` wrote `overlap.md` with no row. Hard conflicts: 0. Overlap rows: 0.
- Installed jars scanned: 196 jars were in the work directory (`installed/`); 151 of them carry Mixin rows (11,274 rows in `installed-mixins.tsv`). Count of jars with rows: 151 (Measured, the TSV's distinct `jar` values).

XaeroPlus (not installed; checked for the answer to "does it restrict XaeroPlus features", source tag 2.37.2, commit `693f03a`, Measured by reading):

- Its `DrawManager` returns early when `HudMod.INSTANCE.isFairPlay()` is true, in `drawMinimapFeatures` (`common/src/main/java/xaeroplus/feature/render/DrawManager.java` line 41) and `drawWorldMapFeatures` (line 68). So the registered XaeroPlus draw features (chunk highlights for OldChunks, NewChunks, Portals, Lava columns, Old Biomes, Breadcrumbs, PortalSkip, WorldTools and Liquid NewChunks; spawn chunks; Highways; Map Art Grid; Region Grid; Baritone path; world border; Drawing and Beacons overlays) are not drawn on either map while the server has forced fair-play. Measured by reading (the registry and the calls are in `SpawnChunksBase`, `OldChunks`, `Breadcrumbs`, `Highways`, `Beacons` and others).
- Not gated by that check: `xaeroplus/feature/render/beacon/WaypointBeaconRenderer.java` (the "Waypoint Beacons" setting, off by default; it is not in the registry), the write of chunk data to disk (the "Save/Load ... to Disk" settings, on by default), the keybind actions (switch dimension, Baritone goal, toggle drawing; the keybind flags are off or unbound), and the teleport and waypoint-sharing code. Measured by reading (no `isFairPlay` call outside `DrawManager`).
- Whether `nominimap` also gates XaeroPlus: not traced. `nominimap` sets a separate flag (`noMinimapMessageReceived`), and the `isFairPlay` check does not read it. Inference: the XaeroPlus world-map draws stay on under `nominimap` alone.
- XaeroPlus's own keys: 26 settings carry a `.keybind()` flag in `Settings.java`, each built as `new KeyMapping(translationKey, -1, "XaeroPlus")` (`settings/BooleanSetting.java` line 74): unbound by default (Measured by reading). No key conflicts with the candidate, which has no keys.
- The XaeroPlus Forge `mods.toml` requires Xaero's Minimap `[${minimap_version}]` and World Map `[...]` (its `mods.toml` lines 33 and 47); the optional `xaerobetterpvp` is `mandatory = false` (Measured by reading). Not related to the candidate.

## 8. Issues

No issue tracker is linked (Modrinth `issues_url` null; the CurseForge page has a generic "Report" link). Not checked: the CurseForge comments and the Modrinth comments (not read).

- Compatibility: the Forge jar declares no Minecraft range, and the datapack's `pack_format` is 4 (Measured by reading); a 1.20.1 load is not verified (see section 2). Modrinth's 1.20.1 tag is a range (Claimed).
- Conflicting: none found in the jar (section 7).
- Bugs: none reported (no tracker read).
- Heavy: the autorun tick runs for every player each tick (inference from the function; the cost was not measured).
- Complicated: the switch works only if the server operator runs a function, and the client accepts the text. Players can see the message unless `silent/` is used (`silent/` makes it blank, per the datapack). The feature does not turn itself off; the operator has to run `resetxaero` (or the flag has to be cleared another way, not traced).
- Game balance: this candidate's function is a change of game balance by design (it removes the cave mode and the radar from the players' view). Claimed by the author. For this pack this is the intended purpose of the candidate, recorded as a fact and not as a judgement.

## 9. Checks

`Func` ~ (the functions and the client mechanism were read; the literal marker text in `ClientEvents` was not found, so the exact match is not read; World Map gating not traced). `Future` ✓ (Modrinth API, CurseForge via WebFetch, no repository). `DL` MR+CF ✓ (Modrinth API 2026-12-07; CurseForge 22.0K via WebFetch, count date not stated). `Build` ~ (the Forge `mods.toml` read; no 1.20.1 game load; `pack_format` 4 unverified). `Conf` ✓ (0 Mixin rows against 151 installed jars with rows of 196 scanned; 0 hard conflicts).

## 10. Not checked

- A load in Forge 1.20.1 (no game run, no server run): the datapack's `pack_format` 4 against 1.20.1, and whether Forge loads the data folder of a mod jar on a server. The check is a 1.20.1 Forge server with the jar, `latest.log` lines and a `/function xaero:fairxaero` run (operator).
- The exact literal the client matches (`ClientEvents.handleClientSystemChatReceivedEvent`): the bytecode was read for the calls, the literal was not found in the class constant pool as text.
- The World Map 1.47.0 fair-play gating (cave mode, radar): only the class names were read.
- The clearing of the fair-play flag (`resetxaero`): not traced.
- `nominimap` effect on XaeroPlus draws and on the minimap render (only the flag names are known).
- The CurseForge file list for 1.20.1 (the mod-version page shows version 26.3 only, and the 1.20.1 Forge file is not visible on it). The CurseForge "Last updated" date (Jul 12, 2026) differs from Modrinth (2025-11-29); not resolved.
- The CurseForge page 404 at the guessed slug, and the datapack page (not fetched).
- The open and closed issues and comments of the Modrinth and CurseForge pages (none linked; comments not read).
- Operator permission of `/function` on a Forge 1.20.1 server (vanilla rule, claimed, not run).
- Effects of the autorun on the server load (not measured).
- `.claude/refs/notes.md` and `issues.md`: no entry for this candidate exists; the candidate has no notes entry (not checked against a comparison result).
