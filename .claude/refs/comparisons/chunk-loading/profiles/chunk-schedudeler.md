# Profile: Chunk Schedudeler (chunk-schedudeler)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler (Steps 2 and 3, facts only). Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunk-schedudeler/` (jar in `jar/`, source clone at tag `v0.9.1-beta-1.20.1` in `src/repo/`, Mixin scan in `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/cs-scan/`).

Stopper: none. The jar loads on Forge 1.20.1 (Measured by reading `mods.toml`; not run in a game).

Label key: Measured (a count or hash from an API or a computed value), Measured by reading (read in the jar or the source), Claimed (the author's or a listing's text), inference.

## 1. Identity

- Name: Chunk Schedudeler. Slug: `chunk-schedudeler`. Mod id: `chunkschedudeler`. Author: HDainester (`mods.toml`, Measured by reading).
- Kind: mod (code, one server-side block, one class of block entity).
- Modrinth: https://modrinth.com/mod/chunk-schedudeler (project id EXpdNSkw; team K0FRANA8).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunk-schedudeler (project 1097362).
- Repository: https://gitlab.com/srcmc/chunkschedudeler (GitLab; the default branch and tag `v0.9.1-beta-1.20.1` commit `ec3661cc`).
- Official site and wikis: none found. CurseForge `wikiUrl` is null; Modrinth `wiki_url` is null (Measured, API). The repository's README is the only documentation. The README links an external repo `gitlab.com/hdedu/scheduler` for the scheduling algorithm (not read).
- License: LGPL-3.0-or-later (Modrinth API; the repository's `LICENSE.md` not read).

## 2. Release

- Newest file for 1.20.1 Forge: version `0.9.1-beta`, file `chunkschedudeler-forge-1.20.1-0.9.1-beta.jar`, released 2024-12-17 (Modrinth `date_published` 2024-12-17T10:58:40Z; CurseForge `fileDate` 2024-12-17). Release type: beta (both sites: Modrinth `version_type` beta, CurseForge `releaseType` 2 = beta).
- Hashes of the jar downloaded from the Modrinth CDN (Measured): sha1 `4e39546688d18f6f5c6123b372109904a9627437`, which equals Modrinth's sha1; sha512 starts `486e24677bf0382fecbc6b0981e5c62a` (equals Modrinth's sha512; the full value is in the Modrinth file record).
- CurseForge file 5998291 is the same jar name for `1.20.1` and `Forge` (`modLoader` 1). Its CurseForge `gameVersions` are `1.20.1`, `Forge`.
- Loader and range (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`. Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1]` mandatory. Both with `side="BOTH"`. The jar declares no other mod. This pack's Forge 47.4.28 and Minecraft 1.20.1 satisfy it.
- Manifest (Measured by reading): `Built-On-Minecraft: 1.20.1`, `Built-On-Java: 17`, `Implementation-Timestamp: 2024-12-17T11:57:01+0100`, `MixinConfigs: mixins.chunkschedudeler.json,mixins.chunkschedudeler.forge.json`.
- Modrinth lists the 1.20.1 Forge version as the only 1.20.1 file of the 0.9.1 line; the previous Forge 1.20.1 file is `0.9.0-beta` (2024-09-05). Modrinth's version list for 1.20.1 has no newer file (Measured, API).
- Modrinth environment: `client_side` required, `server_side` required, `environment` `client_and_server` (Measured, API). The CurseForge listing has no environment field read.

## 3. Downloads and future

- Downloads (Measured 2026-12-07): Modrinth 4,048 (all versions). CurseForge 18,798 (all files and loaders; the API `downloadCount` of the project). CurseForge `downloadCount` of the 1.20.1 Forge file 5998291 is 2,634 (the one file). Modrinth's per-version counts were not read.
- Last release: 0.9.1-beta, 2024-12-17 (about 1 year 11 months before 2026-12-07; stale).
- Last commit on the default branch (GitLab API, Measured): `fb95096e`, 2024-12-17, "Updated version". The three newest commits all date 2024-12-17. No commit after the release.
- Issues (GitLab API, Measured; the project's list has 3 issues):
  - #3, opened, 2025-04-14: "Add config file name to mod page" (labels accepted, feature, support; 2 notes). The reporter could not find the config file. It asks for documentation, not a change of behaviour.
  - #2, closed 2024-12-17 (opened 2024-12-15): "Crash on Dedicated Server: Attempted to Load Client-Side Class 'LevelRenderer'". Fixed in 0.9.1-beta (`CHANGELOG.md`, `Fixed: Dedicated servers attempting to load client side classes (crash) on forge`).
  - #1, closed 2024-12-17 (opened 2024-10-05): "[Info] Extra loaded chunks". Its description was not read (the per-issue API call returned no JSON).
  - Modrinth and CurseForge list no issue tracker (`issues_url` null on both); the GitLab tracker is the only one.
- Direction the author states: none in the README, the CHANGELOG (last entry 0.9.1-beta) or the GitLab description (Measured by reading). The Modrinth listing says "Efficient and controlled chunk loading (server friendly)." (Claimed).
- Other versions exist on Modrinth and CurseForge for 1.18.2, 1.19.2, 1.19.4, 1.20.1 and 1.20.4 (Fabric and Forge), all 0.9.1-beta, 2024-12-17 (Measured, CurseForge files API). The 1.20.4 tag exists in the repository.

## 4. Function

What it is for (Claimed, README): a chunk loader block, "Schedudeler". Its own words: "capable to load chunks in an area around it but will slowly loose charge over time". "Efficient and controlled chunk loading (server friendly)" (listing).

What it does (Measured by reading `ChunkManager.java`, `ChunkGroup.java`, `SchedudelerBlock.java`, `SchedudelerBlockEntity.java`, `ServerConfig.java`, `ForgeEventBus.java`; the source is at the tag):
- The mod adds one block, the Schedudeler. A placed block with charge keeps the chunks in its area forced (vanilla `ServerLevel.setChunkForced`): `ChunkGroup.setChunksForced` calls `level.setChunkForced(x, z, true)` for each chunk of the group (radius 0 = 1 chunk, radius 1 = 3x3 chunks). A forced chunk stays loaded and ticks when no player is near.
- The scheduling is in `ChunkManager.tick()`, called once per level tick at the START phase on the server (`ForgeEventBus.onWorldTick`, `LevelTickEvent`, `!isClientSide`). Every `ticksOfActiveChunkLoading` ticks (default 80), it picks up to `maxActiveChunkLoaders` (default 8) chunk loader groups per dimension, round-robin over owner queues, and sets their chunks forced. The groups not picked in that cycle are unforced at the start of the next cycle (`disabledGroups` loop). The cap is on groups per cycle, per `ServerLevel`. It is not a budget of chunk loads per tick: the mod does not count or order the chunk loads that the forcing starts; the vanilla chunk system does that work.
- Charge: `SchedudelerBlockEntity.update(ticks)` subtracts the ticks while the block is active. The charge is refilled by right-click (`rechargeFactorRightClick` 0.1 of the max), by a player within 24 blocks (`rechargeFactorPlayersNearby` 0.05 per tick), or by the owner being online (`rechargeFactorOwnerOnline` 0.1 per cycle). Its server tick (`SchedudelerBlock.tickServer`) runs the charge counter, and the block states `enabled` and `manually_charged` change (`setBlockAndUpdate`).
- Upgrades: Iron (charge 576000 to 1728000 ticks), Gold (radius 0 to 1), Ender (owner), Chain (lock). Ender owner accounts count per owner for the scheduling (README, Claimed; `ChunkManager` owner queues, Measured by reading).
- Client side: `ChunkPreviewRenderer` (area boundaries shown to the player who right-clicks with a Redstone Torch, for 1200 ticks per the source's `AREA_PREVIEW_TICKS`, marked experimental) and `SchedudelerBlockEntityRenderer` (the tinted glass animation). Both are client code, hooked through `@OnlyIn(Dist.CLIENT)` handlers in `ForgeEventBus`.
- Commands: `chunkschedudeler get <pos> [charge|radius|owner|locked]` (README; permission level 1).

What it does not do (Measured by reading, the code path):
- It does not preload, prefetch, or load chunks ahead of a moving player. It forces only the chunks of placed blocks.
- It does not change chunk sending to the client, the chunk generator, noise, structures, I/O, or the chunk map's priority queue. It calls no generation code.
- It does not touch Distant Horizons, its LODs, or batch pregeneration. There is no pregen command.
- It does not set a per-tick load budget (see above).
- It does not limit or reduce the cost of a chunk that is loaded: it adds forced chunks, so it adds work. The README says "server friendly"; the source does not show a reduction of server work. Its benefit is controlled keeping-loaded of a few areas (a server running with few players), not speed (inference from the code path).

Where the description and the source disagree: the listing says "efficient" and "controlled". The source shows a cap on how many chunk loader groups are forced at once (controlled). It shows no reduction of the cost of the chunks that are forced (not efficient in the speed sense). The README's "load chunks in an area" is accurate. The changelog says "Chunk Loader block"; the README calls it "the only block added".

Category: chunk loader (keep-loaded, a gameplay block). The Modrinth and CurseForge categories are Performance (CurseForge: Technology, Performance, Server Utility, Utility & QoL) (Measured, CurseForge API). In the category sense it is a keep-loaded block with a scheduler, not a speed mod (inference from the code).

## 5. Defaults

Config type SERVER (`ModEventBus`: `registerConfig(ModConfig.Type.SERVER, spec)`), section `Chunk Loaders` and `Debug`, Measured by reading `ServerConfig.java` and `IServerConfig.java`. The file is per world: `serverconfig/chunkschedudeler-server.toml` (the file name is inferred from the mod id and the SERVER type; the file was not seen).

| Key | Default | Range | What it does |
| --- | --- | --- | --- |
| `maxActiveChunkLoaders` | 8 | 1 to MAX-1 | Groups forced per cycle, per dimension |
| `maxChunkLoaderCharge` | 576000 | 0 to MAX-1 | Max charge ticks per block (8 hours) |
| `ticksOfActiveChunkLoading` | 80 | 40 to MAX-1 | Ticks per scheduling cycle |
| `rechargeFactorRightClick` | 0.1 | 0 to 1 | Share of charge per right click |
| `rechargeFactorPlayersNearby` | 0.05 | 0 to 1 | Share per tick with players in radius |
| `rechargeFactorOwnerOnline` | 0.1 | 0 to 1 | Share per cycle while the owner is online |
| `rechargeRadiusPlayersNearby` | 24 | 0 to MAX-1 | Radius for players nearby |
| `logChunkStateChange`, `logChunkLoaderUpdates`, `logChunkLoaderRegistration` | false | | Debug logs |

Block upgrade values (`IServerConfig`, Measured by reading): `ironUpgradeBonusCharge` 1152000 (so 1728000 with iron), `ironUpgradeBonusRadius` 0, `goldUpgradeBonusCharge` 0, `goldUpgradeBonusRadius` 1.

Main feature on by default: yes. A block placed with a charge keeps its chunks forced. Nothing is off by default; no block exists until a player crafts it (the recipe `data/chunkschedudeler/recipes/schedudeler.json` was not read).

Default key bindings: none. `grep` for `KeyMapping` and `registerKey` in the common and Forge source found nothing (Measured by reading). The key rule (`.claude/refs/notes.md` line 11) has no entry for this mod. The right-click and the Redstone Torch are item-use interactions, not key bindings.

Shipping: nothing needs shipping. If a value is ever wanted, it is a server setting: `defaultconfigs/chunkschedudeler-server.toml` (per-world, new worlds only). Do not put it under `config/`: Forge does not read a SERVER config from there.

## 6. Dependencies and side

- Required mods: none beyond Forge `[47,)` and Minecraft `[1.20.1]` (Measured by reading `mods.toml`). Installed: Forge 47.4.28, Minecraft 1.20.1 (the pack). No library is needed: not Cupboard, not Carbon Config.
- Installed check: nothing to install.
- Side: `both` (Measured by reading and the Modrinth `client_and_server` environment). The server runs the block, the scheduler and the commands in common code. The client runs the preview renderer, the block-entity renderer and the client tick handlers, all `@OnlyIn(Dist.CLIENT)` in `ForgeEventBus` and `ModEventBus`. A dedicated server must not load them; 0.9.1-beta fixed this (`CHANGELOG.md`, issue #2). I read the annotations; I did not run a dedicated server.
- Pack setting: `side = "both"` in the metafile would be the right side, if the mod were added (the pack's rule: `side = "both"` for a server-side mod). The Modrinth and CurseForge environment and the jar agree.
- Single-player: the block works on the integrated server (the same server-side `ChunkManager` runs there). Not run.

## 7. Conflicts with the installed mods

Same function: none of the installed mods is a Schedudeler-like keep-loaded block. The installed mods that force chunks through their own logic (Measured by a scan of the class files of the 196 installed jars for `setChunkForced`, `addRegionTicket`, `forceChunk`; read as class names, not run):
- Applied Energistics 2 (`appeng/server/services/ChunkLoadingService`, `ChunkLoadState`, spatial anchors `SpatialAnchorBlockEntity`): keeps chunks loaded for spatial anchors. A chunk loader of its own.
- Mekanism (`mekanism/common/tile/component/TileComponentChunkLoader`): its own chunk-loader machine.
- Goety (`com/Polarice3/Goety/api/entities/IChunkLoader`): an API interface for entities that load chunks.
- TaCZ SEWV (`tacz_sewv`, `com/neoalive/tacz_sewv/invasion/InvasionTickets`): invasion tickets (not read in detail).
- ModernFix (`mixin.perf.remove_spawn_chunks`, `addRegionTicket` in its `MinecraftServerMixin` and `ServerLevelMixin`): removes the spawn chunks; it is not a keeper. Installed setting: `mixin.perf.remove_spawn_chunks` (`.claude/refs/settings.md` line 287).
- Oculus (`MixinSodiumWorldRenderer`) and Goety also match the word `forceChunk` as a name, not as a call to keep chunks; not counted.

Redundancy with Distant Horizons 3.3.3, Turbo 1.6.0 and Fast Noise: none of them keeps chunks loaded or schedules loads for a player (inference from their function and the class scan: none of the three has `setChunkForced` or a ticket call). They draw LODs and generate noise. The Schedudeler does not overlap them in function.

Options the installed mods already ship that do the same job: AE2 spatial anchors and Mekanism's chunk loader (both in-game blocks, default options not read). The pack does not ship settings for them.

Mixins (run 2026-12-07):
- `mixin_scan.py` on the candidate jar: 0 Mixin rows. The jar's `mixins.chunkschedudeler.json` and `mixins.chunkschedudeler.forge.json` both list `"mixins": []` (Measured by reading). So the candidate has no Mixin, and nothing it does is a hook.
- `mixin_overlap.py` of this jar against `installed-mixins.tsv`: no rows. Zero hard conflicts (no `@Redirect`, no `@ModifyConstant`, no `@Overwrite` from this jar).
- The installed index holds 11,274 rows from 151 of the 196 installed jars (the other 45 have no Mixin rows). The candidate is compared against all of them, which is 0 hard conflicts (by construction: the candidate has no rows).
- Thread safety: the mod calls `setChunkForced` only from the server's START-phase level tick, on the server thread (Measured by reading `ForgeEventBus.onWorldTick`). It does not run in a worldgen worker. Hazard with modded worldgen (Twilight Forest, Deeper and Darker and others): none found in the code path (inference). It still forces chunks that a worldgen mod may be generating; no test was run.

Dependency conflict: none. The jar declares no `incompatibilities`. No installed mod declares a conflict with it (the scan read only Mixin rows and class names; the mod ids were not compared).

Fit with the pack's distance settings: the mod adds forced chunks at a server's chunk loader, which under Distant Horizons draws its LODs from the vanilla chunks. Not tested (inference).

## 8. Issues

Open (GitLab, Measured): #3 "Add config file name to mod page" (2025-04-14). It is documentation, not behaviour. The reporter could not find the config file (the config is a SERVER file in `serverconfig/`).

Closed, relevant:
- Compatibility/bugs: #2 "Crash on Dedicated Server: Attempted to Load Client-Side Class 'LevelRenderer'" (2024-12-15), fixed in 0.9.1-beta (2024-12-17). Fixed in the version the pack would ship.
- #1 "[Info] Extra loaded chunks" (2024-10-05), closed 2024-12-17. Not read; the title suggests a note about the forced chunks count.

Negative points not in the tracker (Measured by reading):
- Heavy: each forced chunk is fully loaded and ticked. The default is 8 groups per dimension; with the Gold upgrade each group is 9 chunks. Cost: not measured.
- Complicated: the scheduling and the owner accounting are non-trivial (README: "Chunk Scheduling section" with a worked example).
- Game balance: none stated. The Iron upgrade is a charge bonus, not a balance change.
- Maintenance: 1 year 11 months without a release or a commit (since 2024-12-17). Its CurseForge page has 18,798 downloads.
- Compatibility: no known conflict in the tracker. No Modrinth or CurseForge comment was read (the Modrinth page `body` only).

## 9. Checks

`Func` ✓ (the source and jar at the tag `v0.9.1-beta-1.20.1`, read by reading) · `Future` ✓ (GitLab commits and issues; no statement of direction in the README or CHANGELOG; stale) · `DL` MR+CF ✓ (Modrinth 4,048, CurseForge 18,798, 2026-12-07; the 1.20.1 Forge file 2,634) · `Build` ✓ (Forge 47.4.28 satisfies `[47,)`, Minecraft `[1.20.1]`, no dependency; loader read from the jar; not run) · `Conf` ✓ (0 hard conflicts against the 151 installed jars with Mixin rows of 196 installed jars; the candidate has no Mixin; class scan of 196 jars for forced-chunk calls, 0 Mixin overlaps).

## 10. Not checked

- Not run: no game, no dedicated server, no Forge run. The Forge-load claim is from `mods.toml` and the source, not from a log.
- The Recipe (`data/.../recipes/schedudeler.json`), the loot table, the block models and the `LICENSE.md` were not read.
- The GitLab issue #1 description and the issue #2 description were not read (the per-issue API calls returned no JSON; the list call gave the titles).
- The `ChunkPreviewRenderer` and `SchedudelerBlockEntityRenderer` were read only by the annotation and class names, not by their code.
- The per-cycle forced-chunk count and the cost of a forced chunk were not measured.
- Whether `setChunkForced` persists across a restart: the saved state was not read (`ChunkManager` load and save are in the source; the file name was not checked).
- The `tacz_sewv` mod (InvasionTickets) and Goety's API were not read beyond their class names.
- `gitlab.com/hdedu/scheduler` (the external algorithm repository) was not read.
- The CurseForge website was not used (blocked); the API gave the numbers.
- The `mixin_scan.py` run reports "0 rows from 0 jars" for the candidate: this is correct for a jar with no Mixins (the header of the TSV only), not an error.
- Interaction with Distant Horizons, Turbo and Fast Noise was not tested (inference from the code only).
