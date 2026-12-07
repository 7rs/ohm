# Profile: TerrainGraph (terraingraph)

Topic: chunk-loading. Profiled 2026-12-07 (mod-profiler, Steps 2 and 3). Facts only: no ranking, no recommendation.
Work folder (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/terraingraph/` (`jar/tg.jar`, `src/repo` at commit c479f64, `tg_mixins.tsv`, `overlap.md`, `zf/` and `mf/` are the unpacked Fast Noise and ModernFix jars).

Labels: Measured (a tool or a count), Measured by reading (read in the jar or the source), Claimed (the author's README, the listing), inference.

Stopper: none. The jar loads on Forge 1.20.1 according to its `mods.toml` (not run in a game).

## 1. Identity

- Name: TerrainGraph. Slug: `terraingraph`. Kind: mod (Forge, code, Mixins).
- Modrinth: not found (search and slug checks, see `candidates.md`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/terraingraph (project 1723735). Author on CurseForge: wish131400 (Measured, CF API).
- Repository: https://github.com/wish131400/TerrainGraph (MIT, `LICENSE`, Measured by reading the shallow clone, commit c479f64).
- Official site, wiki, issue page: none (CurseForge `wikiUrl` and `issuesUrl` are null; Measured, CF API). No wiki found.

## 2. Release

- Newest 1.20.1 Forge file: `terraingraph-1.20.1-forge-0.1.3.jar`, CurseForge file 9044710, file date 2026-10-03 07:06:43 UTC, release type 1 (release), 34,356 bytes (Measured, CF API).
- Hash: SHA-1 `017c81f634e8f7a5002ec23af83c328b0a5e0d92` (CF value; the downloaded jar gives the same SHA-1, Measured). MD5 `01a004c27cc47e642af4794c3101b1fd` (CF value).
- The only 1.20.1 file the CurseForge API lists for this project (`gameVersion=1.20.1`, `modLoaderType=1`). Its file tags are Client, Server, Forge, 1.20.1 (Measured).
- `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, `modId="terraingraph"`, `version="0.1.3"`, `displayTest="IGNORE_ALL_VERSION"`, dependencies `forge` `[47,)` mandatory and `minecraft` `[1.20.1]` mandatory, both `side="BOTH"`. No `clientSideOnly`.
- Mixin config `terraingraph.mixins.json`: `compatibilityLevel` JAVA_17, `required: true`, `defaultRequire: 1`, `minVersion 0.8.5`, one plugin `TerrainGraphMixinPlugin`.
- Forge 1.20.1 build: yes (Forge range `[47,)` contains 47.4.28, Minecraft range `[1.20.1]`). Not run.
- `pack.mcmeta` has `pack_format` 15 (a resource-pack marker that a mod jar carries; no effect expected, inference).
- Shipped config: none. The first launch creates `config/terraingraph-common.toml` (Claimed by the README; Forge COMMON config, inference).

## 3. Downloads and future

- Downloads, CurseForge (API, counted 2026-12-07): project total 6,963 (all files, all versions); 1.20.1 file 1; 1.21.1 NeoForge file 8; favourites 6 (Measured, CF API).
- Modrinth downloads: none (not on Modrinth).
- Project created on CurseForge 2026-10-05, last modified 2026-10-05 (Measured, CF API). The project is about two months old.
- Last release: 0.1.3 (file 2026-10-03; `mods.toml` 0.1.3; `gradle.properties` `mod_version=0.1.3`).
- Last commit: c479f64, 2026-10-02 09:34 +0800, message "Add TerrainGraph Forge 1.20.1" (Measured, shallow clone). The clone has one commit, so the earlier history is not visible.
- Open and recent issues: not read. CurseForge lists no issue page. The repository is not reachable through `gh` in this session (HTTP 403, "GitHub access to this repository is not enabled for this session"). Not checked.
- Direction the author states (Claimed, README): the Forge 1.20.1 build is the only one ("cannot be installed on NeoForge 1.21.1"). The author says the startup, terrain equality and performance "with a matching C2ME DFC build have not been verified". No roadmap is stated.

## 4. Function

- Category: performance, server utility (CurseForge categories Performance and Server Utility, Measured). The README calls it a performance mod for worldgen (Claimed).
- Listing (Claimed, CF summary): "reduces CPU overhead and loading wait times by reducing redundant calculations and temporary object allocations in chunk generation, making exploration and teleportation smoother."
- Where the description and the source disagree:
  - The source reduces repeated conversion of density functions while a `NoiseChunk` is built. It does not touch chunk loading, tickets, chunk sending or teleport. The README says it "does not change teleport scheduling, structure selection, terrain formulas, or Minecraft's networking" (Claimed, README). The "teleportation smoother" part of the listing has no code behind it (Measured by reading the source and README).
  - "Loading wait times" means the time to generate a new chunk. Nothing loads chunks that already exist (inference from the hook points).
  - The only numbers the author gives (Claimed, README): 0.1.2 on 192 FULL chunks, 27.1 % less mean generation time, 30.6 % less process CPU, 64.0 % less thread allocation, all measured with stock ByePregen 1.1.2.4 and Zeta. The README says "The earlier 0.1.2 measurements ... apply to the ByePregen DFC environment; they do not establish performance gains without ByePregen." ByePregen is not installed here. No gain for 0.1.3 without ByePregen is measured by the author or by me.
- What it does (Measured by reading the source and the Mixin classes):
  - Layer: `gen`, world generation of new chunks. It acts on the `NoiseChunk` constructor and on density-function `mapAll`. It does not act on chunk loading, the chunk map, sending, tickets or the batch pregenerator.
  - `NoiseChunkMixin`: a `@ModifyArg` on the `NoiseRouter.mapAll(Visitor)` call inside `NoiseChunk.<init>` wraps the visitor in `MemoizingVisitor` (only if `enabled` and the visitor implements no extra interface, see `MemoizingVisitor.wrap`). Each `NoiseChunk` makes its own `IdentityMemo` (an `IdentityHashMap`, limit `maxNodesPerTraversal`), so the cache is per traversal and per chunk.
  - `DensityMapMixin`: `@Inject` at HEAD and RETURN of `mapAll` for 13 density classes (`DensityFunctions$HolderHolder`, `Spline`, `Ap2`, `BlendDensity`, `Clamp`, `MulOrAdd`, `Noise`, `RangeChoice`, `Shift`, `ShiftA`, `ShiftB`, `ShiftedNoise`, `WeirdScaledSampler`). At HEAD, if the visitor is a `MemoizingVisitor` and the node was converted before, the stored result is returned. At RETURN, the result is stored.
  - `MappedMapMixin`: the same for `DensityFunctions$Mapped`.
  - Second traversal (final density): the mixin plugin's `postApply` on `NoiseChunk` (`FinalDensityTransformer`, an ASM edit of the bytecode, not a Mixin annotation) puts a call to `FinalDensityHooks.wrap` before the constructor's second `mapAll` (the vanilla entry `cacheAllInCell(...).mapAll(this::wrap)`). Without ByePregen this is the "vanilla" attachment. Whether the match succeeded in this pack is not checked (the status is in `/terraingraph stats`).
  - `NoiseGeneratorAccess` (accessors and invokers on `NoiseBasedChunkGenerator`) is used only by the diagnostic. `TerrainGraphMixinPlugin.shouldApplyMixin` returns false for it unless `-Dterraingraph.verify=true` is set (Measured by reading). The scan lists it because it does not read plugin conditions.
- What it does not do (Claimed by the README, consistent with the source): no change to terrain formulas, seeds, structure selection or teleport; no persistent cache or world data ("writes no persistent cache or custom world data"); no change to other mods' node implementations; only known vanilla density classes are memoized, custom nodes run their own code (Measured by reading `MemoizingVisitor` and the Mixin targets).
- The author's explanation of the target cost (Claimed, README): `StructurePlacement` calls `getBaseHeight` and `getBaseColumn` many times; each call can build a noise context and transform the same density subgraphs again. The memo removes that repeated conversion within one `NoiseChunk` initialisation. Whether `getBaseHeight` or `getBaseColumn` create a `NoiseChunk` in this game version is not checked (vanilla source not in the work folder).
- Category for the researcher: `gen` (worldgen CPU per chunk), with no effect on the runtime chunk pipeline.
- Where it runs: on the server side of worldgen. In singleplayer, the integrated server (Claimed: "For single-player, install it in the client's mods directory to optimize its integrated server"). On a dedicated server it runs there. A client without the server's copy gets no effect from it (inference).
- Fast-travel case (point 5 of the brief): the code does not touch the order or the timing of chunk requests, the tickets, the chunk sending or the teleport. When a player moves fast, new chunks are requested; each new chunk's `NoiseChunk` setup costs less CPU, so a late chunk can arrive sooner only if generation is the bottleneck at that moment (inference from the hook points). No measurement exists for fast movement, flight or teleport in this pack.
- Overlap with the installed mods (Measured by reading, the scan of `installed-mixins.tsv` in section 7):
  - Distant Horizons 3.3.3: its Mixin rows in the index touch `ChunkMap.save` only. TerrainGraph does not hook DH. Whether DH's LOD generation calls the `NoiseChunk` path is not read (inference: DH uses the server's chunk generator).
  - Turbo for Distant Horizons 1.6.0: its Mixins touch DH classes and `StructureTemplate` `CappedProcessor`/`Palette`, not the generator. Its real-generator redraw of the 8 to 16 chunk ring would run `NoiseChunk` construction (inference from the notes; not read in the Turbo jar). Turbo's own generation change is not in the same layer as TerrainGraph's: Turbo decides which chunks are generated, TerrainGraph makes each one cheaper to set up (inference).
  - Fast Noise (`zfastnoise` 1.0.13): it replaces the noise sampling of `NoiseBasedChunkGenerator` (Redirects on `fillFromNoise` (`m_213974_`, twice), a Redirect on `doCreateBiomes` (`m_224291_`, the descriptor matches the invoker in `NoiseGeneratorAccess`) and a WrapMethod on `m_224324_` (name not matched to a method)). Its populate path calls `createNoiseChunk` (`m_224256_`, Measured by reading `NoiseChunkGeneratorMixin`), so TerrainGraph's `NoiseChunk.<init>` hook runs for Fast Noise chunks too. Whether Fast Noise's own sampler reads the memoized router is not checked. TerrainGraph does not replace the noise sampler, so it is not the same job as Fast Noise. Noisium (rejected in the notes) replaced the sampler; TerrainGraph does not do that (inference from the Mixin targets).
  - ModernFix 5.27.91 (`perf.worldgen_allocation`): this is the closest overlap in kind. Its `NoiseChunkMixin` overwrites `NoiseChunk.wrap` (`m_209213_`, Measured by reading the bytecode with javap): `wrap` stores each converted density function in an `Object2ObjectOpenHashMap` owned by the `NoiseChunk`, and returns the stored value on the next call. That is the same kind of reuse of converted density objects within one `NoiseChunk`. The two do not hook the same method (see section 7). Whether the savings overlap is not measured.
  - Iron's Spells 'n Spellbooks (`NoiseChunkMixin`) injects at `NoiseChunk.<init>` RETURN and `getInterpolatedState` RETURN. Same constructor, different points (Measured by reading the index).
- Fit with the pack's decisions (facts): the notes reject Noisium for doing the same job as Fast Noise (`.claude/refs/notes.md` lines 218-223). TerrainGraph is not the same job as Fast Noise (it does not replace the sampler), so the "same job" case does not apply to it as the Fast Noise comparison. Its closest installed overlap is ModernFix's `wrap` cache (see above).

## 5. Defaults

- Config file `config/terraingraph-common.toml` (COMMON, `TerrainGraphConfig.java`, Measured by reading):
  - `enabled = true`: enables the memo. Restart after a change.
  - `reuseFinalDensity = true`: enables the second traversal (vanilla or ByePregen 1.1.2.4). Restart after a change.
  - `maxNodesPerTraversal = 8192` (range 64 to 65536): bounds the remembered nodes per traversal. When full, the original path runs.
  - `collectMetrics = false`: counters for `/terraingraph stats` are off by default.
- Main feature on by default: yes (`enabled` true, `reuseFinalDensity` true).
- Command: `/terraingraph stats` (permission level 2) prints the status and counters; `/terraingraph verify` exists only with `-Dterraingraph.verify=true` (Measured by reading `TerrainGraph.java`).
- Java properties: `-Dterraingraph.disabled=true` forces the original path; `-Dterraingraph.verify=true` enables the verify command and the accessor mixin; `-Dterraingraph.verify.report=<path>` writes its report (Measured by reading).
- Key bindings: none. The mod has no client class and registers no `KeyMapping` (Measured: the jar has only `cn/tohsaka/factory/terraingraph/` classes and its `mixin/` package; the key rule in `.claude/refs/notes.md` line 11 does not apply).
- Shipped settings: none exist in the pack. The defaults above apply as they are. If a value were shipped, the rule for a server-side setting is `config/` (enforced), not `extra/config/` (inference from `CLAUDE.md` Rules).

## 6. Dependencies and side

- Required mods: Forge (`[47,)`, installed Forge 47.4.28, in range) and Minecraft (`[1.20.1]`, in range). No other required mod (CurseForge dependency list empty, `mods.toml` lists only these two; Measured).
- Optional mods named by the README (not installed, not required): ByePregen 1.1.2.4 (enables the second traversal through its redirect) and C2ME DFC (the author has not verified it). Neither is in `modpacks/ohm/mods/` or `<work dir>/installed/` (Measured).
- Side (Measured by reading): no `clientSideOnly`, no client-only class (the jar has only `cn/tohsaka/factory/terraingraph/` server-side classes, the commands and the worldgen Mixins). The CurseForge file tags are Client and Server. The pack's metafile: `side = "both"`, because the server or the integrated server needs it and a client may carry it.

## 7. Conflicts with the installed mods

Mods with the same function: none in the installed set hooks the same method as TerrainGraph's hooks. The closest is ModernFix `perf.worldgen_allocation` (same kind of per-chunk reuse of converted density objects); Fast Noise shares the chunk-generation path but replaces the noise sampling.

Options the installed mods already ship (for TerrainGraph's function):
- ModernFix `mixin.perf.worldgen_allocation`: option text in the jar: "Optimizes some world generation logic in vanilla to reduce object allocations." Its default was not read. `config/modernfix-mixins.properties` in the pack sets only `mixin.perf.remove_spawn_chunks=true` (Measured by reading the config file), so the option takes ModernFix's default.
- Fast Noise: no config is shipped in the pack; its settings were not read.

Mixin scan (run with `scripts/mixin_scan.py` on `tg.jar`, then `scripts/mixin_overlap.py` against `<work dir>/installed-mixins.tsv`, selector `tg.jar`):
- Candidate rows: 48 (3 Mixin classes plus the plugin, one `NoiseChunk` `ModifyArg`, 26 density injects, the `Mapped` injects, 3 `NoiseGeneratorAccess` rows).
- Index: 11,274 rows from 151 jars that carry Mixins. The `installed/` folder holds 196 installed jars; the other 45 have no Mixin rows in the index.
- Same class and method as an installed Mixin: 1 pair. `NoiseChunk.<init>`: TerrainGraph `ModifyArg` on `NoiseRouter.mapAll`, Iron's Spells `Inject` RETURN. Not hard.
- Hard-conflict rows (`@Redirect` or `@ModifyConstant` on the same call, or `@Overwrite` on a method the other one hooks): 0. No row is quoted because none exists.

Overlap that the scan does not pair (read by hand, because names are compared as written):
- ModernFix `worldgen_allocation.NoiseChunkMixin`: `@Overwrite m_209213_` on `NoiseChunk` (`wrap`, read with javap). TerrainGraph does not hook `wrap` by annotation, so the scan has no pair. TerrainGraph's bytecode edit uses `NoiseChunk::wrap` as the lambda target in the second traversal (its `FinalDensityTransformer` accepts the handle name `wrap` or `m_209213_`), so the overwritten `wrap` runs for that traversal. Not a hard conflict by the project's rule; a function overlap that was not run together.
- Fast Noise `NoiseChunkGeneratorMixin` (`fillFromNoise` redirects and `m_224324_` WrapMethod on `NoiseBasedChunkGenerator`): TerrainGraph does not hook these methods. The shared point is `createNoiseChunk`, which Fast Noise calls and which constructs `NoiseChunk`.
- Harium (Lithium's `NoiseChunkGeneratorMixin`, `Overwrite m_6337_` on `NoiseBasedChunkGenerator`): TerrainGraph does not hook that class in the normal path.
- No installed Mixin targets `DensityFunctions` or its subclasses (grep of the index for `DensityFunction`: none). Turbo's Mixins are on DH and `StructureTemplate` classes only.
- Plugin `postApply` rewrites the `NoiseChunk` constructor's bytecode. It matches a known shape; if the shape is different, it skips with a status and keeps the first-traversal memo (Measured by reading `FinalDensityTransformer`). It does not crash on a mismatch.

Hard conflicts found: 0 by the scan. Mods named in the hard-conflict list: none.

Other constraints found in reading:
- `mixin` config `required: true` with `defaultRequire: 1`: a failed target match stops startup. Only a change of the target method names would cause it; the pack is pinned to Minecraft 1.20.1 and Forge 47.4.28 (inference).

## 8. Issues

- Issue tracker: not read (no issue URL on CurseForge; the repository is not reachable through `gh`, HTTP 403). No open or recent issue is known. Not checked.
- Negative points of the author (Claimed, README):
  - Compatibility: the second traversal with ByePregen 1.1.2.4 is supported only for that exact version; other ByePregen versions keep the first traversal. The C2ME DFC path is not verified.
  - Performance: the measured gains are for ByePregen, not for this pack's setup (see section 4).
  - Terrain equivalence: the author's `/terraingraph verify` compares sampled heightmaps, block columns and noise chunks for the vanilla dimensions, and says "Successful sampling does not establish compatibility with every third-party density function implementation or world-generation mod."
- Bugs: none found by reading. Not run.
- Heavy: a per-chunk identity map of up to 8192 entries per traversal. Its cost in memory was not measured (inference: small, bounded).
- Complicated: the mod edits `NoiseChunk` bytecode after Mixin (see section 7). Mod-authored tests (`src/test`) were read, not run.
- Compatibility, conflicting, game balance: no entry found in the sources read.

## 9. Checks

`Func` ✓ (jar and source read, nothing run) · `Future` ~ (project created 2026-10-05, last file 2026-10-03, one commit visible in the shallow clone, no issue data) · `DL` ~ (MR+CF both checked: not on Modrinth; CurseForge 6,963 total, 1.20.1 file 1) · `Build` ✓ (1.20.1 Forge `mods.toml`, Forge `[47,)`, Minecraft `[1.20.1]`, no dependencies, SHA-1 matches CurseForge) · `Conf` ✓ (151 installed jars with Mixin rows scanned, 0 hard conflicts; ModernFix, Fast Noise and Iron's Spells read by hand)

## 10. Not checked

- Runtime: nothing was run (the jar is untrusted and no game was started). `/terraingraph stats`, the startup log and the status "active: vanilla" are not seen.
- Terrain equality and "a world that already exists must not change": the author's claims were read (README, `src/test`), not reproduced. A scratch world with the author's `-Dterraingraph.verify=true` diagnostic would be the test. Tests of the repository were not run (repository code is untrusted).
- Performance: nothing measured here. The author's figures are for ByePregen only.
- Vanilla 1.20.1 class bytes: not in the work folder, so the vanilla names (`m_209213_`, `m_224256_`, `m_213974_`, `m_224291_`, `m_224324_`) were matched from the other mods' shadow declarations and the mod's own code, not from a decompiled vanilla class.
- Distant Horizons and Turbo: their path into `NoiseChunk` and their use of `getBaseHeight` were not read. The statements about them are inference.
- Fast Noise: whether its `FastWorldgen` reads the memoized router was not read.
- ModernFix `worldgen_allocation` default: not read (the pack config does not set it).
- Issues and comments: not reachable (CurseForge page blocked for the API client, GitHub repository 403 through `gh`).
- Modrinth: "not found" is inherited from `candidates.md` (search and slug checks), not re-checked.
- Open questions for the researcher: (1) whether ModernFix's `wrap` cache already removes most of the work that TerrainGraph's memo removes, which only a timed run with and without each can show; (2) whether Fast Noise's sampler reads the router that TerrainGraph memoizes; (3) whether the vanilla second-traversal entry matches in this pack (the `/terraingraph stats` line).
