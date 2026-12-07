# Chunk Optimization (ChunkOpt, mod id `chunkopt`): profile

Topic: chunk-loading. Candidate: CurseForge project 1400281, slug `chunk-optimization`. Profiled 2026-12-07 by mod-profiler. No stopper: the newest 1.20.1 Forge file is a Forge `javafml` mod for 1.20.1 (read from `mods.toml`; nothing was run). Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunk-optimization/` (jar, extracted classes under `x/`, `cand_mixins.tsv`, `overlap.md`).

Labels: **Measured** (API or download hash), **Measured by reading** (jar, bytecode, `javap`), **Claimed** (listing, description, `mods.toml` text), **inference** (from the code, not run).

## 1. Identity

- Name: Chunk Optimization (CurseForge). Mod id `chunkopt`; display name `ChunkOpt` (`mods.toml`). Class package `com.example.chunkopt`. Kind: mod (Forge, `javafml`).
- Slug: `chunk-optimization` (CurseForge).
- Modrinth: none. A Modrinth search for "chunk optimization" (2026-12-07) returns no project of that name. The Modrinth project `chunkopt` (ChunkOpt by Gvoper, 1,234 downloads, Forge/Fabric/NeoForge) is a different mod and is not this candidate (Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunk-optimization (project 1400281). Author: PoorQuality. CurseForge license: MIT License (Claimed); `mods.toml` says `license = "MIT"` (Measured by reading).
- Repository: none. CurseForge `sourceUrl` is null and `mods.toml` has no URL (Measured). The jar is the only source.
- Official site: none (CurseForge `websiteUrl` is the CurseForge page). Wiki: none (`wikiUrl` null). Issue tracker: none (`issuesUrl` null).
- CurseForge categories: Server Utility, Performance (Measured).

## 2. Release

- Newest 1.20.1 Forge file: `ChunkOpt-1.0.2.jar`, CurseForge file 7865912, uploaded 2026-04-03 05:07:33 UTC, release type 1 (release), 56,517 bytes (Measured).
- Hashes: SHA-1 `a682858609488f4bfe10e7a32b64eca273def337`, MD5 `f324ad71b1c87a730cc1c8b24fb4cb4a`. The downloaded jar matches both (Measured).
- File tags on CurseForge: `1.20.1`, `Forge`, `Server` (Measured). No `Client` tag.
- `META-INF/mods.toml` (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, mod `version = "1.0.2"`, dependencies `forge` `[47.4.0,)` mandatory and `minecraft` `[1.20.1]` mandatory, both with `side = "SERVER"`. No `displayTest`, no `clientSideOnly`, no `serverOnly` key.
- Class files are major version 61 (Java 17). The bytecode uses Forge SRG names (`m_...`), so the jar is built for Forge 1.20.1 (inference from the names; not run).
- Forge 1.20.1 load: the metadata matches the pack (Forge 47.4.28). Not run in the game.
- Other 1.20.1 files on CurseForge (Measured, not read): `ChunkOpt-1.0.1.jar` (7314608, 2025-12-10, 11,796 downloads), `legacyrandomfix-1.0.0.jar` (7307489, 2025-12-08, 46 downloads), `chunkopt-1.0.0.jar` (7307317, 2025-12-08, 63 downloads).
- Template residue (Measured by reading): `mods.toml` still has the template comments "Must match your @Mod annotation in ChunkOptMod.java" and "Matches build.gradle version"; the package is `com.example`; `data/chunkopt/forge/biome_modifier/test_oak_tree.json` ships and is active (section 4). This looks like a development build (inference).

## 3. Downloads and future

- Downloads (CurseForge API, read 2026-12-07): mod total 106,738 (all files, the API's `downloadCount`), 33 favourites. The 1.20.1 Forge files: 1.0.2 254, 1.0.1 11,796, 1.0.0 63, legacyrandomfix 46 (Measured). Modrinth: no project, 0 (Measured).
- Dates: created on CurseForge 2025-12-08; last file 2026-04-03; CurseForge `dateModified` 2026-04-03 05:33 UTC. Four 1.20.1 files between 2025-12-08 and 2026-04-03, none since (Measured).
- Last release: 2026-04-03 (1.0.2). Last commit: none (no repository).
- Open and recent issues: no issue tracker is linked. CurseForge comments are enabled (`hasCommentsEnabled` true), but the CurseForge website and comment list are not reachable from this session: Not checked.
- Direction stated by the author: only the summary and `mods.toml` (Claimed). Nothing about future work.

## 4. Function

Claimed (CurseForge summary): "optimizes Minecraft chunk generation with deferred chunk loading, lazy decoration, and adaptive TPS-based budgets for smoother exploration and stable server performance". `mods.toml`: "optimizes server performance by using asynchronous chunk generation and lazy decoration with adaptive budgets. Includes a /chunkopt status command for live monitoring."

What the code does (Measured by reading the bytecode; `javap -p -c` on every class; nothing run):

- **Active path (the only one reachable in play):** `DeferredBiomeModifier` (serializer `chunkopt:deferred`) reads the shipped JSON files under `data/chunkopt/forge/biome_modifier/`. Its codec has `targets`, `namespaces` and `prefixes`; the shipped files use only `targets` (exact placed-feature keys) and no biome selector, so the modifier applies to every biome. For each listed feature it inserts `DeferredExecutionModifier` as the first placement modifier, before the feature's own modifiers.
- At generation time, `DeferredExecutionModifier.getPositions` runs once per chunk per listed feature, with the chunk origin as input (inference from the order of the modifiers and the call). If the global budget has room (`BudgetManager.hasCapacityForNew`, cost `newPlacementCost`), the feature is placed as normal. If not, the feature is skipped for that chunk and recorded in `RetryTracker`, a `ConcurrentHashMap` keyed by chunk and feature.
- Budget (`BudgetManager`): one global `AtomicInteger`, reset in `ChunkOptMod.onServerTick` at the START phase of each server tick. Value (Measured by reading the arithmetic):
  - TPS at or above `tpsTarget` (20): `maxBudget` (100).
  - TPS between `tpsLow` (18) and `tpsTarget`: `(int) max(1, maxBudget * (tps - tpsLow) / (tpsTarget - tpsLow))`.
  - TPS at or below `tpsLow`: `max(1, maxBudget / 4)` = 25.
  - With `adaptiveBudget` off: `maxBudget` always.
  - TPS comes from `TpsMonitor` (1000 / tick milliseconds, capped at 20, smoothed; Measured by reading).
- With the defaults at 20 TPS: 100 units per tick, 5 per new placement, so at most 20 gated placements per server tick across all dimensions and chunks (inference from the code; not measured). Each retry costs `retryPlacementCost` (1); its config comment says 0 means always allow.
- **Retries:** `RetryTracker.getReady` returns entries for the same chunk and feature when that placement is evaluated again. Nothing in the jar starts a second placement for a chunk. The "lazy decoration" queue (`LazyDecorator`) has no producer: `enqueue` and `enqueueTask` have no callers, `VanillaDecorTask` is never constructed, `runBudgeted` has no caller (call graph from `javap`, Measured). So a skipped feature is, by this code, never placed later (inference; a chunk's features run once when it is generated; not run in game).
- **Memory:** `RetryTracker.clearChunk` and `clearAll` have no callers (Measured). Skipped entries stay in the static map for the life of the JVM, and `onServerStopping` clears only the lazy queue. Size not measured.
- **Not touched:** no Mixin, no access transformer. No reference to `ChunkMap`, `ChunkHolder`, `TicketType`, `ChunkSender` or `ServerPlayer`. `ServerChunkCache` and `ChunkGenerator` appear only in `TickHandler`, `VanillaDecorTask` and `LazyDecorator`, which are dead or diagnostic (Measured). So: no change to chunk loading, tickets, chunk sending to the client, or chunk status steps. "Deferred chunk loading" in the listing is not in the code.
- **Structures:** the shipped targets name no structure starts. Of the 28 Ice and Fire CE targets, 15 are structures (`cyclops_cave`, `hydra_cave`, `pixie_village`, `gorgon_temple`, `mausoleum`, ...) found under `worldgen/structure` in the installed jar, not as placed features, so the gate cannot match them (inference from the biome feature step). Structure Layout Optimizer is not affected.
- **Ores:** gated ores are only those in the lists: Ice and Fire CE `sapphire_ore` and `silver_ore`, and six Fossil ores (Fossils not installed). Vanilla and other mods' ores are not gated.
- **Targets:** 392 keys in 9 files (Measured): `biomesoplenty_all` 268, `dungeons_arise_structures` 39, `fossils_all` 30, `iceandfire_all` 28, `farmersdelight` 9, `ecologics_all` 8, `waystones` 6, `swem_all` 3, `test_oak_tree` 1 (`minecraft:oak`).
  - Installed mods with targets (checked against the jars' `mods.toml` and `data/`): Waystones (all 6 targets exist as placed features), Ice and Fire CE (`modId` `iceandfire`; 13 of 28 exist as placed features, the other 15 are structures).
  - `minecraft:oak` is vanilla. Which biomes list the vanilla oak placed feature was not checked (no vanilla jar in the work directory).
  - Not installed (targets inert): Biomes O' Plenty, Fossils, Dungeons Arise, Swem, Ecologics, Farmer's Delight.
- **Diagnostics:** `FeatureRegistryHook` runs only if `diagnostics` is on (default off). It counts features with "tree", "ore" or "structure" in the name at server start and logs them. It changes nothing.
- **Stress and status commands** (`ChunkOptCommands`, registered by `@Mod.EventBusSubscriber`): `/chunkopt status` prints TPS, budget and executor queue. `/chunkopt stress` runs `ChunkStressRunner` (modes grid, spiral, random; radius up to `maxStressRadius`). It builds `ChunkGenPlan` objects from `ThreadLocalRandom` positions on the `ChunkGenExecutor` worker threads, and `integratePlan` only logs and counts them (no `ServerLevel` call found; Measured). So the stress test generates no chunks, and the "asynchronous chunk generation" of the description is not in the gameplay path (inference from the bytecode).
- **Permission:** no `requires` or `hasPermission` call in the command builder (Measured; the obfuscated names were also checked). Inference: any player may run `/chunkopt stress` on a server that uses the default command permission. Not run.
- **Description against source:**
  - "deferred chunk loading": not in the code (no chunk-loading code).
  - "lazy decoration": the queue exists but has no producer. The working mechanism is skip-and-retry, and the retry has no producer.
  - "asynchronous chunk generation": the executor is created at start (`newFixedThreadPool`) and used only by the stress command.
  - "adaptive TPS-based budgets": true (`BudgetManager` with `TpsMonitor`).
- **Category:** world generation, feature placement budget. It acts on new chunks only: chunks already generated keep their features.

**Fast-travel case (vehicles, flight, teleport):** the mod does not change how chunks are requested, generated up to the feature step, or sent. When the player moves fast, many new chunks are generated in a short time. The global budget then limits gated placements (20 per tick at 20 TPS by default, 5 at or below 18 TPS), so most gated features in those chunks are skipped and not placed later (inference from the code; not run). The budget shrinks as TPS falls, so the loss is larger in the lag that fast travel causes. Chunk arrival itself is not helped (Measured by absence of chunk code).

**Hardcore side effects (inference from the code; none run):**
- Holes: a skipped feature is missing from the whole chunk, not only from the part that is loaded. Affected installed features: Waystones (6 kinds; a waystone may be missing in a chunk), Ice and Fire CE sapphire and silver ore, lily flowers, dreadwood and the `spawn_*` placed features listed in the targets, and vanilla `minecraft:oak` if its placed feature is used in the biome.
- Edge of loaded chunks: the gate works per chunk origin, so a feature whose origin is in a neighbour chunk is gated by that neighbour's budget. The code has no seam logic, so a feature can be partly placed in the chunk next to a skipped one (inference).
- Mobs: the mod does not touch spawning. Mobs can spawn in a chunk where a gated feature was skipped; whether a missing tree or waystone changes a spawn is not checked.

## 5. Defaults

Server config file: `chunkopt-server.toml`. It is a `ModConfig.Type.SERVER` file: it lives in the world's `serverconfig/`, and a new world takes `defaultconfigs/chunkopt-server.toml` if the pack ships one (Measured by reading `ChunkOptConfig`; the file name follows Forge's `<modid>-server.toml` rule). Nothing is shipped now.

| Category | Key | Default | Range | Effect in play (Measured by reading) |
| --- | --- | --- | --- | --- |
| Performance | `adaptiveBudget` | true | bool | yes: budget scales with TPS |
| Performance | `tpsTarget` | 20.0 | 1 to 20 | yes: TPS at or above it gives full budget |
| Performance | `tpsLow` | 18.0 | 1 to 20 | yes: at or below it gives `maxBudget / 4` |
| Performance | `diagnostics` | false | bool | logs only |
| Performance | `maxThreads` | max(2, CPU threads) | 1 to 64 | stress command only; hardware-dependent, do not ship |
| Performance | `maxTasksPerTick` | 64 | 1 to 1024 | read only by dead code (`LazyDecorator`) |
| Performance | `maxQueuedPlans` | 1024 | 64 to 8192 | stress command only |
| Performance | `maxStressRadius` | 15 | 1 to 64 | stress command only |
| Budget | `maxBudget` | 100 | 1 to 10000 | yes: budget per tick at full TPS |
| Budget | `newPlacementCost` | 5 | 1 to 1000 | yes: cost of a gated placement |
| Budget | `retryPlacementCost` | 1 | 0 to 1000 | yes: cost of a retry (0 = always allow, per the comment) |

Keys that matter for play: `adaptiveBudget`, `tpsTarget`, `tpsLow`, `maxBudget`, `newPlacementCost`, `retryPlacementCost`. Shipping any of them would be a settings choice (enforced, server side: `config/` is not the place for it; the server file belongs in `defaultconfigs/` for new worlds, per the pack's rule).

Default key bindings: none. The jar has no key mapping and no client class (Measured by reading), so the key rule in `.claude/refs/notes.md` does not apply.

## 6. Dependencies and side

- Required mods: none beyond Forge `[47.4.0,)` and Minecraft `[1.20.1]` (Measured). Pack: Forge 47.4.28 and Minecraft 1.20.1 (`pack.toml`). Installed: yes, both.
- Optional mods: none declared.
- Side: server. CurseForge tags the file `Server`. Both dependencies are declared `side = "SERVER"`. The jar references no client class (no `net/minecraft/client`, no screen, no key mapping; Measured by reading the class references). It is not `clientSideOnly`.
- Integrated server (singleplayer and LAN): the integrated server runs in the client's JVM, so a PC that plays a world with this mod needs the jar installed (inference).
- Dedicated server: needs the jar.
- Client without the jar joining a server with it: not checked (Forge handshake, not run).
- The event subscribers use `@Mod.EventBusSubscriber(modid="chunkopt")` with no `value`; the default sides of that annotation are Claimed from Forge's documentation, not read in source here.

## 7. Conflicts with the installed mods

- Same function among installed mods: none found. The installed mods that act on world generation are Fast Noise (`zfastnoise`, noise), Structure Layout Optimizer (structure placement), Async Locator (locating), Distant Horizons and Turbo (LODs), and ModernFix `remove_spawn_chunks` (spawn chunks). None of them gates placed features (read from the installed set and the records in `.claude/refs/notes.md` and `settings.md`). No installed option does what this mod's budget does (no shipped setting of the installed mods covers it: inference from the records).
- Options the installed mods already ship: not applicable beyond the above.
- Mixin scan (`mixin_scan.py` on the candidate, then `mixin_overlap.py` against `installed-mixins.tsv`): 0 Mixin rows from 0 jars. The jar has no `mixins.json` and no Mixin class (`grep` for `spongepowered` and `mixin` in its classes and `mods.toml`: none). Hard conflicts: 0. The scan compared against 151 installed jars that carry Mixin rows (11,274 rows; 196 jars installed).
- Overlap that the Mixin scan does not see: the biome modifier changes the feature lists of Waystones and Ice and Fire CE in every biome. Another installed modifier that adds the same feature later is not gated (inference). Not measured.
- Thread safety with modded worldgen: the gate reads config values and uses an `AtomicInteger` and a `ConcurrentHashMap`; no unsynchronized shared state found (Measured by reading; not stress-tested). None of the installed Twilight Forest or Deeper and Darker keys is a target.
- Key binding conflicts: none (no key mapping).
- Libraries: none needed. Cupboard, Carbon Config and C2ME are not used by this jar (Measured: no reference).

## 8. Issues

No issue tracker is linked, and no review or comment was read (the CurseForge comments are not reachable here). Points from the jar itself, grouped by the headings the brief asks for:

- Compatibility: none found by the Mixin scan or by the namespace check against the installed set.
- Conflicting: none found.
- Bugs (Measured by reading):
  - The retry path has no producer: skipped placements are not retried (section 4).
  - `RetryTracker` is never cleared (`clearChunk` and `clearAll` have no callers): memory grows with each skipped placement.
  - `/chunkopt stress` generates no chunks; its numbers measure a placeholder plan pipeline, not generation.
  - `FeatureCostManager` has no caller; `maxTasksPerTick` is read only by dead code.
  - The jar ships `test_oak_tree.json` (targets `minecraft:oak`), a test file that is active.
  - Template comments remain in `mods.toml`.
- Heavy: not measured.
- Complicated: no.
- Game balance (inference): gated features missing in new chunks (trees, waystones, Ice and Fire CE ore and lilies). Holes are permanent for those chunks, and the budget shrinks at low TPS.

## 9. Checks

`Func` ✓ (every class read with `javap`) · `Future` ~ (one author, no repository, no issue tracker; last file 2026-04-03) · `DL` ~ (CurseForge only; not on Modrinth; 106,738 downloads, 254 on 1.0.2) · `Build` ✓ (jar read; Forge 1.20.1 metadata; not run) · `Conf` ✓ (0 Mixin rows against 151 indexed installed jars, 196 installed; the target namespaces checked against the installed jars).

## 10. Not checked

- Not run in the game: no test of the budget, the holes, the fast-travel effect or the memory growth. The effects in sections 4 and 8 are from the bytecode.
- The vanilla `minecraft:oak` placed feature and the biomes that use it: no vanilla jar in the work directory.
- The exact placement of the Waystones and Ice and Fire CE targets in biomes: only that the keys exist as placed features (or structures) in the installed jars.
- Forge's default sides for `@Mod.EventBusSubscriber`: Claimed, not read in source.
- CurseForge comments and reviews: not reachable from this session (the website is blocked; the API has no comment list).
- Files 1.0.1, 1.0.0 and `legacyrandomfix-1.0.0.jar`: listed only, not read. The 1.0.2 jar is the candidate.
- No repository: no clone. Vanilla feature-step threading (which thread runs `applyBiomeDecoration`) was not read, so the thread context of the gate is inference.
- Client without the jar joining a server with it: not checked.
- Interaction with Distant Horizons and Turbo for Distant Horizons (their LOD data and the features in it): inference only, not checked.
- Whether `/chunkopt stress` can be run by a player on a server with the default command permission: inference from the missing permission check, not run.
