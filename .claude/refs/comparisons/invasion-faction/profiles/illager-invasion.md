# Profile: Illager Invasion (`illager-invasion`)

Topic: invasion-faction. Profiled 2026-12-06 by mod-profiler. Facts only: the comparison is for `mod-researcher` (synth).

Load status: the Forge 1.20.1 file loads on Forge 47.x (`mods.toml` read from the jar, not run in the game). No stopper found.

Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/illager-invasion/` (jar, `scan.tsv`, `overlap.md`). Source: shallow clone of branch `1.20.1` (head `ee2743e`) in `.../illager-invasion-src/repo/`, and of the default branch `main` (head `f012bd9`).

Labels: Measured (a tool or the jar gave it), Measured by reading (read in the jar or source by me), Claimed (listing, README, API text or a third party), inference.

## 1. Identity

- Name: Illager Invasion. Slug: `illager-invasion`. Kind: mod (Modrinth `project_type` mod; `mods.toml` modId `illagerinvasion`).
- Modrinth: https://modrinth.com/mod/illager-invasion (project id `jSV9w0J5`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/illager-invasion (project id 891324).
- Repository: https://github.com/Fuzss/illagerinvasion (author Fuzss, with Dricky, Safro and Zeckemith as listed in `mods.toml`). Licence MIT (`mods.toml`, Modrinth API, Measured by reading).
- Official site: none found. The README only links the author's CurseForge and Modrinth pages (Measured by reading).
- Wiki: none found. Modrinth `wiki_url` is null (Measured, API). Community chat: https://lunapixel.studio/discord (Modrinth `discord_url`, not a wiki).

## 2. Release

- Newest 1.20.1 Forge file: `v8.0.7-1.20.1-Forge`, file `IllagerInvasion-v8.0.7-1.20.1-Forge.jar`, 2025-02-14T15:17:18Z (Modrinth), release type `release`.
- SHA-1: `103953f4bf3d5a4a344ec5317d510ac90a25badc`. Computed locally from the downloaded jar, equal to the Modrinth API hash (Measured). CurseForge file id 6192869 (same name date 2025-02-14, cfwidget; its bytes not compared: not checked).
- Older 1.20.1 Forge files: 8.0.6 (2024-09-12), 8.0.5 (2024-04-24), 8.0.4, 8.0.3, 8.0.2, 8.0.1, 8.0.0 (Modrinth list, Measured). Each has a Fabric twin.
- `META-INF/mods.toml` (Measured by reading, the jar): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, mod version `8.0.7`, dependencies `forge [47.0.0,)`, `minecraft [1.20.1]`, `puzzleslib [8.0.19,)`, all mandatory, all side BOTH. No optional dependency and no `clientSideOnly`.
- Jar manifest `Built-On-Minecraft: 1.20.1`, Java 17. No Jar-in-Jar (`META-INF/jarjar/metadata.json` lists no jars). `pack.mcmeta` present.
- The jar's two Mixin configs equal the source (`Common/.../illagerinvasion.common.mixins.json`, `Forge/.../illagerinvasion.forge.mixins.json`) (Measured by reading, same content).

## 3. Downloads and future

- Downloads, counted 2026-12-06: Modrinth 8,510,894 (API `downloads`). CurseForge 34,571,443 total, monthly 0 (cfwidget, Claimed from the third-party mirror of the CurseForge API; the curseforge.com page is not readable from here).
- Last 1.20.1 file: 2025-02-14 (about 22 months before 2026-12-06). Last file of any version: 26.2 builds on 2026-06-18 (Modrinth `updated` 2026-06-18, CurseForge 8275993, Claimed for the newer lines).
- Last commit on the 1.20.1 branch: `ee2743e`, 2025-07-03, message "prepare 1.21.7 port" (Measured, `git clone`). Last commit on the default branch `main`: `f012bd9`, 2026-09-14, "add assets" (Measured, `git clone`). The repository holds branches for 1.18.2 through 26.x, so the author works on newer lines (inference from the branch list, Measured).
- Direction: the README names no roadmap; the description says "A port of Illager Expansion" (Claimed, `mods.toml`). No statement about 1.20.1 found.
- Open issues: 45 open (GitHub issue page 2026-12-06, read through WebFetch; Measured via the page count). Read individually (WebFetch, the issue page): #96, #94, #95, #98, #104, #108, #109, #111, #113, #114, #115, #117, #121, #123. Only **#96** names the Forge 1.20.1 8.0.7 build (see section 8). The other read issues name NeoForge 1.21.x, Fabric 1.21.x or no loader. The other 31 open issues are not read.
- The GitHub issue page read by WebFetch gives issue text through a model summary: treat the loader and version of each issue as Claimed (opened, not copied).

## 4. Function

What it is: a mob and structure mod on the illager side of vanilla. Modrinth categories: `adventure`, `mobs`, `worldgen` (Measured, API). Its description: "The illagers are back! Be ready to fight new foes. A port of Illager Expansion." (Claimed, `mods.toml`).

What it does (Measured by reading, source and jar):
- Adds 11 illager monster types (entity types in `ModRegistry.java`): Alchemist, Archivist, Basher, Firecaller, Inquisitor, Invoker, Marauder, Necromancer, Provoker, Sorcerer, plus Surrendered (a Skeleton subclass that the Invoker summons, `Surrendered extends Skeleton`). Also `InvokerFangs` and the projectiles Hatchet and FlyingMagma. Items: horn of sight, imbuing table, platinum trim, magic fire block and charge.
- Spawn: the mod registers no natural spawn. The jar has no `forge/biome_modifier` file and the source registers no spawn placement (Measured by reading). The illagers appear through:
  - five structures with mob pools (`structure_set` files): illager fort, illusioner tower, labyrinth, sorcerer hut, firecaller hut. Placement: `random_spread`, spacing 42 / separation 28 (fort, illusioner tower, firecaller hut), spacing 48 / separation 26 (labyrinth), spacing 18 / separation 14 (sorcerer hut) (Measured, jar JSON). The biome tags read: illager fort `is_taiga` and `snowy_plains`; labyrinth `is_taiga`, `is_jungle`, `is_forest`, `is_savanna`. The tags of the other three structures were not read.
  - the mob pools (`template_pool/mobs/*.json`) hold the mod types and also vanilla villager, pillager, vindicator, evoker, llama and allay (Measured, jar).
  - raids: each illager has raid waves in `RaidWavesConfigHelper` (for example Marauder `{0,1,1,1,2,2,3,3}`); Invoker is off (`participateInRaids = false`).
  - Patrols: `PatrolSpawnerMixin` (ModifyVariable on the stored patrol member) replaces it with a Marauder when `random.nextInt(2) == 0` (Measured by reading).
  - Woodland Mansion: `WoodlandMansionPieceMixin` (Inject into `handleDataMarker`) spawns a mob with `finalizeSpawn` and sets the marker block to air (Measured by reading; which mob types were not read).
- Wandering traders get "avoid" goals from the illagers (`VillagerGoalHandler`, Measured by reading).

What it does to other mobs and players (Measured by reading the source):
- Villagers: the goal selectors of Basher, Sorcerer, Invoker, Inquisitor, Provoker, Marauder, Archivist, Necromancer, Alchemist and Firecaller target `AbstractVillager` (villagers and wandering traders) with `NearestAttackableTargetGoal`. Villagers are attacked, not converted, killed in a special way or removed.
- Surrendered: targets `Player` and attacks its Raider attacker (`HurtByTargetGoal(Raider.class)`). It is summoned by the Invoker and loses `starve` 1 HP per 20 ticks while alive (`lifeTicks`).

What it does not do:
- No infection, no conversion of animals, no owner check, no entity tag, no config switch for its area effects, and no cure. The jar's constant pool has no reference to `TamableAnimal`, `Animal`, `OwnableEntity` or `Wolf`, and no `Guard` type (Measured by grep of the extracted classes).
- No block spread: its only fire placement is vanilla `Blocks.FIRE` (see below). No forced chunk loading (no `forceChunk`, no chunk ticket, Measured by grep).
- No key binding, no client HUD keys, no tick event handler (Measured by grep: no `KeyMapping`, no tick event in source).

Mob effects on living entities (Measured by reading, not gated by owner, type or config, unless noted):
- **Firecaller** (`buff`, `AreaDamageGoal`): every `LivingEntity` within 6 blocks that is not an `AbstractIllager`, `Surrendered` or `Ravager` and not creative or spectator: push up, 6 magic damage, `setRemainingFireTicks(120)`, and vanilla `Blocks.FIRE` placed at its feet. The fire is placed without a `mobGriefing` check. Players, villagers and any tamed animal in range are hit.
- **Invoker** area spell (its buff, the same predicate as the Firecaller): within 6 blocks, knockback and 11 magic damage to the same set of entities.
- **Invoker** fangs (`InvokerFangs.damage`): 10 magic damage to every living entity except its owner and entities allied with the owner (no owner: all entities). A tamed animal of the player is not allied with the Invoker, so it is hit.
- **Invoker** wololo (`WololoGoal`): gated by `mobGriefing`; it changes the colour of blue sheep to red (`setColor(RED)`) within 16 blocks. No animal owner check, but only sheep.
- **Inquisitor** shield break (`blockedByShield`): when its shield is broken, every non-`Monster` `LivingEntity` within 8 blocks gets knockback and Weakness I for 200 ticks (10 s). No damage. Tamed animals, villagers and players are in that set (non-`Monster`).
- **Inquisitor** `aiStep`: while it touches leaves, doors or webs and `mobGriefing` is on, it destroys them (`destroyBlock`, drops on).
- **Sorcerer** (`SetMagicFireUtil.trySetFire`): on its target (a separate 8-block scan in the Sorcerer selects `Player` and `IronGolem` for another goal), it places `magic_fire` in the air, grass, fern or tall grass blocks next to the target (no `mobGriefing` check) and hurts the target 3 damage.
- **Magic fire** (`MagicFireBlock`): hurts every entity inside it 3 damage except illagers and Ravagers, and sets it to 0 seconds on fire. Its random tick removes it only while `doFireTick` is true. With `doFireTick` false it stays (inference from the code). It does not spread: its `tick` overrides `BaseFireBlock.tick`.
- **Basher, Provoker, Marauder, Archivist, Necromancer, Alchemist, Sorcerer, Invoker**: `isAlliedTo` lets them count Vex owners (and the Invoker, Surrendered owners) as allies (Measured by grep of the source); their goals target villagers, and Invoker and Inquisitor also scan players (Measured by reading).

Ways of play the description and the source disagree on: none found. The description says "a port"; no conflict with the code was found.

Category: mobs, adventure, worldgen (Modrinth categories, Measured by API).

## 5. Defaults

- Server config (`ConfigHolder.builder(MOD_ID).server(ServerConfig.class)`, Measured by reading): it is a per-world server file (`serverconfig/illagerinvasion-server.toml`; the file name is by Forge convention, inference). Defaults: `platinumTrimEffects = true`, `invokerBossBar = true`, `participateInRaids = true` for each illager except the Invoker (`false`), and the raid waves as in section 4.
- No client config. No key bindings. No config key switches off the structures, the natural monsters (there are none), the area spells, the fire or the Inquisitor's block breaking.
- Main feature on by default: yes. The mobs appear in the five structures and in raids, with no setting to turn them on or off. Not measured in a game: the structure rarity in a real world was not measured.
- Not in the pack's shipped config (`modpacks/ohm/config/`): no file for this mod is shipped.

## 6. Dependencies and side

- Puzzles Lib `[8.0.19,)`: installed (`puzzles-lib.pw.toml`, `PuzzlesLibv8.1.36`, the jar's `mods.toml` version 8.1.36, Measured). In range. Puzzles Lib's own `mods.toml` requires `puzzlesaccessapi *` and bundles `puzzlesaccessapi-forge 20.1.1` and `mixinextras-forge 0.5.0` as Jar-in-Jar (Measured). The pack needs nothing extra.
- Forge `[47.0.0,)`: the pack has Forge 47.4.28. In range.
- Minecraft `[1.20.1]`: the pack is 1.20.1. In range.
- Optional dependencies: none.
- Side: both (no `clientSideOnly`, Modrinth `client_side` required, `server_side` required). The client has its own code (`IllagerInvasionClient`, the models, the renderers, `IllagerModelMixin` on `IllagerModel.setupAnim`). The server needs it for the mobs, the structures and the raids. Proposed metafile `side = "both"` (no metafile exists in the pack: this is a candidate; `packwiz` marks the side from Modrinth, so set it by hand as the jar says).
- `displayTest = "MATCH_VERSION"` (Measured, `mods.toml` of the source; the jar's `mods.toml` shows `displayTest` in the `[[mods]]` block, see the source `gradle.properties`). Client and server must run the same version.

## 7. Conflicts with the installed mods

### Same function and shipped options

- No installed mod adds illager mobs, illager structures or illager raid waves (name search of `installed/` and `modpacks/ohm/mods/`: no illager-named mod; Measured by name search).
- Near functions in the pack:
  - Goety (illager-related dark magic, `goety-2.5.61.1`): it has an illager ward block (`BlockFinder.findIllagerWard`, Measured in the bytecode of its Mixin). Its illager types were not read (not checked).
  - Guard Villagers `1.6.19` (`guardvillagers-common.toml`): `Mob Blacklist` holds `minecraft:villager`, `minecraft:iron_golem`, `minecraft:wandering_trader`, `guardvillagers:guard` and several Simple Enemy units. The illager types of this candidate are not on the list. `Mobs that guards actively protect when they get hurt` = villager and guard (Measured, shipped config). The pack's `guardvillagers-common.toml` does not set the attack-all key that issues.md records as `true` (not read in this file; default per the record, Claimed).
  - Zombie Awareness (`zombieawareness/MobLists.toml`): `enhancedMobs` lists vanilla `pillager`, `vindicator` and `evoker`, not this candidate's types (Measured, shipped file). So the vanilla illagers that its structures place are enhanced; its own types are not (inference from the list).
  - Improved Mobs (`improvedmobs/common.toml`): no entity list is shipped; the defaults of `mobListBreakWhitelist`, `mobListLadderWhitelist`, `mobListStealWhitelist` and `targetVillagerWhitelist` were not read (not checked).
  - Clanging Howl (installed): infects animals, villagers and illagers (`.claude/refs/issues.md`, the record of 2026-11-24). Not a same-function mod (it converts, this candidate does not).
- Resource packs: `config/defaultoptions/extra/options.txt` lists `file/Melodys Cute Illagers 1.0.1.zip` in `incompatibleResourcePacks` (Measured, shipped file). Illager resource packs can conflict with this mod's models (issue #96, section 8).
- No option of an installed mod can switch this candidate off. The candidate's options (ServerConfig) are the only switches (section 5).

### Mixin scan against the installed jars

- Scan of this jar: `mixin_scan.py` (Measured, 20 rows: 8 CLASS, 4 Accessor, 5 Inject, 1 Invoker, 2 ModifyVariable). Mixin classes: `FoodDataMixin` (Inject `tick`, ModifyVariable `addExhaustion`), `IllusionerMixin` (Inject `aiStep`, `performRangedAttack`), `PatrolSpawnerMixin` (ModifyVariable `spawnPatrolMember`), `WoodlandMansionPieceMixin` (Inject `handleDataMarker`), `VillagerHostilesSensorAccessor` (Accessor), `client.IllagerModelMixin` (Inject `setupAnim`), `SpellcasterIllagerImpl` (Forge: Accessor and Invoker on `IllagerSpell`, plus a mixin class).
- `mixin_overlap.py` against `installed-mixins.tsv` (Measured): **0 hard conflicts** (no `Redirect` or `ModifyConstant` on the same call, no `Overwrite` on a hooked method). The installed index holds 151 jars with Mixin rows (of the 196 installed jars, 11,278 injector rows, Measured by the index file). Overlap with the same method, not hard:
  - `FoodData.tick`: Inject (candidate) with `l_enders-cataclysm` `WrapOperation` (installed `FoodDataMixin`). Shared, not checked in game.
  - `PatrolSpawner.spawnPatrolMember`: candidate `ModifyVariable` (STORE, ordinal 0) with Goety `Inject` at HEAD, cancellable, which returns `false` when an Illager Ward is near (`BlockFinder.findIllagerWard`, config-gated; Measured in the bytecode). Inference: where Goety cancels, the candidate's replacement never runs. Both are on, so the patrols near a ward are stopped by Goety.
  - `IllagerModel.setupAnim`: candidate client `Inject` with `vanillabackport` `WrapOperation` (Measured). Shared, not checked in game (Vanilla Backport adds the spear rendering).
- Names compared as written: the Harium rows use Yarn names (`RaiderEntity`, `Raider` in `entity.raid`) and are not matched to the candidate's Mojmap names. Harium's `Raider` mixin (Redirect `onDeath`) is therefore not in the overlap result. The candidate does not hook `Raider` (Measured).
- Deeper and Darker: its structure set is `ancient_temple` (`has_structure` tag and `structure_set`, Measured by file names). No name of the candidate's structures is in it. Not read further.
- Entity classes: none of the candidate's classes references a tamed-animal type (Measured by grep in the class files, section 4).

### Interactions with the listed mods (brief)

- Guard Villagers: guards are `PathfinderMob` (`tallestegg.guardvillagers.entities.Guard`, Measured by `javap`), not `AbstractVillager`, so the candidate's villager goals never select a guard. Villagers attacked by illagers are a guard protect target (shipped config). Inference: guards will fight the illagers that attack villagers. Not run.
- Zombie Awareness: see above. Not run.
- Goety: see the Mixin overlap. Not run.
- Improved Mobs: not checked (defaults).
- L2 Hostility: the candidate's mobs are `Monster` subclasses through the vanilla hierarchy (Measured in `javap`: `Surrendered extends Skeleton`, the illager types extend `AbstractIllager` or `SpellcasterIllager`; the link from those to `Monster` is vanilla knowledge, inference). L2 Hostility's `MobTraitCap` selects a mob when it is in its whitelist tag or when it is an `Enemy` and not in its blacklist tag (Measured by `javap` of `lambda$static$0`). The L2 jar's data holds no `illagerinvasion` entry (Measured by grep), so the candidate's mobs get levels (inference from the two readings).
- Simple Enemy: not checked.
- Enhanced Celestials 2 blood moon: its monster spawn cap applies to natural spawns. The candidate has no natural spawns (section 4), so a blood moon does not add these mobs (inference).
- Distant Horizons, Embeddium, Oculus: not checked (no Iris or Embeddium code in the candidate's jar was read; the candidate's client code is models and renderers).

### Owned and tamed mobs (the owner's question)

- Touhou Little Maid (`touhou_little_maid:maid`), Doggy Talents Next (`doggytalents:dog`) and Ice and Fire CE (dragons and hippogryphs): not read in their jars for this profile, and their class types are not in the candidate's bytecode (Measured). The candidate does not convert, kill by type, infect or own them.
- What happens to them (Measured by reading, section 4): the Firecaller area (6 damage, 120 ticks of fire, fire placed at the feet), the Invoker area (11 damage, knockback), the Invoker fangs (10 damage to everything not allied with the Invoker's owner), the Inquisitor shield break (knockback and Weakness I, 10 s), and the magic fire block (3 damage per tick inside). These are damage and debuffs. No effect removes an entity, changes its owner or converts it. Each is limited only by range and by the class of the entity (`AbstractIllager`, `Surrendered`, `Ravager`, `Monster`), so a tamed animal is hit like a player.
- Cure, owner check, entity tag, config blacklist: none.
- Block side: fire placed by the Firecaller and the Sorcerer's magic fire ignore `mobGriefing` (Measured by reading). The Inquisitor's block breaking and the Invoker's sheep colour change follow `mobGriefing` (Measured).

## 8. Issues

Reads: the GitHub issue page through WebFetch (2026-12-06), each issue opened. Loader and version as stated in the issue body.

- **Compatibility** (Forge 1.20.1, applies): #96 "Compatibility issues with resource packs that change illagers" (bug, open, 2025-08-27). Forge, Minecraft 1.20.1, mod 8.0.7. Names Drodi's Illagers, Better Illagers and their Fresh Animations packs (Claimed, read through WebFetch). The pack's Fresh Animations is installed (`options.txt`): check it if an illager pack is added.
- **Compatibility** (other builds): #123 "Minecolonies Pillager Patrol Fix" (enhancement, open): NeoForge 1.21.1. #108 "Luki's Woodland Mansions" (enhancement, open): no loader given. Neither is for this build.
- **Bugs** (other builds only): #121 "Marauder one-shots you on a server" (open, 2026-07-22): NeoForge 1.21.1, mod 21.1.6. #109 "Marauders lock onto target after the player leaves" (open, 2025-12-20): NeoForge 1.21.1. #111 "crashes near modded pillagers with certain shaders" (open): Fabric 1.21.8. #115 "Illusioner Body not loaded" (open): NeoForge 1.21.1. #117 "Registry Object not present: tcots_witcher:drowner" (open): Fabric 1.21.1. #94, #95, #98, #114: NeoForge 1.21.1. #104: Fabric 1.21.1. #113: Fabric 1.21.10. None is this build.
- Conflicting, heavy, complicated, game balance: none found for the Forge 1.20.1 build. #121 is a game-balance report on NeoForge 1.21.1, so it does not apply to this build.
- No issue found about tamed animals, villagers being killed or converted, or TPS (checked: the 14 read and the listing titles).
- The open issues that were not read (31) could hold a Forge 1.20.1 report. Not checked.

## 9. Checks

`Func ✓ · Future ~ (1.20.1 file 22 months old, author on newer lines) · DL ✓ (MR+CF) · Build ✓ (Forge 1.20.1 from mods.toml, deps in range) · Conf ✓ (151 installed jars with Mixin rows scanned, 0 hard conflicts)`

Future is marked partly: the check was done, but the 1.20.1 line has no change since 2025-02-14 (file) and 2025-07-03 (branch head).

## 10. Not checked

- The 31 open issues not read; the 1.20.1 Forge build's issue history in closed issues.
- CurseForge file 6192869 bytes (not downloaded; its name and date match the Modrinth file, not compared by hash).
- Runtime: nothing was run. Structure rarity, the spawn rate of raiders, the cadence of the area spells (cooldowns in `SpellcasterUseSpellGoal`), and whether a tamed animal is hit in practice were not measured.
- Mixin rows of Simple Enemy, Improved Mobs defaults, Enhanced Celestials 2 spawn details, Distant Horizons, Embeddium, Oculus: not checked.
- Touhou Little Maid, Doggy Talents Next and Ice and Fire CE jars: not read (their entity hierarchy is Claimed from the brief, not measured here).
- Deeper and Darker and Vanilla Backport: the overlap is limited to the scanned rows; the structure tags of the three other structures and the Vanilla Backport render path were not read.
- Yarn or intermediary names of Harium, and other mods that compare their names differently, can hide an overlap (the scan compares names as written).
- Server config file name `illagerinvasion-server.toml`: inference from the Forge convention; not read from a generated file.
- Guard Villagers' attack-all key: not in the pack's file (issues.md records it as `true`, Claimed).
