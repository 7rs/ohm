# Profile: Simple Life Crystals (`simple-life-crystals`)

Topic: max-health. Research date: 2026-12-02. Candidate given by the caller; no ranking here (the `synth` run compares).
Work dir (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health/simple-life-crystals/`
(`jar/slc-1.2.1-forge.jar` the downloaded file, `ex/` its extracted entries, `dis/` javap output of its classes, `mapping/` Mojang 1.20.1 client and server mappings, Mojang client and server jars, Forge MCP config, `mixin-slc.tsv`, `overlap-slc.md`). Nothing from the jar was run.

Stopper: none. The newest 1.20.1 Forge file loads on Forge 1.20.1 by reading its `mods.toml` (not run).

Labels: Measured (API, hashes, zip entries, counts); Measured by reading (class files, JSON, NBT, `mods.toml`, vanilla bytecode read with the Mojang 1.20.1 mappings); Claimed (author text, listing, or a WebFetch summary of a page); inference (reasoned from the read facts, not run in the game).

Nothing in this profile was tested in the game: every behaviour is read from the bytecode or data.

## 1. Identity

- Name: Simple Life Crystals (Modrinth title). The CurseForge page is titled "Life Crystals" (Claimed, page summary).
- Slug: `simple-life-crystals` (both platforms). Kind: mod (Modrinth `project_type` `mod`; a Forge mod class in the jar). Measured.
- Modrinth: https://modrinth.com/mod/simple-life-crystals (project ID `Ufp1ecKC`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/simple-life-crystals (project ID 1010125). Claimed (page summary).
- Repository: none listed (Modrinth `source_url` null). `gh api search/repositories` for `simple-life-crystals in:name`, `SimpleLifeCrystal` and `life crystals tazgirl` returned 0 repositories (2026-12-02). Jar only. Measured.
- Official site: none. Modrinth `wiki_url`, `issues_url`, `discord_url`, `source_url` are all null; the CurseForge page has no project link (Claimed). The `mods.toml` `displayURL` is malformed (`https://mcreator.nethttps://www.curseforge.com/members/tazgirl_/projects`); it points at the author's CurseForge member page. Measured by reading.
- Wiki or docs: none found.
- Author: Tazgirl (Modrinth owner; jar `authors = "Tazgirl_"`; CurseForge `tazgirl_`). Modrinth followers: 12. Measured (API).
- License: All Rights Reserved (Modrinth `LicenseRef-All-Rights-Reserved`, Measured; CurseForge "All Rights Reserved", Claimed). No redistribution grant is stated in the license text. The pack links the file through packwiz rather than hosting it. A note for the researcher, not a finding.
- Categories: Modrinth `decoration`, `game-mechanics`, `worldgen` (Measured). CurseForge: Adventure and RPG, Ores and Resources, Structures (Claimed).
- Environment: Modrinth `client_side` required, `server_side` required (Measured). CurseForge "Environment: Not Set" (Claimed).

## 2. Release

- Newest 1.20.1 Forge file: version `1.2.1`, Modrinth version ID `TjObbi9o`, name "1.2.1 Simple Life Crystals", release type `release`, game versions `1.20.1`, loaders `forge` only (Measured, API). File: `simplelifecrystal-1.2.1-1.20.1 (forge).jar`, 142,734 bytes.
- Hashes (Measured; the downloaded file matches the API): sha1 `f1d1f85ab89dbae414751f1ded092cac9458bfb7`; sha512 `539bd6dc745db71a281790d359a41ff70bf8c55bc086053e9b3c799ce11297e83abb79b1d3e69d0df0f83e563b1169cb4875e59eb89d767c785e26d4ae461962`.
- Date: Modrinth `date_published` 2025-04-06 23:45:46 UTC (Measured, API). CurseForge lists the same file name with 2025-03-25 (Claimed, page summary). The jar's zip entries are dated 2025-03-25 03:04:54 (Measured by reading the zip). Inference: the CurseForge date is the build date and the Modrinth date is the upload date, 12 days later. The CurseForge file hash was not checked (no CurseForge API key here).
- Dependencies of this file: none listed (Modrinth, Measured).
- Earlier 1.20.1 Forge file: `simplelifecrystal-1.1-1.20.1 (FORGE).jar`, 96,125 bytes, 2024-10-13, release, sha1 `2bfca8394cf52b851ded22e03dd15e294223c865` (Measured). Not the newest.
- Loader and Minecraft range as `META-INF/mods.toml` reads (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`; the only dependency is `modId = "minecraft"`, `versionRange = "[1.20.1]"`, `mandatory = true`, `side = "BOTH"`. No Forge or library dependency is declared. Forge 47.4.28 (the pack) is inside `[47,)`.
- `mods.toml` declares `version = "1.0"`, not `1.2.1` (Measured by reading; the file name is the only place with 1.2.1).
- The jar also carries `META-INF/neoforge.mods.toml` (NeoForge `[20.6.117,)`, Minecraft `[1.20.6]`). Inference: Forge 47 reads `mods.toml` only, so it is ignored. Not run.
- No Jar-in-Jar, no nested jar, no Mixin config, no `accesstransformer` beyond two AT lines for vanilla feature classes (`ScatteredOreFeature` constructor, `TreeFeature.m_142674_` public-f). Measured by reading (`META-INF/accesstransformer.cfg`). The AT lines are not used by any feature of this mod's gain; they are read only for completeness.
- Built with MCreator (package `net.mcreator.simplelifecrystal`, Measured). Inference from the package names.
- Loads on Forge 1.20.1: yes, by reading (not run).

## 3. Downloads and future

- Downloads, Modrinth: 17,438 (all versions, Measured via API, 2026-12-02). Per file: 1.2.1 Forge 8,562; 1.1 Forge 8,641 (Measured).
- Downloads, CurseForge: 141,764 (Claimed, WebFetch summary of the page, read 2026-12-02).
- Last release: 1.2.1, Modrinth 2025-04-06 (CurseForge 2025-03-25). About 20 months before this check. Measured (API) and Claimed (CurseForge).
- Last commit: none (no repository).
- Issues: no tracker (`issues_url` null). The CurseForge page shows "Comments (18)" (Claimed); the comments are behind a sign-in, so their text was not read. Recent issues: none found.
- Author direction (Claimed, Modrinth body): the Mini Heart Lantern is "a test" and "more sizes are to come". The author will not rename the item and block IDs ("separated for a reason I've forgotten and I don't fancy rewriting to find out why").
- Past updates (Claimed): 1.1 added the Mini Heart Lantern; 1.2 added "a few configurable underground structures and rebalanced some generation".

## 4. Function

What it is: a consumable that raises the player's maximum health by one heart (2 HP) per crystal eaten, up to a number of uses per player. Crystals are found underground in the Overworld as blocks, singly and inside four small structures. Breaking a crystal block with a pickaxe gives the item back. A craftable lantern gives a small regeneration aura (a separate feature).

Its category, as the listing says: game mechanics, worldgen, decoration (Claimed). In kind it is a permanent max-health item (a consumable with a per-player counter), not a potion, not a modifier and not a mob change.

### 4.1 The numbers at default (Measured by reading the default values in `LifeCrystalConfigsConfiguration`)

- HP gained per crystal: 2.0 HP = one heart (config `Health per crystal`, default `2.0`).
- Maximum crystals (uses) per player: 10 (config `Maximum uses per player`, default `10.0`). The count is per player, not per world.
- Total gain at default: +20 HP, so the maximum goes from 20 HP (10 hearts) to 40 HP (20 hearts).
- Base max health in vanilla: default 20, minimum 1, maximum 1024 (Measured by reading the Mojang 1.20.1 server bytecode: `Attributes.MAX_HEALTH` is `RangedAttribute("generic.max_health", 20.0, 1.0, 1024.0)`).
- Ranges: the config declares no range for either value (`define` without min and max). Example: 50 uses at 2.0 would give +100 HP. The total is then limited by the attribute cap: 1024 in vanilla, and 1,000,000 with the installed AttributeFix defaults (see 7.1).
- Units: the code adds the value to the attribute base as HP. Fractional `Maximum uses` values are compared as numbers (`10.5` gives 11 uses).

### 4.2 How a crystal is used (Measured by reading)

- The item is food: its `FoodProperties` have nutrition 0, saturation 0.1 and `alwaysEat` (the player can eat it at a full food bar). It takes 60 ticks (3 seconds) to use (`getUseDuration` 60). Stack size 64 (`stacksTo(64)`).
- Using it while aiming at an empty space (not a block) starts eating. Right-clicking a block face does not eat: the item's `useOn` runs the placement and always returns SUCCESS.
- When eating finishes, the vanilla `Item.finishUsingItem` calls `LivingEntity.eat`, which removes one item unless the player is in creative (`Abilities.instabuild`). This is the vanilla shrink, read from the Mojang 1.20.1 server bytecode.
- Then the mod's procedure runs (`LifeCrystalItemPlayerFinishesUsingItemProcedure`):
  - Below the cap (counter < `Maximum uses per player`): counter +1, the max-health base value + `Health per crystal`, and life-crystal particles on the server.
  - At the cap: a message "You have reached your maximum uses of this item" (a `msg @p` command) and `ItemStack.grow(1)`, which gives back the crystal the vanilla step removed. Net: the crystal is not consumed at the cap and nothing is gained.
  - Inference: in creative, nothing is removed by the vanilla step, so at the cap `grow(1)` adds a crystal.
- Placing: right-clicking a block face runs `LifeCrystalItemRightclickedOnBlockProcedure`. It places one `simplelifecrystal:life_crystal` block in the cell next to the clicked face (the cell tests were only partly decoded: the procedure branches on the face and on sneaking, and checks the crops and flowers tags, liquids, air and the `facing` property of the block behind), then removes one crystal (`shrink(1)`). Placed crystals are not the item.

### 4.3 Is the gain permanent? Death and respawn (Measured by reading, with inference marked)

- The gain is a change of the attribute base value (`setBaseValue`), not an attribute modifier. Vanilla saves attribute base values in the entity NBT: `LivingEntity.addAdditionalSaveData` writes the `Attributes` list through `AttributeMap.save()` (read from the Mojang 1.20.1 server bytecode). So the base value stays across logouts (inference: not run).
- The counter (`NumberOfLifeCrystalsUsed`, a double) lives in a Forge player capability (`PlayerVariablesProvider` with `writeNBT`/`readNBT`). The clone handler copies it to the new player on death and on dimension change; the `isWasDeath` branch does nothing extra (Measured by reading).
- Death: vanilla builds a new `ServerPlayer`. Vanilla does not copy the attribute base values: `AttributeMap.assignValues` is defined in the class `AttributeMap`, and no other class of the 1.20.1 server jar calls it (every class entry of the 1.20.1 server jar was scanned, 11,355 entries; Measured by reading). So the base is 20 again on the new player.
- Respawn: `SetHealthOnSpawnProcedure` runs on `PlayerRespawnEvent` and sets the base to `base + counter × Health per crystal`. With the base at 20 after vanilla's reset, the result is `20 + counter × AMOUNT`. No double count (Measured by reading the procedure and the vanilla reset).
- Current health after respawn: the new player's health is set by the constructor to 20 (Measured by reading: `LivingEntity` constructor calls `setHealth(getMaxHealth())`; vanilla respawn then copies `getHealth()` of the new player, which is the same 20). The mod raises only the max, so the player is expected to appear at 20 of 40 HP and regenerate (inference: the Forge event runs after the respawn; not run).
- Dimension change and login: the counter and the base remain; `PlayerRespawnEvent` does not run (Measured by reading the listened events: `PlayerLoggedIn` and `PlayerChangedDimension` only sync the counter to the client).
- Config changes: `Health per crystal` and `Maximum uses` are read when used or respawned. A changed `Health per crystal` changes the max of existing players at their next respawn (base = 20 + counter × new value); a lower cap does not remove gained HP (inference from the code).
- PlayerRevive's bleeding state: a bleeding player is alive, so no clone or respawn event runs. PlayerRevive's jar names neither `PlayerRespawnEvent` nor `PlayerEvent$Clone`; it calls `setHealth` (Measured by reading the names). A death after bleeding is a normal death (inference).
- Hardcore: the pack is named "Optimized Hardcore Modpack". The repository sets no Minecraft hardcore flag (a search of the repository outside `refs/` finds the word only in the README title). Not checked.

### 4.4 How crystals are obtained

Worldgen (Measured by reading the JSON and the feature and procedure bytecode). All features are added by `forge:add_features` with biomes `forge:any` (no biome list). Every feature checks the dimension is the Overworld (`Level.OVERWORLD`, resolved by its Mojang name).

- `spawn_health_crystal` (single crystal; step `vegetal_decoration`):
  - Placed feature: `count 3` (three tries per chunk), random x and z in the chunk, y uniform from -63 (`above_bottom` 1) to 32 (`absolute` 32). The cell must be in `#simplelifecrystal:life_crystal_replacables` (`minecraft:air`, `minecraft:water`, `minecraft:lava`), with a solid block below it.
  - Then the feature asks the procedure: `Do generation` is true, the dimension is the Overworld, and a roll from `RandomSource.create()` (no seed; Measured: the mapped overload has no argument) in [0, 0.9999] must be greater than `Failure chance` (default 0.8). A try that passes the position tests yields a crystal with 20 % chance (default).
  - Upper bound before the position tests: 3 × 0.2 = 0.6 crystals per chunk. The real rate depends on how often the cell tests pass; not measured.
  - The author's remark that oceans match more often is consistent with this code: water counts as an open cell, so an ocean floor below y 32 qualifies (inference).
- Structures (step `underground_structures`; each has its own toggle and roll; all four check the Overworld; all contain `simplelifecrystal:life_crystal` blocks, no chests, no loot tables; Measured by reading the NBT):
  - Heart shrine one (`heart_shrine_1`): placed `rarity_filter` chance 1 (every chunk tries), y -58 to 30. Passes at 25 % (`Heart shrine one failure chance` 0.75), then a neighbourhood test (decoded only in part). Upper bound: 25 % of chunks before the neighbourhood test.
  - Heart chamber (`heart_chamber`): rarity 2 (one chunk in two), y -58 to 30, passes at 30 % (failure 0.7), then a neighbourhood count that must be more than 5 and less than 25 (decoded in part). Random rotation and mirror. Its NBT has red carpet, as the author warns; it ignores `medium_heart_lantern`. Upper bound: 15 % of chunks.
  - Buried stone heart altar (`heart_shrine_stone_buried`): rarity 4 (one chunk in four), y 1 to 30, passes at 8 % (failure 0.92), neighbourhood test. Upper bound: 2 % of chunks.
  - Buried deepslate heart altar (`heart_shrine_deepslate_buried`): rarity 4, y -62 to 0, passes at 8 % (failure 0.92), neighbourhood test. Upper bound: 2 % of chunks.
  - The number of crystal blocks inside each structure was not counted.
  - Inference: the structure rolls also use `RandomSource.create()`, so placements do not follow the world seed. Not run.
- The rates above are upper bounds from the gates. Nothing was measured in a world.

Breaking a crystal block (Measured by reading): hardness 1.0 and blast resistance 10.0 (`strength(1.0, 10.0)`), tag `needs_stone_tool`. The block's own loot table is `minecraft:air`, so vanilla drops nothing. `LifeCrystalBlockDestroyedByPlayerProcedure` drops one `life_crystal_item` as an item entity with a pickup delay of 10 ticks when the held item is in `minecraft:pickaxes` (any pickaxe tier; no tier check). Other tools give nothing.

Recipes and loot (Measured): no recipe makes the crystal item; no loot modifier; no chest loot. The only recipe that uses it is the Mini Heart Lantern: 5 iron nuggets, 1 chain and 1 life crystal item in the pattern `aba / _c_ / aaa`, giving 3 lanterns.

### 4.5 Mini Heart Lantern (a separate regeneration feature; Measured by reading)

- Mini lantern (`heart_lantern`): every 10 ticks (the config comment; the block's own tick rate was not read), the procedure rolls `RandomSource.create()` in [0, 1); if the roll is at most `Procc chance per random tick` (default 0.02) it adds Regeneration at amplifier `Regen level` (default 0.0, so Regeneration I) for `Regen duration (in ticks)` (default 10) to the entities in a box centred on the lantern, `Regen diameter` wide (default 6, so ±3 blocks; inflate by diameter/2). The code tests for players and then for living entities; the comment says players.
- Medium lantern (`medium_heart_lantern`): labelled "WIP, ignore this" in the config. The code is the same shape with defaults diameter 10, chance 0.03, Regeneration II (level 1.0), 15 ticks. It has a block and a loot table but no recipe and no structure (Measured).

### 4.6 Config (Measured by reading `SimplelifecrystalModConfigs` and `LifeCrystalConfigsConfiguration`)

- Type `COMMON`, file `config/LifeCrystalConfigs.toml`. There is no `SERVER` config, so there is no `serverconfig/` file and `defaultconfigs/` does not apply. The pack ships no copy (no file in `config/`). The mod writes the defaults at first launch.
- Keys (section, key, default, what it does; no ranges are declared in code):
  - `Life Crystals`: `Maximum uses per player` = 10.0 (the use cap, `USES`); `Health per crystal` = 2.0 (HP per crystal, `AMOUNT`).
  - `Generation`: `Do generation` = true (the single-crystal feature, `GENERATE`); `Failure chance` = 0.8 (the single-crystal roll, `REMOVALCHANCE`; comment "Chance of a life crystal failing to generate, use to configure rarity").
  - `Mini Lantern`: `Enable regen from Mini Lamp` = true; `Regen diameter` = 6.0; `Procc chance per random tick` = 0.02; `Regen level` = 0.0; `Regen duration (in ticks)` = 10.0.
  - `Medium Lantern (ignore this, WIP for future update)`: `Enable regen from Mini Lamp` = true; `Regen diameter` = 10.0; `Procc chance per random tick` = 0.03; `Regen level` = 1.0; `Regen duration (in ticks)` = 15.0.
  - `Structures`: `Do structure generation` = true; `Generate heart shrine one` = true; `Heart shrine one failure chance` = 0.75; `Generate buried stone heart altar` = true; `Buried stone heart altar failure chance` = 0.92; `Generate buried deepslate heart altar` = true; `Buried deepslate heart altar failure chance` = 0.92; `Generate heart chamber` = true; `Heart chamber failure chance` = 0.7.
- No `min`/`max` exists in code (`define` only). A chance outside 0 to 1 is accepted and compared as a number (inference from `dcmpg`).

### 4.7 HUD (no HUD code in the jar; the hearts are vanilla)

- The jar has no GUI or overlay class (Measured: class list). The rows come from vanilla `Gui.renderPlayerHealth` (Mojang 1.20.1 client mapping; constants read from the bytecode).
- Each heart is 2 HP, 10 hearts per row (20 HP per row). Rows = ceil((max HP + absorption) / 20). Row spacing in pixels = max(10 − (rows − 2), 3). Measured by reading the arithmetic (`/2`, `/10`, `10 − (rows − 2)`, floor 3).
- At default: 40 HP is 2 rows at 10 px; 100 HP is 5 rows at 7 px; 200 HP is 10 rows at 3 px (the floor). Whether the stacked rows overlap or leave the screen in practice: not checked in the game.

### 4.8 Description against source

- "Consume 10 max and gain a heart per crystal": matches (`Maximum uses` 10.0, `Health per crystal` 2.0 = one heart). Measured.
- "Appear in caves between y = -64 and y = 32": the code has no cave test. It tests an air, water or lava cell with a solid block below, between y -63 and 32 (not -64). The structures use other ranges (see 4.4). Measured by reading.
- "Additional config options to disable generation and make it rarer or more common": matches (`Do generation`, `Failure chance`, the structure toggles and failure chances).
- "Use `simplelifecrystals:life_crystal_item` for rewards": matches the item's ID.
- "Most structures are stone or deepslate; the heart chamber has red carpet": matches the NBT (red carpet is in `heart_chamber.nbt`).
- The lantern "fully configurable": matches the config keys above.

## 5. Defaults

- Main feature (the gain): on. 10 uses, 2 HP each, generation on, all four structures on. The Mini Heart Lantern regen is on.
- Default key bindings: none. The jar registers no key mapping (no `KeyMapping`, no keybind or key-registration class: Measured by searching the disassembly). The key rule in `.claude/refs/notes.md:11` does not apply; nothing goes into `keybindings.txt`.
- Default Options: nothing shipped for this mod. The pack's `config/` has no `LifeCrystalConfigs.toml` (Measured).
- Vanilla settings: none for max health; the vanilla attribute has no option.

## 6. Dependencies and side

- Required mods: none besides Minecraft 1.20.1 (`mods.toml`, Measured by reading). Modrinth lists no dependency for the 1.2.1 Forge file (Measured). Nothing to install.
- No libraries, no Jar-in-Jar, no Mixin config (Measured by reading).
- Side: both. Modrinth lists client and server as required (Measured). The jar has no `clientSideOnly` and its dependency side is `BOTH` (Measured by reading). The only client code is the particle (`LifeCrystalParticleParticle` and its provider), registered in `SimplelifecrystalModParticles`, whose event-bus subscriber is `Dist.CLIENT`. So a dedicated server does not load it (inference from the annotation; Measured that the annotation exists).
- Server: the rules run on the server (the procedures, the events, the worldgen). The COMMON config must match on the server; the config file is in `config/` on the server too.

## 7. Conflicts with the installed mods

### 7.1 Mods with the same function, and options already shipped

- Terramity (0.9.8, installed, `terramity`) already raises max health permanently, with Curios rings (Measured by reading the jar; `Curios` 5.14.1 is installed):
  - Life Ring (`terramity:life_ring`, Curios ring, crafted from an iridescent shard, a gaianite cluster and an empty ring): `onEquip` adds 2 to the max-health base, `onUnequip` takes 2 away; tooltip "Passive Effect: +2 Max Health".
  - Life Ring + (`terramity:life_ring_plus`, crafted from a crystal heart, a void alloy, a life ring and an onyx): +4 on equip, −4 on unequip; tooltip "+4 Max Health".
  - Both change the base value like the crystal does, so the bonuses add up while they are worn (inference from the code).
- Other Terramity items (Measured from the language file and class names): Crystal Heart (an active accessory: a rune circle with Regeneration II for 8.5 s, 45 s cooldown; no max-health change), Holy Heart Necklace (effect not read), Chthonic Crystal and its block (an ore), Block and Cluster of Prismatic Crystal (blocks), Music Sheet of Resilience (Health Boost III for 60 s: a temporary effect), Forbidden Fruit (lose half your health), Focus Scarf (revive with half a heart on death), Daemonium Glass Ring (half a heart after a fatal hit, 2 uses). None of them is a crystal. Terramity's config classes hold boss health values and one client flag, and no player max-health key (Measured by reading the config classes).
- AttributeFix (21.0.5, installed): not a gain; it changes the min and max bounds of ranged attributes through a Mixin accessor (`AccessorRangedAttribute`: `minValue`, `maxValue`). Its default map sets the max of `MAX_HEALTH`, `ARMOR`, `ARMOR_TOUGHNESS`, `ATTACK_DAMAGE` and `ATTACK_KNOCKBACK` to 1,000,000 (Measured by reading the static initializer; the file is `config/attributefix.json`). The pack does not ship that file (Measured), so the defaults apply after first launch (inference that the generated file keeps them). Vanilla's cap of 1024 is therefore raised. The crystal's 20 HP at default is far below both.
- Improved Mobs and L2 Hostility scale mob health and damage, not the player's max health (from `.claude/refs/settings.md` and `.claude/refs/issues.md:293`). Their jars were not read for player attributes (Not checked).
- By folder name, no other installed mod is a heart, health or life mod (the keyword search `heart|health|life|crystal|max|hp|...` over the 188 folders returned only Terramity, AttributeFix, Curios, GraveStone, PlayerRevive, Improved Mobs and the L2 mods). The content of the other jars was not scanned for max-health items.
- No installed mod has an option for this mod (none has one for crystals or max health; Terramity's configs have none).
- "No mod" (other profile): the installed options are AttributeFix's cap and Terramity's rings above.

### 7.2 Mixin scan (against `installed-mixins.tsv`)

- The jar has no Mixin: no class names `org/spongepowered`, no `*.mixins.json`, no jar-in-jar (Measured by reading). `mixin_scan.py` gives 0 rows from 0 jars; `mixin_overlap.py` gives 0 hard conflicts (output `overlap-slc.md`).
- The index holds 10,992 rows from 147 installed jars that have Mixins (of 188 installed folders). Hard conflicts: 0 against those 147 jars.
- The candidate's features depend on vanilla attributes, Forge events and capabilities, not on any hooked method. There is no Mixin overlap to read by hand.

### 7.3 Event handlers on the same path (presence only, not read)

The crystal's respawn, clone and death paths share Forge events with these installed jars (their class files name the event; a name in the constant pool does not show a handler):
- `PlayerEvent$PlayerRespawnEvent` (12 jars): aether, architectury-api, balm, irons-spells-n-spellbooks, mekanism, mowzies-mobs, puzzles-lib, sophisticated-backpacks, superb-warfare, tacz-combined-arms, the-twilight-forest, timeless-and-classics-zero.
- `PlayerEvent$Clone` (22 jars): aether, alltheleaks, architectury-api, botania, clanging-howl, curios, gravestone-mod, improved-mobs, irons-spells-n-spellbooks, l2library, mekanism, parcool, presence-footsteps-forge, puzzles-lib, sophisticated-backpacks, superb-warfare, tenshilib, timeless-and-classics-zero, touhou-little-maid, uranus, xaeros-minimap, xaeros-world-map.
- `LivingDeathEvent` (18 jars): architectury-api, balm, botania, clanging-howl, gravestone-mod, irons-spells-n-spellbooks, l2-complements, l2hostility, l_enders-cataclysm, platform, playerrevive, puzzles-lib, simple-enemy, superb-warfare, tacz-combined-arms, terramity, the-twilight-forest, touhou-little-maid.
- Not read: the order of these handlers, and whether any changes max health or current health on respawn. Terramity's jar names `LivingDeathEvent`; its death items (Focus Scarf, Daemonium Glass Ring) are described as death effects, and their handlers were not read.
- Curios calls `onEquip` and `onUnequip` on the Terramity rings. Whether Curios calls `onEquip` again after a respawn was not read (Not checked). If it does not, a worn ring's +2 or +4 is lost at the respawn that resets the base (inference), and the crystal procedure restores only the crystals.

### 7.4 Pack settings that touch the same values

- AttributeFix: see 7.1 (no pack file; defaults).
- PlayerRevive (`config/playerrevive.json`, `bleedInSingleplayer` true; `.claude/refs/settings.md:421`): a bleeding player is alive and gets no respawn, so the crystal's respawn path runs only after a real death.
- GraveStone: nothing shipped; no max-health path (its jar names the death and clone events only).

## 8. Issues

Sources: no issue tracker, no repository, no review text (the CurseForge comments are behind a sign-in; 18 comments are counted). The points below come from reading the jar and are unverified in the game.

- Bugs (by reading, not run):
  - At the cap, the eaten crystal is returned with `grow(1)` (see 4.2). In creative, nothing is removed by eating, so the cap adds a crystal (inference from the code path).
  - Respawn: the new max is not filled. Vanilla sets the current health to the constructor value (20), and the procedure does not set health. The player is expected to spawn at 20 of 40 (inference; the author may not have seen it).
  - Changing `Health per crystal` changes existing players' max only at their next respawn (inference from the code).
  - A Terramity ring's base bonus may be lost at a respawn that resets the base (see 7.3; not checked).
  - Metadata: `mods.toml` says `version = "1.0"` for the 1.2.1 file; the `displayURL` is malformed (see 1); `neoforge.mods.toml` names 1.20.6 inside the Forge jar (inference: ignored by Forge 47).
  - Medium Lantern: the code and config ship as WIP (no recipe, not in a structure). Measured.
  - Config: no ranges (4.6). A chance above 1 means the feature never runs; below 0 it always runs (inference from `dcmpg`).
- Compatibility: no Mixin, so no hard conflict. The event overlap is listed in 7.3 (not run).
- Conflicting: the Terramity Life Ring and Life Ring + give the same kind of permanent max health (7.1). Overlap, not a clash found in code.
- Heavy: worldgen adds up to 3 crystal tries per chunk plus four structure features per chunk (the structure features are gated by a chunk roll and a neighbourhood test). The cost was not measured. Distant Horizons and the new structures are unverified (`.claude/refs/issues.md:205`).
- Complicated: 23 config keys in five sections. The "Failure chance" keys are the chance that nothing is generated (the pass chance is 1 minus it). The Medium section does nothing (no recipe, no spawn).
- Game balance (facts): 10 uses give +20 HP at default, per player, and the counter is kept through death. Whether that is too much or too little for a hardcore pack is for the researcher, not this profile.

## 9. Checks

Func ✓ (jar read: bytecode, JSON, NBT; not run) · Future ~ (no repository; dates and author text only; comments unreadable) · DL MR+CF ~ (Modrinth measured by API; CurseForge count Claimed from a page summary) · Build ✓ (`mods.toml` and the file read; not run) · Conf ✓ (0 hard conflicts; the jar has no Mixins; 147 installed jars with Mixin rows indexed, of 188 folders)

## 10. Not checked

- Anything in the game: eating, the cap, placing, breaking, death and respawn, the HUD rows, the rate of crystals and structures in a world, the lantern.
- The CurseForge file hash and the CurseForge API (no key); the CurseForge comments (sign-in).
- The neighbourhood tests of the shrine and the heart chamber, and the exact cell test of the placed crystal: decoded in part only.
- The order of Forge's `PlayerRespawnEvent` relative to the respawn (inference); the handlers of the installed jars listed in 7.3 (presence only).
- Curios calls on respawn, login and death (Curios not read).
- PlayerRevive's bleeding path with the crystal (not run).
- Whether the pack uses Minecraft's hardcore flag (the repository does not set it; only the title says hardcore).
- Whether L2 Hostility or Improved Mobs read the player's max health (their jars were not read for it).
- Distant Horizons with the four structures and the single crystal (`.claude/refs/issues.md:205`, unverified).
- The ocean remark and the water-cell reading (inference).
- The structure rolls and the crystal roll use an unseeded `RandomSource` (Measured from the mapped name; whether that changes placements against a fixed seed was not run).
