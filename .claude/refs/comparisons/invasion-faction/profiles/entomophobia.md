# Profile: Entomophobia (slug `entomophobia`)

Topic: invasion-faction. Candidate of the comparison (Infection, bug parasites). Profiled 2026-12-06 by mod-profiler. Facts only: the comparison against the other candidates is the synth run's.

Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/entomophobia/` (jar, `cls/` with four extracted class files, `src/` shallow clone of `main`, `overlap.md`, `jar_classes.txt`, `src_classes.txt`). Mixin rows of this jar: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/entomophobia/mixins.tsv`.

Stopper: none. The jar loads on Forge 1.20.1 (Measured by reading).

## 1. Identity

- Name: Entomophobia. Slug: `entomophobia`. Kind: mod. Author: Dr. Pilot (`authors` in `mods.toml`; CurseForge owner `Dr_Pilot_MOO`).
- Modrinth: https://modrinth.com/mod/entomophobia (project id `ko0JPk1Q`), Measured (Modrinth API, 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/entomophobia (id 1089952), Measured (api.cfwidget.com, 2026-12-06).
- Repository: https://github.com/PilotMOO/Entomophobia (default branch `main`). Measured: `git ls-remote` lists only `refs/heads/main`, no tag.
- Official site: none listed (Modrinth `wiki_url` null, no site link). Discord https://discord.gg/HpQgae6kqh is listed on Modrinth and CurseForge as a chat link, not a site or wiki. Claimed.
- Wiki: none found.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: `entomophobia-1.1.1_cow_rework.jar`, version `1.1.1_cow_rework` (`mod_version` in the repository's `gradle.properties` and `Implementation-Version` of the manifest match). Date 2026-05-07 (Modrinth `date_published` and CurseForge `uploaded_at`, same file on both). Release type: release. Size 3,404,379 bytes. Measured.
- Hash: SHA-1 `ce4da5c89dcbfb0bacd1d2274eafd41af6afef92` (equal to the Modrinth file hash), SHA-256 `b15c39d0c09d02d808f2f853b5368aa041f46605dc7cbeff9dc9c1cd43c42271`. Measured (`sha1sum`, `sha256sum`).
- Loader and range from `META-INF/mods.toml` in the jar: `modLoader="javafml"`, `loaderVersion="[47,)"`, `minecraft [1.20.1,1.21)`, `forge [47,)`. No `fabric.mod.json`. Forge build for 1.20.1. Measured by reading. The Modrinth listing also tags 1.20.2 to 1.20.6 (Claimed; the mod's own `mods.toml` range is 1.20.1 only).
- Other files, Modrinth: 1.1.0-HOTFIX-A (2026-02-14, 1.20.1 to 1.20.6), 1.1.0 HOME_SWEET_HOME (2025-05-18, 1.20.1), 1.0.0 (2024-08-24). Measured (Modrinth versions API).
- Loads on Forge 1.20.1: yes, by the manifest and `mods.toml` (not run).

## 3. Downloads and future

- Downloads: Modrinth 20,306 total, 46 followers (2026-12-06, Measured). CurseForge 31,489 total, monthly 0; the 1.20.1 file 8054951 has 133 downloads (2026-12-06, Measured via cfwidget).
- Last 1.20.1 Forge file: 2026-05-07 (about 7 months before the date of this profile).
- Last commit: `b86e2148b154bd6add745b2f2ad3d1d08d0d23e2`, committer date 2026-05-18, message "fuckass skeleton" (Measured by reading the shallow clone). The shallow clone shows only this one commit, so the history is not read. The GitHub API for this repository is refused to this session (403: GitHub access not enabled for the repository), so commit list and tags could not be read through `gh`.
- Source against jar: the 227 top-level classes of the jar are all present in the source (`jar_classes.txt`, `src_classes.txt`); the source has 3 more classes, `SkeletonPuppetTest*`, that the jar does not contain (Measured by reading). Inference: the HEAD source is the source of 1.1.1 without test classes; not confirmed byte for byte.
- Issues: the GitHub tracker lists 0 open issues (WebFetch of the issues page, 2026-12-06, Measured by reading the page; closed issues not shown). No issue about owned or tamed mobs, conversion, or performance. Claimed as read from the page.
- Direction (Claimed, Modrinth and CurseForge descriptions): "VERY early in development. Everything is subject to change." The author plans to expand the hivemind into swarms and nests (Modrinth body). The source already contains swarms and nests (see section 4).
- Third-party: a patch listing on Moddex (https://moddex.gg/mod/entomophobia-patch, found by search; the page answered 403 to WebFetch, not read) says it fixes chunks kept loaded forever and nests replacing chests and protected blocks. Claimed (search snippet only, a third-party patch).

## 4. Function

What it is for: a bug-themed infection mod. After a set time, mobs near players are infected with the Myiasis effect, which kills them and converts them into Myiatic forms that swarm, form hives (Hive Heart entity) and nests, and spawn pests (Claimed from Modrinth; the code matches).

How it works (Measured by reading, `src/.../event/EntoForgeEvents.java`, `effects/Myiasis.java`, `data/EntoDataManager.java`):
- Start: each server tick the mod ages the world by 1 in its own saved data (`EntoGeneralSaveData.ageWorld`). When the age passes `time_until_shit_gets_real` (default 48000 ticks, once per world, flag `hasStarted`), for each player it takes the living entities within `start_spread_aoe` (default 200 blocks) whose ID is in `myiatic_conversion_list`. The first 1/6 of them, then each other one with 15 % chance, get Myiasis (duration -1, amplifier 2). A broadcast `entomophobia.system.infection_start` is sent. Nothing else applies Myiasis: the code has no other site that adds it (grep of `MYIASIS`).
- Myiasis on a listed mob: the mob is made invulnerable and rots in place for `myiatic_convert_timer` (default 600 ticks), then `convertMob` spawns the Myiatic form from the list (or, with no list entry, spawns pests and removes the mob with `RemovalReason.DISCARDED`). Pests: `hp/5 + 1` per conversion, capped by `local_pest_cap` (96 within 128 blocks).
- Default list `myiatic_conversion_list`: `minecraft:zombie`, `creeper`, `spider`, `cow`, `sheep`, `pig`, `chicken` (each to `entomophobia:myiatic_*`).
- Nests: built by a swarm captain (`NestSwarmCaptainGoal`: when the swarm has the required members, a nest is built 32 blocks from the captain), by the Nest Wand item (`NestWand`, player action), and by an operator command under `entomophobia:` (Measured by reading). Nests replace blocks whose destroy speed is at most `nest_max_hardness` (default 10) inside their chambers (`ChamberGenerator`). The nest code has no ownership or claim check (Measured by reading; the blacklist of replaceable blocks is a list in the generator, not read in full). Nest Wand: no recipe in the jar (0 files under `data/*/recipes/`), so it is not craftable: it is in the creative tab only (inference).
- Hive Heart: its chunk is forced on join and released on leave (`ForgeChunkManager.forceChunk`, `onLivingSpawned` and `onEntityLeave`). Captain Myiatic: the 3 by 3 chunks around it are forced while it moves between sections (`loadCaptain`). The release is in the section-change handler only, and the leave handler does not release a dead captain's chunks (Measured by reading; a runtime effect is not measured).
- Natural spawn: none. The Myiatic types are `MobCategory.MONSTER`, but the jar has no biome modifier and no spawn placement registration for them (Measured by reading: no `SpawnPlacements` call and no `data/forge/biome_modifiers`). Inference: vanilla does not spawn them.
- Mixin: one client mixin only (see section 7).
- Hivemind targeting: Myiatics target any `LivingEntity` except other Myiatics, fish, and the entries of `blacklisted_targets` (defaults `minecraft:squid`, `minecraft:bat`, `minecraft:armor_stand`; an entry ending with `:` names a whole mod). Players in survival or adventure are targets. `testValidEntity` calls `cachePredicate` (the cache is disabled in the source). Measured by reading.

What it does not do, or cannot do:
- No owner check, no entity type tag, no cure item in the jar (grep `cure`, `antidote`: none). Infection is an ID list only.
- No player-side key binding (no `KeyMapping` in the source).
- No master switch for infection or nests. There is no `enabled` key.
- Tamed mobs are not in the default list, so they are not infected at start (see section 7 and below).

Where the description and the source disagree: the Modrinth text says "random mobs will be afflicted". The code takes the mobs whose ID is in the list only (7 vanilla IDs by default). Measured by reading.

Category: Mobs, Armor/Tools/Weapons (CurseForge categories) and `game-mechanics`, `mobs`, `equipment`, `adventure` (Modrinth). Claimed.

## 5. Defaults

Config files (`ForgeConfigSpec`, type COMMON, so they live in `config/`, not per world; Measured by reading `Entomophobia.java` lines 59 and 62):
- `config/entomo_common_config.toml` (SERVER_SPEC, file name as registered): `time_until_shit_gets_real` 48000; `start_spread_aoe` 200; `mob_cap` 50; `distance_to_player_until_despawn` 128; `myiatic_convert_timer` 600; `doomsday` 2 (marked "CURRENTLY UNUSED"); `local_pest_cap` 96; `pest_cap_distance` 128; `base_swarm_max_members` 20; `hunt_bonus_range` 64; `myiatic_creeper_explode_radius` 3; `eggman` false; `blacklisted_targets` squid, bat, armor_stand; `myiatic_conversion_list` the 7 vanilla pairs.
- `config/entomo_nest_config.toml` (NEST_SPEC): `nest_tick_frequency` 100; `nest_build_speed` 60; `nest_max_hardness` 10; the other nest keys are shape sizes and materials (not read in full).
- The config comment of the nest section reads "IT IS VERY EASY TO ENTIRELY BREAK THE NEST SYSTEM OR CAUSE A LOT OF PERFORMANCE ISSUES IF YOU ARE NOT CAREFUL" (Measured by reading).
- Main feature on by default: yes. The infection starts by itself after the default delay (40 min of server ticks by the mod's own counter, inference on the tick rate).
- The only switch that stops infection: empty `myiatic_conversion_list` (no ID matches, so no mob gets Myiasis). Inference from `getConvertedFor` returning null for every ID; not run. Nests then never start from swarms, but the Nest Wand and the command still work.
- Shipped by the pack: nothing (not installed).
- Key bindings: none. The key rule in `.claude/refs/notes.md` does not apply (no `KeyMapping` in the source, Measured by reading).

## 6. Dependencies and side

Required (from `mods.toml`, Measured by reading):
- `forge` `[47,)`: installed (Forge 47.4.28), in range.
- `minecraft` `[1.20.1,1.21)`: in range.
- `geckolib` `[4.8.3,)`: installed as `geckolib-forge-1.20.1-4.8.4.jar` (`installed/geckolib/`), in range. The pinned GeckoLib 4.8.4 stays unchanged. Measured.
No optional dependency is declared, and no library is needed beyond GeckoLib.

Side: both. The jar has no `clientSideOnly` marker; the infection, nest, swarm and pest logic is common code (`EntoForgeEvents`, `Myiasis`, `NestManager`). Modrinth `environment` is `client_and_server` (Claimed by the listing, consistent with the code). Set `side = "both"`.

## 7. Conflicts with the installed mods

Mods with the same function (infection of mobs): Clanging Howl (installed, `clanging-howl`; its infection has no owner check, per the owner's report and `issues.md`). The two would both convert cows, pigs and chickens if both were installed: Clanging Howl converts `Animal` mobs, Entomophobia the seven default IDs (inference from the defaults; both codes read only for the entry points). Stacking is not run.

Options already shipped by installed mods: none found for Entomophobia (not installed).

Owned and tamed mobs (the owner's question), Measured by reading and javap (superclasses of the installed jars):
- Touhou Little Maid `EntityMaid` extends `TamableAnimal` (`touhoulittlemaid-1.5.3-forge+mc1.20.1.jar`). Doggy Talents `Dog` extends `AbstractDog`, which extends `TamableAnimal` (`DoggyTalentsNext-1.20.1-1.19.3.jar`). Ice and Fire CE `EntityDragonBase` extends `TamableAnimal` (`IceAndFireCE-1.3.2-1.20.1-forge.jar`). Guard Villagers `Guard` extends `PathfinderMob` (`guardvillagers-1.20.1-1.6.19.jar`), not `Animal` and not `AbstractVillager`.
- Defaults: none of these IDs is in `myiatic_conversion_list`, so none is infected at start and none is converted. Villagers are not in the list either.
- No owner check. Every `TamableAnimal` joins through `onLivingSpawned` and gets an `AvoidEntityGoal` for `MyiaticBase` added to its `targetSelector` (because `Animal` and `AbstractVillager` are the tests; the goal is a flee, not a conversion). Not blacklisted by default.
- Myiatics attack any non-blacklisted `LivingEntity` (`cachePredicate`), so a tamed mob can be a target of Myiatics by default (Measured by reading; not run).
- A living, non-blacklisted entity stepping on live Myiatic flesh (`InfestedMyiaticFleshBlock.stepOn`, 25 % per step) makes pests spawn at its position and the block die (Measured by reading).
- If a config adds a tamed mob ID to `myiatic_conversion_list`, the mob is converted into a Myiatic and the entity is replaced (the owner and the inventory are lost, inference from `EType.create` and `addFreshEntity`). Not run.
- A cure: none in the jar.

Mixin scan (`mixin_scan.py` on this jar, `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`):
- This jar: 4 injector rows from 1 jar, client only (`mixins.entomophobia.json`: `client.SkyRenderMixin`, `required: true`). Targets: `LevelRenderer.<init>` (inject at RETURN), `LevelRenderer.renderSky` (inject at the `RenderSystem.blendFuncSeparate` call), and `renderSky` (inject at `ClientLevel.getStarBrightness`, for the moon image gated by `eggman`).
- Against the index: 151 installed jars with Mixin rows (11,278 rows; 196 installed jars in all). 41 pairs on the same method, hard-conflict candidates: 0.
- Shared methods, not hard: `LevelRenderer.renderSky` with `botania` (Inject, ModifyVariable), `clanging-howl` (Inject), `embeddium` (Inject), `enhanced-celestials-2-core` (Inject, ModifyExpressionValue, WrapOperation), `oculus` (Inject, ModifyVariable); `LevelRenderer.<init>` with `embeddium` (Inject). The hard rule of the index is not met (no Redirect, ModifyConstant, Overwrite).
- Not checked in game: whether Oculus shader packs or Distant Horizons change `renderSky` in a way that breaks the `getStarBrightness` inject. Mixins are `required`, so a missed target fails at load (inference from the config).

Overlap with Deeper and Darker and Vanilla Backport: none by ID or name. The jar has no sculk, Otherside or ancient city asset (0 hits, `unzip -l`), and the source has no reference to them. One comment in `data/InputReader.java` says "Borrowed from Mikeatron's Sculk Horde GitHub" (Measured by reading). No Vanilla Backport reference found (grep).

Other installed mods: L2 Hostility, Improved Mobs, Simple Enemy, Zombie Awareness, Enhanced Celestials 2, Distant Horizons, Embeddium, Oculus. Not tested. Myiatics are `Monster` subclasses (`MyiaticBase extends Monster`, Measured by reading), so the mods that work on `Monster` may apply to them (inference). Embeddium and Oculus: see the shared renderSky hooks above.

Key bindings against `.claude/refs/notes.md`: no `KeyMapping` in the source, so no default key to check.

## 8. Issues

- Bugs (Measured by reading, the code): `Myiasis.rotHashmap` is a static `HashMap<Entity,Integer>`; the only `remove` is in `convertMob`, so an infected mob that dies or unloads before it converts stays in the map (strong reference, inference of growth; not measured).
- Heavy: the nest config warns about performance (quoted in section 5). Each conversion scans `PestBase` within 128 blocks (`convertMob`). Captain chunks stay forced after its death (Measured by reading; see section 4).
- Griefing (Claimed, Moddex snippet): nests replace chests and protected blocks; the code has no claim check (Measured by reading, section 4).
- Complicated: the mod is "VERY early in development" and "subject to change" (Claimed, Modrinth).
- Compatibility, conflicting: none reported on the tracker (0 open issues). Chunk-loading lag is a third-party claim (Claimed).
- Game balance: infection of tamed mobs has no owner check, and the default ID list does not cover them (section 7). Not a report, a reading.
- Negative user reports: none found in the search (WebSearch returned forum crash threads about other mods, one of which is about Forge 1.20.1 crashes in general; not about Entomophobia). Not read in full.
- Issue tracker: 0 open (GitHub, 2026-12-06).

## 9. Checks

`Func ✓ · Future ~ (no commit history or tags read: GitHub refused through gh; 0 open issues read on the page) · DL ✓ MR+CF · Build ✓ (jar and mods.toml read) · Conf ✓ (151 installed jars with Mixin rows; 196 installed jars in all)`

## 10. Not checked

- In-game behaviour: no game was started. Infection timing, pet deaths, nest building and chunk loading are read from code, not measured.
- Commit history and tags of the repository: the GitHub API for this repository is refused to the session (403), and the shallow clone has one commit only. No tag: `git ls-remote` shows only `main`.
- Closed issues and the issue text beyond the title list: the issues page showed no open issues, and the closed list was not read.
- CurseForge comments and the Moddex patch page: CurseForge answers 403 to curl and the page is not in the cfwidget data; Moddex answered 403 to WebFetch. Claimed facts from search snippets only.
- Discord: not read.
- Byte-for-byte match of the HEAD source with the jar: only the class list was compared.
- The full Deeper and Darker and Vanilla Backport jar content was not compared by name, only the overlap by the Entomophobia side (no sculk, Otherside or ancient city asset).
- Interaction with the L2 Hostility, Improved Mobs, Simple Enemy, Zombie Awareness and Enhanced Celestials 2 scalings: not read.
- Whether a cure or owner check exists in an optional file of the author: not in the jar, not found in the repository's HEAD.
- Forced chunk release on death is from the code reading only.
- The number of Nest Wand or command uses is not measured.
- The licence: `mods.toml` and Modrinth state All Rights Reserved (Measured by reading and Claimed). The repository's `LICENSE.txt` is Forge's LGPL template text (Measured by reading); it does not state the mod's licence.
