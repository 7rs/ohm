# Profile: Chunky (chunky-pregenerator-forge)

Topic `chunk-loading`. Facts only; the comparison is the researcher's. Evidence folder for this run: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunky-profile/` (jar, Mixin scan) and `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunky-src/Chunky/` (shallow clone of master), `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/dh-src/distant-horizons/` (shallow clone of DH tag 3.3.3).

**Stopper:** none. The newest Forge 1.20.1 file loads on Forge 1.20.1 (`mods.toml` ranges match). It is stale: no Forge 1.20.1 release since 2024-05-06.

## 1. Identity

- Name: Chunky (`Chunky (Forge/NeoForge)` on CurseForge).
- Slug: `chunky-pregenerator-forge` (metafile name, from `candidates.md`).
- Kind: mod (server-side admin tool, Forge 1.20.1 build).
- Modrinth: https://modrinth.com/mod/chunky (project id `fALzjamp`, slug `chunky`), Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunky-pregenerator-forge (project 485681), Measured (API).
- Repository: https://github.com/pop4959/Chunky (GPL-3.0-only, Modrinth license field), Measured (API).
- Issue tracker: https://github.com/pop4959/Chunky/issues (Modrinth and CurseForge `issuesUrl`), Measured (API).
- Wiki: https://github.com/pop4959/Chunky/wiki (Modrinth `wiki_url`, CurseForge `wikiUrl`), Measured (API). Shapes and patterns pages are linked from the Modrinth description (wiki), not read.
- Official site: none found (Modrinth Discord `https://discord.gg/ZwVJukcNQG` is a community link, not a site).
- Author: pop4959 (`mods.toml` `authors`), Measured by reading.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: version `1.3.146`, file `Chunky-1.3.146.jar` (name from `candidates.md`; the local copy is `chunky.jar`), Measured (Modrinth API and CurseForge API both list it as the only newest 1.20.1 Forge file).
- Date: 2024-05-06 (Modrinth `date_published` 2024-05-06T07:28:42Z; CurseForge `fileDate` 2024-05-06), Measured.
- Release type: release (both sites), Measured.
- Hash: sha1 `0b782d12b4ac3b03a94c28f32e9b2d5587d1dd50` (computed locally on the Modrinth download: 341,451 bytes). The CurseForge file hash is the same sha1, Measured. Sha512 not computed.
- Loader and range, from `META-INF/mods.toml` in the jar, Measured by reading: `modLoader="javafml"`, `loaderVersion="[38,)"`, Forge `[46,)` mandatory, Minecraft `[1.20,1.21)` mandatory, `side="BOTH"` on the two dependencies (forge, minecraft); the mod entry has no side key. The pack has Forge 47.4.28 and Minecraft 1.20.1: in range.
- Loads on Forge 1.20.1: yes by the declared ranges (Claimed by `mods.toml`, Measured by reading). Not run in the game.
- Other 1.20.1 Forge files (Modrinth and CurseForge list, Measured): 1.3.92 (2023-06-16), 1.3.136 (2024-02-15), 1.3.146 (2024-05-06). No later 1.20.1 Forge file exists on either site.

## 3. Downloads and future

- Downloads, Modrinth: 21,074,292 (project total over all files), counted 2026-12-07 (API query date), Measured.
- Downloads, CurseForge: 43,562,318 (project total), counted 2026-12-07, Measured. The 1.20.1 Forge file `5320028` (1.3.146): 23,921,233 downloads, Measured (same date).
- Modrinth last update of the project: 2026-11-04 (a 26.x build, `1.5.66`), Measured. Newest version on any loader: 1.5.66 (2026-11-04, Fabric, NeoForge, Forge, Paper, Sponge; game versions 26.1 to 26.3). Forge 26.x is a different line (the Forge 1.20.1 file is not in it).
- Last commit on the repository's default branch `master`: 2026-11-28 (`3d3336a`, "Remove redundant getChunkSource calls"), Measured (shallow clone). Branches on the remote: `master`, `fabric/backport/1.18`, `fabric/backport/1.21.9`, `forge/1.16`, `javadoc`, `l10n_master`, Measured (`git ls-remote --heads`). There is no `forge/1.20` branch and no tag for 1.3.146 (tags stop at `1.5.0`), Measured.
- Successor for 1.20.1 Forge: none on Modrinth or CurseForge. The 1.4.x line is Sponge only for 1.21.x, the 1.5.x line is 26.1 to 26.3 (Forge and NeoForge). Measured (API version lists).
- Open issues: the GitHub API is not reachable here (`gh` HTTP 403). A WebFetch of the issue list showed 0 open issues and 25 closed issues (newest closed 2026-10-26, issue 501). Claimed (page read through a summary; not confirmed by the API). The issue numbers are from the same page, Claimed. The tracker covers the master line (26.x), not 1.20.1 specifically; no issue names 1.20.1 Forge.
- Direction stated by the author: none read (the Modrinth description and the README were not fetched beyond the feature list: "Pre-generates chunks, quickly, efficiently, and safely"). Claimed.

## 4. Function

- What it is for: batch pre-generation of chunks for a world, so that the chunks exist before players walk there. Claimed (Modrinth description), Measured by reading (`ChunkyForge`, `GenerationTask` in master).
- How it works (1.3.146 jar, Measured by reading the class list and `javap`; behaviour from the master source, see caveat):
  - Commands register on `RegisterCommandsEvent`; the task starts on `ServerStartingEvent`, stops on `ServerStoppingEvent` (`ChunkyForge.onRegisterCommands`, `onServerStarting`, `onServerStopping`).
  - A task is a selection (center, radius, shape, pattern, world) that is run as a queue of chunk positions. Each chunk: if it is already `FULL` on disk, it is skipped (unless `forceLoadExistingChunks` is on, master source `GenerationTask` lines 157-199, default `false`); otherwise `ForgeWorld.getChunkAtAsync` adds a ticket (`CHUNKY`, radius 0) to the vanilla `ServerChunkCache` and asks the vanilla chunk pipeline for status `FULL` on the server thread (`ForgeWorld` calls `addRegionTicket` and `getChunkFutureMainThread`, the method names `m_8438_`, `m_8387_`, `m_140049_` in the jar). After the chunk is `FULL`, the ticket is removed. So the chunks are made by the vanilla generator (the chunk generator, noise, structures, I/O), not by Chunky.
  - `isChunkGenerated` reads the `Status` tag of the chunk from the region file through the vanilla chunk scanner (`ForgeWorld.isChunkGenerated`, method `m_196555_`), so a second run over the same area does not regenerate.
  - Work per task runs in parallel through a semaphore of `maxWorkingCount` (master `MaxWorkingCount`: default 64 unless the Moonrise or C2ME pool is found; property `chunky.maxWorkingCount`; the string is in the 1.3.146 jar too, its default there was not read). A second thread pool reads region files (`chunky.regionReaderThreads`, default cores/4 in master). Measured by reading master; Claimed for 1.3.146.
- Shapes (1.3.146 jar, `ShapeType` constants): circle, diamond, ellipse, hexagon, oval, pentagon, rectangle, square, star, triangle. Measured by `javap`.
- Patterns (1.3.146 jar, `PatternType`): concentric, loop, spiral, csv, region, world. Measured by `javap`. The pattern sets the order of the chunks (outward, grid, from file). Only the default order and the chunk count are shown in the task status.
- Radius: a radius in blocks (`Selection`, default `DEFAULT_RADIUS = 500` in master: 500 blocks, i.e. 31.25 chunks). The shape is measured from the center; `chunky worldborder` copies the center and radius from the world border of the selected world (Modrinth command list, Claimed; `WorldBorderCommand` in the jar, Measured).
- World border: not needed. The selection can be set by `chunky radius`, `chunky corners` or `chunky spawn`. The world border is read only by `chunky worldborder` (a copy, not a limit). Border integration is a separate plugin (`BorderIntegration`, ChunkyBorder for Fabric or Bukkit, Claimed).
- Permission: an operator on a dedicated server, or the player of a singleplayer world (or LAN, with cheats on in old versions) (Modrinth description, Claimed). The Forge command registration checks a permission level (`ChunkyForge` lambda, Measured by `javap`; level not read).
- What it does not do: it does not change the chunks that are already FULL (default); it does not send chunks to any player; it does not build LODs for Distant Horizons (it writes no LOD data); it does not follow players or prefetch by movement; it does not act on tick or entity logic (`chunky.tickingLoadDuration`, system property, default 0, keeps the ticket for seconds; the 1.3.146 jar has the property string, Measured by strings). It has no client code.
- Category: server admin tool (pregeneration). CLAUDE.md puts it under the admin tools of notes line 221 ("Chunky, Chunksmith and Genesis pregenerate chunks on a server. They are admin tools and not part of the pack.").
- Where the description and the source disagree: the Modrinth text says it works "safely"; the source has no code to pause on a low TPS (not read: a pause is a user command). Claimed only.
- Caveat: the 1.3.146 source is not in the repository (no tag or branch for it). The behaviour above is read from master (26.x, `forge/src` in the same repository), and the 1.3.146 `javap` names match it for the ticket, status and region-read calls. Inference for the rest.

## 5. Defaults

- Config (1.3.146 `GsonConfig$ConfigModel`, Measured by `javap`): `version`, `language` (default `en`), `continueOnRestart` (default `false`), `forceLoadExistingChunks` (default `false`), `silent`, `updateInterval`, and the `tasks` map (cancelled, radius, center, iterator, shape, count, time). The file lives in the mod's directory; its path was not read (`GsonConfig.getDirectory`). It is not in `modpacks/ohm/config/`, so nothing is shipped.
- Defaults that matter: `continueOnRestart = false` (a running task does not resume after a restart), `forceLoadExistingChunks = false` (existing FULL chunks are skipped), `silent` off.
- Main feature on by default: there is no switch; a task runs only when a player or operator starts it (`chunky start`). Measured by reading `StartCommand` and the command list (Modrinth).
- JVM properties (`-D`, not in any file of the pack): `chunky.maxWorkingCount` (default 64 in master), `chunky.tickingLoadDuration` (0), `chunky.updateChunkNbt` (false), `chunky.sampleInterval`, `chunky.properties`. All in the 1.3.146 jar strings, Measured.
- Keys that would have to be shipped: none for the pack as it is. A chunk count or a thread count is a per-run choice; the pack's rule is not to ship hardware-dependent values (CLAUDE.md, Rules), so `maxWorkingCount` should not be shipped.
- Key bindings: none. The jar has no `KeyMapping` and no client class (Measured by the constant pool scan). Default key bindings: not applicable (no key). Key rule (`.claude/refs/notes.md` line 11) is not touched.

## 6. Dependencies and side

- Required mods: none beyond Forge and Minecraft (`mods.toml`, Measured). Modrinth `dependencies` on the 1.20.1 Forge file: none (Measured; the Fabric file requires Fabric API `P7dR8mSH`, not the Forge one).
- Installed check: Forge 47.4.28 (in `[46,)`), Minecraft 1.20.1 (in `[1.20,1.21)`): satisfied.
- Side, from the jar (Measured by reading): no class in the jar references `net/minecraft/client`, `KeyMapping`, `Dist` or `OnlyIn`; `mods.toml` has no `clientSideOnly`; the code runs on the server events (`ServerStartingEvent`, `RegisterCommandsEvent`, `ServerStoppingEvent`). So it works on a dedicated server and in the integrated server of a singleplayer world (the same events fire there). On a client-only path it does nothing.
- Modrinth environment: `client_side = optional`, `server_side = optional` (Measured by API). CurseForge does not state it here (not read).
- Suggested `side` in the metafile: `both` (no client code; the client jar is harmless) (inference from the rule in CLAUDE.md: `client` only for client-only mods). Not set: not added.
- Libraries: none to install.

## 7. Conflicts with the installed mods

- Mods with the same function among the installed mods: none. No installed mod pregenerates chunks (checked by the list in `modpacks/ohm/mods/` against `notes.md` lines 218-223 and the installed names, Measured from `installed/`).
- Options the installed mods already ship for the same job (Claimed by their docs, not read in source):
  - Distant Horizons 3.3.3: `/dh pregen start <dimension> <x> <z> <chunkRadius>` (default radius 32 chunks in `PregenCommand`), available only on a dedicated server (`CommandInitializer`, "Pregen command is only available on dedicated servers"). Measured by reading DH 3.3.3 source. It produces DH LODs through `PregenManager` (in the `core` project; that source is not in the clone). It is not the same as Chunky's chunks.
  - `/forge generate <pos> <count> [dim] [interval]` (permission 4): listed in `docs/benchmark-mods.md` line 85 as the server pregeneration of the benchmark. Claimed by that doc. Not checked: the Forge 47.4.28 jar was not downloaded, so the command was not read.
- Mixin scan against the installed set (`installed-mixins.tsv`, 196 installed jars, 151 of them carry Mixin rows; `mixin_scan.py` on the Chunky jar gave 0 rows, `mixin_overlap.py` gave an empty overlap): 0 hard conflicts. Chunky 1.3.146 has no Mixin config and no Mixin class in its jar (the 186 entries were listed and none has `mixin` in its name; `META-INF/mods.toml`, `accesstransformer.cfg` and the resources only). The master line has `chunky.mixins.json` and seven Mixin classes (one of them client-side, `IntegratedServerMixin`), but that is not the 1.3.146 jar.
- Access transformer: `META-INF/accesstransformer.cfg` (456 bytes) is in the jar; its entries were not read. An access transformer changes access of vanilla members, so it can touch the same members that another mod's Mixin uses. Not checked against the installed mods (the transformer file is not Mixin rows).
- Behaviour overlap with the installed worldgen mods (Fast Noise, Turbo, Distant Horizons): see the Distant Horizons findings below and the notes:
  - Fast Noise (`zfastnoise`) replaces the noise of the vanilla generator. Chunky calls the vanilla generator, so every chunk it makes goes through Fast Noise (inference). Fast Noise is not a second pregen, so there is no overlap in the job (Claimed by the notes: Fast Noise is the same job as Noisiumed, and is kept).
  - Turbo for Distant Horizons 1.6.0 draws the distant terrain from noise (`SURFACE_ONLY`, `exact_radius` 16 with the real generator). Chunky does not change Turbo's noise draw (see the DH findings below).
  - Distant Horizons 3.3.3: see below.
- Thread-safety with modded worldgen (Twilight Forest, Deeper and Darker, Botania, Mekanism, Create and the others): not checked. Chunky 1.3.146 has no Mixin into the chunk system (the jar has no Mixin), and it uses the vanilla main-thread path (`getChunkFutureMainThread`). The risk that a mod's generator is not thread-safe is the one that vanilla has, not one that Chunky adds (inference). Not run.
- World data: `chunky trim` deletes the chunks outside the selection (Modrinth command list, Claimed; `TrimCommand` in the jar, Measured). A wrong selection or trim is a data-loss path. Mentioned, not run.
- Distant Horizons 3.3.3 and the Chunky chunks (read from DH 3.3.3 source, tag `3.3.3`, commit `a54dd3e`):
  - DH's full generator (`DhChunkGenerator`, `ChunkGenEvent.start`) passes `loadChunksFromDisk = true` and first reads the chunks that already exist on disk (`createEmptyOrPreExistingChunkWrapperAsync`, "0 radius -> only pull existing chunks from disk"). So a Chunky-generated chunk is read, not generated again, on that path. Measured by reading.
  - DH's rough generator (`DhRoughSurfaceGenerator`, created by `WrapperFactory.createRoughGenerator`, mode `SURFACE`) passes `loadChunksFromDisk = false` and does not read disk chunks. Measured by reading.
  - Which path Turbo's `SURFACE_ONLY` plan uses: not confirmed. The plan enum (`EDhApiGeneratorPlan`, and the `generation.plan` config) is not in the DH clone (the `core` and API sources are missing from the clone). Inference: `SURFACE_ONLY` is the rough path, so Turbo's noise draw does not read Chunky's chunks. Turbo's exact pass (8 to 16 chunks, real generator) is the full path and would read them (inference).
  - Does DH pick up chunks as they are generated? Not confirmed. DH's generator reads what exists when it runs. Whether DH's client LOD capture picks up chunks loaded far from the player was not read. Chunky chunks are not sent to a client unless a player is near them (inference from the ticket that Chunky adds), so no live LOD update is expected from Chunky.
  - Does a Chunky-generated area become DH LODs? Only if DH generates that area on the full path, which then reads the Chunky chunks (the LOD itself is built by DH's generator, not by Chunky). Not run in the game.
  - Does Chunky generate real chunks that Turbo's `SURFACE_ONLY` would have drawn from noise? Yes, Chunky makes real chunks in region files. Under the rough path they are not read (DH uses noise), so Chunky's chunks would be unused by that path (inference from the code above).
  - DH's own `/dh pregen` (dedicated server only) is not Chunky: it fills DH LODs through DH's generator. `docs/benchmark.md` line 58 calls it `unverified`; the source confirms only the dedicated-server limit and the command signature.

## 8. Issues

Issue list read through a WebFetch summary (Claimed); the GitHub API was not reachable. Cited by number, all on `pop4959/Chunky` (master line, 26.x), none for Forge 1.20.1 specifically:

- compatibility: #488 and #489 (closed, duplicates) crash with Do a Barrel Roll on 26.2 (NoClassDefFoundError at world join); #486 (closed) crashes on 1.26.2 Fabric. Not 1.20.1 Forge; which shows the tracker's focus is not 1.20.1.
- conflicting: #465 (closed 2026-04-15): LODs turn purple after changing shaders with Voxy and Chunky; maintainer reply "Chunky only generates chunks", so the author places the cause in other mods. #477 (closed 2026-06-13): Chunky does not exclude explored areas when used with Voxy and world history.
- bugs: #476 (closed 2026-06-11): "World Vanishes when using pre generation command" (cause not read); #496 (closed 2026-10-21): trim deletes no chunks; #485 (closed 2026-07-11): "Detected unsafe terrain read during worldgen"; #473 (closed): a new task reports it started, another command reports no task; #472 (closed): incorrect center.
- heavy: #490 (closed 2026-08-14): memory build-up over time when the server is paused; #474 (closed 2026-05-26): "cause significant mob lagging"; #497 (closed 2026-10-21, feature request): a setting for the thread count, which shows the default thread use was a problem for users.
- complicated: none found in the listing.
- game balance: none.

## 9. Checks

`Func ✓` (jar and source read: `ChunkyForge`, `ForgeWorld`, `GsonConfig`, `GenerationTask` in master; the 1.3.146 `javap` names match) · `Future ~` (the newest Forge 1.20.1 file is from 2024-05-06, no Forge 1.20.1 release since; the repository is active on other lines, last commit 2026-11-28) · `DL ✓ MR+CF` (downloads on both, counted 2026-12-07) · `Build ✓` (Forge 1.20.1 build, `mods.toml` ranges, no dependencies, hash equal on both sites; not run) · `Conf ✓ (196 installed jars scanned; 151 carry Mixin rows; 0 hard conflicts; Chunky has 0 Mixins)`.

## 10. Not checked

- The 1.3.146 source: no tag or branch for it on the remote. Master (26.x) was read for logic; the jar was read for names, the config and the mods.toml. The default of `maxWorkingCount` and of the radius in 1.3.146 were not read.
- The GitHub API: `gh` answered 403 ("GitHub access to this repository is not enabled for this session"). The issue list is from a WebFetch summary, not the API. The open-issue count is not confirmed.
- DH 3.3.3 `generation.plan` mapping and its config default: the `core` and API sources are not in the clone (the clone has `common`, `fabric`, `forge`, `neoforge`, `forge17` and `forge112`). The mapping `SURFACE_ONLY` to the rough path is inference.
- Turbo's source was not cloned; the installed Turbo jar was checked for names only (`SURFACE_ONLY`, `EDhApiGeneratorPlan`, `generation`).
- The disk cost is an estimate from one sample: 4 non-empty region files of one dev world (613 chunks in the headers, 5.22 MB, 8.3 KiB per chunk on average, range 7.9 to 9.4 KiB per file, including 4 KiB sector padding). Terrain, the mods and the entity and POI region folders (not counted) change the value. Areas (chunks = radius in blocks / 16): radius 500 blocks (Chunky's default, master) about 3,070 chunks, about 25 MB; 2,000 blocks about 49,100 chunks, about 0.4 GB; 5,000 blocks about 307,000 chunks, about 2.5 GB; 10,000 blocks about 1.23 million chunks, about 9.7 GiB. Estimate, not measured on a Chunky run.
- Fast Noise output identity and the speed of Chunky's run with Fast Noise: not measured.
- Thread-safety with Twilight Forest, Deeper and Darker and other modded worldgen: not checked and not run.
- The `forge generate` command: the Forge jar was not downloaded, so the command and its permission level were not read.
- The game was not run: no pregeneration, no DH check, no LOD check.
- The CurseForge jar was not downloaded (the CurseForge file has a download URL here, but the Modrinth copy was used per the brief; the sha1 is the same).
- The Forge 1.20.1 file's `pack.mcmeta` (in the jar root, `pack_format` 8): not a resource pack (the mod jar is not loaded as one), not checked further.
- Open questions for the researcher: whether Turbo's `SURFACE_ONLY` uses the rough path (needs the DH `core` source or a run); whether DH's client LOD capture picks up far chunks (needs DH `core` capture code).
