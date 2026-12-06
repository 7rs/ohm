# Profile: Mi Alliance: Invasion (`mi-alliance-invasion`)

Topic: `invasion-faction`. Profiler output, facts only. The comparison is the researcher's (`synth`).
Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/mi-alliance-invasion/` (jar, decompiled listing `all.txt`, Mixin rows `cand.tsv`, overlap `overlap.md`). Nothing was run from the jar. Labels: Measured (a hash or API value), Measured by reading (jar, `mods.toml`, bytecode), Claimed (listing, author text), inference.

Stopper: none. The 4.5.3 jar loads on Forge 1.20.1 (Forge `[47,)`, Minecraft `[1.20.1,1.21)` in `mods.toml`, read from the jar).

## 1. Identity

- Name: Mi Alliance: Invasion (Modrinth title). `mods.toml` displayName "MI Alliance", modId `mialliance`, version 4.5.3, authors "Blubbee", license "All rights reserved" (`mods.toml`, Measured by reading).
- Kind: mod (Forge, `javafml`).
- Slug: `mi-alliance-invasion` (Modrinth). The candidate list said no CurseForge page was found by slug; that was wrong. The CurseForge slug is `the-mi-alliance-invasion`, project id 636607, title "The Mi Alliance: Invasion!" (`api.cfwidget.com/minecraft/mc-mods/the-mi-alliance-invasion`, Measured). The CurseForge file of 4.5.3 has the same name and size as the Modrinth file (file id 8004435, 21,324,270 bytes).
- Modrinth: https://modrinth.com/mod/mi-alliance-invasion (project id `drGKHwAq`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/the-mi-alliance-invasion
- Repository: none public. Modrinth `source_url` is null. The description says the mod is "selectly open source" and asks people to come to the Discord to contribute (Claimed). A web search found no repository (Measured: search only, not a host check).
- Official site: none found. The Modrinth `wiki_url` is a Google Doc, "Full documentation and development log" (Claimed; a document the author links, so for the Sites column it would be `Official Docs`, the author's call). Discord: https://discord.gg/TBfyWrGqJ4 (Claimed). Modrinth `issues_url` is a Google Form (feedback and bug forms), not an issue tracker.

## 2. Release

- Newest 1.20.1 Forge file: `mialliance-4.5.3.jar`, version 4.5.3, release type `release`, published 2026-04-28 09:40 UTC (Modrinth version `6KHfVz3D`; CurseForge file 8004435, uploaded 2026-04-28). The Modrinth list has nothing newer for Forge (4.5.3, 4.5.2 2026-03-14, 4.5.1 2026-01-27, 4.5.0 2026-01-19 for 1.20.1). CurseForge has the same newest file (Measured, API).
- Hash: SHA-1 `3e661f1d28328113ab03175373e37cd466d5b7e2`, equal to the Modrinth SHA-1 of the downloaded file (Measured). SHA-512 from the API is `682d5e8a…dac8` (not compared to a local SHA-512).
- Loader and range (`META-INF/mods.toml`, Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`. The Modrinth loader list is `forge` only, and the jar has no `fabric.mod.json` or `quilt.mod.json` (Measured by listing). Minecraft range `[1.20.1,1.21)` (dependency `minecraft`). Forge `[47,)`.
- Mixin config `mialliance.mixins.json` (1 mixin class, see section 7), access transformer `META-INF/accesstransformer.cfg` (one line: `public-f` on `net.minecraft.world.level.Level` field `f_151512_`; the field's meaning was not checked).
- Jar: 21 MB compressed, 23 MB uncompressed, 2,266 entries (Measured by listing).

## 3. Downloads and future

- Modrinth: 12,949 downloads in total (API, 2026-12-06); 4,811 on 4.5.3, 1,405 on 4.5.2, 1,081 on 4.5.1, 247 on 4.5.0. 32 followers. Project `updated` 2026-04-28 (API).
- CurseForge: 124,887 total downloads (cfwidget, 2026-12-06). Per-file counts on cfwidget are low for the newest files (4.5.3 shows 0, 4.5.2 277, 4.5.1 175), so the file figures are not used. The total includes the 1.19.2 line (4.4.1 shows 4,675).
- Last 1.20.1 Forge file: 2026-04-28, about 7 months before 2026-12-06. Last file of any version: 4.5.3 (1.20.1 to 1.20.6 tagged on Modrinth).
- Last commit: none (no repository). Last change of the project page: 2026-04-28.
- Open and recent issues: no public issue tracker found (Modrinth and CurseForge comments not read: no API for them here). Changelog of 4.5.3 (Claimed): "Fixed fatal End error resulted from Tubian features spawning wrongly in the End", Mi navigation in the Nether, mining through Wardrock, advancements. 4.5.2 (Claimed): faulty Tracker pathfinding, Explorers, Hunters and Miners spawn in the Nether, Phase config to allow Phase Three worlds.
- Direction the author states (Claimed): a game "Fight for Mi" on Steam (upcoming). The Modrinth description still says "Now out for Forge 1.16.5, 1.18.2 and 1.19.2" (out of date against the file list; the 1.20.1 line is 4.5.x).
- Licence (Modrinth `LicenseRef-All-Rights-Reserved`, Claimed; the description's terms): use in videos and modpacks allowed with credit; no commercial profit, no claim of authorship, no reupload of the mod or a modified copy. For this pack, the jar is taken from the Modrinth CDN by URL, so the pack does not reupload it (inference, owner's call).

## 4. Function

What it is for (Claimed, description): an interdimensional AI army ("Mi") invades and colonizes the world, builds its own bases (colonies) in every dimension, and fights the player. Mi groups are spawned by the mod, the player can recruit and command Mi (orders: follow, guard, tunnel, operate, path, colony, diplomacy), and the mod adds Tubian and Familiar blocks, ores, trees, a dungeon and advancements.

What the jar does (Measured by reading, bytecode of `all.txt`; no public source, so the behaviour is read from bytecode and not from source):

- Classes: `EntityMi` extends `EntityPatrollus`, which extends `EntityTrain`, which extends `net.minecraft.world.entity.monster.Monster` (so a Mi is a hostile Monster; `RangedAttackMob` too). Units: Mi, Commando, Tracker, Legacian, Relicoid, Tonk and turrets, Corvette, Destroyer, Submirine, Plane, Billoo, Loon, Carrymi, Goob, Ultragoob, Incinerator, Bombimi, Torpimi, Warptrooper, Patrollus (about 60 entity classes, several with `Drive` or `Engage` goals).
- Spawning: `ModSubscriptions.WorldTick` calls `MiSquadSpawner.tick` and `TubianSpawner.tick` on every server level tick (Measured by reading). Gate: `MI_SPAWN` (default true) and per-group switches (default true), dimension whitelist and blacklist (`MI_DIMENSION_WHITELIST`/`BLACKLIST`, both empty by default). Whether the whitelist is applied in `tick` was not read; the author says Mi appear in every dimension (Claimed).
- Colonies: `TileEntityCore` (the colony core) has a `Terraform(BlockPos)` method that replaces blocks with Mi variants: vanilla logs and planks become Mitrean or Familiar logs and planks, stone and bricks become Mistrum or Forgotten bricks and pillars, and so on (Measured by reading; the method's trigger, radius and the protection of player blocks were not read). It is not gated by any `MiCon` key: the grep of `TileEntityCore` found no `MiCon` read (Measured by reading). Colony growth is `MI_COLONY_GROWTH` (default 1.0, a multiplier), `MI_CORE_MAX` caps the cores (default 999, range 1 to 999: the comment says 15 is the balanced amount).
- Block damage: `GRIEFING_DESTRUCTION` (key "Mi Explosion/Terraforming Griefing?", default true) gates explosions and terraforming by Mi; `GRIEFING_AGGRESSION` ("Mi Aggressive Mining?", default true) gates army Mi breaking blocks in combat; `GRIEFING_FIRE` (key "Mi Fire Griefing?", default true) gates fire spread. These are read in `EntityMi.reassessWeaponGoal`, `setMountain`, `setBeacon`, `TileEntityCore` paths and `m_8037_`/tick code (Measured by reading, call sites only).
- Terrain walking: key `Mi Terraform List:` (field `BLOCKS_REMOVE`, default empty) lists blocks that Mi remove when walking (Measured by reading; the key name in the code is "Mi Terraform List:").
- Owner and tame: Mi have their own owner (`getOwner`, `getOwnerUUID`, `isTame`, `setTame`). `EntityMi` does not extend `TamableAnimal` and does not reference `TamableAnimal` or `OwnableEntity` anywhere in the jar (Measured by reading, grep of all class references).
- Name tags: one Mixin (section 7) cancels the name-tag interaction on a Mi that the player owns (`NameTagItem.interactLivingEntity` HEAD, `isOwnedBy`, Measured by reading).
- Conversion: no `convertTo`, no `EntityType` swap of another mob, no infection or spread item was found. The only `convert*` methods are `convertedBlock` (block variants above) and `convertToMitopia` (a colony method) (Measured by reading). Mi kill living targets through damage, like any mob.

### The five facts you asked for

1. What it does to tamed or owned mobs (maids, dogs, Ice and Fire dragons, guards, villagers): it does not infect, convert or delete them. A Mi attacks a living entity it judges a threat. `EntityMi.predicateTarget` (Measured by reading):
   - A wild Mi (not tame) targets Mi and players by their own rules, skips `Villager` and `WaterAnimal`, skips the `MI_FRIENDS` list ("Mi Peace List", empty by default), and otherwise returns `EntityAbstractLegacy` or `isColonyThreat(target)`.
   - `isColonyThreat`: the target is within 15 blocks (squared distance below 225) and `isTargetThreat` (a player, a Mi, or a living entity with max health above 20). In the Colony or Engineering objective with more than 3 Mi within 8 blocks and `MI_FOREIGN_ADVANTAGE` (default true), a `Mob` within 15 blocks also counts. A level condition (`Level.m_46461_()` or the dimension flag) gates the first check; its meaning was not read.
   - A tame (owned) Mi (`isTame` true, owner set) targets a `Monster` within 10 blocks of its owner (squared distance below 100), a target in `ALLY_MI_HOSTILES` ("Friendly Mi Attack List", empty by default), or a player under `CheckPotentialPlayerIfPlayer`. It does not target a target in `ALLY_MI_FRIENDS` ("Friendly Mi Peace List", empty by default) or `MI_FRIENDS` ("Mi Peace List"); both are matched as `EntityType.toString()` strings.
   - Consequence for the pack: a maid, dog, guard or villager is not converted and has no owner check. A wild Mi reaches a tamed mob only through `isColonyThreat`, which needs the target to be a threat (a player, a Mi, or max health above 20) within 15 blocks; the max health of a Touhou maid, a Doggy Talents dog or an Ice and Fire dragon was not read, so whether each is a threat is not known (a dragon of 500 health would qualify, inference from the threshold). Death is the normal death of the mob (its inventory drops as usual). No config switch, entity tag or cure for the attack was found: the mod's own lists (`MI_HOSTILES`, `MI_FRIENDS`, `ALLY_MI_HOSTILES`, `ALLY_MI_FRIENDS`, all empty by default) are the only per-entity switches.
2. The world: block replacement by colony cores (section Function), explosions, fire and terraforming by Mi (defaults true). Spread starts by itself: the spawner ticks on its own, and colony growth follows `MI_COLONY_GROWTH` (default 1.0). Config keys that limit it: `MI_SPAWN` (default true), `MI_SPAWNRATE` (default 1.0, range 0.1 to 20), `MI_CORE_MAX` (default 999), `GRIEFING_DESTRUCTION`, `GRIEFING_FIRE`, `GRIEFING_AGGRESSION` (all default true), `MI_DIMENSION_WHITELIST`/`BLACKLIST` (empty), `FORCE_PHASE` (default 1, the minimum Phase), `BEACON_RADARS` (default true). Forced chunk loading: none (no `forceLoad`, `setChunkForced` or `addRegionTicket` in the jar, Measured by reading). Create contraptions, Mekanism machines and AE2 networks: not referenced by the jar (no class references of those mods). Player bases: Mi attack and blow up blocks in and around colonies; the griefing keys above apply.
3. Server cost: `ModSubscriptions.WorldTick` runs `MiSquadSpawner.tick` and `TubianSpawner.tick` for each server level on every tick (Measured by reading). The jar has 57 `Level.getEntitiesOfClass`-style scans (`m_6443_`) and 52 `Level.m_45976_` scans, many in per-tick goals (`findTargets`, `nearbyMi`, `nearbyEnemy`, `findMiFriends`, `findTeam`, `nearbyEvil`). Cost per tick not measured. TPS reports: none found (a search returned nothing for the mod). Interaction with the installed mods: Mi are `Monster` subclasses, so Improved Mobs, L2 Hostility (Enemy mobs get a level), Zombie Awareness and Enhanced Celestials 2 (blood-moon `Monster` spawns) can apply to them (inference: those mods were not read for their rules on Monster subclasses). Simple Enemy and Combined Arms: see section 7. Distant Horizons, Embeddium and Oculus: client-side rendering of Mi models and texture code (`RenderMi`, `ModelMi`, many entity renders); not measured. No shader-pack concern was found in the jar (no shader code).
4. Forge 1.20.1 build and loader: section 2. Required dependencies: none beyond `forge [47,)` and `minecraft [1.20.1,1.21)` (`mods.toml`, Measured by reading). No optional dependencies. GeckoLib, Curios, Puzzles Lib, Architectury, playerAnimator, Cloth Config: not required by this jar and not used (no class references of those mods, Measured by listing). Side: `environment = "client_and_server"` in the Modrinth listing and `side="BOTH"` for the Forge and minecraft dependencies in `mods.toml` (Measured by reading); the jar has client render classes and server entity classes in one jar. Default key bindings: the jar registers no `KeyMapping` (grep found none), so no key conflicts with the key rule in `.claude/refs/notes.md`.
   - Overlap with Deeper and Darker: no sculk, ancient city, Otherside or deep-dark reference in the jar (Measured by listing and grep). The Mi features are ore, tree, rock and soil features (`add_*` biome modifiers, 15 `forge:add_features` files for the Tubian, forest and mountain biomes) and four structures (altar, church, redoubt, ruins). The overlap with Deeper and Darker's ancient city or Otherside structure placements was not read.
   - Overlap with Vanilla Backport: the jar overrides vanilla tags `minecraft:logs`, `planks`, `leaves`, `wooden_slabs`, `mineable/*`, `needs_*_tool`, `dragon_immune` (with `replace: false` for the tool tags, and `dragon_immune` lists Mi memory blocks). No overlap with a Backport item was measured (inference: a tag union, harmless).

## 5. Defaults

Config file: `config/mialliance-common.toml` (Forge type COMMON, `ModLoadingContext.registerConfig` in `MiAlliance`, Measured by reading). It is created by the mod while the game starts, so a pack value must go in `config/` (see CLAUDE.md "Rules": the copy under `extra/config/` is skipped if the mod created the file first). Nothing is shipped in `modpacks/ohm/config/` for this mod (no `mialliance` file in the pack, checked with `ls`).

Main switches and their defaults (Measured by reading the defaults in `MiCon.<clinit>`):

- `Do Mi groups spawn?` (`MI_SPAWN`): true. The main feature is on by default.
- Groups: `Spawn Engineers?`, `Spawn Guardians?`, `Spawn Hunters?`, `Spawn Explorers?`, `Spawn Army?`, `Spawn Builders?`, `Spawn Miners?`, `Spawn Assassins?`, `Spawn Airstrike?`: all true. Units: `Spawn unit: Billoo?`, `Carrymi?`, `Submirine?`, `Destroyer?`, `Sniper?`, `Commando?`, `Trackers?`, `Wizard?`, `Incinerator?`, `Tonk?`, `Rider?`, `Gunslinger?`: all true.
- `Mi Spawn Rate` 1.0 (range 0.1 to 20), `Mi Group Size` 1.0 (0.2 to 10), `Mi Upgrade Time` 1.0 (0.1 to 10), `Mi Chosen Factor` 1.0 (0 to 100), `Friendly Chosen Factor` 1.0, `Mi Default Support Gear Chance` 0.05, `Mi Phase Three Support Gear Chance` 0.3, `Mi Tubian Growth` 1.0, `Mi Colony Growth` 1.0, `Mi Maximum Cores` 999 (1 to 999), `Diplomacy Leniency` 1.0, `Diplomacy Charisma` 1.0, `Mi/Loon HP bonus` and the other HP bonuses 1.0, `Mi Attack Bonus Factor` 1.0 (0.2 to 10), `Mi Outsider Attack Bonus Factor` 1.0 (0.2 to 10), `Phase 2 HP modifier` and `Phase 3 HP modifier` 1.0 (0.1 to 10).
- Griefing: `Mi Explosion/Terraforming Griefing?`, `Mi Aggressive Mining?`, `Mi Fire Griefing?` (`GRIEFING_FIRE`): all true.
- `Force Phase?` 1, `Allow Beacon patrols?` true, `Allow special voicelines for Officers?` true, `Do they know who you are, where you live?` (`THEY_KNOW`, default not read), `Mi Surrendering/retreating?` true, `Mi Foreign Advantage` true.
- Lists (all empty by default): `Mi Dimension Blacklist:`, `Mi Dimension Whitelist:`, `Mi Attack List:`, `Mi Peace List:`, `Friendly Mi Attack List:`, `Friendly Mi Peace List:`, `Mi Terraform List:`. The `Mi Attack List` and `Mi Peace List` are `MI_HOSTILES` and `MI_FRIENDS`; the `Friendly Mi` lists are `ALLY_MI_HOSTILES` and `ALLY_MI_FRIENDS`.
- `Mi Chosen Factor` and `Friendly Chosen Factor`: the Chosen are "exceptionally more powerful" (comment, Claimed).

Other defaults in the pack that touch this mod: none. `.claude/refs/settings.md` has no section for it.

## 6. Dependencies and side

- Required: `forge [47,)`, `minecraft [1.20.1,1.21)` (`mods.toml`). Installed: Forge 47.4.28 and Minecraft 1.20.1 (pack.toml, by the caller's brief). In range.
- Optional: none declared.
- Mods it needs that are not installed: none.
- Side: `client_and_server` (Modrinth `environment`, Measured by API; `mods.toml` dependencies `side="BOTH"`, Measured by reading). `side = "both"` in the metafile.
- Libraries the jar bundles: none (no nested jars; `META-INF/jarjar` absent, Measured by listing).

## 7. Conflicts with the installed mods

Mixin scan (`scripts/mixin_scan.py` on the jar, then `scripts/mixin_overlap.py` against `<work dir>/installed-mixins.tsv`):
- The candidate has 2 rows: a CLASS row for `com.mialliance.mixins.NametagItemMixin` targeting `net.minecraft.world.item.NameTagItem`, and an `Inject` at `interactLivingEntity`, HEAD (Measured by the script, `cand.tsv`).
- The index holds 151 installed jars with injector rows (11,278 rows; `installed-mixins.tsv`, Measured). None of them hooks `NameTagItem` (grep of the target column: 0 rows).
- Hard conflicts (same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): 0. Shared methods: none. Output of `mixin_overlap.py`: `{}` (Measured). The scan compares names as written; the owner check here does not touch the vanilla class that a Mixin of another mod might read, but no installed Mixin targets `NameTagItem`.
- Accesstransformer: `public-f` on `Level.f_151512_` (a field). Other access transformers for `Level` were not compared (inference: AT lines merge; it is not a Mixin).

Same function (gun-armed NPC factions and invasions):
- Simple Enemy (installed, `simple-enemy`) and Combined Arms (installed, `tacz-combined-arms`): the notes say gun enemies are one system only, and Simple Enemy with TaCZ guns is the chosen one (`.claude/refs/notes.md`, around line 162-163). Mi Alliance does not use TaCZ (0 references to `tacz` or `tac/` in the jar, Measured). It brings its own guns (`ItemMiridiumPistol`, `ItemMiridiumRifle`, `ItemMiridiumController`), its own armed units (Commando, Sniper, Gunslinger, Warptrooper, Incinerator and turrets). So: yes, Mi Alliance would add a second gun and soldier system beside Simple Enemy and Combined Arms. Its guns are not TaCZ guns, so the TaCZ scope, sound and damage paths do not reach them.
- Zombie Awareness (`zombie-awareness`) and Enhanced Celestials 2 (blood moons, installed): they spawn hordes and blood-moon mobs; Mi has its own spawner (`MiSquadSpawner`) with its own patrols. Overlap by function: a second spawning system beside the hordes (inference from both designs; not read for conflicts).
- Clanging Howl (installed): Mi does not infect or convert. The owner's question is whether Mi can replace Clanging Howl: as an invader it does not replace owned allies, but it is a different kind of enemy (colonies, not infection).
- Improved Mobs, L2 Hostility: Mi are Monster subclasses (see section 4). Whether those mods alter Mi's stats was not read.
- The Hordes, Sculk Horde and others: not installed, not compared here.
- "No mod" options shipped now: none for Mi. The pack has no invasion or colony mod installed (installed list, `installed/`). The Mi config is not shipped: all defaults above are in force on a new instance.

Hard conflicts count: 0 by Mixin. Mods that share the function: Simple Enemy and Combined Arms (gun-armed NPCs, see above), Zombie Awareness and Enhanced Celestials 2 (spawning; inference).

## 8. Issues

No public issue tracker (Modrinth `issues_url` is a Google Form; no GitHub). Reviews and comments on Modrinth and CurseForge were not read (no API for them here). Negative points from the author's own text and the changelog (Claimed):

- Compatibility: "Highly recommended to play with a recipe/inventory management mod" (Modrinth description, Claimed).
- Bugs fixed recently (Claimed, changelogs): End error from Tubian features (4.5.3), Nether navigation and pathing (4.5.2, 4.5.3), Tracker pathfinding (4.5.2), stone and wood advancements (4.5.1). These are fixed in 4.5.3, not open.
- Heavy: none stated. Not measured.
- Game balance: "Mi Alliance increases the difficulty of normal Minecraft, and no mercy will be given" (Claimed). The config comments say the default Phase and Chosen setting is meant for end-game players (Phase Three is "only for end-game players", 4.5.0 changelog, Claimed). `Force Phase` in Hardcore is "ludicrously hard" (config comment, Claimed).
- Conflicting: none stated.
- Griefing (for this pack, Measured by reading): block replacement by colony cores and griefing keys default true (section 4).

## 9. Checks

`Func ~` (bytecode read of the spawner, colony, predicate, config defaults and the Mixin; no source; not all methods read). `Future ~` (Modrinth and CurseForge dates and counts; no repository, no issue tracker). `DL MR+CF` ✓ (Modrinth 12,949; CurseForge 124,887 total, cfwidget, 2026-12-06). `Build ✓` (hash matched the Modrinth SHA-1, `mods.toml` read from the jar, Forge `[47,)`, Minecraft `[1.20.1,1.21)`). `Conf ✓` (151 installed jars with Mixin rows scanned; 0 hard conflicts).

## 10. Not checked

- Source: no public repository (the author says the mod is "selectly open source"). All behaviour is read from bytecode. The Mi predicate, `isColonyThreat` level condition (`Level.m_46461_`), the Terraform trigger and radius, the dimension whitelist in `MiSquadSpawner.tick`, and per-tick cost were read in part or not at all.
- Max health of Touhou Little Maid maids, Doggy Talents Next dogs and Ice and Fire dragons (the `isTargetThreat` threshold of 20 applies to them): not read.
- Reviews and comments on Modrinth and CurseForge, and any CurseForge issue or support page: not read.
- In-game behaviour, TPS and client cost, Distant Horizons, Embeddium, Oculus, L2 Hostility, Improved Mobs, Zombie Awareness and Enhanced Celestials 2 interactions: not measured (no game run, per the rule that nothing in the pack has been run).
- Installed mods' rules for `Monster` subclasses (Zombie Awareness, L2 Hostility, Improved Mobs, Enhanced Celestials 2): not read in this profile.
- Access transformer `Level.f_151512_`: meaning not checked against the other transformers.
- Overlap with Deeper and Darker's structures and Vanilla Backport's items: not read beyond the jar listing and tag names.
- No script or data file was written under `.claude/refs/comparisons/invasion-faction/` by this profile. The scratch folder holds `cand.tsv` and `overlap.md`.
