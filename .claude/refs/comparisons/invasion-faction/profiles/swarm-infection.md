# Profile: Swarm Infection (slug `swarm-infection`)

Topic: `invasion-faction`. Question of the owner (2026-12-06): can Sculk Horde replace Clanging Howl, or is there an invading or infecting faction that does not permanently delete or convert owned allies (maids, dogs, dragons, hippogryphs, guards, villagers)?

Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/swarm-infection/` (jar, bytecode dumps `javap2.txt`, `cand.tsv`, `overlap.md`, extracted classes in `x/`). Nothing was run: the jar was read as bytecode only.

Stopper: none. The jar is a Forge 1.20.1 build by reading (`mods.toml`, `javafml`, `loaderVersion [47,)`, `minecraft [1.20.1]`). Its behaviour is read from bytecode, not observed in a game.

Labels: **Measured** = read by a tool from the jar or a file (hash, zip listing, bytecode); **Measured by reading** = read by eye from the bytecode or the decompiled-style dump; **Claimed** = listing, API or author text; **inference** = my conclusion from the read facts.

## 1. Identity

- Name: Swarm Infection. Slug: `swarm-infection` (Modrinth project id `GADbkaE7`). Kind: mod (Forge, client and server). Measured (Modrinth API, `project_type: mod`).
- Modrinth: https://modrinth.com/mod/swarm-infection (category `mobs`, environment `client_and_server`, client and server both `required`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/swarm-infection (id 1112996). Measured (cfwidget API).
- Repository: none listed on Modrinth or CurseForge; `source_url` and `issues_url` are null. Measured (API). The jar's `mods.toml` names only `displayURL="https://mcreator.net"` and the authors `Dinya, MCreator`: the mod is made with the MCreator tool. Measured (`mods.toml`).
- Official site and wikis: none. Modrinth `wiki_url` is null. The only link is the Discord (`https://discord.gg/6mJaYSTcBq`). Measured (API).
- Team: Modrinth team `DZQanp1F`; CurseForge owner `Clock_Jamers_Official`. Measured (API).
- Licence: MIT on Modrinth. Claimed (API). The jar has no licence file, and `mods.toml` says `license="Not specified"`. Measured (jar).

## 2. Release

- Newest 1.20.1 Forge file: `swarm_infection-1.3.2-forge.jar`, release type `release`, published 2024-10-22 05:54 UTC (Modrinth `date_published`). CurseForge uploaded it 2024-10-21 05:12 UTC. Measured (API).
- Hash: SHA-1 `d04af2cbdde2c70597f54d49e743ba629c32d09a`. Measured (`sha1sum` of the downloaded jar) and equal to the Modrinth file hash. Size 646,675 bytes, equal to the CurseForge `filesize`. Measured.
- Loader and range as `META-INF/mods.toml` reads in the jar: `modLoader="javafml"`, `loaderVersion="[47,)"`, mod id `swarm_infection`, `version="1.0.0"` (the jar's own version string does not match the file name 1.3.2), dependency `minecraft` `mandatory=true` `versionRange="[1.20.1]"`. Measured by reading.
- Forge 1.20.1 build: the jar names its methods with the 1.20.1 SRG names (`m_6469_`, `m_6075_`, ...), and its `pack.mcmeta` has `pack_format` 15. Measured by reading (consistent with a 1.20.1 Forge build). Not run.
- Other 1.20.1 Forge files on Modrinth: 1.3.0 (2024-10-13), 1.2.1, 1.2.0, 1.1.0, 1.0.1, 1.0.0 (all 2024-10). CurseForge also lists 1.3.1 (2024-10-20) and 1.3.1.1 (2024-10-20), which are not on Modrinth. Measured (API).

## 3. Downloads and future

- Downloads, Modrinth: 11,481 total (API read 2026-12-06). Measured.
- Downloads, CurseForge: 16,850 total (cfwidget, read 2026-12-06); monthly 0. Measured. The count for 1.3.2 alone is 15,609 on CurseForge and 10,937 on Modrinth. Measured.
- Last release (any loader): 2024-10-22 (1.3.2). The Modrinth page shows "Updated 2 years ago" and the CurseForge page "Last Update Oct 21, 2024". Measured (API) and Claimed (page text).
- Last commit: no public repository, so no commit date. Not applicable.
- Open and recent issues: no issue tracker is linked (`issues_url` null). The CurseForge page shows "Comments (22)", but the comment text was not in the page content that the fetch returned, so no comment was read. Not checked.
- Direction stated by the author: none in the Modrinth body or the CurseForge description. Claimed (page text). No roadmap found.
- Maintenance status, reading: no release for 1.20.1 in two years and about six weeks, and no repository (inference from the dates above).

## 4. Function

### What it is

An alien invasion mod for Forge 1.20.1 (MCreator-made). Per the description (Claimed, Modrinth body and CurseForge description): meteorites fall on the earth carrying "Swarmers", which attack any living creature and turn it into biomass; amalgamated and grown forms follow; a point system raises a "phase" from 0 to 6; Nodes and Leviathans are the late bosses. The jar matches this in content: 25 registrations of `MobCategory.MONSTER` (Measured by reading of `SwarmInfectionModEntities`), 6 biomass and meteorite blocks, 5 entity type tags, 3 game rules.

Category: mob and infection faction (inference from the mobs category on Modrinth and the content).

Where the description and the source disagree: the description says "phase 0 before the infection start no infected spawn" and "phase 1 will trigger after the meteorite crashes". The bytecode: the meteorite start runs once per world, 6000 ticks after the overworld loads, and then turns the `meteoritespawn` rule off. The phase procedure that the description implies (`PhaseIncreaseFromPointsProcedure`) has **no caller** in the jar (grep of the dump: its name appears only in its own class). The phase is set in the kill and effect procedures instead (Measured by reading). So the phase rule in the source is not the one that the description gives (Measured by reading, inference on the intent).

### Ownership: what it does to tamed or owned mobs (decisive)

Measured by reading, unless marked.

1. **No owner check, no ally check, no tag or config blacklist.** Every hostile swarm mob has a `NearestAttackableTargetGoal` with `LivingEntity.class` as the target class (SwarmerEntity, Carrier, Grunt, Knight, Rammer, Prowler, Amalgamated*, Morpher forms, Coleoidea, Skullface, Mollusc). The goal has no predicate. The dump has no `isAlliedTo`, `canAttack`, `getOwner`, `isTame`, `OwnableEntity`, `TamableAnimal` or `TargetingConditions` call in any swarm class. So an owned mob that is a `LivingEntity` is a target like any other (Measured by reading).
2. **A guard that is never called.** `DoNotAttackYourOwnProcedure.execute(Entity)` tests whether an entity's target is a `SwarmerEntity`. Its name suggests a guard, but no class calls it (0 callers in the dump). It protects nothing (Measured by reading).
3. **The team does not protect owned mobs.** Swarm mobs are put on the scoreboard team `swarm_team` at spawn (`SwarmerOnInitialEntitySpawnProcedure` and others). Team membership makes swarm mobs allied with each other only; an owned dog or maid is on no team, so it is a valid target (inference from the vanilla `isAlliedTo` rule).
4. **Killing an owned mob.** The swarm mob's kill hook (`SwarmerThisEntityKillsAnotherOneProcedure`, called from `SwarmerEntity.m_5993_`) runs after the victim has died normally. The killer (the swarmer) is then discarded and replaced by a converted form, chosen by the victim's class: `EnderMan` gives `ConvertEnderman`; any `Animal` gives `CovertAnimal`; `Spider` gives `ConvergingArachnid`; `Squid` or `GlowSquid` gives `ConvergingMollusc`; `Zombie` gives `ConvertHuman`; other victims give a `Carrier` at phase 3 or more, and below phase 3 only the swarmer is removed (the victim dies in every case). `Player` and `Villager` are skipped only in the Zombie branch. Measured by reading (the victim is the 5th argument, the killer the 6th; the `m_146870_` discard is on the 6th). So a tamed dog or hippogryph killed by a swarmer dies by vanilla death, and the swarmer turns into a `CovertAnimal`. The victim is not converted; it dies. Whether a `TamableAnimal` is an `Animal` in vanilla 1.20.1 is **Claimed** (vanilla class hierarchy, not read in this run; see section 10).
5. **Converting an owned mob by effect (the route that keeps the mob alive for the attacker).** The Morpher forms (`MorpherButcherForm`, `MorpherNeedlerForm`) give `MORPHING` for 60 ticks to a `LivingEntity` (their tick takes `Mob.getTarget()` and passes it on; the exact argument mapping was not traced to the end: inference). When `MORPHING` expires, `MorphingEffectExpiresProcedure` discards the entity that holds the effect (`aload 7` then `Entity.m_146870_`, Measured by reading) and spawns a morpher form at its place. So an owned maid, dog or dragon that a Morpher hunts is removed and replaced by a swarm monster, with its inventory and owner lost. This is a permanent conversion, not a kill (Measured by reading for the discard, inference for the target).
6. **Converging effect.** The converging mobs (`ConvergingArachnid`, `Converging`, `ConvergingMollusc`, `ConvertEnderman`, `ConvertHuman`, `RandomConverging`) give `CONVERGINGEFFECT` (50 to 300 ticks) in their spawn procedure to the `LivingEntity` the procedure receives; by the bytecode the receiver is the spawned mob itself (inference). When the effect expires, `ConvergingeffectEffectExpiresProcedure` discards the holder (Measured by reading) and spawns one of 7 swarm forms in its place, gated on the phase (3 or more for some branches, inference from `SWARM_PHASE` compares).
7. **Infection on hit.** `SwarmerEntityIsHurtProcedure` (and the amalgamated ones) applies a mob effect to the hurt entity and sets its health (Measured by reading); what the effect does was not traced.

Summary for the owner's question: this mod does not delete owned allies in one step like a config switch would, but it has no owner check at any of the three routes (target, kill, effect). A maid, dog or dragon is a valid target for every swarm mob; a kill leaves the victim dead; a Morpher or a Converging effect replaces the holder by a monster. No config key and no entity tag switches any of this off.

### World effects (block spread, griefing, forced loading)

- **Start.** `InfectionstartProcedure` runs on each `LevelEvent.Load` (Measured by reading). If the game rule `meteoritespawn` is true and the level's biome at (0,0,0) is in `minecraft:is_overworld`, it queues a server task after 6000 ticks (5 minutes). The task adds 50 to the `globalscoreofswarm` rule per player, spawns one `FALLING_METEORITE` per online player at (player x + rand*60 - 30, 255, player z + rand*60 - 30), and then sets `meteoritespawn` to false. So the start happens once per world, by itself, with no player action. If no player is online at the 5-minute mark, no meteorite falls and the rule is still set to false (inference from the loop over the player list, then the rule write).
- **Landing.** `FallingMeteoriteEntityFallsProcedure` discards the meteorite and makes an explosion of power 20 with `Level.ExplosionInteraction.BLOCK` (block damage). After 20 ticks it places the structure `swarm_infection:swarm_meteorite` (biomass, rock and meteorium blocks, `setBlock` flags 3) at the heightmap and spawns 11 swarmers within about 10 to 20 blocks (Measured by reading). So a base within about 30 blocks of a player can be blasted and overbuilt (inference from the landing offset and the blast power; not run).
- **Biomass spread.** `SpreadingEntityOnEntityTickUpdateProcedure` (the "Nodes" entity) sets `biomass` into blocks that are air (the `isAir` test before the `setBlock`), and replaces existing biomass variants (`bumped_`, `cratered_`, `rooted_`) (Measured by reading, 9 `setBlock` calls). It does not replace non-air blocks by itself (inference from the test). Spread after the start is driven by these entities, and they are spawned by the Omen Bringer's tick (Measured by reading: `OmenBringerOnEntityTickUpdateProcedure` spawns `SPREADING_ENTITY`). Nothing in the jar spawns `OMEN_BRINGER` or `SPREADING_START` except the spawn eggs (Measured by reading the registry references). So the spread is seeded by the meteorite and the spawn egg (inference).
- **Block destruction.** `GruntOnEntityTickUpdateProcedure` and `KnightOntickUpdateProcedure` call `LevelAccessor.destroyBlock(pos, false)` at four call sites (Measured by reading; the flag is `false`, so no drops). No game rule guards them: `mobGriefing` is not referenced anywhere in the jar (Measured by reading). So a Grunt or Knight breaks blocks in front of it without the `mobGriefing` rule. Whether these are the blocks of a Create contraption or a Mekanism machine was not tested.
- **Explosions.** The Carrier explodes with power 4.0 and `ExplosionInteraction.NONE` (no block damage, Measured by reading). The falling meteorite explodes with power 20 and `BLOCK` (above).
- **Forced chunk loading:** none. No `ForgeChunkManager`, chunk ticket or force-load call in the dump (Measured by reading: 0 hits).
- **Natural spawns:** swarmers and Coleoidea are added to every biome by two biome modifiers (`forge:any`, swarmer weight 20 count 1, Coleoidea weight 17 count up to 5; Measured by reading the JSON). The swarmer's spawn condition (`SwarmerNaturalEntitySpawningConditionProcedure`) requires the `swarmPhase` rule to be 1 or more (Measured by reading). The Coleoidea spawn predicate was not traced (not checked).

### Game rules (the only switches: no config file ships)

The jar registers three game rules in category `SPAWNING` (Measured by reading `SwarmInfectionModGameRules`):

| Rule | Type | Default | What it does |
|---|---|---|---|
| `meteoritespawn` | boolean | true | Enables the 5-minute meteorite start; set to false after it runs |
| `swarmPhase` | int | 0 | Phase; natural swarmers need 1 or more; converting effects need 3 or more in some branches |
| `globalscoreofswarm` | int | 1 | Points; kills and evolutions add to it |

They are world rules (set with `/gamerule`, stored in the world), not in `modpacks/ohm/config/`. The jar has no `ModConfig` or `ForgeConfigSpec` (0 hits). So the pack cannot ship a server setting for this mod; it can only ship a `defaultconfigs` world setting if the world's `serverconfig` existed (it does not: no config file exists for this mod). Measured by reading.

### Server cost

- Per-tick entity scans: about 20 `getEntitiesOfClass`-style scans (`LevelAccessor.m_6443_`) in the mob tick procedures, with boxes built from constants of 8, 16, 32 and 64 blocks (Measured by reading; whether the constant is a full width or a half width was not resolved). The scans run in each mob's own tick (inference: no cadence gate in the Mobs' tick, except the spread entity's random roll).
- Spread entity: a random roll each tick, then two 64-block box scans (for `OmenBringerEntity` and `SpreadingStartEntity`) when the roll passes (Measured by reading the constants; cadence inferred).
- Global tick: `SwarmInfectionMod.tick` only drains the server work queue (Measured by reading).
- TPS reports: none found in a web search (the search returned forum threads about other mods, not this one). Not measured.

### How it works, in short

Swarm mobs are GeckoLib entities (software.bernie.geckolib; the entity classes reference it, so GeckoLib is de facto needed although `mods.toml` marks it optional). Their behaviour is MCreator procedure code: `MeleeAttackGoal`, `HurtByTargetGoal`, `NearestAttackableTargetGoal(LivingEntity)`, and `AvoidEntityGoal` for some. Each spawn, kill, tick and effect-expiry hook calls one procedure class.

### Category

Infection and invasion faction (mobs). Not a no-mod option.

## 5. Defaults

- No config file ships with the mod, so there are no default settings to read. Measured by reading (no `ModConfig` in the jar).
- Main feature on by default: yes. The meteorite start is on (`meteoritespawn` default true), so a new world gets the falling meteorites 5 minutes after the overworld loads, once. Measured by reading the game-rule default.
- Default key bindings: none. The jar has no `KeyMapping` (0 hits). Measured by reading. The key rule in `.claude/refs/notes.md` is therefore not affected.
- Game-rule defaults: see the table in section 4.

## 6. Dependencies and side

- `minecraft` `[1.20.1]`, mandatory. Installed: yes (pack). In range: yes. Measured by reading.
- `geckolib` `[0,)`, optional in `mods.toml`. Installed: GeckoLib 4.8.4 (`geckolib-forge-1.20.1-4.8.4.jar`), in range. The entity classes import GeckoLib (`AnimatableInstanceCache`, `AnimationController`, `RawAnimation`, `PlayState`, `GeckoLibUtil`); a name-level check found all 14 GeckoLib methods the swarm classes call present in the installed 4.8.4 jar (signatures not compared). So the optional flag is not true in practice. Measured (names), not run.
- Any other required dependency: none. Puzzles Lib, Architectury, playerAnimator, Cloth Config, Curios are not referenced by this jar (grep of the dump: no hits outside GeckoLib, Forge and vanilla). Measured by reading.
- Installed versions for the pinned libraries: GeckoLib 4.8.4 (pinned, unchanged by this profile), Curios 5.14.1, Puzzles Lib 8.1.36, Architectury 9.2.14, playerAnimator 1.0.2-rc1, Cloth Config 11.1.136 (Measured, from `installed/`). Not used by this candidate.
- Side: both. Client code exists (`client/renderer`, `client/particle`, `client/model`, `client/..`) and the server procedures run in the world (Measured by reading the package layout). Modrinth: `client_side` required, `server_side` required (Claimed, API, consistent with the jar).
- `packwiz` side for the metafile: `both`.
- Vanilla tag additions (additive, `replace: false`): `minecraft:mineable/pickaxe`, `mineable/axe`, `needs_iron_tool`, and the item tags `pickaxes`, `axes`, `swords`, `hoes`, `shovels` get swarm items (Measured by reading).

## 7. Conflicts with the installed mods

### Mods with the same function (installed)

- **Clanging Howl** (`clanging-howl`, installed, 1.1.0): an infection of animals, villagers, illagers and zombies (notes and issues: `.claude/refs/issues.md` lines 261 and 271; owner's report). The two are the same kind of thing: a converting infection. Swarm Infection's kill and effect routes (section 4) also convert or replace owned mobs. Not compared in detail here (the candidate list and the owner's question are in the topic's `candidates.md`).
- **Zombie Awareness, Simple Enemy, Enhanced Celestials 2, L2 Hostility, Improved Mobs** (installed): none of them infects or replaces a mob. Their overlap with a swarm mob is only that a swarm mob is `MobCategory.MONSTER` and so is in their hostile-mob scope (inference). Whether L2 Hostility levels swarm mobs was not traced (not checked).
- **Sculk Horde** (not installed; in the candidate list): no sculk content in this jar (its jar has no sculk file or sculk code reference: 0 hits).

### Options the installed mods already ship

Not applicable (this candidate is a mod, not "no mod"). The pack's own settings for Clanging Howl are in `.claude/refs/settings.md` and `.claude/refs/issues.md`.

### Mixin scan against the installed jars

- The candidate jar has **0 Mixin config files and 0 Mixin classes** (zip listing and `mixin_scan.py`: 0 rows from 0 jars). So it cannot hard-conflict by Mixin: **0 hard conflicts**.
- `mixin_overlap.py` against `installed-mixins.tsv`: no rows (the overlap file has only its header). The installed index holds 11,278 injector rows from 151 installed jars (of 196 metafiles; the other jars have no Mixin config). Measured.
- Overlap with Deeper and Darker: no shared ids. The jar has no sculk block, item or entity, and its meteorite structure set (`swarm_infection:meteorite`, jigsaw, `biomes: "the_end"`) names a biome string that is not a tag (inference: it places no structure in the overworld or in Otherside or ancient cities). Measured by reading the JSON; the placement by code is the meteorite above.
- Overlap with Vanilla Backport: only the additive tag entries of section 6. No Mixin overlap (0 Mixins in the candidate). Not tested in a game.
- Overlap with Create, Mekanism, AE2 (block layer): none by id or Mixin. The risk is by behaviour, not code: Grunt and Knight block breaking, the power-20 meteorite blast, and biomass spread into air (section 4). Not tested in a game (inference).

### Other conflicts

- Owned mobs (Touhou Little Maid, Doggy Talents Next, Ice and Fire CE, Guard Villagers): their classes are `TamableAnimal` (Measured by reading the class headers: `EntityMaid`, `AbstractDog` (for `Dog`), `EntityDragonBase`, `EntityHippogryph` extend `TamableAnimal`; `Guard` extends `PathfinderMob`). The swarm mobs target all `LivingEntity` (section 4), so every one of these is a target. Guard Villagers' `Guard` is a `PathfinderMob` (not `TamableAnimal`), so the swarm `LivingEntity` target still applies to it.
- Villagers: a swarm kill of a villager goes to the generic path (not converted, dies). The villager is not protected (Measured by reading the branch order).

## 8. Issues

No issue tracker, so no open or closed issue list was readable. Negative points from the sources read:

- **Conflicting (owned mobs), inference from section 4.** No owner check in any of the three routes (target, kill, effect). The owner check that exists in the jar (`DoNotAttackYourOwnProcedure`) has no caller. Source: jar bytecode (not an issue number).
- **Bugs (source).** Two procedures have no caller: `PhaseIncreaseFromPointsProcedure` and `DoNotAttackYourOwnProcedure`. The mod's described phase system is therefore not wired as described (inference from the dead code). `mods.toml` says `version="1.0.0"` for a 1.3.2 file (cosmetic). `mods.toml` says GeckoLib is optional, but the classes need it.
- **Heavy (inference).** Per-tick scans in about 20 mob procedures, a 64-block box scan from the spread entity, and a biome-wide natural spawn with 5 swarm types in every biome (section 4). No TPS report was found.
- **Complicated.** Six phases, a points rule with 3 game rules, 25 monster classes, a phase-gated effect chain and 5 entity tag groups (section 4). Four lines of the description disagree with the code (section 4, phase).
- **Game balance.** The blast of 20 and the 5-minute start hit each player (section 4). Whether the difficulty is tuned for hardcore is not known. Not checked.
- **Compatibility.** GeckoLib in practice required; the pinned 4.8.4 has the 14 names the mod calls (section 6). Not run.
- Comments: CurseForge shows 22 comments, but the fetched text did not include them, so no comment-based issue was read. Not checked.

## 9. Checks

`Func ~` (bytecode read, not run) · `Future ✓` (dates from the API and CurseForge page; no repository) · `DL MR+CF ✓` (11,481 Modrinth, 16,850 CurseForge, read 2026-12-06) · `Build ✓` (Forge 1.20.1 by `mods.toml` and SRG names; hash equal to Modrinth; GeckoLib names present; not run) · `Conf ✓` (0 candidate Mixin rows; 151 installed jars with Mixin rows compared; no hard conflict).

## 10. Not checked

- **Not run.** The jar was never loaded in a game or a server. Every behaviour is from bytecode. Routes that depend on runtime (who is attacked, the blast's block list, the Morpher's target argument) are inference where marked.
- **Vanilla class hierarchy.** That `TamableAnimal` extends `Animal` in 1.20.1 is Claimed (vanilla knowledge), not read from a jar in this run. The Animal branch of the kill (section 4, point 4) depends on it.
- **Owned-mob death.** Whether a tamed maid, dog or dragon drops its inventory on vanilla death, or how each of those mods handles death, was not read in this run (their own code).
- **Morpher argument mapping.** The `MORPHING` target inside the Morpher tick was traced to the call, not to the entity argument at every branch.
- **Converging receiver.** The receiver of `CONVERGINGEFFECT` at spawn is inferred to be the spawned mob itself.
- **Coleoidea spawn predicate and Omen Bringer spawns.** Not traced.
- **L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy, Distant Horizons, Embeddium, Oculus.** Not checked: no interaction read beyond the tag and category facts above.
- **Comments and reviews.** CurseForge comments (22) were not readable.
- **Licence.** MIT is Claimed (Modrinth), and the jar has no licence file.
- **Vanilla Backport and Deeper and Darker in a game.** Not tested.
- **TPS.** No measurement.
- **Installed jars.** Not rebuilt: the researcher's `installed/` and `installed-mixins.tsv` were read, not changed.

Open question for the owner: whether the owned-mob route is acceptable in a pack where maids, dogs and dragons are a pillar. The profile gives the mechanism only.
