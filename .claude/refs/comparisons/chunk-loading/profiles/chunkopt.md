# Profile: ChunkOpt (Gvoper), slug `chunkopt`

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3, facts only, no ranking).
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunkopt/` (downloaded jar, extracted copy in `x/`, Mixin scan `cand.tsv`, overlap `overlap.md`).

Stopper: none. The Forge 1.20.1 file loads on Forge 1.20.1 by its `mods.toml` (`loaderVersion = "[47,)"`, Minecraft `[1.20.1,1.20.2)`, Forge `[47,)`). Nothing was run in the game.

## 1. Identity

- Name: ChunkOpt. Author: Gvoper (Modrinth owner, the only member). Kind: mod (Forge, Architectury-based; the jar also carries Architectury platform injection).
- Slug: `chunkopt` (Modrinth project ID `zlAhTISt`).
- Modrinth: https://modrinth.com/mod/chunkopt (Measured, project JSON).
- CurseForge: none. Measured: the CurseForge API search for `ChunkOpt`, `chunkopt` and `Gvoper` (gameId 432) returns no ChunkOpt project; slug lookup `chunkopt` returns nothing.
- Repository: none. Modrinth `source_url` is `null`, `issues_url` is `null`, `wiki_url` is `null` (Measured). The jar has no source.
- Official site and wikis: none. Links the author gives (Claimed, Modrinth body): Discord https://discord.gg/wnhWHajK4v (listed as "If you find bugs"), Boosty https://boosty.to/gvoper (support). The jar's `displayURL` is the Boosty page (Measured, `mods.toml`).
- Name collision, checked: CurseForge `chunk-optimization` (ChunkOptMod, project 1400281) is another project. Its author is PoorQuality (CurseForge API), it has its own slug, its own page and no Modrinth project of the same name. The Modrinth search for `chunkopt` and `gvoper` returns only Gvoper's projects. The CurseForge jar was not downloaded, so its mod ID was not compared with `chunkopt`; the difference rests on author, platform and slug (Measured).
- License: `LicenseRef-All-Rights-Reserved` on Modrinth, `license = "ARR"` in `mods.toml` (Measured). The Modrinth body forbids hosting the mod on third-party platforms and says the only source is Modrinth (Claimed, the author's text). See Not checked (CurseForge export).

## 2. Release

- Newest 1.20.1 Forge file: version `1.1`, file `chunkopt-1.1.jar`, Modrinth version ID `LzTcAuae`, published 2026-12-06T00:25:58Z (about one day before 2026-12-07), release type `release`.
- Size 603,316 bytes. SHA-1 `8bb30ac4105ed318e8d9855bdc2c53f9c97785f4` (computed locally, equal to Modrinth). SHA-512 computed locally and equal to Modrinth (Measured).
- Loader and range from the jar (`META-INF/mods.toml`, Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, Minecraft `[1.20.1,1.20.2)`, Forge `[47,)`, Architectury `[9.2.14,)` (ordering AFTER). The jar has no `fabric.mod.json` and no `neoforge.mods.toml` in its listing, so it is a Forge build (Measured).
- Other 1.20.1 files on Modrinth: `lBefcOyM` (Fabric 1.20.1, same version, 2026-12-06). Not used here.
- Modrinth lists 7 versions in total: 1.1 for Forge 1.20.1, Fabric 1.20.1, Fabric and NeoForge 1.21.1, Fabric and NeoForge 1.21.4, and 1.0 (beta, NeoForge 1.21.1, 2026-12-01). The oldest version is 2026-12-01, but the project's `published` date is 2025-03-24. The earlier versions are not on the list (inference: re-uploaded or deleted; not checked further).
- The Modrinth changelog of 1.1 says: "Realese! ver-1.1 - Reverting to an earlier version has improved performance in 1.21.1 - The mod has reached its full release and now performs better" (Claimed, the author's text, not measured here).

## 3. Downloads and future

- Downloads (Modrinth, project JSON read 2026-12-07): 1,245 (project); the search index shows 1,234. The 1.20.1 Forge file `LzTcAuae` has 16 downloads (2026-12-07). Followers: 4. CurseForge: none. Measured.
- Last release: 2026-12-06 (version 1.1). Last commit: no repository, so `-` (Measured).
- Issues: no public tracker (Modrinth `issues_url` is `null`). The Modrinth thread (`TKURV0LB`) returned no messages through the API (Measured). No GitHub or CurseForge page to read reviews from.
- Direction (Claimed, Modrinth body): "Accelerates chunk generation... Server threads, automatic chunk saving, data encoding/decoding, and the network transmission of chunks have been optimized." The body says the mod "moves chunk work off the server thread and spreads the rest across ticks". No roadmap is stated.
- Maintenance: a single maintainer, a project with 4 followers, a Forge file that is one day old and has 16 downloads. The author's benchmark figures (53.5 s serial to 13.2 s parallel over 625 chunks; 64.5 s to 17.0-20.5 s for a 1,024-chunk forceload; autosave worst tick 11.15 ms against a 3 ms budget; 5.2 s join tick outside the mod) are Claimed. None was reproduced.

## 4. Function

What it is for (Claimed, Modrinth body and `mods.toml`): faster chunk generation, prioritising chunks ahead of the player, faster autosave and chunk I/O, and faster chunk transfer to clients. Categories: optimization, transportation, worldgen (utility as additional). Its Modrinth tags say `transportation`: that refers to the heading bias for moving players, not to vehicles (inference).

What it does (Measured by reading the bytecode of the jar, not run):

- Generation (`generation/GenerationWave`, `RegionWave`, `RegionGenerationDriver`, `core/WaveQueue`, `ChunkMapWaveMixin`, `ChunkStatusGenerateMixin`, `ChunkMapStepMixin`, `ProcessorMailboxMixin`): the six worldgen steps are posted to a worker pool (`chunkopt-encode`, `chunkopt-decode` executors, `ChunkOptExecutors`). `FEATURES` takes a 3x3 chunk lock (Claimed, body; the lock code not traced line by line). The wave queue sorts tasks by distance with a heading bias (`HeadingTracker`, below). `FAIRNESS_NANOS` = 50 ms, `URGENT_SCORE` = 256, `WAITING_LIMIT` = 512 (constants read from `GenerationWave`).
- Noise and biome path (`NoiseChunkLoopMixin` 15 rows, `NoiseChunkAccess`, `NoiseLoop`, `AquiferMixin`, `BeardifierMixin`, `ImprovedNoiseMixin`, `PerlinNoiseAmplitudesMixin`, `FlatCacheFillMixin`, `BiomeManagerMixin`, `NegativeChunkCache`): this is the vanilla `NoiseChunk` path, not a replacement of Fast Noise. It overwrites `Aquifer$NoiseBasedAquifer` (computeSubstance, SRG `m_207104_`), `Beardifier.compute` (SRG `m_207386_`), `ImprovedNoise.noise` (SRG `m_164317_`), and `ProcessorMailbox.run` (see Conflicts).
- Loading and saving (`ChunkSerializerMixin`, `ChunkStorageReadMixin`, `ChunkStorageWriteMixin`, `ChunkMapAsyncSaveMixin`, `ChunkMapUnloadMixin`, `ChunkSerializerAccessor`): section palettes are decoded on a worker while the region is read; the periodic autosave is drained with a per-tick budget (`autosaveBudgetMs`, default 3); NBT encoding runs on an IO pool from a snapshot; `/save-all` and shutdown still drain everything (Claimed body, code consistent with the names). The unload queue is capped per tick.
- Fluid ticks: `LevelChunkPostProcessMixin` redirects `FluidState.tick` in `LevelChunk.postProcessGeneration` and skips fluid sources surrounded by the same fluid (Claimed: 1,085,021 of 1,505,224 updates skipped in the author's test; not measured here).
- Network and client (`ChunkMapSendMixin`, `ChunkSendSelector`, `ChunkSendRate`, `ConnectionFlushMixin`, `ConnectionChannelAccessor`, `ConnectionFlushBatcher`, client `SectionRenderDispatcherMixin` and `client/MinecraftFlushMixin`): the next chunk batch is chosen nearest first with a direction (`dirX`, `dirZ` in `ChunkSendSelector`; the source of the direction vector was not traced), the packet build has a millisecond budget, channel flushes are grouped per batch and once per tick. On the client, `SectionRenderDispatcherMixin` injects at the head of `ChunkRenderDispatcher.uploadAllPendingUploads` and limits mesh uploads per frame (`FrameBudget`; Claimed in the body, injection read).
- Spawn chunks (`ServerSpawnMixin`, `SpawnPlan`): redirects the two calls in `MinecraftServer.prepareLevels` (`ServerChunkCache.addRegionTicket` and `getTickingGenerated`). The redirect passes the radius through `SpawnPlan.effectiveRadius(..., true)`, so ChunkOpt keeps the spawn-chunk ticket with its own radius. It does not remove spawn chunks (ModernFix's option does).
- Pregeneration (`server/PregenTask`, `PregenPlan`, `/chunkopt pregen` with its stop and status subcommands): a manual region pregen, started only by an operator command (the start subcommand was read from the command class). Not automatic (Measured: the command names in `ChunkOptCommand`).
- Probes and tests in the jar: `/chunkopt flight` (`FlightProbe`, simulated movement at a given speed and turn), `/chunkopt latency`, `/chunkopt joinprobe`, `/chunkopt packetbench`, `/chunkopt selftest save`, `/chunkopt stats`, `/chunkopt reset`, `/chunkopt reload`, `/chunkopt autosave`, `/chunkopt wave on|off|...`. Not run.

What it does not do or cannot do (Claimed in the body, consistent with the code): the synchronous wait for the first FULL chunk when a player joins is unchanged; the feature placement order can differ from a vanilla run (so chunk hashes are not a parity check); GPU rendering batching is not part of it; it does not change the view distance, the simulation distance or Distant Horizons. It does not keep chunks loaded (no chunk-loader feature). No key bindings (see Defaults).

Where the description and the source disagree:
- The Modrinth body says that "most paths have a config switch" (Claimed). The config class has seven values (`ConfigValues`: `autosaveBudgetMs`, `metrics`, `initialChunksPerTick`, `maxChunksPerTick`, `chunkSendingMultiplier`, `pregenProtoSave`, `pregenLazyLight`). No per-path switch was found in the config class. `NegativeChunkCache.setEnabled(true)` is called unconditionally in `ChunkOptConfig.apply` (Measured). The Mixins are applied with no config guard that was found. So the "switch" claim is not confirmed for the generation or network paths (Measured by reading, partly).
- The README says the config is `config/chunkopt-server.toml`. The code reads `config/chunkopt.json` (Gson) through `ConfigIO.file()`. `chunkopt-server.toml` is only read as a legacy file and migrated to the JSON (`ConfigIO.read` and `migrateLegacyToml`, Measured). So the README file name is wrong for the current code (Measured).
- The body gives no switch that turns the mod off, and the seven keys include no enable key (inference).

How it works, in one line: it moves vanilla chunk generation steps, chunk I/O and chunk packet work onto worker pools and spreads the rest of the main-thread work over ticks, keeping the vanilla results (author's claim; the "fallback to vanilla" when pre-decoded data does not match is Claimed).

Category: optimization (chunk generation, loading and transfer). Layer in the topic's terms: `gen` (generation pipeline, I/O and network). It is not `runtime` only: it also acts on the server's chunk generation path.

## 5. Defaults

Configuration values (Measured from `ChunkOptConfig$ConfigValues` constructor; the file is absent in the pack, so these apply on the server):

| Key (chunkopt.json) | Default | Note |
|---|---|---|
| autosaveBudgetMs | 3 | per-tick autosave budget, clamped on apply |
| metrics | false | |
| initialChunksPerTick | 32 | used in `ChunkOptConfig.apply` (its consumer not traced) |
| maxChunksPerTick | 96 | |
| chunkSendingMultiplier | 175 | |
| pregenProtoSave | true | |
| pregenLazyLight | true | |

The main features are on by default: the generation waves, the Mixins, and the autosave (the code has no switch that turns them off; see Function). The pregen tool is off until the operator runs it. `NegativeChunkCache` is enabled.

Key bindings: none. The jar has no `KeyMapping` class and no lang or key file (Measured from the jar file list). Against the key rule (`.claude/refs/notes.md` line 11): nothing to check. No default key from this mod can coincide with the pack's keys.

Config side: the file is read on the server, and the server config is enforced. It is not per-world (it lives in the config folder, not in `serverconfig/`). Nothing needs shipping. The pack should ship a value only if it differs from the defaults above; none is known to need it (inference). Whether the mod writes the file at first start was not confirmed (`ChunkOptConfig.write` exists, its caller was not traced).

## 6. Dependencies and side

- Required dependencies (`mods.toml`, Measured, and Modrinth dependency list, Measured):
  - Forge `[47,)`: installed (Forge 47.4.28). In range.
  - Minecraft `[1.20.1,1.20.2)`: in range.
  - Architectury API `[9.2.14,)`, ordering AFTER: installed as `architectury-9.2.14-forge.jar` (`architectury-api` metafile, `mods.toml` version 9.2.14). In range (Measured). The Modrinth dependency is Architectury API (project `lhGA9TYQ`, ordering not given by Modrinth). No other dependency. No optional dependency is listed.
- Libraries to add: none. Architectury is already installed and required by other mods.
- Side:
  - Modrinth: `client_side = optional`, `server_side = required` (Measured).
  - Jar: `mods.toml` has no `clientSideOnly` marker. The `mixins.json` lists 36 common Mixins and 2 client Mixins (`SectionRenderDispatcherMixin`, `client.MinecraftFlushMixin`) in the `client` list (Measured). So the server loads the common part; the client adds two Mixins for upload and flush pacing.
  - Pack: `side = "both"` (the server requires it; the client part is optional). The CLAUDE.md rule "both otherwise" applies. Not added, so no metafile is written by this profile.
- No dependency on a Create, Oculus or Distant Horizons mod.

## 7. Conflicts with the installed mods

Mods with the same function among the installed ones: none found in `modpacks/ohm/mods/` for worldgen or chunk I/O. Related installed mods (Measured from their mixin rows, see the Mixin section):
- Fast Noise (`zfastnoise`) hooks `NoiseBasedChunkGenerator` (three Redirects and one WrapMethod). ChunkOpt hooks `NoiseChunk`, `Aquifer`, `Beardifier`, `ImprovedNoise`, `PerlinNoise`. The scan found no same-method pair with Fast Noise. Different functions in principle: Fast Noise replaces the noise math, ChunkOpt changes the scheduling and the I/O around it (Claimed for the second part).
- Turbo for Distant Horizons 1.6.0 hooks DH's own classes and `CappedProcessor`, `StructureTemplate$Palette`. No same-method pair with ChunkOpt.
- ModernFix `mixin.perf.remove_spawn_chunks=true` (`config/modernfix-mixins.properties`, Measured). It acts on the same spawn-chunk calls as `ServerSpawnMixin`. See the hard conflicts below.
- Distant Horizons 3.3.3: `ChunkMap.save` Inject. ChunkOpt has `ChunkMapAsyncSaveMixin` Inject on the same method. Two Injects on one method (not hard; the order of application is not fixed by name).

Options already shipped by the installed mods that touch the same area: ModernFix's `remove_spawn_chunks` (`true`, `.claude/refs/settings.md` line 287), a Mixin switch with no chunk-generation settings. Turbo's `exact_radius` (16) for DH's ring (`.claude/refs/settings.md` lines 75-109). Neither covers chunk I/O or chunk packets.

Mixin scan (`mixin_scan.py` and `mixin_overlap.py`, scripts of `.claude/refs/comparisons/chunk-loading/scripts/`, Measured):
- This jar: 112 Mixin rows (36 common classes, 2 client classes).
- Index: `installed-mixins.tsv`, 11,275 rows over 151 jars with Mixin rows. The installed folder holds 196 jars (`installed/`, 196 files), so 45 jars have no Mixin row.
- Same-method pairs: 77. Of those, the script marks 2 as hard (Redirect or ModifyConstant on the same call).

Hard conflicts (the project's rule: a Redirect or ModifyConstant on the same call, or an Overwrite on a method another mod hooks), 3 found:

1. `MinecraftServer.prepareLevels`, Redirect of `ServerChunkCache.addRegionTicket(TicketType, ChunkPos, int, Object)V` (INVOKE, ChunkOpt `ServerSpawnMixin`). The same call is redirected by ModernFix (`modernfix-forge-5.27.91+mc1.20.1.jar`, `remove_spawn_chunks.MinecraftServerMixin`, Redirect). Two Redirects on one call: Mixin does not merge them (inference from Mixin's rules; not run). With ChunkOpt `required` and the defaultRequire 1, this would be a load failure or one redirect would not apply. The option `mixin.perf.remove_spawn_chunks=true` is shipped in the pack, so ModernFix's redirect is active here (Measured in the config; whether both redirects apply together is not run).
2. `MinecraftServer.prepareLevels`, Redirect of `ServerChunkCache.getTickingGenerated()I` (INVOKE, ChunkOpt `ServerSpawnMixin`). Same call redirected by ModernFix (`MinecraftServerMixin`, Redirect). Same case as 1. The script also lists YungsApi `ModifyConstant` on `prepareLevels` (`yungs-api/YungsApi-1.20-Forge-4.0.6.jar`, `MinecraftServerMixin`); it is a constant, not the same call, so not hard in the script's sense.
3. `Beardifier.compute` (SRG `m_207386_`, Mojmap `compute(DensityFunction$FunctionContext)D`, read from the YungsApi refmap). ChunkOpt `BeardifierMixin` has an `@Overwrite` on it (Measured). YungsApi `yungsapi`'s `BeardifierMixin` injects into `compute` at RETURN (`yungsapi_calculateDensity`, Measured). That is an Overwrite on a method another mod hooks, which the project rule counts as hard. Mixin's handling of an Overwrite with another Inject on the same method was not run (inference: a conflict error or an ignored Inject). This is the rule's case, so counted.

Other same-method pairs that are not hard by the rule (read, no action): `ChunkMap.processUnloads` (ChunkOpt ModifyConstant and Redirect on `Queue.poll`, ModernFix Inject on `processUnloads`); `ChunkSerializer.read` and `write` (ChunkOpt Redirects; architectury-api, data-anchor, leaves-be-gone, solix and vanillabackport Inject or ModifyArg); `Connection.doSendPacket` (ChunkOpt Redirect of `Channel.writeAndFlush`; ModernFix WrapMethod on the same method: a Redirect next to a WrapMethod, not hard by the rule, but the Redirect rewrites the call inside what ModernFix wraps, not checked); `ServerChunkCache.tickChunks` (ChunkOpt Inject; Harium Redirect); `ChunkMap.save` (ChunkOpt Inject; DH Inject); `LocateCommand.locateStructure` (ChunkOpt Inject; async-locator Inject); `Minecraft.tick` (ChunkOpt client Inject RETURN; several installed Injects and a Redirect from asyncparticles, not hard).

Overwrites by ChunkOpt on methods no installed mod hooks (Measured against the index): `Aquifer$NoiseBasedAquifer` (m_207104_), `ImprovedNoise` (m_164317_), `ProcessorMailbox.run`. None appears in `installed-mixins.tsv` on the same method. The ModernFix Overwrites on `ChunkHolder` (m_140085_, m_212234_), `NoiseChunk` (m_209213_) and `Minecraft` (m_193585_) and Harium's on `ChunkMap` (m_140184_), `ServerChunkCache` (m_7587_) and `LevelChunk` (m_62814_, m_8055_) are on methods ChunkOpt does not hook (checked by name).

Names are compared as written (the scan compares the Mojmap and SRG spellings only where the annotations use the same one), so a method hooked under another spelling is not matched. The `installed-mixins.tsv` rows were not checked for `@Pseudo` or conditional Mixins.

Thread-safety with the modded worldgen in the pack (Twilight Forest, Deeper and Darker and others in `modpacks/ohm/mods/`): ChunkOpt moves generation steps to worker threads. Its own text says `FEATURES` takes a 3x3 chunk lock (Claimed). Which installed worldgen mods add features that write into neighbouring chunks was not checked here. Not known whether the lock covers mods' feature placers. Not tested in game.

Fast travel and generation with Distant Horizons and Turbo: see section 4 for the code. Turbo's ring generation path (`WorldGenerationQueue`, `LodRequestState`, `createRetrievalQueue`) was not traced to see whether it calls the vanilla `ChunkMap` steps that ChunkOpt changes. Inference: it does not reach `GenerationWave` directly; not verified.

Installed-mod overlap summary for the topic: the candidate's own Mixins do not overlap Fast Noise or Turbo on the same method. The three hard rows are with ModernFix (2) and YungsApi (1, an Overwrite).

Libraries: none new. No Cupboard, no Carbon Config.

## 8. Issues

No public tracker, no repository, no reviews through the API. The negative points are from the author's text and the jar. Cite: Modrinth body ("Known limits"), jar.

- Compatibility: the three hard rows above (ModernFix `remove_spawn_chunks` Redirects on `prepareLevels`, YungsApi `Beardifier.compute` injection under ChunkOpt's Overwrite). Not run; the crash or silent skip was not observed (Measured as a rule hit, Claimed nothing).
- Documentation, not a conflict: the README's config file name `chunkopt-server.toml` does not match the code's `chunkopt.json` (Measured).
- Bugs: none reported (no tracker). Known limit (Claimed, body): "Feature placement order can differ from a vanilla run. Vanilla is already order-dependent here, so chunk hashes are not a parity check." This is a world-output difference, not a crash.
- Known limit (Claimed, body): "The synchronous wait for the first FULL chunk when a player joins is unchanged. A one-off 5.2 s join tick seen in a real log remains outside this mod."
- Known limit (Claimed, body): "GPU rendering batching is not part of this mod. GC pauses from a small heap are not mod bugs."
- Heavy: thread pools (encode and decode executors sized from `availableProcessors`, bounded by constants read from `ChunkOptExecutors`, exact sizes not resolved), a per-tick autosave budget, a 50 ms fairness window and a 512 waiting limit in `GenerationWave`. Memory and CPU cost were not measured. A heavy-use risk on a small server is inference.
- Complicated: 107 classes, 36 common Mixins, 7 config keys, about 20 `/chunkopt` subcommands and the test probes. Not measured as a risk; noted for the reader.
- Game balance: none. The mod does not change drops, mobs, recipes or progression.
- Other (Claimed, body): "If you find bugs" points to Discord, not an issue tracker. The author is a single maintainer; the first 1.20.1 Forge file is 1.1 (2026-12-06), so the Forge build has one day of history.

## 9. Checks

`Func` ~ (read from bytecode and Mixins, not run), `Future` ~ (one maintainer, 4 followers, one-day-old 1.20.1 file, no repository), `DL` MR (no CurseForge project), `Build` ✓ (Forge 1.20.1 build, `mods.toml`, Architectury `[9.2.14,)` installed, SHA-512 checked), `Conf` ✓ 196 (151 jars with Mixin rows; 3 hard conflicts: 2 with ModernFix, 1 with YungsApi).

## 10. Not checked

- Nothing was run: no Minecraft launch, no server, no `/chunkopt` command, no benchmark. Every behaviour above is from the bytecode, the Mixin rows or the author's text (labelled).
- Performance, memory and disk use: not measured (only the author's Claimed figures).
- The outcome of the three hard conflicts (Mixin load error, skipped Redirect or Inject): not run; the Mixin rules were applied as stated in the brief, not the Mixin runtime.
- Turbo's ring generation path and whether it reaches the steps ChunkOpt changes: not traced.
- ChunkSendSelector's direction vector: its source (player movement or view) was not traced.
- The thread-lock behaviour with the installed worldgen mods (Twilight Forest, Deeper and Darker and others): not traced.
- CurseForge export: not run (`packwiz curseforge export` writes output, and this profile may not run writing commands). The jar is a Modrinth-only project, so the CurseForge export would have to carry the jar itself, which the author's text forbids on third-party platforms (inference). Open question for the researcher and the user: whether the `.mrpack` alone is the way to ship it, and what `packwiz curseforge export` does with a Modrinth-only mod.
- The earlier Modrinth versions (before 2026-12-01) are not on the version list; the reason for the gap between `published` (2025-03-24) and the first version (2026-12-01) is not known.
- The CurseForge `chunk-optimization` jar was not downloaded, so the mod-ID comparison was not made.
- Modrinth comments and reviews: the thread (`TKURV0LB`) returned no messages through the API; the Discord was not read.
- The Mixin scan compares names as written: any hook under another spelling, Mixin plugins that disable a Mixin at load, and conditional Mixins were not checked.
- Downloads counted on 2026-12-07 only.
