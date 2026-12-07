# Profile: Load My Chunks (`load-my-chunks`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Facts only: no ranking, no recommendation.
Work directory (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/load-my-chunks/` (jar, clone, Mixin scan).

Status at the top: the jar loads by its metadata (`mods.toml`, Forge and Architectury ranges met). No stopper proven. One open risk that needs a launch test without C2ME (see Conflicts, "C2ME Mixins").

Labels: **Measured** (a count or value taken from an API, a hash, a tool run), **Measured by reading** (read in the jar or the source), **Claimed** (the author's text or a listing), **inference** (my reasoning, not run).

## 1. Identity

- Name: Load My Chunks. Slug: `load-my-chunks`. Kind: mod (Forge 1.20.1 build; `javafml`).
- Modrinth: https://modrinth.com/mod/load-my-chunks (project id `OtbeKtn3`). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/load-my-chunks (project 1024152). Measured (API).
- Repository: https://github.com/Drathonix/LoadMyChunks, MIT (Modrinth license field). The default branch is `stonecutter`, a multi-version branch; the 1.20.1 Forge tree is `versions/1.20.1-forge`. Measured (clone).
- Author: Drathonix (CurseForge authors; Modrinth team `r3eSv0yV`). Measured.
- Official site: none found. Modrinth links: wiki https://github.com/Drathonix/LoadMyChunks/wiki, issues https://github.com/Drathonix/LoadMyChunks/issues, Discord https://discord.gg/sBRwWXmaXG. Claimed (the listing); the wiki was not read.

## 2. Release

- Newest 1.20.1 Forge file: version `1.2.5.1`, file `loadmychunks-1.2.5.1+1.20.1+forge.jar`, published 2026-07-15 (Modrinth 21:23:24 UTC, CurseForge file 8440367 at 21:23:24). Release type `release`. Measured (API).
- Hash: sha1 `ef4a45ec16ff69f3bc7b179452de54ba446c7801`, matches the Modrinth sha1 (computed on the downloaded jar). Modrinth version id `WkEOWLrP`. Measured.
- Source commit of 1.2.5.1: `f207414` (2026-07-15, "1.2.5.1 - Rewrote some bad performance logging code and redid dimension unload prevention"). Measured (git). The clone is at the branch tip `66d3fd0` (2026-08-11); the 1.2.5.1 tree was checked out for the source reading.
- Loader and ranges, as `META-INF/mods.toml` reads in the jar: `modLoader="javafml"`, `loaderVersion="[-47,)"`, mod `loadmychunks` version `1.2.5.1`. Measured by reading. Not a Fabric-only jar (no `fabric.mod.json`; the listing's Forge tag is right).
- Dependencies in `mods.toml`: `minecraft [1.20.1,)` mandatory, `forge [47.2.32,)` mandatory (the pack has 47.4.28), `architectury [9.2.14,)` mandatory (installed 9.2.14), `computercraft [1.111.0,)` optional, `c2me [0,)` optional. Every entry has `side="BOTH"`. Measured by reading.
- Jar content: `mixins.loadmychunks.json` (common; `required: true`), `mixins.forge.loadmychunks.json` (Forge; `MixinTicket`), a client block with `client.MixinRangeSelectItemModelProperties`, and `META-INF/jars/persist-1.4.8.jar` as Jar-in-Jar (`com.vicious:persist`, used for the config). The Jar-in-Jar library is not a separate mod. Measured by reading.
- The jar also contains a NeoForge Mixin config and a `neoforge` Mixin; Forge does not read them (inference from the file names). Measured by reading.
- Modrinth lists `client_side: required` and `server_side: required` (listing, Claimed). The jar sets no `clientSideOnly`, so the jar says both.

## 3. Downloads and future

- Downloads: Modrinth 49,979 (project total, counted 2026-12-07). CurseForge 278,501 (project `downloadCount`, counted 2026-12-07). Measured (APIs).
- Last release: 1.2.5.1 on 2026-07-15. Before it: 1.2.5 (2026-07-11), 1.2.2 (2026-01-27), 1.2.1 (2025-10-20), 1.2.0 (2025-10-01). Measured (APIs).
- Last commit on the default branch: 2026-08-11, "+1 to range in chat message" (`stonecutter`). Measured (clone). This is the date the Modrinth last-commit badge would show, if the badge uses the default branch.
- Repository stars and the repository API: `gh api` returns HTTP 403 for this repository in this session ("GitHub access to this repository is not enabled"). Not read.
- Issues: the issue list page was read through WebFetch (a summary, not the raw page). Seven open issues are listed: #43 (2026-04-23, Fabric only, Sable/Create Aeronautics: block entities do not tick), #40 (2026-01-28, feature: a random-ticking level), #39 (2026-01-28, a config typo `permanent_entity_ticking` that crashes), #37 (2025-09-23, overticking when a block entity is created), #36 (2025-09-23, feature: disable chunk loading in a chunk), #31 (2025-04-04, updating to 1.2.0 leaves old chunks permanently forced), #21 (2024-07-24, mega-issue: multithreading and async incompatibility). The closed list was not visible in the summary. Claimed (fetched summary).
- Author's stated direction: the changelog's last entry is 1.2.5.1 ("actually fixes the dimension unloading issue"). The CHANGELOG notes "Support dropped for 1.16.5 Forge" and says a future NeoForge 1.21.2+ update may break it. No roadmap for 1.20.1. Measured by reading (CHANGELOG.md, at `f207414`).

## 4. Function

**Category**: chunk keeping (runtime, server side). The CurseForge category list says Technology, Server Utility and Performance (Claimed, listing). The Performance tag does not match the function: it does not make chunks load or generate faster.

**Layer**: vanilla chunk tickets (the `DistanceManager` ticket system) and the per-chunk tick loops of block entities and entities. It does not act on world generation, chunk I/O or chunk sending.

**What it does** (Measured by reading, source at `f207414`):
- A placed block (`loadmychunks:chunk_loader`, recipe: tickometer, dimensional locator, player spoofer, obsidian) forces its chunks with tickets. The tickets have two types: `lmc_forced` (block ticking, level 32) and `lmc_entity` (entity ticking, level 31) (`common/system/control/ChunkForcer.java`). Chunks stay loaded with no player near them.
- The default level of a placed loader is `loadmychunks:ticking` (block ticking, `placedChunkLoaderDefaultLevel`). Entity ticking needs the Lifeforce Broadcaster item (changelog 1.2.0; its recipe uses an ender pearl and a clock).
- Overtick protection: each managed chunk times its block entity and entity ticks with `System.currentTimeMillis()` (`Timings.java`, `CombinedTimings`). If one chunk takes longer than `msPerChunk` (default 5 ms), the loader shuts off for `delayBeforeReload` (default 300 s), then comes back with a `reloadGracePeriod` of 5 s (`ChunkDataModule.startShutoff`, `ChunkDataManager` shutoff loop). So the mod turns its own loaders off under heavy load. It is a limiter, not a speed-up.
- Extensions: `chunk_loader_extension` raises the range of a loader, up to `maximumRangeExtensions` (default 1).
- Tickometer, Lagometer, Chunkometer: items that show the tick load of chunks to a player (the lag figure is sent to the client in a packet, `LagReadingRequest`/`LagReadingPacket`).
- Admin command `/loadmychunks` (`forceload`, `unforceload`, `config`, `reload`), registered with `Brigadier.admin`. Not read in full.
- Unused parts of the item set: the player spoofer has no code beyond its tooltip; it appears only in the chunk loader recipe (grep of the source). Its name suggests a fake player, but no code path does that (inference from the grep).

**What it does not do**:
- No chunk generation, no change of the generator, noise, structures or biomes (no Mixin on the generator; Measured by the Mixin scan).
- No chunk I/O change: no Mixin on `ChunkSerializer` or `IOWorker`. The Forge Mixin on `ChunkHolder` exists only as a commented-out block in the source (`MixinChunkHolder.java`; the jar's class has no hook, scan row `CLASS` only).
- No chunk sending change: no hook on `ChunkMap.playerLoadedChunk` or the chunk tracking. The only `ChunkMap` hook is a RETURN inject on the constructor that captures the `DistanceManager` (`MixinChunkMap`).
- No view-distance or player-ticket change; no pregeneration; no LOD; no new thread or executor (grep of the source found none).

**Behaviour that applies with no loader placed** (Measured by reading, the server side; the client side is unchanged):
- `Level.tickBlockEntities`: a Redirect on the `List.iterator()` call returns an empty iterator in every server level, and the block entities are ticked chunk by chunk through the chunk map (`MixinLevel.tickChunkWise`).
- `ServerLevel.tick`: a Redirect on `EntityTickList.forEach` ticks entities chunk by chunk in every level that uses a `ServerChunkCache` (`MixinServerLevel.lmcEntitiesTickChunkwiseOverride`). The order of entity ticks changes; the effect on results was not measured (inference).
- `ServerLevel.tick`: a Redirect on the `List.isEmpty()` call (ordinal 0) returns `isEmpty() && ChunkDataManager.shouldTimeoutLevels(level)`. This decides when an empty dimension may be unloaded. `shouldTimeoutLevels` is true only when every loader of the level allows it (`ChunkDataManager` line 213). Fixes #41 and #45 (changelog 1.2.5).
- `LevelChunk` block entity maps: Redirects on `Map.remove` and `Map.compute` (`removeBlockEntity`, `updateBlockEntityTicker`) and Injects on `getBlockEntity`, `clearAllBlockEntities` and `setBlockEntity` queue the tickers of each chunk.
- `DistanceManager.addTicket` and `removeTicket` (TAIL): act only on the two LMC ticket types.

**Fast-travel case** (point 5 of the brief):
- No help when a player moves fast (vehicles, flight, teleport). The chunks a player needs come from vanilla's player tickets and vanilla's chunk sending, and LMC changes neither (see "does not do" above). Measured by reading.
- A loader can keep chunks in memory after the player has gone, so a chunk inside a loader's area is not unloaded and re-read when the player comes back (inference from the ticket levels; not measured).
- The overtick shutoff works against that: a loader whose chunks take more than 5 ms per chunk to tick is shut off for 300 s, and its chunks unload (`startShutoff`). In a heavy base this removes the benefit exactly where it is needed (inference).
- No effect on the arrival of chunks that have not been generated or sent yet. The mod does not touch the generator or the send queue.

**Fit with the existing chunk stack** (Distant Horizons 3.3.3, Turbo 1.6.0, Fast Noise): not the same layer. LMC keeps server chunks loaded and ticking; Distant Horizons draws LODs and Turbo draws the ring from noise (roles from `.claude/refs/notes.md` and the brief). No Mixin row of LMC meets a Distant Horizons or Turbo Mixin on the same call (section 7). Whether the kept chunks change what Distant Horizons reads was not checked (inference).

**Description against source**: the mods.toml text "An advanced chunk loader that temporarily shuts off after it has overstayed its welcome. Chunks that take excess time to tick will not be loaded." matches the overtick code. The listing's "A Server Friendly Chunk Loading Mod" (Claimed) says nothing about speed. The source does not claim a speed gain.

## 5. Defaults

Config file: `config/loadmychunks.json5` (JSON5, written by the mod through Persist). Measured by reading the `@Save` defaults; the file the mod writes at first start was not seen (inference: the mod creates it at init, the same way the Chloride and Oculus files are created, see `.claude/refs/notes.md` rule text in CLAUDE.md).

| Key | Default | Note |
| --- | --- | --- |
| `msPerChunk` | 5 | ms per chunk before overtick shutoff |
| `delayBeforeReload` | 300 | s the shut-off loader waits |
| `reloadGracePeriod` | 5 | s before a reloaded chunk is timed |
| `placedChunkLoaderDefaultLevel` | `loadmychunks:ticking` | block ticking, no entity ticking |
| `lagometerNeedsChunkOwnership` | false | any player can read chunk lag (see Function, fairness) |
| `zeroContent` | false | true skips item and block registration (clients then need no mod) |
| `maximumRangeExtensions` | 1 | 0 to 10 |
| `cost.enabled` | false | ender pearl consumption off |
| `cost.timeSecondsGained` | 14400 | 4 h per item when the cost is on |
| `limitSettings.enabledForPlayers` / `enabledForEnvironment` | false / false | no chunk cap |
| `limitSettings.limit` | 63 | cap when a limit is on |
| `cct.*` | Computer integration on | ComputerCraft is not installed |
| `useDebugLogging` | false | |

- Main feature on by default: yes. A placed loader forces its chunks at block-ticking level with no cost and no cap. Nothing is loaded in a new world until a player places a loader.
- Key bindings: none. The source has no `KeyMapping`, `registerKey` or keybind code (grep, Measured by reading). The key rule (`.claude/refs/notes.md` line 11) does not apply.
- Shipping: a shipped value must go in `config/` (enforced or gameplay) because the mod writes the file itself at init (CLAUDE.md rule on `extra/config` and mods that create their file first). Nothing is shipped now.

## 6. Dependencies and side

| Requirement | Source | Installed | In range | Side |
| --- | --- | --- | --- | --- |
| Minecraft `[1.20.1,)` | mandatory | 1.20.1 | yes | |
| Forge `[47.2.32,)` | mandatory | 47.4.28 | yes | |
| Architectury API `[9.2.14,)` | mandatory | 9.2.14 (`architectury-api.pw.toml`, `side = "both"`) | yes | both |
| ComputerCraft `[1.111.0,)` | optional | no | n/a | |
| C2ME `[0,)` | optional | no (the Modrinth file lists the C2ME Forge alpha `yE4MbG65` as optional; CurseForge lists C2ME Forge `533097`) | n/a | |
| Persist 1.4.8 | Jar-in-Jar | inside the jar | yes | |

- Side: both. No `clientSideOnly` in `mods.toml`; the content (blocks, items, block entities) and the lag packet run on both sides; the client part is one Mixin (`MixinRangeSelectItemModelProperties`) and the client class `LoadMyChunksClient`. Measured by reading. For `packwiz`: `side = "both"` (no client-only flag).
- New libraries needed: none beyond Architectury, which is installed. Cupboard and Carbon Config are not needed (they belong to other candidates in this topic).
- Removing Architectury would break this mod: it is a mandatory dependency.

## 7. Conflicts with the installed mods

**Same function among installed mods**: none installed. No installed mod keeps chunks loaded (inference from the mod list in `.claude/refs/list.md`; not re-read for this profile). ModernFix `mixin.perf.remove_spawn_chunks` (`.claude/refs/settings.md` line 287) is a different thing (spawn-chunk removal). Options the installed mods already ship: none found for chunk keeping. No LMC key exists in `modpacks/ohm/config/` (no file).

**Mixin scan** (`mixin_scan.py` on the jar, 49 rows from 1 jar; then `mixin_overlap.py` against `installed-mixins.tsv`):
- Installed jars in the index with Mixin rows: 151 (the index holds 11,275 rows; 196 jars are installed, 45 have no Mixin rows).
- Hard conflicts (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method): **0**. `mixin_overlap.py` printed no rows.
- Soft overlaps (the same method, not the same call), read by hand from the index:
  - `Level.tickBlockEntities`: LMC Redirects the `List.iterator()` call. Data Anchor (`data-anchor/Data_Anchor-forge-1.20.1-1.0.0.24.jar`, class `dev.corgitaco.dataanchor.mixin.LevelMixin`) has three rows: a RETURN inject, an INVOKE inject on `TickingBlockEntity.tick()V` (`dataAnchor$onTickBlockEntitiesEnd`), and a client inject. The INVOKE inject sits in the loop that LMC's Redirect empties in every server level. Inference: `dataAnchor$onTickBlockEntitiesEnd` does not run while LMC is loaded; the RETURN inject does. Not run. Data Anchor is a dependency of Enhanced Celestials 2 (`.claude/refs/notes.md`, Enhanced Celestials 2 entry).
  - `ServerLevel.tick`: LMC Redirects `EntityTickList.forEach` and `List.isEmpty` (ordinal 0). Ad Astra injects `tick` at a `setDayTime` call. Different calls; no hard conflict (scan).
  - `LevelChunk` block entity maps: LMC Injects and Redirects on `getBlockEntity`, `removeBlockEntity`, `updateBlockEntityTicker` and `setBlockEntity`. AsyncParticles (`getBlockEntity`), Create 6.0.8 (`setBlockEntity`), Harium and Corgilib (`LevelChunk` constructors and `setBlockEntity`) also hook these methods. No shared call (scan).
  - `ChunkMap`: LMC injects the constructor only. Installed hooks on `ChunkMap` (AE2, AllTheLeaks, Data Anchor, Steam 'n' Rails, Distant Horizons `save`, ModernFix, Harium `Overwrite` of `m_140184_`) are on other methods. No overlap of the Mixin methods (scan).
  - `DistanceManager`: no installed Mixin row. No overlap.
  - `Ticket` (Forge only, `MixinTicket.isForceTicks`): no installed row.
- Overwrite: LMC's only `@Overwrite` is in `cct/MixinTurtleMoveCommand` (ComputerCraft's `TurtleMoveCommand`, not installed).
- Conflicts on other mods' classes that the candidate depends on: `ServerLevel.tick`, `Level.tickBlockEntities` and the `LevelChunk` block entity maps are the classes the candidate's function depends on. The overlaps above are the ones to read by hand; none is a hard conflict by the rule.

**C2ME Mixins (open risk, not run)**: the 1.20.1 build compiles the C2ME Mixins (`c2me.MixinNoTickSystem`, `c2me.MixinNormalTicketDistanceMap`) with C2ME's classes as targets (`com.ishland.c2me.notickvd.common.NoTickSystem` and `NormalTicketDistanceMap`). Measured by reading: the jar's class files have these `@Mixin` targets, and `build.gradle.kts` in `versions/1.20.1-forge/gradle.properties` sets `deps.api.c2me=h9trYS7V` (C2ME as an API source). Both Mixins are listed in the common config, which is `required: true`, and the jar has no `IMixinConfigPlugin` that would skip them (grep of the jar: none). C2ME is not installed here. Inference: Mixin may fail the config when a target class is absent, so the game could fail at launch without C2ME. This is not run, and the author's own tests may cover a setup without C2ME. A launch test in a scratch instance without C2ME is needed before any add.

**Worldgen mods** (Twilight Forest, Deeper and Darker, Aether, and the others in `modpacks/ohm/mods/`): LMC does not hook the generator, so no Mixin overlap with them. Thread safety: LMC has no thread of its own; its maps are synchronized on the server thread (`ChunkDataManager`, `synchronized`). The open author issue #21 (multithreading and async incompatibility, 2024-07-24) is the author's own list of such problems, not tested here.

**Shader and render mods** (Distant Horizons, Embeddium, Oculus): no Mixin row of LMC is in the client code path except `MixinRangeSelectItemModelProperties` (an item model property). No overlap with the render Mixins in the index (scan).

## 8. Issues

- **Compatibility**: C2ME (changelog 1.2.0, "possible problems": performance with C2ME may be worse; fixed a C2ME deadlock, #30). Issue #21 (open, multithreading and async incompatibility mega-issue). Issue #43 (open, Fabric only, Sable/Create Aeronautics: block entities do not tick; not a Forge 1.20.1 issue, claimed by the title). Changelog 1.2.3 is a Neoforge 1.21.1 fix.
- **Conflicting**: #31 (open): updating from a version older than 1.2.0 leaves chunks permanently forced; the changelog of 1.2.2 says to read #31 before updating an old world. Measured by reading (CHANGELOG) and the issue title.
- **Bugs**: #39 (open): a typo in the config comment (`permanent_entity_ticking`) crashes. #37 (open): overticking happens when a block entity is created. #31 (open, above). Fixed in the changelog: #38 (1.2.2, entity ticking after reload), #33 (1.2.1, turtle reload), #41 and #45 (1.2.5, dimension unloading), #32, #35, #24 (1.2.0 mixin conflicts with Sinytra Connector).
- **Heavy**: the mod keeps loaded chunks ticking; its own limiter (5 ms per chunk) is the protection. No measured cost in the sources or the issues. Not measured here.
- **Complicated**: several knobs (overtick timing, shutoff, grace, ticket levels, lagometer ownership, cost, limits). Feature requests #36 and #40 (not negatives in the tracker, listed for the record).
- **Game balance** (hardcore): loaders are free by default (`cost.enabled` false, no cap), so a base can run with no player near. The lagometer reveals chunk lag to any player by default (`lagometerNeedsChunkOwnership` false, the mod's own comment calls it xray for bases on PvP servers). See the fairness points in section 4.

## 9. Checks

`Func ✓` (source read at `f207414`, Mixin scan of the jar, function and fast-travel answered) · `Future ~` (last release and last commit by API and clone; the repository API is blocked, issues from a fetched summary, closed list not seen) · `DL MR+CF ✓` (Modrinth 49,979 and CurseForge 278,501, both 2026-12-07) · `Build ~` (mods.toml and Forge and Architectury ranges met, jar hash matched; the C2ME Mixin targets are not run) · `Conf ✓` (151 of 196 installed jars with Mixin rows scanned; 0 hard conflicts; 3 soft overlaps read by hand, one of them Data Anchor).

## 10. Not checked

- Launch: not run in a game or a scratch instance. The C2ME Mixin behaviour with C2ME absent is not known (section 7).
- Repository API (`gh api`): HTTP 403 in this session. Stars, open issue count and the wiki were not read. The closed issues were not seen (the WebFetch summary listed open issues only).
- Config file as written by the mod at first start (only the `@Save` defaults were read).
- Measured cost: no timing, memory or thread test. The overtick and fast-travel effects are from the code, not measured.
- Redundancy with Distant Horizons 3.3.3 and Turbo 1.6.0: their source was not read for this profile (roles from the notes only).
- The admin command permission level (`Brigadier.admin`) and the full command tree: not read.
- Whether the kept chunks change what Distant Horizons reads: not checked.
- The Modrinth 1.2.5.1 dependency list maps C2ME to the alpha C2MEF (`yE4MbG65`) and ComputerCraft to `r7tyeVvQ`: both optional; not installed, not checked for their own conflicts (they belong to other candidates).
