# Profile: The Flesh That Hates (slug `tfth`)

Topic: `invasion-faction`. Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/tfth/` (jar and extracted copy in `x/`, Mixin rows `mixins.tsv`, overlap `overlap.md`).

Labels: **Measured** (API or tool output), **Measured by reading** (jar bytes, `javap -p -c`, `mods.toml`), **Claimed** (listing, description, web page), **inference** (my reasoning from read code, not run).

No stopper: the jar loads on Forge 1.20.1 as far as `mods.toml` says (loader Forge, `[47,)`, `minecraft [1.20.1]`). Nothing was run in a game.

## 1. Identity

- Name: The Flesh That Hates (TFTH). Author: WinVic (`mods.toml`; Modrinth team member `winvic`). **Measured by reading / Claimed**
- Slug: `tfth`. Kind: mod (Forge, Minecraft 1.20.1). **Measured**
- Modrinth: https://modrinth.com/mod/tfth (project id `sGz64mG6`). **Measured**
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/the-flesh-that-hates (project id 852739, from `api.cfwidget.com`). The CurseForge page itself was read only through WebFetch. **Measured (API)**
- Repository: none. Modrinth `source_url` and `issues_url` are null, and the CurseForge page lists none. **Measured**
- Official site: none found. Community: Discord https://discord.gg/QryK7xkZqW (Modrinth body). A wiki link is on the Modrinth page per WebFetch, its URL was not read. **Claimed**
- Licence: Creative Commons Attribution-NonCommercial 3.0 (Modrinth licence id `LicenseRef-Creative-Commons-Attribution-NonCommercial-3.0`; `mods.toml` `license="Creative Commons Attribution-NonCommercial 3.0"`). **Measured**. Inference: a non-commercial licence is a condition to check before shipping the jar in a distributed pack. I have not judged it.

## 2. Release

- Newest file for 1.20.1 Forge: version `1.1b`, file `TFTH 1.1b.jar`, published 2024-04-04T16:31:40Z, release type `release`. **Measured (Modrinth API)**
- Size 23,621,440 bytes. SHA-1 `7d157b87a9eb29a2e5bcb8cde35e0eaab1e60f2f`, equal to the Modrinth hash and to the sha1sum of the downloaded jar. **Measured**
- Other 1.20.1 files: 1.1 (2024-03-15), 1.0 (2024-01-03), 0.3c, 0.3b, 0.3. The 1.16.5 and 1.19.2 files are not for this pack. **Measured (CurseForge widget list and Modrinth versions)**
- Loader and range from `META-INF/mods.toml` (jar): `modLoader="javafml"`, `loaderVersion="[47,)"`, mod `modId="the_flesh_that_hates"`, `version="0.4"` (the mod's own version string differs from the file name 1.1b). Forge dependency `[47,)`, minecraft `[1.20.1]`, geckolib `[4.2,)` mandatory, side BOTH. **Measured by reading**
- No `mixins.json`, no access transformer. The jar has no `mixins` entry. **Measured by reading**
- Modrinth lists environment `client_and_server`. The jar has client renderers and models, and its `mods.toml` sets no side for the mod itself, so it loads on both sides. **Measured by reading + Claimed**

## 3. Downloads and future

- Modrinth downloads: 104,818 (API, counted on 2026-12-06). Followers 129. **Measured**
- CurseForge downloads: 642,514 total (widget, 2026-12-06). Monthly 0 in the widget. **Measured (API)**
- Last release (any version): 1.1b, 2024-04-04. Last update on Modrinth: 2024-04-04 (about 2 years 8 months before this profile). **Measured**
- Last commit: no public repository, so none. **Measured**
- Open and recent issues: Modrinth has no issue link. The CurseForge page shows 277 comments whose text the WebFetch summary did not return, so no issue was read. **Not checked**
- Author's stated direction: none on the Modrinth page ("Author's plans: none stated"). **Claimed**

## 4. Function

- What it is for (description, Modrinth and CurseForge): a horror infection that "spreads aggressive flesh" and "assimilates" the world. "Incubators" appear and grow stronger over time, make "armies of flesh creatures", and a "Biomass" difficulty system raises or lowers the Flesh's strength by activity (killing mobs gives it Biomass; breaking blocks, killing flesh creatures or killing Incubators takes it away). The page says there is "a way to fight the Flesh back" and does not describe it. **Claimed**
- What the code does (**Measured by reading**):
  - `IncubatorSpawn.onServerTick` runs on every server tick. It counts ticks and spawns an Incubator near players, placed by a random offset (config `incubatorSpawnXOffset` and `ZOffset` around 150 with random range 200) and kept at least 80 blocks from a player's respawn point (`spawnpoint do not spawn`). It does not spawn in the Nether or the End by default (dimension blacklist).
  - The Incubator entities (`PlaqueincubatorstartEntity`, `PlaqueincubatoroneEntity`) force their chunk with `ServerLevel.setChunkForced` (method `m_8602_`), through `EntityChunkLoaderHelper.loadChunkForEntity`. The chunk is released when the Incubator dies (`unloadChunkForEntity`).
  - `FleshBlockSpread` is ticked from `TickMethods` on the server tick. A spread has an origin, a queue and per-spread counters. It converts blocks: the lists `SAND_`, `PLANK_`, `BRICK_`, `STONE_`, `LOG_`, `LEAVES_INFECTABLE_BLOCKS` and `LIQUID_INFECTABLE` name the vanilla blocks it may change (for example `minecraft:oak_planks`, stairs, slabs, fences, trapdoors and the sandstone and log families). `NON_INFECTABLE_BLOCKS` defaults to air, cave_air, void_air, water and lava. The code has a constant `TARGET_SPREAD_COUNT = 1000`.
  - The conversion of mobs is in `potion/OneOfUsMobEffect`. The effect (category HARMFUL, id `one_of_us`) is applied by `FleshSpikesBlock`, `FleshTernsBlock`, the germ mobs and `PlaquecontaminatorEntity`. On `LivingDeathEvent` of a living entity that has the effect, `getFleshEntityInstance` looks up the entity's registry id in the `SPAWN_FLESH_*_FROM` lists. On a match it spawns a flesh entity at the dead entity's position with a random chance (0.6, 0.8 or 1.0 by points), plays a sound. The original has already died at that point.
  - Flesh entities and the mobs that attack them are set up in `HandleEvents.onLivingSpawned`. For every `PathfinderMob` that joins a level it looks its id up in the lists `mobsThatAttackInfected`, `superAttackList`, `mobsThatFleeFromInfected`, `superFleeList`, `modMobsNonAttackList`, and adds `PreventAttackGoal`, `DoAttackGoal`, `NearestAttackableTargetGoal` or `AvoidEntityGoal` accordingly.
  - `HandleEvents.onBlockBreak` contains a branch that reads nearby `PlaqueincubatorstartEntity` (inside a bounding box above the broken block) and calls `setCanceled` on the break event. The full condition was not read. **Measured by reading, partly**
- What it does not do (**Measured by reading**): no `TamableAnimal`, `OwnableEntity`, or owner UUID check in any class of the jar (no reference in the constant pools). No `ForgeConfigSpec` key for disabling the infection as a whole. No cure item or recipe for it in the lang file or recipes (`lang/en_us.json` has no "cure", "antidote" or "fight" key). No entity type tag is used as an exclusion (the one tag, `the_flesh_that_hates:fleshy_entities`, is a list of the mod's own flesh types).
- Category: horror mob and block infection. Incubators spawn in the Overworld and in other dimensions not on the blacklist (the Nether and the End are blacklisted by default). Own worldgen structures (`mouth1`, `spine1`, `pus`, `house1`, `tree`, `spawnmouth`) and a `FleshWorld` stage system (`FleshStage`). **Measured by reading**
- Description and code disagree on one point: the description says the infection is driven by "Biomass" and "Incubators". The code also has a points counter (`FleshWorld.getPoints`) that drives spawn chance and mob thresholds, and this counter is what the description calls Biomass. Not a contradiction, only a naming difference (inference).

## 5. Defaults

Config file: `config/TFTH.toml`, registered as `ModConfig.Type.COMMON` (both sides, instance-level, not in `serverconfig/`). A second file `TFTH-Data.toml` is the datagen spec. The config class defines about 201 keys (**Measured by reading**). I did not read all defaults; the ones below are read from the bytecode.

- Main feature on by default: yes. `enableIncubatorSpawn` true, `enableFleshBlockSpread` true, `enableStructuresSpawn` true, `enableFleshSpikes`, `enableFleshTerns`, `enableFleshBoil` true, `enableGermStageMobSpawn` true, `enableFleshFog` true, `enableVegetationBlock` true, `enableFleshJusticeSpawn` true. **Measured by reading**
- `attackFish` false. `fireDamageMultiplier` 2.0. Incubator sleep time 1800 ticks (`incubatorSleepTime`), `ticksBeforeNextSpawn` 18000, `distancebetweenincubators` 2000, `spawnInterval` 1400. Points thresholds 3000 / 1500 / 500 with spawn chance 1.0 / 0.8 / 0.6. **Measured by reading**
- Conversion lists (defaults, the ones that touch owned or tamed-type mobs):
  - `spawnFleshDogFrom`: `minecraft:wolf`. The list is checked with `List.contains` on the registry id.
  - `spawnFleshVillagerFrom`: `minecraft:villager`, `guardvillagers:guard`.
  - `spawnFleshHumanFrom`: `minecraft:zombie`, `minecraft:player`.
  - `spawnFleshPillagerFrom`: `minecraft:pillager`. `spawnFleshVindicatorFrom`: `minecraft:vindicator`. `spawnFleshSheepFrom`: `minecraft:sheep`. `spawnFleshCowFrom`: `minecraft:cow`. `spawnFleshPigFrom`: `minecraft:pig`. The other lists are the default vanilla hostile mobs (the Brute, Mutant, Hunter and Howler lists).
  - Not in any default list: `touhou_little_maid:maid`, `doggytalents:dog`, Ice and Fire dragons. **Measured by reading**
- `mobsThatAttackInfected` (mobs that attack flesh) default: iron_golem, pillager, evoker, vindicator, vex, witch, ravager, bee, blaze, cave_spider, spider, drowned, elder_guardian, enderman, endermite, husk, skeleton, slime, zombie_villager, stray, wither_skeleton, zombie, zombified_piglin, guardian, hoglin, shulker, wolf, `guardvillagers:guard`. `mobsThatFleeFromInfected`: villager, wandering_trader. `blacklistMobs`: creeper, squid. `superAttackList`, `superBlackList`, `superFleeList`, `modMobsNonAttackList`: empty by default (the lists hold no string in the class). **Measured by reading**
- Key bindings: the jar registers no `KeyMapping` (no reference to `KeyMapping` or `RegisterKeyMappingsEvent`). Nothing to check against the key rule. **Measured by reading**

## 6. Dependencies and side

- `geckolib`: mandatory, `[4.2,)`. Installed: `geckolib-forge-1.20.1-4.8.4.jar`, in range. Its 21 GeckoLib classes referenced by the candidate all exist in the 4.8.4 jar (class names only; method signatures were not compared). **Measured by reading**
- `forge [47,)` and `minecraft [1.20.1]`: the pack has Forge 47.4.28. **Measured by reading**
- No other required mod. No optional dependency declared. **Measured by reading**
- Side: BOTH (`side="BOTH"` on each dependency, mod runs on client and server). Client renderers are present, so the client needs GeckoLib too. **Measured by reading**

## 7. Conflicts with the installed mods

- Same function: `clanging-howl` (installed) is the infection that converts tamed mobs. This candidate is a second infection mod of the same kind, not a replacement in the pack. The owner's question on owner checks is answered in section 1 and 4 above.
- Owned or tamed mobs (owner's question, read from the jar):
  - No owner check of any kind in the jar (section 4).
  - Conversion is by entity id in the `SPAWN_*_FROM` lists, with `List.contains` on the dead entity's id. A maid, a Doggy Talents dog or an Ice and Fire dragon is converted only if its id is in one of those lists. None is in the default lists. Owned mobs are not protected otherwise.
  - Vanilla tamed wolves (`minecraft:wolf`) are converted by default, because the wolf is in the dog list. Guard villagers (`guardvillagers:guard`) are converted to flesh villagers by default (villager list). **Measured by reading**
  - Inference: a conversion replaces the dead entity with a flesh entity, so the original's inventory is not kept by this mod. The other mod's death drop code (maid, dog) was not read.
  - Inference: the empty-list route is a switch: an empty `SPAWN_*_FROM` list means that type is never converted (the membership test fails). Not run.
- Death of players: `minecraft:player` is in the Flesh Human list by default. A player who dies under the effect would be converted by the same code path. Not run. **Measured by reading (path), not run**
- Mixin hard conflicts: the jar has no Mixin config and no `org/spongepowered` reference. `mixin_scan.py` returned 0 rows (`mixins.tsv`, 0 rows). Against `installed-mixins.tsv` (11,278 rows from 151 of the 196 installed jars) `mixin_overlap.py` reports 0 hard conflicts (no Redirect, ModifyConstant or Overwrite). **Measured (tools)**. The script compares names as written, and this candidate has no Mixin names to compare.
- Deeper and Darker (sculk content, Otherside, ancient cities): no string `sculk`, `deeperdarker` or `minecraft:sculk` in any class of the jar. No overlap by name. **Measured by reading**
- Vanilla Backport: no overlap found by names; its effect on the candidate's vanilla block and mob ids was not read. **Not checked in depth**
- L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy: the candidate's mobs are `PathfinderMob` entities, so their goals are changed at spawn (`onLivingSpawned`). How those mods change the same mobs was not read. **Not checked**
- Distant Horizons, Embeddium, Oculus: the jar has client fog and biome render code (`FleshRenderBiome`, `enableFleshFog` default true). No shader or LOD call was read, and nothing was run. **Not checked**
- Create, Mekanism, AE2: no namespace reference in the jar. The block spread converts only vanilla block ids in its lists (planks, stairs, stone, logs and so on), so a modded machine block is not on those lists by id. Player-built vanilla blocks in the spread area are on the lists. **Measured by reading (lists), inference (player bases)**
- Forced chunks: each live Incubator keeps its chunk loaded (section 4). This is a server load on top of the other mods' loaders. **Measured by reading**

## 8. Issues

- Compatibility: no owner check; conversion by id (section 7). **Measured by reading**
- Conflicting: same kind of infection as `clanging-howl` (installed) with a different reach (block spread). **Measured by reading**
- Bugs: no issue tracker to read. The `mods.toml` version `0.4` differs from the file version `1.1b`. Cosmetic. **Measured by reading**
- Heavy: a block spread queue of up to 1000 processed blocks per spread, a forced chunk per Incubator, and a list lookup for every conversion check and every new `PathfinderMob`. No TPS report read. **Measured by reading (code), not measured in game**
- Complicated: about 201 config keys and about 27 `SPAWN_*_FROM` lists. **Measured by reading**
- Game balance: the Flesh strength depends on points (kills, despawn and effect kills, breaks). The page says there is a way to fight it, which it does not describe. **Claimed**
- Future: no release since 2024-04-04 and no statement. **Measured (API)**
- Licence: non-commercial (section 1). **Measured**
- Issues on the CurseForge comments (277) and any tracker: not read (section 3).

## 9. Checks

`Func` ✓ (jar bytecode, description read) · `Future` ~ (API dates and no author statement; no repository, no issue tracker) · `DL` MR+CF ✓ (104,818 and 642,514, 2026-12-06) · `Build` ✓ (1.1b, sha1 checked, `mods.toml` read, geckolib 4.8.4 in range) · `Conf` ✓ (0 Mixin rows, scanned against 151 installed jars with Mixin rows out of 196 installed)

## 10. Not checked

- The CurseForge comments (277) and any issue list: no tracker, the WebFetch summary did not return the comment text. Reason: no public tracker and no readable comment text.
- In-game behaviour: nothing was run (the rule is not to run anything from a jar, and the owner asked for facts from code). Conversion, spread and Incubator timing are read from bytecode, not observed.
- Method signatures of the 21 GeckoLib classes against 4.8.4 (class names checked only).
- Full defaults of all about 201 config keys (only the keys in sections 4 and 5 were read). Defaults of `spreadDuration`, `spreadCooldown`, `MAX_DOGS_ALLOWED` and the non-infectable lists beyond the five above were not read.
- Mod code of `touhou_little_maid`, `doggytalents`, Ice and Fire, `guardvillagers`: not in this jar, not read, so death drops and reactions of those mods to a conversion are unknown.
- L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy, Distant Horizons, Embeddium, Oculus, Create, Mekanism, AE2: their jars were not read for this profile (only the Mixin index was used).
- The CurseForge page was read through WebFetch, not as its HTML source (curl gets 403).
- Licence fit for distribution: a fact of the licence, not a legal opinion.
