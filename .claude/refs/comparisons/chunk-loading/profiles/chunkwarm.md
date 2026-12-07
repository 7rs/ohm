# Profile: Chunkwarm (slug `chunkwarm`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3, one candidate). Facts only; no ranking.

Stopper: none found. The jar is a Forge 1.20.1 build (`mods.toml` `javafml`, `[47,)`, `[1.20.1,1.20.2)`) and has no dependency. It was not run in a game (see Not checked).

Labels: Measured = a value read from the file or the API; Measured by reading = read from the jar bytecode (`javap -c`) or the class constants; Claimed = the author's or the platform's text; inference = my reasoning from the above.

## 1. Identity

- Name: Chunkwarm. Slug: `chunkwarm`. Kind: mod (server logic with Forge client classes that register no callbacks).
- Modrinth: none. Measured: the Modrinth project endpoint `/v2/project/chunkwarm` returns 404 and the search for "chunkwarm" returns 0 hits (2026-12-07).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunkwarm (project 1797224). The page itself is blocked here; the API was read.
- Author: Rukono (the author name in the jar `mods.toml` and `LICENSE`, MIT, "Copyright (c) 2026 Rukono"). The CurseForge author is TihomirDobrev. Both are Claimed as the same person (inference from the same project links).
- Repository: none public for this mod. The CurseForge `sourceUrl` is null. The `issuesUrl` is https://github.com/Rukono/mods/issues, which is the author's shared tracker for several games (its README names Minecraft, Bedrock, Palworld and Hytale). The repository `Rukono/mods` holds only the tracker's README, issue templates and `lang/levelwise/` files; it has no Chunkwarm source. Measured: a shallow clone of `main` (commit `bdbf23e`, 2026-11-24) has 7 files, none of them Chunkwarm code. Its refs are `main` and pull requests 2 and 6 only.
- Official site: none (CurseForge page only). Wiki: none (CurseForge `wikiUrl` null).

## 2. Release

- Newest 1.20.1 Forge file: CurseForge file 10034739, displayName "Chunkwarm 1.10.0 (Forge 1.20.1)", file name `chunkwarm-forge-1.20.1-1.10.0.jar`, date 2026-12-04T14:50:01Z, release type 1 (release), size 94,844 bytes.
- Hash: Measured. SHA-1 `080b21ba1e5aa7c9c75eb6bc76e434421980504c` and MD5 `faec7ae81dd1de264ec311e97264a651` from the CurseForge API, and the same SHA-1 on the file I downloaded from the API's `downloadUrl` (`edge.forgecdn.net`, file 10034/739). The jar is in `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/work/chunkwarm/jar/`.
- Loader and Minecraft range (Measured by reading `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, mandatory dependency `minecraft` `[1.20.1,1.20.2)`, `side = "BOTH"` on that dependency. Forge 47.4.28 satisfies both. The jar has an `@Mod("chunkwarm")` class (`com/rukono/chunkwarm/port/Entry`), so Forge loads it. Not run.
- Other CurseForge Forge 1.20.1 files (Measured, API): 1.9.0 (2026-11-30), 1.8.0 (2026-11-29), 1.7.0 (2026-11-24), 1.6.0 (2026-11-23), 1.5.0 (2026-11-22), 1.4.0 (2026-11-20), 1.3.0 (2026-11-18), 1.2.0 (2026-11-17), 1.1.0 (2026-11-13), 1.0.0 (2026-11-10). Each also has a Fabric 1.20.1 file that depends on Fabric API (not used here). The Forge files have no dependencies on CurseForge.
- Forge file `dependencies` in the API: empty. `mods.toml` lists only Minecraft. No Mixin config in the jar (see section 7).
- Loader note: the jar is a Fabric-to-Forge port. Its `com/rukono/chunkwarm/port/` package is a small Fabric API shim over Forge events (`Port.setup` registers Forge bus listeners; `FabricLoader` wraps `ModList`). No `net/fabricmc` class is referenced (Measured: 0 files).

## 3. Downloads and future

- Downloads (CurseForge API, read 2026-12-07): 616 in total. Per file of the 1.20.1 Forge line: 1.10.0 8, 1.9.0 8, 1.8.0 11, 1.7.0 7, 1.6.0 13, 1.5.0 9, 1.4.0 9, 1.3.0 10, 1.2.0 11, 1.1.0 10, 1.0.0 5. Favourites 3. Thumbs-up 0.
- Modrinth downloads: none (not published there).
- Project created 2026-11-11 (CurseForge `dateCreated`); last modified 2026-12-04 (`dateModified`).
- Last release: 1.10.0 on 2026-12-04. Eleven Forge 1.20.1 releases in 25 days (2026-11-10 to 2026-12-04). This is a release pace, not a maintenance promise (Measured: file dates; the cadence is inference about intent).
- Last commit: not checkable for Chunkwarm. The public repo's last commit is 2026-11-24 (a bug-template fix) and it has no Chunkwarm code.
- Open and recent issues: the tracker `github.com/Rukono/mods/issues`. The GitHub API returned 403 (the session has no GitHub repo access; `gh` could not read the repo), so I read the tracker page through WebFetch (a summary of the rendered page, not the API). It shows 3 issues, all closed: #7 "sleeping bags duplicate" (closed 2026-11-27), #4 "Levelwise: add lang/ folder to this repository" (closed 2026-11-19), #3 "Implement conditional logic for drop duplication" (closed 2026-11-18). None names Chunkwarm or pregeneration. The tracker is shared with other mods, so this is a partial view.
- Pull requests of the repo: 0 open, 2 closed (PR 2 and PR 6 exist as refs; the closed list was not read).
- Direction the author states: the CurseForge summary and the in-game text only. The CurseForge changelog and comments were not read (the page is blocked). Claimed: "Pregenerate the world before anyone walks there. /pregen start 2000 works outwards a few milliseconds per tick and survives restarts." Claimed in `mods.toml`: "Generates the world around a point in the background, so exploring does not stall the server, and makes the land in front of fast players before they get there."

## 4. Function

Layer (Measured by reading): server-side chunk requests only. Chunkwarm does not change world generation, chunk sending, the chunk map, Distant Horizons, or any worldgen class. It makes requests through the vanilla chunk API.

Two functions:

1. Batch pregeneration, `/pregen`. It requests every chunk of a square around a point, in a spiral, at status `FULL`, and stops when all are done. A run is one dimension (default `minecraft:overworld`), one centre chunk and a radius. The radius argument is in blocks, 16 to 30,000, converted to chunks as `(radius + 15) / 16` (Measured: `start` bytecode).
2. Fly-ahead, `/pregen ahead on|off`. Every 10 server ticks it measures each player's horizontal speed and requests the chunks in front of a fast player, just beyond the server view distance (details in section 6).

Command list (Measured: the literals of the command tree; op level 2 required, `CommandSourceStack.hasPermission(2)` and `ServerPlayer.hasPermissions(2)`): `/pregen start <radius>`, `/pregen border` (the world border area), `/pregen status`, `/pregen speed <ms 1..45>`, `/pregen pause`, `/pregen resume`, `/pregen stop`, `/pregen ahead on`, `/pregen ahead off`.

How the batch works (Measured by reading `tick`, `pump`, `share`):

- Each server tick (`ServerTickEvents` END) the mod calls `pump` once for the run's dimension.
- Budget: `budgetMs` is the per-tick time limit in milliseconds, default 20 (`Chunkwarm` static initialiser and `Ahead.Config.budgetMs` = 20). `share()` returns the `effective` budget: it rises by 1 ms per tick up to `budgetMs` when ticks arrive on time (under 60 ms apart), and halves (minimum 1 ms) when a tick gap exceeds 60 ms (a lagging server). So the default effective budget is 20 ms per tick when the server is not lagging. Measured by reading the constants and the ramp. Not measured in a running server.
- What the budget limits: `pump` queues requests with `ServerChunkCache.getChunkFuture(x, z, FULL, true)` (descriptor `(IILChunkStatus;Z)CompletableFuture`, method `m_8431_`). The number of queued requests is capped at `max(2, min(90, 2 × budgetMs))`, which is 40 at the default. The deadline (`nanoTime` against the budget) is checked only while the queue is not empty. Completed futures are counted as done. So the budget bounds the count of requests and the submission time. It does not bound the generation work itself, which runs on the vanilla chunk system's worker threads (inference from the call, which is the vanilla asynchronous API).
- Progress: `done` in the run state. The run is complete when `done` reaches the total. Save: every 10 s and at completion, to `<world>/chunkwarm.json` (the world save folder, `LevelResource` root; the constant's name was not resolved). Status line to the console every 30 s and to ops via the boss bar (Measured: `tick` bytecode).
- Resume after restart: `load()` reads `<world>/chunkwarm.json` on the first server tick and restores the run, including `paused`. A run that was not paused continues by itself (Measured: `tick` calls `load` first and `pump` runs unless `paused`). So one `/pregen start` on a dedicated server is enough. The pause state is kept in the same file.
- A method `generate(...)` (synchronous `ServerChunkCache.getChunk`, `m_7587_`, on the main thread) exists in the jar but has no caller (Measured: no invoke of `generate` in the bytecode). Dead code in this version.
- Speed notes: `/pregen speed` sets `budgetMs` (1 to 45), saves it to `config/chunkwarm.json`, and says "players will notice lag" above 30 ms and "slow and gentle" below 10 ms (Measured: `speed` bytecode and strings).

What Ahead does (Measured by reading `Ahead.tick`, `plan`, `ask`):

- Every 10 server ticks, for each online player in the same dimension who is not a spectator (inference: the check `m_5833_` on the player), it takes the displacement since the last sample. `speed = 2 × sqrt(dx² + dz²)`, that is blocks per second over 10 ticks (0.5 s). If `speed >= fasterThan` (default 11.0 blocks/s) and `speed <= 200` blocks/s, it plans chunks ahead and requests them. The 200 blocks/s upper limit excludes teleports and other jumps.
- `plan(cx, cz, dx, dz, viewDistance, chunksAhead)`: it samples points on the rings from the server view distance (`PlayerList.getViewDistance`) out to view distance + `chunksAhead` (default 8), offset along the direction of travel and to its sides, and returns the distinct chunk positions (inference from the loop shape; the exact sampling pattern was not traced further).
- `ask(level, list)`: skips chunks outside the world border, skips chunks already asked in this dimension (set `ASKED`, cap 8,192 entries), and stops at 24 requests in flight (`WAITING`, `IN_FLIGHT = 24`). Each request is `getChunkFuture(x, z, FULL, true)`.
- Calm check: after a tick gap over 60 ms, Ahead waits until the tick count is 40 ticks (2 s) past the gap (`calmAt`). No fly-ahead requests are made in that window.
- Status text: "chunks past the view of anyone faster than N blocks a second are made early" (Measured: strings).

The fast-travel case (point 5 of the brief): Ahead helps when a player moves at 11 to 200 blocks per second (elytra, flight, a fast vehicle, or a boat if the speed is high enough: no vehicle check was seen). It requests the server chunks in the direction of travel beyond the view distance, so they are generated or loaded before the player reaches the view edge. It does not help a teleport (over 200 blocks/s in the sample), does not touch the client, and does not change how chunks are sent. Chunks that are already inside the server view are not requested by Ahead, because vanilla loads them. Inference: the gain is server-side generation latency at the view edge; chunk sending to the client is the vanilla path. Not measured.

## 5. Defaults

Defaults (Measured by reading the constructors and static initialisers):

- Batch run: no run until `/pregen start`. No batch runs at first launch.
- `budgetMs` = 20 ms. `effective` starts at 20. Clamp on load: 1 to 45 ms.
- Fly-ahead (`Ahead.Config.flyAhead`): `true` in the constructor. When `config/chunkwarm.json` is missing, `Ahead.load` writes the defaults on the first server tick. So fly-ahead is on by default per the source.
- `fasterThan` = 11.0 blocks/s. `chunksAhead` = 8 chunks.
- Disagreement: the in-game status text reads "Fly-ahead is off. /pregen ahead on makes the land in front of fast players early." That text is printed only when `flyAhead` is false, so it does not describe the default. The CurseForge summary does not mention fly-ahead. Not run: the default on a clean instance was not observed.
- Config file: `config/chunkwarm.json` (Measured: `Ahead.file()` resolves `chunkwarm.json` in the Forge config directory, through `FabricLoader.getConfigDir`). It is written by the server on its first tick. It holds `budgetMs`, `flyAhead`, `fasterThan`, `chunksAhead`. It is created by the mod, so the pack rule about client configs does not apply (this is server-side).
- The run state is `<world>/chunkwarm.json` (world data, not a pack setting).
- No keys are configured by the mod. Key bindings: none. `Chunkwarm.onInitialize` registers only a command callback and an END_SERVER_TICK callback; no `KeyBindingHelper`, no `KeyMapping`, no client event (Measured: 0 references). The key rule in `.claude/refs/notes.md` line 11 does not apply.

## 6. Dependencies and side

- Required mods: none beyond Minecraft `[1.20.1,1.20.2)` and Forge `[47,)`. Forge 47.4.28 is installed. Measured by reading `mods.toml`. Nothing to install. No library: `com.google.gson` and `net.minecraft` are the game's own libraries.
- Optional mods: none declared.
- Side: `both` (CurseForge file `gameVersions` lists Client and Server; `mods.toml` `side = "BOTH"` on the Minecraft dependency).
- Runtime use by side (Measured by reading the bytecode): the server runs everything (commands, tick, Ahead, chunk requests). The client-side classes (`PortClient`, `ClientTickEvents`, screen and render events) exist in the jar, but `Chunkwarm.onInitialize` registers no client callback, so the client does nothing that changes play (inference).
- Integrated server (singleplayer and LAN): the mod runs on the integrated server, so it works in singleplayer. Commands need op level 2; in singleplayer that is the cheats or op setting of the world (inference from vanilla permission rules; not run).
- Dedicated server: works. The server console has permission 4 (inference from vanilla), so `/pregen start` can be typed on the console once. Resume after restart is automatic (section 4).
- Forge version notes: `mods.toml` has no `displayTest`. Forge's default for a mod without one (inference, not checked against Forge's source here) is the version-match display test, so a client and a server with different Chunkwarm versions may refuse to connect. Not run.

## 7. Conflicts with the installed mods

Same function among the installed mods: none of the 196 installed jars is a pregenerator (checked by file names in `installed/` and the mod list `modpacks/ohm/mods/`: no Chunky, Ultra Fast Pregen, Chunk-Pregenerator or other pregen jar is installed). No installed mod ships a fly-ahead or chunk prefetch option (checked by file names and the installed mixin rows; ModernFix's `mixin.perf.remove_spawn_chunks` concerns spawn chunks only, as `.claude/refs/settings.md` says).

Options the installed mods already ship that touch chunk loading or the view (for context, not a duplicate): Distant Horizons 3.3.3 draws the far range from its LOD data; Turbo for Distant Horizons 1.6.0 uses the world's noise for the far range and its `exact_radius` 16 redraws the 8 to 16 chunk ring with the real generator in the background (`.claude/refs/notes.md` lines 218-223, `.claude/refs/settings.md` lines 75-109). Chunkwarm has no reference to Distant Horizons, Turbo, Fast Noise or their classes (Measured: 0 references in the jar's classes). It does not touch the LOD path.

Mixin scan (Measured with `mixin_scan.py`, output `work/chunkwarm/cand.tsv`): 0 rows from 0 jars. The jar has no `mixins.json`, no `*.mixins.json`, no `org/spongepowered` or `mixinextras` class, and no nested jar. So the jar has no Mixin and cannot hard-conflict at Mixin level.

`mixin_overlap.py` against `installed-mixins.tsv` (152 of the 196 installed jars have Mixin rows; the index holds 404 jar-and-nested rows, so the scan covers all 196 installed jars): 0 hard conflicts (no `@Redirect` or `@ModifyConstant` on a call, no `@Overwrite`), and no other rows. The overlap file is `work/chunkwarm/overlap.md` (header only).

Other conflict surface (inference, not run): Chunkwarm hooks Forge bus events through its shim (`Port.setup`: `RegisterCommandsEvent`, `TickEvent.ServerTickEvent`, `BlockEvent.BreakEvent`, `PlayerInteractEvent`, `LivingDeathEvent`, `EntityJoinLevelEvent` and others). Its callbacks are its own, so no other mod's listener is replaced. Not checked against the other mods' listeners.

Thread-safety with modded worldgen: Chunkwarm runs the requests on the server thread through `getChunkFuture`, which is the vanilla path. The generation runs on the vanilla worker threads, so it exposes a modded generator to the same concurrency vanilla already uses, but for many more chunks, far from players (inference). Twilight Forest, Deeper and Darker and others are installed; no thread-safety issue was found in the source of Chunkwarm because only the vanilla API is called. Not run with these worldgens.

Interaction with Distant Horizons 3.3.3 and Turbo 1.6.0 (inference, not run): Chunkwarm creates real `FULL` chunks on the server. A saved chunk is what a real-generator LOD pass or Turbo's ring redraw can read without generating it. Whether DH or Turbo reads server chunks in this pack is not checked. Chunkwarm does not change LOD data or the client view.

Interaction with Fast Noise (`zfastnoise`): none checked in the jar (no reference). Fast Noise speeds the noise of the generator; Chunkwarm only asks the generator to run, so the speed gain applies to pregenerated chunks as well (inference).

Other interactions with installed mods: none found by reference. Architectury API, Structure Layout Optimizer, Async Locator, Superb Warfare are not referenced (Measured: 0 references in the jar).

Install footprint: one jar, 94,844 bytes, no library to add (Carbon Config and Cupboard are not needed).

## 8. Issues

- Compatibility: none reported (the tracker has no Chunkwarm issue; the CurseForge comments were not read).
- Conflicting: none found in the jar.
- Bugs: none reported. The author's tracker has no Chunkwarm issue (WebFetch, partial).
- Heavy: none reported. From the source (inference, not reported): the default budget is 20 ms per tick (the CurseForge summary says "a few milliseconds"), which is 40 % of a 50 ms tick at most when the queue is full. The `/pregen speed` command and the lag halving reduce it. The real cost was not measured.
- Complicated: none reported.
- Game balance: not applicable (no gameplay change).
- Source disagreements (not issue-tracker items): the summary's "a few milliseconds per tick" against the default 20 ms; the in-game "Fly-ahead is off" text against the default `flyAhead: true`; the mod's `generate()` method is unused; the fly-ahead excludes teleports (over 200 blocks/s) and does not check vehicles or elytra.

## 9. Checks

`Func ~` (read from the bytecode, the source is not public) · `Future ~` (CurseForge dates and 11 Forge files read; the tracker read only through WebFetch, no changelog; the repo has no Chunkwarm source) · `DL ✓` (MR: none, the search and the project endpoint were checked; MR+CF: CurseForge downloads read) · `Build ✓` (jar read, hash matches the API, `mods.toml` read, Forge 1.20.1 build; not run) · `Conf ✓` (196 installed jars scanned, 152 with Mixin rows; 0 hard conflicts; the jar has no Mixins).

## 10. Not checked

- Source: the mod's Java source is not public. Only the jar was read (bytecode through `javap -c` and class constants). Behaviour is read from the bytecode, not from the author's code comments or design notes.
- Game run: not run in Forge 1.20.1. "Loads" is a static read. The pregen rate, the real tick cost, the fly-ahead effect and the default behaviour on a clean instance are not measured.
- GitHub: `gh api` returned 403 for `Rukono/mods` in this session (no repo access), and the tracker was read only through WebFetch.
- CurseForge: the website is blocked (Cloudflare). The changelog, comments and the description's full text were not read. The API gave the summary and the file list.
- Modrinth: no project (checked).
- Disk cost: not measured. Only the formula is known: the batch requests `(2r + 1)²` chunks for a radius of `r` chunks, from the `total` and `start` bytecode. The bytes per saved chunk were not measured, so the disk size is not given.
- Distant Horizons 3.3.3 and Turbo 1.6.0 interaction: not run (no references in Chunkwarm; the effect on DH's LOD reads is inference only).
- Other mods' listeners on the Forge bus: not checked.
- The default Forge display test for a mod without `displayTest` (section 6): not checked against Forge's source.
- Integrated server under the single-player pause menu: not checked whether the server keeps ticking.
- Files: the jar is `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/work/chunkwarm/jar/chunkwarm-forge-1.20.1-1.10.0.jar`; the bytecode dump is `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/work/chunkwarm/javap.txt`; the Mixin scan output is `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/work/chunkwarm/cand.tsv`.
