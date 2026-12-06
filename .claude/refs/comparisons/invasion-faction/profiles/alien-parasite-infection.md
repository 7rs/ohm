# Profile: Alien Parasite Infection (alien-parasite-infection)

Topic: invasion-faction. Written by mod-profiler, 2026-12-06. Facts only; no ranking.

Top line: the jar loads on Forge 1.20.1 (mods.toml loaderVersion [47,), minecraft [1.20.1]). It is an alpha (0.0.6), last file 2025-08-23, about 15 months without a release. Its infection is not a conversion: it damages the entity it touches (no owner check, no tame check, no config, no cure in the code read). It does not convert or delete owned mobs, but it does kill them through ordinary combat and through its effect. Labels used below: Measured (the jar, the API, a command run), Measured by reading (bytecode read with `javap -p -c`, `mods.toml`, the data files), Claimed (listing or API text), inference.

## 1. Identity

- Name: Alien Parasite Infection. Kind: mod (Forge, 1.20.1). Measured (API).
- Modrinth slug `alien-parasite-infection`: https://modrinth.com/mod/alien-parasite-infection (project id 32colUjf). Measured (API).
- CurseForge: no page found. The slug gives a 404 on `api.cfwidget.com` (Measured). No search by title was run, so an entry under another slug is not ruled out (not checked).
- Repository: none listed (Modrinth `source_url` null, `issues_url` null, `wiki_url` null, `discord_url` null). Measured (API). Claimed: no public source.
- Official site and wikis: none listed. Measured (API). The jar's `displayURL` is https://mcreator.net, which is the mod maker, not the mod's site. Measured (mods.toml).
- Author and team: CatSlava123 (owner, the only team member); `authors="CatSlava123, MCreator"`; built with MCreator (per `credits`). Measured (API, mods.toml).
- Licence: `LicenseRef-All-Rights-Reserved` (Modrinth license field). Claimed (API).

## 2. Release

- Newest file for 1.20.1 Forge: version 0.0.6 (alpha), file `alien_parasite_infection-0.0.6-forge-1.20.1.jar`, published 2025-08-23T12:29:45Z, release type alpha, size 6,625,468 bytes. Measured (API).
- Hash: SHA-1 `906eaa3c10f41f446d4e5a05002f26b592ce0785`, which matches the API SHA-1 of the downloaded file (Measured: `sha1sum` against the API value). SHA-512 is in the API (not re-computed).
- Loader and range as the jar reads them: `modLoader="javafml"`, `loaderVersion="[47,)"`; `minecraft` `[1.20.1]` mandatory. Measured by reading (mods.toml). The Modrinth listing says loader forge, game version 1.20.1, environment client_and_server. Consistent.
- Versions on Modrinth: 6 files, all 1.20.1 Forge (0.0.1 to 0.0.6). Newest is 0.0.6. Measured (API).
- Loads on Forge 1.20.1: yes, by the metadata (Measured by reading). Not run in a game (not checked: see section 10).

## 3. Downloads and future

- Modrinth: project downloads 12,346; file 0.0.6 downloads 12,073 (counted on 2026-12-06, the date of the API read). Measured (API). Followers 7.
- CurseForge: none (see section 1). Not checked.
- Release history on Modrinth: 0.0.1 2025-08-12 (unique file date in the version list), 0.0.2 2025-08-13, 0.0.3 and 0.0.4 2025-08-15, 0.0.5 2025-08-17, 0.0.6 2025-08-23. Then nothing. Project `updated` 2025-08-23. Measured (API).
- Last release: 2025-08-23 (0.0.6). Last commit: none (no repository). Not checked.
- Open and recent issues: no issue tracker (issues_url null). Modrinth comment thread (`thread_id` v2U3NFd3): 0 messages. Measured (API). So there are no user reports on Modrinth to cite.
- Direction stated by the author: none found in the listing beyond the description. Claimed.
- Maintenance status: no release for about 15 months at 2026-12-06 (Measured, date arithmetic); the author's activity after 2025-08 not visible (inference: stopped or abandoned, not proven).

## 4. Function

Claimed (listing): "The mod adds 6 mobs (Semi Xenoid Human, Xenoid Human, Xenoid Creeper, Xenoid Golem, HIVE MIND STAGE 1, Xenoid Infecter), 3 weapons (Shurikens, scythes, and swords made of Strong Bones), and changes the moon to the Great Mind of the Xenoid!"

Measured by reading (classes and data; the listing and the code differ in count, see below):

- Entities registered (`AlienParasiteInfectionModEntities`): aberrant_human, xenoid_human, hive_mind_stage_1, xenoid_creeper, xenoid_infecter, xenoid_iron_golem, xenoid_troop, xenoid_juggernaut, xenoid_mine, plus `infect` (MISC category, not a spawn), and a shuriken projectile. The listing says 6 mobs; the jar has 9 living types plus the projectile and `infect`. Listing and code differ (Measured).
- Items: bone and xenoid armour sets, living sword, living scythe, shurikens, hard bone blade, living core (a Curios bauble), parasite, xenoid blood bucket, steel ingot, and 8 spawn eggs. Measured by reading (item classes, lang file).
- Blocks and fluid: `xenoid_flesh` (a plain Block, no random tick found) and a `xenoid_blood` fluid with its bucket. Measured by reading.
- Biome: `xenoid_zone` (fog and sky colour, one ambient sound, no features, no spawners). Measured by reading (worldgen JSON).
- Effect: `itsensesyou` (ItsensesyouMobEffect), an infection effect. It is the only effect of the mod that changes health. Measured by reading.
- Damage type: `infection` (exhaustion 1, scaling always, effects burning). Measured by reading.
- Phases: a points game-rule `xenoidPoints` (int, category MOBS) and 9 phase advancements; a player tick (`DsgfdgdProcedure`, `DsfsfProcedure`) drives the points and phases. The phase code was not decoded in full (not checked).
- The moon: the listing says the moon changes to the Great Mind. Not checked in the bytecode (not decoded).

How the infection works (Measured by reading, the bytecode of `ItsensesyouKazhdyiTikVoVriemiaEffiektaProcedure`, `VsfsfsfProcedure`, `ItsensesyouMobEffect`):

1. An entity whose type is in the tag `alien_parasite_infection:infected` (the 8 pack mobs: aberrant_human, xenoid_human, xenoid_creeper, hive_mind_stage_1, xenoid_infecter, xenoid_iron_golem, xenoid_troop, xenoid_juggernaut) that hits a living entity (`LivingAttackEvent`, server side) adds the effect `itsensesyou` to the victim, for 50 ticks at amplifier 0. The bytecode shows the attacker's tag test, a LivingEntity test and a server-side test. I did not separately confirm that the victim's type is excluded from the effect.
2. The effect's tick (`applyEffectTick` on every tick, `isDurationEffectTick` returns true) has two branches, read from the bytecode:
   - Entity in the tag `infected` (the pack's own mobs): setHealth to current + 1 while below max. So the pack's mobs heal 1 HP per tick under the effect.
   - Any other living entity (players, tamed animals, villagers, guards, dragons, and any other mod's mobs): if the amplifier is below 4, it takes 0.5 damage per tick, but only while its health is above 1, so this branch cannot take it below 1 HP by itself. If the amplifier is 4 or more, it takes 5 damage per tick with no floor. Amplifier 0 is what the attack gives.
3. A second application: `SfsfsfsProcedure` gives `itsensesyou` for 100,000 ticks (about 83 minutes) at amplifier 0 to a living entity under conditions I did not decode. `DsfsfProcedure` (player tick) applies or refreshes the effect for players in `xenoid_zone` with the Xenoid armour, and calls removeEffect for it in a branch after its armour tests (the exact condition was not decoded). `YayayaProcedure` (LivingDeathEvent) is a death hook; its details were not decoded.
4. No owner check: the code does not read `OwnableEntity`, `TamableAnimal`, `getOwner`, or villager, dog, maid or dragon classes (grep of all classes: none). No config (no `ForgeConfigSpec`, no config file). No entity-type exclusion beyond the `infected` tag, which holds only the pack's own mobs (`data/alien_parasite_infection/tags/entity_types/infected.json`, `replace: false`). Measured by reading.
5. No conversion: nothing in the code turns a mob into another type or removes an owned mob. A tamed animal is hurt (by the effect and by combat), not converted, and it is not removed by the effect. The Xenoid mobs' own AI targets only `Player` (`NearestAttackableTargetGoal` with `Player.class`, measured for the troop and mine entities; the human entity has the same goal, its target class was not read), so a tamed animal is attacked only in retaliation or when it attacks a pack mob (inference from the goals, not run).
6. Cure: none found. The bytecode has no milk handler and no item or command that removes the effect from a mob. The only removeEffect calls read are in `DsfsfProcedure` (player tick, armour condition) and in `LivingCoreBaubleIsUnequippedProcedure` (for a different effect id: not decoded). Measured by reading; a full grep for `milk` was run and found nothing.

Effect on the world (Measured by reading):

- Blocks: no block placement or destruction by the infection. The `infect` entity runs `fillbiome ~ ~ ~ ~ ~ ~ alien_parasite_infection:xenoid_zone` commands (through the server command dispatcher, queued with `queueServerWork`) and then discards itself. The change is a biome change of the cell at its position, not blocks. Biome change is a visible change; no block change.
- Explosions: the Xenoid Creeper explodes on death with radius 5 (`Level.explode` with `ExplosionInteraction.MOB`); the Xenoid Mine explodes on death with radius 8 (same interaction). `MOB` interaction respects the `mobGriefing` game rule (inference from the Mojang mapping of ExplosionInteraction, not run). So these mobs break blocks like a creeper.
- Spread: no block spreads by itself (no random tick found for `xenoid_flesh`, `xenoid_blood` or the fluid; grep). The infection spreads only by attacks from a pack mob (the effect on the victim), and by natural spawns.
- Spawns: 8 monster types are added to every biome (`forge:add_spawns`, biomes `forge:any`) with weights 100, 50, 100, 75, 25, 25, 25, 100 and group sizes of 4 or 1–2 (Measured by reading, biome modifier JSON). The pack's spawns use the MONSTER category, so they share the monster cap with vanilla hostiles (inference). This is the largest effect on the world: the mobs appear in every biome, at night or in the dark as monsters do (inference: the MONSTER rules were not read).
- Chunk loading: none found (no forceload or chunk ticket call in the bytecode; grep). Measured by reading.
- The start: spawns happen by themselves at the monster rate; the effect starts on the first attack by a pack mob. No player action is needed for the spawn.

What it does not do (Measured by reading or by the absence of code): no owner or tame logic, no config switch, no cure, no conversion, no block spread, no chunk loading, no network or client-side mechanic beyond the renderers, no mixin (no mixin config, see section 7).

Category: mob and invasion-like hostile content with items and a biome; not a faction system and not an infection of player bases. Inference from the content list.

Description and source disagree on: the number of mobs (6 claimed, 9 living types measured); the "Xenoid Golem" name in the listing is `xenoid_iron_golem` in the code.

## 5. Defaults

- No config file and no `ForgeConfigSpec` (grep of all classes): there are no settings to default. Measured by reading.
- The infection is always on: there is no switch. The effect and the spawns are active from the first load (Measured by reading, the spawn modifiers have no condition).
- Default key bindings: no `KeyMapping` and no `RegisterKeyMappingsEvent` in any class (grep). The mod ships no keys. Measured by reading. Key rule in `.claude/refs/notes.md`: not affected.
- Game rule added: `xenoidPoints` (int, category MOBS), default value read as the constructor value (not decoded in full: not checked).

## 6. Dependencies and side

Modrinth dependencies (API, `dependencies` of 0.0.6, all `required`): project vvuO3ImH (= Curios API, slug `curios`), 8BmcQJ2H (= Geckolib, slug `geckolib`), LNytGWDc (= Create, slug `create`).

Jar (`META-INF/mods.toml`, Measured by reading): `minecraft` `[1.20.1]` mandatory; `curios_api` `[0,)`, `geckolib` `[0,)`, `createnew` `[0,)`, all `mandatory=false`, side BOTH, ordering NONE.

So the jar says all three are optional, the listing says all three are required. Also `createnew` is not the Create mod id (Create's id is `create`, its installed jar is `create-1.20.1-6.0.8.jar`); so the Create line in mods.toml names no installed mod (inference from the names; not run). The code has no `com/simibubi` reference (grep), so Create is not used at class level.

Installed check (`<work dir>/installed/`, `modpacks/ohm/mods/`):

| Dependency | Needed by | Installed | Version | In range | Note |
|---|---|---|---|---|---|
| Curios API (`curios_api`) | the living core bauble, slots and renderers (5 classes reference `top/theillusivec4`) | yes | 5.14.1 (installed/curios) | `[0,)`: yes | Pinned by the pack at 5.14.1 |
| GeckoLib (`geckolib`) | 29 classes (`software/bernie`), renderers and animations | yes | 4.8.4 (pinned) | `[0,)`: yes | The jar does not state the minimum GeckoLib version it was built against (not checked) |
| Create (`createnew` in mods.toml, `create` in Modrinth) | no class reference | yes | 6.0.8 | `[0,)`: yes for `create`; the `createnew` id matches nothing | Not used at class level |

Side: Modrinth `client_side` required and `server_side` required; `environment` client_and_server (Claimed, API). The jar contains `client/` packages (renderers, models, particles) and common packages (entities, items, procedures). Side from the jar: both, with client classes present; no `@OnlyIn` check was read (not checked). Practical side for the pack: both (the metafile should be `side = "both"` unless the pack's rule says otherwise: the owner's decision; notes only).

Not in the pack's `mods/` yet: this candidate is not installed (the installed index has no alien-parasite-infection file).

## 7. Conflicts with the installed mods

Mods with the same function (inference from the installed list and the content; `.claude/refs/notes.md` and `.claude/refs/issues.md` were not opened for this profile, so the records are not compared here):
- Clanging Howl (installed, `mods/clanging-howl.pw.toml`): an infection of Animals by convert. This candidate's infection is damage plus a health effect, not a conversion. The function overlaps on "infection of mobs in the world", not on the mechanism.
- Zombie Awareness, Enhanced Celestials 2 (blood moon events), Improved Mobs, L2 Hostility, Simple Enemy: not infection mods. They change the monsters that spawn. This candidate's 8 monster types join the same monster pool (inference).
- Deeper and Darker (installed): sculk and ancient city content. No shared registry id (the candidate uses only `alien_parasite_infection:` ids) and no sculk or ancient city block or structure in this jar (grep of the data files: none). Overlap with Deeper and Darker: none found (Measured by reading the names of the data files). Vanilla Backport: no overlap found; the candidate ships only the replaceable and mineable tag files, with `replace: false` (Measured by reading).

Options the installed mods already ship that do the same job: not applicable. The candidate has no option; the installed mods' options for hostile spawns (Zombie Awareness, Enhanced Celestials 2, L2 Hostility) are not compared here.

Mixin scan (`mixin_scan.py` run in `<work dir>/alien-parasite-infection/` on the jar): 0 injector rows from 0 jars (the jar has no `*.mixins.json` and no mixin class, Measured by reading). Overlap against `<work dir>/installed-mixins.tsv` (11,278 injector rows from 151 installed jars, of 196 installed; Measured): 0 hard conflicts, 0 soft overlaps (`mixin_overlap.py` output empty). Hard conflicts: none. The candidate is not a mixin mod, so the mixin scan cannot reveal a conflict through its own code; conflicts would show only as event or capability clashes (not checked).

Event-level interaction with installed mods (inference, not run): the spawn modifiers apply to every biome, so the pack's 8 monster types join the monster spawn of L2 Hostility, Improved Mobs and Simple Enemy, which hook `EntityJoinLevelEvent` (grep of their classes: the event name appears in each). Whether they treat these mobs as enemies was not checked.

Owned mobs (the owner's question 1): the effect and the attacks reach tamed mobs. Touhou Little Maid maids, Doggy Talents Next dogs, Ice and Fire CE dragons and hippogryphs, Guard Villagers and villagers are not in the `infected` tag. A pack mob that attacks them infects them (effect on the victim, 50 ticks, amplifier 0), which hurts them, down to 1 HP from the effect alone. The attacks of the pack mobs can kill them. Nothing converts them or deletes them through this mod. Inventory loss would be the normal death drop of each mod, not checked.

World effects (owner's question 2): block placement and destruction only by the creeper-like explosions of the Xenoid Creeper (radius 5) and Xenoid Mine (radius 8), on death. No block spread. Biome change of the `infect` entity. Spawns in every biome. Config keys: none. Default: on.

Server cost (owner's question 3): per tick: the server-tick handler runs a queue of work items (`AlienParasiteInfectionMod.tick`, a list copy and removal per tick, cheap); the player tick (`DsfsfProcedure`) checks the armour and the biome of each player each tick; the infection effect runs once per tick per affected entity; `fillbiome` commands are issued only by `infect` entities. No cursors or chunk scans found. Entity count: the spawn weights above, group size 4. No TPS report found (not checked: no issues, no thread messages).

Distant Horizons, Embeddium, Oculus: the mod has client renderers and models (not a shader). No shader code or Embeddium-specific code was read. Not checked. Its `xenoid_zone` biome sets fog and sky colour, which the LOD renderer may show (inference).

## 8. Issues

- Compatibility: no issue tracker, no thread messages, no reviews (Measured: API). None to cite.
- Conflicting: none found by the mixin scan. Not checked for event clashes beyond the spawn event noted above.
- Bugs: none reported. Not checked. The mods.toml `createnew` id names no installed mod (Measured by reading); the mods.toml marks the three dependencies optional while the listing marks them required (Measured by reading and API). This is a metadata inconsistency to note, not a verified bug.
- Heavy: none reported; the spawn weights are high (group size 4, weight 75 to 100 for four types) (Measured by reading).
- Complicated: none reported.
- Game balance: the infection of a tamed mob is not a conversion, but it is a health drain of 0.5 HP per tick for the entity, and the effect is not removed by any cure (Measured by reading). This is the main negative for the owner's question.

## 9. Checks

`Func` ✓ (read from the bytecode and data files; the listing's count differs), `Future` ✓ (API: last release 2025-08-23, no tracker), `DL` ~ MR (Modrinth 12,346 project and 12,073 on 0.0.6; CurseForge not found by slug), `Build` ✓ (Forge 1.20.1, mods.toml read, sha1 matches, dependencies checked against installed jars), `Conf` ✓ (0 hard conflicts; 0 mixin rows from this jar; index of 151 installed jars with mixin rows, 196 installed).

## 10. Not checked

- Run in a game: no game, no server, no Forge test was run. All behaviour is from bytecode (`javap -p -c`, Measured by reading), so the exact numbers (0.5 HP per tick, 5 HP per tick, the 50-tick duration) are the code's values, not observed ones.
- Undecoded code: the trigger of `SfsfsfsProcedure` (the 100,000-tick effect), the full branch of `DsfsfProcedure` (the removeEffect condition), `YayayaProcedure`, the phase code (`DsgfdgdProcedure`), the moon change, the exact `infect` spawn source, `AlienParasiteInfectionMod.tick` beyond its queue. Reason: time and the bytecode's size; the owner's question does not depend on them except the removal branch (noted as the one exception to "no cure").
- No source repository: no clone was possible; the behaviour is from the jar only.
- CurseForge: no page by slug (404); no title search run.
- Modrinth comments: the thread has 0 messages; no other reviews or issues exist to read.
- Reviews outside Modrinth (Discord, YouTube): not searched.
- Other mods' code: the claims about L2 Hostility, Improved Mobs and Simple Enemy hooking the spawn event are from grep of their class names only, not read.
- Natural spawn rules and mob caps: not read; the claim that the pack's mobs share the monster cap is inference.
- Distant Horizons, Embeddium and Oculus: not read.
- Inventory loss of maids, dogs and dragons on death: not checked (the owner's mods' death code).
- Licence: Modrinth says All Rights Reserved; the terms of use for a pack were not read (Claimed).
