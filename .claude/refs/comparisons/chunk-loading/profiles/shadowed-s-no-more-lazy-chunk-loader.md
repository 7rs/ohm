# Profile: Shadowed's No More Lazy Chunk Loader (shadowed-s-no-more-lazy-chunk-loader)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Facts only: no ranking.

**Stopper: the jar was not read.** The CurseForge file has no `downloadUrl` in the API, and `api.curseforge.com/v1/mods/files/9614901/download-url` answers 403 through the proxy. A direct CDN download of the file (`edge.forgecdn.net`) was refused by the permission check of this session, so I did not retry it or look for another route. Without the jar: no `mods.toml` (loader, Minecraft range, side), no Mixin config, no class list, no `javap`, no hash of the bytes. Whether the Forge file loads on Forge 1.20.1 is **not verified**. Every claim about what the mod does is the listing's (Claimed). Sections 4, 5, 6, 7 (Mixins), and the hash are therefore open.

## 1. Identity

- Name: `[SOME FIXES] Shadowed´s No More Lazy Chunk Loader` (CurseForge project name; the listing's display name of the file is `[SOME FIXES FORGE] Shadowed' s NMLCL // v1.0.3 // 1.20.1 | (NEO)FORGE`). Measured (CurseForge API).
- Slug: `shadowed-s-no-more-lazy-chunk-loader`. Project id 1632754. Measured.
- Kind: mod. Author: ShadowedHeartDV. Measured (CurseForge API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/shadowed-s-no-more-lazy-chunk-loader (the API `websiteUrl`). Measured.
- Modrinth: none found (search of the mod-researcher, Step 1: `search_lazy_chunk.json` and the Modrinth search by name). Measured by the researcher, not re-checked here.
- Repository: none. The API gives `sourceUrl`: null, `issuesUrl`: null, `wikiUrl`: null. Measured (CurseForge API). The description names no repository.
- Official site: none beyond the CurseForge page. Wiki: none.
- Categories on CurseForge: Processing, Server Utility, Performance, World Gen, Bug Fixes. Measured (CurseForge API). This is the author's classification, Claimed.
- Listing summary: "Eliminates chunk loading micro-stutters and maximizes exploration performance through asynchronous threading and dynamic server throttling." Claimed (listing).

## 2. Release

- Newest 1.20.1 Forge file: `Shadoweds_NMLCL_1.20.1_FORGE_1.0.3.jar`, file id 9614901, displayName "[SOME FIXES FORGE] Shadowed' s NMLCL // v1.0.3 // 1.20.1 | (NEO)FORGE". Measured (CurseForge API).
- Date: 2026-11-14 (17:39 UTC, upload). Measured.
- Release type: 2 = beta (CurseForge `releaseType` 2). Measured.
- Game versions tagged on the file: `1.20.1`, `Forge`, `NeoForge`, `Server`. Measured (API tags). Claimed: the tags are the author's; the file may carry NeoForge classes too. Not checked in the jar.
- Hash: CurseForge gives sha1 `954bbb01cbd76def3d6411f19a2112836114f085` and md5 `eef69d9ca01b1f810534bec12f6a24be`. Measured (CurseForge API, not against the bytes: the jar was not downloaded).
- File size: not read (no download).
- Loader and Minecraft range from `mods.toml`: **not read**.
- Other files (all tagged 1.20.1 plus a loader): Forge 1.0.2 (2026-09-19, 8923433), 1.0.1 (2026-09-13, 8868996), 1.0.0 (2026-08-01, 8551040). Fabric 1.0.3 (2026-11-14, 9614459), 1.0.2, 1.0.1, 1.0.0 also listed. Measured (API). The Fabric jars are not used here.

## 3. Downloads and future

- Downloads: 5,447 on CurseForge (API, read 2026-12-07). Modrinth: not listed. Measured. Counted: the CurseForge total of the project.
- Project created 2026-08-01; project `dateModified` 2026-11-16; latest file 2026-11-14. Measured (API). The project has had 8 files in about 3.5 months (4 Forge, 4 Fabric). Measured.
- Last release: 2026-11-14 (beta). Last commit: none (no repository). 
- Open and recent issues: no issue tracker is linked (`issuesUrl` null). CurseForge comments were not read (not in the API used). **Not checked.**
- Direction the author states: none found in the listing beyond the summary. The name "[SOME FIXES]" suggests a series of fix releases (Claimed by the title, inference). Not checked further.

## 4. Function

What the listing says (Claimed): it removes chunk-loading micro-stutters with asynchronous threading and dynamic server throttling. Categories: Processing, Server Utility, Performance, World Gen, Bug Fixes.

What I can and cannot say without the jar:

- Layer: unknown. The name and the category "World Gen" point at lazy chunk loading or generation, which is the layer of the candidate's name. Inference only.
- What it threads: **not checked** (no code). The listing does not say which step runs on which thread.
- Dynamic server throttling: the listing names it; the knob, its trigger (TPS, MSPT, queue length) and its default are **not checked**.
- It is a server-side claim ("Server Utility", file tag `Server`). Whether it does anything in singleplayer or on the LAN integrated server: not checked.
- Whether it runs before or beside Distant Horizons, Turbo, Fast Noise and Embeddium: not checked.
- Fast-travel case (vehicles, flying, teleport): not checked. No code read, so no answer on how it acts when chunks arrive late.
- Thread-safety beside modded worldgen: not checked. The mods to check are installed (Twilight Forest `the-twilight-forest.pw.toml`, Deeper and Darker `deeperdarker.pw.toml`, Superb Warfare, Structure Layout Optimizer, Async Locator). Whether the candidate's async tasks touch the noise generator, the structure manager or the chunk status pipeline: not checked.
- Description versus source: not checkable without the source; the listing alone is the only description read.

## 5. Defaults

- Default settings, the throttle's defaults, and whether the main feature is on by default: **not checked**. No config file is in the jar as read (not read), and no config screen was tested.
- Default key bindings: none known. A key mapping cannot be inferred without the jar. Not checked against the key rule in `.claude/refs/notes.md` line 11.

## 6. Dependencies and side

Optional dependencies (CurseForge relation 2 = optional, Measured from the file's `dependencies`; the jar's `mods.toml` was not read, so these are the listing's):

| Mod | CurseForge id | Installed? | In range? | Side |
| --- | --- | --- | --- | --- |
| Fast Noise (`zfastnoise`, `zfastnoise.pw.toml`, version 1.0.13+1.20+forge, pack version `WVek23EE`) | 1460602 | yes | not checked against the jar's range | not checked |
| Embeddium (`embeddium.pw.toml`, 0.3.31+mc1.20.1) | 908741 | yes | not checked against the jar's range | not checked |
| Noisium (archived) | 930207 | no (`.claude/refs/notes.md` line 220: Noisiumed rejected, same job as Fast Noise) | - | - |
| Concurrent Chunk Management Engine - Forge (C2ME Forge port) | 1610389 | no | - | - |

- Required dependencies: none listed on the file (the file's dependencies are all relation 2). Measured (API). A `mods.toml` may still list required ones: not checked.
- Side: the listing tags `Server`; the platform environment is not read from the jar. **Not verified.** The tag `Server` alone is Claimed.
- The new libraries: none required by the listing. C2ME Forge and Noisium would be new installs only if the user chose them (both are not installed; Noisium is archived per its listing).

## 7. Conflicts with the installed mods

- Installed mixins on the classes a lazy-loading or generation mod would most likely hook (Measured from `installed-mixins.tsv`; which of them the candidate touches is unknown):
  - `NoiseBasedChunkGenerator`: Fast Noise (`zfastnoise-1.0.13+1.20+forge.jar`) with a `Redirect` on `m_224291_` (`perf.biome.NoiseChunkGeneratorMixin`), two `Redirect` rows on `m_213974_` (the call with the `Executor` parameter, `perf.noise.NoiseChunkGeneratorMixin`) and a `WrapMethod` on `m_224324_`; ModernFix (`modernfix-forge-5.27.91`) an `Inject` on `buildSurface`; VanillaBackport (`VanillaBackport-forge-1.20.1-1.2.2`) a `WrapOperation` on `buildSurface`. The mapping of `m_213974_` to `fillFromNoise` and of `m_224291_` to a noise or heightmap call is my inference from the parameter lists, not read from a mapping file.
  - `ChunkMap` and `ServerChunkCache` (server chunk loading and sending): ModernFix has a `Redirect` on `protoChunkToFullChunk`, `WrapOperation`s on `schedule` and `lambda$protoChunkToFullChunk$34`, `ModifyReturnValue` on `scheduleChunkGeneration`, `ModifyArg` on `prepareAccessibleChunk`, `Inject`s on `tick()V`, `scheduleChunkGeneration`, `processUnloads`, and `ServerChunkCache.getChunk`; ModernFix also `Overwrite`s `ChunkHolder` `m_212234_` and `m_140085_`; VanillaBackport has an `Inject` on `ServerChunkCache.move` and an `Accessor` on `ChunkMap.getViewDistance`. Measured from the index.
  - `ChunkGenerator.tryGenerateStructure`: `tacz_sewv-0.1.8.jar` (TACZ combined arms), an `Inject`. Measured.
- So the layer the candidate names (chunk map scheduling and generation) already has hooks from ModernFix on the same classes. Whether those are on the same methods as the candidate's: not checked (no candidate rows). A `Redirect` or `Overwrite` of the candidate on one of those methods would be a hard conflict under the rule; none can be stated here.
- Fast Noise is the only installed jar that mixes into `NoiseBasedChunkGenerator` through `Redirect`s in the index (the rows above). Noisium (not installed) and Noisiumed are the same job, rejected in `.claude/refs/notes.md` lines 219-220.
- Options the installed mods already ship (for the candidate's function): no installed mod is named for chunk-loading async work; ModernFix `mixin.perf.remove_spawn_chunks` (`settings.md` line 287) covers spawn chunks only. The pack's no-mod option is Distant Horizons plus Turbo (`notes.md` lines 218-223).
- Mixin scan of this jar against `installed-mixins.tsv`: **not run**. The candidate's jar was not read, so there are no candidate rows. Installed jars scanned: 151 jars, 11,274 rows (`mixin_scan.log`). The hard-conflict list (`@Redirect`/`@ModifyConstant` on the same call, `@Overwrite` on a hooked method): **unknown**, not an empty list.
- Embeddium: its rows on the chunk classes in the installed index are on `ChunkRenderDispatcher` (a `ModifyVariable` on `<init>`) and `LevelRenderer`, `ClientLevel`, `BufferBuilder`, `ChunkRenderTypeSet` (the client render side). Read from `installed-mixins.tsv`. Whether the candidate touches any of these: **not checked** (no candidate rows). The candidate's side is unknown, so a client-side overlap with Embeddium cannot be ruled out or confirmed.
- The notes already reject the same job: Noisiumed and C2MEF (`.claude/refs/notes.md` lines 219-220). C2ME Forge (1610389) is a different project from C2MEF and has no record in the notes (`candidates.md` lines 101-102).
- Forge 1.20.1 build: not verified (see section 2).

## 8. Issues

- No issue tracker is linked (CurseForge `issuesUrl` null), and no repository exists. The CurseForge comments of the project were not read. Not checked.
- No issue is cited. Compatibility, conflicting, bugs, heavy, complicated, game balance: none found, but none could be looked for in source or in comments. Not checked.
- Negative points to note from the data available: a beta release (`releaseType` 2), a project only 3.5 months old with 5,447 downloads, no source, and a file tagged for NeoForge too (listing). These are facts of the metadata, not reviews.

## 9. Checks

`Func` –, `Future` ~ (dates and downloads only; no repository, no issues read), `DL` ~ (CF only: 5,447, no Modrinth listing; the MR side is the researcher's search), `Build` – (file listed for 1.20.1 Forge; `mods.toml` not read, jar not downloaded), `Conf` – (0 of 151 installed jars scanned against the candidate; no candidate Mixin rows).

## 10. Not checked

- The jar bytes: the CurseForge API gives no download URL for this file (`downloadUrl` null; `download-url` answers 403 through the proxy), and a CDN fetch was refused by this session's permission check. Not retried; the user can decide whether to permit or supply the file (for example through the packwiz import folder, `CLAUDE.md` Commands).
- `mods.toml` (loader, range, side, required dependencies), the Mixin config and classes, the hash of the bytes, the `javap` listing: all need the jar.
- The source: no repository.
- CurseForge comments and any issue tracker: not read in this run.
- The Modrinth absence: taken from the researcher's Step 1 search, not checked again here.
- Behaviour of the throttle, its defaults, the thread model, the fast-travel case, thread-safety beside modded worldgen: all need the code.
- Whether the mod's jar is also Fabric-only in content: the Forge file is listed (and the Fabric files are not read).
