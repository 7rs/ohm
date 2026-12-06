# Profile: Fungal Infection: Spore (`fungal-infectionspore`)

Topic: invasion-faction. Profiled 2026-12-06 by mod-profiler. Facts only; the comparison is the synth run's.

Stopper: none. The jar loads on Forge 1.20.1. Its `mods.toml` dependency table uses the key `examplemod`, not `spore`, so FML never reads it (see Release and Checks). Not run in game: "loads" is read from the Forge 1.20.1 source, not measured by a launch.

Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/fungal-infectionspore/` (jar in `spore/spore.jar`, extracted classes in `spore/x/`, Mixin scan in `cand-mixins.tsv`, overlap in `overlap.md`, javap dumps in `tools/`). A `spore_1.20.1_2.2.0j.jar` the researcher had already put in that folder has the same SHA-1.

## 1. Identity

- Name: Fungal Infection:Spore (Modrinth title); `displayName="Spore"` and `modId="spore"` in `mods.toml`. Author `Harbinger` (`authors`, Measured by reading).
- Slug: `fungal-infectionspore` (Modrinth). Kind: mod (Forge, Java, 1350 classes, no Mixin).
- Modrinth: https://modrinth.com/mod/fungal-infectionspore (project id X661i40C, Measured: API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/fungal-infection-spore (project id 678295, Measured: cfwidget API).
- Repository: none listed (Modrinth `source_url` null, no GitHub link found). Measured: API.
- Official site: none. The Modrinth body shows a banner and link to bisecthosting.com/spore (a hosting sponsor, Claimed; not a project site).
- Wiki: https://www.fungalinfectionspore.wiki/ (linked in the Modrinth body, Claimed). A Google Sites wiki (https://sites.google.com/view/fungal-infection-spore-wiki/home) appeared in a search result (Claimed, not opened).
- Discord: https://discord.gg/733Q8u83ux (Claimed, linked in the Modrinth body).
- Licence: All Rights Reserved (Modrinth `LicenseRef-All-Rights-Reserved`; `mods.toml` `license="All Rights Reserved"`, Measured by reading). No code may be redistributed without permission. Only a licence statement, not legal advice.

## 2. Release

- Newest 1.20.1 Forge file: version `2.2.0j`, file `spore_1.20.1_2.2.0j.jar`, 116,439,461 bytes, published 2026-06-29T20:54:26Z (Modrinth), release type `release`.
- SHA-1 `d52e5d362e42e30bbfe05106ca8bf93b46729f37`: matches the Modrinth API, and my download matches it (Measured). CurseForge lists a 1.20.1 Forge file of the same name and size, file id 8342816, uploaded 2026-06-29 (Measured: cfwidget; the CurseForge hash was not read, so identity is inferred from name and size).
- Loader and range from `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"` (satisfied by Forge 47.4.28). Modrinth tags the file `forge` and game version `1.20.1` only (the 1.21.1 NeoForge file is separate).
- Minecraft range as written: `[1.20,1.20.1)` in `[[dependencies.examplemod]]`. Read from the jar: the table key is `examplemod` (the template key), not `spore`. Forge reads dependencies only from `dependencies.<own modId>` (see Checks, Build). So the range is never read and does not stop the load. For 1.20.1 this is fine; the range would have excluded 1.20.1 if it had been read.
- Forge reads, for `spore`, the dependency list `dependencies.spore`, which is absent. The result: no dependency is checked for this mod, including `forge` `[47,)`, which the pack meets anyway.
- Other `mods.toml` fields: `displayTest` unset (default MATCH_VERSION), `logoFile="background.png"` (present in the jar), `issueTrackerURL` commented out, no `updateJSONURL`.
- Manifest and template leftovers (Measured by reading): `Specification-Title: examplemod`, `Implementation-Vendor: YourNameHere, OtherNameHere`, and `pack.mcmeta` with `"description": "examplemod resources"`, `pack_format` 9. These are template values. Not checked: whether Forge 1.20.1 shows a pack-format warning for the root `pack.mcmeta`; it does not change the load.
- Class file major version 61 (Java 17), which 1.20.1 runs (Measured by `od` on a class).
- Jar timestamp: the manifest says 2026-06-29T13:36:11-0700 (Measured by reading).

## 3. Downloads and future

- Downloads counted 2026-12-06. Modrinth: 1,233,159 total (API). CurseForge: 8,452,850 total (cfwidget). The CurseForge 1.20.1 Forge file 2.2.0j: 312,853 downloads (cfwidget, same date). The Modrinth per-file count was not read.
- Last 1.20.1 release: 2.2.0j, 2026-06-29. Earlier 1.20.1 Forge files on Modrinth: 2.2.0i (2026-06-28), 2.2.0h (2026-05-18), 2.2.0g (2026-05-11), 2.2.0f (2026-04-13) (Measured: Modrinth versions API, 147 versions in total across loaders and game versions).
- Last commit: none (no public repository). Last Modrinth update 2026-06-29 (Measured).
- Open and recent issues: no issue tracker is linked (`issues_url` null). The changelog text of 2.2.0g, as summarised by a search result, lists fixes for a Gargoyle melee range limiter and a Stahlmorder animation delay, and says that Create recipes do not work in the 1.21.1 build (Claimed, from a search summary, not opened on CurseForge). See section 8.
- Direction stated by the author: none found beyond the Modrinth body's feature text and the wiki and Discord links (Claimed).
- Release pace: five 1.20.1 files in about two months (April to June 2026) (Measured from the file dates above). The project has 2023 origins (Modrinth `published` 2023-01-23, Measured).

## 4. Function

- Stated purpose (Modrinth description, Claimed): "increase the difficulty of the vanilla game by adding new enemies and infection mechanics". The body describes infected humans that spread a Mycelium Infection through bites, and a mutated-mycelium enemy set with mounds, bosses and a fungal progression.
- Measured in the source (`spore/x/`, classes read with `javap -c -constants`):
  - Content: about 1350 classes; 409 entity classes (infected humans, villagers, pillagers, drowned, evolved and hyper types, calamity bosses such as Stahlmorder, Hindenburg, Sieger and Leviathan), 113 item classes, 76 block classes, 83 screen classes, a music player, many registries (Measured by counting the classes per package).
  - Mycelium effect (`Effect/Mycelium`, Measured by reading): every 80 >> amplifier ticks, it calls `hurt` with the `mycelium_overtake` damage source (amount 1.0) on each living entity that passes the target predicate and is not on the config list `mycelium` (its immunity list). For a player it lowers food saturation first instead of damage when the food level is above 0. The effect does not convert anything.
  - Conversion on death (`sEvents/Infection.onEntityDeath`, Measured by reading): when a LivingEntity with the Mycelium effect dies (not a Player, on the server), it first tries `tryToMakeChild`, which turns a villager, husk, drowned, zombie villager or zombie into a Bairn (`BairnSkins` variants). Otherwise it walks the config list `inf_human_conv` (pairs `dead type|replacement`) and spawns the replacement at the dead entity's place when the type matches. The default list holds `minecraft:villager|spore:inf_villager`, `minecraft:pillager|spore:inf_pillager`, `guardvillagers:guard|spore:inf_villager`, and `recruits:*` pairs (Recruits is not installed); the entries read do not include any animal, but the list was read only in part (Measured by reading of the default list in `SConfig$Server`).
  - Target predicate for the Mycelium effect (`ExtremelySusThings/Utilities`, Measured by reading): it returns false for `Infected`, `UtilityEntity` and `TrueCalamity` entities. For an `AbstractFish` or an `Animal` it returns the config value `at_an` ("Should attack Animals?", default false), so animals are not targeted by default. Other living entities are targeted. An entity on the config list `blacklist` ("Mobs ALWAYS Targeted") is also targeted. The predicate reads no owner: no `getOwner` or `isTame` check in this path (Measured by search of the classes: `getOwner` appears only in `HurtTargetGoal`, `getOwnerUUID` only in `ChunkLoadRequest`).
  - Natural spawning (`ExtremelySusThings/BiomeModification`, `spore:inf_spawns` biome modifier, Measured from the defaults in `SConfig$Server`): the `spawns` default lists `spore:inf_human` (weight 80, 2 to 5), `inf_drowned` (10), `inf_pillager` (40), `inf_villager` (70), `inf_player` (20), `inf_wanderer` (25) and others. `dimension_parameters` defaults to `minecraft:is_overworld` (the biome tags where infected spawn) and `dimension_blacklist` to `forge:is_cold` and `minecraft:deep_dark` (biomes where they do not). The modifier reads all three keys (Measured by reading). The exact biome test was not traced (inference).
  - Block spread (`Sentities/FoliageSpread`, Measured by reading): it calls `Level.setBlock` at 21 sites, on a random-based cycle. Its spawners: `FungalBonemeal` (an item, so a player action), `HiveTumor`, `Proto`, `Mound`, `GastGeber` (entities). Config defaults: `mound` "Should the mound spread foliage and infect blocks?" true; "Should the hivemind spread madness?" true; "Should the Hivetumor spread madness?" true; GastGeber spreads foliage after a set number of seconds. The worldgen feature `spore:ground_fungal_foliage` is added to the mushroom-field biome (Measured: `forge/biome_modifier/ground_fungal_foliage_modifier.json`). Whether a mound or a tumor spawns without a player action was not traced (open).
  - Block breaking: a config switch "Should some infected have higher thinking such as opening doors or trying to break certain blocks?" (default true), and the hardness limits "The block breaking hardness of calamities" (5), "...hyper evolveds" (3), "...experiments" (1) (Measured: `SConfig$Server` defaults).
  - Forced chunk loading (`ExtremelySusThings/ChunkLoaderHelper`, `ChunkLoaderMob`, Measured by reading): implemented by `Proto`, `Vanguard`, `Calamity` (base class) and the hivemind (`HandlerEvents`). Each request forces chunks while the entity is alive, for `chunkLifeTicks` (value not read). Switches: "Should a calamity load chunks?" (default true), "Should a Vanguard load chunks on its way towards a village?" (default true), "Should the hivemind generate a chunkloader at its location?" (default true).
  - Scents (`Sentities/Utility/ScentEntity`, `onEntityDeath`): a dying Infected can spawn a Scent with chance "The chance for the scent to spawn from a mob dying (1-100)" (default 5), up to "The max amount of Scents that can spawn in an area" (default 5 in the range scan, cap 30 in the "Maximum number of scents" key, not resolved), life 4000 ticks, and "Should scent summon entities?" (default true). Its search is an AABB scan with radius 16 (Measured by reading).
  - Sounds and music (client): `SporeMusicPlayer`, encounter songs, all on the client (Measured by class names).
- Category (inference): a difficulty and enemy-content mod with an infection mechanic. Not a Mixin or engine mod.
- Does not do, per the code read: no Mixin into vanilla or other mods (section 7); no owner check for tamed mobs; no conversion of Animal-type mobs in the default list (see Defaults).
- Description vs source: the description says infected humans "rise again" after a bite. In the code the Mycelium effect deals damage and the conversion happens at death through `inf_human_conv` or `tryToMakeChild` (Measured). Whether the bite applies the effect was not traced (open).

## 5. Defaults

- Main feature on by default: yes. The mob spawn list, the Mycelium effect (through the mob AI, not traced in full) and the mound, hivemind and tumor spread are on (Measured: defaults). "Should the player be infected on death?" is true (Measured).
- Mycelium immunity list `mycelium` (Measured by reading): `minecraft:ghast`, `iron_golem`, `magma_cube`, `mooshroom`, `phantom`, `skeleton_horse`, `snow_golem`, `stray`, `wither`, `skeleton`. Note `skeleton_horse` (an AbstractHorse, an Animal in vanilla, inference).
- Animals: `at_an` false, so `Animal` types are not targets of the Mycelium effect by default (Measured).
- Config file: the registered config type of `SConfig$Server` was not read (SERVER or COMMON). If it is SERVER, a shipped copy would belong in `defaultconfigs/` (pack rule), and the pack ships none (Measured: no `spore` file in the jar; the pack's own files were not read for this profile).
- Key bindings: the jar registers no `KeyMapping` (grep of the classes: only `SpecificClientEvents` reads one vanilla `Options` field with `isDown`, the field name not resolved). No default key to check against the key rule (Measured for the registration; the read key was not identified).
- Config keys named in the text above all carry their defaults from `SConfig$Server` (Measured by reading the `define` calls).

## 6. Dependencies and side

- Required mods: none declared, by Modrinth (`dependencies` empty, Measured) and by the jar (no `[[dependencies.spore]]`, Measured by reading). The `examplemod` table is ignored by FML (see section 2).
- Optional: none declared. The Modrinth body names Better Combat, Create and Farmer's Delight as compatibilities (Claimed). The jar references Farmer's Delight only in one `ModList` check beside `jei` (in `InfectedKnife`, Measured by `javap`); no class reference to `com/simibubi` (Create) or to Better Combat was found (Measured by grep of the classes).
- Installed and in range: nothing to install for Spore. `forge` `[47,)` is met by 47.4.28 (Measured for the range; not checked against the pack's Forge version at load).
- Side: `both` according to Modrinth (`client_side: required`, `server_side: required`, `environment: client_and_server`, Measured via API). In the jar: the `Client` package has 530 classes, and there is no `clientSideOnly` flag in `mods.toml` (Measured). So `side = "both"` is the metafile value that fits; the server needs the entity, block and effect classes.

## 7. Conflicts with the installed mods

- Mods with the same function: no installed mod with the same function was found by name in `installed/` (196 files; Deeper and Darker, Zombie Awareness, L2 Hostility, Improved Mobs, Simple Enemy, Enhanced Celestials 2 and Iceandfire CE are installed). No class reference to these in the candidate (Measured by grep: `l2hostility`, `zombieawareness`, `improvedmobs`, `simpleenemy`, `enhancedcelestials`, `deeperdarker`, `iceandfire`, `touhou`, `doggy`: 0 classes each). `guardvillagers` appears only as the default value `guardvillagers:guard` in the config lists (Measured). The `sculk` hits are the Sculk Howler's own names (Measured by reading the class names).
- Options that installed mods already ship: no shared option was checked. The candidate's options live in its own config; the pack has no shipped config for it.
- Mixin hard conflicts (the research rule, Measured): the candidate has no Mixin config and no class with `org/spongepowered` annotations (`mixin` count 0 in the classes). `mixin_scan.py` gave 0 rows for `spore.jar`. The index `sculk-horde/installed-mixins.tsv` holds 11,279 rows from 152 installed jars (out of 196 files in `installed/`). `mixin_overlap.py` gave no rows. Hard conflicts: 0.
- Overlap with Deeper and Darker (Measured by reading): no class reference to `deeperdarker`. The two mods share the biome field: Spore's `dimension_blacklist` excludes `minecraft:deep_dark` by default, so its infected do not spawn in the Deep Dark biome (Measured by default). Otherside and ancient-city pieces were not checked (open). Sculk content is Spore's own `SculkHowler`, not Deeper and Darker's blocks (Measured by names; inference).
- Overlap with Vanilla Backport: no class reference (Measured by grep). Not checked at runtime.
- Overlap with the owned-mob mods (Touhou Little Maid, Doggy Talents Next, Ice and Fire CE, Guard Villagers): no class reference to their packages (Measured by grep). Their effect in practice comes from the Mycelium predicate and the `inf_human_conv` list (see section 4). For the pack's maids, dogs and dragons:
  - Ownership: not checked by the predicate or by the death handler (Measured).
  - Tamed mobs that are `Animal` subclasses (TamableAnimal extends Animal in vanilla, inference from the vanilla class, not read in this jar): not targeted by default (`at_an` false). If `at_an` is set true, they are targeted, take the Mycelium damage, and they are not converted (no animal in the read part of `inf_human_conv`; the death path does not convert them) (inference for the animal conversion, Measured for the read entries).
  - Tamed or owned mobs that are not `Animal` subclasses (depends on each mod's class hierarchy; not read here): targeted by default, so they take the Mycelium damage, and they are converted only if their type is in `inf_human_conv`. Ownership is not a check.
  - Guard Villagers' `guard` is in `inf_human_conv` (`guardvillagers:guard|spore:inf_villager`) and in the `attack` list beside the golems (Measured). A guard that dies with the Mycelium effect would be replaced by an infected villager (Measured for the pair; the trigger is the death path above).
- Config switches for the infection as a whole: the Mycelium effect is not switched off by a single key. The "Should attack Animals?" key and the `mycelium` immunity list are the only controls read for it (Measured). "Should the player be infected on death?" (default true) is a separate switch (Measured).
- Forced chunk loading: the calamity, Vanguard and hivemind switches above (Measured). Other installed chunk loaders were not compared.

## 8. Issues

- No issue tracker is linked (Modrinth `issues_url` null, no repository). The search for 1.20.1 Forge reports found no bug report for this build (Measured by WebSearch, 2026-12-06; no issue page opened).
- Bugs (Claimed, from a search summary of the CurseForge changelog of 2.2.0g): Gargoyle melee range limiter not working; Stahlmorder animation delay not working. Not checked in game.
- Compatibility (Claimed, Modrinth body): compatibilities with Better Combat, Create, Farmer's Delight. Not tested in this pack.
- Heavy (inference, not measured): the spread and chunk-loading features above run server tick code; no TPS report was found.
- Complicated: 1350 classes and about 400 Infected-related config keys (Measured by count of `define` calls in `SConfig$Server`).
- Game balance: the Mycelium effect and the natural spawn list are on by default (Measured); the author's intent to increase difficulty is Claimed.
- Conflicting: none found in the jar (section 7).
- Data-only issues: template leftovers in `mods.toml`, the manifest and `pack.mcmeta` (section 2).

## 9. Checks

`Func` ✓ (read from the bytecode, not run) | `Future` ~ (no repository and no commit data; last 1.20.1 file 2026-06-29; the author's direction is only Claimed) | `DL` MR+CF ✓ (2026-12-06) | `Build` ~ (Forge 1.20.1 build read from `mods.toml`, hash checked, and FML's dependency loading read from the 1.20.1 source branch head `c974df5` (2026-11-08), not from the 47.4.28 tag; the load is inferred from that source, not run) | `Conf` ✓ (0 Mixin rows in the candidate; index of 152 installed jars with Mixins, 196 files in `installed/`; 0 hard conflicts).

## 10. Not checked

- In-game load, the Forge log, and the effect on tamed mobs and on the pack's maids, dogs and dragons: not run (the rule: nothing is run). The owner's question about these is open.
- The source tag for 47.4.28: the Forge source read was the 1.20.1 branch head (`c974df5`, 2026-11-08); no tag for 47.4.28 exists in the repository (`git ls-remote --tags` lists none for 1.20.1). FML's dependency lookup is inferred to be the same in 47.4.28 (inference).
- The full `inf_human_conv` default list, the `attack` list and the `mycelium` list are read in part; the key of the `attack` list was not resolved.
- The class hierarchy of Touhou Little Maid, Doggy Talents Next, Ice and Fire CE dragons and Guard Villagers' guard: not read in those jars (the researcher's `installed/` holds them; not opened for this profile). The `Animal` status of each is therefore not measured.
- How `HurtTargetGoal` uses the owner, the `chunkLifeTicks` value, the `mob_cap` value, the exact biome test of the spawn modifier, and whether a mound or a tumor spawns without a player action: not traced in full.
- The read key of the vanilla `KeyMapping`, and whether `SConfig$Server` is a SERVER or COMMON config (not read).
- Performance: no measurement, no TPS report found.
- Guard Villagers' and Deeper and Darker's own class hierarchy and biome sets: not read.
- Otherside and ancient-city overlap with Deeper and Darker: not checked.
- Forge's behaviour with the root `pack.mcmeta` pack format: not checked.
- The Modrinth and CurseForge issue pages and the 2.2.0g changelog: not opened; the changelog text is a search summary (Claimed).
- Topic note: the caller's `inv.txt` gave the topic `invasion-faction` and a work folder in `sculk-horde`. The records brief named `difficulty-mods` (`comparison.md:161`). `invasion-faction/candidates.md` lists this candidate, so the profile is written there. The `difficulty-mods` row (96 entity types, 111 MB, Minecraft range read as excluding 1.20.1) is confirmed as a read of the key and the range, but its "excludes 1.20.1" is only true for the range as written (the key makes it inert).
