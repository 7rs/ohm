# Profile: Phayriosis Parasite Infection (slug `phayriosis-parasite-infection`)

Topic: invasion-faction. Profiled 2026-12-06. Facts only; the comparison is `mod-researcher`'s (`synth`).

Stopper: none. The newest 1.20.1 Forge file (0.2 beta) loads on Forge 1.20.1 (`mods.toml` read from the jar: `loaderVersion="[47,)"`, `minecraft [1.20.1]`). It holds no Mixin.

Labels: Measured (a number or a hash read from an API or a file), Measured by reading (read from the jar, its bytecode via `javap -p -c -constants`, or the Modrinth body and changelogs), Claimed (author or listing text, not checked in the code), inference (my reasoning from the read facts). Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/phayriosis-parasite-infection/` (jar, extracted `x/`, `cand.tsv`, `overlap.md`).

## 1. Identity

- Name: Phayriosis Parasite Infection. Jar `modId` `phayriosisreborn`, `displayName` `phayriosisreborn`, `description` "The Pink Infection Mod" (`mods.toml`, Measured by reading). CurseForge summary: "A large horror themed infection / zombie apocalypse mod that is still continually updated" (Measured, cfwidget).
- Slug: `phayriosis-parasite-infection`. Kind: mod (`project_type` mod).
- Modrinth: https://modrinth.com/mod/phayriosis-parasite-infection (project id `sGdVXhFA`, team `gH8cIxsK`, Measured, API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/phayriosis-parasite-infection (id 1032144, Measured, cfwidget).
- Repository: none. Modrinth `source_url` and `issues_url` are null, CurseForge `source` and `issues` are null (Measured, API and cfwidget).
- Official site: none found. Discord https://discord.gg/kFXdk23Cqd and the wiki https://phayriosis.miraheze.org/ are named in the Modrinth body as the author's own ("Official wiki", Claimed). The wiki answers 403 to WebFetch and a bot check to curl, so it was not read.
- Author: Monbox (`authors` in `mods.toml`; the Modrinth team has one member, Monbox). The jar was made with MCreator (`credits`, Measured by reading).
- Licence: Modrinth `LicenseRef-All-Rights-Reserved` with no name or URL (Measured, API); `license="All Rights Reserved"` in `mods.toml` (Measured by reading). Inference: no open licence, so redistribution in a `.mrpack` needs the author's consent (not a legal reading).

## 2. Release

Newest file for 1.20.1 Forge (Modrinth and CurseForge agree):

- Version `0.2`, `version_type` beta, file `phayriosisreborn-B.0.2-forge-1.20.1.jar`, 15,408,759 bytes.
- Published 2026-12-05T13:20:48Z (Modrinth), uploaded 2026-12-05T13:20:08Z (CurseForge file id 10059218). Measured.
- SHA-1 `be3acdaedb41f1cc7b806c3047177f6e6f19ad29`: computed with `sha1sum` on the downloaded jar and equal to the Modrinth API hash. Measured.
- Loader and range from `META-INF/mods.toml`: `modLoader="javafml"`, `loaderVersion="[47,)"`, dependency `minecraft` `[1.20.1]` mandatory (Measured by reading). Forge 47.4.28 is in range.
- Listing tags: loader forge only, `game_versions` 1.20.1 only (Measured, API).

Other files, for the record: the newest release-type file is 0.4.0.1 (2026-11-14, `phayriosisreborn-0.4.0.1-the_beginning-forge-1.20.1.jar`, SHA-1 `1744dbd08ae87ebc1aad8d4d0198579aa473424e`, from the API, not downloaded). Betas after it: 0.1 (2026-11-28) and 0.2 (2026-12-05). Earlier 0.0.x files belong to the `phayriosis_two` line and need Pehkui (see section 6). 20 versions in total on Modrinth.

## 3. Downloads and future

- Modrinth: 31,000 downloads, 23 followers (Measured, API, counted 2026-12-06).
- CurseForge: 415,126 total downloads (Measured, cfwidget, counted 2026-12-06). Per file: 0.4.0.1 7,581; 0.4.0.0 166; 0.0.8 1,236; 0.2 0 (the file was uploaded the day before the count).
- Last release (release type): 0.4.0.1, 2026-11-14. Last file: 0.2 beta, 2026-12-05 (= Modrinth `updated` 2026-12-05). Measured.
- Last commit: none (no public repository). Measured.
- Open issues: no public tracker is linked on Modrinth or CurseForge (Measured). The author's Discord is not read. Nothing open can be counted.
- Direction (Claimed, Modrinth body): "There is MUCH more planned for this mod, and I update it every saturday." The 0.2 changelog says "this is STILL A BETA, there are bugs" (Measured, Modrinth changelog).
- Update cadence in the changelogs: 0.3.0.0 (2026-05-05), 0.3.2.0 and 0.3.2.3 (2026-05-16), 0.4.0.0 and 0.4.0.1 (2026-11-14), 0.1 (2026-11-28), 0.2 (2026-12-05). The Modrinth project was approved 2026-05-05 (Measured).

## 4. Function

What it is (Claimed, Modrinth body, then checked in the code where noted): an infection mod with phases. Phases are driven by a points value. Phase 1 has basic parasites that infect everything and hunt the player; phase 2 turns killed mobs into "converted" mobs; later phases add stronger converted and parasite mobs, and from phase 4 a "nucleus" starts a block infection that spreads through the world (Claimed).

How it works (Measured by reading the bytecode):

- Phase: `WorldVariables.phayriosis_phase` and `phayriosis_points` are world saved data. `PhaseCalculatorProcedure` runs on a tick with a 2 % roll (`Math.random() > 0.98`) and compares the points with 2,500,000 among other values. Points are written by 16 procedures (kills, infection, nests and others), so progress depends on the mod's own activity, not only on time (inference: some of the writers are per entity tick).
- Mob conversion: `ConversionProcedure` searches a 25-block box for entities. A target is converted when its type is one of the vanilla ids the procedure lists (31 converted types, among them `minecraft:wolf`, `minecraft:villager`, `minecraft:horse`, `minecraft:donkey`, `minecraft:mule`, `minecraft:llama`, `minecraft:bee`, `minecraft:allay`, `minecraft:frog`, and others) and it carries the `PHAYRIOSIS` effect. The original is discarded and a `CONVERTED_*` entity of this mod is spawned at its place with `MobSpawnType.MOB_SUMMONED`. The holder check (`phayriosis:convertable` tag) and the removal call were read, but the exact mapping of the removal method (SRG `m_21195_`) is inference.
- Effect: `PHAYRIOSIS` is added for 1200 ticks by `BlockcollidesintoProcedure` (a living entity that touches an infected block) and by the mod's attack and eating procedures (`EntityattacksadvancedunitProcedure`, `PhayriosisattacksProcedure`, others; Measured by reading the call sites). `PhayriosisOnEffectActiveTickProcedure` rolls `Math.random() > 0.99` (1 % per tick). When it fires, a living entity whose type is not in the tag `phayriosis:all` takes 1.0 damage of type `phayriosisreborn:wasconverted`, and the conversion call above runs for the holder under further effect checks (three, not named here).
- Block infection: `Infection2blockradiusProcedure` to `Infection15blockradiusProcedure` and the `Infectionbloom` and square variants scan the blocks around an infection source and replace them with `CONVERTED_*` blocks. The spread is gated by `BlockspreadspeedconditionProcedure`, which compares the phase with 4 and reads the `blockspread` flag and the `blockspreadspeed` value (inference: the gate is not fully traced). The infection checks `maxhardness` (default 2.9 in the constructor).
- Natural spawns: 80 biome modifier files in `data/phayriosisreborn/forge/biome_modifier` (for example `converted_wolf`: `forge:add_spawns`, weight 3, `forge:any`). Whether the phase gates them is not traced (inference: `*loadsin*` procedures exist).
- Cures: the bottle of honey (`BottleofhoneydrunnkProcedure`), the honey-cured steak (`HoneycuredsteakeatenProcedure`) and the scent spray (`ScentSprayRightclickedProcedure`) remove the `PHAYRIOSIS` effect (Measured by reading the call sites; the removal mapping is inference).

What it does not do (Measured by reading):

- It contains no owner check. `grep` over all 2,709 classes finds no `TamableAnimal`, `OwnableEntity`, `isTame`, `getOwner` or "tamed" reference (0 hits).
- It does not convert modded tamed mobs by type: `touhou_little_maid:maid`, `doggytalents:dog`, the Ice and Fire dragons and `guardvillagers:guard` are not in the conversion list. They are still hit by the effect (section 7).
- It has no forced chunk loading: no `forceload`, `ChunkTicket`, `TicketType` or `setChunkForced` reference (0 hits).
- It has no config file. `ForgeConfigSpec` and `ModConfig` are absent (0 hits). Its switches are world saved data (section 5), not `config/` or `defaultconfigs/` files.

Where the description and the source disagree (Measured):

- The Modrinth body says "THIS MOD REQUIRES GECKOLIB AND JEI". The jar marks both as optional (`mandatory=false`), and 280 classes reference GeckoLib (section 6).
- The Modrinth body names the command `/phayriosis_open_config`. The jar registers `phayriosis_config_open` (`OpenConfigCommand`).
- The Modrinth body says some converted mobs "stop spawning" in phase 6 (wolves, skeletons, cows, creepers). Not checked.

Category (inference from the listing and the candidate list): infection with zombie-apocalypse horror, with a tech layer (Claimed: "A Ton Of Tech For Players To Use").

## 5. Defaults

Source of the defaults: the constructor of `PhayriosisrebornModVariables$MapVariables` (Measured by reading). A new world starts with these values. Saved values of an existing world are not changed by an update (inference from saved data; the load path was not traced).

| Switch (MapVariables) | Default | Meaning (in-game tooltip, Measured from `ConfigScreen`) |
|---|---|---|
| `blockspread` | true | enable or disable phayriosis infecting blocks: the main feature is on |
| `conversions` | true | enable or disable phayriosis conversion |
| `playerconversion` | true | enable or disable players being converted |
| `phasefrozen` | false | freeze or unfreeze the phase points |
| `doparasitesspawn` | false | parasite spawning (not traced) |
| `doparasitesspawndimension` | false | parasite spawning in dimensions (not traced) |
| `nightmaremode` | false | nightmare mode |
| `maxhardness` | 2.9 | highest block hardness that the infection takes |
| `blockspreadspeed` | 3.0 | block spread speed, 1 to 5 (command text: "min is 1, max is 5, default is 3") |
| `compats` | false | not in the config screen; the Sculk Horde branch does not read it (section 7) |

Commands (Measured by reading): `phayriosis_get_status` and `phayriosis_set_to_max_power` and `phayriosis_division_set` (phase) and `phayriosis_config_set_block-spread-speed` require permission level 2. `phayriosis_config_set_max-infectable-hardness` has no `requires` but its procedure checks for permission level 2 or the name `Fearless_Monbox` (the author's name, hardcoded in three classes). `phayriosis_config_open` opens the in-game config screen only for a level-2 operator or that name; other players get "You do not have the permissions to use this command".

Keys (Measured by reading `PhayriosisrebornModKeyMappings`; category `key.categories.gameplay`):

- `key.phayriosisreborn.nightvisiontoggle`: default GLFW key 89 = Y. Y is not restricted by the key rule in `.claude/refs/notes.md`, so it meets the rule.
- `key.phayriosisreborn.sonicboomtoggle`: default GLFW key 71 = G. The rule restricts G to keys limited to an item, a ride or a screen. The server procedure `SonicboomtoggleOnKeyPressedProcedure` gates on the `CHARMBLESSING` status effect and on a counter in the persistent data, with no item check (Measured by reading). So a G default breaks the rule as the pack reads it.
- The pack does not bind G or Y now: `config/defaultoptions/keybindings.txt` has no `key.keyboard.g` or `key.keyboard.y` line (Measured).

Main feature: on by default (`blockspread` and `conversions` true). Its switches cannot be shipped as a config file: there is none. Only a level-2 operator or the author's name can change them in game.

## 6. Dependencies and side

| Dependency | Jar (`mods.toml`) | Modrinth listing | Installed | In range |
|---|---|---|---|---|
| minecraft | `[1.20.1]`, mandatory | n/a | 1.20.1 | yes |
| Forge | `loaderVersion [47,)` | n/a | 47.4.28 | yes |
| geckolib | `[0,)`, `mandatory=false` | required (project `8BmcQJ2H`, API) | geckolib-forge-1.20.1-4.8.4.jar (pinned 4.8.4) | yes |
| jei | `[0,)`, `mandatory=false` | not listed as required | jei-1.20.1-forge-15.56.0.205.jar | yes |

- GeckoLib: 280 classes reference `software/bernie/geckolib` and the entities implement `GeoEntity` (Measured by reading). Inference: without GeckoLib the entity classes do not load, so it is required in practice, although `mods.toml` says optional. GeckoLib stays at 4.8.4 (the pin); this file needs nothing newer.
- JEI: one class, `PhayriosisrebornModBrewingRecipes`, references `mezz/jei` (Measured). A JEI optional dependency only.
- Pehkui: no reference in the 0.2 jar (0 hits). The 0.0.9 file of the `phayriosis_two` line depends on Pehkui (`t5W7Jfwy`, required, Modrinth API). Do not pick a 0.0.x file.
- Jade: "HEAVILY RECCOMEDED" in the body (Claimed). No reference in the jar (0 hits).
- No library beyond GeckoLib is needed.

Side: both. The listing says `client_and_server` with both sides `required` (Measured, API). The jar has no `clientSideOnly` and declares client renderers, screens and key mappings (`net/mcreator/phayriosisreborn/client`, `init/...KeyMappings`) and server procedures and network messages. `side = "both"` in the metafile.

## 7. Conflicts with the installed mods

Owned mobs (the owner's question), read from the code:

- Vanilla tamed types in the conversion list: `minecraft:wolf`, `minecraft:horse`, `minecraft:donkey`, `minecraft:mule`, `minecraft:llama`, `minecraft:villager` and others. A tamed wolf or horse is converted when it carries `PHAYRIOSIS` and stands within 25 blocks of a holder: the wolf is discarded, a `converted_wolf` appears at its place (Measured by reading the bytecode of `ConversionProcedure`). The owner link and the inventory of a horse or donkey do not follow the new mob (inference: `discard` removes an entity without drops, and a new entity is spawned).
- Modded tamed mobs (`touhou_little_maid:maid`, `doggytalents:dog`, `iceandfire` dragons and hippogryphs, `guardvillagers:guard`): not in the conversion list (Measured). They are not converted. They take damage: while they hold `PHAYRIOSIS` (from an infected block or an attack, no owner check), the effect tick deals 1.0 `wasconverted` damage at 1 % per tick (Measured). Inference: 1200 ticks at 1 % is about 12 hits, so about 12 damage per application, which can kill a weak mob and does not depend on the owner.
- Villagers: `minecraft:villager` is converted. Guard Villagers' guards are not.
- Cure for an affected owned mob: honey (bottle and cured steak) and the scent spray remove the effect (Measured by reading). A tamed maid or dog cannot be given honey by its owner in vanilla play (inference).

Scale and grief:

- Block infection: from phase 4 (author, Claimed; the code tests phase 4) the infection replaces blocks whose hardness is up to `maxhardness` (default 2.9, Measured in the constructor). Whether a Create, Mekanism or AE2 block is above 2.9 was not checked.
- Forced chunks: none (section 4).
- Spread start: by itself, once the phase and the flags allow it. It needs no player action after the phase is reached (inference from the gates). The phase grows from points written by the mod's own events (section 4).
- Scaling mods: converted mobs extend `net.minecraft.world.entity.monster.Monster` (83 classes, Measured), so hooks on `Monster` (L2 Hostility, Improved Mobs, Zombie Awareness, Simple Enemy) reach them. Not checked per mod.

Installed mods with the same function:

- Clanging Howl (`side = both`): it also converts vanilla animals (`MobUtil.isHoDConvert`, `instanceof Animal`, per the owner's report). The two sets overlap, but the rules differ: this candidate uses the `PHAYRIOSIS` effect and a type list, Clanging Howl uses `Animal`. Both would convert a vanilla wolf if both are installed. Not tested together (inference).
- Options that the installed mods already ship for this function: none for Phayriosis (it is not installed). For "no mod", see the Clanging Howl row of `candidates.md`.

Mixin scan (run with `scripts/mixin_scan.py` on the jar, then compared by `scripts/mixin_overlap.py` with `installed-mixins.tsv`):

- The candidate has no Mixin. `mixin_scan.py` gives 0 rows, and the 2,709 classes under `net/` have 0 references to `org/spongepowered/asm`. Measured by reading.
- Against the index of 151 installed jars that have Mixin rows (11,278 rows, of 196 installed metafiles): 0 pairs, 0 hard conflicts (no `@Redirect` or `@ModifyConstant` on the same call, no `@Overwrite`). Measured.
- A control run of the scanner on the JEI jar also gave 0 rows. Not investigated why; it does not change the result for this candidate, which has no Mixin references by the grep above.

Access transformer (the only other change to vanilla code, Measured by reading `META-INF/accesstransformer.cfg`):

- `public net.minecraft.world.level.levelgen.feature.ScatteredOreFeature <init>` (public constructor).
- `public-f net.minecraft.world.level.levelgen.feature.TreeFeature m_142674_` (`place`, public, de-final).
- No installed Mixin row targets `TreeFeature` or `ScatteredOreFeature` (checked in `installed-mixins.tsv`). Vanilla Backport's rows (`Biome` accessor and `NetherFossilPiece`) do not touch them.

Deeper and Darker:

- No reference to the `deeperdarker` namespace in the candidate (0 hits). No reference to `sculk`, `deep_dark`, `ancient_city` or `otherside` in its data (only the item tag `centrifugableores.json` names deepslate ores). Its structures are `small_factory`, `small_lab` and `small_reactor`, its biomes `blooming_grove`, `rotting_forest` and `primordial_hellscape`. No overlap by id.
- Sculk Horde (not installed): 7 procedure classes test `contains("sculkhorde:")` on a block id and then replace the matching blocks (the gate is only the id test; the `compats` flag is not read there). Measured by reading. If Sculk Horde is installed, the infection acts on its blocks (inference: the replacement needs the hardness check as well).

Vanilla Backport: no class or method overlap with the candidate's code (it has no Mixin; the AT targets are not in Backport's rows).

Distant Horizons, Embeddium, Oculus and the shader stack: no reference in the jar (0 hits for `embeddium`, `iris`, `oculus`, `distanthorizons`). No conflict by code.

Key clash with the installed keys: see section 5 (G breaks the key rule; Y is free).

Overlap with L2 Hostility and Zombie Awareness: not checked per mod (section 7, scaling).

## 8. Issues

Negative points from the listings, the changelogs and the code. No public issue tracker exists (section 3).

- Bugs (Measured, Modrinth changelogs): 0.2 "STILL A BETA, there are bugs. Such as the missing effect textures". The 0.3.2.0 changelog (2026-05-16) has the entry for 0.3.2.1: "Hopefully fixed a crash? I'm still not 100% sure what was causing it, and its really inconsistent." and then "Attempted to fix a crash, did not work". 0.3.2.2: "Actually fixed the crash". 0.1 (2026-11-28): "fixed the crash related to the primal hunter".
- Heavy (Measured, Modrinth changelog 0.4.0.1 and 0.4.0.0): "Fixed the discharge not executing in laggy scenarios". Claimed (cited from a search snippet of the CurseForge changelogs, not opened): 0.2.1.0 "fixes for a lot of lag from the block infection" and 0.0.3.0 "fixing a large amount of lag". No TPS report found in the sources read.
- Heavy (Measured by reading): the per-tick rolls are 2 % (`PhaseCalculatorProcedure`) and 1 % per effect holder (`PhayriosisOnEffectActiveTickProcedure`). Each fired conversion roll does a 25-block entity search and a distance sort. The infection procedures scan up to a 15-block radius, one `getBlockState` per block, and schedule the rest with `queueServerWork`. Inference: a long-running world with many holders costs more than the tick rolls alone suggest. Not measured in game.
- Compatibility: none listed. Not found in the changelogs.
- Complicated: two lines in one project (`phayriosis_two` 0.0.x needs Pehkui, `phayriosisreborn` 0.2 to 0.4 needs GeckoLib; Measured, API). Switches exist only as world data and as commands or an op screen; there is no config file (section 5).
- Game balance (Claimed, Modrinth body): the phases escalate over time and "the more powerful creatures spawn and the more they infect"; this is the design, not a defect.
- Hardcoded developer name: `Fearless_Monbox` unlocks the config screen, the max-hardness command and the sonic boom key procedure for that name (Measured by reading). Not a defect for a pack, but a fact about who may change the settings.

## 9. Checks

`Func ~ (jar bytecode read with javap; no source repository, so the author's description is checked only against the code) | Future ~ (dates and the author's words; no repository and no tracker) | DL MR+CF ✓ (31,000 and 415,126, counted 2026-12-06) | Build ✓ (`mods.toml` read, Forge 1.20.1) | Conf ✓ (151 installed jars with Mixin rows; 0 pairs, 0 hard conflicts; candidate has no Mixin)`

## 10. Not checked

- The wiki (403 to WebFetch, bot check to curl) and the Discord: not read. Player reports about owned mobs, lag and crashes are not known.
- CurseForge comments and the CurseForge changelog pages (curseforge.com answers 403 to curl; only the cfwidget numbers and one search snippet). The lag claims of 0.2.1.0 and 0.0.3.0 are Claimed.
- No repository: the behaviour is read from the jar bytecode only, not from source. Names of the SRG methods (for example `m_21195_` as removal) are read from the mapping by inference.
- Not traced in full: the body of each infection radius procedure, the exact gate of `BlockspreadspeedconditionProcedure`, the phase value of a new world, whether `doparasitesspawn` gates the natural spawns, the `*loadsin*` procedures, what the three extra effect checks in the effect tick are.
- Not checked per mod: how L2 Hostility, Improved Mobs, Zombie Awareness, Simple Enemy and Guard Villagers treat the converted `Monster` mobs; whether Create, Mekanism or AE2 blocks exceed the 2.9 hardness limit.
- Not run: no game run, no server, no TPS or memory measurement, no scratch instance with Clanging Howl. The owned-mob results are read from the code and not observed.
- Milk and the other vanilla cures: not traced (the honey items and the scent spray were read, the whole item list was not).
- The 0.4.0.1 release file was not downloaded (hash from the API only).
