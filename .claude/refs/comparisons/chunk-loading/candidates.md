# Chunk loading, chunk sending and chunk generation: candidates (Step 1)

Topic: chunk-loading. Written 2026-12-07 by mod-researcher (Step 1 only).
Work directory (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading`.

Corrected at synth (2026-12-07), from the profiles: the C2ME Forge port is beta (CurseForge releaseType 2); the Chunk-Pregenerator Modrinth project 3PDHuC6e is another project; StutterFix Reforged is on CurseForge (1663160) and its repository is https://github.com/manel740/StutterFix-Reforged.

Sources and what they show:
- CurseForge numbers, files, dependencies and dates: CurseForge API (`api.curseforge.com`), Measured. The CurseForge website was not used.
- Modrinth search (`query=chunk` and `chunk generation` / `chunk loading`, filter Forge and 1.20.1) and the Modrinth version list per project (Forge, 1.20.1): Measured.
- The "1.20.1 Forge file" column is the newest file whose listing shows 1.20.1 and Forge (and no Fabric). It is Claimed until the jar is read (Step 2, mod-profiler).
- moddex.gg (the Better Chunk Loading page the user gave) was not fetched: it answers 403 to automated fetches. The CurseForge API gives the same project (899487).
- Dependencies: CurseForge relation 3 = required, 2 = optional.

Layers (what each candidate acts on): `runtime` = vanilla chunk loading and sending around the player; `gen` = world generation speed (the chunk generator and its I/O); `pregen` = batch generation of chunks before a player walks there.

## Candidates that pass the filter (26)

Filter applied: a 1.20.1 Forge file exists in the listing (not a Fabric-only jar); Embeddium and Oculus conflicts are not yet known (checked in Step 2 by the Mixin scan).

### runtime (11)

| Name | Slug | Layer | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Dependencies (listing) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Better Chunk Loading | better-chunk-loading-forge-fabric | runtime | - (not on Modrinth; search and 3 slugs checked) | https://www.curseforge.com/minecraft/mc-mods/better-chunk-loading-forge-fabric (899487) | https://github.com/someaddons/betterchunkloading | betterchunkloading-1.20.1-5.4.jar, 2025-02-19, release | Cupboard (326652), required |
| Chunk Sending | chunk-sending-forge-fabric | runtime (sending) | - (Modrinth chunkumulator is Fabric-only) | https://www.curseforge.com/minecraft/mc-mods/chunk-sending-forge-fabric (831663) | https://github.com/someaddons/chunksending | chunksending-1.20.1-4.1.jar, 2026-10-03, release | Cupboard (326652), required |
| Chunk Prefetcher | chunk-prefetcher | runtime | - (not found) | https://www.curseforge.com/minecraft/mc-mods/chunk-prefetcher (1479408) | - | chunkprefetcher-1.0.1-beta.jar, 2026-03-08, beta | none |
| Shadowed's No More Lazy Chunk Loader | shadowed-s-no-more-lazy-chunk-loader | runtime | - (not found) | https://www.curseforge.com/minecraft/mc-mods/shadowed-s-no-more-lazy-chunk-loader (1632754) | - | Shadoweds_NMLCL_1.20.1_FORGE_1.0.3.jar, 2026-11-14, beta | Fast Noise (1460602), Embeddium (908741), Noisium (930207), C2ME Forge (1610389); all optional |
| Chunk Schedudeler | chunk-schedudeler | runtime | https://modrinth.com/mod/chunk-schedudeler (EXpdNSkw) | https://www.curseforge.com/minecraft/mc-mods/chunk-schedudeler (1097362) | https://gitlab.com/srcmc/chunkschedudeler | chunkschedudeler-forge-1.20.1-0.9.1-beta.jar, 2024-12-17, beta (stale) | none |
| QuantumChunks | quantumchunks | runtime | https://modrinth.com/mod/quantumchunks (QZ0QTOns) | https://www.curseforge.com/minecraft/mc-mods/quantumchunks (1324649) | - | quantumchunks-1.0.jar, 2025-08-10, release (only 1.20.1 file) | none |
| Load My Chunks | load-my-chunks | runtime (chunk keeping, server) | https://modrinth.com/mod/load-my-chunks (OtbeKtn3) | https://www.curseforge.com/minecraft/mc-mods/load-my-chunks (1024152) | https://github.com/Drathonix/LoadMyChunks | loadmychunks-1.2.5.1+1.20.1+forge.jar, 2026-07-15, release | Architectury API (419699), required; C2ME (533097) and ComputerCraft (67504), optional |
| Lazy Chunk Load | lazy-chunk-load | runtime | https://modrinth.com/mod/lazy-chunk-load (ZsyQkd1s) | - (not found by name) | - | lazychunkload-forge-1.3.0.jar, 2026-07-19, release | Not read (Modrinth version list only) |
| HP: HariPlayer | hp-hariplayer | runtime (server, async chunk loading) | https://modrinth.com/mod/hp-hariplayer (Fqrziv3V) | https://www.curseforge.com/minecraft/mc-mods/hp-hariplayer (1414374) | https://github.com/JustHari01/HariPlayer | HariPlayer-mc1.20.1-2.0-all.jar, 2026-05-04, release | none |
| nicelight async loader | nicelight-async-loader | runtime (pre-load, structures) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/nicelight-async-loader (1612286) | - | nicelight_async_loader-5.2.8.jar, 2026-09-10, release | none |
| Driftload | driftload | runtime (client) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/driftload (1582756) | https://github.com/1efan/ChuckLite | chunk-lite-1.03-forge-1.20.1.jar, 2026-07-01, release | none |

### gen (11)

| Name | Slug | Layer | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Dependencies (listing) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Concurrent Chunk Management Engine - Forge (C2ME Forge port, Makki132) | concurrent-chunk-management-engine-forge | gen (and I/O) | - (the Modrinth project `c2mef`, alpha, is another port, see excluded) | https://www.curseforge.com/minecraft/mc-mods/concurrent-chunk-management-engine-forge (1610389) | - | c2meforge-0.2.0-forge.9.9.6-all.jar, 2026-10-31, beta (CurseForge releaseType 2; the first listing said release) | none |
| HC: HariChunk | hc-harichunk | gen and I/O (C2ME fork) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/hc-harichunk (1416801) | https://github.com/JustHari01/HariChunk-Forge | harichunkF-1.0.2-hotfix-all.jar, 2026-08-01, release | none |
| FastChunkGen | fastchunkgen | gen | - (not found) | https://www.curseforge.com/minecraft/mc-mods/fastchunkgen (1628827) | https://github.com/shuttheirprayer/FastChunkGen | fastchunkgen-0.48-all.jar, 2026-12-05, release | none |
| Bye?Pregen! | bye-pregen | gen (MSPT spikes) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/bye-pregen (1567378) | https://github.com/MoePus/Bye-Pregen | byepregen-1.20.1-1.1.3.3-all.jar, 2026-10-16, release | none |
| Chunk Optimization (ChunkOptMod) | chunk-optimization | gen (deferred chunk loading, lazy decoration) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/chunk-optimization (1400281) | - | ChunkOpt-1.0.2.jar, 2026-04-03, release | none |
| ChunkOpt (Gvoper) | chunkopt | gen and network (chunk transfer) | https://modrinth.com/mod/chunkopt (zlAhTISt) | - (not found) | - | chunkopt-1.1.jar, 2026-12-06, release | Not read (Modrinth version list only) |
| TerrainGraph | terraingraph | gen | - (not found) | https://www.curseforge.com/minecraft/mc-mods/terraingraph (1723735) | https://github.com/wish131400/TerrainGraph | terraingraph-1.20.1-forge-0.1.3.jar, 2026-10-03, release | none |
| Unium | unium | gen (and world loading) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/unium (1771317) | https://github.com/Hxtomi/unium-source | unium-forge-1.20.1-2.0.1.jar, 2026-12-03, release | none |
| SuperChunk - Extreme chunk generation | superchunk-extreme-chunk-generation | gen (bundles code of other generation mods) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/superchunk-extreme-chunk-generation (1614456) | https://github.com/TheProKnightGamer/SuperChunk | superchunk-forge-1.20.1-0.6.1.jar, 2026-11-08, release | none |
| Three Dash Structure Optimizer | three-dash-structure-optimizer | gen (structures; speed-up needs C2ME and Lithium) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/three-dash-structure-optimizer (1741418) | - | three-dash-structure-optimizer-1.20.1-forge-0.6.0.jar, 2026-11-25, release | none |
| StutterFix Reforged | stutterfix-reforged | gen (stutter when generating chunks) | https://modrinth.com/mod/stutterfix-reforged (hj1lffDS) | https://www.curseforge.com/minecraft/mc-mods/stutterfix-reforged (1663160) | https://github.com/manel740/StutterFix-Reforged | stutterfix-1.20.1-0.2.4-forge.jar, 2026-09-04, release | Not read (Modrinth version list only) |

### pregen (4): batch tools, the route the user asked about

| Name | Slug | Layer | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Dependencies (listing) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chunky | chunky-pregenerator-forge | pregen (batch) | https://modrinth.com/mod/chunky (fALzjamp) | https://www.curseforge.com/minecraft/mc-mods/chunky-pregenerator-forge (485681) | https://github.com/pop4959/Chunky | Chunky-1.3.146.jar, 2024-05-06, release (newest 1.20.1 Forge file on both sites) | none |
| Chunk-Pregenerator | chunkpregenerator | pregen (batch) | - (the Modrinth project 3PDHuC6e is another project, owner XAVI333, no 1.20.1 version) | https://www.curseforge.com/minecraft/mc-mods/chunkpregenerator (267193) | - | Chunk-Pregenerator-1.20-4.6.1.jar, 2026-12-06, release | Carbon Config (898104), required |
| Ultra Fast Pregen | ultra-fast-pregen | pregen (batch, all cores) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/ultra-fast-pregen (1747341) | https://github.com/Pongsapat3791/Ultra-Fast-Pregen | ultrafastpregen-forge-1.20-1.20.4-16.jar, 2026-11-18, release | none |
| Chunkwarm | chunkwarm | pregen (batch, a few ms per tick) | - (not found) | https://www.curseforge.com/minecraft/mc-mods/chunkwarm (1797224) | - | chunkwarm-forge-1.20.1-1.10.0.jar, 2026-12-04, release | none |

## no mod

"No mod" is the option that the pack's installed mods already give, and the config-only fix that exists. Its layers: Distant Horizons draws the distant terrain (`.claude/refs/settings.md` lines 75-90); Turbo for Distant Horizons draws the ring from the noise and redraws 8 to 16 chunks with the real generator (`notes.md` lines 218-223); the view distance and simulation distance of the server (`server.properties` on a dedicated server, not shipped; `issues.md` line 467, open). The config-only route is the server's `view-distance` and `simulation-distance`, which the pack does not set.

## Excluded (not candidates)

| Name | Slug or source | Reason |
| --- | --- | --- |
| Monkism Accelerated | monkism-accelerated (1854464) | Only a Fabric 1.20.1 jar is listed (Forge files: 0). |
| LazyChunkLoading | lazychunkloading (1511475) | No 1.20.1 file on CurseForge (0 files). |
| Panda's Structure Optimizer | pandas-structure-optimizer (1830409) | No 1.20.1 file (0 files). |
| Alex's Caves Optimization | alexs-caves-optimization (1845784) | Needs Alex's Caves (924854), which the pack does not install. |
| C2MEF (Modrinth, alpha) | c2mef (yE4MbG65) | Rejected in `notes.md` lines 219-220 (alpha; Twilight Forest needs a thread-safety fork). Not profiled again here. The CurseForge C2ME Forge port above is a different project. |
| Noisiumed | noisiumed (Modrinth M8MasaZG) | Rejected in `notes.md` lines 219-220 (same job as Fast Noise). |
| C2MER (unofficial C2ME fork) | c2mer (1728213) | Same layer as C2ME Forge and HariChunk; 4,502 downloads; not profiled. Add if the user wants a fourth C2ME fork. |
| General Threading and Misc Fixes | general-threading-fixes (1583039) | A compatibility patch for a C2ME setup; it only has a use beside C2ME. |
| Threaded ChunkGen | threaded-chunkgen (1815004) | 133 downloads, the same claim as C2ME Forge and Unium; not profiled. |
| Raw's Chunk Generation | raws-chunk-generation (1825166) | 46 downloads, first file 2026-11-23; buffer generation near players is the same idea as Better Chunk Loading's preload. Not profiled. |
| StutterFix modern port | stutterfix-modern-port (Modrinth mJ3D188T) | Thread priorities in JSON; same family as StutterFix Reforged; not profiled. |
| Polycore | polycore (1787874) | Broad: a lag analyzer and a TPS guard are in its scope too. |
| Universal Optimization | universal-optimization (Modrinth VoDxwOyQ) | Broad: TPS/FPS, mob limits, collisions, achievements, chunk cache. |
| Hassium | hassium (1615043) | Broad: storage, network, chunk caching, beyond-view rendering, lighting. |
| LagShield Ultimate | lagshild-ultimate (1459382) | Broad: mob AI, chunk density, entity speed regulator. |
| SimpleOptimizer | simpleoptimizer (1713880) | Broad: adaptive graphics profiles, memory, items, chunk loading. |
| Structure DFU Cache | structure-dfu-cache (1729471) | DataFixerUpper migration at startup; not chunk loading. |
| Chunksmith, Chunksmith modern GUI, Genesis | Modrinth 4BeAEBIb, CF 1705689, CF 1544492 | Admin tools; rejected in `notes.md` line 221. |
| Chunk Loaders | chunk-loaders (Modrinth t1VgucWo) | Keeps chunks loaded with blocks; not a speed mod. |
| Better Chunck Force, Limited Chunkloading, AFK Player Anchor, Create Chunkloading, Chunk Loading Profiler | CF 1508527, 456640, 1736397, 494206, 1224670 | Keep chunks loaded, clean up, or diagnose; not speed. |
| No Spawn Chunks | no-spawn-chunks (1550512) | Its job is covered by ModernFix `mixin.perf.remove_spawn_chunks` (`settings.md` line 287). |
| Ksyxis | ksyxis (Modrinth 2ecVyZ49) | Not installed; ModernFix replaces it (`notes.md` line 216). |
| Voxy Passive ChunkGen | voxy-passive-chunkgen-1-20-1 (1772102) | Needs Voxy, which the pack does not install. |
| [SBW] Projectile Chunk Loading | sbw-projectile-chunk-loading (1640942) | Not a speed mod: keeps Superb Warfare projectiles moving through unloaded chunks. Superb Warfare is installed, so the case is related to the fast-movers question, but it is outside this topic. |
| Why Loaded | why-loaded (1790096) | A diagnostic; its listing says NeoForge 1.21.1. |
| Chunk Animator, Chunks fade in | Modrinth kPptWJz4, JaNmzvA8 | Visual; the name matched only. |

## Notes for Step 2

- Better Chunk Loading and Chunk Sending both require Cupboard (326652). Cupboard is not installed (`.claude/refs/notes.md` and the brief). Each needs a new library.
- Shadowed's NMLCL lists Fast Noise and Noisium (both installed or rejected) and C2ME Forge as optional dependencies. Check the mixin overlap with installed Fast Noise.
- Load My Chunks needs Architectury API (419699), which is installed (`architectury-api.pw.toml`). Its optional C2ME and ComputerCraft are not installed.
- Not installed, checked against `modpacks/ohm/mods/`: Cupboard, Carbon Config, C2ME (both ports), Noisium, Lithium (Harium is installed), Alex's Caves, Citadel, ComputerCraft. Installed and relevant: Fast Noise (`zfastnoise`), Embeddium 0.3.31, Distant Horizons 3.3.3, Turbo 1.6.0, ModernFix 5.27.91, FerriteCore 6.0.1, Harium 2.0, Architectury API, Structure Layout Optimizer, Async Locator, Superb Warfare.
- The records reject "C2MEF" (Modrinth alpha). The CurseForge C2ME Forge port (1610389, 556,077 downloads) is a different, larger project and has no record in the notes. It needs its own profile.
- Chunky's newest 1.20.1 Forge build is from 2024-05-06 on both sites.
- Fast Noise, Distant Horizons and Turbo sit on the same chunk generator as every gen candidate; the Mixin scan will settle it.
- Three Dash Structure Optimizer's 8x claim needs C2ME and Lithium: neither is installed, so the claim does not apply here as shipped.

## Step 2 index

The index of the installed jars is built once, for every profiler, in the work directory (`installed/`, `installed-mixins.tsv`). Scripts are in `.claude/refs/comparisons/chunk-loading/scripts/`. Results are in the report.
