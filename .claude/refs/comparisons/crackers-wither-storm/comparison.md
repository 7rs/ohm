# Cracker's Wither Storm Mod: comparison

Topic: `crackers-wither-storm`. Date: 2026-12-03. Pack: ohm (MC 1.20.1, Forge 47.4.28). Mode: default, 2 candidates (no fan-out), so Steps 2 to 4 were done in this run without profilers. Nothing was added, removed or updated in `modpacks/ohm/`; no `packwiz` or write git command was run. Work directory (outside the repository): `/tmp/claude-0/-home-user-ohm/8985c41e-4df1-504e-a19b-e418f66ed5c5/scratchpad/crackers-wither-storm/`.

Labels: **Measured** (API, page parse, or scanner output), **Measured by reading** (jar bytecode, the mods.toml, the lang file, the tracker text), **Claimed** (author, wiki, Modrinth body, issue text), **inference**, **not checked**.

## Result

**Recommendation: hold. Do not add to ohm now.** Decision: pending (user).

- The jar side is clean. Forge 1.20.1 build, every dependency met by the jar itself (Forge, Minecraft, and CrackersLib as a jar-in-jar), no GeckoLib needed, side both, no key binding, no hard Mixin conflict with the 196 installed jars. (Measured by reading; Measured.)
- The problem is the rendering on this exact stack, and it is reported on this exact file. The one 1.20.1 build (4.2.1, 2024-08-11, Modrinth and CurseForge) has two open reports from the mod's own tracker: DH (#2505, the storm vanishes at distance with Distant Horizons; the maintainer blames DH's dither fade and says it needs "proper DH support"; no fix) and Oculus (#2293, distant render layers break with Oculus; no maintainer reply). A third user (2025-11-30) reports the same with Oculus, Embeddium and DH. These are reports: I did not reproduce them (Claimed).
- The records' advice ("do not add") stands on this evidence. The user's wish to try it is fair; the only evidence that can settle the rendering is a test in a scratch instance with ohm's exact stack (DH 3.3.3, Oculus 1.8.0, Embeddium 0.3.31, each shader pack shipped), before any change to `modpacks/ohm/`.
- Gameplay defaults change the world by default (block clusters, tractor beams, block resistance and junk removal are all on). The Modrinth page says the storm chunk-loads "wherever" without a player (Claimed); the shipped default is off (Measured by reading), so the claim holds only when the server owner turns the flag on.

## Candidates and excluded

| Candidate | Slug or ID | Kind | Result |
| --- | --- | --- | --- |
| Cracker's Wither Storm Mod | `crackers-wither-storm-mod` (Modrinth `kWjNGDUH`; CurseForge `crackers-wither-storm-mod`) | mod | Hold (this file) |
| No mod | the pack as it is | baseline | Keeps the current bosses (L_Ender's Cataclysm, Mowzie's Mobs, Wither: Reincarnated, L2Hostility, Improved Mobs). No config-only or datapack way to get a similar threat: the storm exists only through this mod (Measured, Modrinth search). |

Excluded in Step 1 (Modrinth search, 1.20.1 Forge, Measured):
- Chunk Loaded Withers (`chunk-loaded-withers`, 347 downloads, server-only, keeps withers loaded): a different job, no threat. Not a candidate.
- Cracker's Wither Storm Performance (90 k downloads), The Wither Storm's Devastation (33 k), The Wither Storm - New Horizons, Hypno's and other packs: modpacks, not mods.
- Timed Wither Storm (datapack), Explosive Block, Elixir recipe, Music, V-Sides Soundtrack, CWSM Fifth Round, Falcon's core: addons that need this mod.
- Wither: Reincarnated (installed, `list.md` line 32): a Wither rework, not a world-eating boss. Used only as an overlap check.

## Checks the records asked for

1. **Issue numbers.** The records' "#2505 (DH)" and "#2293 (Oculus)" are numbers of this mod's tracker, `github.com/nonamecrackers2/crackers-wither-storm-mod/issues`. Both are open and labelled 1.20.1. In the Distant Horizons GitLab and the Oculus repository these numbers are not Wither Storm issues (the first returns 404, the second 404; Iris #2293 is an unrelated closed report). Details and dates: `data/github-issues.md`. Measured by reading.
2. **Does the current file have them?** Yes: both reports were filed against 4.2.1, the only 1.20.1 build. No fix is in any file or comment.
3. **The boss-content jar.** Same mod: `witherstormmod-1.20.1-4.2.1-all.jar`, modId `witherstormmod`, 47,342,265 bytes (the 45.1 MiB row in `boss-content/data/content_counts.csv`). The sha512 of my download is the one Modrinth lists for that file. CurseForge lists the same file name as the newest 1.20.1 file. The records' "two boss classes" is narrower than the data file, which names four (`CommandBlockEntity`, `WitherStormEntity`, `WitherStormSegmentEntity`, `WitheredSymbiontEntity`). My scan finds 62 distinct Mixin classes; the records say 63. Both are Measured by reading.

## Function (from the jar; the source is not public)

- Source: the GitHub repository has no Java source on any ref checked (the default branch, `1.20.1`, `1.19.4`, and the 2024 commit of `1.20.1`; there is no `main` branch): behaviour is from bytecode only (Measured by reading).
- Summon: place the last wither skull on the incomplete structure at the rundown house at X0 Z0 (Claimed: Modrinth body).
- Worldgen: two structure sets. `bowels` (random spread, spacing 20, separation 19) and `storm_spawn_platform` (spacing 1, separation 0, no `frequency` key, so the default 1.0), placed in biome tags (desert, forest and plains, jungle, savanna, snowy, ruins, order temple, taiga) (Measured by reading the JSON). Whether `storm_spawn_platform` yields one platform per chunk in those biomes is **not checked** (inference: many platforms unless the code limits them; the `HAS_*_STORM_SPAWN_PLATFORM` flags suggest a limit).
- The storm: phases, evolves, eats or picks up blocks (clusters) and mobs, tractor beams, Wither sickness, formidibomb, Withered Symbiont, the Bowels fight. Its chunk loader is server side (`WitherStormModChunkLoader`). The distant renderer is client side.
- Mixins: 168 rows, 62 of them class rows and 106 hook rows: 49 accessor, 37 inject, 9 redirect, 8 invoker, one each ModifyArg, ModifyConstant, ModifyVariable. Hooks include `LivingEntity` (totem check, drops, `canAttack`), `ClientLevel` sky and cloud colour (Redirect), `Player.isScoping` (Redirect), `ItemEntity.tick` (Redirect), `MobEffect.applyInstantenousEffect` (Redirect, heal and hurt), `GameRenderer.renderLevel`, `bobView`, `close`, `TrackedEntity.broadcast` (sends the storm data to the distant renderer), `DistanceManager` and `ServerChunkCache` accessors (chunk tickets). The nested CrackersLib 1.20.1-0.4.1 has its own mixin config (`data/cwsm-mixins.tsv`).
- Key bindings: none. No class uses `KeyMapping` and the English lang file has no `key.*` entry (Measured by reading). The key rule does not apply.

## Future and downloads

- Modrinth `kWjNGDUH` (Measured, API): published 2023-02-22; updated 2024-08-11; 1,996,451 downloads in all; the 1.20.1 Forge file 4.2.1 has 1,323,907; 1,043 followers. The 1.20.1 Forge list has seven files (2023 to 2024-08-11).
- CurseForge (Measured, page): 11,756,801 downloads in all; 4.2.1 file 5.3 M; the same seven 1.20.1 files, newest 2024-08-11.
- Tracker (Measured by reading): 584 open issues; reports on 1.20.1 to 2026-09 (#2787); the owner answers in 2025 and 2026; no GitHub release at all; the milestone "Renovation (1.20.1)" is on many 1.20.1 issues (Claimed, no date).
- Author (Claimed, Modrinth body): ports to new versions "eventually"; versions below 1.20.1 unsupported; no Fabric.
- Licence: `LicenseRef-All-Rights-Reserved` (Modrinth API, mods.toml "All rights reserved"). The FAQ says modpack use is allowed with credit and a link (Claimed).
- Future: the project is alive (the tracker is answered), but its 1.20.1 build has not changed for over two years (Measured). A 1.20.1 update may come (the milestone; inference, no date).

## Forge, dependencies, side (Measured by reading the jar)

- `mods.toml`: `loaderVersion="[47,)"`; Forge `[47.1.0,47.1.5),[47.1.40,)` (ohm's 47.4.28 is in range); Minecraft `[1.20.1,1.21)`; `crackerslib [1.20.1-0.3.2.1,)` mandatory. The jar-in-jar `META-INF/jarjar/crackerslib-forge-1.20.1-0.4.1.jar` meets it. No other dependency. The Modrinth dependency list is empty.
- GeckoLib: not required, not used (no `software/bernie` package). The GeckoLib pin (4.8.4) does not change.
- Side: both. Modrinth says `client_and_server`, and the jar has client and common mixin sets. `side = "both"`.
- No library to add.

## Conflicts (Mixin scan, Measured)

- Installed index: 196 metafiles, 196 jars downloaded, 1,142 MB, every hash matched, no download problem (`data/installed-download.log`). About 11,140 Mixin rows.
- Candidate against the index: 88 pairs with the same class and method; **0 hard conflicts** (the candidate has no `@Overwrite`, and no `@Redirect` or `@ModifyConstant` hits the same call as another mod). Full list in `data/overlap.md`.
- Shared methods to test in game (not hard by the scanner): `ClientLevel.getSkyColor` (Redirect; Embeddium also has a Redirect here, and Superb Warfare an Inject), `GameRenderer.renderLevel` (Oculus Inject, ModifyArg and Redirect; Punchy! Moves, RenderScale, Chloride, Immersive Aircraft, Shoulder Surfing Reloaded), `LevelRenderer.allChanged` (Embeddium Inject and Redirect, Oculus), `ItemEntity.tick` (Redirect here; AE2, Botania, Ad Astra and Healing Pretty Good inject), `PlayerItemInHandLayer.renderArmWithItem` (Redirect here; Parcool and Superb Warfare), `Player.isScoping` (Redirect here; Immersive Aircraft), `LivingEntity.canAttack` (Goety, L_Ender's Cataclysm, Wither: Reincarnated).
- The scanner matches names as written or as the refmap resolves them. A mixin that a plugin switches off at load is not known. The records name no Mixin conflict for this mod (`notes.md` 144 gives the open reports only; `issues.md` 320 to 324 do not name it).

## Known issues (tracker, Measured by reading; full table in `data/github-issues.md`)

- #2505 DH: storm vanishes at distance. Open, 5 comments, no fix.
- #2293 Oculus: distant render layers. Open since 2024-11-10, one user comment (2026-02-24), no owner reply.
- #2503 TaCZ or Embeddium: crash on clicking trapped items with a TaCZ rifle after death. Open, More Info Needed; the owner suspects TaCZ (ohm ships TaCZ 1.2.0-hotfix, per notes; not checked).
- #2499 structures override the spawn house (Iron's Spells is in ohm). Open; the owner says little can be done.
- #2787 crash on start (Immersive Portals and Cloth Config named). Open; the owner suspects Immersive Portals (not in ohm).
- #2557 with Accelerated Rendering Mod (not in ohm). #2476 LootBeams NPE on server (not in ohm). #2420 white tentacles under Oculus (wiki's item): closed, reason not read.
- Wiki (Claimed; last edited 2024-07-18): Mod Resources must be at the top of the resource pack list; Embeddium's "max entity distance" makes the storm vanish; Oculus white tentacles; DH draws the storm over its terrain; Modern Fix below 5.18.0 crashes (ohm has 5.27.91).

## Settings and config (Measured by reading the three config classes; full table in `data/config-defaults.md`)

Files: server keys per world (`serverconfig/witherstormmod-server.toml`, so a shipped value goes in `defaultconfigs/`); common keys in `config/witherstormmod-common.toml`; client keys in `config/witherstormmod-client.toml`. A client file that Forge writes at mod load is probably there before Default Options runs (inference; as Chloride and Oculus were), so a client value would need `config/`, not `extra/config/`.

Defaults that matter (the jar's default, not a recommendation):
- Server: `shouldChunkLoadWhenNoPlayers` false; `chunkLoadingRadius` 12 (range 6 to 32, order inferred); `evolutionAttributeModifier` 1.0 (wiki says 0.1 is the quickest; bytecode minimum 0.01, inference); `removeNearbyJunk` true (its comment: off causes massive lag); `clustersRemoveItems` true; `tractorBeamClusterPickUp` true; `canPickupMobClusters` true; `tractorBeamsRemoveFluids` true; `lowerBlockResistance` true; `convertFallingBlocks` false; `mobsRunIntoPortals` true; `preventWitherStormCamping` true.
- Common: `autoSpawnWitherStorm` false; `blockClustersDropItems` false; `injectCustomAiBehavior` true; `shouldPickUpVehicles` true.
- Client: `distantRenderer` true (its comment: "Disable if you're facing issues with it"); `distantFog`, `renderDistantDebris`, `renderDebrisCloud`, `vertexBufferRendering`, `chromaticAberration` true; `witherStormLOD`, `lowResModels` false.

What ohm would want to set (decision for the user, not a recommendation):
- Keep `shouldChunkLoadWhenNoPlayers` false (the default) and `autoSpawnWitherStorm` false: the storm then runs only when summoned and only while a player is online.
- World damage: decide on `lowerBlockResistance`, `tractorBeamClusterPickUp`, `canPickupMobClusters`, `tractorBeamsRemoveFluids`, `clustersRemoveItems`; `removeNearbyJunk` should stay on.
- Client `distantRenderer`: the one switch the author names for the rendering problem. Off means vanilla range (the storm is not seen at 10,000 blocks). Trade-off, not tested.
- Resource packs: the wiki wants `mod_resources` at the top. In ohm's `extra/options.txt` the list is `vanilla, tacz_resources, mod_resources, mod/punchy, file/...`. Changing it changes the other packs' priority: a user decision.
- The shader packs in ohm (BSL, Complementary Reimagined, Mellow, Solas) and Oculus `maxShadowRenderDistance` 0: no change needed for the mod itself; untested with the storm.

## Performance risks

- Chunk loading: idle is off by default. With a player online the storm keeps (2r+1)^2 chunks around it (625 at r 12): inference, cost not measured.
- Per-tick block and item work while the storm is active (clusters, tractor beams with search radius about 10, junk removal, `ItemEntity.tick` Redirect): cost not measured (inference that it is the main cost).
- Distant renderer (client): draws the storm past DH's range. ohm's DH covers 64 chunks (1,024 blocks) (settings.md). Where the two draw, the reports say the storm vanishes (DH) or breaks (Oculus). Extra buffers with `vertexBufferRendering` on: not measured.
- Shaders: none of the four ohm shader packs was tried with the storm.
- Server tick: `TrackedEntity.broadcast` hook sends storm data to clients: not measured.
- Worldgen: new chunks only (existing chunks are not changed). `storm_spawn_platform` density is unknown (see above); #2499 says a structure can replace the spawn house.

## First test in the game (scratch instance with ohm's stack, not ohm)

1. Load a fresh 1.20.1 instance with DH 3.3.3, Oculus 1.8.0, Embeddium 0.3.31 and the mod. Test with shaders off, then each of BSL, Complementary Reimagined, Mellow and Solas. Look at: the storm's visibility at 1,000, 3,000 and 10,000 blocks; a vanish (#2505); render layers (#2293); white tentacles on death (#2420); storm drawn over DH terrain (wiki).
2. Repeat with `distantRenderer` false, then compare.
3. Chunk loading: log out with the storm active; check the storm's chunks (`/forceload` list or F3) and its state on return. Confirms `shouldChunkLoadWhenNoPlayers`.
4. Performance: spark, storm idle, storm moving through a village, with `removeNearbyJunk` on: TPS and MSPT.
5. World damage: a village and a player's base in its path; list what is removed and what `lowerBlockResistance` changes.
6. Crash checks: die with a TaCZ rifle in the inventory and open the trapped items (#2503); the startup log (Immersive Portals is not in ohm; Cloth Config is, so #2787 is only partly comparable).
7. Worldgen: count `storm_spawn_platform` and `bowels` in new chunks (`/locate` if the structure id works; the density question).
8. A client config shipped under `extra/config/`: check the first-launch log for `Populated` (CLAUDE.md rule).

## Not checked

- Nothing in the game. The rendering reports are not reproduced.
- The source (not public): behaviour from bytecode only; the unload call of the chunk loader was not traced; the argument order of the numeric defaults is inferred.
- The reason #2420 was closed; the DH version in #2505 (not stated).
- The `storm_spawn_platform` density.
- The Embeddium "max entity distance" default (ohm's settings do not set it).
- TaCZ 1.2.0-hotfix with #2503 (the tracker names TaCZ 1.1.6).
- Performance: no numbers.
- The Mixin scan is by name: no runtime check, no plugin switch-off known.
- The GitHub API (403 in this session): states and dates come from rendered pages.

## Files

- `comparison.md` (this file)
- `data/github-issues.md`, `data/config-defaults.md`, `data/overlap.md`, `data/cwsm-mixins.tsv`, `data/installed-download.log`
- `scripts/dl_installed.py`, `scripts/mixin_scan.py`, `scripts/mixin_overlap.py` (run on the work directory: `installed-mixins.tsv` is 2.5 MB and stays there)

Decision: pending (user).
