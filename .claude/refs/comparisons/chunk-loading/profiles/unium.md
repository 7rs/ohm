# Profile: Unium (slug `unium`)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3, facts only).
Work directory (outside the repository): `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/unium/` (jar `unium-2.0.1.jar`, shallow clone `src/`, Mixin scan `scan/cand.tsv`, overlap report `scan/overlap.md`).

Labels: Measured (API or hash), Measured by reading (jar, source or refmap), Claimed (README, listing, issue text), inference.

Stopper: none. The jar's metadata is in range for Forge 47.4.28 and Minecraft 1.20.1 (not run). It has 7 hard Mixin conflicts with 4 installed mods (section 7); whether they crash or silently drop one side was not tested.

## 1. Identity

- Name: Unium. Slug: `unium`. Kind: mod (Forge 1.20.1 build; the same project also has a NeoForge 1.21.1 line, not relevant here).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/unium (project 1771317). Measured (API).
- Modrinth: none. Measured: a Modrinth search for "Unium" returns no Unium project (the only hit is an unrelated "hammer" plugin by an author named unium).
- Repository: https://github.com/Hxtomi/unium-source (Claimed in the CurseForge links; Measured: the clone works). The GitHub API answers 403 for this repository in this session, so the issue list was read from the web page.
- Official site: none besides CurseForge. Wiki: none (CurseForge `wikiUrl` null). Measured (API).
- Author in `mods.toml`: Norevy. Licence: PolyForm Shield 1.0.0 (`LICENSE` in the repository and `mods.toml`, Measured by reading). The README says "Modpacks are welcome to include Unium" (Claimed). This is not a legal opinion.

## 2. Release

- Newest 1.20.1 Forge file: `unium-forge-1.20.1-2.0.1.jar`, CurseForge file 10015556, released 2026-12-03T17:59:28Z, release type 1 (release), 735,309 bytes. Measured (API and download).
- Hashes of the downloaded file: sha1 `e767c8e151ba72c15a3b637268c17b8016f660ee`, md5 `01714b79bbb8c8519c026fd78e96f8fb`. Both equal the CurseForge file hashes (Measured).
- Other 1.20.1 Forge files on CurseForge (Measured, API): 2.0 (`unium-forge-1.20.1-2.0.jar`, 2026-12-03T13:58Z, 0 downloads), 1.1 (2026-11-12), 0.12.1 (2026-10-28). The 1.21.1 NeoForge file is a separate file (`unium-neo-1.21.1-1.1.jar`).
- Loader and range in `META-INF/mods.toml` of the jar (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, Forge `[47.0.35,)` (mandatory, side BOTH), Minecraft `[1.20.1,1.20.2)` (mandatory, side BOTH). Forge 47.4.28 and Minecraft 1.20.1 are in range.
- CurseForge tags: Client, Server, Forge, 1.20.1 (Measured, API).
- Jar and source match: the jar has all 216 source classes (`src/main/java`), the Mixin config lists the same 128 Mixin classes as the source, and `mods.toml` and `unium.mixins.json` are byte-identical to the source (Measured by reading). The source is one commit, `4389d3b` (2026-12-04 12:15 +0500, "Update README and version plans"), the repository's only commit in the shallow clone; there are no tags. The source was read as the version of the jar (`build.gradle` `version = '2.0.1'`).

## 3. Downloads and future

- Downloads, CurseForge (Measured, API, counted 2026-12-07): project 28,454 (`downloadCount`); the 2.0.1 file 58 (released 2026-12-03). The 0.12.1 file has 7,568 downloads (2026-10-28). Modrinth: none.
- Last release: 2026-12-03 (2.0.1; 2.0 the same day). Measured.
- Last commit: 2026-12-04 07:15 UTC (12:15 +0500), `4389d3b`, default branch. Measured (clone). The Modrinth badge rule does not apply (no Modrinth page).
- Open issues on the GitHub tracker (Measured by the web page, 2026-12-07): 1 open, 0 closed listed.
  - #1 "Crash on latest version" (https://github.com/Hxtomi/unium-source/issues/1), opened 2026-12-05 by sastarsat, status Backlog, no labels, no reply. The reporter writes "If i am not wrong, unium is causing a crash on my modpack", gives no Minecraft, Forge or Unium version, says "There wasn't a crash report so i can't provide one", and attaches a `latest.log` whose contents are not in the page. Claimed (the reporter's text); the cause is unknown.
- CurseForge comments: 14 (the count shown on the page). The comment text was not readable (the page is behind a sign-in prompt in the fetch). Not checked.
- Direction (Claimed, README and commit title): 1.20.1 Forge 2.0.1 "available"; 1.21.1 NeoForge 1.1 "available. 2.0 in development"; "Newer than 1.21.1: Possible". The README says Unium "speeds up world loading and chunk generation". The CurseForge summary reads "A powerful, mod-friendly performance mod that accelerates world loading and chunk generation".
- Release pace (inference from the file dates): four 1.20.1 Forge files in about five weeks (2026-10-28 to 2026-12-03).

## 4. Function

What it does (Measured by reading the source, not run):

- A mod with 128 Mixin classes in two groups: 115 common and 13 client (`unium.mixins.json`, the `client` list: Xaero's World Map, JourneyMap, FTB Chunks, Bobby and Farsight previews, Flywheel page bounds, Xenon, Aether Redux client, the client packet listener and chunk cache previews, the level renderer for flight). Plus 26 access widenings (`accesstransformer.cfg`), and a Mixin plugin (`UniumMixinPlugin`) that turns several Mixins on or off by mod presence or mod version.
- Layers (the brief's list):
  - Vanilla chunk loading and sending around the player: yes. `TicketGovernor` (player ticket slots, auto = min(64, 4 x cores)), `EarlySend` and `ChunkMapEarlySendMixin` (sends chunks early), `UnloadPacing`, `WarmUp`, `PlayerFocus` (order of loads around players), `PriorityPool` (generation near players first), `DistanceManager` and `ChunkMap` ticket hooks, `IOWorkerParallelSaveMixin` and `RegionFileStorageFastRead` (disk side).
  - World generation (the chunk generator, noise, structures, I/O): yes, the main part. Parallel surface, carvers, structure starts, features (`asyncSurface`, `asyncCarvers`, `asyncStructures`, `asyncFeatures`), a noise and biome path (`FastNoise`, `BiomeZoomFast`, `ClimateMemo`, `DensityCompiler`, `DensityPure`, `AquiferFast`, `ColumnCache`, `SharedColumn`, `NoiseShare`, `SkyCells`), and lock-free structure starts for an allowlist (`LockFreeStructures`: vanilla jigsaw structures, and the classes of Integrated API, Valhelsia Structures and Mowzie's Mobs; other mods keep their locks, inference from the allowlist code).
  - Distant Horizons LOD generation: no. The source has no reference to Distant Horizons classes, except the C2ME companion logic that checks the mod id `distanthorizons` and runs only when C2ME is present (Measured by grep; C2ME is not installed here).
  - Batch pregeneration: no code for it. `chunkyInFlight` only sets Chunky's concurrent request limit when Chunky is present, and Chunky is not installed (inference from the config comment).
- Client part: "distant terrain previews" (`Lod`, `Preview`, `SharpTerrain`, `RawTerrain`): the server sends temporary terrain for chunks still loading, and the client shows it. The config comment says the exact previews "may differ from the final terrain", and `SharpTerrain` "omits aquifers, surface rules and structure adjustment" (Measured by reading).
- Config: one Forge COMMON file, `config/unium-common.toml` (registered in `Config.register`; the old name `yunaboost-common.toml` is renamed by `LegacyNames`). It has 25 keys: 9 in `general`, 13 in `worldgen`, 3 in `compat` (section 5). Java system properties `-Dunium.<key>` override the file.
- No key mappings (Measured: no `KeyMapping` or key binding in the source).

What it does not do or cannot do (Measured by reading, or inference where marked):

- It has no DH code and does not touch DH's LOD data or DH's generation queue.
- It does not add a new library. Its only required dependencies are Forge and Minecraft (Measured).
- Whether its final terrain equals vanilla terrain was not shown. The source has a verify mode (`-Dunium.verify=true`, off by default) that compares fast paths with vanilla and logs "differs from vanilla", and the README says nothing about identical output (Claimed: nothing). Not run.
- Whether previews are written to the world save was not traced.

How it works, at the level the brief asks for:

- Server threads: the async worldgen steps run on worker threads (`PriorityPool` has a worker class). The number of threads was not read as a count.

Description versus source: the README and the CurseForge summary say "accelerates world loading and chunk generation" (no mention of previews, flight or the server thread behaviour). The source adds a client-side preview feature, a flight and spectator movement change (`flightNoWait`, section 5) and Mixins for seven other mods. Neither the README nor the listing mentions them.

Category: world loading and chunk generation performance (mod's own words).

## 5. Defaults

Values read from `Config.java` (defaults as shipped by the mod; Measured by reading). The pack ships no `unium-common.toml`, so these apply.

| Key | Default | What it does |
|---|---|---|
| `earlyStart` | `auto` | Enters the world once the central spawn area is ready. `auto` uses compatibility checks and past startup results. |
| `fastLogin` | `true` | Batches queued Forge login messages. |
| `chunkyInFlight` | `200` | Chunky concurrency only if Chunky is installed (not installed here). |
| `playerTicketSlots` | `0` | Auto: min(64, 4 x cores), so it depends on the hardware. Do not ship it (the rule on hardware values). |
| `prefetch` | `false` | Generates chunks ahead during fast travel (section below). Off. |
| `prefetchSeconds` | `4` | Seconds of travel to prepare, path capped at 48 chunks. |
| `distantPreviews` | `true` | Client previews while chunks load. |
| `exactPreviews` | `true` | Previews from terrain generation rather than height estimates. The exact path also needs `Preview.enabled`, which is the system property `unium.preview` and is off by default (inference from the gate in `Lod.offerExact`). |
| `flightNoWait` | `true` | Creative flight, spectator movement and teleport do not wait for unfinished terrain. |
| `asyncSurface`, `asyncCarvers`, `asyncStructures`, `asyncFeatures` | `true` | Worker-thread passes of the generator. |
| `priorityPool` | `true` | Generation around players and waited-for chunks first. |
| `prioritizedNoise` | `true` | Noise and biome generation prioritised when `priorityPool` is on. |
| `skyCells` | `true` | Skips per-block work in cells classified as air. |
| `ringShortcut` | `true` | Skips waiting for ring placements inside the exclusion radius around the origin. |
| `lockFreeJigsaw` | `true` | Vanilla jigsaw structures (villages and others) start in parallel. |
| `lockFreeVanillaStructures` | `true` | Start locks skipped for the allowlist of section 4. |
| `layerCache`, `columnCache`, `fastBiomeSearch` | `true` | Caches and biome search shortcut. |
| `lostCitiesTodo`, `gameRuleCache`, `cacheVanillaLookup` | `true` | Compatibility and small caches. |

Main feature on by default: yes (the worldgen passes, the priority pool and `flightNoWait` are on; the previews are on too).

Fast-travel case (brief question 5), from the code:

- `prefetch` (default off): `Prefetch.tick` samples each player's position every 5 ticks (8 samples). A player at 10 blocks per second or more (`minSpeed`, `unium.prefetchMinSpeed`) gets tickets of type `unium_prefetch` (level 33, lifespan 12 s) along the predicted path, up to 48 chunks, `prefetchSeconds` ahead; budget 160 tickets per player per round, queue limit 64. The code comment says generation "competes with foreground work, so prefetching is opt-in". It uses positions, so vehicles should count too (inference).
- `flightNoWait` (default on): during creative flight, spectator movement and teleport, the server's movement reads (`move`, `checkInsideBlocks`, fluid reads, fall damage) do not wait for unfinished terrain. The config comment says "Ready chunks retain their normal collision checks". Under sustained heap pressure the blocking movement comes back (`FlightZone`). What the skipped read returns for an unfinished chunk was not traced; inference: it is treated as no collision.
- Previews: slow-movement previews start after a 2 s delay (`lodDelayMs`; the semantics were not traced), and a fast player (15 blocks per second or more, `lodSpeed`) gets no exact preview (`offerExact`). Measured by reading the constants and the gate.
- So the help is in two places: flying, spectating and teleporting (no wait), and walking or riding at 10 blocks per second or more with `prefetch` on. Vanilla walking with a slow start does not wait for these features. Not measured.

Keys and key bindings: none (section 4). Nothing to check against the key rule.

## 6. Dependencies and side

- Required mods: none beyond Forge (47.0.35 or newer) and Minecraft (1.20.1). Measured (`mods.toml`). Both in range.
- Optional or other mods named: none in `mods.toml`. The Mixin plugin checks for mod ids (below) but does not require them.
- Mod-presence gates (Measured by reading `UniumMixinPlugin` and the mod ids of the installed jars, read from their `mods.toml`):
  - Applied here: `BalmConfigMixin` (Balm 7.3.44 installed), `XaeroMapPreviewMixin` (`xaeroworldmap` 1.47.0 installed), and the ungated Mixins (common and client), including the Companion set (applies when C2ME is absent, Measured in `Companion.applies`).
  - Not applied here: the Aether Redux flight Mixins (`aether_redux` absent; the installed Aether is `aether`), Quark ladders (`quark` absent), Flywheel page bounds (needs Flywheel 1.0.4; 1.0.5 is installed), Xenon (absent), Farsight, JourneyMap, FTB Chunks, Bobby (absent), Nmtms, Zeta, Integrated API (absent), `NoiseChunkBindLogMixin` (applies only when C2ME leads, and C2ME is absent).
  - Off unless a system property turns them on: Wroughtnaut columns, structure template cache, chunk dispatch wait logging. Moog's piece counts is on unless `unium.moogsPieceCounts=false` and its mod is present (the mod id was not read).
- Side: both. `mods.toml` side BOTH for Forge and Minecraft. The mod's constructor registers a display test `IGNORESERVERONLY`, so a client without Unium can join (Measured). The client Mixin list and the preview features need Unium on the client (the config comment: "Requires Unium on the client", Claimed by the source). In this pack every client has the jar, so the client part is on for every player.

## 7. Conflicts with the installed mods

Mods with the same function: the installed jars already do parts of the same job (inference from the names and the Mixin targets; the purpose was not read from each mod's source):

- Fast Noise (`zfastnoise` 1.0.13): a noise-path speed-up too. Unium's noise Mixins are on `ImprovedNoise`, `PerlinNoise.getValue` and `BlendedNoise.compute`; Fast Noise's are on `NoiseBasedChunkGenerator`. No method is hooked by both by the same call (section below). Whether the two speed-ups stack was not measured.
- Turbo for Distant Horizons 1.6.0 and DH 3.3.3: draw the distant terrain from the noise; Turbo's `exact_radius` 16 redraws the ring from 8 to 16 chunks with the real generator in the background (Claimed in the pack's record, `.claude/refs/settings.md` lines 101 and 103; not re-read for this profile). Unium's previews show terrain for chunks still loading near the player, not DH's LOD ring. The two overlap on "terrain shown before the chunk is ready" (inference from purpose). Unium's background generation and Turbo's `exact_radius` both run the real generator on other threads (inference).
- ModernFix: `mixin.perf.remove_spawn_chunks=true` is shipped in `config/modernfix-mixins.properties` (Measured). `perf.worldgen_allocation` has no entry in the pack, so its default applies (the ModernFix default was not read). Both are chunk and worldgen changes that Unium also changes (see the hard rows).
- Harium (Lithium port): chunk access, serialization and tick Mixins (see the hard rows).
- Options the installed mods already ship that overlap: none of Unium's keys exist in another mod. `config/modernfix-mixins.properties` (the ModernFix option above) is the only shipped setting touched by a hard row.

Mixin scan of this jar against `installed-mixins.tsv` (196 installed jars; `mixin_scan.py` and `mixin_overlap.py` run on the jar, `scan/overlap.md`): 168 pairs on the same class and method names as written, 4 flagged by the script (rows "YES"). The scan compares names as written, so I checked the rest by hand through Unium's refmap (`unium.refmap.json`, which gives the SRG name of each Unium target) against the installed rows. That found 3 more pairs of the same kind, which the script misses (Mojmap in one jar, SRG in the other). Hard conflicts (the rule: same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a method another hooks):

1. `ServerChunkCache.getChunk` (SRG `m_7587_`): Harium `ServerChunkManagerMixin`, `@Overwrite`. Unium `ServerChunkCacheMixin` (`@Inject` on `getChunk` and `getChunkBlocking`) and `CompanionChunkWaitsMixin` (`@Inject` on `getChunk`). Found by hand through the refmap. Measured.
2. `PalettedContainer.pack` (SRG `m_188064_`): Harium `PalettedContainerMixin` (serialization), `@Overwrite`. Unium `PalettedContainerPackMixin` (`@Inject` at HEAD and RETURN of `pack`). Found by hand. Measured.
3. `BlockableEventLoop.waitForTasks` (SRG `m_5667_`): Dynamic FPS 3.11.4 `BlockableEventLoopMixin`, `@Overwrite` (the jar is named for Minecraft 1.20.0). Unium `BlockableEventLoopBlockMixin` (`@Inject` at HEAD and RETURN). Found by hand. Measured.
4. `SurfaceRules$Context.m_189576_`: ModernFix `SurfaceRulesContextMixin` (`perf.worldgen_allocation`), `@Overwrite`. Unium `SurfaceContextMixin`, `@Overwrite` of the same name. Script row. Measured (both names are the SRG name as written).
5. `SurfaceRules$SequenceRule.m_183550_`: ModernFix `SequenceRuleMixin` (`perf.worldgen_allocation`), `@Overwrite`. Unium `SurfaceSequenceMixin`, `@Overwrite`. Script row. Measured.
6. `ClientPacketListener.handleLevelChunkWithLight`, the call `ClientLevel.queueLightUpdate(Runnable)`: Solix 0.3.7 (Starlight) `ClientPacketListenerMixin`, `@Redirect`, same call. Unium `ClientPacketListenerPreviewMixin`, `@Redirect`, same call. Client side (also in singleplayer). Script row. Measured.
7. `MinecraftServer.prepareLevels`, the call `ServerChunkCache.getTickingGenerated()I`: ModernFix `remove_spawn_chunks` `MinecraftServerMixin` (`@Redirect`, same call; the option is on in the pack). Unium `MinecraftServerMixin`, `@Redirect`, same call. Script row. Measured.

Hard conflicts: 7 rows, with 4 installed mods: Harium (2: rows 1 and 2), Dynamic FPS (1: row 3), ModernFix (3: rows 4, 5 and 7), Solix (1: row 6). The rule counts a hard conflict as a fact of the Mixins, not as a crash: whether Mixin fails at load or one side wins was not tested.

Not hard (checked by hand), the shared method but a different kind or call:
- Fast Noise `NoiseChunkGeneratorMixin` (Redirects on `fillFromNoise`, SRG `m_213974_`, calls `LevelChunkSection.m_62981_` and `Set.add`; a `WrapMethod` on `m_224324_`). Unium `Inject` at RETURN of `fillFromNoise` and `Redirect` of `Util.backgroundExecutor()` in `fillFromNoise|createBiomes` (`createBiomes` is `m_213908_`). Same method, different calls: not hard.
- Harium `WorldMixin` (`@Overwrite` of `Level.getBlockState`, `m_8055_`). Unium's `FlightNoWaitMixin` and `FlightFallSupportMixin` redirect the call sites of `getBlockState` and `doCheckFallDamage` inside entity methods, not the method. Not hard (inference from the Mixin kinds).
- Entity `move` Redirects of Harium, Create, Lionfish and others versus Unium's `FlightNoWaitMixin`: same method, different at-targets (script compares them). Not hard.
- Yungs API `ModifyConstant` on `prepareLevels`: it targets a constant, not the `getTickingGenerated` call. Not hard.
- FerriteCore 6.0.1: `@Overwrite` of `PalettedContainer` `m_63084_` and `m_63120_`, and an `@Inject` on the constructor. Unium hooks `pack`, not those. No shared method.
- Distant Horizons 3.3.3: `ServerPlayer.changeDimension` and `setServerLevel` (injects), `ChunkMap.save` (inject), class-level server `ChunkGenerator` Mixins. Unium hooks none of these methods. No shared method.
- Turbo for DH: `StructureTemplate$Palette` constructor (inject) and DH classes. Unium's Palette Mixin is an inject on the same constructor (the script row). Not hard.
- Embeddium, Create Steam 'n' Rails, Data Anchor, alltheleaks, Create and others: `@Inject` into the same methods (chunk and packet handlers). Not hard.

Installed jars scanned: 196 (`installed-mixins.tsv`). Note: `installed-mixins.tsv` includes `harium` and `dynamic-fps`, so these conflicts were found in the index, not by running the game.

Other conflicts:
- Embeddium: `@Inject` into `ClientPacketListener.handleForgetLevelChunk` and `handleLevelChunkWithLight` (the script rows). Not hard.
- Data Anchor and Alltheleaks: `@Inject` into `ChunkMap.playerLoadedChunk`; Unium's `ChunkMapEarlySendMixin` redirects the `ForgeEventFactory.fireChunkWatch` call inside that method. Different kinds: not hard (script row).
- Create Steam 'n' Rails: `@Inject` into `ClientChunkCache` methods, where Unium's client chunk cache Mixin also works (script rows). Not hard.
- Installed mods named in the source: Twilight Forest (installed) and Deeper and Darker (installed) are not in the lock-free allowlist; their structures keep their locks (inference from the allowlist code). Not run.

## 8. Issues

- Compatibility: 7 hard Mixin rows (section 7). Measured by reading the jars and refmap. Not run.
- Compatibility, open report: #1 "Crash on latest version" (https://github.com/Hxtomi/unium-source/issues/1, open, 2026-12-05). The report gives no version, no crash report and no mod name. Claimed. Cause unknown.
- Conflicting: the Mixin plugin switches Mixins by mod presence and version (for example `aether_redux` 2.0.19 and `quark` 4.0-462 exact versions), so any update of those mods changes which Mixins run (inference from the plugin code).
- Bugs: none listed. The CurseForge comments (14) could not be read.
- Heavy: not measured. The source says the server ticks more with `leadOnServer` only in the C2ME mode, which is not used here. Memory: several caches (ColumnCache, DensityMemo, ClimateMemo, SharedColumn, NoiseShare) and the previews; no number was measured.
- Complicated: 340 classes, 128 Mixin classes, 25 config keys, system-property overrides, a companion mode for C2ME with a list of C2ME Mixins it removes (`Companion.leaveOut`), and a mod-specific allowlist. Counted from the jar and source.
- Game balance: `flightNoWait` changes what creative flight, spectator and teleport read as collision while chunks are unfinished (inference from the code, section 5). Not tested in play.
- Licence (Claimed and read): PolyForm Shield 1.0.0, a source-available licence and not an open-source one; the README allows modpacks to include it.

## 9. Checks

`Func` ✓ (jar and source read; not run) | `Future` ~ (one open issue with no reply; CurseForge comments not read; no tags; last commit 2026-12-04) | `DL` ~ (CF only: 28,454 project, 58 on the 2.0.1 file; Modrinth not found) | `Build` ✓ (1.20.1 Forge 2.0.1 in range; no dependencies; hashes match; not run) | `Conf` ✓ (196 installed jars scanned: 7 hard rows against Harium 2, Dynamic FPS 1, ModernFix 3, Solix 1)

## 10. Not checked

- Runtime: the jar was not run. No crash test, no load test with the installed set, no performance test, no check of the seven hard rows in game. Reason: the rule is that nothing is run from a downloaded jar.
- Behaviour of the hard rows (crash or one side lost): not tested.
- Whether the final terrain is identical to vanilla: not measured (`unium.verify` exists, off).
- Memory, disk, threads and speed: not measured.
- Whether previews are written to the world save: not traced.
- The skipped collision read of `flightNoWait` (what value it returns): not traced.
- ModernFix's default for `perf.worldgen_allocation` (not read in the jar's plugin). It decides whether rows 4 and 5 are live.
- Fast Noise and Turbo: read by their Mixin rows only, not their sources.
- The GitHub API for this repository (403 in this session): the issue list was read from the web page only, and the CurseForge comments (14) were not readable.
- The full commit history of the repository (shallow clone, one commit).
- The licence question: read from the licence text only, not a legal opinion.
- Mixin names: every Unium target was mapped through its refmap (SRG and as written) and compared with the installed rows (section 7). A method that an installed Mixin names only in a form that is neither Unium's SRG nor its written name was not matched.
