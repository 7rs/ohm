# Profile: FastChunkGen (`fastchunkgen`)

Topic: chunk-loading. Profiled 2026-12-07 by mod-profiler. Facts only; the comparison is the `synth` run's.
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/fastchunkgen/` (jar in `jar/`, shallow clone in `src/`, scan output `cand.tsv`, `scan.log`, `overlap.md`, `overlap.log`).

Stopper: none. The jar loads on Forge 1.20.1 by its `mods.toml` (not run in a game).

## 1. Identity

- Name: FastChunkGen. Slug: `fastchunkgen`. Kind: mod (server-side worldgen, chunk IO and chunk scheduling; a Forge port of C2ME, per the author).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/fastchunkgen (project 1628827). Modrinth: none. A Modrinth search for `fastchunkgen` returned 0 hits on 2026-12-07 (Measured).
- Repository: https://github.com/shuttheirprayer/FastChunkGen (CurseForge `sourceUrl`, Measured by API). The CurseForge `issuesUrl` and the README point to https://github.com/Linggango/FastChunkGen/issues (Measured). The jar's `mods.toml` gives `issueTrackerURL` Linggango and `displayURL` Linggango (Measured by reading).
- Official site: the CurseForge page. Wiki: none (CurseForge `wikiUrl` is null, Measured).
- Authors (`mods.toml`): Misanthropy, RelativityMC, ishland (Measured by reading).

## 2. Release

- Newest 1.20.1 Forge file: `fastchunkgen-0.48-all.jar`, CurseForge file id 10057071, release type 1 (release), file date 2026-12-05T11:25:32Z (CurseForge API, Measured). Size 1,476,199 bytes.
- Hash: SHA-1 `268ee246868db0fa3d51a3e67d83f284870903f3`. I downloaded the file from the CurseForge CDN link of the API and computed SHA-1 locally: it matches the CurseForge SHA-1 (Measured). CurseForge MD5 `9c6275b212487596179b00cfe702bbbc` (Claimed by the API; not recomputed).
- Loader and range, from `META-INF/mods.toml` in the jar (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `version = "0.48"`, Minecraft `[1.20.1,1.21)`, Forge `[47,)` (mandatory).
- Build tag: `gradle.properties` at the clone HEAD has `mod_version=0.48` and `minecraft_version=1.20.1`, `forge_version=47.4.22` (Measured by reading the clone; the jar's version agrees).
- Jar-in-Jar (Measured): `META-INF/jarjar/asyncutil-0.1.0.jar` and `META-INF/jarjar/mixinextras-forge-0.5.4.jar`. No separate library is needed.
- CurseForge file tags: `1.20.1`, `Forge`, `Server` (Claimed, platform tag). `gradle.properties` has `curseforge_sides=server` (Claimed, author build setting). See section 6 for the side.
- Loads on Forge 1.20.1: yes by the manifest and the Forge range. Not run (no game launch).

## 3. Downloads and future

- Downloads, CurseForge (API, read 2026-12-07): project 580,601 total; file 0.48 850 (two days old); 0.47 619; 0.46 2,767; 0.45 631; 0.44 738 (Measured). No Modrinth count (no Modrinth project).
- Release activity: the 1.20.1 file list from the API runs from 0.36 (2026-10-19) to 0.48 (2026-12-05); 12 files are listed in the first page of the API response, so there may be older ones (Measured). About 13 releases in 7 weeks (inference from the dates).
- Last commit: the shallow clone HEAD is `d4e4c93`, committer date 2026-12-05 14:21 +0300, message "overall faster worldgen and chunk saving" (Measured by clone). The remote has no tags (`git ls-remote --tags` printed none, Measured).
- Commit history and the full issue list: the GitHub API refused this repository for this session (HTTP 403, "repository not enabled"), so `gh api` could not list commits or issues. Not checked beyond the commit at HEAD.
- Open issues, read on the issue page (WebFetch, 2026-12-07; the closed tab shows none): #44 "Freeze/Crash with Prehistoric Fauna" (opened 2026-12-06), #43 "bug" (2026-12-05; contents not read), #41 "Slow overworld generation and temporary freezes with FastChunkGen 0.46 in a large Forge 1.20.1 pack" (2026-11-30), #37 "Exit Code 9 w/ FastChunkGen" (opened 2026-11-25, reopened 2026-12-03, open). Details in section 8.
- Direction: the README lists what is ported from C2ME and what is not (`client-uncapvd`, `notickvd`, `server-utils`, `natives-opts`, `opts-math` in its "Not ported" line, Claimed). No roadmap was read. The maintainer's last stated plan is "wait for more information" on #37 (Claimed, 2026-12-03).

## 4. Function

- Category: performance and bug fixes (CurseForge categories `Performance` and `Bug Fixes`, Claimed).
- What it is: one Forge mod with about 19 Mixin configs (`fastchunkgen-*.mixins.json`), each switchable in `config/fastchunkgen.toml`. Stages it acts on (Measured by reading the source and the Mixin rows):
  1. World generation on a worker pool: `threadedWorldGen` redirects the executor of `NoiseBasedChunkGenerator.fillFromNoise` and `createBiomes` (`MixinNoiseChunkGenerator`, two `Redirect` on `Util.backgroundExecutor()`), and hooks `ChunkMap.schedule` and `scheduleChunkGeneration`.
  2. Vanilla world generation micro-optimisations (noise sampling, aquifer, surface rules, density functions, jigsaw rewind, post-processing). Most of them are on by default and some are gated by other mods (section 7).
  3. Chunk scheduling and tickets: `DistanceManager` gets more concurrent chunk tasks per player (`playerTicketSlots`, section 5); mid-tick chunk tasks run between server ticks (`midTickChunkTasksInterval`, default 100,000 ns); fixes to chunk unloading and autosave.
  4. Off-thread chunk requests (`opts/chunk_access`): `ServerChunkCache.getChunk` at HEAD returns for requests from a thread other than the main thread through a future with an `ASYNC_LOAD` ticket. The main-thread path is unchanged (Measured by reading `MixinServerChunkManager`).
  5. Chunk IO: async load and save, a chunk data cache, the compression and NBT tweaks, and the `ChunkDataEvent` firing on the server thread (`ioSystem.*`). This module is switched off here by Harium (section 5).
  6. Lighting on its own thread (`threadedLighting`, on unless `lightbench` is loaded).
  7. Fixes for vanilla threading bugs (`fixes.*`, on by default).
  8. `uncapvd`: a view distance above 32 is allowed only when `maxViewDistance` is above 32 (off by default).
- What it does not do (Measured by reading): no client rendering, no LOD generation, no change to Distant Horizons' or Turbo's own code. The source has no pregeneration command (I did not search the whole source for one; the README lists none, Claimed).
- How it works, per the README and the source: a worker pool (`globalExecutorParallelism`) runs chunk generation, chunk IO and the lighting. The Mixin plugins decide per class whether to apply (`shouldApplyMixin`).
- Fast-travel case (player moves fast, teleports, flies, rides; chunks arrive late). Measured by reading:
  - Load order is still vanilla's priority queue. Nothing in the source reads player speed, velocity, elytra or teleport (grep for `teleport`, `velocity`, `elytra`, `speed` over the source: no hits).
  - What it changes is throughput: `playerTicketSlots` (`DistanceManager` `ChunkTaskPriorityQueueSorter` argument, a `ModifyArg`) raises the number of chunk tasks a player may have in flight from vanilla's 4 to the worker count (min 4, max 64; default `-1` means the worker count). More chunks of a fast move can be in flight at once.
  - Off-thread requests from worker threads (a mod or the generator asking for a chunk) are served without blocking, and a request made while the same region is still generating is cancelled and retried with a warning (`fcg$reportNestedLoad`). The main thread's own `getChunk` path is not changed.
  - Inference: this helps when many chunks are in the generation queue; it does not prioritise the chunks ahead of the player.
  - Open report: #44 (freeze after a teleport to a biome, Prehistoric Fauna, a mod that is not installed here) suspects features placed before their chunk exists. No maintainer reply.
- Where the description and the source disagree (Measured by reading unless stated):
  - README: "does multi-threaded chunk gen, async chunk IO". In this pack the async chunk IO is off because Harium is installed (section 5).
  - README (Mod Compatibility) says FastChunkGen "doesn't touch other mods config files". At mod start it sets three ModernFix options to `false` in memory with `System.setProperty("modernfix.config.<key>", "false")` and a call into ModernFix's config object (`ModCompat.disableModernFixOption`, called from `base/ModuleEntryPoint` static init, for `mixin.perf.release_protochunks` and `mixin.perf.worldgen_allocation`). The README does not mention this runtime change (the file is not touched).
  - README: "Tested on a 485 mod server" (Claimed, not checked).
  - Issue #37: the author states "FastChunkGen just grows the heap faster, it doesn't use more memory" (Claimed, the maintainer's reply).

## 5. Defaults

- Config file: `config/fastchunkgen.toml`, created by the mod at game start, with `"default"` values; unused keys are removed when the game closes (README, Claimed). The mod creates it itself, so a shipped copy under `config/defaultoptions/extra/config/` would be skipped (the Chloride and Oculus case in `CLAUDE.md`). Nothing is shipped now.
- Defaults that matter (from the source, Measured by reading; hardware values are per machine):
  - `ioSystem.async`: default `true`, but the config's `incompatibleMod("harium", "*")` (`threading/chunkio/ModuleEntryPoint`) turns it to `false` whenever Harium is loaded. Harium 2.0 is installed, so the chunk IO module (its `threading.chunkio` Mixins are gated by `ModuleMixinPlugin` on this flag) is off here. The source says "don't even use hariums mods to begin with" (comment in the source).
  - `threadedWorldGen.enabled`: on when `globalExecutorParallelism >= 3`, so on most machines (hardware).
  - `globalExecutorParallelism`: the CPU count minus 4 on the client and minus 2 on a server, capped by the heap in GiB divided by 0.6 (0.3 on J9). Hardware-dependent: do not ship it (`CLAUDE.md` rule).
  - `generalOptimizations.playerTicketSlots`: `-1` (uses the worker count, min 4, max 64).
  - `generalOptimizations.midTickChunkTasksInterval`: `100000` ns (its `incompatibleMod("dimthread")`, not installed).
  - `generalOptimizations.overrideModernFixWorldGenAllocations`: `true` (FCG's allocation patches are applied ahead of ModernFix's).
  - `generalOptimizations.reduceAllocations`, `optimizeScheduling`, `optimizeAsyncChunkRequest`, `autoSave.mode` (`VANILLA`), `vanillaWorldGenOptimizations.*`: on or vanilla by default.
  - `ioSystem.gcFreeChunkSerializer`: `false` (its README says it breaks `ChunkDataEvent.Save`, so mods with capability data would lose it).
  - `ioSystem.recoverFromErrors`: `true` (regenerates chunks that fail to load, as vanilla does; a chunk that fails is rebuilt, not reported).
  - `fixes.enforceSafeWorldRandomAccess`: `false` (logs unsafe off-thread world-random access, rate-limited to one warning per minute).
  - `fixes.disableLoggingShutdownHook`: `true` (a dedicated server that hangs is forced to exit after 30 s).
  - `maxViewDistance`: `32` (the pack's render distance 8 and the server's view distance are below it, so `uncapvd` stays off).
- Keys that would have to be shipped if a value differed: `config/fastchunkgen.toml` (enforced server settings go under `config/`, not `extra/config/`). No value is needed now; this profile does not recommend one.
- Default key bindings: the mod has no key binding (grep for `KeyMapping`, `KeyBinding` and `registerKey` over the source: no hits, Measured). Nothing to check against the key rule.

## 6. Dependencies and side

- Required by `mods.toml`: Forge `[47,)` (installed 47.4.28, in range) and Minecraft `[1.20.1,1.21)` (installed, in range). No other mandatory or optional dependency is declared (Measured by reading). Installed: yes for both.
- Bundled libraries (Jar-in-Jar): asyncutil 0.1.0 and MixinExtras 0.5.4. The installed jars bundle MixinExtras in 16 copies from 0.2.0-beta.8 to 0.5.5 (Measured by reading the nested `META-INF/jarjar` of the 196 installed jars). Forge loads one version per id (the highest in range, inference); 0.5.5 is in Enhanced Celestials 2 Core and Iron's Lib (Measured).
- Embeddium: `compileOnly` in the build; the `client/embeddium` page adds FCG's options to Embeddium's menu. Not declared in `mods.toml`. Whether the page is guarded when Embeddium is missing: not checked.
- Side: the jar has no `clientSideOnly` and its `mods.toml` lists Forge and Minecraft with `side = "BOTH"` (Measured by reading). The worldgen and chunk IO run on the server, and a singleplayer or LAN world runs them on the integrated server. The CurseForge tag and `curseforge_sides=server` say server (Claimed). Set `side = "both"` if added, and check the side that packwiz writes, since it takes the CurseForge environment.
- Not required: Cupboard, Carbon Config, C2ME. No install needed.

## 7. Conflicts with the installed mods

- Installed mods with the same function or overlap: Fast Noise (`zfastnoise` 1.0.13), ModernFix 5.27.91 (worldgen allocation and `release_protochunks`), Harium 2.0 (NBT and chunk IO), Turbo for Distant Horizons 1.6.0 (partly: Turbo draws distant terrain from noise and, with `exact_radius` 16, uses the real generator in singleplayer, so a faster real generator helps that ring; inference from the brief). Lithium, Radium, Canary, C2ME and Noisium are not installed.
- Options that installed mods already ship (for "no mod" only; this candidate is a mod):
  - ModernFix `mixin.perf.release_protochunks` default on, off when `c2me` or `moonrise` is loaded (read from `ModernFixEarlyConfig.class` by javap). FCG sets it off in memory when ModernFix has it on.
  - ModernFix `mixin.perf.worldgen_allocation`: default not located in the jar. `config/modernfix-mixins.properties` of the pack has no line for it or for `release_protochunks` (Measured by grep), so ModernFix's default applies.
- Mixin scan of the jar against the installed index: `mixin_scan.py` read the jar (651 Mixin rows from this jar, `cand.tsv`), `mixin_overlap.py` compared them with `installed-mixins.tsv` (196 installed jars). 175 method-level pairs with installed Mixins; 6 hard-conflict rows by the project rule (Redirect or ModifyConstant on the same call, or Overwrite on a method another mod hooks), output `overlap.md`:
  1. Harium (`harium`, `lithium.mixin.alloc.nbt.NbtCompoundMixin`): `@Overwrite` on `CompoundTag.m_6426_` and FCG `opts.allocs.mixin.MixinNbtCompound` `@Overwrite` on the same method. FCG skips this mixin only with recoleta or a Lithium-family mod (lithium, radium, canary, `ModCompat.LITHIUM_FAMILY`), and Harium is not in that list, so both apply (inference from the gate; not run).
  2. Harium `@Redirect` on the `CompoundTag.<init>` call `Maps.newHashMap()`, and FCG `MixinNbtCompound` `@Redirect` on the same call. Same call hooked by two Redirects (hard by the rule).
  3. ModernFix 5.27.91 `@Overwrite` on `MaterialRuleList.m_207387_` (`MaterialRuleListMixin`), and FCG `opts.allocs.mixin.noise.MixinChainedBlockSource` on the same method.
  4. ModernFix `@Overwrite` on `SurfaceRules$Context.m_189576_` (`SurfaceRulesContextMixin`), and FCG `surfacebuilder.MixinMaterialRuleContext` on the same method.
  5. ModernFix `@Overwrite` on `SurfaceRules$SequenceRule.m_183550_` (`SequenceRuleMixin`), and FCG `surfacebuilder.MixinMaterialRulesSequenceBlockStateRule` on the same method.
  6. ModernFix `@Overwrite` on `NoiseChunk.m_209213_` (`NoiseChunkMixin`), and FCG `opts.worldgen.vanilla.mixin.noise_chunk_wrap.MixinNoiseChunk` on the same method.
  - Rows 3 to 6 are gated by ModernFix's `worldgen_allocation`, which FCG switches off in memory when ModernFix has it on. Whether ModernFix's Overwrites still apply depends on the order in which the two decide (ModernFix's Mixin plugin reads its option, FCG's `ModuleEntryPoint` static init sets it). Not verified (no run).
- Read by hand (the script compares names as written, so these are not flagged):
  - Fast Noise (`zfastnoise`): it redirects `NoiseBasedChunkGenerator.m_213974_` (`fillFromNoise`) on `LevelChunkSection.m_62981_()` and `Set.add` (its cancel code), and `m_224291_` (populate biomes) on `ChunkAccess.m_183442_`; it wraps `m_224324_` (populate noise). FCG redirects `fillFromNoise` and `createBiomes` on `Util.backgroundExecutor()`, and overwrites `m_224284_` and `m_247703_` of the same class. The same two methods, but different calls, so no hard conflict by the rule. The SRG-to-name mapping is inference from the method signatures and FCG's own `m_213974_` use; not run. The FCG README says compatible.
  - Structure Layout Optimizer: FCG's jigsaw rewind hooks (`MixinPlacer`, `WrapOperation` on `Iterator.next` and on `Rotation.getShuffled`) share `JigsawPlacement$Placer.tryPlacingChildren` with it. FCG applies this module only when `structure_layout_optimizer` is not loaded (`opts/worldgen/vanilla/MixinPlugin`, Measured by reading), so with SLO installed there is no overlap from FCG.
  - Distant Horizons 3.3.3: DH injects into `ChunkMap.save` and wraps `ChunkSerializer.write` and `ChunkMap.write` inside it. FCG's chunk save hooks on `ChunkMap.save` are in `threading.chunkio` (off with Harium) and `rewrites.chunk_serializer` (off by default). So no active overlap here; with Harium removed the save path would overlap (inference).
  - Turbo for Distant Horizons 1.6.0: `@Inject` on `StructureTemplate$Palette.<init>`; FCG injects at RETURN on the same method (threading fixes, on by default). Inject with Inject: not hard by the rule. Not run.
- Thread-safety hazard with the installed worldgen mods: the installed worldgen-relevant mods are The Twilight Forest, Deeper and Darker, End Remastered, The Aether, Ad Astra, Ice and Fire CE, Structure Layout Optimizer. FCG runs chunk generation on its own pool when `threadedWorldGen` is on (default on here, hardware-dependent). It fixes several vanilla threading bugs (on by default) and warns on off-thread world-random access but does not stop it (`enforceSafeWorldRandomAccess` false). Its source has compat for Lost Cities and Prehistoric Fauna (neither installed). The only open generation-freeze report (#44) concerns Prehistoric Fauna. Not tested in this pack; the worldgen code of the installed mods was not read.
- Cost: threads and memory, default (hardware-dependent): worker count as in section 5. Chunk data caches of 8,192 (soft) and 32,768 (hard) entries under `ioSystem` (the IO module is off here, so these may not apply; inference). Not measured. Disk: no extra files besides `config/fastchunkgen.toml`.

## 8. Issues

- Bugs: #44 "Freeze/Crash with Prehistoric Fauna" (open, 2026-12-06): a teleport to a biome froze the game; the reporter suspects features placed before their chunk generated; logs linked, not quoted; no maintainer reply; "Backlog". Prehistoric Fauna is not installed.
- Heavy and memory: #37 "Exit Code 9 w/ FastChunkGen" (open, opened 2026-11-25, reopened 2026-12-03): crash without a stack trace above render distance 48 on Linux with more than 20 GiB; the reporter blames the mod's fast loading; the maintainer says it "just grows the heap faster" and waits for more information. The pack uses render distance 8 and a Distant Horizons LOD radius of 64 (not the same case).
- Heavy and slow generation: #41 "Slow overworld generation and temporary freezes with FastChunkGen 0.46" (open, 2026-11-30): start-region preparation 18 s, "Can't keep up" warnings of 2.2 s and 3.5 s; `globalExecutorParallelism=2`; the maintainer answered "Try without sleepium" (Sleepium is not installed here). No fix named.
- Compatibility and conflicting: no open issue names a mod in this pack. The source's Harium rule and the ModernFix runtime override are the points (section 7).
- Complicated: about 19 Mixin configs and three layers of gating (module flags, incompatible-mod detection, runtime overrides of ModernFix). The README says "turn off whatever u don't like"; the number of switches makes the effective state hard to predict without the startup log ("Disabling config ..." lines, inference from the source).
- Game balance: none found.
- #43 "bug" (open, 2026-12-05): title only; content not read.

## 9. Checks

`Func` ✓ (source and jar read; the Mixin rows read by script and by hand) · `Future` ~ (CurseForge dates and downloads, the issue page of the tracker; the commit history and the full issue list were not reachable, GitHub API 403) · `DL` ~ (CurseForge only; not on Modrinth, the search of 2026-12-07 found 0 hits) · `Build` ✓ (`mods.toml`, Jar-in-Jar, SHA-1 matches the CurseForge file, Forge and Minecraft ranges) · `Conf` ✓ (196 installed jars scanned; 6 hard rows; by-hand reads of Fast Noise, Structure Layout Optimizer, DH and Turbo).

## 10. Not checked

- No game run: nothing of the Mixins, the gating, the ModernFix override or the thread effects was seen in play. The ModernFix Overwrite order (section 7, rows 3 to 6) is unverified.
- Harium and DH behaviour with the new code: not run.
- ModernFix's default of `mixin.perf.worldgen_allocation` was not located in its jar.
- Mixin names mapped from SRG (`m_224284_`, `m_247703_`, `m_224324_`) were not resolved to Mojmap names; the Fast Noise overlap is by signature.
- The commit history and the complete issue list of the repository (GitHub API refused the repository for this session; the issue page shows 4 open, none closed). Issue #43 content not read.
- Whether the Embeddium page is guarded when Embeddium is missing (`client/embeddium`).
- The side that packwiz would write from the CurseForge environment (not run; packwiz not run by this profiler).
- The thread-safety of the installed worldgen mods' own generator code (The Twilight Forest, Deeper and Darker, End Remastered, The Aether, Ad Astra, Ice and Fire CE): not read.
- Pregeneration: no full source search for a pregeneration command.
- Memory and thread effects: not measured.
