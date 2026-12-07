# Profile: StutterFix Reforged (`stutterfix-reforged`)

Profiler output for the topic `chunk-loading`. Facts only; the comparison is the `synth` run's. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/stutterfix/` (jar, clones, scan outputs).

Top line: no stopper in the metadata. The jar loads on Forge 47.4.28 and Minecraft 1.20.1 by its `mods.toml` (not run in a game). One risk for a dedicated server (not run): its Mixin config applies client classes on every side (section 6).

Correction to the row: the candidate is on CurseForge (project 1663160, same slug, same file hash), not "not found".

## 1. Identity

- Name: StutterFix Reforged (`mods.toml` displayName). Kind: mod.
- Slug (Modrinth, packwiz metafile name): `stutterfix-reforged`. Modrinth id `hj1lffDS`.
- Modrinth: https://modrinth.com/mod/stutterfix-reforged (Measured: project JSON, `api.modrinth.com/v2/project/hj1lffDS`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/stutterfix-reforged (project 1663160, Measured: CurseForge API `/v1/mods/1663160`). Same author (`manel740`), same file name and SHA-1 as the Modrinth file.
- Repository: Modrinth `source_url` is https://github.com/manel740/StutterFix-Reforged; CurseForge `sourceUrl` is https://github.com/manel740/StutterFix-Reforged-Unofficial-Forge-Port. Both shallow clones (`--depth 1`) returned the same commit `c06d50f` (author date 2026-10-08, "Update gradle.properties") and identical `src/` trees (Measured).
- Official site: none listed (Modrinth and CurseForge wiki and site fields empty; Measured). Discord: none.
- Upstream: the README says the repository is an unofficial Forge port of the Fabric StutterFix by wisecase2 (Claimed, README). Not read. The separate CurseForge project `stutterfix` (1409618, 1.57 M downloads, last modified 2025-12-21) is another project under the same name; the README does not say it is the upstream (not checked).
- License: MIT (Modrinth and `LICENSE`, Measured).
- Categories: optimization, utility (Modrinth, Measured).

## 2. Release

- Newest file for 1.20.1 Forge: `stutterfix-1.20.1-0.2.4-forge.jar`, version 0.2.4, release type `release`, date 2026-09-04 (Modrinth `date_published` 2026-09-04T00:32:03Z; CurseForge `fileDate` 2026-09-04T00:25:24Z).
- Hash (Measured on the downloaded jar, 27,044 bytes): sha1 `8a1345ed856441f0413394ea5be40e2cc34fa86b`; sha512 matches the Modrinth value (`729748d4...f1d39`). CurseForge lists the same sha1.
- Loader and range from the jar's `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, dependencies `forge` `[47,)` and `minecraft` `[1.20.1,1.21)`, both `mandatory=true`. Modrinth and CurseForge both tag the file `forge` and `1.20.1`. The pack has Forge 47.4.28 and Minecraft 1.20.1: in range.
- Internal version: the jar's `mods.toml` and `MANIFEST.MF` say `1.20.1-0.2.3-forge` (Implementation-Timestamp 2026-09-03T19:14:38-0500). The file is 0.2.4 by name and by the listing; the internal string was not updated (Measured). The repository's `gradle.properties` says `mod_version=1.20.1-0.2.4-forge`.
- Other files: CurseForge also has `stutterfix-1.20.1-0.2.3-forge.jar` (2026-08-22, `beta`, SHA-1 `7b7771bd...`). Modrinth has one version only (0.2.4).
- Loads on Forge 1.20.1: by metadata yes. Not run in a game (`–` for the run).
- Jar contents (Measured): 5 Mixin classes in `stutterfix.mixins.json` (`required: true`, `compatibilityLevel: JAVA_17`, plugin `StutterFixMixinPlugin`, refmap `stutterfix.refmap.json`), 1 `MixinConfigs:` entry in `MANIFEST.MF`, and the classes `StutterFix`, `ThreadConfig`, `StutterFixOptionsGUI`. No `[[mixins]]` in `mods.toml`; the manifest is how Forge finds the config.

## 3. Downloads and future

- Downloads, counted 2026-12-07:
  - Modrinth: 901 (project total, and the one version's count). Followers 1.
  - CurseForge: 8,926 (project total). File 0.2.4: 1,043. File 0.2.3: 783.
- Last release: 0.2.4, 2026-09-04 (Modrinth and CurseForge, Measured). CurseForge `dateModified` 2026-09-16 (metadata, not a file).
- Last commit: 2026-10-08 (`c06d50f`, "Update gradle.properties"), after the 0.2.4 file. The jar's classes match the repository for the four classes checked (fields, `validateConfig`, the executor code; Measured with `javap`). Not a full rebuild, so whether the commit changes behaviour is not known.
- Open issues: 0 open on the GitHub issue page (WebFetch of `github.com/manel740/StutterFix-Reforged/issues`, filter `is:issue state:open`, "No results"; Measured by a summarising fetch, so treat it as likely). Closed issues not counted. The GitHub API was refused for this repository (403: access not enabled for the session), so the list and the commit history beyond one commit could not be read through `gh`.
- Direction: the Modrinth text describes 0.1.8 ("allows you to configure threads, I added a new option in the menu") and the repository README describes the current options (Claimed). No roadmap found.
- Activity: one release per file, 2 files in total on CurseForge, 1 on Modrinth; the Forge file has been on both sites since 2026-09-04.

## 4. Function

Claimed (Modrinth description, README): "reduces stuttering when generating new chunks"; "configures the main threads of the game". Measured from the source and jar:

- Worker pool (the one change that matters for chunks). `utilMixin` (`@Mixin(Util.class)`) replaces `Util.backgroundExecutor()` with `@Overwrite`. The replacement is a `ForkJoinPool` with `count` threads (async mode `true`) instead of vanilla's pool. Thread names `Worker-Main-N`. Workers with a number above `count/2` (`priority cut`) get thread priority 1 (`Thread.MIN_PRIORITY`). The pool is created once, on first use.
- The pool is used by whatever calls `Util.backgroundExecutor()`. Measured by byte scan of the 196 installed jars: 26 classes call it (`net/minecraft/Util`, SRG `m_183991_`, the jar's own name for the method). Among them, worldgen: Twilight Forest `ChunkGeneratorTwilight` (two methods, bytecode: `createBiomes`- and `fillFromNoise`-shaped signatures call it), ModernFix `ChunkGeneratorMixin` (structure ring positions, `generateRingPositions`). Also Ad Astra, AE2 datagen, Ambient Sounds, Puzzles Lib, Touhou Little Maid, Irons Lib and others (client or data code). Not checked: which vanilla 1.20.1 chunk tasks use the pool (no unobfuscated vanilla jar here; the local `server-1.20.1.jar` is obfuscated for `Util`).
- Distant Horizons 3.3.3 and Turbo 1.6.0 do not call the pool in their own code: DH's only reference is a Forge Mixin that injects at HEAD into `Util.backgroundExecutor` (see section 7); Turbo's one reference is `DemoKeys.clear()`, a key-demo class. Their worker threads are their own (Measured by byte scan and `javap`).
- Render thread priority: `MinecraftClientMixin` injects at the head of `Minecraft.run()` and calls `setPriority(renderThreadPriority)`. Default 10 when the CPU has more than 4 logical processors, otherwise 5.
- Server thread priority: `MinecraftServerMixin` injects at the head and tail of `MinecraftServer.runServer()` and sets `serverThreadPriority` (default 8, or 5 with 4 or fewer processors). It resets at the tail. `runServer` is the main loop of the integrated and the dedicated server (inference from vanilla naming; the class and method exist in the 1.20.1 server jar, Measured).
- Thread.yield removal: `RemoveYieldMixin` redirects the `Thread.yield()` call in `Minecraft.runTick(Z)V`. It calls `Thread.yield()` unless `renderRemoveYield` is true, so the default is vanilla behaviour (Measured). Automatically off when VulkanMod is present (`StutterFixMixinPlugin`, reads `LoadingModList`).
- Options screen: `OptionsScreenMixin` adds a "StutterFix Options" button to Options (unless `hideGui`) and a screen with the five values.
- What it does not do (Measured): it does not change the chunk map, tickets, the chunk queue or the order of chunk tasks; it does not change what is generated or sent; it does not cache or pregenerate; it does not change the view distance; it adds no key binding (grep for `KeyMapping` and key registration: none).

How it works in one line: it replaces the shared background pool with a smaller one (fewer threads, some of them at minimum priority) and sets the priority of the render and server threads.

Category: stutter and thread tuning (utility/optimization), not a chunk loader or generator (Claimed category and Measured function).

Where the description and the source disagree:
- The description says it "reduces stuttering when generating new chunks". The source reduces the number of threads that run `Util.backgroundExecutor()` work. Fewer threads is less contention, and the author's option text says "the smaller the value, the slower the chunk generation" (Claimed, Modrinth body). So the mod trades generation speed for stability; the source does not show a chunk-specific path.
- The Modrinth body says the "default configuration reduces stuttering". The defaults are CPU-count formulas (section 5).
- Priorities: the README and the ModernFix option text both assume the Java implementation respects priorities. On Linux the HotSpot default ignores `Thread.setPriority` (inference from the JVM default `ThreadPriorityPolicy=0`; not run). On Windows the priorities take effect (inference).

## 5. Defaults

Config file: `config/stutterfix-config.json` (Measured, `StutterFix` constructor: `ThreadConfig.readConfig("stutterfix-config.json")`, path = `FMLPaths.CONFIGDIR`). Keys are the public fields in snake case (Gson `LOWER_CASE_WITH_UNDERSCORES`, `PRIVATE` excluded; Measured from the code). The file is written on every launch, on both sides, from the common constructor (`saveThread`).

| Key | Default (formula, N = logical processors) | Meaning | Hardware-dependent |
|---|---|---|---|
| `main_worker_executor_count` | min(max(N-1, 1), 255 or the `max.bg.threads` cap), and N-5 when N ≥ 6, else 1 | worker threads of `Util.backgroundExecutor` | yes |
| `main_worker_executor_priority_cut` | count / 2 | workers above this number get priority 1 | yes |
| `render_thread_priority` | 10 if N > 4, else 5 | render thread (`Minecraft.run`) | yes |
| `server_thread_priority` | 8 if N > 4, else 5 | server thread (`runServer`) | yes |
| `render_remove_yield` | `false` | removes the `Thread.yield` call in `runTick` | no |
| `hide_gui` | `false` | hides the Options button | no |

Examples of the worker count (Measured from the formula): N = 4 → 1 worker (priority cut 0); N = 6 → 1; N = 8 → 3 (cut 1; with the default cut, 2 of the 3 workers get priority 1); N = 12 → 7 (cut 3); N = 16 → 11 (cut 5). Vanilla's count for the same N is N-1 (or N-3 when ModernFix sets `max.bg.threads`, see section 7).

Clamping (Measured, `validateConfig`): count 1 to N; cut 0 to N; priorities 1 to 10.

Is the main feature on by default? The thread pool replacement is on by default (the Overwrite is not switched off by any key). `render_remove_yield` is off, so that part is off by default.

Shipping: the count and the priorities depend on the processor count, so the pack must not ship them (CLAUDE.md, Rules: "Do not ship hardware-dependent values such as thread counts"). `render_remove_yield` and `hide_gui` are the only keys that could be shipped; the default is the value the pack would ship. Because the mod writes `config/stutterfix-config.json` in its constructor on every launch (before Default Options runs), a client config under `defaultoptions/extra/config/` would be skipped, so a shipped file would have to go in `config/` (CLAUDE.md, Rules: client config created early by a mod). Not shipped now (not installed).

Key bindings (key rule, `.claude/refs/notes.md` line 11): the mod binds no key (Measured: no `KeyMapping`, no key registration in the source). Nothing to check against the key rule.

## 6. Dependencies and side

- Required mods: none besides Forge `[47,)` and Minecraft `[1.20.1,1.21)` (Measured, `mods.toml`). No Modrinth or CurseForge dependency is listed for the file (Modrinth `dependencies` empty; CurseForge `dependencies` empty). Installed: Forge 47.4.28 and Minecraft 1.20.1 are in range. No library to add.
- Side, from the listings: Modrinth version `environment` `client_only`, project `client_side` `required`, `server_side` `unsupported` (Measured). CurseForge file `gameVersions` `Client`, `1.20.1`, `Forge` (Measured).
- Side, from the jar (Measured by reading):
  - The Mixin config applies to every side (`MixinConfigs` in the manifest; the plugin returns true for all mixins except `RemoveYieldMixin` with VulkanMod).
  - Targets that exist only in the client: `net.minecraft.client.Minecraft` (`MinecraftClientMixin`, `RemoveYieldMixin`), `net.minecraft.client.gui.screens.OptionsScreen` (`OptionsScreenMixin`, extends `Screen`).
  - The 1.20.1 server jar (`nomod/vanilla/.../server-1.20.1.jar`, Mojang's) has no entry under `net/minecraft/client/` (0 entries, Measured). So on a dedicated server those target classes are absent. Whether Mixin then fails the config (`required: true`) was not run (inference: a missing target in a required config stops the load; this is the usual crash of a client mixin on a server).
  - `mods.toml` marks the dependencies `side="BOTH"` and sets no `clientSideOnly`, so the jar alone does not say it is client-only; the listings do.
- The metafile side would be `client` (inference from the listings and the client targets). The dedicated server would need it left out. Not decided (facts only).

## 7. Conflicts with the installed mods

Same function installed? No chunk loader, no thread-pool tuner, no pregenerator in the installed set (Measured from `installed/`). The installed mods with a related option:

- ModernFix 5.27.91 (installed, `modernfix-mixins.properties` in the pack has only `mixin.perf.remove_spawn_chunks=true`):
  - `perf.thread_priorities` (its description: "Adjusts the worker and server thread priorities to be lower than the client thread... provided that the Java implementation in use respects priorities"). Measured in the jar: its `UtilMixin` wraps the vanilla executor's thread factory (priority 4) in `makeExecutor`; its `IntegratedServerMixin` sets the integrated server thread to priority 4. Its default: not read (the option is checked with `isOptionEnabled`; the default value is in `ModernFixEarlyConfig`, not decoded). Not shipped in the pack.
  - `AdjustThreadCount` (under the same option name family, checked with `isOptionEnabled`): sets the system property `max.bg.threads` to max(N-3, 1) when that property is not set. StutterFix reads `max.bg.threads` (cap for its count). The two give the same StutterFix count (N-5 for N ≥ 6), so their order does not change the default count (Measured by formula).
  - Both mods set the integrated server thread priority (ModernFix 4, StutterFix 8 or 5). Whichever runs last wins; the order was not read (not decided).
- Distant Horizons 3.3.3 (installed): its Forge Mixin `MixinUtilBackgroundThread` injects at HEAD into `Util.backgroundExecutor()` (Measured in the jar, `javap`): for a DH thread (`DhApi.isDhThread()`) it returns a `RunOnThisThreadExecutorService`. StutterFix `@Overwrite`s the same method.
- Turbo 1.6.0 (installed): no hook on the pool (section 4).

Mixin scan (run 2026-12-07):
- Candidate: 1 jar, 11 Mixin rows (scan: `mixin_scan.py`; file `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/stutterfix/cand.tsv`).
- Index: `installed-mixins.tsv` holds 11,274 rows from 151 of the 196 installed jars (the other 45 have no Mixin row).
- `mixin_overlap.py` result: 21 pairs on the same class and method, 0 hard conflicts by the script (output in `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/stutterfix/overlap.md`).
- By hand, one hard conflict the script missed: the candidate's `@Overwrite` of `Util.backgroundExecutor` (written as `m_183991_`, the SRG name; the script compares names as written and the index has `backgroundExecutor`) against Distant Horizons' `@Inject` at HEAD of the same method (`net.minecraft.Util`, Forge row of DH 3.3.3). This is an Overwrite on a method another mod hooks, a hard conflict by the project's rule. What Mixin does with it was not run. One forum reply (secondhand, not checked) says an injector at HEAD stays in place when the method is overwritten (spongepowered forum, "Are Final mixins overwritten by normal Forge transformers?"). So the likely result is: DH's HEAD check still runs, and the StutterFix body runs for the other threads. Not confirmed.
- The other overlaps (not hard by the rule):
  - `Minecraft.run` HEAD inject: architectury-api, balm.
  - `Minecraft.runTick` Redirect of `Thread.yield()`: other Mixins on `runTick` (asyncparticles, chloride, embeddium, ixeris, xaeros-world-map) target other calls; no other Redirect of that `Thread.yield`. The candidate's redirect is a no-op by default.
  - `OptionsScreen.init` inject: DH and weather-refined (plain injects).
  - `MinecraftServer.runServer` inject: ModernFix (plain inject).
- Worldgen hazards (thread safety): the candidate does not add a thread; it changes the pool size and priorities. The pool is shared by Twilight Forest's `ChunkGeneratorTwilight` and ModernFix's ring code (section 4). A smaller pool changes the time those tasks take, not their safety (inference; not run). The candidate reads no mod's data.
- Fast Noise (`zfastnoise`), Turbo and DH with the candidate: no Mixin overlap found (Turbo and Fast Noise do not hook the pool or the render/server thread).

Other facts for the researcher:
- The Modrinth and CurseForge listings say Client; the jar's Mixins are Client-side plus one server Mixin (section 6).
- The VulkanMod guard exists; VulkanMod is not installed.
- `max.bg.threads` is a JVM system property. A user can set it on the command line. Not checked in the pack's `user_jvm_args.txt` (not present).

## 8. Issues

Headings only where a point exists. Issues are counted from the GitHub page (0 open). Cited points are from the source, the README and the listing unless marked.

- Conflicting (found by reading, not reported): `@Overwrite` of `Util.backgroundExecutor` with Distant Horizons' HEAD inject on the same method (section 7). Not reported in the tracker; no issue number. Status: unverified in game.
- Compatibility:
  - The Mixin config applies client classes on every side; a dedicated server would be affected (section 6). Not reported; not run.
  - Priorities do nothing on Linux by default (inference; the ModernFix option text says the same). The pack's server runs Linux. Not reported.
- Bugs: none in the tracker (0 open; closed not counted). Source-level: the `ForkJoinPool` workers are created with a `NEXT_WORKER_ID` counter that is not reset per pool (the counter is a local of `loadMainWorkerExecutor`, so each reload restarts it; no bug seen; Measured by reading).
- Heavy: no. Not a cost issue by its code (no thread is added).
- Complicated: five settings, a hardware formula per key, and the Modrinth text (0.1.8) describes options differently from the 0.2.4 source (Measured by reading the two texts).
- Game balance: the author says fewer workers mean "slower chunk generation" (Claimed, Modrinth body). The pack's worldgen (Twilight Forest, DH and Turbo at their own thread counts) would be affected only through the shared pool (section 4).

## 9. Checks

`Func` ✓ (source and jar read: `utilMixin`, `StutterFix`, `ThreadConfig`, the Mixins, `javap` of the jar's classes) · `Future` ~ (release, commit and downloads read; the issue list through a summarising fetch; closed issues not counted; the GitHub API refused) · `DL` MR+CF ✓ (901 Modrinth, 8,926 CurseForge, file counts; date 2026-12-07) · `Build` ✓ (`mods.toml` read: Forge `[47,)`, Minecraft `[1.20.1,1.21)`, no mandatory mod, sha1 checked; not loaded in a game) · `Conf` ~ (151 of 196 installed jars with Mixin rows scanned; script 0 hard, hand check 1 hard: DH's HEAD inject on `Util.backgroundExecutor`).

## 10. Not checked

- Run: nothing was started. The jar was not loaded (no game, no dedicated server). The Mixin result on DH's injector, and what happens on a dedicated server, are inference.
- Vanilla 1.20.1 chunk code: which chunk tasks use `Util.backgroundExecutor` (no unobfuscated Minecraft jar here; the local server jar is obfuscated for `Util`). The `GridLayout$RowHelper` target of `OptionsScreenMixin` was not verified against vanilla.
- The full git history (GitHub API refused for this repository; a `--depth 1` clone was read) and closed issues.
- The ModernFix `perf.thread_priorities` default value (not decoded from `ModernFixEarlyConfig`).
- The reason the CurseForge project `stutterfix` (1409618) is linked to the upstream name (not read).
- Java thread priorities on Windows and the JVM flags on the pack's server (inference; not run).
- The Modrinth and CurseForge download numbers are a snapshot on 2026-12-07.
- Whether the repository's code at `c06d50f` is what the 0.2.4 jar was built from (four classes match by `javap`; the rest was not compared).
