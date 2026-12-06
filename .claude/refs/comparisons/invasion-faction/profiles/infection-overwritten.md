# Profile: Infection Overwritten (`infection-overwritten`)

Topic: invasion-faction. Written by mod-profiler, 2026-12-06. Facts only; the comparison is the synth run's.

Stopper: none. The file loads on Forge 1.20.1 by its metadata (no Java code, so there is no entrypoint to fail). It is a data-only file: a datapack inside a mod jar, wrapped by the `lowcodefml` loader. It is not an invasion or infection faction in the sense of the candidate list: it is a zombie apocalypse datapack, and it changes vanilla gameplay for every player on the server.

Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/infection-overwritten/` (the jar `infection-overwritten-7.jar`). Evidence files beside it: `infection-overwritten-mixins.tsv` (0 rows), `infection-overwritten-overlap.md` (empty), `scan_installed_data.py` (path scan of the installed jars). Read-only: nothing was run from the jar.

## 1. Identity

- Name: Infection Overwritten (Modrinth project `5znuPLNT`; the jar's `mods.toml` displayName is the same).
- Slug: `infection-overwritten`.
- Kind: a data-only Forge mod (Modrinth `project_type` mod). Its content is a datapack (`data/`, 342 files, 123 `.mcfunction`) plus client assets (`assets/`, 88 files: lang, item models, sounds, textures). It has 0 `.class` files. Also published on Modrinth as a separate datapack (`https://modrinth.com/datapack/infection-overwritten`, same content family; not downloaded).
- Modrinth: https://modrinth.com/mod/infection-overwritten (Measured, API).
- CurseForge: not found by slug (`api.cfwidget.com/minecraft/mc-mods/infection-overwritten` returns nothing). Name search not done. Measured (slug only).
- Repository: none. Modrinth `source_url` and `issues_url` are null, `wiki_url` is null (Measured, API).
- Official site: none found. Claimed (Modrinth): a Discord, https://discord.gg/5yYfkm3wUE (not read).
- Author: Galeboy, the only member (Owner), Measured (API). The jar names the same author.

## 2. Release

Newest Forge-tagged file for Minecraft 1.20.1 (Modrinth, filtered by game version 1.20.1 and loader forge: 9 files, all of 2023):

- Version: `7` (Modrinth name "7+mod Infection Overwritten Mod v1.7"). The newest overall file is v8 (2024-03-22), for 1.20.4 only: not a 1.20.1 candidate.
- File name: `infection-overwritten-7.jar` (2,517,761 bytes).
- Published: 2023-08-27T03:58:19Z. Release type: release. Measured (API).
- Modrinth loaders: fabric, forge, quilt. Game versions: 1.19.4, 1.20, 1.20.1.
- Hash: sha1 `da1c72a9674db007d51bf6f62ef46a9396c2bf59`, sha512 `f0b7b6e625a68b4cb0f6ebf97975b8ce195e1e0ea3c213e38e9cd2c0de0cb239f66eb1929bca8412382fc1dc2dcc022bbfc0b2e87200090839239b6fc8b55e18`. Measured: the downloaded file matches both values of the API.
- Loader and range, read from `META-INF/mods.toml` in the jar (Measured by reading): `modLoader = 'lowcodefml'`, `loaderVersion = '[40,)'`, `license = 'LicenseRef-All-Rights-Reserved'`, `showAsResourcePack = false`, one mod entry `modId = 'mr_infection_overwritten'`, `version = '7'`, `displayName = 'Infection Overwritten'`, `updateJSONURL` the Modrinth update feed. There is no `[[dependencies]]` table, so no Minecraft or Forge range is declared. Forge 47 (FML loader 47) is inside `[40,)`.
- The jar also carries `fabric.mod.json` and `quilt.mod.json` (Fabric and Quilt metadata). Forge ignores them. Measured by reading.
- `pack.mcmeta`: `pack_format` 15 (Measured by reading). Format 15 is the data pack format of Minecraft 1.20 and 1.20.1 (inference from the game's version table, not checked here).
- Loads on Forge 1.20.1: yes by its metadata. Not run in a game (not checked).
- Other file: "Infection Overwritten Datapack v1.7" (a datapack zip, 2023-08-27, 1.19.4/1.20/1.20.1). Not downloaded.

How a Forge 1.20.1 instance loads it (the lowcodefml path):
- FML reads `META-INF/mods.toml`, sees `lowcodefml`, and registers the mod without a Java entrypoint (the Slimeknights low-code guide says this loader is for a jar with no Java classes: https://slimeknights.github.io/docs/guides/lowcode-mod, read with WebFetch, Claimed).
- The `data/` folder is the datapack: `overwrite` (the functions and tags) and `minecraft` (tag overrides of `functions/load.json`, `functions/tick.json`, `damage_type/bypasses_cooldown.json`, `loot_tables/entities/zombie.json`) and `global` (2 advancements). Whether Forge puts a mod's `data/` on the server as a mod data pack that cannot be turned off was NOT read in Forge source (not checked; inference from how True Ending, the other data-only file of the pack, is handled).
- The `assets/` folder is client resources (lang, item models, sounds). It has no effect on the server.

Precedent in the pack: True Ending (`true-ending/tru.e-ending-v1.1.0c.jar`) is the other lowcodefml data-only file of the pack. Correction to the brief: Spawn Animations is NOT lowcodefml (its jar is `javafml` with 18 classes, Measured by reading). The lowcodefml data-only jars of the installed set are True Ending, DeltaForce Melee Pack and Knifes pack from CS2 (both 0 classes), plus the lowcodefml mods rrls and 0Pack2Reload, which do have classes.

## 3. Downloads and future

- Modrinth downloads: 16,609 on 2026-12-06 (Measured, API; the count covers all the project's files, the mod and the datapack, all versions). Followers: 49 (Measured).
- CurseForge: no page found by slug, so no count (Measured, slug only).
- Last release: 2024-03-22 (v8, 1.20.4, mod and datapack). Last 1.20.1 file: 2023-08-27. Modrinth `updated`: 2024-03-22 (Measured, API).
- Last commit: none (no repository).
- Open and recent issues: no issue tracker is linked (`issues_url` null). None read. Not checked.
- Direction stated by the author (Claimed, Modrinth body): "This project is to be updated after the jam is finished. So I plan on adding many new features, like making the game a lot more replay-able". No dated plan was found. The jam was datapack jam 10 (Claimed).
- Maintenance of the 1.20.1 line: none after 2023-08-27 (inference from the file list). The author's later work is 1.20.4 only.
- Licence: `LicenseRef-All-Rights-Reserved` in `mods.toml`, `fabric.mod.json` and `quilt.mod.json` (Measured by reading). No licence grants redistribution. Inference: a `.mrpack` that ships the jar is a copy the licence does not allow in terms the author has stated.

## 4. Function

What it is for (Claimed, Modrinth description): "Transform Minecraft into a Challenging Zombie Apocalypse!" The body says: "DO NOT PUT THIS INTO YOUR SURVIVAL WORLD, when i say 'Overwrite' im not kidding, this replaces vanilla gameplay" and "This datapack is HARD".

Category (Modrinth): game-mechanics, minigame, mobs; additional: equipment.

What the source does (Measured by reading the `.mcfunction` and JSON of the jar; `tick.json` and `load.json` are the entry points):

- Entry points: `minecraft:tick` runs `overwrite:tick` every game tick; `minecraft:load` runs `overwrite:load` on every datapack load (every server start and every `/reload`), which sets all config scores and two game rules (below). Two schedules run `tick_20t` (every 20 ticks) and `tick_100t` (every 100 ticks).
- Zombie improvement (`tick.mcfunction`): every `minecraft:zombie` without the tag `overwrite.registered` (and not `global.ignore`, `smithed.entity`) is turned into an adult, given armour and weapons from random rolls, and some get knockback resistance set to 10 and a follow range set to 35, 60, 75 or 100 (base value, `attribute ... base set`). It also gets abilities by tag: infector (1/5), jumper (1/25), miner (1/25), builder (1/15 and 1/5).
- Infection of players: infector zombies place "goop" every 5 s (`tick_100t`, 1/15 per zombie with no goop within 2 blocks; the placed goop is an `interaction` and an `item_display` entity, not a block). A player standing within 1 block of goop is infected at 1/25 per tick. The timer is 3600, 4800 or 6000 ticks, then `player/convert` kills the player (`damage ... 50000000 overwrite:infection`) and summons a zombie with the player's gear and head. A zombie hit infects at 1/5 (`triggers/hitbyzombie`). Infected players within 3 blocks of an uninfected player infect it at 1/5 per 5 s. Antidote and vaccine items reset the timer. The Modrinth body says a vaccine exists; the vaccine is in `items/vaccine`.
- Zombie spawning near players (`tick_20t`, `player/spawncheck`, `zombie/spawnnear`): in survival only, after the grace period, up to 6 players by difficulty cap, a chance by preset, and a zombie is summoned only if fewer than 30 zombies are within 43 blocks and no player is within 20 blocks of the spawn marker. No chunk is forced loaded (no `forceload` in the jar, Measured by reading).
- Animal replacement (`tick_100t`, the switch `*animalreplacements`): every entity of the tag `#overwrite:replaceable` (24 types: bat, camel, cave_spider, chicken, cow, creeper, donkey, fox, frog, goat, horse, llama, mooshroom, mule, parrot, pig, polar_bear, sheep, skeleton, skeleton_horse, spider, stray, tadpole, witch) is handled by `spawn/unregistered`: `summon zombie ~ ~ ~`, then `tp @s ~ ~-256 ~` and `kill @s`. The original is killed with no drop, so its saddle, chest, armour and name are lost. There is NO owner or tame check (`execute as @e[type=#...replaceable, tag=!global.ignore.kill, tag=!global.ignore, tag=!smithed.entity]`). The exclusion is by tag only: an entity with `global.ignore`, `global.ignore.kill` or `smithed.entity` is skipped (Measured by reading; no installed mod is known to set these tags; not checked).
- Mobs NOT in the replaceable tag (so not replaced): wolf, cat, villager, iron_golem, snow_golem, allay, and every mod mob. Touhou Little Maid maids, Doggy Talents dogs, Ice and Fire dragons and hippogryphs, Guard Villagers guards are not in the tag and are not replaced by this file (Measured by reading the tag; their own class names are not checked). Tamed horses, donkeys, mules, llamas and parrots ARE in the tag and are replaced whether or not they have an owner (Measured by reading).
- Miner zombies (`zombie/abilities/mine`, every 20 ticks, 1/45, when a player is within 50 blocks): `fill ... air destroy` on the two blocks in front of the zombie, except bedrock, obsidian, reinforced deepslate, barrier and iron bars. This breaks player blocks and drops their items (no claim check). Builder zombies (`tick`, `build`): `fill ... dirt replace` on air blocks near players (replace air only).
- Gear and items: pistol, shotgun, AK-47, sniper, grenades; the items are `warped_fungus_on_a_stick` and `command_block` with `CustomModelData` 629001 to 629011; a tactical knife, medkit, bandaid, scanner, vaccine, antidote, signal flare, crowbar (lockbox: barrel with a loot table). Not checked: structure files (only worldgen biome tags `helicopter`, `hospital`, `house` were seen).
- Game rules set on load: `doMobSpawning false` (vanilla natural mob spawning off, for the whole server), `naturalRegeneration false`. `keepInventory` is read into a score, not set.
- Player movement (`tick`, `player/main`, every tick for every player): `generic.movement_speed` base set to 0.1, or 0 for a sniper while sneaking. A base set overrides any base change made by another mod (inference from the attribute rule; not checked on installed mods).
- Config: no Forge config and no file in `config/`. Settings are scoreboard values `*...` in `overwrite.config`, set by `load` on every start and changed by `/function overwrite:config/presets/<name>` and `/function overwrite:config/settings/<setting>/<value>` (the command is run by a player or operator; the permission was not checked). A setting changed in game is lost at the next server start, because `load` writes the defaults again (Measured by reading).
- Infection cannot be cured by a config file: there is no infection switch in the file.

What it does not do or cannot do (Measured by reading): no Java code; no owner check on any mob; no exclusion list the server admin can edit (the entity tag is inside the jar: a datapack in the world could override it, not checked); no protection check for blocks (no claim or team check); no `forceload`; no change to the Forge config or to `options.txt`.

How it works: a datapack with about 120 functions, per-tick entity selectors and a scoreboard config. Server-side logic. The client side only has the item models and sounds.

Description versus source (where they disagree):
- "AnimalReplacement - Replaces most vanilla mobs with zombies" (Claimed, Modrinth body): the source replaces 24 listed types and kills the mob (not "most"; wolves, cats, villagers, golems and all mod mobs are not in the list).
- The text says the grace period is "1 minute" (`set_1minute.mcfunction` prints "1 minutes"). The spawn check compares `custom:play_time` with 2400 ticks at the default setting (`player/spawncheck`). Play time is counted in ticks, so the grace is 2400 ticks, which is 2 minutes (inference from the stat unit, not checked in game).
- The body says the vaccine and antidote are items with a timer. The source matches (Measured by reading).

Category: a zombie apocalypse datapack (Modrinth: game-mechanics, mobs, minigame).

## 5. Defaults

Values the server gets on the first load of the datapack (`load.mcfunction`, Measured by reading):

| Setting (score) | Default | What it does |
|---|---|---|
| `*graceperiod` | 1 | grace of 2400 play-time ticks before spawns (see above) |
| `*zombiespawnchance` | 2 | a 15 percent roll per check (`player/spawnchance`) |
| `*customzombiespawning` | 1 | ON: zombies spawn near players |
| `*difficultyscaling` | 1 | ON: more players, more spawn checks |
| `*difficultycap` | 2 | up to 4 players per check |
| `*animalreplacements` | 1 | ON: the animal replacement of the tag runs |
| `*vaccination` | 1 | ON: vaccine item works |
| `*friendlyfire` | 1 | ON: read by the gun functions |
| `*timecounter` | 1 | ON |
| `*dreadsounds` | 1 | ON |
| `gamerule doMobSpawning` | false | set on each load |
| `gamerule naturalRegeneration` | false | set on each load |

Main feature on by default: yes. The zombie apocalypse (zombie spawns, infection, zombie improvements) and the animal replacement are both on at the default setting, and the default is restored on each server start. The presets `easy`, `baby` and `nozombies` set the animal replacement to 0; `normal`, `hard` and `impossible` set it to 1.

Key bindings: none. The jar has no key mapping (no code, and no `keybindings` file). Nothing to check against the key rule in `.claude/refs/notes.md` (Key defaults rule, read 2026-12-06).

## 6. Dependencies and side

- Required mods: none declared (no `[[dependencies]]` in `mods.toml`; no `depends` in `fabric.mod.json`; Measured by reading). Forge: `[40,)` (in range for Forge 47.4.28). Minecraft: not declared.
- Optional mods: none declared. Modrinth lists none.
- Installed-jar check: none needed.
- Side, from the jar (Measured by reading): server logic in the datapack; client resources only (lang, item models, sounds, textures). Modrinth: `client_side` optional, `server_side` required, `environment` server_only and unknown (Measured, API). Recommended side in the pack, if added: `both` (inference: the client does not need the file to play; without it the custom items show as vanilla items).
- Mixin and Java: none (0 classes).

## 7. Conflicts with the installed mods

Mods with the same function (installed, by the name of the pack's index; the conflict is what the source shows):
- Clanging Howl (`clanging-howl`): zombie-type infection of animals; the brief says it has no owner check. Both replace animals and tamed mobs. This file's replacement list (horse, donkey, mule, llama, parrot) does not include the brief's pillar mobs; Clanging Howl's list is not read here.
- Zombie Awareness (`zombie-awareness`), L2 Hostility (`l2hostility`), Enhanced Celestials 2, Improved Mobs, TACZ Sound Attracts Zombies (`tacz-sound-attracts-zombies`): they spawn and change zombies. This file changes every `minecraft:zombie` that has no `overwrite.registered` tag, so it also changes zombies these mods spawn (inference from the entity type check; not read in their code). It sets their base attributes and adds armour, so it can cancel L2 Hostility or Improved Mobs gear, and changes adult and baby state (inference).
- True Ending (`true-ending`): the same loader family and the same datapack paths (the tags below). Spawn Animations (`spawn-animations`) also has `functions/load.json` and `tick.json` tags.

Options the installed mods already ship: none of this file's settings is a Forge config. The pack ships no config for it (not installed). `.claude/refs/settings.md` was not read for this profile.

Mixin scan (Measured by reading):
- `mixin_scan.py` on this jar: 0 rows from 0 jars (0 `.class` files).
- `mixin_overlap.py` against `installed-mixins.tsv`: 0 candidate rows, so 0 hard conflicts (the same Redirect or ModifyConstant call, or an Overwrite on a hooked method).
- The index holds 151 installed jars with Mixin rows (of 196 installed jars; the other 45 have none).

Data-path overlaps with the installed jars (Measured by reading: all 196 installed jars were checked for the paths of this file; exact paths only):

| Path | Installed jars with the same path | Effect |
|---|---|---|
| `data/minecraft/tags/functions/load.json` | spawn-animations, true-ending, veinminer | tags merge by default (no `replace`); no overwrite (inference from the vanilla tag rule) |
| `data/minecraft/tags/functions/tick.json` | spawn-animations, true-ending, veinminer | same |
| `data/minecraft/tags/damage_type/bypasses_cooldown.json` | l2complements, l2hostility, l_enders-cataclysm, mekanism, true-ending | same (tag merge) |
| `assets/minecraft/sounds.json` | true-ending, vanillabackport | no sound-event key in common (10 candidate keys, Measured) |
| `assets/minecraft/lang/en_us.json` | debug-keybind, vanillabackport | no lang key in common (8 candidate keys, Measured) |

No hit for `data/minecraft/loot_tables/entities/zombie.json`, for `data/overwrite/` or `data/global/` in any installed jar, or for the item model paths (`assets/minecraft/models/item/*`, the 30 files of this jar). Deeper and Darker (`deeperdarker`) has no path in common: no overlap with sculk content, Otherside or ancient cities through paths (Measured). Vanilla Backport has the two overlaps in the table.

Resource packs in the pack (`modpacks/ohm/resourcepacks/`) were not scanned: their zips are not in `installed/`. This file's item models override vanilla `iron_sword`, `command_block`, `firework_rocket`, `string` and `warped_fungus_on_a_stick` (inference from the file names; the overrides are for `custom_model_data` only). A resource pack that ships these vanilla model paths changes the look of those items (not checked).

Gameplay conflicts with the installed mods (from the source, inference where marked):
- Tamed horses, donkeys, mules, llamas and parrots are killed and replaced by zombies whatever their owner, with their inventory and saddle lost (Measured by reading). The pack's maids, dogs, dragons, hippogryphs and guards are not in the tag (Measured by reading the tag).
- With the default settings, `doMobSpawning false` stops the vanilla natural spawn of every mob on the server (Measured by reading). Mods that spawn their own mobs may not follow the game rule (not checked).
- Wild mobs of the 24 types are replaced, so the L2 Hostility levels or the Zombie Awareness and Enhanced Celestials 2 enemies of those types are replaced too (inference; not checked).
- The miner and builder zombies break and place blocks near players with no protection check. Create contraptions, Mekanism machines and AE2 networks near a zombie can be broken or buried (inference from `fill ... destroy` and `fill ... replace`; the pack's bases were not checked).
- Player base movement speed is set to 0.1 every tick (inference: a mod that changes the base speed is overridden).

## 8. Issues

No issue tracker, no repository and no reviews were read (not checked). The negative points are the author's (Claimed, Modrinth body) and the source:

- Compatibility: the author says "DO NOT PUT THIS INTO YOUR SURVIVAL WORLD ... this replaces vanilla gameplay" (Modrinth body). Claimed.
- Game balance: "This datapack is HARD. I recommend playing on easy mode" (Modrinth body). Claimed. The default settings are on (section 5).
- Heavy: the tick functions run every tick over players and all unregistered zombies, and every 5 s over every entity of the 24 replaceable types and every zombie (`tick_100t`). Not measured (no TPS run).
- Complicated: the player-facing config is a set of `/function` commands whose values are lost on each server start (`load`). Measured by reading.
- Bugs: none reported (no tracker). Inference from source: the grace text ("1 minutes", 1 minute) and the 2400-tick check differ (section 4).
- Conflicting: the animal replacement has no owner check (section 4; the brief's case).
- The 1.20.1 line has no update since 2023-08-27 (Measured by dates).

## 9. Checks

Func ✓ (all 123 `.mcfunction` and the tags read by `grep` and `unzip`; the systematic reads are in section 4) · Future ~ (Modrinth dates and body only; no repository, no tracker) · DL ~ (MR only: 16,609; CurseForge not found by slug) · Build ✓ (jar read: `mods.toml`, hashes match the API; not run in a game) · Conf ✓ (Mixin: 0 rows from this jar against 151 installed jars with rows; data paths: 196 installed jars scanned).

## 10. Not checked

- Forge's load of a mod's `data/` folder (whether it is a mod data pack that cannot be disabled): not read in Forge source (no clone, the Forge 1.20.1 source was not downloaded). The lowcodefml rule comes from a third-party guide (WebFetch; the guide names no Forge version).
- No run in Minecraft or Forge: the load, the commands, the animal replacement and the infection were not seen in play.
- CurseForge: searched by slug only; no name search.
- Discord and the author's cash link: not read.
- The separate datapack file of 1.20.1 (`Infection Overwritten Datapack v1.7`): not downloaded.
- Structure files (structure placement and loot) and the biome tags: not read beyond the file names.
- Resource packs of the pack (`modpacks/ohm/resourcepacks/`): not scanned (their zips are not in `installed/`).
- Owner and tame checks of the mods of the pack (Touhou Little Maid, Doggy Talents Next, Ice and Fire, Guard Villagers): their classes and entity names were not read; the replace list was compared by name only.
- How Zombie Awareness, L2 Hostility, Enhanced Celestials 2 and Improved Mobs change the zombies they spawn: not read.
- Server cost: no TPS, tick time or entity-count measurement; the cost in section 4 is from the functions only.
- Redistribution in a modpack: the licence is "all rights reserved" with no grant (Measured); the legal reading was not checked.
- The grace unit (2400 ticks = 2 minutes) assumes play time is in ticks (inference).
