# Profile: no mod (slug `no-mod`)

Topic: magic-systems. Kind: no mod (the baseline). Stopper: none. All three installed magic jars that make up the baseline carry a Forge 1.20.1 build (`javafml`) and their required dependencies are installed and in range (read from the jars). Nothing was run in the game.

Baseline (the pack today, kept as it is): Iron's Spells 'n Spellbooks 3.16.4, Botania 456, Touhou Little Maid: Spell 1.9.4.0 (with its required base Touhou Little Maid 1.5.3).

Labels: **Measured** (API, count, date, hash or tool output), **Measured by reading** (jar, source, bytecode, strings), **Claimed** (author, listing, README, or a WebFetch summary of a page), **inference**.

Work folder: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/no-mod/` (source clones `src-botania/`, `src-tlm-spell/`; the nested Touhou Spell jar `tlm-spell-nested/`; scan and overlap outputs `*.tsv`, `ov-*.md`). The installed jars are in `<work dir>/installed/`, the Mixin index in `<work dir>/installed-mixins.tsv`, and the scripts in `.claude/refs/comparisons/magic-systems/scripts/`.

## 1. Identity

| Mod | Slug | Kind | Modrinth | CurseForge | Repository | Site and wiki (as the files name them) |
|---|---|---|---|---|---|---|
| Iron's Spells 'n Spellbooks 3.16.4 | `irons-spells-n-spellbooks` | mod, installed, `side = "both"` | https://modrinth.com/mod/irons-spells-n-spellbooks | https://www.curseforge.com/minecraft/mc-mods/irons-spells-n-spellbooks | https://github.com/iron431/Irons-Spells-n-Spellbooks | CurseForge `displayURL` (jar); Modrinth wiki field https://www.iron.wiki (Claimed; not checked whether the author runs it) |
| Botania 456 | `botania` | mod, installed, `side = "both"` | https://modrinth.com/mod/botania | https://www.curseforge.com/minecraft/mc-mods/botania | https://github.com/VazkiiMods/Botania (Modrinth `source_url`; the jar's `issueTrackerURL` uses `Vazkii/Botania`) | https://botaniamod.net (jar `displayURL`, Claimed) |
| Touhou Little Maid: Spell 1.9.4.0 | `touhou-little-maid-spell` | mod, installed, `side = "both"` | https://modrinth.com/mod/touhou-little-maid-spell | https://www.curseforge.com/minecraft/mc-mods/touhou-little-maid-spell | https://github.com/yimeng261/Touhou-Little-Maid-Spell (Modrinth `source_url`) | none listed |

Base of Touhou Little Maid: Spell is Touhou Little Maid `touhou-little-maid` 1.5.3 (https://modrinth.com/mod/touhou-little-maid; repository https://github.com/TartaricAcid/TouhouLittleMaid), installed.

## 2. Release

No candidate file. The installed file of each mod is the newest 1.20.1 Forge file on Modrinth (checked 2026-12-02, Measured).

| Mod | Installed file | Newest 1.20.1 Forge file (Modrinth) | Date, type | Loader and Minecraft range (as the jar reads it) |
|---|---|---|---|---|
| Iron's Spells | `irons_spellbooks-1.20.1-3.16.4.jar` | 1.20.1-3.16.4 (same file) | 2026-11-19, release | `javafml`, `loaderVersion = "[47,)"`, `modId = irons_spellbooks`, `version = 1.20.1-3.16.4` |
| Botania | `Botania-1.20.1-456-FORGE.jar` | 1.20.1-456-forge (same file) | 2026-09-17, release | `javafml`, `loaderVersion="[47,)"`, `modId="botania"`, `version="${file.jarVersion}"` (resolved at build; the file name says 456) |
| Touhou Little Maid: Spell | `touhou_little_maid_spell-1.9.4.0-forge+mc1.20.1-all.jar` | 1.9.4.0 (same file) | 2026-11-21, release | The top-level jar has no `mods.toml`: it holds a nested mod `META-INF/maidspell/maidspell-mod.jar` (its `META-INF/mods.toml`: `javafml`, `loaderVersion = "[47,)"`, `minecraft [1.20.1,1.20.2)`) plus an `IModLocator` and a ModLauncher transformation service (Measured by reading) |

- The metafiles' sha512 values were not recomputed here. The researcher's download check reports no mismatch (`candidates.md`, `dl_installed.log`).
- Loads on Forge 1.20.1: not run. The ranges accept Minecraft 1.20.1 and Forge 47.4.28 (Measured by reading).
- Older 1.20.1 Forge files (Modrinth): Iron's 3.16.3 (2026-08-18), 3.16.2 (2026-07-04), 3.16.1 (2026-06-15); Botania 455 (2026-08-21), 454 (2026-07-04), 453 (2026-05-24); Touhou Spell 1.9.3.2 (2026-10-28), 1.9.3.1 (2026-10-25), 1.9.3 (2026-10-21).

## 3. Downloads and future

| Mod | Modrinth downloads | CurseForge downloads | Date counted | Last 1.20.1 Forge release | Project updated (Modrinth) | Default branch and last commit |
|---|---|---|---|---|---|---|
| Iron's Spells | 6,221,237 | 73,609,724 (all files) | 2026-12-02 | 3.16.4, 2026-11-19 | 2026-11-19 | Default branch `1.21` (`git ls-remote --symref`, Measured). Date of its last commit not read: the GitHub page for branch `1.20.1` showed no history |
| Botania | 4,374,893 | 172,883,887 (all files) | 2026-12-02 | 456, 2026-09-17 | 2026-09-17 | Default branch `1.20.x` (Measured). Last commit: 2026-11-29, "update deps and instructions for website setup" (WebFetch summary of the commit page, Claimed) |
| Touhou Little Maid: Spell | 1,414,702 | 1,432,635 (all files) | 2026-12-02 | 1.9.4.0, 2026-11-21 | 2026-11-29 | Default branch `main`. Branches `1.21` and `pr/1.20-non-goety-sync` (the latter's `gradle.properties` says `minecraft_version=1.21.1`). No 1.20.1 branch and no tag. Date not read |

- CurseForge figures are the totals of `api.cfwidget.com` (a mirror of the CurseForge data) read on 2026-12-02 (Measured). They count every file of every version. The newest file cfwidget gives is for 1.21.1 (Iron's `v1.21.1-3.16.4`, 2026-11-19; Touhou Spell `1.21.1-1.9.3-alpha.1-neoforge`, 2026-11-29), so the newest CurseForge 1.20.1 Forge file was not checked.
- Touhou Little Maid (base) has 11,993,567 Modrinth downloads; its newest 1.20.1 Forge file is 1.5.3 (2026-05-09, installed) (Measured).
- Direction the authors state (Claimed or read from the repository files): Iron's README is badges only, `LATEST_CHANGES.MD` lists fixes and additions (its newest entry adds ice spider items), and `NOTES.MD` has no roadmap wording (grep). Botania's README: "a tech mod themed around natural magic" (Claimed). Touhou Spell's `CHANGELOG.md` starts at `1.7.0-neoforge`, so the public changelog does not follow the 1.20.1 Forge line (1.9.x).
- Open and recent issues, from the tracker pages through WebFetch (titles, dates and labels as the page shows them; the issue bodies were not opened, so the categories are inference from titles):
  - Iron's Spells: open #552 "Incompatibility with Controllable" (opened 2024-08-21; Controllable is not installed). Closed in 2025-2026: #743 permanent damage from a portal spell (2026-01-28), #704 True Invisibility breaks in multiplayer (2025-12-20), #1033 spell config files and data packs not applied on a server (2026-02-10), #1179 self-cast spells on armour freeze a hit player (2026-11-19). Open count not shown.
  - Botania: open #3951 "Shader mods conflict with Botania's own usage of shaders" (opened 2022-02-11); open #4930 "Loki's ring Selection and some rods are not compatible" (2025-09-14); open #4694 "Gaia traps look odd" (2024-06-29); open #4297 "Particals are invisible", labelled compatibility (2023-02-17). Closed #4580 "[1.20.1] Various animations are broken with Sodium / Embeddium installed" (2025-08-09).
  - Touhou Little Maid: Spell: 15 open, none closed shown. #86 "NPE when releasing a maid; maid permanently lost" (2026-11-26, crash); #85 structure fails to generate after 1.9.1 (2026-10-28); #73 cannot harm pets (2026-08-29); #82 Psi conflict on NeoForge 1.9.0 (2026-10-16, Psi not installed); #53 conflict with Goety: Revelation (2026-05-08, not installed); #71 compatibility question about "geoty" on 1.21.1 (2026-07-13).

## 4. Function

### Iron's Spells 'n Spellbooks (magic: spell casting)

- What it does (Measured by reading the 3.16.3 source and the 3.16.4 jar):
  - Schools: nine, registered in `SchoolRegistry` (fire, ice, lightning, holy, ender, blood, evocation, nature, eldritch). The jar's language file also has `school.irons_spellbooks.void`, but no code registers a Void school (`SchoolRegistry.class` has no such entry; the string `void` occurs only in `SculkTentaclesSpell.class`). The language file and the code disagree.
  - Spells: 114 (the 3.16.3 source: blood 10, eldritch 8, ender 16, evocation 17, fire 14, holy 13, ice 12, lightning 11, nature 13; the 3.16.4 jar's language file names the same 114 without `guide` and `none`).
  - Casting sources (`CastSource.java`): SPELLBOOK, SCROLL, SWORD, MOB, COMMAND, NONE. Mana: SPELLBOOK always, SWORD only when `swordsConsumeMana` is on. Cooldown: SPELLBOOK and SWORD only. A SCROLL cast takes neither mana nor cooldown (the enum's two methods). The recast count of scrolls was not read.
  - Spellbook: the Curios tag `spellbook` (`data/curios/tags/items/spellbook.json`) lists the spell books (wimpy, iron, copper, gold, diamond, netherite, legendary, rotten and others).
  - Casting keys (`KeyMappings.java`): `spellbook_cast` (V) casts from the spellbook, sent by `ClientInputEvents` on each press (no held-item check on the client; the server side not read); `spell_wheel` (R) opens the spell wheel while held; `spell_bar_modifier` (left Alt) for the spell bar; 15 `spell_quick_cast_1..15` and `spell_wheel_toggle`, unbound by default.
  - Swords hold spells (SWORD); `swordsCooldownMultiplier` is 0.5.
  - Mana: attribute `max_mana` default 100 (range 0 to 1,000,000); attribute `mana_regen` default 1.0 percent (range 0 to 100) (Measured by reading `AttributeRegistry`).
  - Summons: `RaiseDead`, `SummonVex` and others give a count per spell level (`getSummonCount`). No global summon cap was found. `canAttackOwnSummons` is false by default.
  - Mobs: entity folders for a dead king boss, wizards (fire boss, priest, cursed armour stand), keeper, ice spider and frozen humanoid (folder names, Measured).
  - Structures and loot: loot tables `additional_*_loot` (ancient city, end city, generic, good, library, nether, treasure) and structure loot (armory, burial, coffin, crypt, dead king vault, hidden trough, pot, wall, rampart, citadel, guard tower, evoker fort, dungeon, cask, basement, tower), read from the jar's `data/irons_spellbooks/`.
- What it does not do or cannot do: no ritual code (`grep -ril ritual` on the source: no match); no alchemy or transmutation; no soul-based or spirit automation; no caster health cost found (Section 7).
- How it works: spells are code. Since 3.16.4 the per-spell values are no longer in `ServerConfigs`: the jar's `ServerConfigs` says "If you are looking for spell configs, they are now datapack driven!", and `SpellConfigManager` reads `config/irons_spellbooks_spell_config/` (`global_config.json` and per-spell files). The 3.16.3 source still has `MaxLevel`, `CooldownInSeconds`, `ManaCostMultiplier` and the rest in `ServerConfigs`; the jar does not (5 names absent). The source and the jar disagree, and the source is the older one.
- Category: magic (spells, spellbooks, scrolls, imbued swords).
- Description and source: `mods.toml` "A magic mod for Minecraft returning to the classic RPG spellcasting fantasy" (Claimed). Consistent with the code, apart from the Void school in the language file.

### Botania 456 (magic: mana, flowers, automation)

- What it is: its README calls it "a tech mod themed around natural magic" (Claimed). Its `mods.toml` says "adds nature magic" (Claimed).
- What it does (Measured by reading the tag `release-1.20.1-456` source and the jar):
  - Mana network: mana pools, spreaders, bursts; generating and functional flowers (Xplat and Forge sources).
  - Recipe types (`RecipeType` registrations): Botanical Brewery, Elven Trade, Mana Infusion, Marimorphosis, Orechid, Orechid Ignem, Petal Apothecary, Pure Daisy, Runic Altar, Terrestrial Agglomeration (Terra Plate).
  - Alchemy: the Alchemy Catalyst block (`recipes/alchemy_catalyst.json`) and the lexicon entry `devices/mana_alchemy`.
  - Ritual-like: the Gaia ritual structure (`structures/gaia_ritual.nbt`, lexicon `alfhomancy/gaia_ritual` and its hard mode), the Runic Altar.
  - Worldgen: mystical flowers and mushrooms added by biome modifiers (`forge/biome_modifier/add_mystical_flowers.json`, `remove_mystical_flowers.json`) and biome tags (spawn and block lists); one patch per colour; marimorphosis bonuses per biome type; five structures (`alfheim_portal`, `enchanter`, `gaia_ritual`, `gog_island`, `terra_plate`).
  - Village: no village structure in the jar. Botania adds loot to vanilla village chests (`loot_tables/inject/village_chest.json`).
- What it does not do or cannot do: no config switch for flower worldgen (the Forge config classes have none; the biome modifiers are datapack files). No spirit or summon automation.
- How it works: the Forge config class `ForgeBotaniaConfig` registers a COMMON and a CLIENT config (`ModConfig.Type.COMMON`, `ModConfig.Type.CLIENT`; Measured by reading the source). The file names are not in the source; Forge's default names `botania-common.toml` and `botania-client.toml` are inference.
- Category: magic and tech (mana network, automation).
- Shader note (issues.md line 196): the 456 source has no string containing `iris` or `oculus` (case-insensitive grep over the Forge and Xplat sources: no match). The switch `rendering.shaders` (default `true`, comment "Set this to false to disable the use of shaders for some of the mod's renders. (Requires game restart)") is in `ForgeBotaniaConfig.Client`. Whether Oculus 1.8.0 breaks Botania's renders is not tested.

### Touhou Little Maid: Spell 1.9.4.0 (maid combat with spells)

- What it is for: "Add spell combat to Touhou Little Maid." (`mods.toml`, Measured by reading).
- What it does (from the nested jar, Measured by reading strings and classes): two maid tasks, `spell_combat` (melee) and `spell_combat_far` (ranged), which use an equipped spell book in the offhand, mainhand or backpack (`lang` text). Spells: about 14 names in `spell.touhou_little_maid_spell.*` (guide entries left out): area, companion_black_hole, magic_shotgun, palm_black_hole, radius, seven_star_guidance, spellbreaking_echo, star_shadow_strike, starfall_modified, sword_prison, teleport_modified, three_enclosures, triple_star_arrow, void_phase (`area` and `radius` may be parameters; not checked).
- Iron's compatibility: package `compat/irons_spellbooks` (winefox entity, spell entities and renderers), with Iron's Spells as an optional dependency (`mods.toml`).
- Worldgen: dimension `the_retreat` (`data/touhou_little_maid_spell/dimension/the_retreat.json`), 21 structure sets and 21 structures, a yin-yang altar structure, and `altar_crafting` recipes (`touhou_little_maid:altar_crafting`, with a `power` value; 26 recipe files).
- How it works: a nested mod with Mixins (`maidspell.mixins.json`; packages `mixin` and `mixin/tlm`) plus a ModLauncher transformation service, `HurtHeadTransformationService`, that patches `LivingEntity`'s hurt methods (strings `HURT_METHOD_NAMES`, `HURT_DESC`, `HurtHeadCoremodHooks`, `HOOK_ENTER`, `HOOK_EXIT`) and an anchor writer for `ClassInstanceMultiMap`. The transformer is not Mixin, so the Mixin scan cannot see it.
- What it cannot do or is not known to do: its public repository has no 1.20.1 source (Section 3), so its behaviour beyond the jar is not read.
- Category: companion combat (maids), spell system.

## 5. Defaults

- Iron's Spells: the main feature is on by default (spellcasting). No spell book or scroll is shipped in the pack's files: they come from loot, structures, recipes or commands (not checked which). No spell config folder is shipped, so the mod's own values apply.
  - Server config (`registerConfig(ModConfig.Type.SERVER, ...)`, file `serverconfig/irons_spellbooks-server.toml` per world; a new world copies `defaultconfigs/` if the file is there, and none is shipped). Defaults from the 3.16.4 jar bytecode (Measured by reading; keys all present): `swordsConsumeMana` true, `swordsCooldownMultiplier` 0.5, `canAttackOwnSummons` false, `maxUpgrades` 3, `manaSpawnPercent` 0.0, `manaRegenMultiplier` 1.0, `scrollRecycleChance` 0.5, `scrollMerging` true, `creativeMana` false, `creativeCooldowns` false, `spellGriefing` false, `disableAdventureModeCasting` false, `allowCauldronBrewing` true, `furledMapSkipsExistingChunks` true, `applyAllMultihandAttributes` true, `betterCreeperThunderHit` true, `additionalWanderingTraderTrades` true, `hoglinOffspringProtection` true, `priestHouseWeight` 4, `aquiferDetection` true, `iceSpiderPatrols` true, `tyrosOminousEnabled` false, Tyros and Dead King extra health, damage and spell power 0.0, `portalFrameRestrictDye` true, `portalFrameRestrictBreaking` false, `rarityConfig` [0.3, 0.25, 0.2, 0.15, 0.1].
  - Client config (`irons_spellbooks-client.toml`, created by the mod in `config/`, not shipped). Defaults from the 3.16.3 source (all 20 key names are in the jar): `manaBarTextVisible` true, `replaceGhastFireballs` true, `replaceBlazeFireballs` true, `enableBossMusic` true, `showFirstPersonArms` true, `showFirstPersonItems` true, `ownedSummonsGlow` true, `ignoreGuiScale` false.
  - Keys (default, then the pack): `spell_wheel` R (`KEY_R`), unbound in `keybindings.txt` line 18. `spellbook_cast` V (`KEY_V`), unbound in line 30. `spell_bar_modifier` left Alt (`KEY_LALT`), unbound in line 39. `spell_wheel_toggle` and the 15 quick-cast keys are unbound by default and have no line.
  - Against the key rule (`.claude/refs/notes.md` line 11): R is limited to the reload keys, and R is unbound here, so the rule holds. V is one of the rule's restricted keys (item, ride or screen only). The client code sends the cast on V with no held-item check; whether the server only casts with a spellbook worn was not read, so the rule's test is not settled by the code. The pack unbinds it (2026-11-27 decision), which is consistent with the rule as applied.
- Botania: the main feature is on by default (mana network and flowers; mystical flowers generate in the biomes). `rendering.shaders` true (no shipped config). Key `key.botania_corporea_request` (`GLFW_KEY_C` in `ClientProxy` line 52) is unbound in `keybindings.txt` line 25. C is restricted by the rule to item, ride or screen keys; the corporea request acts on a block area (the Corporea Index), so the unbind matches the rule (`.claude/refs/settings.md` line 53, 2026-11-27). Other Botania defaults: `manaSpreaders.silent` false, `manaSpreaders.traceTime` 400, `enderPickpocket` true, `manaEnchanter` true, `relics` true, `gardenOfGlass.spawnWithLexicon` true (Measured by reading the source; Botania 456 tag).
- Touhou Little Maid: Spell: the main feature is on by default (spell combat for maids with spell books). Its `ConfigCombat` defines nine keys (`maxSpellRange`, `meleeRange`, `farRange`, `maidDamageMultiplier`, `maidCooldownMultiplier`, `meleeAttackInterval`, `farAttackInterval`, `spellBlacklist`, `powerfulFriendlyFireProtection`); their default values and the config file name were not read reliably from the bytecode, so none is stated. No config is shipped (inference: the mod writes its own on first run).
  - Key: "Open Ender Pocket" (category "Touhou Little Maid: Master of All Spells"), default key code 85 (`bipush 85` in `KeyBinds`; GLFW 65 is A, so 85 is U) (Measured by reading). It is not in `keybindings.txt`, and U is not one of the rule's restricted keys, so the mod's default stays. Other mappings on U were not checked.

## 6. Dependencies and side

| Mod | Requires (`mods.toml`) | Installed | In range | Side |
|---|---|---|---|---|
| Iron's Spells 3.16.4 | forge `[47.4.0,)` | Forge 47.4.28 | yes | both |
| | playeranimator `[1.0.2-rc1+1.20,)` (AFTER) | player-animation-lib-forge 1.0.2-rc1+1.20 | yes | both |
| | geckolib `[1.20.1:4.8.2,)` | GeckoLib 4.8.4 (pinned, `.claude/refs/notes.md`) | yes | both |
| | curios `[5.14.1+1.20.1,)` | Curios 5.14.1 (exactly the minimum; do not downgrade) | yes | both |
| | irons_lib `[1.20.1-2,1.20.1-3)` | Iron's Lib 1.20.1-2.4.0 | yes | both |
| Botania 456 | forge `[47.1.3,)` | Forge 47.4.28 | yes | both |
| | patchouli `[1.20.1-83,)` | Patchouli 1.20.1-85 | yes | both |
| | curios `[1.20.1-5.4.2,)` | Curios 5.14.1 | yes | both |
| | gardenofglass, crafttweaker, ears (optional) | not installed | not needed | - |
| | vminus `(,3.2.0)` (optional; its comment says VMinus breaks Botania's recipes) | not installed | not needed | - |
| Touhou Little Maid: Spell 1.9.4.0 | forge `[47,)`, minecraft `[1.20.1,1.20.2)` | Forge 47.4.28, Minecraft 1.20.1 | yes | both |
| | touhou_little_maid `[1.5.3,)` (required, AFTER) | 1.5.3 | yes | both |
| | irons_spellbooks `[1.20.1-3.15.0,)` (optional, AFTER) | 3.16.4 | yes | both |
| | travelerstitles `[1.20-Forge-4.0,)` (optional, AFTER) | TravelersTitles 1.20-Forge-4.0.2 | yes | both |
| | ars_nouveau, goety, youkaishomecoming, mna, psi, slashblade, ebwizardry, enigmaticaddons, callresponse (all optional) | not installed | not needed | - |

- Side: no jar of the three carries a client-only flag (`clientSideOnly` absent from every `mods.toml` read). Each is `both`, which matches the pack's metafiles. Modrinth reports `client_and_server` for Iron's Spells, and `required` on both sides for Botania and Touhou Spell (Measured).
- Libraries that the three need, each with its user: Iron's needs playeranimator, GeckoLib, Curios and Iron's Lib; Botania needs Patchouli and Curios. Removing a library breaks its user (mandatory).

## 7. Conflicts with the installed mods

### 7.1 Mixin scan (Measured)

- Index: `installed-mixins.tsv` holds 10,992 rows from 147 of the 188 installed jars (41 carry no Mixin). The three magic jars are part of it, except Touhou Spell, whose nested jar the scanner does not reach (`META-INF/maidspell/` is not a `jarjar` path).
- Rows of the magic jars: Iron's Spells 93, Botania 213, Touhou Spell 281 (its nested `maidspell-mod.jar` scanned directly).
- Overlaps with the other installed Mixin jars and the other two magic jars (`mixin_overlap.py`; each jar's own rows excluded from its installed side):
  - Iron's Spells: 37 same-class-and-method pairs, 0 hard. Shared with: ad-astra, aether, alltheleaks, asyncparticles, bookshelf-lib, clanging-howl, create-steam-n-rails, doggy-talents-next, embeddium, harium, irons-lib, l2-complements, l2hostility, oculus, platform, vanillabackport, wither-reincarnated, Touhou Spell (18 folders).
  - Botania: 180 pairs, 0 hard. Shared with: ad-astra, ae2, aether, asyncparticles, audio-improvements, better-combat, chloride, clanging-howl, colorwheel, create, create-steam-n-rails, data-anchor, embeddium, enhanced-celestials-2-core, enhanced-celestials-2-shader-support, flerovium, harium, immersive-vehicles, l2-complements, l2hostility, lmd, obe, oculus, patchouli, platform, playeranimator, punchy-fpa, punchymoves, sound-physics-perfected, superb-warfare, vanillabackport, wither-reincarnated, yungs-api (33 folders).
  - Touhou Spell: 98 pairs, 0 hard. Shared with: ad-astra, aether, balm, bookshelf-lib, clanging-howl, create, data-anchor, harium, immersive-optimization, improved-mobs, Iron's Spells, l2-complements, l2hostility, l_enders-cataclysm, lionfish-api, maid-useful-task, modernfix, parcool, platform, superb-warfare, tacz-combined-arms, touhou-little-maid, vanillabackport, wither-reincarnated (24 folders).
- Hard-conflict rows: none. The only `Overwrite` rows among the three are Iron's own two (`IItemExtensionMixin`: `IForgeItemStack.canElytraFly` and `elytraFlightTick`); no installed jar hooks those methods (agrees with `.claude/refs/issues.md` line 202).
- Not seen by the scan: Touhou Spell's ModLauncher patch of `LivingEntity`'s hurt methods (`.claude/refs/issues.md` line 314). The Mixin injects on `LivingEntity.hurt` in the installed set are from ad-astra, aether, bookshelf-lib, Iron's Spells, l2-complements and l2hostility (`ov-tlm.md`). The patch was not checked against them.
- The scan compares names as written; a shared method is not a conflict in behaviour.

### 7.2 Same function, the options the installed mods ship, and what `config/` and `.claude/refs/settings.md` ship now

Nothing is shipped for the three magic mods: `config/`, `defaultconfigs/`, `config/defaultoptions/extra/config/` hold no file of Iron's Spells, Botania or Touhou Spell (or Touhou Little Maid), and `.claude/refs/settings.md` has no section for them. The only shipped lines are the unbinds in `keybindings.txt` (R, V and left Alt for Iron's; C for Botania; the Touhou Spell key is not in the file).

| Idea | Covered now by (installed mod, mechanism) | Default (Measured) | Shipped now |
|---|---|---|---|
| Spell casting from items (spellbook, scroll, sword) | Iron's Spells: SPELLBOOK, SCROLL, SWORD sources | scrolls cost no mana and no cooldown; swords consume mana (`swordsConsumeMana` true), cooldown x0.5 | nothing (keys R, V, left Alt unbound) |
| Mana (pool, regen) | Iron's Spells: `max_mana` 100, `mana_regen` 1.0 percent; Botania's mana network | `manaRegenMultiplier` 1.0; `manaSpawnPercent` 0.0 | nothing |
| Summoning minions | Iron's Spells: summon spells (vex, polar bear, horse, swords, ender chest), count per level; Touhou Spell: maids (spell combat) | `canAttackOwnSummons` false | nothing |
| Rituals | Botania: Gaia ritual structure and Runic Altar recipes; Touhou Little Maid Spell: `altar_crafting` recipes with a power value; Iron's Spells: none in source | no switch found | nothing |
| Blood and health cost | Iron's Spells blood school (10 spells): the two read cost mana (Raise Dead base 50, Sacrifice base 25); Sacrifice adds 50 percent of the target's health to its damage. A grep of all spell files found no caster-health cost (`caster.hurt`, `caster.setHealth`, `caster.getHealth`, `DamageSources.applyDamage(caster`: no match; not all 10 blood spells were read) | mana costs as stated | nothing |
| Necromancy and soul | Iron's Spells: Raise Dead (blood school; count per level) and Summon spells. Other installed mods: none found | Raise Dead mana 50 base, plus 10 per level | nothing |
| Alchemy and transmutation | Botania: Alchemy Catalyst (`alchemy_catalyst.json`), Botanical Brewery; Create processing recipes (crushing 216, milling 248, deploying 113, splashing 65, pressing 48, counts of recipe files in the jar); Mekanism (pigment_extracting 190, painting 188, enriching 112, injecting 51) | no switch found | nothing |
| Automation | Botania: mana spreaders and pools, functional flowers; Create; Mekanism; Applied Energistics 2 (not read) | `manaSpreaders.silent` false | nothing |
| Spirit automation | none found (no installed mod named for spirits; inference from mod names) | - | - |

- Other installed mods with spell-like abilities that are not magic systems: L_Ender's Cataclysm, Mowzie's Mobs, Terramity (its armour-set abilities on the restricted keys), Ice and Fire CE (dragons). They are named in `.claude/refs/settings.md` line 55 and were not profiled here.

### 7.3 What the config can change (facts)

- Iron's Spells: server options (listed in Section 5). The per-spell values (max level, cooldown, mana multiplier, school, allow crafting) are in `config/irons_spellbooks_spell_config/` and the datapack path, not in `irons_spellbooks-server.toml`; the mod writes those files, and the pack ships none. A config cannot add a spell or a school, because spells are code.
- Botania: `rendering.shaders` and the other client switches. The mystical flower worldgen has no config switch; it can only be changed by datapack files (biome modifiers and tags).
- Touhou Spell: `ConfigCombat` ranges, intervals and blacklist (keys named above; not written by default in the pack). Its maid spells cannot be added by config.

## 8. Issues

- Compatibility (Botania): #3951 open (shader mods break Botania's own shaders, opened 2022-02-11; `.claude/refs/issues.md` line 196, unverified); #4199 closed (rendering issues with Oculus and shaders, 2022-11-01); #4613 closed (floating flower render clashes with Iris or Indium, 2024-07-13); #4580 closed (1.20.1 animations broken with Sodium or Embeddium installed, 2025-08-09; Embeddium is installed); #4297 open (particles invisible, labelled "compatibility", 2023-02-17).
- Compatibility (Iron's Spells): #552 open (incompatibility with Controllable; Controllable not installed). #671, #675 and #343 (JEI: functional blocks and a tome missing from JEI, and JEI memory use in a large pack; JEI is installed, closed).
- Crash (Iron's Spells): #631 "new update crashes the game on launch" (closed 2024-10-26); #112 "Mod failed loading" (closed 2023-11-07).
- Bugs (Iron's Spells): #743, #704, #1179 (see Section 3); #1033 "Changes to spell configuration files and data packets are not working correctly in server" (closed 2026-02-10).
- Game balance (Iron's Spells): #258 "Cheaper rune/arcane recipes" (closed 2024-10-30).
- Crash (Touhou Spell): #86 open (NPE when a maid is released, maid permanently lost, 2026-11-26).
- Bugs (Touhou Spell): #85 structure fails to generate after 1.9.1 (open); #73 cannot harm pets (open); #64 maid disappears (open); #77 fox disappears (open).
- Conflicting (not installed): Touhou Spell #82 (Psi) and #53 (Goety: Revelation). They do not apply unless those mods are added.
- Crash (Touhou Little Maid, the base mod): open teleport crash (TouhouLittleMaid issue 1146; `.claude/refs/issues.md` line 195).
- Heavy and complicated: no report in the titles read.
- All issue entries above come from titles and labels in WebFetch summaries (bodies not opened); treat the categories as inference.

## 9. Checks

Func ~ (the three mods read from their jars and source; "no mod" has no function of its own; the source and the 3.16.4 jar disagree on spell configs, and the language file lists a Void school that no code registers) · Future ~ (the newest 1.20.1 Forge file is installed for all three; Iron's last-commit date and Touhou Spell's default-branch date not read; no 1.20.1 source for Touhou Spell) · DL MR+CF (2026-12-02; CurseForge counts are all-version totals) · Build ✓ (the three jars: `javafml`, the ranges accept 1.20.1 and Forge 47.4.28; not run in game) · Conf ✓ (three magic jars scanned, 0 hard conflicts against the 147 installed Mixin jars of `installed-mixins.tsv` and each other; Touhou Spell scanned directly)

## 10. Not checked

- Not run in game: no load, no key press, no shader or Distant Horizons test, no world generation, no check of the Iron's or Botania behaviour with Oculus.
- GitHub: `gh` was refused for `iron431/Irons-Spells-n-Spellbooks` and `VazkiiMods/Botania` (HTTP 403, "GitHub access to this repository is not enabled for this session"). I did not request access. The issue titles and the Botania commit date come from WebFetch summaries of the pages, not from `gh api`. Iron's last-commit date and Touhou Spell's default-branch date were not read.
- Iron's Spells: the 3.16.3 tag source and the 3.16.4 jar differ (spell configs, the Void school). Config defaults were read from the jar bytecode with a parser (31 `define` calls found); the values agree with the 3.16.3 source where compared (for example `swordsCooldownMultiplier` 0.5, `rarityConfig`), but the parser was not checked against every call. Spell code was read from the source. The datapack-era per-spell defaults (`DefaultConfig`) were not read. The scroll recast count was not read.
- Botania: the 456 tag source matches the jar's release by its tag; the two were not diffed beyond the config and the shader grep.
- Touhou Spell: no 1.20.1 source is public. Behaviour is from the jar only (strings and class names). The config defaults and the config file name were not read reliably. Structures and the dimension are counted, not read in detail.
- CurseForge: newest 1.20.1 Forge file of each mod not checked (cfwidget reports the newest file across versions).
- Mixin scan: by name; the ModLauncher patch of Touhou Spell is invisible to it.
- Key U for Touhou Spell: the other mappings on U were not checked.
- Botania "village": only the loot injection was read; the biome counts for the flowers were not counted.
- Botania's shader issue #3951 (open, 2022) is not confirmed for Oculus 1.8.0 (`.claude/refs/issues.md` line 196 stays `unverified`).
