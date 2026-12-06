# Profile: Infectious - Zombie Apocalypse (`infectious-zombie-apocalypse`)

Topic: `invasion-faction`. Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/infectious-zombie-apocalypse/` (jar, extracted classes `x/`, Mixin scan `mixin/`). Date of the counts: 2026-12-06.

Stoppers: none. The 1.20.1 Forge file loads on Forge 1.20.1 as its `mods.toml` reads (loader `javafml`, `loaderVersion="[47,)"`, Minecraft `[1.20.1]`). Not run in the game.

Short facts for the question of the owner (all read from the jar, not run):
- The infection (effect `effect.infectious.infection`) is applied only to players. Every path that applies it, and that is not inert, tests the victim with `instanceof Player` (or applies to the player alone). No tamed mob (maid, dog, dragon, hippogryph) is converted, infested or killed by the infection, and the jar has no `TamableAnimal`, `OwnableEntity`, `isTame` or `getOwner` reference (0 hits in `net/`).
- Its zombies' attack goals target `Player`, `Villager`, `WanderingTrader`, `AbstractGolem`, `ZombieBaitEntity`, `TurretEntity` and `ZombifiedRexEntity` (read from the 110 entity classes with a `NearestAttackableTargetGoal`). Touhou Little Maid's `EntityMaid`, Doggy Talents Next's `Dog` and Ice and Fire's `EntityDragonBase` and `EntityHippogryph` are not in that list, and Guard Villagers' `Guard` is `PathfinderMob` (not a `Villager` or `AbstractGolem`), so the goals do not select them.
- It has no config file (no `ForgeConfigSpec` in the jar). Its only switches are world game rules (`enableInfection`, default `true`).
- It has no forced chunk loading (no `ForgeChunkManager`, `TicketType` or `forceLoad` in the jar).

## Identity

- Name: Infectious - Zombie Apocalypse (Modrinth title; mod ID `infectious`, `mods.toml`).
- Slug: `infectious-zombie-apocalypse`.
- Kind: mod.
- Modrinth: https://modrinth.com/mod/infectious-zombie-apocalypse (project ID `Nwf9JJEL`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/infectious-zombie-apocalypse (project ID 1168025). Measured (API, cfwidget).
- Repository: none listed on either site (`source_url` and `issues_url` are null on Modrinth). Measured (API).
- Official site: none. The `mods.toml` `displayURL` is `https://mcreator.net` (the tool the mod was made with, not the mod). Measured by reading.
- Wiki: none found. Discord: https://discord.gg/akP56NtmVQ (Modrinth body, Claimed).
- Author: Modrinth team member "Zcoper" (Claimed by the description, "A mod made by Zcoper"); the jar's `authors` reads "User, MCreator". Measured by reading (`mods.toml`).
- Made with MCreator: Claimed (description); the jar's `credits` says the same. Measured by reading.

## Release

Newest file for Minecraft 1.20.1 on Forge: 1.7, one file.
- File: `Infectious-forge-1.20.1-1.7.jar`, size 8,431,231 bytes. Measured (API both sites).
- SHA-1 `d44ec48b9131dc2830a7a88fbe733e4228499969`, SHA-512 on Modrinth (`94ccde3d...`). The SHA-1 of the jar downloaded from Modrinth and of the copy from the CurseForge CDN (`mediafilez.forgecdn.net`, file ID 7121624) are the same. Measured.
- Release type: `release`. Measured (API).
- Date: Modrinth `date_published` 2026-06-07 12:45:38 UTC (version `fCc1PXqp`). CurseForge upload 2025-10-18 16:37:28 UTC (file 7121624). The two dates disagree on the same file (Modrinth's date is the one of its own re-listing, inference). Measured (API).
- Loader and Minecraft range, from `META-INF/mods.toml` in the jar: `modLoader="javafml"`, `loaderVersion="[47,)"` (Forge 47.4.28 is in range), dependency `minecraft` `[1.20.1]`. Measured by reading. Both sites list the file for Forge and 1.20.1 only. Measured (API).
- `mods.toml` ships `version="1.0.0"` while the file name says 1.7. Measured by reading.
- Modrinth lists the mod as `1.0.0` for 1.19.2, 1.19.4 and 1.20.1 (the same date for all three). The 1.19.2 and 1.19.4 files are not relevant here. Measured (API).
- Licence: Modrinth says `LicenseRef-All-Rights-Reserved`; the jar's `mods.toml` says `Academic Free License v3.0`. The two disagree. Measured (API and jar).

## Downloads and future

- Modrinth: 23,694 downloads in total (all versions), 22,451 on the 1.20.1 version. Counted 2026-12-06. Measured (API).
- CurseForge: 1,152,440 downloads in total; 1.20.1 file 7121624 has 620,369 downloads; the CurseForge total and the file list come from cfwidget (`api.cfwidget.com`), with `monthly` 0. Counted 2026-12-06. Measured (cfwidget). The total is far above the Modrinth one; CurseForge is the larger site for this mod (inference from the two numbers).
- Last release (any version): 1.7 for 1.19.2, 1.19.4 and 1.20.1 on CurseForge is 2025-10-18 (the 1.20.1 file); the Modrinth dates are 2026-06-07. Last 1.20.1 file by the CurseForge date: 2025-10-18, about 13.5 months before the count. Measured (API).
- Last commit: none (no repository). Not applicable.
- Open and recent issues: no issue tracker (no repository, no issue URL). Modrinth body: "Updates continue on Curseforge" and bug reports go to the Discord. Claimed (listing). CurseForge comments were not read (not in the API).
- Direction the author states: "Updates continue on Curseforge" (Modrinth body, Claimed). No roadmap found.
- Web search for reviews and bug reports found none for this mod. Not a full check.

## Function

What it is for: adds zombies and a zombie apocalypse to the world: many new zombie types, an infection effect, weapons and traps, structures with loot, and a boss. Claimed (description: "over 80 unique zombies"); the count was read: 106 classes of the `entity` package extend `Monster` (zombies and their kin).

What it does (Measured by reading the jar's bytecode, not run):
- Infection of the player: an attack by an entity of the tag `infectious:undead` (which includes vanilla `zombie`, `husk`, `drowned`, `giant`, `zombie_villager`, `zombie_horse`) on a `Player` applies `effect.infectious.infection` (`ZombieInfectsProcedure`). The roll is gated on the target's armour value, with two chances in the code, 0.02 and 0.1 (the description says 20 % and 5 %: the two disagree; I did not trace which branch is which, inference). Its own `InfectiousZombieEntity` attacking a `Player` has a second branch with rolls 0.06 and 0.5. The effect is applied with duration 1,000,000,000 ticks, that is until it is cured.
- Infection effect, each tick (`InfectionOnEffectActiveTickProcedure`): for any living entity that has the effect, random damage (chance 0.0005 a tick), food loss on players, and extra effects by chance. It also has a list of classes (`CaveSpider`, `Spider`, `Chicken`, `Wolf`, `PolarBear`, `Villager`) that take damage at chance 0.008 a tick, but only if they have the effect already. Read: the effect reaches a non-player only through a path listed below, and I did not find one that applies it to a `Wolf` or a `Villager` (inference).
- Death of an infected player: a zombie of the mod spawns at the player's position (`PlayerDiesWithInfectionProcedure`). Villager branch: a dying villager with the effect becomes `EntityType` `f_20530_` (zombie villager, field name read, not resolved). Measured by reading.
- Spore zombie: each tick, two scans of entities within a 5-block box, sorted by distance; the effect is applied to `Player` only (`SporeZombieOnEntityTickUpdateProcedure`: the `instanceof Player` check at offset 387 skips every non-player). Measured by reading.
- Spit and acid projectiles (`ZombieSpitEntity`, `AcidEntity`, both `AbstractArrow`): the procedures that apply the infection and the radiation effect (`ZombieSpitProjectileHitsPlayerProcedure`, `AcidProjectileHitsPlayerProcedure`) are called from `playerTouch` with the projectile as the parameter. Their `instanceof LivingEntity` checks test that parameter, so as written they apply nothing. The arrow hit (`onHitEntity`) only does arrow damage to any entity in the path. Inference from bytecode (not run).
- Player eats infected flesh (`PlayerEatsInfectedFleshProcedure`) and acid or spit: the effect on a player only (the first is gated on the `enableInfection` rule). Measured by reading.
- Cure: `AntibioticsPlayerFinishesUsingItemProcedure` grants the advancement `infectious:the_best_medicine` and reads the effect. Its removal call is not traced. Its command text names `encyclopedia_of_common_diseases:infection`, an effect ID of another mod (Measured by reading: the text is in the class; whether it runs is not traced).
- Zombie targets (110 entity classes): `Player`, `Villager`, `WanderingTrader`, `AbstractGolem`, `ZombieBaitEntity`, `TurretEntity`, `ZombifiedRexEntity`. Measured by reading.
- Hordes: `ZombieHordeEntity` (a `PathfinderMob`), natural spawn with the `enableHordes` rule, and a horde trigger item (`ZombieHordeTriggerItemRightclickedProcedure`). Measured by reading.
- Natural spawn: 101 biome modifiers `forge:add_spawns` (96 with `forge:any`, 5 with a biome list not read), total spawn weight 1,198, the zombie types at 2 to 4 a group. Measured by reading.
- Structures: 23 structure sets (abandoned houses, a church, a military base, a bunker, vehicles, a radio tower, a villager outpost, a trader house, a bear trap), `random_spread` placement with spacings from 16 to 140 chunks (values read). Measured by reading.
- Mutation: the `zombieMutationLevel` rule (integer, default 0), changed by a natural spawn condition (`MutationTriggerNaturalEntitySpawningConditionProcedure`) that reads the day time against 120,000 ticks. The description says the mutation grows with the days (Claimed). The 120,000 and what it changes are read; the whole path is not traced (inference).
- Blocks and items: barbed wire, bear traps, a mine, wooden barricades, a blueprint workbench, a butcher's table, a teddy bear; 161 item classes and 12 block classes. The four `minecraft:` block tags and the two `minecraft:` point-of-interest tags (`crafter`, `undead_collector` villager professions) are added with `replace: false`. Measured by reading (tags).
- Explosions: grenades, nuke, atomic mushroom, blast projectile. Whether they destroy blocks is not traced (not checked).

What it does not or cannot do (Measured by reading):
- No infection of tamed or owned mobs (see the top of this file). No conversion of villagers from the infection path, unless the effect is already on them, which no read path does.
- No config file (`ForgeConfigSpec` 0 hits). The only switches are world game rules (`/gamerule`, stored in the world, not in a pack file): `enableInfection` (default `true`), `enableHordes` (true), `enableAncientZombie` (true), `enableZombifiedChicken` (true), `enableLootdrops` (true), `zombieMutationLevel` (0). The pack cannot ship a game rule as a config file.
- No block spread or griefing by infection: the infection changes entities, not blocks. Block changes by explosions are not traced.
- No forced chunk loading (no `ForgeChunkManager` or `TicketType`).
- No spread from a player action: the spawn runs by itself (natural spawn of 101 entries, hordes, structures). The horde trigger item needs a player action; the natural horde spawn does not (read).

Category: mobs (zombie types, hordes, boss) with adventure and worldgen (structures). Claimed by the Modrinth `categories`: `adventure`, `mobs`, `worldgen`; additional `equipment`, `food`. Measured (API).

Where the description and the source disagree:
- Infection chance: description 20 % (armour under 15) and 5 % (over 15); the code has 0.02 and 0.1 on the two armour branches, and I did not resolve which is which.
- "Infection is real, one attack could turn you into a zombie": the attack path turns a player (on death, a zombie spawns); it does not turn tamed mobs.
- "Requires Geckolib": the description links the 1.19.2 and 1.19.4 GeckoLib files first; the 1.20.1 file is the third link (Claimed, listing).
- "Over 80 unique zombies": 106 `Monster` classes, but not all are zombies or unique (inference).
- Licence: Modrinth says All Rights Reserved; `mods.toml` says AFL-3.0.

## Defaults

Shipped settings: none. The mod has no config file (see above), and the pack does not ship a game rule for it.

- Main features are on by default: `enableInfection` (default `true`), `enableHordes` (default `true`), `enableAncientZombie` (default `true`). Measured by reading (`InfectiousModGameRules`, `BooleanValue` default `true`, the `iconst_1` in each).
- Zombie spawn is on by default (biome modifiers with weights; no rule switches them off).
- Key bindings: one mapping, `key.infectious.jetpack_jump` (category `key.categories.movement`), default key code 32, which is the Space key. Measured by reading (`InfectiousModKeyMappings`). Space is the vanilla default of Jump (`key.jump`), so the two defaults share a key. The key rule (`.claude/refs/notes.md`, "Key clashes are not a reason to exclude a mod", 2026-11-26) accepts a clash: a key is rebound, not a defect. A shipped default would go in `config/defaultoptions/keybindings.txt`; the pack ships none for this mapping. Whether the mod has a jetpack item to use the mapping was not checked.

## Dependencies and side

- Required mods, from the Modrinth version dependency list: GeckoLib (`8BmcQJ2H`), `required`. Measured (API).
- From `mods.toml`: GeckoLib is `mandatory=false`, `versionRange="[0,)"`. The jar refs GeckoLib in 354 classes (renderers, `GeoEntity` implementations such as `SporeZombieEntity` and `InfectiousZombieEntity`), so in practice it is needed to load those entity classes (inference from class references, not run). Treat GeckoLib as required (both sources agree in practice).
- GeckoLib installed: `geckolib-forge-1.20.1-4.8.4.jar` (`installed/geckolib/`). In range `[0,)`. Installed: yes. Measured (jar).
- Minecraft `[1.20.1]`: in range. Forge `[47,)`: in range with Forge 47.4.28. Measured by reading.
- Optional or other dependencies: none declared.
- Side: `both`. Modrinth `client_side` `required`, `server_side` `required`, `environment` `client_and_server`. The jar has client renderers and key mappings and server procedures (`net/mcreator/infectious/client` 19 classes, `procedures` 370). No `clientSideOnly` flag in `mods.toml`. Measured (API and jar). Set `side = "both"` if added.

## Conflicts with the installed mods

Mods with the same function (installed):
- Clanging Howl (`clanging-howl`): the infection of animals with no owner check (owner's report). Infectious infects players only, so it does not replace the owner's maids, dogs and dragons: the effect of Clanging Howl is a different mechanic. Not the same function; the question of the owner is settled by the read above.
- Zombie Awareness (`zombie-awareness`, 1.13.1, wandering hordes on in the pack): both spawn zombie hordes. Infectious has its own `zombie_horde` (natural spawn, weight 2, one per group, `enableHordes`). Overlap of function (inference from the registry entries; the rates were not compared).
- Enhanced Celestials 2, Improved Mobs, L2 Hostility, Simple Enemy: not read (see Not checked). Infectious zombies are `Monster` classes, so the modifiers of these mods that select `Monster` or `Enemy` would see them (inference, not checked).
- Guard Villagers (`guard-villagers`, 1.6.19): Guards are not targeted by the mod's goals (`Guard` is `PathfinderMob`). The villagers are (`Villager`). Whether Guard Villagers' villagers are `Villager` subclasses was not checked.
- Options that the installed mods ship: not checked for overlap (Zombie Awareness's own options were not read).

Mixin scan of this jar against `installed-mixins.tsv`:
- The jar has no Mixin (0 files reference `org/spongepowered`, no mixin config): `mixin_scan.py` gives 0 rows.
- `mixin_overlap.py` gives no hard-conflict rows. Hard-conflict rows: 0.
- The index holds rows from 151 installed jars (of 196 installed; `installed-mixins.tsv` distinct jar names minus the header).

Other overlaps:
- Deeper and Darker (sculk content, Otherside, ancient city): no name in Infectious matches a sculk or ancient city structure. Its `ancient_zombie` and `ancient_zombie_boss` are zombies, and `ancient_staff` is an item. Its 23 structures are not ancient city pieces (names read). Deeper and Darker's jar was not read (not checked).
- Vanilla Backport: Infectious registers under `infectious:` only, with `replace: false` tags under `minecraft:`. No ID clash found by reading. Vanilla Backport's jar was not read (not checked).
- Tamed owned mobs: no interaction read, see the top of this file.
- Key Binding Patch, Controlling, Mine Menu: one key (Space, see Defaults), a clash the key rule accepts.

## Issues

- Compatibility: the description links GeckoLib 1.19.2 and 1.19.4 first. The 1.20.1 GeckoLib is the one listed as the third link. Claimed.
- Conflicting: none found in the issue lists (there are none, see below).
- Bugs: no bug list or issue tracker. The Modrinth page points to the Discord. Not read.
- Heavy: 101 natural spawn entries and 1,198 total weight across the biomes; the spore zombie scans entities twice per tick with a sort (Measured by reading). No TPS report found.
- Complicated: the infection is a permanent effect (duration 1,000,000,000 ticks), with random rolls on several paths and a cure that is not fully traced (Measured by reading).
- Game balance: infection is permanent until cured; the description's odds and the code do not match (see Function). Claimed and read.
- Owner's question: the infection does not touch owned mobs (read). No open issue about owned mobs was found, because no issue list exists.

## Checks

Func ✓ (read from bytecode and jar data; not run) · Future ~ (1.20.1 file dated 2025-10-18 on CurseForge, 2026-06-07 on Modrinth; no repository, no tracker; the author says updates continue on CurseForge: claimed) · DL MR+CF ✓ (2026-12-06, both sites) · Build ✓ (`mods.toml` read, hash checked against both sites) · Conf ✓ (0 Mixin rows of this jar; index holds rows from 151 installed jars).

## Not checked

- Not run in the game: no server, no client, no TPS test, no infection test with a maid, a dog or a dragon. All behaviour is from bytecode. The answer about tamed mobs is inference from the read paths.
- Spit and acid projectile paths: the conclusion that they apply nothing to a living target is inference from `instanceof` checks on the projectile parameter; not run.
- The mutation level path: the 120,000-tick constant and its effect were not traced in full.
- The block changes of the explosions (grenade, nuke, atomic mushroom, blast): not traced.
- The Antibiotics removal call: not traced.
- Villager branch of the death path (`f_20530_`): the field name was read, not resolved to a `EntityType` name.
- Interaction with L2 Hostility, Improved Mobs, Simple Enemy, Enhanced Celestials 2, Zombie Awareness rates, Distant Horizons, Embeddium, Oculus: not read (the mods' sources and jars were not compared).
- Guard Villagers: whether its villagers are `Villager` subclasses (for the target goals) was not checked.
- Deeper and Darker and Vanilla Backport: their jars were not read.
- CurseForge comments, the Discord, and the full CurseForge file history for reviews: not readable through the API. A web search found no reviews and no bug reports.
- The licence conflict (All Rights Reserved on Modrinth, AFL-3.0 in `mods.toml`) is not settled; the owner's decision would be needed for a licence reading.
- The jar's client renderers were not run, so the GeckoLib requirement is inferred from class references, not from a load test.
