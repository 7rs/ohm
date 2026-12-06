# Profile: SCP-149, The Blood Flies (`scp-149-the-blood-flies`)

Topic: invasion-faction. Profiled 2026-12-06 by mod-profiler. Facts only; the comparison is the synth run's. Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/scp-149-the-blood-flies/` (jar, CurseForge copy, javap output, Mixin rows, overlap report).

Stopper: none. The 1.20.1 Forge file loads on Forge 1.20.1 by `mods.toml` (read from the jar).

Labels: **Measured** = run or downloaded and checked by hash or tool; **Measured by reading** = read from the jar bytecode (`javap -p -c -constants`, unzip) or from a file of the jar; **Claimed** = listing, API or author text; **inference** = my conclusion from the read facts. Obfuscated names that I could not resolve are marked "unresolved".

## Identity

- Name: SCP-149, The Blood Flies. Mod id `blood_flies`. Slug `scp-149-the-blood-flies`. Kind: mod (MCreator-made, Claimed in the listing and `mods.toml`).
- Modrinth: https://modrinth.com/mod/scp-149-the-blood-flies (project id `BO5hYbJ9`, categories `mobs`, loaders `forge`, game versions 1.19.2, 1.19.4, 1.20.1). Modrinth environment: client and server required (Measured, API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/scp-149-the-blood-flies (project id 1333140) (Measured, cfwidget API and CurseForge page).
- Repository: none. Modrinth `source_url` and `issues_url` are null, the CurseForge page lists none (Measured, API).
- Official site: none. Wiki: none (Modrinth `wiki_url` null). Author: Zcoper (Claimed, Modrinth body). Discord https://discord.gg/akP56NtmVQ and Ko-fi are linked on the Modrinth page (Claimed).

## Release

- Newest file for 1.20.1 Forge on Modrinth: version `1.0.0`, version id `aKztakj1`, file `BloodFlies-forge-1.20.1-1.0.jar`, 318,356 bytes, published 2026-06-10T00:42:31Z, type `release`. SHA-1 `68ebc3b736534515057ddc3256843dcdf351f59d` (Measured: the downloaded file matches the API hash).
- The CurseForge file of the same name (file id 6918778, uploaded 2025-08-23) has the same SHA-1 (Measured: downloaded from the CurseForge file host). So the Modrinth file is a re-upload of the CurseForge file, not a new build. The date 2026-06-10 is the Modrinth publish date.
- Loader and range (`META-INF/mods.toml`, Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, dependency `minecraft` `[1.20.1]`. Forge 47.4.28 and Minecraft 1.20.1 are in range. The listing's `forge` tag matches the jar.
- Only one 1.20.1 file exists on either site (the CurseForge file list has three files: 1.19.2, 1.19.4, 1.20.1, all version 1.0).
- Loads on Forge 1.20.1: yes by `mods.toml`. Not run in a game.

## Downloads and future

- Downloads: Modrinth 27,957 total (API, 2026-12-06), 2 followers. CurseForge 91,437 total (cfwidget API, 2026-12-06; cfwidget is a third-party mirror of the CurseForge counts, Claimed). The per-file CurseForge counts are 0 or 1, so they are not useful here.
- Last release: 2026-06-10 on Modrinth (re-upload); 2025-08-23 on CurseForge (the last CurseForge upload). The CurseForge files page (read 2026-12-06) shows no file after 2025-08-23.
- Last commit: none (no public repository).
- Author statement: the Modrinth body says "Updates continue on Curseforge" (Claimed). The CurseForge file list shows no newer file, so the statement is not borne out by the files (Measured on the list, not on the author's intent).
- Open issues: no issue tracker (Modrinth `issues_url` null, no repository). CurseForge shows 1 comment (count only; text not read). No issues found in a web search (standard search, no bug report for the 1.20.1 build).
- Direction: none stated beyond "updates continue on Curseforge" (Claimed).

## Function

- What it is for: a hostile flying mob (`blood_flies:blood_fly`, Monster category, 20 max health, attack 3.0, Measured by reading of `createAttributes`) that infects its victims with the effect SCP-149-A and lays eggs in them (Claimed in the description, and Measured by reading in the code).
- What it does (Measured by reading, `BloodFlyEntity`, `BloodFlyAttackProcedure`, `SCP149AOnEffectActiveTickProcedure`):
  - Targets (goals in the constructor): the nearest `Player`, `Villager` or `WanderingTrader` (NearestAttackableTargetGoal for each class) and the last attacker (HurtByTargetGoal). It does not target animals, tamed mobs, maids, dogs, dragons, guards or other mobs unless they hit it first.
  - Bite (LivingAttackEvent, source = a Blood Fly): the target, a LivingEntity, gets SCP-149-A for 400 ticks when the roll succeeds: target armor below 12 gives a 50 % roll, armor 12 or more gives a 6 % roll. The effect is applied only through the attacker check, so it is not a general attack event for all mobs. The infection is skipped when the target already has the effect (inference from the call order). The event subscription (`@SubscribeEvent` annotation) is present in the procedure class, but I did not trace its registration.
  - SCP-149-A (`MobEffect`, category HARMFUL, duration-tick effect, Measured by reading): each tick, if the entity is not a flying player and not in a state the check at the start of the tick names (unresolved, `m_6060_`), then with a 2 % chance it takes 2.0 damage (1 heart) from a damage type (unresolved, `f_268433_`), and with a 3 % chance it spawns a `blood_fly_egg` at its position (the egg is spawned for any living entity with the effect, not only players: inference from the branch order). Over 400 ticks that is about 8 hits of 2.0 and about 12 eggs (inference from the rates; no regeneration counted).
  - Eggs hatch after a server-side timer (queued 300 ticks and 40 ticks, Measured by reading of the egg procedure) into larvae, and larvae spawn Blood Flies (Measured by reading of the larva procedure, not traced in detail).
  - A Blood Fly dies to a Bat within a 4-block box: the tick of each fly looks for `Bat` in a 4 x 4 x 4 box and deals 100 damage (Measured by reading).
  - Natural spawn: `forge:add_spawns` in any biome, weight 12, group 3 to 7 (Measured, `data/blood_flies/forge/biome_modifier/blood_fly_biome_modifier.json`). The spawn predicate returns true only when no Blood Fly is in the loaded level's 9999-block box (`List.isEmpty()`) and two level checks pass (one level state and one position check; names unresolved). So a natural spawn happens only when none is loaded (inference from the predicate). It is "a few instances" in practice (Claimed in the FAQ: "there can only be a few instances").
- What it does not do (Measured by reading): no block is placed, changed or removed (no block-changing call in the class constants, the only block read is a light-level query in the spawn code); no explosion; no chunk forcing; no item, inventory or ownership change; no conversion of an entity to another type; no network packet other than the vanilla entity spawn packet (`NetworkHooks.getEntitySpawningPacket`). It does not kill an infected entity outright; it kills by the effect's damage over time.
- Where the description and the code disagree: the listing says "every bite risks infection" and that the infestation "may overwhelm entire villages" (Claimed). The code gives 50 % or 6 % per bite and a spawn cap by loaded flies; the village outcome is not measured. The listing says "Config File not included": agreed, there is no config (see Defaults).
- Category: mob (Modrinth `mobs`). Not an invasion faction, not a horde: no structure, no feature, no dimension, no quest, no faction AI.
- No tamed-mob handling: no `TamableAnimal`, `OwnableEntity`, `isTame`, `getOwner` or owner check anywhere in the jar (Measured: grep over the jar's classes, none).

## Defaults

- No config file and no config spec in the jar (Measured: no `ForgeConfigSpec` or `ModConfig` reference, no config file). So there is no switch for the infection, the spawn, or the flies. Settings: none.
- Entity tag: none (Measured: no `tags` file in `data/`; the only data file is the biome modifier). No entity type tag or blacklist exists to exclude owned mobs.
- Main feature on by default: yes. Natural spawn and infection both run as soon as the jar is loaded and the biome modifier applies (inference from the code).
- Removing the spawn without the jar: a datapack file at the same path as the biome modifier would override it (inference from Forge's data-driven biome modifier loading; not tested).
- Key bindings: none. No `KeyMapping` reference in the jar (Measured). Nothing to put in `keybindings.txt` or `options.txt`. The key rule of `.claude/refs/notes.md` does not apply.
- Resource files: a resource pack folder in the jar (sounds, textures, GeckoLib animations); no `options.txt` change.

## Dependencies and side

- `geckolib`: `mods.toml` lists it as `mandatory=false` with `[0,)`. The classes reference GeckoLib directly (`GeoEntity`, `GeckoLibUtil` in `BloodFlyEntity`, `BloodFlyEggEntity` and `LarvaEntity`, Measured by reading), so a game without GeckoLib would fail when these entities load (inference). The description says "Requires Geckolib" (Claimed) and the Modrinth dependency list names GeckoLib's project (`8BmcQJ2H`, which is Geckolib, Measured by API) as required. In practice it is required.
  - Installed: `geckolib-forge-1.20.1-4.8.4.jar` (in `installed/geckolib/`). Range `[0,)` accepts 4.8.4. GeckoLib stays at 4.8.4: this jar does not change it.
- `minecraft` `[1.20.1]`, mandatory (jar).
- No other required dependency: no Puzzles Lib, Architectury, playerAnimator, Cloth Config or Curios is needed (jar).
- Side: `mods.toml` has no `clientSideOnly` and no `serverSideOnly`, and the entities, effect, spawn and sounds are server logic. So `side = "both"`. Modrinth agrees (client and server required). The packwiz metafile of an added copy would be `both`, and the client renderers (three) run only on the client.
- Installed mods required by it: none beyond GeckoLib.

## Conflicts with the installed mods

- Same function as an installed mod: Clanging Howl (installed) infects animals and turns them into monsters. Different mechanism (blood flies, a bite chance, an effect with damage and eggs, not a conversion), same category. Both would reach owned mobs that they hit. The Clanging Howl behaviour is not read here.
- Options the installed mods already ship that touch these flies: none found. The flies are not in any installed config file that I read by name (the pack's `config/` and `.claude/refs/settings.md` have no Blood Fly key, and this jar has no config to set). Not checked beyond the names.
- Mixin scan (`mixin_scan.py` on the jar): 0 rows from 0 jars. The jar has no Mixin config (`mods.toml` and the file list show none) and no Mixin annotation. So no Mixin hook can conflict with an installed mod.
- Mixin overlap (`mixin_overlap.py` against `installed-mixins.tsv`): no candidate rows, so 0 hard conflicts (`@Redirect` or `@ModifyConstant` on the same call, or an `@Overwrite` on a hooked method). The index holds 11,278 injector rows from 151 installed jars (of 196 installed jars; 45 have no Mixin rows). Report: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/scp-149-the-blood-flies/overlap.md`.
- Deeper and Darker (installed): the jar has no sculk block, no structure, no feature and no dimension (Measured: the only data file is the biome modifier). No overlap by reading.
- Vanilla Backport (installed): no Mixin rows in this jar, no overlap by reading.
- Entity ids `blood_flies:blood_fly`, `blood_flies:larva`, `blood_flies:blood_fly_egg` and the effect `blood_flies:scp_149_a`: the namespace `blood_flies` against the installed namespaces was not checked.
- Owned mobs (the owner's point): no check of owner, type or tame in the jar (see Function). So a maid, dog, dragon or hippogryph that a fly bites is infected like any other mob, and there is no cure in the jar. Milk clears all effects in vanilla (inference from the vanilla rule; the jar has no milk handling). Nothing in the jar converts an owned mob or removes its inventory; the infected mob keeps its owner and inventory, and the only loss is the damage over time.
- Server cost and mob interaction with L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2, Simple Enemy, Distant Horizons, Embeddium and Oculus: not checked in their code. Two facts from the jar: the flies are `Monster` subclasses in the MONSTER category, so they are hostile mobs for any mod that scales `Enemy` mobs (inference: vanilla `Monster` implements `Enemy`, not read here); and the three renderers and GeckoLib models run only on the client (Measured by reading the renderer classes' names and the GeckoLib use).

## Issues

- Compatibility: none found in the tracker (no tracker). The 1.20.1 build is the only one for 1.20.1; no web report for 1.20.1 (standard search).
- Conflicting: none by Mixin; the owned-mob point above is a design fact, not a conflict with a mod (Measured by reading).
- Bugs: none reported. The listing's FAQ mentions console spam and spawn conditions for older versions (Claimed, "[OLD]" tags).
- Heavy: not measured. Known TPS reports: none found (a web search found only unrelated crash logs, no SCP-149 TPS report). Inference of cost, not measured: each fly runs a 4-block entity query each tick, and each natural-spawn check for the fly runs a 9999-block entity query, so the cost grows with the number of loaded entities.
- Complicated: none noted.
- Game balance: infection on a bite (50 % under armor 12, 6 % above, 400 ticks), eggs (about 12 per infected mob in 400 ticks, inference), and the listing's claim that the swarm "may overwhelm entire villages" (Claimed). Not measured in game.
- Licence: `mods.toml` says Academic Free License v3.0 (Measured). Modrinth lists `LicenseRef-All-Rights-Reserved` with an empty name (Measured, API). The Modrinth body says "You are all allowed to use this mod in your modpacks! Do not port my mods without permission!" (Claimed). Two different licence statements. A `.mrpack` carries the jar, so the redistribution right depends on the author's words (open question for the owner).

## Checks

Func ✓ (read from bytecode) · Future ✓ (Modrinth API and CurseForge file list, 2026-12-06) · DL ✓ (MR+CF: Modrinth 27,957, CurseForge 91,437 through cfwidget) · Build ✓ (`mods.toml` read, SHA-1 matched on both sites) · Conf ~ (Mixin scan: 0 rows from this jar; overlap against 151 installed jars with Mixin rows, 0 hard conflicts; the owned-mob behaviour is read, not run in game).

## Not checked

- Not run: no game, no server, no log. The owned-mob result (a maid or dog bitten by a fly, its damage over 400 ticks) is from the rates in the code, not from a test.
- Unresolved obfuscated calls: `m_21254_` (a LivingEntity check in the attack procedure), `m_6060_` (the entity check that skips the effect tick), `DamageTypes` constant `f_268433_` (the effect's damage type), `GameRules` key `f_46134_` (presumably the mob-spawning rule), the level check `m_46461_` and the position check `m_46861_` of the spawn predicate, and the fly effect `MobEffects.f_19597_`. Their names matter for armour and spawn rules, so the owner should not rely on the numbers above without a test.
- The egg-to-larva-to-fly chain was read only in outline (timers 300 and 40 ticks, spawn calls); the larva class was not read in full.
- Event registration of `BloodFlyAttackProcedure` was not traced (the annotation is present).
- Not read: the CurseForge comment (1), reviews, Discord, the Modrinth body beyond the text above.
- Not checked: the namespace `blood_flies` against the installed mods; L2 Hostility, Improved Mobs, Zombie Awareness, Enhanced Celestials 2 and Simple Enemy code; Distant Horizons, Embeddium and Oculus effects on the renderers; the Clanging Howl behaviour (read by its own profile or the topic's notes, not here).
- The 45 installed jars without Mixin rows were not opened (the index holds no rows for them, so no Mixin overlap is possible from the index).
- Open questions for the owner: the licence statements (AFL-3.0 in the jar, all rights reserved on Modrinth, permission for modpacks in the body); whether the author's "updates continue on Curseforge" should be read as a stopped line (the 1.20.1 file has been unchanged since 2025-08-23 on CurseForge).
