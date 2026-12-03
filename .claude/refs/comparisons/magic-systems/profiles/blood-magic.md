# Profile: Blood Magic (blood-magic)

Topic: magic-systems. Question: which magic mods, if any, beside Iron's Spells 'n Spellbooks 3.16.4 and Botania 456. Facts only, no ranking.
Candidate: Blood Magic, newest 1.20.1 Forge file 3.3.8-50 (2026-07-26). Research date 2026-12-02.
Stopper: none. The 1.20.1 Forge file loads by its metadata (javafml, loaderVersion `[47,)`, Minecraft `[1.20.1,1.21)`). It was not started in a game.
Work folder (outside the repo): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/blood-magic/` (jar `dl-bm/`, shallow clone `src/bm/` at 1.20.1 commit 35f0188, blob-less history clone `src/bm-meta/`, extracted jar `x-bm/`, Mixin rows `mixin-bm.tsv`, overlap `overlap-bm.md`, read-only javap dumps of AllTheLeaks `atl-adjuster.javap.txt` and `hasher.javap.txt`).

Labels: **Measured** (a count, a hash, an API or git value), **Measured by reading** (jar or source), **Claimed** (author, listing, issue reporter, or a fetched web page), **inference**.

## 1. Identity

- Name: Blood Magic (`mods.toml` displayName). Mod id `bloodmagic`. Slug `blood-magic`. Kind: mod (Modrinth `project_type` mod; categories `equipment`, `magic`). (Measured)
- Modrinth: https://modrinth.com/mod/blood-magic (project id `PbNc6qBY`). (Measured)
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/blood-magic (project id 224791, read through api.cfwidget.com; the CurseForge page itself was not fetched). (Measured)
- Repository: https://github.com/WayofTime/BloodMagic. Default branch `1.20.1`. Issues: https://github.com/WayofTime/BloodMagic/issues. License CC BY 4.0. (Measured: `mods.toml`, Modrinth, `git ls-remote --symref`)
- Official site: none in the listings (Modrinth `wiki_url` null, no homepage field). Discord https://discord.gg/VtNrGrs (Claimed, Modrinth).
- Wiki: GitHub Wiki https://github.com/WayofTime/BloodMagic/wiki, 12 pages (Home, 1.16, 1.18, Alchemy arrays, Alchemy table, Blood Altars, Demon Will, Development, Dungeon Delving, Guide, Rituals, Utility Blocks and Items). Home last edited 2022-10-30. Some pages showed a loading error in the fetch. The 1.16 and 1.18 page titles point to older versions (inference). (Claimed: a WebFetch summary.)
- In-game guide: Patchouli book `guide` titled "Sanguine Scientiem" (lang key `guide.bloodmagic.name`; the Modrinth text spells it "Sanguine Scientum"). Web copy linked by the author's Modrinth text: https://dphaldes.github.io/SanguineScientium/ (not opened). (Measured: lang file; Claimed: link)
- Authors: WayofTime. Credits: MystChonky, StellaNera, VT-14, Wrincewind. (Measured: `mods.toml`)

## 2. Release

- Newest 1.20.1 Forge file on Modrinth: version `3.3.8-50`, file `BloodMagic-1.18-1.20.1-3.3.8-50.jar`, 15,079,434 bytes, published 2026-07-26 22:26 UTC, release type `release`, loaders `['forge']`, game_versions `['1.20.1']`. (Measured, Modrinth API)
- Hash: sha1 `2b5380bcfebcd475c3389c73cc45e0000692a76a`. The downloaded file matches Modrinth's sha1 and sha512 (`4af5f5bc...b350b`). (Measured)
- CurseForge: file 8516586, same name and size, uploaded 2026-07-26 22:19 UTC, release, versions Client, 1.20.1, Forge, Server. (Measured, cfwidget)
- Forge 1.20.1 builds on Modrinth: 9 (3.3.8-50 back to 1.20.1-3.3.0-42). (Measured)
- The file name's `1.18` is legacy. The jar metadata (Manifest `Implementation-Version: 1.20.1-3.3.8-50`, `mods.toml` range) and Modrinth list only 1.20.1. (Measured)
- `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, modId `bloodmagic`, version `3.3.8-50`, no `clientSideOnly` key. Dependencies: forge `[47,)` mandatory, side BOTH; minecraft `[1.20.1,1.21)` mandatory; patchouli `[1.19.2-77,)` mandatory (no side given).
- Load on Forge 1.20.1: yes by metadata (Measured by reading). Not run in a game (see section 10).
- Jar contents (Measured by reading): `bloodmagic.mixins.json` (no common Mixin; `"client": ["client.MixinLivingEntity"]`), `bloodmagic.refmap.json` present, `META-INF/accesstransformer.cfg` (2 entries: `DamageSources.m_269079_` public, `GrowingPlantBlock.f_53859_` public), Jar-in-Jar `META-INF/jarjar/mixinextras-forge-0.2.0.jar` (135,673 bytes). No GeckoLib class is in the jar (0 entries). Curios and JEI classes are referenced only by the optional compat code (`compat/CuriosCompat.java`, `compat/jei`).
- Patchouli book: `data/bloodmagic/patchouli_books/guide/book.json`; 189 entry JSON files under `assets/bloodmagic/patchouli_books/guide/en_us/entries`. (Measured)

## 3. Downloads and future

Downloads (2026-12-02):
- Modrinth: 1,113,666 total; 230 followers; file 3.3.8-50: 29,299. (Measured, API)
- CurseForge: 110,678,036 total; file 3.3.8-50: 617,488. (Measured through api.cfwidget.com, a third-party mirror)

Modrinth release history, 1.20.1 Forge (Measured): 3.3.8-50 2026-07-26 (release); 3.3.7-49 2026-04-20 (release); 3.3.6-48 2026-04-15 (release); 3.3.5-47 2025-11-23 (release); 3.3.4-46 2025-11-22 (release); 1.20.1-3.3.3-45 2024-04-25 (alpha); 1.20.1-3.3.2-44 2023-10-02 (alpha); 1.20.1-3.3.1-43 2023-09-15 (alpha); 1.20.1-3.3.0-42 2023-09-09 (alpha).

Last commit on the default branch: `35f0188`, 2026-07-26, "Meteor fall fix - version 3.3.8". (Measured)
Commits on `1.20.1` by committer date (Measured): 2 in 2026-01, 21 in 2026-04, 3 in 2026-05, 3 in 2026-07. None after 2026-07-26 (0 since 2026-08-01, as of 2026-12-02).
Remote branches (Measured, `git ls-remote --heads`): 1.11, 1.12, 1.12_bullied, 1.14.4, 1.15.2, 1.16.3, 1.16.3-Readme, 1.18.2, 1.20-geode-fix, 1.20.1 (default). No 1.21 branch, no `dev` branch, no tags.

Issues (Measured from the GitHub pages; the REST API returned 403 for this repository in this session): 89 open, 1,468 closed. Newest open: #2194 (2026-10-21), #2193 (2026-09-06), #2192 (2026-08-25, label 1.18.2), #2190 (2026-08-17), #2185 (2026-07-05), #2184 (2026-07-01). Many closed issues carry the label "Fixed in Dev"; the remote has no `dev` branch, so the label's target is not on the remote (Measured).

Direction: no roadmap was found. The Modrinth text states none (Claimed). The changelog's newest entry is 3.3.8, a meteor fix (Measured by reading `changelog.txt`). The repository tree holds `BM3 Progression.drawio`, not read.

## 4. Function

What it is (Claimed by the Modrinth text, consistent with the source): a magic mod where blood is the resource (Life Essence, LP). LP sits in a per-player Soul Network and is filled by blood (altars, orbs, sacrifice) and drawn by sigils, rituals and tools.

Parts (Measured by reading, source at 35f0188):
- **Soul Network** (`core/data/SoulNetwork.java`): LP per owner. **Blood Orbs**: five tiers from `BloodMagicItems.java:57-62` (tier, capacity, fill rate): weak 1 / 5,000 / 2; apprentice 2 / 25,000 / 5; magician 3 / 150,000 / 15; master 4 / 1,000,000 / 25; archmage 5 / 10,000,000 / 50.
- **Blood Altar**: default tank 10 buckets (`BloodAltar.java:54`), multiplied by an orb capacity multiplier (`BloodAltar.java:492`).
- **Sacrifice**: Sacrificial Dagger (self-drain, see the hardcore facts in this section), Dagger of Sacrifice (kills a mob for LP), rituals Feathered Knife and Well of Suffering. Entity LP values: config `sacrificialValues` (listed in section 5), else `defaultSacrificeValue` 25.
- **Sigils** (11 cost keys in config: air, blood_light, water, lava, void, teleposition, fast_miner, green_grove, frost, magnetism, suppression). Nine item classes call `syphonAndDamage` (sigils Lava, Void, Water, Air, Blood Light, Teleposition, Green Grove, the toggleable base class, and Lava Crystal); `NetworkHelper` wraps it. Sigil of Holding carries other sigils.
- **Rituals**: 32 classes in `ritual/types`; the lang file has about 40 ritual descriptions (the read was capped at 40 lines). Those that change the world: Lava and Water (a source at the master stone), Meteor ("Mark of the Falling Tower", consumes an item and drops a meteor at the ritual), Yawning Void ("Destroys blocks within a large area"), Felling, Harvest, Green Grove (grows crops), Magnetic (pulls ores up), Crushing (breaks blocks into a chest), Placer, Geode, Crystal Harvest, Grounding (raises gravity and prevents jumping), Jump and Speed (launch entities), Condor (flight in an area), Interdiction (pushes mobs away), Containment (pulls mobs in), Expulsion (expels players who are neither the owner nor carry a bound orb in the chest), Regeneration (heals players in range). (Measured: lang descriptions and class names)
- **Demon Will**: five aspects (raw, corrosive, destructive, steadfast, vengeful; config `min_*_will`). Will is kept per chunk (`demonaura/WorldDemonWillHandler`). A chunk gets an empty will record the first time it is queried (`getWillChunk` calls `generateWill`). Commit `d45b96f` (2026-04-22) "Stop generating Demon Will on chunk load" is in 1.20.1; `chunkLoad` now only reads saved NBT (`WillHandler.java:235-252`). (Measured by reading)
- **Demon Realm**: custom dimension `bloodmagic:dungeon` (`data/bloodmagic/dimension/dungeon.json`: noise generator, settings and biome `bloodmagic:none`). The Simple and Standard Dungeon rituals summon an Inversion Pillar toward it; the Standard ritual builds rooms from `room_pools` (`RitualStandardDungeon.java`). Config `makeDungeonRitualCreativeOnly` default false. (Measured by reading; the dungeon contents were not read)
- **Living Armour**: a full armour set with upgrades (points: config `default_upgrade_points` 100, `evolved_upgrade_points` 300) and nine downgrades (lang names: Battle Hungry, Crippled Arm, Weakened Pick, Dulled Blade, Quenched, Diseased, Limp Leg, Storm Trooper, Concrete Shoes). The "Penance of the Leadened Soul" ritual forces downgrades from a linked chest; "Upgrade Remove" removes upgrades. Source effects: Crippled Arm cancels off-hand interactions (`GenericHandler` ~294); Quenched cancels drinking except splash potions (~305); Diseased scales healing (`onHeal`). (Measured by reading)
- **Sentient tools**: sword, pickaxe, shovel, axe, scythe. On hit they add absorption of 5 % of the target's max health, capped by `maxAbsorptionHearts` (`ItemSentientSword.java:196-199`). (Measured by reading)
- **Other blocks and items**: Alchemy Table, Alchemy Array (its spike effect deals 2 cactus damage), Alchemical Reaction Chamber (ARC), Tartaric Forge, Soul Forge, item routing nodes, Teleposer, Demon Alternator, Spike block (2 damage to each non-item entity inside it, `BlockSpikes.java:79`). (Measured by reading)

Hardcore facts (Measured by reading, not run):
- **No way to cheat death.** No revive, respawn, extra life or death-cancel: grep for `LivingDeathEvent`, `PlayerRespawn`, `revive`, `respawn`, `resurrect` finds no live code (only a commented-out `LivingDeathEvent` handler, `WillHandler.java:70`).
- **LP shortage becomes HP.** `SoulNetwork.syphonAndDamage(user, ticket)` (`SoulNetwork.java`) calls `syphon(ticket, true)`, which takes the full amount only when the network holds at least that much, and returns 0 otherwise. When it returns 0, `hurtPlayer(user, amount)` runs: 1 HP for 1-99 LP, and `ceil(amount/100)` HP for 100 LP or more, each hit with `invulnerableTime` reset. Creative players take no damage. The method then returns success (`true`) unless a Forge event is cancelled, so the caller's action goes on. The item callers use the result (several test `isSuccess()`). Example: Sigil of Teleposition costs 1000 LP by default, so a short network costs 10 HP per use; Sigil of Water 100 LP costs 1 HP. (Measured by reading; inference that the caller proceeds, from the return value)
- **Blood Orb**: adds 200 LP to the owner's network and hurts the user 2 HP per use (`ItemBloodOrb.java:74-76`, comment "Hurt whoever is using it").
- **Sacrificial Dagger, right-click**: drains 1.998 HP plus a 0.001 hit (`ItemSacrificialDagger.java:111-112`). If health then falls to 0.001 or less, it hits for 10 (`:113-116`). From the arithmetic, a right-click at 2 HP or less kills the user (inference; not run).
- **Sacrificial Dagger, held and released with a Blood Altar within 2 blocks** (x and z ±2, y -2 to +1, `PlayerSacrificeHelper.getAltar`): converts health above 10 % of max into LP at `sacrificialDaggerConversion` (default 100 LP per HP, times an incense modifier), then sets health to 10 % of max (`PlayerSacrificeHelper.java:60-92`). Measured by reading.
- **Dagger of Sacrifice** (`ItemDaggerOfSacrifice.java:36-75`): kills a mob, not a player; not a baby unless an Enemy; health of at least 0.5. It fills an altar with LP = entity ratio x current health (default ratio 25), sets health to ~0 and hits for 10.
- **Feathered Knife ritual** (`RitualFeatheredKnife.java:104-170`): drains each player in its damage range down to a fraction of max health: 0.3 by default, 0.7 when Steadfast Will is at least 10, and 0.1 for non-owners when Vengeful Will is at least 10. Each cycle takes 1 HP. Thresholds are code constants, not config. Measured by reading.
- **Regeneration ritual** (`RitualRegeneration.java:78-110`): heals players in range who are missing health; with corrosive will, it damages non-player entities in its damage range to fund the heal.
- **Fast Miner sigil** (`ItemSigilFastMiner.java:40-60`): applies Haste (amplifier 2, 600 ticks) to every player in a 10-block radius who lacks it, and hits each non-creative one for 1 HP, the user or not. How often it runs was not read. Upkeep 100 LP per 5 s (config).
- **Living Armour chest** (`ItemLivingArmor.java:150-160`): when a hit would exceed the chest piece's remaining durability, the wearer takes 2 magic damage and the method returns. Not run.
- **Teleposer** (`TileTeleposer.java:106-173`): moves every entity in its area (players included) to the linked Teleposer. Same dimension: `teleportTo`; other dimension: players by `teleportPlayerToLocation`. **Sigil of Teleposition** (`ItemSigilTeleposition.java:53-80`): moves the bearer to the linked location, costs 1000 LP by default.
- **Expulsion ritual**: removes players who are neither the owner nor have a bound orb in the chest (lang text, Claimed; code not read).
- **Ways to avoid a hit**: Regeneration ritual (heals), Full Stomach ritual (fills saturation from a chest), Interdiction ritual (pushes mobs away), Sentient absorption, Teleposition sigil. None of these is a respawn.
- Modrinth text (Claimed): "every single action that is performed with this volatile magic can prove deadly". The source ties HP costs to the items, rituals and LP shortage listed above; the grep of `hurt(` calls lists the other damage sources (mobs, spikes, cactus, potion flasks, thrown daggers, Well of Suffering, Regeneration's damage to entities); none of them is a player's ordinary action (inference from the names and call sites).

Worldgen (Measured by listing `data/bloodmagic`, `x-bm`):
- No generated feature: there is no `configured_feature`, `placed_feature`, `structure`, `structure_set` or `biome_modifier` JSON. The only worldgen files are `worldgen/biome/none.json` and `worldgen/noise_settings/none.json`, for the dungeon dimension.
- Demonite ore (`DUNGEON_ORE`) appears in loot tables (`GeneratorLootTable.java`) and, as inference, in the dungeon structure NBT (not read). Dungeon structure NBT under `data/bloodmagic/structures` is used by the rituals; not placed by worldgen (inference from the missing structure JSON).
- Distant Horizons: the dungeon dimension is a custom data dimension; DH behaviour was not tested (`.claude/refs/issues.md:205` applies).

Dimensions and config files: `bloodmagic-common.toml` (COMMON) and `bloodmagic-client.toml` (CLIENT) (`BloodMagic.java:169-170`, default file names: inference).

## 5. Defaults

- Main feature on by default: altars, sigils and rituals have no master switch in the source; they work with the defaults (inference from the code; no switch found).
- **Key bindings** (Measured from the jar's `KeyBindings` bytecode): `OPEN_HOLDING` keycode -1, modifier NONE; `CYCLE_HOLDING_POS` keycode -1, modifier SHIFT; `CYCLE_HOLDING_NEG` keycode -1, modifier SHIFT. -1 is `GLFW_KEY_UNKNOWN`, so no key is bound by default (inference from the constant). Against `.claude/refs/notes.md:11`: no default key is taken, so nothing to ship. The Ritual Diviner is cycled by a left click, not by a key (`GenericHandler.java:196-212`).
- **Common config defaults** (Measured by reading `ConfigManager.java`): `sacrificialDaggerConversion` 100; `defaultSacrificeValue` 25; `sacrificialValues` starts with villager 100, slime 15, enderman 10, cow 100, chicken 100, horse 100, sheep 100, wolf 100, ocelot 100, pig 100, rabbit 100; `wellOfSuffering` lists `dummmmmmy:target_dummy`; `makeDungeonRitualCreativeOnly` false; `default_upgrade_points` 100; `evolved_upgrade_points` 300; sigil costs (LP per use; toggles drain per 5 s): air 50, blood_light 10, water 100, lava 1000, void 50, teleposition 1000, fast_miner 100, green_grove 150, frost 100, magnetism 50, suppression 400; Geode ritual `activation_cost` 50000, `refresh_cost` 50, `harm_cost` 0.125, `hurt_damage` 2, `max_budding_blocks` 7, `max_harmed` 8.
- **Client config defaults**: `alwaysRenderRoutingLines` false; `sigilHoldingSkipsEmptySlots` false.
- Nothing from Blood Magic is in `config/` or `config/defaultoptions/extra/config/` of this pack (Measured: `ls`); `defaultconfigs/` was not listed. The pack would ship none unless a value must change.

## 6. Dependencies and side

| Mod | Need (source) | Installed | In range | Note |
|---|---|---|---|---|
| Patchouli | required (`mods.toml`, Modrinth) | yes: `patchouli.pw.toml`, `Patchouli-1.20.1-85-FORGE.jar`, Implementation-Version `1.20.1-85-FORGE` | yes: `[1.19.2-77,)` (Measured version; inference on the Maven order) | the guide loads only when Patchouli is loaded (`BloodMagic.java:246`) |
| Minecraft | `[1.20.1,1.21)` | 1.20.1 | yes | |
| Forge | `[47,)` | 47.4.28 | yes | |
| Curios API | optional (`ModList.isLoaded("curios")`, `BloodMagic.java:308`; `compat/CuriosCompat.java`) | 5.14.1 (must not be downgraded, `.claude/refs/notes.md:123`) | not declared. The build compiles against 5.3.4 (`gradle.properties`, Measured) | calls under 5.14.1 not tested (inference) |
| JEI | optional (`compat/jei`) | 15.56.0.205 | not declared. The build uses 15.2.0.23 (`gradle.properties`) | the ARC mixin of AllTheLeaks targets the JEI category (see section 7) |
| Mystical Agriculture | optional (`ModList.isLoaded("mysticalagriculture")`, `HarvestHandlerPlantable.java:170`; `compileOnly`) | not installed | n/a | |
| AgriCraft | not declared; code references it unguarded (see section 7) | not installed | n/a | |
| MixinExtras | bundled as Jar-in-Jar 0.2.0 | 49 installed jars bundle `mixinextras-forge`, 11 versions from 0.2.0-beta.8 to 0.5.5 (Measured by listing) | Forge's choice of one version (not read) | Blood Magic's mixin uses `@ModifyReturnValue` |
| GeckoLib | not used | n/a | n/a | 0 references in the jar. Iron's Lib and playerAnimator: not checked |

Side (Measured): Modrinth `client_side` required, `server_side` required; CurseForge versions Client and Server; the jar has no `clientSideOnly`. One client-only Mixin (`client.MixinLivingEntity`). Side: **both**. The server-side crash path in issue #2194 is in section 8.

## 7. Conflicts with the installed mods

Same function, or options the installed mods already have (facts only):
- **Iron's Spells 'n Spellbooks**: a Blood school with 10 spells in the 3.16.3 source (`spells/blood`: AcupunctureSpell, BloodNeedlesSpell, BloodSlashSpell, BloodStepSpell, DevourSpell, HeartstopSpell, RaiseDeadSpell, RayOfSiphoningSpell, SacrificeSpell, WitherSkullSpell). `SacrificeSpell` costs mana (`manaCostPerLevel` 5) and reads the target's health; none of the other blood spells reads HP in a grep for `hurt(`, `setHealth`, `getHealth`. The 3.16.4 jar was not read. No class or reference is shared with Blood Magic (grep: none; the only "irons" hit is the item name `ironsand`). (Measured by reading the source at tag v1.20.1-3.16.3)
- **Waystones** (installed, teleport): the function overlaps the Teleposer and the Sigil of Teleposition (inference: same function; not compared).
- **Botania** (mana), **Applied Energistics 2 and Create** (item transport): the Blood Magic routing nodes do item transport; no code is shared (inference from names).
- **Energy and automation**: Blood Magic has no Forge Energy capability (`ForgeCapabilities.ENERGY`: 0 hits). Its `compat/` holds only `curios`, `jei` and `patchouli`: no Mekanism, Botania, AE2 or Create integration. (Measured)

Mixin scan (`mixin_scan.py` on the 3.3.8-50 jar, 2 rows; `mixin_overlap.py` against `installed-mixins.tsv`: 10,992 rows from the 147 installed jars that carry Mixins, out of 188 installed):
- Hard conflicts: **0**.
- Shared (plain, not hard): **1 pair**: `LivingEntity.isCurrentlyGlowing`, Blood Magic `@ModifyReturnValue` (RETURN) with `irons-spells-n-spellbooks` `LivingEntityMixin` `@Inject`. The effect of both on the glow was not tested.
- `L2 Hostility` and `L2 Library` inject `Entity.isCurrentlyGlowing`: a different target class in the scan, so not matched (not checked by hand).
- Blood Magic's own hooks: `client.MixinLivingEntity` only. Spectral Sight (potion) makes entities within 24 + 32 x amplifier blocks glow on the client (`MixinLivingEntity.java`). (Measured by reading)

AllTheLeaks `ARCRecipeCategoryMixin` (in `.claude/refs/comparisons/audio-enhancement/data/mixin_installed.csv:173` and the installed index):
- Target: `wayoftime/bloodmagic/compat/jei/arc/ARCRecipeCategory`, `@ModifyExpressionValue` on `setRecipe(...)` at an INVOKE of `Ingredient.getItems()`. It is the only index row whose target is a Blood Magic class. (Measured)
- `@CompatibleHashes(values = {1243424396})` on method `atl$safeStack` (javap of the AllTheLeaks class). The AllTheLeaks adjuster (`ATLMixinAdjuster`) keeps the mixin only when `MethodNodeHasher.hash` of the target `setRecipe` equals 1243424396; otherwise it drops the method and logs "cancelled due to not matching hash" (javap of `ATLMixinAdjuster` and `MethodNodeHasher`, Measured by reading).
- The target call exists in 3.3.8-50: `setRecipe` invokes `Ingredient.m_43908_()` (the SRG name of `getItems`, read in the jar's bytecode; the SRG-to-Mojmap match is inference). (Measured by reading, inference on the name)
- **Whether the mixin applies to 3.3.8-50 is not known.** The hash was not computed: it is an FNV-1a fold over instruction opcodes, names and label numbers, not ported (inference: a method changed since the value was recorded would not match). If it applies, `atl$safeStack` copies the stacks returned by `getItems()` on the ARC JEI page (inference from the method and the copy call). The effect is limited to that JEI category (inference).
- The AllTheLeaks mixin is loaded only when Blood Magic is present (`.claude/refs/comparisons/magic-systems/candidates.md`, Notes for the profilers).

Other conflicts:
- Keys: none (section 5).
- Rendering and shaders: no reference to Oculus, Iris, Embeddium, Distant Horizons or GeckoLib in the jar or in the source (grep -w: 0 hits). Mystical Agriculture appears only in `HarvestHandlerPlantable.java`, behind the `isLoaded` check. Its one client hook is `isCurrentlyGlowing`. Shader behaviour not tested; `.claude/refs/issues.md:196` (Botania) and `:205` (worldgen and DH) do not name Blood Magic.
- Worldgen: none generated (section 4). The dungeon dimension is custom; DH unverified.
- Teleport and death: the Teleposer and Sigil of Teleposition move players and entities; no installed mod is shown to conflict with them (not tested).
- Curios 5.14.1 and JEI 15.56.0.205 are newer than the versions the build compiled against: the calls are not tested (inference).

## 8. Issues

Compatibility:
- **#2194** (open, opened 2026-10-21, no reply, reporter Claimed): on a dedicated server, `GenericHandler.onPlayerLeftClickBlock` (and `onPlayerLeftClickAir`) calls `sendToServer` with no side check, so the server loads `net.minecraft.client.Minecraft`: `RuntimeException: Attempted to load class net/minecraft/client/Minecraft for invalid dist DEDICATED_SERVER`. Reported on 3.3.8-50, Forge 47.4.26. Measured by reading: both handlers (`GenericHandler.java:196-212`) call `sendToServer` only when the held item is an `ItemRitualDiviner`. The crash was not run.
- **#2195** (closed by the reporter, 2026-11-18): "Crash due to missing AgriCraft classes" (1.20.1 Forge). The reporter attributes it to Adaptive Optimizations (Reborn) and says deleting its boot-target index fixed it. No Blood Magic commit is named. AgriCraft is not installed. (Claimed)
- Unguarded AgriCraft references (Measured by reading, not run): `RitualGreenGrove.java:113,117` and `ItemSigilGreenGrove.java:77,84,115` test `getBlockEntity(...) instanceof CropBlockEntity` (`com.agricraft...`). The Green Grove ritual class has no `isLoaded` call (javap: 0). The only AgriCraft guard is the handler registration in `ModRituals.java:22`. Without AgriCraft installed, each `instanceof` resolves its class when it runs (inference from the JVM rules), so the Green Grove ritual (a bonemealable block in range, random chance) and the sigil (`nextInt(50) == 0` per bonemealable block visited, not the same as per tick) would fail when they reach those lines (inference; not run). This is a path, not the cause of #2195.
- Open: #2060 (Tome of Perita bug, 1.20 compatibility, 2 comments), #2012 (missing item and block tags, 1.20.1, compatibility), #2009 (Cobblemon server kick, 1.20 compatibility; Cobblemon is not installed). (Claimed, titles and labels)
- Closed: #2169 (crash loop with Reap of the Harvest Moon and FramedBlocks fence, label Fixed in Dev, 2026-04-15), #2156 (crash with harvest ritual, Fixed in Dev), #2124 (cannot join servers, "p_130086_ is null", 1.20 bug), #2110 ("Missing Mixins", Fixed in Dev), #2101 (AE2 meteor recipe needs an update, compatibility). (Claimed, titles and labels)

Bugs:
- **#2193** (open, 2026-09-06, no reply): Split Alchemy Table crash. Right-clicking the invisible half after separating it with Draconic Additions' Draconic Harness throws an NPE in `ScreenAlchemyTable.getCookProgressScaled` (line 153, as cited). (Claimed)
- **#2184** (open, 2026-07-01, no reply, one comment asking for a video): item duplication on a Blood Altar by placing an item, going to the Void World and back quickly. Not reproduced. (Claimed)
- **#1978** (open, 2023-09-29, 3.3.1-43): Sigil of Suppression lags a chunk and "sometimes even chunk-bans players" (in a flooded base). Two users confirm it in other packs. (Claimed)
- **#1983** (open, 2023-10-02, label 1.20 bug, "will investigate"): missing death message. (Claimed)
- **#2087** (closed 2025-07-27 by the maintainer): Mark of the Falling Tower meteor never spawns; Gathering of the Forsaken Souls deals no damage to mobs. The thread does not confirm the meteor fix. (Claimed)
- **#2085**, **#2130**, **#2132**, **#2105**, **#2102** (closed): log spam; crash with a tree-growing effect; picked-up items lose their inventory with Soft Coating; crash when a ritual's chest selection is not a chest; crash on comparator placement. (Claimed, titles and labels)

Heavy:
- **#2151** (reopened 2026-04-23, label Fixed in Dev, "close on next version release"): lag in `WorldDemonWillHandler.addWillChunk` (`ConcurrentHashMap.put`, 2.94 % of server time in a Spark profile of 3.3.5-47). The maintainer links it to the Demon Will aura use (rituals, pylons, crucibles). PR #2178 was merged 2026-04-22 (`git log`). The 3.3.8-50 effect is not known. (Claimed)
- **#1978** (above): chunk lag.

Game balance:
- **#2052** (open, opened 2024-07-06, 10 comments, label 1.20): the Sacrificial Dagger at an altar gives LP on about one kill in ten with a Strength buff. A full-health villager gave 1,900 LP with no Strength and 400 LP at Strength 5 (contributor's test). Reporter and contributor Claimed. The cause is that the damage applies before the dagger reads the health (contributor). Not fixed.
- **#2184** (above): duplication.

Complicated: none labelled in the list read.

## 9. Checks

Func ✓ · Future ~ (no roadmap read; newest changelog 3.3.8; no 1.21 branch; no `dev` branch on the remote) · DL ✓ MR+CF · Build ✓ (`mods.toml`, Mixin config and the jar's bytecode read; hash matched; not run in a game) · Conf ✓ (147 installed jars with Mixins scanned, 188 installed; 1 shared pair, 0 hard)

## 10. Not checked

- **Not run**: no game start, no dedicated server start, no Oculus, Distant Horizons or Embeddium rendering, no reproduction of #2194, #2193 or #2184. The "loads on Forge 1.20.1" is from metadata.
- **GitHub REST API**: `gh api` returned 403 for this repository in this session ("not enabled for this session"); no access was requested. Repository facts came from `git ls-remote`, a shallow clone at `1.20.1` and a blob-less history clone; issue facts came from WebFetch of the public pages (open list, closed list, six issues, the wiki). The count of 89 open issues is the page's count.
- **CurseForge**: the page was not fetched; counts come from api.cfwidget.com (a third-party mirror).
- **Modrinth reviews and comments**: not exposed through the API, not read.
- **Source against jar**: the jar was not rebuilt or diffed. The source read is the 1.20.1 HEAD commit `35f0188` (2026-07-26, "Meteor fall fix - version 3.3.8"), whose `gradle.properties` says `mod_version=3.3.8-50`. Behaviour read from source is Measured by reading at that commit; the jar's build timestamp is 2026-07-26 22:28 (+0100).
- **AllTheLeaks hash**: not computed (section 7). Whether the ARC mixin applies is unknown.
- **Ritual ranges and per-tick LP costs**: not read, except the costs named in the config. Living Armour upgrade values (`living_armor/*.json`) not read.
- **Dungeon**: the structure NBT and the Demonite placement inside it not read; the Demon Realm under Distant Horizons not tested.
- **Curios and JEI calls**: not tested against Curios 5.14.1 and JEI 15.56.0.205.
- **Iron's Spells**: the blood spells are read from the 3.16.3 source (3.16.4 is not tagged on its remote, `candidates.md`).
- **Patchouli**: 189 entries counted, not read; the web copy not opened.
- **Blood Orb and altar numbers**: taken from the source, not from play.
- **Open questions for the researcher**: (1) whether the LP-to-HP fallback in `syphonAndDamage` is the intended design for the pack (a fact for the user, not a ranking); (2) whether a dedicated-server run is worth it for #2194 (a left click while holding a Ritual Diviner); (3) whether the unguarded AgriCraft references are reached in a pack without AgriCraft (needs a run).
