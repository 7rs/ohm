# Profile: Chunk Sending (chunk-sending-forge-fabric)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Facts only; no ranking.
Stopper: none in the jar. The Forge 1.20.1 file loads only with Cupboard (mandatory dependency, not installed; see section 6).
Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunksending/` (jar in `jar/`, 1.20.1 clone in `src-1.20.1/`, the default-branch clone in `src/`, Mixin scan in `cand.tsv` and `overlap.md`).

## 1. Identity

- Name: Chunk Sending. Slug: `chunk-sending-forge-fabric`. Kind: mod, server-side (see section 6).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunk-sending-forge-fabric (project 831663). Measured (CurseForge API).
- Modrinth: no project of this name. Modrinth search for "chunk sending" finds `chunkumulator` (NdXjQHpc, author DuncanRuns, categories `fabric`, `environment` server_only, 66,437 downloads). It is a different project by a different author and is Fabric-only. Measured (Modrinth search).
- Author: someaddon (CurseForge authors list; `mods.toml` `authors="Someaddon"`). Same author as Better Chunk Loading (per the brief; not re-checked here).
- Repository: https://github.com/someaddons/chunksending (issues: https://github.com/someaddons/chunksending/issues). Default branch: `neo26.3` (the `git ls-remote --symref`); the 1.20.1 build is on branch `1.20.1`. Measured (git ls-remote, clone).
- Official site: the CurseForge page (CurseForge `websiteUrl`). No wiki (CurseForge `wikiUrl` empty). Measured.

## 2. Release

- Newest 1.20.1 Forge file: `chunksending-1.20.1-4.1.jar` (CurseForge file 9051333). File date 2026-10-03T20:22:54Z. Release type: release (CurseForge `releaseType` 1). Size 30,073 bytes. Measured (CurseForge file list).
- Hash: SHA-1 `a7d156ac54f32938376205683bb9cd3f32970a36`, MD5 `a88af693b39c8bdb6e61bc769685b61f`. The SHA-1 of the downloaded jar equals the CurseForge SHA-1. Measured.
- CurseForge `gameVersions` of this file: `1.20.1`, `Forge`, `NeoForge`, `Server` (no `Client`). Measured.
- `META-INF/mods.toml` (read in the jar, Measured by reading): `modLoader="javafml"`, `loaderVersion="[36,)"`, `modId="chunksending"`, `version` from the manifest (`Implementation-Version: 1.20.1-4.1`), dependencies `forge [30,)` mandatory, `minecraft [1.20,1.30)` mandatory, `cupboard [1.20.1-1.5,)` mandatory (side BOTH). Forge 1.20.1 range matches; the jar's Forge build loads Forge 47.4.28 by the range, not run.
- Source match: the `1.20.1` branch commit `15850163` (commit 2026-10-02 21:14:26 +0200, subject "4.1: Improved performance of cacheChunkPackets when checking expiry") matches the jar: the manifest `Implementation-Timestamp` is 2026-10-02T21:14:34+0200 and the Mixin list is identical (Measured by reading).
- Older 1.20.1 Forge files on CurseForge: 3.0, 3.2, 3.3, 3.6, 3.7, 3.9 (2026-07-30 to 2026-08-28). Fabric files exist for the same versions (not used).

## 3. Downloads and future

- Downloads: CurseForge 76,378,223 (project total, Forge and Fabric files; the 4.1 Forge file alone has 1,220,974). Date counted: 2026-12-07 (CurseForge API). Modrinth: none (see section 1). Measured.
- Last release (Forge 1.20.1): 4.1, 2026-10-03. No newer file on CurseForge at 2026-12-07 (65 days). Measured.
- CurseForge `dateModified`: 2026-10-13. Measured.
- Last commit: the default branch and the 1.20.1 branch both have commit 2026-10-02 21:14:26 +0200 as their head (the 1.20.1 head is `15850163`, the default head `6a5aed0`). The `main` branch is older (2023-05-03). Measured (git clone and `git log`).
- Open issues: the GitHub issues page (WebFetch, 2026-12-07) shows 0 open issues. The closed count is not shown. The GitHub API was not usable for this repository in this session (`gh api` replied that GitHub access to the repository is not enabled), so the list is not Measured from the API. Claimed (issues page only).
- Author's direction: the README says the mod "optimizes chunk packet delivery through sorting and distributing them over time", with two stated benefits: seamless login, teleport, respawn and dimension change (nearby chunks load first), and less network strain for slow connections (Claimed). The default branch (`neo26.3`) carries more keys than the 1.20.1 jar (see section 5), so the author works on newer lines; no roadmap was found.

## 4. Function

- Category: server-side network optimization (chunk packet pacing and ordering), plus a packet cache and an item-frame map update rate (the last is not about chunks).
- Layer: the send path only. Measured by reading the 1.20.1 source (`src-1.20.1/src/main/java/com/chunksending/`):
  - `ChunkMapMixin` (`@Inject playerLoadedChunk` at HEAD, cancellable): when a chunk is about to be sent to a player and the call is not from the server thread, it re-runs the call on the server thread; otherwise it cancels the call and queues the chunk on the player (`attachToPending`). The queue is `ServerPlayerChunkSending.chunksToSend` (a `HashMap<ChunkPos, Data>`).
  - `ServerPlayerChunkSending`: `untrackChunk` HEAD removes a queued chunk that leaves the view; `tick` RETURN drains the queue; the queue is cleared on a dimension change and on disconnect.
  - `EventHandler.onServerTick` (Forge `TickEvent.ServerTickEvent`, START): computes `maxChunksPerPlayer` for the tick (see below).
  - `cache/*PacketCacheMixin`: keeps the built `ClientboundLevelChunkWithLightPacket` on the `LevelChunk` (through the `IChunkPacketCache` interface) and reuses it for other players (`cacheChunkPackets`).
  - `map/ServerEntityMapMixin`: item frames with maps, update intervals (not chunks).
- Per-tick rate (Measured, code): at START of each server tick, `pendingChunks` is the sum over pending players of `min(maxChunksPerTick, queued)`. If the sum is at most `maxChunksPerTickAll` (or nobody is pending), `maxChunksPerPlayer = maxChunksPerTick`; otherwise `maxChunksPerPlayer = max(1, maxChunksPerTickAll / pendingPlayers)`.
- Amount sent per player per tick (Measured): `(isDedicatedServer ? 1 : 3) * maxChunksPerPlayer`. So the integrated server (singleplayer and LAN) sends three times as many as a dedicated server with the same config. This multiplier is hard-coded in the 1.20.1 build; there is no key to turn it off.
- Order (Measured, `ServerPlayerChunkSending.tick`): chunks within Chebyshev distance 1 of the player's chunk come first; the rest share one class (distance 100); inside the class the order is the squared distance to a point. With `prioritizeDirection` the point is the player's position moved 48 blocks (16 x 3) along the look direction; without it, the player's position.
- A chunk that is not loaded yet (`getChunkNow` returns null) is not sent in that tick. It stays queued while the player still tracks it, and is removed only when it is no longer tracked (Measured).
- Caching (Measured): a built packet is kept on the chunk and reused for other players while it is valid. Invalidation hooks: `LevelChunk` `setBlockState`, `setBlockEntity`, `removeBlockEntity`, `clearAllBlockEntities`, `replaceBiomes`, `setLoaded`; `ChunkAccess` `setUnsaved`, `setHeightmap`, `setBlockEntityNbt`, `fillBiomesFromNoise`; `ChunkHolder` `blockChanged` and `sectionLightChanged` (RETURN); `ChunkMap.resendBiomesForChunks` (HEAD). A packet also expires 5 minutes after it was built (`EventHandler.addToClear`, called only when a packet is built). The cache is used only on the server thread.
- What it does not do (Measured by reading the source): it does not change chunk loading (tickets, the view distance, the chunk map's loading and I/O), does not generate chunks, does not change the chunk generator or noise, does not send or pace Distant Horizons LOD data, and has no client code. It does not change the view distance, and it does not raise the rate of a chunk that the server has not loaded yet.
- Where the description and the source disagree: the 1.20.1 description says the config is "mostly relevant for dedicated servers", and the code also applies the x3 multiplier in singleplayer (consistent). The README says "sorting and distributing them over time": the code distributes them per tick with a cap, and the cap is not per time. No disagreement otherwise found.
- The 1.20.1 build has no client-requested rate and no chunk batch acknowledgement (no `PlayerChunkSender` and no `ChunkBatchFinished` handling). The `neo26.3` source has `PlayerChunkSenderMixin`, `desiredChunksPerTickModifier` and `maxUnacknowledgedChunkBatches`; they are not in the 1.20.1 jar (Measured: no such class or key in `src-1.20.1` or the jar). Whether vanilla 1.20.1 sends a burst of loaded chunks in one tick without this cap is inference (vanilla 1.20.1 sends on load; not measured here).
- Fast-travel case (Measured by code, not run): a teleport within one dimension keeps the queue. The new area's chunks are queued by `playerLoadedChunk`, sent nearest first, and at most 15 per player per tick (45 in singleplayer, 15 dedicated; a lower value when many players are pending). Chunks that are still generating wait in the queue; the mod does not make them load sooner. A dimension change clears the queue, so the new dimension starts with an empty queue. Chunks that leave the view are removed from the queue (`untrackChunk`). Whether this helps the player in play (less stutter, faster visible area) was not measured.

## 5. Defaults

Source of the keys: `CommonConfiguration.java` in the 1.20.1 branch, and the `serialize` text. The file is written by Cupboard (`new CupboardConfig("chunksending", ...)`, JSON). The exact file name Cupboard uses was not read (inference: `config/` with a name built from `chunksending`).

| Key (JSON path) | Default | Meaning (code) |
| --- | --- | --- |
| `maxChunksPerTick` | 15 | per player per tick (x3 singleplayer, x1 dedicated) |
| `maxChunksPerTickAll` | 80 | total per tick over all pending players, split equally, minimum 1 |
| `prioritizeDirection` | true | sort toward the look direction |
| `cacheChunkPackets` | true | reuse built packets; the MixinConfig disables the cache Mixins when false |
| `debugLogging` | false | logs sent and queued counts |
| `ItemFrameMaps.enabled` | true | item-frame map updates (the MixinConfig disables `ServerEntityMapMixin` when false) |
| `ItemFrameMaps.itemFrameMapUpdateInterval` | 100 | ticks, to all players in a dimension (vanilla 10 by the config text) |
| `ItemFrameMaps.itemFrameMapUpdateNearbyInterval` | 20 | ticks, nearby players (vanilla 10 by the config text) |
| `version` | 1 | if absent and `maxChunksPerTick` is 5, it is set to 15 and saved |

- Main feature on by default: yes (the cap, the queue and the cache are all on). Measured.
- Not in the 1.20.1 jar (present in the `neo26.3` source only): `enableSinglePlayer`, `maxUnacknowledgedChunkBatches`, `desiredChunksPerTickModifier`. Measured.
- Keys that matter for the pack's case (inference from the code, not measured): `maxChunksPerTick` and `maxChunksPerTickAll` set the pace; `cacheChunkPackets` and `ItemFrameMaps.*` change behaviour that players can see on maps.
- Restart: the MixinConfig reads `cacheChunkPackets` and `ItemFrameMaps.enabled` when Mixins are applied (at startup), so a change needs a restart (inference from the code; not tested).
- Which keys would have to be shipped: this is a server setting (the server applies it, and in singleplayer the integrated server reads the player's `config/`). Under the pack's rule, a server or gameplay setting goes in `config/`. Nothing is shipped now: the mod is not installed.
- Key bindings: none. The mod has no client code and no `KeyMapping`. Nothing to check against the key rule.

## 6. Dependencies and side

- Cupboard (CurseForge 326652, mod id `cupboard`): mandatory, range `[1.20.1-1.5,)`. Installed: no (not in `modpacks/ohm/mods/`, per the brief). Installed-range check: the newest 1.20.1 Forge file of Cupboard is `cupboard-1.20.1-4.2.jar` (CurseForge file 8889041, 2026-09-15, release), whose manifest version is `1.20.1-4.2`, inside `[1.20.1-1.5,)`. Its `mods.toml` declares only `forge [30,)` and `minecraft [1.19,1.30)`, both mandatory. Measured (jar read, not run). Cupboard's CurseForge downloads: 222,261,797; its last CurseForge update 2026-09-16 (Measured). Cupboard's CurseForge files list Client and Server.
- Cupboard's own Mixins (read with `mixin_scan.py`): 11 rows, 6 same-method pairs with installed jars (`Entity.load` with balm, data-anchor, improved-mobs), 0 hard. Measured.
- Forge `[30,)`: the pack's Forge 47.4.28 is in range (Measured by the range).
- Minecraft `[1.20,1.30)`: the pack is 1.20.1 (in range).
- Optional dependencies: none.
- Load without Cupboard: a mandatory dependency that is missing stops the load (inference from the Forge rule for `mandatory=true`; not run).
- Side: the mod's Mixins target server classes only (`ChunkMap`, `ServerPlayer`, `ServerEntity`, `ChunkAccess`, `ChunkHolder`, `LevelChunk`), there are no client classes and no `Dist` or `OnlyIn` marker in the jar (Measured by reading the class files). The `side="BOTH"` in `mods.toml` is the side of the dependency entries, not a marker of the mod. CurseForge lists the file as Server (Measured). Result: server-only. The integrated server runs the same code in singleplayer and LAN. A client install adds nothing and does not fail. The metafile value (`side`) is the researcher's decision; the rules in CLAUDE.md name only `client` and `both`.

## 7. Conflicts with the installed mods

- Mods with the same function installed: none found. Measured by the installed index: the only installed Injects on `ChunkMap.playerLoadedChunk` are alltheleaks (TAIL) and data-anchor (RETURN); none is a Redirect or an Overwrite, and what they do was not read. Checked by class-file scans of the installed jars: Distant Horizons 3.3.3 (no reference to `ClientboundLevelChunkWithLightPacket`, `ClientboundLevelChunkPacketData`, `playerLoadedChunk`, `PlayerChunkSender`), Turbo for DH 1.6.0 (no such reference; one class file contains the string `ChunkMap`, not read further), Fast Noise 1.0.13 (none), Embeddium 0.3.31 (none). Distant Horizons' LOD data uses Forge plugin packets (`ForgePluginPacketSender`); it does not use the chunk packet (Measured: class names; the traffic path is inference).
- Options the installed mods already ship: none for sending. ModernFix ships `mixin.perf.remove_spawn_chunks` (spawn chunks, not sending; `.claude/refs/settings.md` line 287).
- Mixin scan (the candidate jar, `mixin_scan.py`, 30 rows from 1 jar; `mixin_overlap.py` against `installed-mixins.tsv`): the index holds 11,274 rows from 151 installed jars that have Mixin rows (of 196 installed). Same-method pairs: 24. Hard-conflict candidates (same `Redirect` or `ModifyConstant` call, or `Overwrite` on a hooked method): 0.
- Same-method pairs (method level, names as written; none is hard):
  - `ChunkMap.playerLoadedChunk`, Inject HEAD (candidate, cancellable): alltheleaks (Inject TAIL), data-anchor (Inject RETURN). The candidate cancels the call at HEAD; whether the TAIL and RETURN injectors of the other two still run after a cancel is not checked.
  - `ServerPlayer.tick`, Inject RETURN (candidate): botania (Inject), create-steam-n-rails (Redirect), platform (Inject), yungs-api (Inject).
  - `LevelChunk.setBlockState`, Inject HEAD (candidate, cache): harium (Inject and Redirect), solix (Redirect).
  - `LevelChunk.setBlockEntity`, Inject HEAD (candidate, cache): create (Inject), superb-warfare (Inject).
  - `ServerEntity.sendChanges`, ModifyVariable STORE and Inject RETURN (candidate, item frames): small-ships (ModifyExpressionValue), vanillabackport (Inject).
  - `ServerEntity.addPairing`, Inject HEAD (candidate, item frames): data-anchor (Inject).
- Not compared by the scan: ModernFix has Overwrite hooks on `ChunkAccess` (`m_62769_`) and `ChunkHolder` (`m_140085_`, `m_212234_`), and Harium on `ServerChunkCache` (Overwrite `m_7587_`). These names are SRG names; the scan compares names as written, so an overlap with the candidate's Mojmap names (`setUnsaved`, `blockChanged`, `sectionLightChanged`, `fillBiomesFromNoise`) can neither be confirmed nor ruled out by the tool. Read by hand: not done (no mapping file).
- Cupboard (new library) has 6 same-method pairs with installed jars (section 6), 0 hard.
- Interaction with Distant Horizons 3.3.3 and Turbo 1.6.0: no Mixin on the same method (Measured by the index). DH hooks `ChunkMap.save` (Inject) and `ServerChunkCache` (its server generator). The candidate does not hook either. Turbo's `exact_radius` 16 generation runs in its own background pool with the real generator (`.claude/refs/notes.md` line 218 and `issues.md` line 477); the candidate does not pace or change that generation.
- Interaction with Embeddium 0.3.31 (client chunk build): Embeddium hooks `ClientLevel` (`onChunkLoaded`, `unload`), `ClientPacketListener.handleForgetLevelChunk` and `LevelRenderer`. None is a candidate target (Measured by the index). The candidate changes only when the server sends a chunk, so the client's Embeddium build of a section starts later and in a steady flow (inference; not tested).
- Oculus, Superb Warfare, Create and others: only the same-method pairs above; no hard conflict.
- Thread safety with modded worldgen: the candidate does not generate chunks. It reads `LevelChunk` data on the server thread only (the cache checks `isSameThread`). Modded generators (Twilight Forest, Deeper and Darker, and others) are not in its path as far as the code shows (inference; the mod's generator contact is none).
- Cache risk: a light or block change that does not reach one of the hooked methods would leave a stale packet for players who join or load the chunk later (inference from the hook list; not tested).

## 8. Issues

- Compatibility: the config text says "Disable if you're having mod compat issues" for `cacheChunkPackets` (Claimed, `CommonConfiguration.java`). No issue report found (the GitHub issues page shows 0 open issues; section 3).
- Conflicting: none found by the scan (section 7). The `ChunkMap.playerLoadedChunk` HEAD cancel shares its method with alltheleaks and data-anchor (inference, not tested).
- Bugs: none reported (GitHub issues page, 0 open). Not measured by a run.
- Heavy: the packet cache holds one built packet per chunk for up to 5 minutes after the build (Measured, code). Memory not measured. Cost of the per-tick sort (a list sort of the queued chunks per player per tick) not measured.
- Complicated: a second queue beside vanilla's loading: a chunk can be loaded and tracked and still wait for the server's per-tick cap. Behaviour is not measured.
- Game balance: `ItemFrameMaps` changes the update interval of item-frame maps (100 ticks to all players, 20 nearby; vanilla 10 by the config text). Measured (defaults). That is a visible gameplay change for players who use maps in item frames.
- Negative points from the reviews: CurseForge comments and reviews are not available through the API (not checked).

## 9. Checks

`Func` ✓ (1.20.1 source and jar read) | `Future` ~ (last file 2026-10-03, GitHub issues page only, no API; no roadmap found) | `DL` ~ (CurseForge 76,378,223 on 2026-12-07; no Modrinth project) | `Build` ✓ (`mods.toml` and jar read, Forge 1.20.1 range; needs Cupboard, not installed) | `Conf` ✓ (151 installed jars with Mixin rows, 196 installed; 0 hard, 24 same-method pairs)

## 10. Not checked

- No run: the send rate, the fast-travel effect, the stale-cache risk and the server load were not measured in a game or on a server.
- Vanilla 1.20.1 send behaviour without the mod: no 1.20.1 Minecraft jar was read; the statement about vanilla sending without a cap is inference.
- Mixin order: whether the TAIL and RETURN injectors of alltheleaks and data-anchor run after this HEAD cancel was not checked.
- SRG overlaps: the ModernFix and Harium Overwrites on `ChunkAccess`, `ChunkHolder` and `ServerChunkCache` use SRG names and could not be matched to the candidate's names without a mapping file (section 7).
- Cupboard's runtime config file name: not read (the candidate's config path is inference).
- GitHub: the API was not usable for this repository in this session; the open and closed issue lists are from the issues page only (WebFetch). The 26.x and Fabric branches were not read beyond what is stated (the `neo26.3` source was read only for the config keys and the `PlayerChunkSender` difference).
- CurseForge: comments, reviews and the file changelog were not available through the API.
- Turbo's class that contains the string `ChunkMap`: not read.
- Modrinth: no project of this name; `chunkumulator` was read from the search result only.
- Open question for the researcher: whether the server-only side is accepted for the metafile (the rules name `client` and `both` only).
