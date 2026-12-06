# Profile: no mod (Clanging Howl kept, kept with a shipped config, or removed)

Topic: `invasion-faction`. Work dir: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/no-mod/` (jar, shallow clone `src/ClangingHowl`, bytecode dumps, scripts `deps.py`, `scan_effects.py`, `scan_strings.py`, `ch-mixins.tsv`, `ch-overlap.md`).

Stopper: none. The jar loads on Forge 1.20.1 per its `mods.toml` (not run in a game).

Correction to the brief: the effect Beyond Flesh (`beyond_flesh`) is `MobEffectCategory.HARMFUL`, not NEUTRAL. Measured by reading the bytecode of `CHEffects` (the registration `beyond_flesh` is `invokedynamic #6`, which is `lambda$static$6`: `getstatic HARMFUL`, colour 0). NEUTRAL is `ATTRACTION` (`lambda$static$7`, colour 0xe36f6f). The source at HEAD says the same (`CHEffects.java`). The consequence is in section 7: Iron's Spells Cleanse does remove it.

Three states are profiled: (a) Clanging Howl 1.1.0 as installed, no config shipped; (b) the same jar with a config that disables spawns; (c) no Clanging Howl. Facts about the mod apply to all three; the state is named where it matters.

## 1. Identity

- Kind: no mod (states a and b keep Clanging Howl, state c removes it). Subject of the facts: Clanging Howl, a mod (`com.mongoose.clanginghowl`, mod id `clanginghowl`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/clanging-howl (project id 1367022, from `mods/clanging-howl.pw.toml`). Measured (cfwidget API).
- Modrinth: none. `api.modrinth.com/v2/project/clanging-howl` returns 404 and a mod search for "clanging" returns no Clanging Howl mod. Measured.
- Repository: https://github.com/Polarice3/ClangingHowl. One branch, `master`, no tags. HEAD `2c8d7cea` 2026-06-01 "Massive Update lol" (`gradle.properties` `mod_version=1.1.0`). Measured (shallow clone, `git ls-remote`).
- Authors (mods.toml): Mongoose_artist, Polarice3. Licence: "All Rights Reserved" (mods.toml). The clone has no LICENSE and no README. Measured by reading.
- Official site and wiki: not checked.

## 2. Release

- Newest 1.20.1 Forge file: `clanging-howl-[Forge]_1.20.1_1.1.0.jar`, CurseForge file 8175977, uploaded 2026-05-31T17:12:23Z, release type `release`, size 5,361,899 bytes. Measured (cfwidget).
- sha1 `e88955b224e70c9ccf2854174f5e52475e2a9a9a` (same as the metafile hash, computed here: Measured). sha256 `451fb79e2634d59b2bd9443bb4a28aa528c2123c2e6ee0f67a59318683d89774`.
- `mods.toml`: `modLoader="javafml"`, `loaderVersion="[47,)"`, Minecraft `[1.20.1]`. Loader is Forge (not a Fabric-only jar). Measured by reading the jar.
- Loads on Forge 1.20.1: yes according to `mods.toml`. Not run.
- No nested jars in the jar. Measured (zip listing).
- Metafile: `side = "both"`, `mode = "metadata:curseforge"`.

## 3. Downloads and future

- Downloads: CurseForge 537,528 total (read 2026-12-06 from the cfwidget mirror of the CurseForge API). Measured. Modrinth: none.
- Files for 1.20.1 Forge, newest first: 1.1.0 (2026-05-31), 1.0.4 (2025-11-09), 1.0.2 (2025-10-28), 1.0 (2025-10-21), 0.1 beta (2025-10-17). Measured (cfwidget).
- Last commit: 2026-06-01 on `master`. The jar (2026-05-31) and HEAD agree on every fact spot-checked in section 4 (defaults, the infection paths, the effect category, the nest tick), but the whole source was not compared with the jar. Inference from the spot checks.
- GitHub issues: 7 open, 0 shown closed (WebFetch of the tracker): #17 Russian translation (2026-11-11), #15 port to 1.21.1 / NeoForge (2026-09-05), #14 Chinese localization (2026-07-29), #12 night vision flicker, crash only with BlockShot (2026-07-15), #8 issues with the Waystones mod (2026-03-14), #6 log spam with a handheld drill (2026-03-12), #4 minor incompatibility with Caverns and Chasms (2026-03-11). A keyword search of the tracker (infect, tamed, pet, dog, maid, owner, convert) returns 0 results. Measured (WebFetch: titles only, issue bodies not read).
- Direction: none stated in the sources read (the clone has no README; the CurseForge description is in the Function section). Not checked: the author's Discord or CurseForge comments; CurseForge reviews were not read.

## 4. Function

- What it is for: a sci-fi horror mod with "techno-flesh" hostile mobs (`mods.toml`: "Adds a lot of hostile mobs, with their own characteristics that can complicate your survival"; CurseForge summary: "expands cold biomes and adds gadgets, weapons, techno-flesh creatures, and research structures. It is still in early development." Claimed).
- What it does (source, Measured by reading):
  - Eight techno-flesh types (tag `clanginghowl:techno_flesh`, the only entity tag the jar ships): Heart of Decay, Ex Reaper, Flesh Maiden, Hematoma, Blood Spreader, Bloody Copy, Prowler, Carcass. Registrations (about; grep counts of the `register` calls in the source, not checked against the jar): 15 entity types, 56 items, about 56 blocks, 12 enchantment lines, 11 effect lines.
  - Infection with Beyond Flesh (section 7 has the paths). When the effect reaches 60 ticks left on a `Mob`, `MobUtil.convertTechno` replaces the mob with a techno-flesh type through `convertTo` (`CHEvents.TickEvent`).
  - Meteor showers every `MeteorShowerDays` (15) days for `MeteorShowerDuration` (180 s) when `MeteorShower` is on (`CHWorldData`). Meteors that hit a block spawn a Heart of Decay with 1 % chance (`SmallMeteorite.onHitBlock`).
  - Research structures: nests and research stations (section 7).
  - Techno-flesh stat buffs by game time (`TechnoFleshBuff`); the numbers in `.claude/refs/issues.md` (x(1 + 0.005 x days) up to x6, resistance up to 50 %) were not re-read here.
- What it does not do: no owner or tame check on infection (section 7). No config switch for infection. The `hod_convert`, `reaper_convert`, `hematoma_convert`, `prowler_convert` and `techno_convert` entity tags are declared in code but not shipped (only `techno_flesh.json` is in the jar); no other installed jar writes to `clanginghowl:` tags or to the effect (grep of all 196 installed jars: Measured).
- Where the description and the source disagree: the description says nothing about infection of pets or villagers; the source infects every `Animal` (`instanceof Animal`, no owner check) and every `AbstractVillager`, `Zombie`, `Witch` and `AbstractIllager` (`MobUtil.isHoDConvert`, `isReaperConvert`, `isHematomaConvert`, `isProwlerConvert`). The author did add an owner check to Internal Heat (`CHEvents`, `OwnableEntity` with a Player owner is skipped), so the pattern exists in the code and was not applied to Beyond Flesh. Measured by reading.
- Category: hostile mobs, structures and items (Mob and Sub Feature content).

## 5. Defaults

- Config: `ModLoadingContext.registerConfig(COMMON, CHConfig.SPEC, "clanginghowl.toml")` (Measured by reading). The pack ships no `config/clanginghowl.toml`, so the defaults below apply (state a). State b adds the keys listed in section 7.
- Main features on by default: `TechnoFleshBuff = true` (by game time), `MeteorShower = true` (every 15 days, 180 s, flashes on), `CameraShake = true`.
- Spawn defaults (weight, min, max group, `DaySpawn` = the day the mob starts to spawn, `-1` disables; Measured in the jar's constants):
  - Heart of Decay: weight 15, group 1 to 3, `HoDDaySpawn` 0 (from day 0).
  - Ex Reaper: 15, 1 to 2, day 15. Flesh Maiden: 15, 1 to 2, day 15. Hematoma: 19, 1 to 2, day 15.
  - Blood Spreader: 15, 1 to 3, day 15. Prowler: 10, 1, day 15. Carcass: 10, 1, day 15.
  - Bloody Copy: no key (it comes from Blood Spreader fights, see section 7).
- Key bindings: one mapping, `key.clanginghowl.curios` on `GLFW_KEY_Y`, category `key.clanginghowl.category` (`CHKeybindings.java`). Measured by reading. Y is not in the restricted set of the key rule (`.claude/refs/notes.md`: no function key except F5, no number, R, Z, X, C, V, G, B, Tab or left Alt for it), so the mod's default stands; the pack's `keybindings.txt` and `extra/options.txt` have no Y entry for it (grep: none). Compliant as a mod default.

## 6. Dependencies and side

- minecraft `[1.20.1]`: installed (Minecraft 1.20.1). Forge `[47,)`: installed (47.4.28).
- geckolib, mandatory, `[1.20.1-84-FORGE,)`: installed 4.8.4, pinned. In range by Maven ordering (4 is above 1; inference, not run).
- curios, mandatory, `[1.20-5.3.4,)`: installed 5.14.1. In range.
- jei, optional, `[0,)`: installed 15.56.0.205. In range.
- Nothing else is required (`mods.toml`, Measured by reading).
- Side: the dependency sides in `mods.toml` are all BOTH; the mod has no `clientSideOnly` (Measured by reading). It has client renderers, particles and the key, and server entities and events: `side = "both"`, as in the metafile.
- Libraries only Clanging Howl needs: none. GeckoLib has 9 other installed dependents (alltheleaks, irons_lib, irons_spellbooks, mowziesmobs, occultism, plus optional jtrans, simpleenemymod, superbwarfare, terramity). Curios has 13 other installed dependents (aether, botania, goety, irons_spellbooks, l2hostility, occultism, plus optional jtrans, l2library, mekanism, parcool, simpleenemymod, superbwarfare, terramity). Measured (`deps.py` over the 196 jars). Removing Clanging Howl removes no library.

## 7. Conflicts with the installed mods

### 7.1 Infection of owned animals (the question of the brief)

Owned mobs in the pack, by class (Measured by `javap` superclass unless noted):
- Touhou Little Maid `EntityMaid` extends `TamableAnimal`.
- Doggy Talents Next `Dog` extends `AbstractDog`, which extends `TamableAnimal`.
- Ice and Fire CE `EntityDragonBase` and `EntityHippogryph` extend `TamableAnimal`.
- `TamableAnimal` extends `Animal` in vanilla 1.20.1 (inference: the Minecraft jar is not in `installed/`; the code of Clanging Howl treats `Wolf`, a `TamableAnimal`, as an Animal).
- Guard Villagers `Guard` extends `PathfinderMob` (Measured): not an `Animal` and not infected. The villagers it guards are `AbstractVillager` and are infected.

Paths that apply Beyond Flesh to a mob (all Measured by reading, no owner check on any):
1. Heart of Decay melee (`HeartOfDecay.doHurtTarget`): a target with `isTechnoConvert` and `getMaxHealth() <= 25` gets the effect for 1000 ticks (2000 for an `Animal`, 300 for a Zombie, 12000 for a villager, 500 for an illager). Its target goal picks the same targets with max health 25 or less. Dogs and wolves are 20 HP (vanilla, inference); dragons are not picked by this path.
2. Ex Reaper INFECT attack (`ExReaper.doHurtTarget`): the effect for 300 ticks, doubled for an `Animal` (600). Its targets are villagers, illagers, witches, zombies, players and iron golems (goals at `ExReaper` lines 94-97), plus whatever hits it (`HurtByTargetGoal`). An animal gets the effect when it attacks the Ex Reaper.
3. Hematoma blast (`Hematoma`, `FakeExplosion.explodeHurt`): any `Animal`, `Zombie`, `Spider` or `AbstractVillager` in the blast gets the effect for 300 ticks, with a 2-damage hit. No health limit. Its targets are players and iron golems (goals at lines 83-84), so animals are hit when they stand in the blast.
4. Carcass spit (`Carcass`): 8 infectious `BloodTrailProjectile`s per volley (`setInfectious(true)`, Carcass.java 507). The Carcass targets `MobUtil.canInfect` within `DISTANCE` 16 (Carcass.java 427, 458). A hit by an infectious projectile gives the effect for 300 ticks (the projectile's `onHit`, `canInfect` test, Players excluded). The Carcass is the only source of infectious projectiles (grep).
5. Death of an infected mob: `CHEvents.onDeath`, if the victim has Beyond Flesh and is not on fire, spawns a Heart of Decay at the victim (no spawn rules, no config). Measured by reading.
- Not infecting: Flesh Maiden (it only refuses to attack infected mobs), Blood Spreader and its Blood Clot and Bloody Copy, Prowler. Hematoma's and Bloody Copy's projectiles are not infectious (the flag is set only by Carcass; default not read, inference).
- Time to conversion: the conversion starts at 60 ticks left. So an animal infected by Heart of Decay (2000 ticks) has about 97 s, by Ex Reaper about 27 s, by Hematoma or Carcass 300 ticks, about 12 s.

Owner's question: which config state removes every path that infects an Animal? None.
- Natural spawns stop with weight 0 (`CHLevelRegistry` adds a spawn only when weight > 0) or with `DaySpawn` -1 (the placement check returns false). Both remove natural spawns for that mob.
- Not removed by any config (Measured by reading):
  - Flesh nest, block `clanginghowl:technoflesh_nest`: `FleshNestBlockEntity` adds a Heart of Decay every 1500 ticks (750 with a living player within 16 blocks), directly (`new HeartOfDecay` + `addFreshEntity`), with no spawn rules and no config. The block is in the structures `extraterrestrial_nest_buried` (inference from the pool file name), `large_extraterrestrial_nest`, `research_station` and `research_station_buried` (block lists of the NBT files, Measured by reading the gunzipped data). The structure sets place them at random spread with spacing 50, 65 and 40 chunks (chunks: inference), in cold biomes (`has_structure` tags).
  - Consummate nest, block `clanginghowl:consummate_nest`, in `large_extraterrestrial_nest` and `research_station`: a player within 5 blocks (or a use of the block) starts 5 waves of 4, 5, 5, 4 and 3 mobs drawn from pools of Heart of Decay, Hematoma, Ex Reaper, Flesh Maiden, Blood Spreader, Prowler and Carcass, plus 1 (wave 4) and 2 (wave 5) Prowlers or Carcasses. `spawnMob` calls `type.create` and places the mob without spawn rules. Cooldown 30,000 ticks.
  - Meteor showers: `MeteorShower = false` stops them, except the operator command that forces one (`CHConfig.MeteorShower.get() || isForceMeteor()`). The 1 % Heart of Decay on a meteor hit goes with the showers.
  - Death of an infected mob (path 5): no config.
- So the infection of Animals can be lowered by config, not stopped. Stopping it entirely needs the mod removed, or a data pack that removes the structure sets (not tested; the pack ships none).
- What is left in the all-off state (natural spawns off, `MeteorShower` false): the items, blocks, curios, effects and enchantments; the research stations with their chests (and the nests, which still spawn Hearts of Decay and the consummate waves); `TechnoFleshBuff` on the techno-flesh mobs that still exist.

### 7.2 Cures and blockers for Beyond Flesh

- Iron's Spells 'n Spellbooks 3.16.4, `CleanseSpell` (Measured by reading the bytecode): removes every effect whose category is HARMFUL and which is not in `irons_spellbooks:cleanse_immune` from the entities for which `Utils.shouldHealEntity(caster, entity)` is true: the caster, an entity allied to the caster in either direction, or an `ALWAYS_HEAL` type that is not an `Enemy`. The tag `cleanse_immune` is `values: []` in the jar. Beyond Flesh is HARMFUL, so Cleanse removes it from an owned pet within the 6 x 6 x 6 box around the caster (3 blocks). Cast type LONG, cooldown 60 s, EPIC rarity, needs the spell in a spellbook. That an owned pet is allied to its owner comes from vanilla `TamableAnimal.isAlliedTo` (inference, not read). Whether a LONG cast finishes inside the 300-tick window of Hematoma or Carcass is not tested.
- Superb Warfare `LivingEventHandler.onEffectApply` (Measured by reading): denies HARMFUL effects to an entity that sits in an enclosed `VehicleEntity` seat. Beyond Flesh cannot be applied to a rider of an enclosed Superb Warfare vehicle (inference from the hook: Forge's `Applicable` event guards `addEffect`).
- L2 Hostility `MobEvents.onPotionTest` (Measured by reading): denies effects listed in the Curse Wrath immunity set (`ArmorEffectConfig`, data of L2 Damage Tracker) of a wearer with that curio. The set was not read; it applies to a curio holder only.
- Aether `EntityListener` denies only `preventInebriation`; Occultism `beholderBlindnessImmune` only blindness. Neither covers Beyond Flesh (Measured by reading).
- Also `MobEffectEvent.Applicable` denies in Goety (`LichEvents`, `PotionEvents`, `RobeEvents`, `StunnedEvents`), L2 Complements (`MagicEventHandler`), Mowzie's Mobs (`ServerEventHandler`) and Medical Remedies (`ModEvents`). Their conditions were not read; they are listed for the researcher, not checked for Beyond Flesh (Measured: the handler and the `DENY` call exist).
- Tags: none. The jar's own tags protect the `techno_flesh` types only (from Hematoma's blast and Heart of Decay's conversion). No installed jar mentions `beyond_flesh` or the `clanginghowl:` convert tags outside Clanging Howl (grep of all 196 jars: Measured).
- Milk and other item cures on mobs: not checked.

### 7.3 Same function, and options the installed mods already ship

- No installed mod does the same job (techno-flesh infection and conversion). Sculk Horde is another candidate of this comparison.
- Night and invasion pressure in the installed mods (state c): see the next block.
- `TechnoFleshBuff` stacks on L2 Hostility levels (`.claude/refs/notes.md`): the buff is `CHConfig.TechnoFleshBuff` (state a, b). Removing Clanging Howl removes this stacking.

### 7.4 Mixin scan (Measured)

- `mixin_scan.py` on the jar: 34 injector rows (CH's Mixins target FogRenderer, LevelRenderer, LightTexture, LivingEntity, ServerLevel, Minecraft and others, plus a `ModifyVariable` in `EnchantRandomlyFunction`). Output `ch-mixins.tsv`.
- `mixin_overlap.py` against `installed-mixins.tsv`: 87 pairs on the same class and method, 0 hard conflicts (no `@Redirect` or `@ModifyConstant` on the same call, no `@Overwrite`). The index holds injector rows of 151 jars (of 196 installed). The scan compares names as written. The overlapping methods with others: `FogRenderer.setupFog` and `setupColor` (Chloride, Distant Horizons, Oculus, L2 Complements, Embeddium's `Redirect` on `setupColor`), `LevelRenderer.renderSky` (Botania, Enhanced Celestials 2, Oculus, Embeddium), `LightTexture.updateLightTexture` (Distant Horizons, Oculus, Kerria-opt, Superb Warfare, Enhanced Celestials 2, Vanilla Backport), `Entity.getTeamColor` (Iron's Spells, L2 Hostility), `ServerLevel.tick` (Ad Astra, Immersive Optimization, Leaves Be Gone), `ServerLevel.<init>` (Ad Astra, Harium, ModernFix). None of them is on the infection path (not checked by hand beyond the names).

### 7.5 State c: what is left without Clanging Howl

Installed pressure (what the pack still gives at night, with sources):
- Zombie Awareness 1.13.1: `wanderingHordes = true` (`Features.toml`), `frequencyOfWanderingHordesPerPlayer` 30 (jar default; the unit was not read), zombie sound and light awareness on (`awareness_Light_OnlyZombies = false`), spiders and illagers in `enhancedMobs`. Measured for the keys; the wandering-horde code not read beyond its class names.
- Enhanced Celestials 2 (Default Lunar Events jar, Measured by reading the data): blood moon `monster` spawn multiplier 2.25, super blood moon 4.5; force surface spawning; `mob_spawn_distances` monster 64; sleeping blocked; village siege probability 0.5 (super blood moon 1.0). Frequency (0.1 a night, at least 4 nights apart) is from `.claude/refs/issues.md`, not re-read here.
- Simple Enemy 0.1.6-beta-hotfix: timed events per player every 1200 ticks (patrol, faction battle, cave extraction), and the village garrison on by default (from `.claude/refs/settings.md` and `issues.md`, read earlier, not re-read here).
- Improved Mobs 1.13.7: no spawn hooks found in its jar (0 hits for `MobSpawnEvent`, `NaturalSpawner`, `SpawnPlacementRegisterEvent`, `FinalizeSpawn`). It scales mobs (Measured by strings).
- L2 Hostility 2.5.19: `MobSpawnEvent.FinalizeSpawn` in `CapabilityEvents` only (levels spawned mobs, does not add any). Measured by strings.
- Guard Villagers 1.6.19: guards at the village golem piece (6 per village), defence, not pressure (`settings.md`).
- Vanilla hostile spawns and raids: not measured.
- Without Clanging Howl the lost pressure is its natural spawns (7 gated types), its nests and consummate waves (worldgen, the structures go with the mod), its meteor showers (which block sleeping), and the infection chain.
- Removal record entries (what to change when the owner removes it): `modpacks/ohm/mods/clanging-howl.pw.toml` and its `index.toml` entry (line 312), `docs/modlist.md` row 24, `.claude/refs/list.md` row 31, `.claude/refs/notes.md` lines 165 and 177 (the Clanging Howl entry and its `TechnoFleshBuff` stacking note), `.claude/refs/issues.md` lines 248-261 and 271 (the section heading and the Clanging Howl bullets), `.claude/refs/issues.md` line 432 (the infection audit entry), `.claude/refs/settings.md` line 407 (the `enhancedMobs` exclusion) and the Clanging Howl bullet of the section at line 414 (its heading names Clanging Howl), `.claude/refs/comparisons/index.md` row 123 (the mob-difficulty row) and the invasion-faction comparison. No config file to delete (none shipped).
- Existing worlds: blocks and entities of a removed mod become missing in saved chunks; the effect on the world is not tested (inference).

## 8. Issues

- Compatibility: tracker #12 (open, 2026-07-15): night-vision goggles flicker and crash with BlockShot (not installed). Tracker #4 (open): minor incompatibility with Caverns and Chasms (installed status not checked). Tracker #8 (open): drill against Waystones under a custom tier data pack.
- Conflicting: none found by the Mixin scan (section 7.4). Not tested in game.
- Bugs: tracker #6 (open): log spam with a handheld drill.
- Heavy: not measured (the jar is 5.4 MB; 286 Java sources in HEAD).
- Complicated: the infection and conversion chain (section 7.1), 8 techno-flesh types with their own AI. Claimed by the mods.toml description; read in the source.
- Game balance: `TechnoFleshBuff` (stacks on L2 Hostility, `notes.md` 177), meteor showers blocking sleep, and the infection of every Animal (section 7.1), which the owner reports as the main problem. Reported in `.claude/refs/issues.md` 432 (open).
- Owner-facing: no tracker issue about infection, owners or pets (7 open issues read, keyword search 0 hits).

## 9. Checks

`Func ✓ · Future ✓ (tracker, last release and commit read; no stated direction) · DL ✓ (CurseForge 537,528; Modrinth none) · Build ✓ (jar 1.1.0, mods.toml and dependencies read; not run) · Conf ✓ (151 jars indexed of 196 installed; 87 same-method pairs, 0 hard conflicts)`

## 10. Not checked

- Nothing was run: no game, no server, no TPS, no spawn counts, no conversion time. The timings in section 7 are from the code.
- Vanilla source (not in `installed/`): `TamableAnimal extends Animal`, `isAlliedTo` of a tamed mob, `Mob.convertTo` (whether the owner and the inventory are copied; the brief says they are lost, the code does not show it), and the maid's max health.
- Source versus jar: the clone is HEAD (2026-06-01), not a tag. Spot checks match the jar (defaults, the nest tick of 1500, the effect category, the infection sites). The whole source was not compared.
- Not read: the body of Zombie Awareness's wandering-horde code and the unit of its frequency; Simple Enemy's config spec (its numbers come from `settings.md`); Enhanced Celestials 2's event chance (from `issues.md`); the L2 Damage Tracker immunity data; the `DENY` conditions of Goety, L2 Complements, Mowzie's Mobs and Medical Remedies; milk and other item cures.
- CurseForge comments and reviews: not read (the API gives counts and files, not reviews).
- Official site and wiki: not searched.
- Not verified: whether the nests' buried variants are the ones the pools pick (inference from file names); the structure spacing in blocks (values are in chunks, inference); the Carcass projectile default of non-Carcass shooters (inference).
- Open question for the owner (not decided here): the owner's rule that a config switch or a cure must exist is not met by config alone (section 7.1). The Iron's Spells Cleanse cure is real for allied pets within 3 blocks, if the owner accepts a player action in time.
