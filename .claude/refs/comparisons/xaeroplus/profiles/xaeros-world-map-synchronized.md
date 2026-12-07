# Profile: Xaero's World Map: Synchronized (`xaeros-world-map-synchronized`)

Topic: `xaeroplus`. Date of the facts: 2026-12-07. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaeros-world-map-synchronized/` (jar in `jar/`, shallow clone in `src/`, Mixin scan `mixin.tsv`, overlap `overlap.md`). Facts only: no comparison, no ranking.

## Top: a risk found, not a stopper of the Forge build

- The jar loads as a Forge 1.20.1 build (`mods.toml`, see Release). Nothing was run in the game.
- **Likely load failure against the installed Xaero's World Map 1.47.0 (inference, not run):** the Mixin `MapSaveLoadMixin` injects into `MapSaveLoad.loadRegion` with the handler signature `(MapRegion, HolderLookup, Registry, Registry, BiomeGetter, int extraAttempts, CallbackInfoReturnable)`. In `xaeroworldmap-forge-1.20.1-1.47.0.jar`, `loadRegion` is `(MapRegion, HolderLookup, Registry, Registry, BiomeGetter, boolean, int)` (javap, Measured by reading). The 6th parameter is `int` in the handler and `boolean` in 1.47.0. The jar's Mixin config is `"required": true`, so a failed injection would fail the mixin apply at launch, and the game would not start with this jar. Mixin type checking was not run here, so this is unverified.
- Second difference, smaller: `MapWriter.writeChunk` in 1.47.0 has 22 parameters, the last one `xaero.map.region.MapUpdateFastConfig`. The handler has the nine `int`s and `boolean`s in the same places and ends with the callback, so it omits that last parameter. Whether Mixin accepts a shorter handler was not checked (inference).
- The jar says it needs Xaero's World Map `[1.39.0,)`. The build target of the jar is not stated, so the 1.47.0 signature may not be the one the author built against (Not checked: Xaero's World Map 1.39.x to 1.46.x signatures).

## 1. Identity

- Name: Xaero's World Map: Synchronized (the jar's `displayName` is "Xaero's World Map: Syncronized", typo as written, Measured by reading `mods.toml`).
- Slug: `xaeros-world-map-synchronized`. Mod ID in the jar: `xaeromapsync`.
- Kind: mod (Forge, Java, client and server code).
- Modrinth: https://modrinth.com/mod/xaeros-world-map-synchronized (project ID `1d841aRz`, Measured by API).
- CurseForge: not found. The guessed page `https://www.curseforge.com/minecraft/mc-mods/xaeros-world-map-synchronized` returned HTTP 404 through WebFetch, and a web search did not return a CurseForge project for it (Measured, 2026-12-07). The search results showed only third-party listings (vpesports, BoxToPlay).
- Repository: https://github.com/5w14/xaeros-world-map-synchronized (author 5w14). The GitHub API returned 403 for this session ("GitHub access to this repository is not enabled for this session"), so the repo was read through `git clone --depth 1` (tag `v0.0.1`, commit `aa47455`) and WebFetch of the web pages.
- Official site: none listed. Wiki: none (Modrinth `wiki_url` null, Measured by API). Discord: https://discord.gg/VAC7ZMTuPU and Ko-fi https://ko-fi.com/fw14 (Claimed: Modrinth fields).
- License: MIT (Modrinth API `license.id`, Claimed). The repo has no LICENSE file (Measured by reading `git ls-files`).

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: **version 0.0.1**, file `xaeromapsync-0.0.1.jar`, release type **alpha**, published 2026-01-18 (Modrinth version date 02:12 UTC; project published 2026-01-18 01:17 UTC). This is the only file of the project (Measured by API, the version list for 1.20.1 + forge).
- Hash: the jar I downloaded from the Modrinth CDN has SHA-512 `92c4ba47...0593` and SHA-1 `2b8b30f84a182f3f54f5e72410bbb49ec36f1323`. Both match the values Modrinth reports (Measured: `sha512sum` and `sha1sum` of the downloaded file, with the API values).
- Loader and range as `mods.toml` reads it (Measured by reading the jar):
  - `loaderVersion = "[47,)"`, `modLoader = "javafml"`.
  - `minecraft` `[1.20.1,1.21)`, `forge` `[47,)`, `xaeroworldmap` `[1.39.0,)` ordering AFTER.
  - Class file major version 61 (Java 17), which Forge 47 runs.
  - The jar is a Forge build. It has no `fabric.mod.json` or `quilt.mod.json` (the file list).
- Loads on Forge 1.20.1: yes by its metadata (Measured by reading). Not loaded in the game.
- Jar size 265,638 bytes (Measured).

## 3. Downloads and future

- Downloads: 3,444 on Modrinth, all of it on the one file (Measured by API on 2026-12-07). CurseForge: no count (not found).
- Last release: 2026-01-18 (version 0.0.1). Last commit: `aa47455`, 2026-01-18 06:09 +04:00 ("update mod meta and bump version to 0.0.1") (Measured by `git log` of the clone). The GitHub page shows "13 Commits" on `main` (Claimed, WebFetch of the page; the clone is shallow and holds one commit).
- Modrinth lists `status: approved`, `updated` 2026-01-18 (Measured by API). That is about 10 months without a release at the date of this profile.
- Repository, from the page read through WebFetch (Claimed, not checked through the API): 6 stars, 4 forks, 1 watcher, 1 open issue, Releases section empty.
- Issues: 1 open, #3, "`SyncedChunkApplier` blocks main render thread causing severe client-side lag", opened 2026-02-17 by DJshelfmushroom. The body says on Forge 1.20.1, Mod 0.0.1, macOS on Apple Silicon, that `SyncedChunkApplier.applyChunk` and `ChunkSerializer.deserialize` run on the client tick and cost about 90% of client tick time in a spark profile of the reporter (12,624 ms of 13,968 ms). The page shows no comment and no maintainer answer (Claimed, WebFetch, paraphrased). The reproduction was not done. The code path is confirmed: `ClientSyncManager` and `SyncedChunkApplier.applyChunk` run from the client tick (Measured by reading).
- Direction the author states (Claimed, Modrinth description and the page): "Designed for SMPs"; the Modrinth page warns that the mod is in alpha: "make backups before use!" (WebFetch summary of the Modrinth page; the exact wording is quoted by the summary, not read from the HTML).
- The repo's `AGENTS.md` (Measured by reading): a coding guide for agents, no roadmap.

## 4. Function

- Description (Claimed, Modrinth): "Synchronizes world map data between players with Xaero's World Map." The GitHub description: "Adds synchronization between players using Xaero's World Map. Designed for SMPs."
- What the code does (Measured by reading the source at `v0.0.1`, no run):
  - Client: `MapWriterMixin` hooks `MapWriter.writeChunk` after `MapTile.setLoaded(Z)V`. It fires for the surface layer only (`layerToWrite == SURFACE_LAYER`, `Integer.MAX_VALUE`) and for a dimension that the dimension filter allows. Each explored tile is queued for upload to the server (`ChunkExplorationCallback` to `ClientSyncManager.onChunkExplored`). An explored tile is a chunk Xaero wrote into its map, which is any chunk loaded near the player, not only one walked on (inference from where the hook sits).
  - Client: `MapSaveLoadMixin` injects after `MapSaveLoad.loadRegion` returns true and calls `SyncedChunkApplier.applyToRegion`, which writes the cached server chunks into Xaero's region data. A chunk the player updated less than 90 s ago is skipped (`RECENT_UPDATE_THRESHOLD_MS`).
  - Server: `ServerSyncManager` keeps a registry of every uploaded chunk (timestamp, contributor). It sends the registry to each joining player in batches (default 50 entries, 3 packets per second), and it sends chunk data on request. Each chunk is one file `WORLD/.xaerosync/<dimension>/<x>_<z>.bin` (`ServerSyncStorage`, header of 28 bytes plus the data).
  - Client cache: `.minecraft/xaerosync-cache/<worldId>/<dimension>/<regionX>_<regionZ>/<localX>_<localZ>.bin` (Measured: the path in the class comment of `SyncedChunkCache`).
  - Upload check on the server: dimension filter, size limit (`maxChunkDataSize`), rate limit (per player), a minimum interval per chunk (`minUpdateIntervalMinutes`, default 5). Read by code, not run.
  - Admin command `/xaerosync` requires OP level 2 (`status`, `stats`, `info`, `chunk`, `delete`); client command `/xaerosync client` (status, queue, config). These are commands, not keys.
- Category: map data sharing (a server-side and client-side sync for Xaero's World Map). Claimed as "utility" (Modrinth categories).
- What it does not do (Measured by reading):
  - No server-side check of what a requesting player has explored: `handleChunkRequest` queues any chunk in the registry for a dimension that passes the filter. A joining client downloads every chunk whose server timestamp is newer than its local one (`ClientSyncManager`, `needsDownload`, with `autoDownload` on). In practice a new player receives the map that other players explored, including chunks the player never loaded.
  - Only the surface layer is synced. Caves and other layers are not (`SURFACE_LAYER` check).
  - No per-team or per-area permissions, no claim or party check.
  - It is for dedicated servers and for LAN with 2 or more players (`shouldSyncBeActive`): an integrated server with one player does not sync.
  - The Mixin does not change Xaero's rendering (no GUI hook). Its `MapPixelAccessor` reads and writes `light` and `glowing` on Xaero's `MapPixel`.
- Where the description and the source disagree: the description says "synchronizes ... between players"; the source also has a registry that is sent to every player on join, with no exploration gate (the sentence above). The jar's displayName has a typo. The GitHub page says "Designed for SMPs"; the source has no SMP-only gate except the LAN rule above.
- Hardcore fairness (facts only): the sync shares what each player has mapped, to all players of the server, when `autoUpload` and `autoDownload` are on (both default true, below). A hardcore server with the mod therefore gives every player the terrain that the other players have mapped, in the dimensions the filter allows (all, by default).

## 5. Defaults

Server config (`Config.SERVER_SPEC`, registered as `ModConfig.Type.COMMON`, Measured by reading `XaeroSync.java`):
- `syncEnabled` = true (feature on by default).
- `maxUploadPerSecond` = 10 (range 1 to 100), `maxDownloadPerSecond` = 10 (1 to 100).
- `registryBatchSize` = 50 (1 to 500), `registryPacketsPerSecond` = 3 (1 to 20).
- `maxChunkDataSize` = 65536 bytes (1024 to 1048576).
- `minUpdateIntervalMinutes` = 5 (1 to 60).
- `dimensionWhitelist` = empty (all dimensions allowed), `dimensionBlacklist` = empty.

Client config (`Config.CLIENT_SPEC`, `ModConfig.Type.CLIENT`):
- `autoUpload` = true, `autoDownload` = true (feature on by default).
- `maxUploadPerSecond` = 10, `maxDownloadPerSecond` = 10 (1 to 100). The client rate is reduced to the lower of the client and server value after the server's config packet (`handleSyncConfig`).

Where the files land (inference from the Forge naming for the config type, not run): `config/xaeromapsync-common.toml` (server values, COMMON type) and `config/xaeromapsync-client.toml` (client values). The server's COMMON file is in `config/`, not `serverconfig/`, so the pack's per-world `defaultconfigs/` rule does not apply to it (inference). No file is in the pack.

Default key bindings: none. The source has no `KeyMapping`, `KeyBinding`, `registerKeyBinding` or key registration (grep of the whole source, Measured). So the key rule of `.claude/refs/notes.md` line 11 is not affected: nothing to bind, nothing to unbind.

## 6. Dependencies and side

Required mods (`mods.toml`, Measured by reading the jar; Modrinth lists the same, Claimed):

| Dependency | Range in `mods.toml` | Mandatory | Installed in the pack | In range |
| --- | --- | --- | --- | --- |
| `forge` | `[47,)` | yes | Forge 47.4.28 | yes |
| `minecraft` | `[1.20.1,1.21)` | yes | 1.20.1 | yes |
| `xaeroworldmap` (Xaero's World Map) | `[1.39.0,)`, ordering AFTER | yes, side BOTH | 1.47.0 (`xaeros-world-map`, side both) | yes |

- No other mod is required (no Cloth Config, Kotlin, YACL, xaerolib).
- Side: the jar has code for both sides. The client parts are the Mixins (listed as `client` in `xaeromapsync.mixins.json`) and `ClientModEvents` (`Dist.CLIENT`). The server part is `ServerSyncManager`, the storage and the packets, which import no `xaero.*` class and no `net.minecraft.client` class (Measured by grep of the source). Modrinth: client required, server required (Claimed). The author's `mods.toml` lists side BOTH for each dependency (Measured).
- Recommended `side` in the metafile for ohm: `both` (the server stores and sends the chunks; the client hooks Xaero). Installing it on the client only would leave the server without storage; installing it on the server only would leave the client without the hooks (inference from the code paths).
- Protocol: the network channel `xaeromapsync:network` uses version "1" for both sides (`PROTOCOL = "1"`, Measured). A client without the mod against a server with it: not checked (Forge's optional-channel rule not read here; inference: it is refused, since the channel is not marked optional).
- Xaero's World Map on the server: the mod declares it mandatory on both sides, so the server must have the World Map jar too (Measured: `mods.toml`). The pack's `xaeros-world-map` is `side = "both"`, so that holds.

## 7. Conflicts with the installed mods

- Mods with the same function among the installed ones: none. Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0 do not sync map data (installed-index check of the names, and the jar names of the two). No installed jar in `installed/` has a `xaeromapsync` or "sync" map function by name (inference from the names; not a full read of 196 jars).
- Options the installed mods already ship: none of the sync function. Xaero's World Map has its own options, not compared here.
- Mixin scan of this jar against `installed-mixins.tsv` (run: `mixin_scan.py` on the candidate jar, then `mixin_overlap.py`, Measured):
  - The candidate jar has 9 Mixin rows from 1 jar (`mixin.tsv`):
    - `net.fivew14.xaerosync.mixin.MapSaveLoadMixin` on `xaero.map.file.MapSaveLoad`: `Inject loadRegion RETURN`.
    - `net.fivew14.xaerosync.mixin.MapWriterMixin` on `xaero.map.MapWriter`: `Inject writeChunk INVOKE Lxaero/map/region/MapTile;setLoaded(Z)V`.
    - `net.fivew14.xaerosync.mixin.accessor.MapPixelAccessor` on `xaero.map.region.MapPixel`: 4 accessors (`light` get and set, `glowing` get and set).
  - Overlap with the installed index (`installed-mixins.tsv`, 196 jars, of which 151 carry Mixin rows, 11,274 rows): **0 hard conflicts** (no `@Redirect`, `@ModifyConstant` or `@Overwrite` on a method that another installed jar hooks). The three target classes `xaero.map.MapWriter`, `xaero.map.file.MapSaveLoad` and `xaero.map.region.MapPixel` have no row from any installed jar. The installed hooks on `GuiMap` (Combined Arms, Create, Jtrans) are on another class and are not touched by this jar. The index compares names as written: a class of an installed mod with a different spelling would not be seen (not checked).
  - The hooks are all in Xaero's World Map, which is the mod's own dependency and is installed (so this is not a conflict with another mod, but it is the dependency whose signatures are in question in the Top section).
- Xaero's World Map 1.47.0 signature check (javap of the installed jar, Measured): see the Top section (the `loadRegion` parameter types differ; the `writeChunk` parameter list is one longer).
- Config files: no file of this mod is in `modpacks/ohm/config/` or `defaultconfigs/` (the pack does not ship one).

## 8. Issues

- Compatibility: the `loadRegion` and `writeChunk` signatures against Xaero's World Map 1.47.0 (Top section; inference, unverified). Issue tracker: no issue about this; the repo has no issue about a Xaero version (Claimed, the one open issue is #3).
- Bugs: no confirmed one beyond #3 (open, reported on macOS, not reproduced by me).
- Heavy: #3 "SyncedChunkApplier blocks main render thread causing severe client-side lag" (https://github.com/5w14/xaeros-world-map-synchronized/issues/3), open since 2026-02-17, reported as about 90% of client tick time in one spark profile (Claimed, reporter's data). Code path confirmed (Measured by reading: chunk decode and apply run in the client tick, `ClientSyncManager.onTick` and `SyncedChunkApplier.processPendingChunks`). The server side: `ServerSyncManager.onTick` reads chunk files from disk on the server tick (`sendChunkData` → `storage.readChunk`), which is synchronous (Measured by reading; the cost not measured).
- Heavy (server disk): no pruning of `.xaerosync` in the code path that I read; `delete` is a manual command only (Measured by reading, the storage class; inference that the folder grows with the explored area).
- Complicated: the server stores every uploaded chunk and sends the registry to every joining player, in batches of 50 at 3 packets per second by default (Measured by reading).
- Game balance (hardcore): the sharing of explored terrain between players, with no exploration gate on download, is the issue for a hardcore pack (see section 4; facts only, not a verdict).
- Maturity: alpha, version 0.0.1, one author, last update 2026-01-18, one open issue with no visible reply (Claimed for the reply; Measured for dates and version).

## 9. Checks

`Func` ✓ (source read at `v0.0.1` and the jar; not run) · `Future` ~ (no release or commit since 2026-01-18, 1 open issue with no reply shown; the page read is Claimed) · `DL` ~ (MR 3,444 measured; CF not found) · `Build` ~ (Forge 1.20.1 metadata and dependency ranges OK; Mixin signatures against installed Xaero 1.47.0 differ, not run) · `Conf` ✓ (196 installed jars indexed, 151 with Mixin rows, 0 hard conflicts; the Xaero's World Map class names checked by javap)

## 10. Not checked

- The game: no run, no launch, no server start. The Mixin behaviour of the `loadRegion` and `writeChunk` signatures against 1.47.0 is inference until a launch with the jar. A launch test with this jar in an instance would settle it (the procedure is in `docs/benchmark.md`, not run here).
- CurseForge: no project found (404 for the guessed page, no result in the search). No CF count.
- GitHub: the API returned 403 for the repo in this session. The README is not in the repository (`git ls-files` shows only `AGENTS.md` among the `.md` files), so the README text was not read; the Modrinth description was read through WebFetch (summary). Issues beyond #3 and the full issue list were not read through the API; WebFetch showed one open issue and no closed one.
- Xaero's World Map versions 1.39.x to 1.46.x: the signatures of the hooked methods there were not read, so it is not known which version the author built against.
- Forge's behaviour for a client without the mod on a server with it (channel check): not read.
- Cost in numbers: the size of the `.xaerosync` folder per explored area, the size of one chunk payload, the network volume per player, and the server tick time were not measured.
- Issue #3: not reproduced; the spark profile link was not opened.
- The author's claim "Designed for SMPs" and the "alpha" warning: read through the WebFetch summary of the Modrinth and GitHub pages, not from the HTML source.
- Keys: none in the source, nothing measured in a game client.
- The `xaeromapsync-common.toml` and `xaeromapsync-client.toml` names: inferred from the Forge naming for the config types, not seen in a run.
