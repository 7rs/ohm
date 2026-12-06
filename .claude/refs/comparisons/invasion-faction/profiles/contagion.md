# Profile: Contagion (slug `contagion`)

Topic: invasion-faction. Checked 2026-12-06. Work dir: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/contagion/` (jar, unzipped jar in `x/`, Mixin scan `contagion.tsv`, overlap `overlap.md`), source clone `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/contagion-src/` (tag `v2.3.0-Forge-mc1.20.1`, commit f8b538b).

Labels: Measured (a tool or API gave the number), Measured by reading (read from the jar's files or the source), Claimed (listing, README, author), inference.

Summary for the owner's question (facts only): Contagion is a zombie infection mod, not a faction. Its code changes only players and villagers. It does not infect or convert tamed animals (Touhou Little Maid maids, Doggy Talents dogs, Ice and Fire dragons and hippogryphs are not Villagers or Players in the code), so none of them is converted or deleted by it. It has no block, chunk or spawn logic. Stopper: none found.

## 1. Identity

- Name: Contagion - A Zombie Infection / Infectious Mod (Modrinth title). `displayName` "Contagion", `modId` `contagion` (`mods.toml`, Measured by reading).
- Slug: `contagion`. Kind: mod (Forge, one jar, MIT licence).
- Modrinth: https://modrinth.com/mod/contagion (project id c3Ja659P, Measured: API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/contagion (project id 1027702, Measured: cfwidget mirror).
- Repository: https://github.com/MC-Mods-Pete/Contagion (Measured: Modrinth `source_url`; the tag `v2.3.0-Forge-mc1.20.1` cloned, Measured by reading).
- Official site: none found (Modrinth `wiki_url` null). Discord https://discord.gg/rSVp3nCpPx and Ko-fi (Claimed, Modrinth). Wiki: none found; not searched further.
- Author: Pete MC Mods (`authors` in `mods.toml`).
- Licence: MIT (Modrinth API `license.id` MIT; `LICENSE` file in the clone, Measured by reading).

## 2. Release

- Newest file for 1.20.1 Forge: version 2.3.0 (`2.3.0-Forge-mc1.20.1`), file `Contagion-2.3.0-Forge-mc1.20.1.jar`, 144,347 bytes, published 2026-11-29T18:58:02Z on Modrinth (file id xe1Elymm, version id KBG0HRiF), CurseForge file 9917221 uploaded 2026-11-29T18:58:01Z. Release type: release (both sites).
- Hash of the jar, computed here: sha1 `f69031d5f42e99ba025cdd736fd9e9bb1a6748eb`, sha512 begins `1a36e749b020d2347416d5928b999366db656fb2`. Both equal the Modrinth file hashes (Measured).
- `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, `[[mods]]` `modId="contagion"`, `version="2.3.0-Forge-mc1.20.1"`. Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1]` mandatory, nothing else. Forge 47.4.28 is in range. The jar is a Forge build for 1.20.1 (Fabric and NeoForge builds exist for other versions, not in this jar).
- Loads on Forge 1.20.1: the metadata says yes. Not run in a game: Measured by reading only.
- Earlier 1.20.1 Forge files on Modrinth (Measured: API, version list for 1.20.1 + forge, 9 entries): 2.2.0 (2026-08-03, 5,980 downloads), 2.1.1 (2026-07-09, 1,110), 2.1.0 (2026-07-09, 38), 2.0.0 (2026-07-04, 252), 1.5.4 (2025-01-28, 20,782), 1.5.3 (2025-01-11, 800), 1.5.1 (2025-01-05, 104), 1.4.3 (2024-12-16, 217). The 2.3.0 file has 166 downloads (Measured: API).

## 3. Downloads and future

- Downloads (date counted 2026-12-06): Modrinth total 256,970 (Measured: API `downloads`). CurseForge total 128,265 (Measured: `api.cfwidget.com`, the mirror of CurseForge numbers; curseforge.com itself is not readable with curl). The 2.3.0 CurseForge 1.20.1 file has 0 downloads in the mirror (Measured).
- Last release: 2.3.0 on 2026-11-29 (Measured: API, file list). Before it: 2.2.0 on 2026-08-03, 2.1.x on 2026-07-09, 2.0.0 on 2026-07-04. The 1.20.1 line gets releases in 2026 (Measured).
- Last commit on the default branch: 2026-11-29T11:39:32+01:00, "bump version to 2.3.0" (f8b538b, the tag commit; `git ls-remote HEAD` gives the same hash; Measured). Shields badge for this date will show 2026-11-29.
- Open issues on GitHub (Measured by WebFetch summary of https://github.com/MC-Mods-Pete/Contagion/issues, not checked line by line): #33 "[Feature] Late game decontamination chamber" (opened 2026-11-30, 4 comments, no label); #14 "[FEATURE] Loot Structures and Cleric Villager Level Master." (2024-08-10, enhancement); #12 "[New Contagious Feature]" (2024-07-22, enhancement). Open count 3.
- Closed issues: the closed page header shows 28 (WebFetch summary listed 25). Most closed ones are feature requests the author implemented in 2.0.0 and later (#25 permanent infection, #26 infected players infect players, #27 infect villagers, #29 airborne, #4 zombies from infected players), plus bug reports (see Issues).
- Direction the author states (Claimed, Modrinth description and changelog): the 2.0.0 line added the Infectious carrier phase, airborne (aerosol) transmission, Iron Golems attacking infected players, player-to-player infection, villager-to-zombie conversion and cure options, all optional. The 2.3.0 changelog lists fixes only. No roadmap found in the text read.

## 4. Function

- What it is for (Claimed, Modrinth): zombies can give the player a deadly infection.
- What it does (Measured by reading, source at v2.3.0):
  - A zombie that hits a Player rolls for infection (`Zombie.doHurtTarget` mixin, `ZombieEntityMixin`). Chance per hit: `100 - baseInfectionChance` (80 by default), plus 3 per armour point if `armorLowersInfectionChance`, capped at `100 - minimumInfectionChance` (90 by default). Full netherite (armour 20) gives 60 points, so 20 + 60 = 80 is the protection (`InfectionHelper.protection`). Hits by a Zoglin also infect a Player (`ZoglinEntityMixin`).
  - An infected player (or an infected villager) has the INFECTION effect for `infectionDuration` seconds (600 by default). At 40 % of the time left the INFECTIOUS effect is added. At the end the entity takes a 1000-damage hit of the custom damage type `contagion:infection`, or a villager turns into a zombie villager (`villagerZombieConversion`, default true). A totem saves the player by default (`totemPreventsDyingFromInfection`). Creative and spectator players are never hurt by it.
  - Cures (Measured by reading): the cure potion (IMMUNITY effect, from Awkward potion + Gold Streaked Flesh; long cure: + redstone) removes INFECTION and INFECTIOUS and gives immunity for `immunityDuration` (120 s); golden apples and enchanted golden apples and milk are off by default.
  - Random symptoms (`enableRandomSymptoms`, default true): weakness, slowness, hunger or confusion for 30 s at 3 % chance per second once the timer is above 30 s, and wither at half of that.
  - Villagers: they flee from INFECTIOUS entities within 8 blocks (`villagerFleeFromInfectiousEntities`, default true; `VillagerHostilesSensorMixin`). So an infected player in the late stage makes nearby villagers panic.
  - Contagious Flesh drops from zombie-type mobs (loot modifiers, `contagionFleshDropChance` 0.075).
  - Client: a protection value HUD (`displayCurrentInfectionProtection`, default true).
- What it does not do (Measured by reading):
  - It does not infect or convert any entity that is not a `Player` or a `Villager`. The infection code runs only through `InfectionHelper.tryInfectPlayer(Player)` and `tryInfectVillager(Villager)`, and the INFECTION effect is only added to classes that implement `InfectedEntity` (Player and Villager mixins). So a tamed mob (`TamableAnimal`) is not infected, not converted and not removed by it.
  - Villager infection needs a switch: `allowZombiesToInfectVillagers`, `allowPlayersToInfectVillagers`, or airborne for villagers (`allowAirborneInfectionForVillagers`). All default to false, so by default a villager is never infected.
  - It spawns no mobs, no factions, no hordes, and no blocks. It does not change block states, does not force chunks, and does not read Create, Mekanism or AE2 machines.
  - Airborne (aerosol) spread is off by default (`enableAirborneInfection` false).
  - It adds no key binding (no `KeyMapping` in the source).
- Description and source disagree: Modrinth says "Armor will lower this chance by a value of up to 60 (with full Diamond/Netherite)"; the source gives 3 per armour point, capped at 90 % protection, so full netherite gives 60 points, which matches. The Modrinth text of 2.0.0 lists the golden apple cure as an option, which is off by default. Consistent otherwise.
- Category: mob effect / infection (zombie-hit mechanic). Not an invasion or a faction.

## 5. Defaults

Server config (`contagion-server.toml`, Forge type SERVER: one file per world in `serverconfig/`, defaults in `defaultconfigs/` when a world is new; Measured by reading `MainConfig.java`):
- Main feature (zombie infection of players): ON. `baseInfectionChance` 80, `minimumInfectionChance` 10, `armorLowersInfectionChance` true, `infectionDuration` 600 s, `immunityDuration` 120 s, `totemPreventsDyingFromInfection` true.
- Off by default: `allowPlayersToInfectPlayers`, `allowPlayersToInfectVillagers`, `allowZombiesToInfectVillagers`, `enableAirborneInfection`, `allowAirborneInfectionForVillagers`, `allowZombiesToSpawnInfectious`, `infiniteWeaknessAndSlowness`, `milkCuresInfection`, `ironGolemAttacksInfected`, `goldenAppleCuresInfection`, `enchantedGoldenAppleCuresInfection`, `infectiousModCompat`, `enableDebugMessages`.
- On by default: `villagerZombieConversion`, `villagerFleeFromInfectiousEntities`, `mutantsZombiesModCompat` (no effect unless Mutants and Zombies is installed), `enableRandomSymptoms`.
- Numbers: `randomSymptomsDuration` 30, `randomSymptomsChance` 3, `airborneInfectionRadius` 6, `airborneMaxChance` 50, `chanceForZombieToSpawnInfectious` 155 (per 1000), `contagiousFleshDropChance` 0.075, `contagiousFleshLootingBonus` 0.025.

Client config (`contagion-client.toml`, in `config/` when the game starts): `displayCurrentInfectionProtection` true, `deltaX` 0, `deltaY` 0.

- Key bindings: none registered by the mod (no `KeyMapping` in the source; Measured by reading). Nothing to check against the key rule in `.claude/refs/notes.md`.
- Settings the pack would need to ship to keep the owner's pets safe: none, because the mod does not touch them. A pack setting that would be needed is a cure or a switch for villager infection only if villagers get infected (defaults already off).

## 6. Dependencies and side

- Required: Forge `[47,)` (installed, Forge 47.4.28 is in range), Minecraft `[1.20.1]`. No other mod is required (`mods.toml`, Measured by reading). No optional dependency is declared.
- Installed mods it relies on: none. Mutants and Zombies, Infectious, Undead Nights: not installed (`installed/` has no folder for them).
- Side: `both` (`environment` `client_and_server` on Modrinth, `client_side` and `server_side` both `required`). The jar has no `clientSideOnly` mark. Client-only classes (`ClientEvents`, `ProtectionHudOverlay`) are behind `Dist.CLIENT` (Measured by reading). The metafile should be `side = "both"` (packwiz default for this source).

## 7. Conflicts with the installed mods

- Mods with the same function among the installed ones: Clanging Howl (installed, `clanging-howl`) also infects players and converts. Per the owner's brief its infection has no owner check. Contagion does not replace it: it is a separate infection with its own config, and it is not known to convert tamed mobs (not read in this profile). Two infections would run in one pack. Entomophobia, Zombie Infection and the other infection mods of the list are not installed.
- Installed options with the same function: none found in this profile. No installed mod is read as an infection option of players in this run (not a claim about Clanging Howl's jar, read by the owner's brief).
- Mixin scan (`mixin_scan.py` on the jar: 22 rows, 9 mixin classes, 1 Accessor on `MobEffectInstance.duration`, injectors on `Player.attack`, `Mob.finalizeSpawn`, `Mob.doHurtTarget`, `Player.readAdditionalSaveData`, `Player.addAdditionalSaveData`, `Villager.readAdditionalSaveData`, `Villager.addAdditionalSaveData`, `VillagerHostilesSensor.isMatchingEntity`, `Zoglin.doHurtTarget`, `Zombie.finalizeSpawn`, `Zombie.doHurtTarget`, `IronGolem.registerGoals`). Compared with `installed-mixins.tsv` (11,278 injector and accessor rows from 151 of the 196 installed jars, `mixin_overlap.py`):
  - Hard conflicts (Redirect or ModifyConstant on the same call, or Overwrite on a hooked method): 0.
  - 26 pairs share a target class and method, all Inject or Accessor. Shared methods: `Player.attack` (aether, better-combat, botania, l2-complements, l2hostility, vanillabackport), `Mob.finalizeSpawn` (enhanced-celestials-2-core, improved-mobs, lmd, vanillabackport), `Mob.doHurtTarget` (vanillabackport), `Player` save and load (healing-pretty-good, parcool), `Villager` save and load (guard-villagers, superb-warfare).
  - Not in the overlap list: `Zombie` and `Zoglin.doHurtTarget` (ad-astra's Zoglin mixin is `isTargetable`), `IronGolem.registerGoals` (Harium's Lithium Redirect is on `findVillagerPos` in another goal), `VillagerHostilesSensor` (none).
  - The `MobEffectInstance.duration` Accessor is also in Bookshelf Lib (not hard; accessors do not hook behaviour). Read by hand: Contagion's accessor is `contagion$setDuration`.
  - The scan compares names as written. The `Zombie.finalizeSpawn` inject runs at TAIL, after the level and attribute changes of L2 Hostility, Improved Mobs and Enhanced Celestials 2 (inference from the mixin order; the Contagion inject returns early unless `allowZombiesToSpawnInfectious` is on, default off). No conflict expected.
- Deeper and Darker: no Mixin overlap, and no content overlap (Contagion adds items, potions and effects only). Sculk, Otherside and ancient city pieces are not touched.
- Vanilla Backport: three shared injects (`Player.attack`, `Mob.finalizeSpawn`, `Mob.doHurtTarget`), none hard.
- L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy: the infection roll does not read the mob level or the scaling; infection depends on the hit, the armour and the config (Measured by reading). Interaction expected to be none beyond zombies hitting more often (inference, not run).
- Distant Horizons, Embeddium, Oculus: no render mixin and no shader hook in the jar (Measured by reading: the Mixin list has none). Client side is the overlay only. No interaction expected (inference, not run).
- Create, Mekanism, AE2, Create addons: no block or machine code (Measured by reading), no conflict expected.
- Shader packs: none in the jar.
- Resource pack: the jar has textures and language files (`assets/contagion/`). No file path that overlaps the installed packs, which is not checked in full.
- Tamed mobs: Touhou Little Maid `EntityMaid` extends `TamableAnimal`, Doggy Talents `Dog` extends `AbstractDog` (the installed jar DoggyTalentsNext 1.19.3, the copy in `installed/`), Ice and Fire `EntityDragonBase` and `EntityHippogryph` extend `TamableAnimal`, and Guard Villagers `Guard` extends `PathfinderMob` (not `Villager`; Measured by reading the class files with `javap`). None is a `Player` or a `Villager`, so Contagion's infection code does not reach them. Zombies still attack them as in vanilla (inference: Contagion does not change target selection).

## 8. Issues

Read from the GitHub issue list and the closed-issue summary (WebFetch, Measured by summary; the closed counts above are the summary's). Bugs and negative points:
- Compatibility: #10 Armors Restitched conflict (1.21, closed wontfix, 2024-07-22); #9 and #7 Penomior compatibility (2024-07, closed); #17 Croptopia does not drop Contagious Flesh (1.21, closed).
- Bugs: #31 "crashing on config save in mod menu" (opened 2026-08-01, closed the same day: an `IllegalAccessException` on a static final field in a mod menu; the reporter's case was Fabric 1.21.1, and the reporter says 2.1.2 fixed it; not a Forge 1.20.1 case, but the source still has `DEFAULT_CONTAGIOUS_FLESH_DROP_CHANCE` as a public static final); #19 client class loaded on a dedicated server, NeoForge 1.5.1 (closed, fixed in 1.5.2, 2025-01-08); #16 armour breaks after death (1.21, 2024-08); #5 shield should block the infection (2024-07, bug label); #28 broken on 1.21.11 (needs more info, 2026-04); #30 does not work on 1.21.1 Fabric (2026-08-01).
- Open bugs for 1.20.1 Forge: none on the open list (3 open issues, all features).
- Heavy: no performance report found in the open or closed summaries.
- Complicated: the server config spans many switches (about 35), most off by default; the protection HUD and the infectious stage add a second layer.
- Game balance: the infection kills at the end of its timer (600 s by default) unless a totem, an immunity cure or a cure potion is used. Requested as permanent (#25, closed) and as a player-to-player spread (#26, closed; now a switch, default off). In a hardcore pack this is a death sentence unless cured; this is a fact of the defaults, not an issue report.
- Conflicting with the pets, maids, dogs or dragons: no report found.

## 9. Checks

Func ✓ (source and jar read, not run) · Future ✓ (releases, commits, issues read) · DL MR+CF ✓ (Modrinth API; CurseForge via cfwidget mirror) · Build ✓ (`mods.toml` read from the jar; Forge 47 in range; not run in game) · Conf ~ (Mixin scan of this jar against 151 of 196 installed jars: 0 hard conflicts; runtime interaction not tested in game, so partly).

## 10. Not checked

- Not run: no game launch, no server run, no TPS measurement, no check of the infection with Touhou Little Maid, Doggy Talents or Ice and Fire in a world. The answers on tamed mobs come from the code, not from play.
- GitHub issues and the closed list: read through WebFetch summaries, not checked one by one (the closed count of 28 comes from the page header; the summary listed 25).
- The Modrinth page body was not re-read in full (the cached JSON has an empty body; the description used is from the API read at the start).
- CurseForge: no comments or reviews read (not reachable with curl); the CurseForge file count is from the cfwidget mirror.
- Modrinth reviews and comments: not reachable through the API used here.
- The full Mixin scan of the other 45 installed jars without Mixin rows: nothing to compare (they have no injector rows).
- Resource pack overlap: not applicable beyond the texture and lang file names, not compared with the installed packs.
- Licence of the assets: not read (only the code LICENSE, MIT).
- Lang and sound file names not compared.
- Reading of `EntityMaid`, `Dog`, `EntityDragonBase`, `EntityHippogryph` and `Guard`: superclass lines from `javap -p` only (the class bodies were not read).
