# Profile: The Hordes (`the-hordes`)

Topic: invasion-faction. Profiled 2026-12-06 by mod-profiler. Facts only; the comparison is for `synth`.
Work dir: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/the-hordes/` (jars `jar-mr/`, source clone `src/` at branch 1.20, `mr/`, `cf/`, `overlap.md`, `cand-mixins.tsv`, `atlas/`).

Stopper: none for Forge 1.20.1. The jar is a Forge 1.20.1 build, but it declares a mandatory dependency on Atlas Lib `[1.1.12,)`, which is not installed. Forge will not load it without Atlas Lib. The profile continues with Atlas Lib as a required add.

Key labels used: Measured (API or tool output), Measured by reading (jar or source read by me), Claimed (listing or author text), inference, not checked.

## 1. Identity

- Name: The Hordes. Slug: `the-hordes`. Kind: mod (Forge 1.20.1 build; see section 2).
- Modrinth: https://modrinth.com/mod/the-hordes (project id `O3HDffUR`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/the-hordes (id 485779). Measured (cfwidget).
- Repository: https://github.com/SmileycorpMC/The-Hordes (default branch `1.20`, LGPL-2.1-only). Measured (clone, `git ls-remote`, Modrinth `source_url`).
- Official site: none listed on Modrinth or CurseForge. Not found.
- Wiki: GitHub Wiki https://github.com/SmileycorpMC/The-Hordes/wiki (Modrinth `wiki_url`; Claimed, not opened). Datapack guide page named in the Modrinth body: https://github.com/SmileycorpMC/The-Hordes/wiki/Datapack-Support-The-Hordes-version-1.2.0 (Claimed).
- Licence: LGPL-2.1-only (Modrinth `license`). CurseForge licence field is empty. Measured (API).
- Authors: Smileycorp (CurseForge owner; jar `authors`). Measured by reading.

## 2. Release

Newest 1.20.1 Forge file:

- Modrinth version `1.20.1-1.6.3g` (version number), file `The-Hordes-1.20.1-1.6.3i-all.jar`, version id `WMyMpstF`, published 2026-09-09T10:06:39Z, release, loaders `["forge"]` only, size 619598, SHA-1 `cb28f5be21577618c05cef203b1eb06ecddb3cb1`. The downloaded file's SHA-1 matches the API. Measured.
- CurseForge file id 8843034, `The-Hordes-1.20.1-1.6.3i.jar`, uploaded 2026-09-09T10:05:17Z, release, size 619598, tagged Client, Forge, NeoForge, Server. Measured (cfwidget). The CDN download failed (`AccessDenied` XML), so the CurseForge file's hash is not checked. The equal size suggests the same file (inference).
- Name mismatch: the file is named 1.6.3i, the Modrinth version number says 1.6.3g, and the jar's own `mods.toml` says `version="1.6.3g"`. The 1.6.3h file (2026-09-05) and 1.6.3g file (2026-07-28) are older. Measured.

Loader and range as `mods.toml` reads in the jar (Measured by reading, `META-INF/mods.toml`):

- `modLoader="javafml"`, `loaderVersion="[34,)"` (Forge 47.4.28 satisfies it).
- `[[mods]] modId="hordes"`, `displayName="The Hordes"`.
- Dependencies: one entry, `atlaslib`, `mandatory=true`, `versionRange="[1.1.12,)"`, `side="BOTH"`. The jar has no `forge` or `minecraft` dependency block. The source's `gradle.properties` sets `minecraft_version_range=[1.20,1.21)` and `forge_version_range=[46,)`; the built jar does not carry them (Measured by reading).

Other ship contents (Measured by reading):

- Mixin config `hordes.mixin.json`, `refmap` present, `compatibilityLevel JAVA_17`, `required: true`. Client mixins: `MixinLevelRenderer`, `MixinLivingEntityRenderer`, `MixinVillagerProfessionLayer`. Server: `MixinServerLevel`. Common: 22 mixins (`MixinMob`, `MixinLivingEntity`, `MixinEntity`, `MixinZombie`, `MixinZombieHorse`, `MixinAbstractHorse`, `MixinPillager`, `MixinVindicator`, `MixinEvoker`, `MixinRavager`, `MixinVex`, `MixinWitch`, and others).
- Nested jar `META-INF/jarjar/mixinextras-forge-0.3.5.jar` (MixinExtras). Measured by reading.
- Data: `data/hordes/infection/*.json`, `data/hordes/horde_data/*`, `data/hordes/damage_type/infection.json`, `data/hordes/tags/items/infection_cures.json`, `config_defaults/` (copied to the config folder by the mod), `hordes-info.json` (`mod_version 1.6.3f`, `data_version 12`).
- Source match: the jar holds 168 top-level classes, the clone (branch `1.20`, HEAD `2f40995`, 2026-11-10) holds 168 Java files, and the names match one to one. Byte-level identity is not checked, and the clone is 2 months newer than the jar (inference: the same code base, possibly with later commits).

Does it load on Forge 1.20.1: the file is a Forge 1.20.1 build (Measured by reading). It loads only with Atlas Lib present (mandatory dependency); Atlas Lib is not installed (Measured: `installed/` and `modpacks/ohm/mods/` have no atlas-lib). Not run.

Modrinth dependency pin (Measured, API): the 1.6.3i version (`WMyMpstF`) pins Atlas Lib to version id `UekJfJ7l`. That id is `Atlas-Lib-1.12.2-1.1.11.jar` (a 1.12.2 file, sha1 `6d707db...`). The 1.6.3g file (`I9yazwYL`) and the Atlas Lib 1.20.1 file (`PKJi0BrP`) are the 1.20.1 ones. A launcher that follows the Modrinth pin would fetch the wrong Atlas Lib. Not tested in a launcher.

## 3. Downloads and future

- Modrinth downloads: 1,657,217 total, followers 366 (Measured, API, 2026-12-06).
- CurseForge downloads: 22,739,121 total (Measured, cfwidget, 2026-12-06). The `monthly` field reads 0 (cfwidget): not used.
- Last release (any loader): 1.21.1-1.6.3f, 2026-09-09T21:32Z (Modrinth `updated` 2026-09-09). Newest 1.20.1: 2026-09-09 (above). The 1.20.1 line has no release after 2026-09-09.
- Last commit: 2026-11-10T20:31:30Z, `2f40995` "remove unnecessary cast" (branch `1.20`, the default). Measured (clone).
- Open issues: 91 (repository issues page, read 2026-12-06). Closed: 155 (closed filter). The keyword search for tamed, owner, horse, villager, pet, dog, lag, TPS and performance gave 57 results; I read the first page (25) only. The records brief says "81 open of 175 listed": that count is older; the tracker now shows 91 open.
- Recent open issues that matter here (see section 8): #280 (2026-11-17), #279 (2026-11-12), #276 (2026-10-21).
- Direction (Claimed, Modrinth body): Forge support for 1.20.1 is kept; "This mod will only support Neoforge instead of forge in 1.21+"; datapack config from 1.2.0; custom zombie textures for other mods' mobs from 1.3.0. No roadmap found.

## 4. Function

Category (CurseForge): Adventure and RPG, Mobs. Description (Modrinth, Claimed): "Adds monster hordes invasions and zombie infection."

Two systems (Measured by reading, source branch `1.20` and config defaults):

**Horde invasions.** On scheduled nights a wave of mobs spawns near each player and tracks that player. Default schedule: start at `hordeStartTime` 18000 (midnight), every `hordeSpawnDays` 10 days, duration 6000 ticks, a wave every 1000 ticks, 25 mobs (`spawnAmount`), multiplied by 1.05 for each natural event, capped at 160 horde mobs at once (`hordeSpawnMax`), spawned within 75 blocks (`hordeSpawnDistance`). Spawn tables are datapack JSON (`horde_data/tables/*.json`, default: zombies, zombie horses, husks, drowned, zoglins, zombified piglins, skeleton and illager tables). Horde mobs get a `NearestAttackableTargetGoal` for `Player` (`HordeEvent.java`, `HordeEventHandler.update`). Their vanilla targets are unchanged. Horde waves do not target dogs, maids, dragons or guards: no code in the mod adds such a target (Measured by reading).

**Zombie infection.** Mobs whose type is in `infection_entities.json` infect what they hit (Measured by reading `InfectionEventHandler.onDamage` and `InfectionData.tryToInfect`). The infecting types, with chance: zombie 0.75, zombie villager 0.75, husk 0.8, drowned 0.7, zombie horse 0.7, zombified piglin 0.7, zoglin 0.5, and the mod's zombie player types. Natural zombies that spawn without any horde infect too: the list is by type, not by spawn source. The victim must be in `infection_conversions.json`: villager, horse, piglin, piglin brute, hoglin, wandering trader, pillager, vindicator, evoker, illusioner, witch. Players are infected too (`infectPlayers` true). An infected entity gets the `infected` effect (4 stages, `ticksForEffectStage` 6000 ticks each, slowness and hunger, a green screen tint for players). After the last stage it dies with infection damage, and `onInfectDeath` calls `convertEntity`, which turns it into the zombie type of the table (villager into zombie villager, horse into zombie horse). A dead player becomes a zombie player (`infectionSpawnsZombiePlayers` true). Cures: items of tag `hordes:infection_cures` (golden apple, enchanted golden apple by default); right click on the mob with a cure (`MixinMob.checkAndHandleImportantInteractions`) or eat a cure (`onItemStackConsume`). Enchanted golden apple also gives an immunity effect of 150 s (`immunity_items.json`).

**Other behaviour (defaults, Measured by reading the config spec):** zombies do not burn in sunlight (`zombiesBurn` false); zombie horses are hostile (`aggressiveZombieHorses` true); unmounted horses flee zombies (`zombiesScareHorses` true, `HorseFleeGoal`); illagers and piglins hunt infecting mobs (`illagersHuntZombies`, `piglinsHuntZombies` true; their targets are `InfectionData::canCauseInfection`, i.e. zombies, not owned animals); zombies can be aggro to conversion-table mobs (`infectionEntitiesAggroConversions` true: an infecting mob targets a table mob within the goal's range).

**Owner check (the owner's question 1), read from the source:**

- `InfectionData.canBeInfected(entity)` returns `true` only for `Player` (if `infectPlayers`) and for `Mob`s whose type is a key of `infection_conversions.json`. There is no owner check, no `OwnableEntity` or `TamableAnimal` test before infection, no config blacklist and no entity type tag. Measured by reading.
- `OwnableEntity` appears once in the source: `InfectionEventHandler.onDeath` sends the owner a chat message ("zombified") when an owned entity dies of infection. It does not stop the death or the conversion. Measured by reading.
- Consequence by entity:
  - Dogs (`doggytalents:dog`), Touhou Little Maid maids, Ice and Fire dragons and hippogryphs, Guard Villagers' guards: not in the table, so they are never infected, never converted and never killed by infection. Measured by reading (the rule is by type, so this holds for any class). Their own class hierarchy was not read.
  - Tamed horses (`minecraft:horse`, an owned `AbstractHorse`): in the table. A zombie hit infects them, and infection death converts them into a zombie horse. The conversion is not blocked by ownership. It calls `convertTo(…, true)`, which keeps the equipment; whether the saddle, inventory, owner UUID or tame flag survive was not checked.
  - Villagers (not owned by a player): converted, as before. Witch, pillager, vindicator and the others: converted.
- Cure for an infected tamed horse: right click with a golden apple (`MixinMob`), a player action. Measured by reading.
- Ice and Fire, Doggy Talents, Touhou Little Maid and Guard Villagers are not named anywhere in the mod (grep of the 1.20 source: no match).

**World effects (the owner's question 2):**

- Block changes: none in the mod's own code. No `setBlock`, `destroyBlock`, `breakBlock`, `explode` or block placement was found in the 1.20 source (Measured by reading). Vanilla zombies still break doors on hard difficulty (vanilla behaviour, not read).
- Chunk loading: none found (no `ForcedChunk`, `TicketType`, `addRegionTicket` or `setChunkForced` in the source). Measured by reading.
- Start: the infection starts by itself: any zombie of an infecting type hits a table mob in the world, no player action needed. The horde waves start by the clock of each player (`hordeEventByPlayerTime` true: playtime, not world time) and only on the nights set above (`spawnFirstDay` false).
- Limits and switches (defaults): `enableHordeEvent` true, `hordesCommandOnly` false (natural waves on), `hordeSpawnDays` 10, `spawnAmount` 25, `hordeSpawnMax` 160, `hordeSpawnDistance` 75, `pauseEventServer` true, `hordePreventsOtherPlayersSleeping` true, `canSleepDuringHorde` false; infection: `enableMobInfection` true, `infectPlayers` true, `infectionEntitiesAggroConversions` true, `infectionSpawnsZombiePlayers` true, `zombieVillagersCanBeCured` false. Config file names were not read (the ConfigValue define names were read).

**Server cost (the owner's question 3):**

- Per tick (Measured by reading): `playerTick` runs for every server player (playtime, one horde lookup); `LivingTickEvent` runs for every living entity and returns early for non-horde mobs after a capability lookup (`HordeSpawn.getHordePlayer`); an active horde runs `horde.update(player)` each tick with pathing every `hordePathingInterval` 10 ticks; a horde holds at most 160 entities.
- Known TPS reports: #189 "1.20.1 TPS Fix" (open, 2024-11-30, reporter describes a small constant TPS effect, no numbers, no maintainer reply). #211 infection visuals FPS drop (open; the maintainer says the tint is the cause and was fixed in 1.5.4c). No measurement was made.
- The `FleeEntityGoal` box (issue #280, read in source): `new AABB(x-r, y-r, z-r, x+r, z+r, z+r)` uses `z` for the top `y` and `maxZ`. The box is `r` blocks tall around `z+r` in y. For entities far from z = 0 the box is thousands of blocks tall. The goal is used by illagers, witches and evokers that flee infecting mobs (`MixinPillager`, `MixinEvoker`, `MixinWitch`). Effect on TPS: not measured (inference: the search covers a larger volume).
- L2 Hostility: its level hook is `MobSpawnEvent.FinalizeSpawn` (`CapabilityEvents.onEntitySpawn` to `initMob`; read in `l2hostility-2.5.19.jar`). Horde mobs get `finalizeSpawn(..., MobSpawnType.EVENT, ...)` called directly (`HordeEvent.java:205`). Whether Forge posts `FinalizeSpawn` on that call was not read in Forge (not in the pack). So "every Enemy mob gets a level" is not confirmed for horde mobs (not checked). For infection conversions (`convertTo`), no `FinalizeSpawn` is posted by the mod.
- Improved Mobs, Simple Enemy, Distant Horizons: no shared Mixin hook by name (section 7). Their behaviour toward horde mobs was not read.
- Zombie Awareness (`wanderingHordes` true in `config/zombieawareness/Features.toml`): both mods spawn groups of zombies at night. The overlap is in function, not in code (no shared Mixin).
- Enhanced Celestials 2: blood moons (`notes.md`). The shared `renderSky` hook is client-side only. The blood-moon spawn change was not read against Hordes.
- Embeddium, Oculus: the candidate's client hook on `LevelRenderer.renderSky` (`getMoonPhase` inject) is shared with them (non-hard).
- Client visuals: horde-night sky and moon tint (`hordeEventTintsSky` true), infection screen tint (`playerInfectionVisuals` true, the post shader `infected_stage_4.json`), a sound on wave spawn (`hordeSpawnSound` true), the notify mode (`eventNotifyMode` 2, action bar). Interaction with Oculus shader packs was not tested.

**Function and description (the owner's list, section 4 of the brief):** the description and the body agree with the source on invasion, infection, cure, zombie players, hostile zombie horses, sunlight and villagers. The body says cures "can be configured to be any item which can be consumed"; the source reads a tag `hordes:infection_cures` (datapack), so a change means a datapack, not a config. Measured by reading.

## 5. Defaults

Shipped in the pack: no Hordes config or datapack file (`modpacks/ohm/config/` and `defaultconfigs/` have none, Measured). The mod runs on its own defaults:

- Horde waves: on (`enableHordeEvent` true, natural spawns on). Schedule and sizes as in section 4.
- Infection: on (`enableMobInfection` true, players and table mobs infectable).
- Zombie horses hostile; zombies do not burn; villagers cannot be cured (vanilla curing off).
- Client: sky tint, infection visuals and wave sound on.

Key bindings: the mod defines no `KeyMapping` (no `KeyMapping`, `registerKey` or `InputConstants` in the source). No default key to check against the key rule in `.claude/refs/notes.md`. Measured by reading.

## 6. Dependencies and side

| Dependency | Kind | Range (jar) | Installed? | In range? |
|---|---|---|---|---|
| Atlas Lib (`atlaslib`, Modrinth `atlas-lib` `G6VHtQr4`) | required (mandatory in `mods.toml`) | `[1.1.12,)`, `side="BOTH"` | no | the 1.20.1 build is `1.20.1-1.1.12` (Modrinth `PKJi0BrP`, sha1 `17534bfd…`, 2024-04-11, forge and neoforge); it satisfies the range |
| JEI (`jei`) | optional (Modrinth only; not in `mods.toml`) | none | yes (`jei.pw.toml`) | n/a (the infection cure page is in `infection/jei/`; loads with JEI, inference) |
| Game Stages (`game-stages`) | optional (Modrinth only) | none | no | not needed |

Atlas Lib 1.20.1-1.1.12 `mods.toml` (Measured by reading the Modrinth jar): `loaderVersion="[46,)"`, `modId="atlaslib"`, version 1.1.12, no `[[dependencies]]` block (so it needs nothing else), no `side` key (so `BOTH` by default, inference). Its Modrinth file SHA-1 `17534bfd6878afc2da5d990fe6fc348b2606530c` (Measured). Atlas Lib's own jar is not an installed mod; Atlas Lib is used by Hordes (`net.smileycorp.atlas.api.util.DirectionUtils` in the infection handler, Measured by reading).

Side: `both`. The Modrinth environment is `client_and_server` (Measured, API); the jar has a `client` package and client Mixins. The metafile would be `side = "both"`. Atlas Lib: `both`.

## 7. Conflicts with the installed mods

Same function or overlap (Measured by reading the source against the pack):

- Clanging Howl (installed): both infect animals. Clanging Howl's infection tests `instanceof Animal` (owner's note, its jar), which covers the owned dogs, maids and dragons (all `TamableAnimal`s). Hordes converts only its table (horses, villagers and others) and never a dog, maid or dragon. Two infection systems in one pack: the owner must decide which infects what. The conversions are not checked against Clanging Howl's code in this profile.
- Zombie Awareness (installed, `wanderingHordes = true`): both make zombie groups at night, by different rules. Hordes' waves are scheduled per player; Zombie Awareness' wandering hordes move to random points near players (notes.md, settings.md). Function overlap, no shared hook.
- Enhanced Celestials 2 (installed): blood moons. Its monster spawn cap and forced surface spawning are not in Hordes. Function overlap only (notes.md:183 records it as an overlap, Measured in `notes.md`, not re-measured here).
- L2 Hostility (installed, 2.5.19): the level hook is `FinalizeSpawn`; Hordes' direct `finalizeSpawn` call may or may not post it (not checked). L2 Hostility's Enemy level on horde mobs: not checked.
- Improved Mobs, Simple Enemy, Distant Horizons: no shared Mixin hook by name (scan, below). Behaviour not read.
- Deeper and Darker: no shared Mixin hook. Content: Hordes ships no blocks, biomes or sculk content (the data holds one biome tag `husk_player_spawn_biomes`, the damage type `infection`, and entity types). No content overlap found (Measured by reading the data folder).
- Vanilla Backport (installed): six non-hard shared hooks (see the scan below).
- Options the installed mods already ship: none of the Hordes options is a duplicate of a pack option. `zombiesBurn` and the sunlight rules are not a pack setting (not in `.claude/refs/settings.md`). Checked by searching `settings.md`: no `hordes` section.

Mixin scan (Measured): `mixin_scan.py` read the Hordes jar (the `-all` build, with its nested MixinExtras): 71 injector rows from 1 jar (72 rows with the header). The overlap script `mixin_overlap.py` compared them with `installed-mixins.tsv` (11,278 injector rows from 151 of the 196 installed jars; 196 installed jars have metafiles, and 151 of them have injectors). Result: 37 shared method pairs, 0 hard conflicts (no `@Redirect` or `@ModifyConstant` on a method another mod hooks, and no `@Overwrite` on a method another mod hooks). Shared, not hard (names as written):

| Target class | Method | Hordes hook | Installed mods on the same method |
|---|---|---|---|
| Entity | remove | Inject | harium |
| LevelRenderer | renderSky | Inject (`getMoonPhase`) | botania, clanging-howl, embeddium, enhanced-celestials-2-core (3 hooks), oculus |
| LivingEntity | addAdditionalSaveData | Inject | irons-spells-n-spellbooks, vanillabackport |
| LivingEntity | readAdditionalSaveData | Inject | irons-spells-n-spellbooks, vanillabackport |
| LivingEntityRenderer | getRenderType | WrapOperation | punchymoves, vanillabackport |
| Mob | canBeLeashed | Inject | vanillabackport |
| ServerLevel | tick | Inject | ad-astra, clanging-howl, immersive-optimization, leaves-be-gone |
| ServerPlayer | addAdditionalSaveData | Inject | vanillabackport |
| Zoglin | isTargetable | Inject | ad-astra |
| ZombieHorse | createAttributes | Inject | vanillabackport |

Notes on the table: `Mob.convertTo` (the hook that copies horde data during infection conversion) is not shared by any installed mod. Names are compared as written; Mojmap and SRG spellings of one method are not matched. The `renderSky` hook is client-side and only tints the sky on horde nights.

Resource packs and shader packs: not applicable (a mod).

## 8. Issues

Negative points from the tracker (read 2026-12-06; first page of open issues, 25 of 91, and the closed list). Each cited by number. Headings only where they apply.

- Compatibility:
  - #240 (open, 2026-02-16): Hordes 1.5.4c breaks texture rendering of Vampirism's Advanced Vampire (Vampirism 1.10.13). No reply.
  - #275 (open, 2026-10-17): "Sophisticated backpacks and the Hordes had an unexpected bug" (text not read beyond the title).
  - #260 (closed, 2026-06-25, by the reporter): Sophisticated Backpacks crash on a villager conversion returning null. No maintainer answer; the reporter says the cause was something else.
  - #274 (closed, 2026-10-16, Tiny Foes): crash at startup on 1.20.1; the maintainer says it is Tiny Foes' witch Mixin and "can't be fixed on their end".
  - #250 (closed, 2026-05-25): 1.21.1 NeoForge crash when a zombie kills a villager.
- Conflicting: no conflict with an installed mod in the tracker beyond #240, #260, #274 and #275 above.
- Bugs:
  - #276 (open, 2026-10-21, Forge 47.4.10, Hordes 1.6.3i): NPE in `HordeEvent.registerEntity` when a horde-spawned mob converts while its owner is offline. The `WrapOperation` branch of `MixinMob` has no null check. This is the convert path (horde mobs, not owned pets). Verified by source (`MixinMob.hordes$convertTo$create` has no null check on the player lookup). Relevant because the mod converts mobs.
  - #279 (open, 2026-11-12, 1.5.4): NPE in `HordeEventHandler.update`, and division by zero when `hordeSpawnDays` is 0.
  - #280 (open, 2026-11-17): `FleeEntityGoal` AABB uses `getZ()` for max Y (verified in source).
  - #263 (open, 2026-07-26, 1.21.1 report): armour infection resistance lost after ~30 min; no fix, no maintainer answer on the cause.
  - #273 (open): player zombie equipment shared and lost underwater.
  - #277 (open): new world fails to load with a mystery error when a horde script JSON is malformed.
  - #271 (open): horde waves stack for late-joined players.
  - #278 (open): `set_entity_nbt` does not override the table's NBT.
  - #254 (open, 2026-06-07): spawn tables not random; the stop command does not stop the horde.
- Heavy: #211 (open, 2025-04-23): infection stage 2 drops FPS from 70-80 to 15-20 (client; the maintainer says the tint, fixed in 1.5.4c, still reported with no other mods). #189 (open, 2024-11-30): constant small TPS effect (1.5.4, no numbers).
- Complicated: #235 (closed, 2025-11-14): "My table won't load" (datapack table error); #277 (above).
- Game balance: #232 (open, 2025-08-28): armour infection resistance formula unclear; modded armour IDs did not work for the reporter; no answer. #263 (above).
- Owned mobs: no issue about tamed animals, maids, dogs or dragons in the first page of results. The search covered 25 of 57 results for the keywords. Not complete.

## 9. Checks

`Func ✓ · Future ~ (last commit 2026-11-10, last release 2026-09-09, 91 open issues with several unanswered, no roadmap) · DL ✓ MR+CF (1,657,217 and 22,739,121, 2026-12-06) · Build ✓ (Forge 1.20.1 build read in the jar; needs Atlas Lib, not installed; not run) · Conf ✓ (71 injector rows from 1 jar scanned against 151 installed jars with injectors, 196 installed in total; 0 hard)`

## 10. Not checked

- CurseForge file bytes and SHA-1: `forgecdn` answers `AccessDenied` to curl. Only the size is compared.
- The source is branch `1.20` at `2f40995` (2026-11-10), which is newer than the jar (2026-09-09). Class and file lists match; byte identity and the commits between the two dates were not compared.
- Vanilla `AbstractHorse` and `Mob.convertTo` bytecode (the vanilla jar is not in the pack): whether an owned horse keeps its owner or tame flag after conversion, and whether `OwnableEntity` covers `AbstractHorse` in 1.20.1 (inference).
- Whether Forge posts `MobSpawnEvent.FinalizeSpawn` for the direct `finalizeSpawn` call in `HordeEvent.java:205` (Forge source not in the pack). So L2 Hostility's level on horde mobs is unverified.
- Behaviour of Clanging Howl, Improved Mobs, Simple Enemy, Zombie Awareness, Enhanced Celestials 2 and Guard Villagers with Hordes mobs: only the Mixin names and function were read. No run in the game.
- Server TPS and entity counts: not measured. No profiler run.
- Dog, maid and dragon classes (Doggy Talents, Touhou Little Maid, Ice and Fire CE): their class hierarchy was not read. The exclusion rests on the conversion table being keyed by entity type.
- Config file names (`hordes-common.toml` and the client file) and the config-spec validity of the defaults: the defines were read from the source, not the generated files.
- The first 25 of 91 open issues and the first 25 of 57 keyword results: the rest not read. The closed list was read at page level only.
- The Modrinth dependency pin (1.12.2 Atlas Lib) was read from the API, not in a launcher.
- Oculus, Embeddium and Distant Horizons runtime behaviour with the sky tint and the infection post shader: not tested.
- Vanilla zombie door-breaking on hard difficulty (griefing): vanilla, not read.
- The CurseForge NeoForge tag on the 1.6.3i file is a listing claim; the jar has only `mods.toml` (Forge).
