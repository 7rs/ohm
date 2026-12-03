# terraria-bosses: Terramity (and the other Terraria-style boss and weapon mods)

Date: 2026-12-01. Nothing was run in the game. Nothing was added, removed or updated: the user has not approved anything. Evidence levels: Measured (counts, dates, hashes), Measured by reading (class files, config keys, zip contents), Claimed (an author's statement), inference (reasoned, not checked).

Decision 2026-12-01 (user): added with Caelus API 3.2.0; no key unbound, no config shipped.

## Question

The user wants Terramity (Modrinth `terramity`) in ohm (Minecraft 1.20.1, Forge 47.4.28). Should it go in, what does it need, what does it fight with, and how big is it (a whole-world feature like The Aether or The Twilight Forest, or a smaller addition like Cataclysm or Mowzie's Mobs)?

## Index check

`.claude/refs/comparisons/index.md` has no Terramity row. The only earlier look is the ledger row in `.claude/refs/comparisons/difficulty-mods/` (`products.csv`: reviewed, 0.9.8, 2025-01-05, "Terraria-like bosses and weapons; last build 2025-01"; `jar_summary.csv`; 0 hard conflicts in the scan of 2026-11-25 against 135 jars; difficulty-mods `comparison.md` calls it "old"). That question was mob difficulty, so it is not a result for this one. What went stale since: the installed set is 182 jars now (was 135), so the scan was redone (below); Curios, GeckoLib and Patchouli are installed; Caelus is not.

## Recommendation

Add, with conditions (the user asked for it; nothing in the jar blocks it). The jar has no Mixin and no hard conflict, loads on Forge 1.20.1, and its libraries are installed except one (Caelus API 3.2.0, required in practice). What the user takes on, in order of weight:

1. It is a progression mod, not a boss pack: 569 items, 207 blocks, about 17 armor sets, 38 guns (a third gun system next to TaCZ and Superb Warfare), about 179 Curios accessories. Its size is in items, not in world: no dimension, one biome, 17 structures.
2. Last release 2025-01-05 (23 months ago), no repository, bugs go to a Discord. The page has said "v1.0 COMING SOON, rework from the ground up" since before that release. A 1.0 rework may rename or remove items (inference), so a world built on 0.9.8 may not survive the update.
3. Seven key bindings to rebind (C, V, X, H, Space, left and right mouse), all of them limited to a worn item (see Keys).
4. Its bosses are strong by default (health 450 to 1000, the Ender Dragon has 200) and nothing scales them but the number of players around.

If the user prefers a smaller step: hold it and keep Cataclysm and Mowzie's as the boss content (no mod). Reject is not warranted by anything read.

## Candidates

All Forge 1.20.1 builds read from the jar (`META-INF/mods.toml`). "Hooks" is the Mixin hook count from the scan. Downloads are Modrinth unless stated.

| Candidate | Source, version, last release | Downloads | Jar | Side (jar) | Required (jar) | Hooks | Size of content |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Terramity | Modrinth and CurseForge, 0.9.8, release, 2025-01-05 (same file on both) | 2.43 M Modrinth, 4.14 M CurseForge | 25.8 MB | both (no `clientSideOnly`) | `mods.toml` lists curios, caelus, patchouli, geckolib, jei as optional; Modrinth lists GeckoLib, Patchouli, Caelus, Curios as required; code needs Curios, GeckoLib, Caelus | 0 | 45 entity keys, 569 items, 207 blocks, 17 structures (47 templates), 1 biome, 0 dimensions, 7 boss entities |
| Confluence: Otherworld | Modrinth, forge-1.2.13, release, 2026-11-29 | 0.45 M | 55.2 MB | both | Curios `[5.14.1,)`, GeckoLib `[4.8.4,)`, `portlib [1.3.3,)` (not in the pack, not in its jar-in-jar list), Forge `[47.4.20,)` | 233 | 611 entity keys, 2074 items, 1261 blocks, 30 structures, 46 biomes, `world_preset` "secret seeds", 3076 recipes |
| Terra Entity | Modrinth, 1.2.3, release, 2026-03-23 (submodule of Confluence) | 0.07 M | 8.7 MB | both | CafeLib (bundled) | 38 | 239 entity keys: 6 Terraria bosses (King Slime, Eye of Cthulhu, Eater of Worlds, Queen Bee, Skeletron, Wall of Flesh), about 17 NPCs, yoyos, whips, summon staffs |
| Armageddon | CurseForge 3.3.0d (2026-11-16) is newer than Modrinth v3.3.0b (2026-10-13) | 1.95 M CurseForge, 0.04 M Modrinth | 11.4 MB | both | GeckoLib, Curios, AttributeFix, Patchouli (all installed); 0 hooks | 0 | 43 entity keys, 469 items, no worldgen data in the jar; 5 bosses before the Ender Dragon and 7 after, "Blocked Ore" (a boss must die before an ore tier can be used) and "Blocked Nether" |
| Marium's Soulslike Weaponry | Modrinth, 1.4.10, release, 2026-09-22 | 4.39 M | 52.2 MB | both | GeckoLib `[4.8.3,)`, AttributeFix `[21.0.4,)` (installed), Ranged Weapon API `[2.3.4,)` (not installed) | 50 | 64 entity keys, 145 items (40+ legendary weapons), parry and posture system |
| Meet Your Fight | Modrinth, 1.6.2, release, 2026-09-23 | 5.59 M | 22.6 MB | both | Curios (installed) | 0 | 5 entity keys, 4 bosses, 36 items |
| Legendary Monsters | Modrinth, 2.2.4, release, 2026-10-23 | 8.46 M | 42.9 MB | both | none | 4 | 37 entity keys, 237 items, 13 structures |
| Bosses of Mass Destruction | Modrinth, 1.1.2, release, 2024-01-29 | 4.79 M | 1.7 MB | both | CERBON's API, GeckoLib, Cloth Config | 6 | 9 entity keys, 4 bosses |
| Fargo's Bosses | CurseForge only, 1.0.1, 2026-09-28 | 290 | not read | | Cataclysm, Meet Your Fight, Legendary Monsters, Alex's Caves (per the page) | not read | 2 bosses (Abomination, Mutant) |
| Born in War Ashes | CurseForge only, 1.0.0.02 beta, 2025-06-06 | 691 | not read | | GeckoLib, Curios (per the page) | not read | not read |
| Caelus API (library for Terramity) | Modrinth, 3.2.0+1.20.1, release, 2024-04-22 | 9.16 M | 0.03 MB | both | none | 5 | attribute for elytra-style flight |
| No mod | keep Cataclysm 3.31, Mowzie's Mobs 1.8.2, IceAndFire CE, Wither: Reincarnated, Simply Swords, Iron's Spells, TaCZ, Superb Warfare | | | | | | already installed |

How they differ:

- Terramity: function is a Terraria-style progression ladder (metals in tiers, boss-gated materials, accessories in Curios, guns with ammo, an ocarina with music sheets, a Patchouli guidebook). Method is MCreator-generated code with data files; no Mixin. Category is content addition plus items.
- Confluence and Terra Entity: the closest copy of Terraria itself (NPCs, shimmer, wiring, secret seeds). Heavy: 233 Mixin hooks on `Player`, `LivingEntity`, `Mob`, `EnderDragon`, `Difficulty`, `ServerLevel`, damage sources, bows and crossbows, plus a coremod script. Not recommended here.
- Armageddon: a gate, not an addition. It stops the player from using iron, diamond and other tiers until a boss dies (Claimed on its page). That cuts across Create, Mekanism, AE2, TaCZ and the other tech mods (inference) and is not what the user asked for.
- Marium's Soulslike Weaponry and Legendary Monsters: boss plus weapon mods in the Cataclysm class. Marium's adds a parry system.
- Meet Your Fight and Bosses of Mass Destruction: boss packs, small, no progression system.

## Terramity: what the jar holds (Measured by reading)

- Loader: `javafml`, `loaderVersion [47,)`, Minecraft `[1.20.1]`. No Mixin config (no `org/spongepowered` string in any of 3033 classes). Access transformer: `MultiNoiseBiomeSource.parameters`, `ChunkGenerator.biomeSource`, `featuresPerStep`, `generationSettingsGetter`, `NoiseBasedChunkGenerator.settings`, `SurfaceRules$SequenceRuleSource`, `ScatteredOreFeature.<init>`, `TreeFeature.place`. Download: Modrinth file `terramity-0.9.8-forge-1.20.1.jar`, sha1 `898ef261a7d05e844dc879f38b2f37333765704a` (matches the API), 27,024,132 bytes, same size on CurseForge (file 6054971).
- Libraries: GeckoLib (358 classes reference it; 52 of 52 distinct references resolve in the pack's GeckoLib 4.8.4), Curios (344 classes; 17 of 17 resolve in Curios 5.14.1), Caelus (3 classes: Mortal Flight effect start and expiry, Reverium Paladin chestplate tick; 2 of 2 resolve in Caelus 3.2.0), Patchouli (0 class references: the guidebook is data under `assets/terramity/patchouli_books`, so Patchouli is needed only to open the book), JEI (information class). `mods.toml` marks all five optional, so a missing Caelus would not stop the launch; the three procedures would fail when run (inference). Install Caelus: Modrinth lists it as required.
- Curios slots: it registers the presets belt, charm, hands, head, necklace and ring through `InterModComms`. Slot tags hold 179 items (charm 68, ring 33, necklace 26, hands 22, belt 21, head 9).
- Dimensions: 0. Biomes: 1 (`scorched_caves`, listed in the mineshaft and stronghold biome tags). The class `TerramityModBiomes` rebuilds the overworld noise settings, surface rules and biome parameters (MCreator biome injection; inference from the classes it touches). Structures: 17 (14 overworld, 3 Nether: `chthonian_breach`, `chthonic_cathedral`, `chthonic_dungeon`; overworld ones in forest, taiga, swamp, snowy, ocean and any-overworld biomes, `subterranean_shrine` every 5 to 7 chunks), 47 NBT templates. 33 biome modifiers: 17 ore features and 14 mob spawns (fairies, gnomes, Uvogre, Thunker, Hellrok, Duskrok, Megabite, Echo Bug and others).
- Bosses (guidebook entries and config): Gob, King of Gnomes (450 health), Super Sniffer (550), Ultra Sniffer (900), Trial Guardian (800), and the three Shadow Wizards: Archmage Gundalf (1000), Enchanter Merlin (700), Sorceress Circe (700). Mini-bosses: Virtue 700, Hellrok 200, Duskrok 100. Others: Dungeon Effigy, Dungeon Sentry, Conjurling, Thunker, Uvogre, Megabite, Gatmancer, elite skeleton, fairies. Gob, Gundalf, Super Sniffer and Trial Guardian use vanilla `ServerBossEvent` (the other boss classes were not checked). No boss music (the 1.0 text promises it).
- Weapons and armor: 38 guns in `forge:guns` (pistols, rifles, shotguns, miniguns, railguns, rocket launchers, sniper rifles) with their own ammo items and a gunsmith station; 24 melee weapons with Better Combat attribute files (`data/terramity/weapon_attributes`, parent `bettercombat:sword` and others); staffs and sceptres (lightning, fireball, enderswap, perish); about 17 armor sets (helmet 20, chestplate 17, leggings 17, boots 17 lang keys; ruby, sapphire, topaz, dimlite, iridium, onyx, conductite, cosmilite, exodium, nyxium, hellspec and others); 18 ore blocks; 681 recipes; 22 advancements; 235 sounds.
- Overrides of vanilla data: loot tables `entities/hoglin` (becomes 98 % porkchop, 2 % Hamstick Cudgel; vanilla leather is lost), `entities/villager` (drops Spiteful Soul), `blocks/spawner` (3 to 5 Accursed Souls with Fortune). No installed jar ships those three paths (scanned). 19 global loot modifiers add music sheets and items to vanilla tables. Tag files are additive.
- Core shaders: two (`rendertype_chthonian_void`, `rendertype_moonstone_lamp`), used by two block entity renderers. HUD overlays: ammo, offhand ammo, scouter, shadowflame, slots, eyepatch.
- Config (read from `<clinit>`): `Boss Health` per boss (values above); `Multiplayer Boss Health Scaling` true; `Can Bosses Despawn` true (bosses despawn after you die); `MobGriefing` true ("if false, Terramity mobs will (mostly) not damage terrain"); client `Scouter Display` true. File names in the jar: `TerramityCommonConfig.toml` and `terramity-client-config.toml` (which is which was not confirmed).

## Size: whole-world or smaller addition?

Smaller addition in world terms, large in items.

| | Entity keys | Items | Blocks | Structure json / templates | Biomes | Dimensions |
| --- | --- | --- | --- | --- | --- | --- |
| Terramity | 45 | 569 | 207 | 17 / 47 | 1 | 0 |
| L_Ender's Cataclysm (installed) | 97 | 155 | 132 | 14 / 188 | 0 | 0 |
| Mowzie's Mobs (installed) | 19 | 49 | 8 | 4 / 111 | 0 | 0 |
| The Aether (installed) | 38 | 165 | 122 | 4 / 34 | 4 | 1 |
| The Twilight Forest (installed) | 81 | 202 | 443 | 16 / 65 | 21 | 1 |

Measured by counting lang keys and data files in each jar (`data/content_counts.csv`). Terramity has no new place to travel to, so it is not a whole-world feature like The Aether or The Twilight Forest. Its item count is the largest of the group (3.7 times Cataclysm's) because it is a progression system: the player's equipment path changes more than the world does.

## Conflicts

Mixin scan: Terramity has 0 hooks, so it has 0 hard conflicts and 0 shared methods against the 182 installed jars (Measured; `data/mixin_scan_results.txt`). Caelus 3.2.0 has 5 hooks (`LivingEntity.updateFallFlying` ModifyArg, `LocalPlayer.aiStep`, `CapeLayer.render`): 0 hard conflicts, 16 same-method plain hooks with installed mods. The scan reads annotations in classes with `mixin` in their path and says nothing about behavior, registries or world generation.

Candidates (same scan): Confluence 0 hard, 351 shared; Terra Entity 0 hard, 87 shared (Oculus `ShaderInstance.<init>`, `GameRenderer.renderLevel`, Shoulder Surfing `Camera.setup`); Marium's Soulslike Weaponry 1 Overwrite pair (`KeyMapping.m_90837_`: its Inject at HEAD against Key Binding Patch's `@Overwrite`); Legendary Monsters 0 hard (shares `StructureTemplate.placeInWorld` with Structure Layout Optimizer); Bosses of Mass Destruction 0 hard (injects `BossHealthOverlay.drawBar`, like Enhanced Boss Bars); Meet Your Fight and Armageddon have no Mixin.

Entries of `.claude/refs/notes.md` and `.claude/refs/issues.md` that touch it:

- Gun systems: the pack has TaCZ 1.2.0-hotfix and Superb Warfare, and Simple Enemy is the one gun-enemy system. Terramity's guns are its own items, fired on right click (`forge:guns` tag; the guidebook says crouch plus right click reloads). They share the right mouse button with TaCZ aim, Superb Warfare aim and `key.use`. Key Binding Patch fires every mapping of the same combination size, so a TaCZ gun in hand sends Terramity's fire message too; whether the server procedure ignores a non-Terramity item was not read (inference: it does, because `FireGunOnKeyPressedProcedure` has no constant that names an item). TaCZ's interact on left Ctrl + right click still wins while Ctrl is held. Third gun system, no code-level conflict.
- Damage: Terramity adds no damage hook. Its boss classes check vanilla `DamageTypes` constants (immunity to a few vanilla types; which ones was not decoded). TaCZ bullets use `tacz:bullet` and `tacz:bullet_ignore_armor` (`.claude/refs/comparisons/index.md`, mob-difficulty), so (inference) they are not blocked. Superb Warfare damage types were not read.
- L2Hostility and Improved Mobs: neither ships entity data for Terramity (L2Hostility has data for Cataclysm, Twilight Forest, Ice and Fire, Bosses of Mass Destruction, Mowzie's Mobs and Mutant Monsters only), so its mobs get the generic rules (inference; same as Iron's Spells and The Aether in the earlier scan). Bosses with 450 to 1000 health may be scaled again on top (L2Hostility levels, Improved Mobs stats); not computed. Terramity also scales boss health by players nearby.
- Better Combat 1.9.0: 24 Terramity weapons carry attribute files for it, so they work with it without a preset guess. The page says Better Combat is recommended.
- Iron's Spells: Terramity's sceptres and staffs are separate items with no mana system; same job, different code.
- Enhanced Boss Bars: the bosses use vanilla `ServerBossEvent`, so they get the vanilla bar or the mod's default design; whether `override_all_boss_bars` (default `false`, never read) changes that is open (`.claude/refs/issues.md`).
- Curios: Terramity uses the shared presets belt, charm, hands, head, necklace and ring. Iron's Spells and others use the same preset slots; the slots are shared, not duplicated. Nothing in the pack was checked for the slot sizes that each mod asks for.
- Distant Horizons, Turbo for Distant Horizons, Fast Noise: Terramity injects a biome into the overworld source and noise settings and has two core shaders. Whether Turbo (draws distant terrain from the world's noise) and DH agree with the injected biome is untested (inference: the biome is underground, so surface LODs should not change). Oculus with the two custom core shaders is untested.
- GraveStone Mod and Curios: accessories in Curios slots may or may not go into the grave (`.claude/refs/issues.md`); with 179 accessory items this matters more than before.
- Terramity does not touch any mod of the lists "do not add" in `.claude/refs/notes.md`. Do not add Terramity beside Armageddon (two Curios "boss progression" systems with Patchouli books; inference) or beside Confluence/Terra Entity (same Terraria items and bosses, many hooks).

Overlap to note for the parallel DivineRPG run (not researched here): both add bosses, weapon and armor tiers and structures; Terramity has no dimension, DivineRPG has several.

## Keys (default key bindings against the key rule)

Read from `TerramityModKeyMappings` (category `key.categories.terramity`):

| Mapping | Default | Limited to |
| --- | --- | --- |
| Slam Ability | C | a worn accessory (procedure reads Curios) |
| Dash Ability | V | a worn accessory (Curios) |
| Active Ability | H | a worn accessory (Curios) |
| Armor Set Ability | X | a worn armor set (procedure calls the set procedures) |
| Jump (Bonus) | Space | a worn accessory (Curios); shares the vanilla jump key |
| Auto Fire | right mouse | a held gun; shares `key.use`, TaCZ and Superb Warfare aim |
| Sword Swing Ability | left mouse | a held sword from a fixed list; shares attack |

The key rule (no function key but F5, no number key, no Shift+number, R only for reload, and Z, X, C, V, G, B, Tab and left Alt only for keys limited to an item, a ride or a screen) is met on the surface: C, V and X are limited to a worn item (inference from the procedures; each procedure was not read in full). Clashes by default key, read from the installed jars (`keyscan`): C is also Cataclysm helmet ability, Sophisticated Backpacks inventory interaction, Simple Enemy commander menu, Botania corporea (unbound in the pack), Chloride zoom (unbound), Touhou Little Maid dismount; V is also TACZ melee and zoom, Maid Useful Task, Cataclysm boots ability, Aether invisibility toggle, Deeper and Darker transmit; X is also Cataclysm ability, Ice and Fire dragon down, Touhou Little Maid; H is also TACZ inspect and Simply Tooltips GIF. Key Binding Patch fires all of them together, so a player rebinds one of each pair. Terramity's keys are normal `KeyMapping`s, so `config/defaultoptions/keybindings.txt` could unbind them if wanted. Nothing needs to be shipped to make it work.

## Settings the candidate needs, and where they would live

- None to make it work (nothing is switched off by default; the Patchouli guidebook drops from a loot table, `terramity_guidebook_loot`).
- Optional, per the pack's hardcore aim, if the user decides: `Mob Griefing` (default true) and boss health in the common config; both enforced settings, so under `config/` (the file name `TerramityCommonConfig.toml` is read from the jar, not confirmed). `Scouter Display` is a client setting (`config/defaultoptions/extra/config/terramity-client-config.toml`, if ever shipped; the file is created when Terramity loads, so check the `Populated` line as with Chloride and Oculus).
- No `defaultconfigs/` or data pack channel is needed.

## Dependency and file facts for adding (if the user approves)

- Terramity 0.9.8: Modrinth `terramity` (the same file is on CurseForge on the same day). `side = "both"`.
- Caelus API 3.2.0+1.20.1: Modrinth `caelus`, `side = "both"`, no dependency, release, 2024-04-22. Not installed now; Modrinth lists it as required, so packwiz should add it.
- Already installed and in range: GeckoLib 4.8.4 (pinned; Terramity's 52 references resolve in it), Curios 5.14.1 (17 of 17), Patchouli 85. Do not move GeckoLib past 4.8.4 (`.claude/refs/notes.md`).
- `packwiz curseforge add` can replace the Modrinth metafiles of shared libraries (`.claude/refs/notes.md`): use Modrinth.
- Remove Caelus with Terramity unless another mod needs it.

## What was not checked

- Nothing run: no launch, no world, no boss fight, no gun test, no Oculus or Distant Horizons check.
- Behavior of the overworld biome injection beside Deeper and Darker, End Remastered and Distant Horizons; the 14 overworld structures against the installed structure mods (Waystones, Structure Layout Optimizer, Async Locator, True Ending).
- Which vanilla damage types the Terramity bosses are immune to; Superb Warfare's damage types against them.
- Whether Terramity's gun procedure ignores a TaCZ gun in hand; the right-click handlers were not read to the end.
- The jars of Fargo's Bosses and Born in War Ashes (CurseForge only, tiny download counts); Arsenal (RPG Series), Eternal Tales, Infinite Abyss and Dungeon Now Loading appeared in search and were not read. CurseForge was searched by web search and the cfwidget mirror only, not crawled.
- Config file names of Terramity (which of the two holds the boss health); config sections default values were read from the byte code of `<clinit>`.
- A newer Terramity: Modrinth and CurseForge list no 1.0; the author's Discord was not read.
- Confluence's `portlib` source (which project provides it).

## Searches

Modrinth search (facets: version 1.20.1, loader forge, type mod), one term per query: terraria, boss, bosses, boss fight, progression, weapons armor bosses, terraria inspired, calamity, boss rush, hardmode, moon lord, eye of cthulhu, wall of flesh, legendary weapons, boss weapons, terraria bosses, soulslike, new bosses. CurseForge: web search "Terraria inspired bosses weapons mod Forge 1.20.1" and "Terramity" queries, plus the cfwidget mirror for Terramity, Armageddon, Fargo's Bosses, Born in War Ashes and Nova Bosses. Jars of Terramity, Caelus, Confluence, Terra Entity, Marium's Soulslike Weaponry, Meet Your Fight, Legendary Monsters, Bosses of Mass Destruction (Modrinth) and Armageddon 3.3.0d (CurseForge, size matches the API) were extracted into separate empty directories outside the repository and read as data.

## Open questions for the user

1. Accept a third gun system (38 Terramity guns) beside TaCZ and Superb Warfare?
2. Accept 7 keys to rebind (C, V, X, H, Space, mouse buttons), or unbind some in `keybindings.txt`?
3. Accept a mod with no release since 2025-01-05 and a pending 1.0 rework?
4. Leave `Mob Griefing` and the boss health at their defaults, or ship values?

Decision 2026-12-01 (user): added with Caelus API 3.2.0; no key unbound, no config shipped.

## Files

- `data/mixin_scan_results.txt`, `data/mixin_*.csv`: hook lists and scan results.
- `data/content_counts.csv`: counts used in the size table.
- `scripts/hard.js` (compares two hook CSVs), `scripts/memref.js` (member-level reference check against a library jar), `scripts/cfgdef.js` (config defaults from `<clinit>`), `scripts/inspect.sh` (loader and data counts of an extracted jar). They read class files as data and run nothing from a jar. `memref.js` borrows the zip reader of `.claude/refs/comparisons/audio-enhancement/scripts/keyscan.js`.
