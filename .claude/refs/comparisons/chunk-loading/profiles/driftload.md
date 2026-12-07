# Profile: Driftload (slug `driftload`)

Topic: chunk-loading. Profiled 2026-12-07 by mod-profiler (Steps 2 and 3, one candidate). Facts only: no ranking, no recommendation.

Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/driftload/` (jar in `jar/`, extracted files in `x/`, Mixin scan `cand.tsv`, overlap `overlap.md`).

Top-line stopper: none. The jar is a Forge 1.20.1 build and loads on Forge 47.4.28 as far as its `mods.toml` says (not run in a game).

Note on the row: the candidates file calls the project "Driftload" with the repository https://github.com/1efan/ChuckLite. The jar is named `chunk-lite` and its mod id is `chunklite`; the CurseForge author is `Ktistes`, the jar's author is `1efan`.

## 1. Identity

- Name: Driftload (CurseForge). Jar name: ChuckLite (`displayName` in `mods.toml`; the README-level name of the repository is ChuckLite). Mod id `chunklite`.
- Slug: `driftload` (CurseForge slug, Measured from the API).
- Kind: mod (client-side Forge mod, code plus Mixins).
- Modrinth: none. Modrinth search for "Driftload" returns 0 hits (`mr_s_Driftload.json`, Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/driftload (project 1582756; Measured through the API, the website is not reachable from this session).
- Repository: https://github.com/1efan/ChuckLite (from the CurseForge `sourceUrl` and `mods.toml` `issueTrackerURL`). Not readable from this session: the GitHub API answers 403 ("access to this repository is not enabled for this session"), `git clone` fails for lack of credentials, and the page answers 404 to WebFetch. The repository's existence and its contents are Claimed only (from the CurseForge link).
- Official site and wiki: CurseForge `wikiUrl` is https://1efan.github.io/ChuckLite/ (Claimed). It answers 404 (curl and WebFetch, Measured), so no wiki page was read.
- Official site (Modrinth Sites): not applicable (no Modrinth project).
- Author: CurseForge author `Ktistes` (Measured, API). Jar `mods.toml` `authors = "1efan"` (Measured by reading).
- License: MIT (`mods.toml`, Measured by reading).

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge (CurseForge API, `gameVersion=1.20.1`, `modLoaderType=1`): `chunk-lite-1.03-forge-1.20.1.jar`, file id 8350910, displayed as "ChuckLite v1.03 + MC 1.20.1 (Forge)" (Measured).
- Date: 2026-07-01T08:28:15Z (CurseForge `fileDate`, Measured). Release type 1 (release) (Measured).
- Hashes: sha1 `1130915cd21250a4101299fb86b005b9d16b1667`, md5 `bec9f5b45886389253bd19ee01939183`. The jar downloaded from the ForgeCDN mirror (`mediafilez.forgecdn.net`, 199,071 bytes) matches both hashes of the API (Measured).
- Older 1.20.1 Forge files: 1.02 (`chunk-lite-1.02-forge-1.20.1.jar`, 2026-06-22) and 1.01 (`chunk-lite-1.01.jar`, 2026-06-21, tagged `Client`).
- Loader and Minecraft range (`META-INF/mods.toml`, Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`. Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1,1.21)` mandatory, both `side = "CLIENT"`. No other dependency. `MANIFEST.MF`: `Implementation-Version: 1.03`, timestamp 2026-07-01T03:08:43-0500.
- Forge 1.20.1 fit: the jar declares Forge 1.20.1 (Forge 47 range covers 47.4.28). Not run.
- Download URL: the CurseForge download-url endpoint gives no URL for this file (`downloadUrl` null, endpoint 404). The file was taken from the ForgeCDN mirror as above.

## 3. Downloads and future

- Downloads (CurseForge API, counted 2026-12-07): project total 3,863, favourites 7 (Measured). Per file: 1.03 Forge 1.20.1 has 0 downloads (listing: 0), 1.02 Forge 1.20.1 has 0, 1.01 Forge 1.20.1 (`Client`) has 20. Other loaders: 1.03 Fabric 1.20.1 0, 1.03 Fabric 26.2 186, 1.03 Forge 1.21.1 0.
- Modrinth downloads: not applicable (no project).
- Project `dateCreated` 2026-06-21, `dateReleased` 2026-07-01 (first listing of the 1.03 file), `dateModified` 2026-09-19 (CurseForge listing edit date, not a code change) (Measured, API).
- Last release on 1.20.1 Forge: 2026-07-01 (1.03), about five months before the count date. The author also shipped Fabric 1.20.1 and 1.21.1 builds, Forge 1.21.1, NeoForge 26.1 (1.02, 2026-06-22) and Fabric 26.2 (2026-07-01T18:30Z) (Measured, file list).
- Last commit on the repository: not checked (repository not reachable, see Identity).
- Open and recent issues: not checked. The issue page `https://github.com/1efan/ChuckLite/issues` answers 404 to WebFetch from this session; the CurseForge comments are behind Cloudflare. The jar points to the GitHub tracker (Measured, `mods.toml`).
- Direction the author states (Claimed, CurseForge summary and the jar's `mods.toml` description): "A lightweight client-side mod that spreads out chunk loading to cut the stutter when you join worlds, teleport, or fly, and stacks with Sodium." The jar's description: "Smart chunk preloading based on player movement patterns", "Reduced memory footprint through aggressive cache cleanup", "Compatible with Sodium, Lithium, and other optimization mods".
- Author-stated direction beyond that: not found in the readable sources.

## 4. Function

What it is for (Claimed, see above): smoothing the client's chunk work when joining, teleporting or flying.

What the code does (Measured by reading the jar, `javap -p -c` of each class). The mod is client-only: the `ChuckLite` constructor returns at once when the dist is not `CLIENT`, and both Mixins are listed under the `client` key of `chunk-lite.mixins.json`. Its code has four parts:

1. Upload cap (`ChunkRenderDispatcherMixin`, `@Inject` at `HEAD` of `ChunkRenderDispatcher.uploadAllPendingUploads`, `cancellable`). It runs only when Sodium, Embeddium or Rubidium is not loaded (`ModCompat.sodiumPresent()` checks the mod ids `sodium`, `embeddium`, `rubidium` through the Forge ModList and Fabric), and only when `throttle.enabled` and `throttle.adaptive` are both true. Then it runs up to `budget` queued upload tasks from the vanilla queue (the shadowed `f_112675_`, a `Queue<Runnable>`) and cancels the vanilla method. The budget is `AdaptiveBudget.perFrame()`, which `ClientChunkOptimizer.onFrame` updates from the average frame time against `throttle.targetFps` (between `throttle.minPerFrame` and `throttle.maxPerFrame`). The cap therefore delays GPU uploads of already built chunk sections; it does not build, request or load chunks.
2. View radius clamp (`ClientChunkCacheMixin`, `@ModifyVariable` at `HEAD`, `argsOnly`, on `ClientChunkCache.updateViewRadius(I)`). It clamps the requested radius to `renderDistance.min` to `renderDistance.max` only when `renderDistance.enabled` is true (Measured by reading).
3. Directional unload (`ClientChunkOptimizer.directionalUnload`, every 4 ticks when not joining, only when `directional.enabled` is true): it drops loaded chunks that lie behind the player's movement direction (forward cone from `directional.retentionAngle`, 120 degrees by default), through `ClientChunkCache.drop` (Measured by reading).
4. Memory pressure unload (`memoryPressureCheck`, every 20 ticks, only when `memory.enabled` is true): above `memory.thresholdPercent` of the max heap (75 by default) it drops `memory.aggressiveUnloadCount` chunks (8 by default) and calls `System.gc()`, then waits 600 ticks before the next call (Measured by reading).

Also: a join-flood window flag (set on world join, cleared after 200 ticks, logs "Join-flood window ended"). `ClientChunkOptimizer.isJoining()` has no caller in the jar (Measured: no reference). So the join flag affects nothing except the directional unload check and the log line.

Also: a client command `/chunk-lite` with `stats`, `unload <radius>` (calls `forceUnload`, drops chunks outside a radius), `radius` and `reload` (Measured, `ChuckLiteCommands`).

What it does not do or cannot do (Measured by reading):
- No chunk preloading. No class calls `ChunkMap`, the chunk generator, `ChunkSource.getChunk` with a load status or any request for chunks ahead of the player. The string "preload" or "prefetch" appears in no class.
- `ChunkLoadThrottle.schedule(Runnable)` has no caller in the jar: the throttle's pending deque is never filled. `ChunkLoadThrottle.tick()` only drains an empty deque. So the "chunk load throttle" in the code is dead.
- No server code: no change to the server's chunk sending, view distance, simulation distance or generation.
- No Distant Horizons, Turbo or Fast Noise code path: none of its Mixins targets those classes.

Where the description and the source disagree:
- "Smart chunk preloading based on player movement patterns": no preloading code (above).
- "stacks with Sodium" and "Compatible with Sodium, Lithium": the upload cap switches itself off when Sodium, Embeddium or Rubidium is present, so under the pack's Embeddium 0.3.31 the only upload-related feature is absent (Measured by reading). Lithium is not installed here; its compatibility was not checked.
- "cut the stutter when you join worlds, teleport, or fly": see Defaults and the fast-travel section below. With the defaults nothing runs.
- "Reduced memory footprint through aggressive cache cleanup": the memory unload exists but is off by default.
- The stats command prints `v1.02` (`ChuckLiteCommands`) while the jar is 1.03 (the startup log prints 1.03). Minor, Measured.

Category: client performance (CurseForge categories: Performance, Utility & QoL).

Fast-travel case (teleport, flying, vehicles), from the code (Measured by reading, effect Inference):
- Nothing requests or generates chunks earlier. The time a teleported player waits for chunks is set by the server's chunk sending and by the client's chunk building and upload. Driftload does not touch the sending or the generation side. Under the pack's Embeddium the upload cap is off anyway.
- Directional unload would free chunks behind a player who is moving forward, but it is off by default. It frees memory; it does not bring chunks in sooner.
- Inference: for teleport and flight the mod does not change when new chunks arrive. A shipped configuration with `throttle.enabled` would delay uploads when many sections arrive together, but only where Embeddium is not installed.

## 5. Defaults

Defaults written by the mod on first client start (`ChuckLiteConfig.setDefaults`, Measured by reading). The file is `config/chuck-lite.properties`, written by the mod at client setup if it is missing (the `ensureLoaded` path calls `save()`), not shipped by the pack.

| Key | Default | Effect when on |
|---|---|---|
| `throttle.enabled` | false | upload cap (only without Sodium/Embeddium/Rubidium and with `throttle.adaptive`) |
| `throttle.maxPerTick` | 12 | max loads per tick of the (unused) `ChunkLoadThrottle` |
| `throttle.adaptive` | true (written) | budget follows frame time (only read when throttle is on) |
| `throttle.targetFps` | 60 | target for the adaptive budget |
| `throttle.minPerFrame` | 4 | floor of the per-frame upload budget |
| `throttle.maxPerFrame` | 64 | ceiling of the per-frame upload budget |
| `directional.enabled` | false | directional unload |
| `directional.retentionAngle` | 120 | cone of chunks kept ahead (degrees) |
| `memory.enabled` | false | memory pressure unload and `System.gc()` |
| `memory.thresholdPercent` | 75 | heap percentage that triggers it |
| `memory.aggressiveUnloadCount` | 8 | chunks dropped per trigger |
| `renderDistance.enabled` | false | render distance clamp |
| `renderDistance.min` | 2 | clamp floor |
| `renderDistance.max` | 16 | clamp ceiling |

Main feature on by default? No. With the defaults, every feature gate is false: the upload cap is off, the render distance clamp is off, the directional unload is off, the memory unload is off. The mod runs its tick and frame hooks and the join flag, which change nothing the player sees. The main feature in the description (smoothing the join, teleport and flight chunk work) therefore does not run by default (Measured by reading, consequence of the gates).

Default key bindings: none. No `KeyMapping` or key registration exists in the jar (grep of every class, Measured). The only player input is the client command `/chunk-lite`. The key rule (`.claude/refs/notes.md` line 11) is not affected.

## 6. Dependencies and side

- Required mods: only Forge `[47,)` and Minecraft `[1.20.1,1.21)` (`mods.toml`, Measured). Both are satisfied by the pack (Forge 47.4.28, Minecraft 1.20.1).
- Installed? Not applicable: no mod dependency, no library, no Jar-in-Jar (the jar contains only its own classes, assets and `pack.mcmeta` with `pack_format` 15; Measured from the zip listing). Cupboard, Carbon Config and similar are not needed.
- Optional dependencies: none declared.
- Side: client. Evidence (Measured by reading): both Mixins are in the `client` list of the Mixin config; the mod constructor returns on a non-client dist; the Forge and Minecraft dependency entries say `side = "CLIENT"`. No `clientSideOnly` flag in `mods.toml`. The CurseForge file for 1.03 has no environment tag (`gameVersions` is `1.20.1` and `Forge`); the 1.01 file was tagged `Client`. Setting in the pack: `side = "client"` (a metafile must be written by packwiz from the listing, which gives no environment data for this file, so set it by hand when it is added).
- Saves and servers: the server ignores the mod (no server code). A dedicated server does not need it; a player joining a server with it installed gets the same server behaviour.

## 7. Conflicts with the installed mods

Same function among installed mods (Measured by reading the installed mods' names and the notes):
- No installed mod is a chunk-loading or chunk-upload mod with the same job. The nearest are the pack's own chunk-side mods: Embeddium (renderer, owns the upload path), Distant Horizons (its own LOD renderer, separate chunk handling), Turbo for Distant Horizons (generation of the DH ring), Fast Noise (generation), ModernFix (`mixin.perf.remove_spawn_chunks`, and its `cause_lag_by_disabling_threads` Mixin on `ChunkRenderDispatcher`'s constructor). None of them shares Driftload's hook method.
- Options the installed mods already ship for the same problem: not read. Embeddium 0.3.31 replaces the vanilla chunk renderer that the upload cap hooks (inference from the Sodium check in the code). The pack sets render distance 8 with Embeddium and Oculus (brief); the Embeddium settings are in `.claude/refs/settings.md`, not re-read here.

Mixin scan of this jar against the installed set (`mixin_scan.py` on the jar, `mixin_overlap.py` against `installed-mixins.tsv`, Measured):
- The candidate has 4 rows: 2 `CLASS` rows and 2 method rows (`Inject` on `ChunkRenderDispatcher.uploadAllPendingUploads` at `HEAD`; `ModifyVariable` on `ClientChunkCache.updateViewRadius` at `HEAD`, `argsOnly`).
- The installed index holds 196 mod folders (`installed/`), of which 152 jars have Mixin rows (`installed-mixins.tsv`).
- Hard conflicts (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method): 0.
- Shared method (not a hard conflict): `ClientChunkCache.updateViewRadius`. `create-steam-n-rails` (`com.railwayteam.railways.mixin.conductor_possession.ClientChunkCacheMixin`) has an `@Inject` on `updateViewRadius` at `INVOKE` of the `ClientChunkCache$Storage.<init>(ClientChunkCache, I)` call. Driftload's `@ModifyVariable` at `HEAD` changes the radius before that call. Only when `renderDistance.enabled` is true would the two interact, and then Steam 'n' Rails would get the clamped value (inference on the order; not run).
- Chunk-upload method `ChunkRenderDispatcher.uploadAllPendingUploads`: no installed Mixin hooks it (Measured by the index: 0 rows for that method). Embeddium's Mixin on `ChunkRenderDispatcher` is a `ModifyVariable` on the constructor (not the same method). So the cap has no Mixin partner beyond the Sodium check.
- Installed mods with Mixins on `ClientChunkCache` (no hard conflict): AsyncParticles (`onLightUpdate`), BetterF3 (class rows only), Create 6.0.8 and Superb Warfare (Flywheel `onLightUpdate`, `ClientChunkCacheMixin`), Create Steam 'n' Rails (above).
- Installed mods with Mixins on `ChunkRenderDispatcher` (class rows and `RebuildTask` hooks): Bedrockoid, BetterF3, Embeddium, ModernFix, Oculus, OBE, Create and Superb Warfare (Flywheel `RebuildTask`). None hooks `uploadAllPendingUploads` or `updateViewRadius`.
- Distant Horizons 3.3.3 and Turbo 1.6.0: no Mixin on the two target classes (index rows for those classes: none, Measured).
- Thread safety with modded worldgen (Twilight Forest, Deeper and Darker, others): not applicable, the mod does not touch generation.
- Memory and threads: the mod adds no thread. The memory unload, when on, calls `System.gc()` on the render thread (`ClientChunkOptimizer.tick` path), at most every 600 ticks.
- New library: none.

## 8. Issues

- Compatibility: no issue reading possible (GitHub issues not reachable). From the code: the upload cap is disabled by design under Sodium, Embeddium and Rubidium, so its one upload feature does nothing with the pack's Embeddium (Measured by reading).
- Conflicting: none found in the Mixin index (see section 7).
- Bugs (from the code, Measured by reading): `ChunkLoadThrottle.schedule` has no caller, so the throttle queue is dead code; `ClientChunkOptimizer.isJoining()` has no caller, so the join window is dead; the stats command says `v1.02` against the jar's 1.03.
- Heavy: none measured (not run).
- Complicated: not assessed.
- Game balance: not applicable.
- Issue numbers and links: none readable. The GitHub tracker from `mods.toml` is https://github.com/1efan/ChuckLite/issues (not reached).

## 9. Checks

`Func` ✓ (the code read from the jar, all four parts and the gates) · `Future` ~ (CurseForge dates and downloads read; the last commit and the issues are not readable, the repository is not reachable from this session) · `DL` ✓ (CurseForge only, not on Modrinth; the API counts read 2026-12-07) · `Build` ✓ (jar hash matches the CurseForge file; `mods.toml` read: Forge 1.20.1, no dependency; not run) · `Conf` ✓ (196 installed mod folders, 152 jars with Mixin rows, 0 hard conflicts; one shared method, Steam 'n' Rails, not hard).

## 10. Not checked

- Repository (https://github.com/1efan/ChuckLite): not reachable. The GitHub API answers 403 for this session, `git clone` needs credentials, the page answers 404 to WebFetch. So no source tag was read, no commit date, no issues, no README. Behaviour is read from the jar only (the jar's classes are the code of the released build, which is what the pack would run).
- Issue tracker and CurseForge comments: not reached (the issue page is 404 to WebFetch; the CurseForge website is blocked by Cloudflare).
- Wiki https://1efan.github.io/ChuckLite/: 404, not read.
- Vanilla names: the Mixin targets use SRG names through the refmap (`m_104416_`, `m_194417_`, `f_112675_`); the vanilla 1.20.1 Minecraft jar is not in the work directory, so the mapping of those names was not checked against the game.
- The budget update formula (`AdaptiveBudget.update`) was not read in full; only its inputs and bounds were.
- Runtime behaviour: not run. The claims about joins, teleports and flight have not been measured in a game.
- Compatibility with Lithium: Lithium is not installed here, so it was not checked.
- Oculus and shader packs: not checked beyond the Mixin index.
- Whether the mod's client config would be skipped if shipped under `extra/config/` (the rule of CLAUDE.md about files the mod creates before Default Options runs): inference from the timing of `onClientSetup`, not tested.
- The CurseForge API `downloadUrl` is null for this file; the file was taken from the ForgeCDN mirror, and its hashes match the API.
