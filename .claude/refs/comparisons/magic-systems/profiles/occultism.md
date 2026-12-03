# Profile: Occultism

Topic: magic-systems (question: which magic mods, if any, to add beside Iron's Spells 'n Spellbooks 3.16.4 and Botania 456). Facts only: no ranking. Profiled 2026-12-02 by `mod-profiler`.

Labels: **Measured** (a count, date, hash, grep or API value), **Measured by reading** (read in the jar or the source at the matching tag), **Claimed** (listing, README, issue text or a page of the author), **inference** (reasoned from the reads, not tested).

No stopper. The 1.158.0 jar is a Forge 1.20.1 file on paper (`mods.toml`: `javafml`, `loaderVersion = "[47,)"`). Nothing was run in the game.

Work folder (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/occultism/` (jar `dl-occ/`, extracted jar `x-occ/`, source tag `src-occ/`, Mixin scan `occ-mixins.tsv`).

## 1. Identity

- Name: Occultism. Mod id `occultism`. Slug `occultism`. Kind: mod.
- Modrinth: https://modrinth.com/mod/occultism (project id `sbJh4AZw`). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/occultism (project id 361026). Measured (api.cfwidget.com).
- Repository: https://github.com/klikli-dev/occultism. License MIT (`mods.toml` and Modrinth). Measured. The remote `HEAD` points to `version/26.1.2`, the default branch. The 1.20.1 line is branch `version/1.20.1`. Measured (`git ls-remote --symref`).
- Issue tracker: https://github.com/klikli-dev/occultism/issues (`mods.toml` `issueTrackerURL`). Measured.
- Official site: none found (not in the jar, not on Modrinth). Inference: the Discord link (https://discord.gg/trE4SHRXvb) is not a site.
- Wiki: https://minecraftoccultism.fandom.com/wiki/Minecraft-occultism (Modrinth `wiki_url`). Claimed. It is a Fandom Wiki, not the author's own GitHub Wiki.
- Modrinth categories: magic, mobs, storage, game-mechanics. Claimed.

## 2. Release

- Newest 1.20.1 Forge file: `occultism-1.20.1-1.158.0.jar`, version 1.158.0, released 2026-06-04T07:30:41Z (Modrinth `date_published`; CurseForge file 8194681 uploaded 2026-06-04T07:30:37Z). Release type: `release`. Measured.
- Size 3,960,907 bytes. SHA-1 `86e5a091b88add6ec3e7f37ee68ead0b2e162f8e` (the downloaded file matches). SHA-512 starts `cd67823def83291d`, matches the listing. Measured.
- Newest 1.20.1 Forge build on Modrinth and on CurseForge: 1.158.0. Modrinth lists 132 builds for 1.20.1 Forge. Measured.
- Loader: Forge. The jar has `META-INF/mods.toml` and no `neoforge.mods.toml`. Modrinth also tags this file `neoforge`, which the jar does not carry. Measured.
- Minecraft range: the jar's `mods.toml` declares no `minecraft` dependency. The Modrinth version lists `game_versions: ["1.20.1"]`. Measured.
- `mods.toml`: `modId = "occultism"`, `version = "1.158.0"`, `displayName = "Occultism"`, `authors = "Kli Kli"`, `loaderVersion = "[47,)"`. Measured by reading.
- Loads on Forge 1.20.1 (47.4.28): declared yes (loader `[47,)`), not run. Inference only.

## 3. Downloads and future

Downloads (counted 2026-12-02):
- Modrinth project: 938,511 (API). Sum of the 1.20.1 Forge builds: 481,002. The 1.158.0 file: 47,546. Measured.
- CurseForge project: 70,378,486 total (api.cfwidget.com, 2026-12-02). The 1.158.0 file: 1,077,022. Measured.

Release history:
- Newest for 1.20.1: 1.158.0 (2026-06-04). Earlier: 1.157.0 (2026-01-07), 1.156.0 (2026-01-05), 1.155.0 (2025-12-16). Measured.
- Newest build of any version on CurseForge: `occultism-26.3-neoforge-1.270.5.jar` (uploaded 2026-12-01). Measured (cfwidget file list). The author's active lines are 26.x (Modrinth game versions up to 26.3; branches `version/26.1.2`, `version/26.2`, `version/26.3`). Measured.

Last commits (Measured with `git clone --depth 1` and `git log`):
- Default branch `version/26.1.2`: `41a9c62`, 2026-11-23T14:02:14Z (`docs: update CHANGELOG.md and mod_version ... 26.1.2-1.266.3`).
- Branch `version/1.20.1`: `6b9d5fa`, 2026-11-09T15:08:18-03:00 (`Feat: PT_BR Localizations`). After the release-tag commit (`release/v1.20.1-1.158.0`, 2026-06-04) there are two commits: the 1.158.0 changelog entry and this localisation. The changed files of the localisation were not read.
- The Modrinth project `updated` field is 2026-12-01 (API). Claimed date of the project page, not a commit.

Issues (GitHub issue pages read through WebFetch; the API is refused for this repository, see section 10):
- Open issues: 5 (the tab count). #1752 "[Suggestion] Improve Dimensional Battlefield Efficiency" (enhancement, opened 2026-11-25). #1662 "Artisanal Ritual Satchel Slot for dye" (enhancement, 2026-06-24). #1622 "[discuss] Unimplemented Features" (2026-05-24). #1621 "Freezes world when entity wormhole is used in conjunction with Sable sublevels" (bug, 2026-05-23, reported on 1.21.1 with Occultism 1.215.0). #1028 "View our Feature Tracker" (2024-01-14). Measured (page read).
- Closed bugs: 789 in total. The first page of 25 was read (2026-08 to 2026-11). See section 8.

Direction (Claimed): a grep of the 1.20.1 README for version and support lines found no roadmap for 1.20.1 (the full README was not read). The author's recent work is on the 26.x line (the issue reports name 26.1.2, 26.3 and 1.2xx builds). Measured and inference: the 1.20.1 line had three releases in 2026 (2026-01-05, 2026-01-07, 2026-06-04), none since 2026-06-04, and one commit after its release commit (the 2026-11-09 localisation). The 1.20.1 line is not inactive, but its release rate is low.

## 4. Function

Category: ritual magic with summoned spirits (demons), automation, storage, familiars. Claimed (Modrinth categories and description). The jar confirms each part (below).

What it does (Measured by reading the 1.158.0 source at tag `release/v1.20.1-1.158.0`):
- Rituals: 67 ritual recipes in `data/occultism/recipes/ritual/`. Ritual settings in the server config: weather and time rituals on by default, `ritualDurationMultiplier` 1.0 (minimum 0.05). Measured.
- Entities: 38 entity types registered (`OccultismEntities`). 36 by literal name plus `DemonicWife` and `DemonicHusband`. Spirits 20 (foliot, djinni, afrit, afrit_wild, marid, 10 `possessed_*` mobs, wild hunt skeleton and wither skeleton, otherworld_bird, demonic husband and wife). Familiars 16 (greedy, bat, deer, cthulhu, devil, dragon, blacksmith, guardian, headless, chimera, goat, shub_niggurath, beholder, fairy, mummy, beaver). Others 2 (thrown_sword, shub_niggurath_spawn). Measured.
- Spirit jobs (goals in `common/entity/ai/goal/`): pick up items, deposit, extract, manage machines, return to a work area, replant saplings; crusher, cleaner, lumberjack and trader jobs in `common/entity/job/`. Measured by file names.
- Familiars: 18 `familiar_*` ritual recipes. Familiars are held by a Familiar Ring (`craft_familiar_ring`). `FamiliarUtil.getFamiliar` looks at the equipped familiar first, then a nearby one (method order read; the ring code was not read). Measured.
- Storage: Storage Controller with stabilizers (slots per tier 256, 512, 1024, 2048) and an actuator (128 slots, stack size 1024) in `OccultismServerConfig`. Satchel and Storage Remote (key N). Measured.
- Dimensional Mineshaft: a block whose miner spirits mine. Four miner settings (foliot 400 ticks per operation and 1000 operations, djinni 300 and 400, afrit 200 and 800, marid 100 and 1600; `rollsPerOperation` 1 for each). The block entity reads these per input item and rolls its loot `rollsPerOperation` times per operation (`DimensionalMineshaftBlockEntity` lines 214 to 257). Measured by reading.
- Soul gem: stores an entity's NBT (`entityData`) in the item stack. Measured by reading `SoulGemItem.java`.
- Third Eye: a player-tick handler and a post-process effect (`GameRenderer.loadEffect(THIRD_EYE_SHADER)`, `ThirdEyeEffectRenderer` line 157). Measured by reading.

What it does not do, or where the description and the source differ:
- "Let demons mine in void dimensions" (description). The jar has no dimension file (`data/` has no `dimension` or `dimension_type` folder). The miner block entity does not change level (it casts `this.level` to `ServerLevel`, nothing else). Inference: in 1.158.0 the mining happens in the player's own level, and "void dimension" names the block. Measured (file listing and grep), inference (the meaning).
- "Dimensional Battlefield" (issues #1752, #1737, #1673, #1711) is not in 1.158.0: "battlefield" appears nowhere in the source or the data. Measured. It belongs to the 26.x line.
- "Find otherworld groves" (description): the grove is a placed feature (`grove_underground`). Measured.
- No dimension, no structure: `data/occultism/worldgen/` holds only `configured_feature` and `placed_feature` files and one biome tag. Measured.

How it works: entity AI through `Goal`s, block entities with `BlockEntityTicker` (3 block classes return one: `DimensionalMineshaftBlock`, `StorageControllerBlock`, `GoldenSacrificialBowlBlock`), and 35 classes with a `tick()` method (entities, goals and blocks). Measured by grep.

Global handlers: `CapabilityEventHandler.onPlayerTick` (player tick, END phase: resets the double-jump counter on the ground). Client: three player-tick handlers in `ThirdEyeEffectRenderer`. Measured. The per-tick cost was not measured (inference: small handlers, but the spirits' goals scan blocks and entities).

Config limits (Measured by grep): no limit on the number of spirits or familiars, and no cap on the entity count. Inference: one familiar per type per owner, because `getFamiliar` returns one entity.

Worldgen (Measured by reading the six biome modifiers in `data/occultism/forge/biome_modifier/`):
- `ore_silver` and `ore_silver_deepslate`: `#minecraft:is_overworld`, step `underground_ores`.
- `ore_iesnium`: `#minecraft:is_nether`, step `underground_ores`.
- `grove_underground`: `#minecraft:stronghold_biased_to`, step `underground_structures`.
- `tree_otherworld` and `tree_otherworld_natural`: `#minecraft:stronghold_biased_to`, step `vegetal_decoration`.
These are features only. Inference: a Distant Horizons generator concern for structures (.claude/refs/issues.md:205) does not apply to placed features; not tested.

Hardcore (Measured by reading `handlers/FamiliarEventHandler.java` and the familiar entities):
- Guardian familiar, death avoidance for the player: on a lethal hit to an enabled Guardian with lives left, the death is cancelled, the player's health is set to 1, all effects are removed, Regeneration II (10 s) and Absorption II (5 s) are given, and the guardian loses one life. Lives: random 1 to 5 when it spawns (`GuardianFamiliarEntity` `finalizeSpawn`), plus 1 for each blacksmith upgrade (up to 5, `canBlacksmithUpgrade`). It dies at 0 lives. Damage tagged `bypasses_invulnerability` is not saved. Not run.
- Fairy familiar: saves a familiar from death (not the player). It sets the familiar to 2 health, gives Absorption, and has a 20 s cooldown (`FairyFamiliarEntity.saveFamiliar`). Not for the guardian or the fairy itself.
- Bat familiar: gives `bat_lifesteal` for 300 ticks (`BatFamiliarEntity` line 144). An attacker with the effect heals 1 plus the amplifier when a living entity dies from its attack (`lifesteal`). The recipient of the effect was not read. Not a death avoidance.
- Item keep: none found. On a death (`PlayerEvent.Clone` with `isWasDeath`), `OccultismCapabilities.onPlayerClone` copies only the familiar-settings capability. No `keepInventory` use was found (grep). Measured.

Category by the refs: magic (ritual and spirit summoning), storage, automation, mobs (Claimed by Modrinth; the source confirms each).

## 5. Defaults

Config files (registered in `Occultism.java` lines 79 to 81):
- Registered types (Measured, `Occultism.java` lines 79 to 81): SERVER, COMMON and CLIENT. The file names are not read from the jar; by Forge's `modid-type.toml` convention they would be `occultism-server.toml`, `occultism-common.toml` and `occultism-client.toml` (inference).
- SERVER type: per world (`serverconfig/`). A new world takes a file from `defaultconfigs/` only if one is shipped there. `defaultconfigs/` holds `parcool-server.toml` and `smallships-server.toml` only, so none is shipped for Occultism (Measured).
- COMMON type: the class `OccultismCommonConfig` defines no values (grep). Measured.
- CLIENT type: created while the game starts (Forge creates client configs during mod loading), so a copy in `config/defaultoptions/extra/config/` would be skipped by Default Options (the rule of CLAUDE.md, Chloride and Oculus case). Inference from the CLAUDE.md rule; not tested here.

Server defaults in use (Measured, `OccultismServerConfig`):
- Storage: stabilizer slots 256, 512, 1024, 2048 (tiers 1 to 4); controller base slots 128; controller stack size 1024; `overrideItemStackSizes` true; `unlinkWormholeOnBreak` false.
- Rituals: all weather and time rituals on; `enableRemainingIngredientCountMatching` false; `usePossibleSpiritNamesChance` 0.0.
- Spirit jobs: `drikwingFamiliarSlowFallingSeconds` 15; crusher multipliers (time 2.0, 1.0, 0.5, 0.2; output 1.0, 1.5, 2.0, 3.0); `blacksmithFamiliarRepairChance` 0.05; `blacksmithFamiliarUpgradeCost` 18; `blacksmithFamiliarUpgradeCooldown` 400 ticks.
- Dimensional Mineshaft: the miner values in section 4.

Client defaults (Measured): `showItemTagsInTooltip` false; `disableDemonsDreamShaders` false (the Third Eye shader loads); `disableHolidayTheming` false.

Main feature on by default: yes. Spirits, rituals and familiars are enabled. Every familiar starts enabled (`FamiliarSettingsCapability` puts `true` for each, Measured by reading). Inference: a player needs the ritual or ring to get a familiar.

Pack state: `config/` has no `occultism` file (Measured). So the mod's defaults apply. No pack setting is shipped.

Key bindings (read from the jar source at the tag):
- `key.occultism.backpack`: `GLFW_KEY_B` (`ClientSetupEventHandler` lines 71 and 72). Context `BackpackKeyConflictContext`: active when no GUI is open, or when the Satchel screen is open. So B is active in game without an item. That is not "limited to an item, a ride or a screen", which the key rule (.claude/refs/notes.md:11) allows for B. Measured by reading; the rule check is mine.
  - Conflict: Punchy Moves `free_camera` has default `b` (`parseKey("b")` in `punchymoves/client/emote/EmoteKeybindManager`, Punchy Moves 1.0.9b). Measured by reading. .claude/refs/issues.md:22 records that a clean first launch kept Punchy's four mappings on F7, V, B and C (the author's measurement, unverified). So B can be taken by both.
- `key.occultism.storage_remote`: `GLFW_KEY_N`. Context `StorageRemoteKeyConflictContext`: active when no GUI is open or the storage GUI is open. N is not on the rule's restricted list. Measured by reading. No other installed mod's N default was checked (section 10).
- Familiar keys `key.occultism.familiar.<id>`: `InputConstants.Type.KEYSYM.getOrCreate(-1)`, so no default key (unbound). Measured by reading.
- Pack `config/defaultoptions/keybindings.txt`: no line sets `key.keyboard.b` or `key.keyboard.n` (Measured by grep).
- Tracker issue #1702 (closed 2026-09-17): "Satchel, Ender Satchel and Storage Remote keybinds do not work when the item is in the first hotbar slot". The version is not stated in the title. Claimed.

## 6. Dependencies and side

Required and optional (from the jar's `mods.toml`; the Modrinth version lists six of them):

| Mod | Declared (`mods.toml`) | Installed | In range | Own requirements and side |
|---|---|---|---|---|
| Forge | mandatory `[47,)` | Forge 47.4.28 | yes | n/a |
| Curios API | mandatory `[5.2.0-beta.1,)` | 5.14.1 (`curios-forge-5.14.1+1.20.1.jar`) | yes, no downgrade needed | Curios is exact 5.14.1 (.claude/refs/notes.md:123) |
| GeckoLib | mandatory `[4.4,)` | 4.8.4, pinned (`pin = true`) | yes, no move past 4.8.4 needed | .claude/refs/notes.md:134 |
| Modonomicon | mandatory `[1.79.0,)` | not installed | the newest 1.20.1 Forge build, 1.79.3 (2026-01-11, SHA-1 `bf2254dfd0d92345b7c7ed9082afb3e6b542ac2a`), would be in range | Forge `[47,)` mandatory; JEI and Patchouli optional; no Mixins (the two mixin configs list 0 mixins); no `clientSideOnly`; side both. Measured by reading. |
| SmartBrainLib | mandatory `[1.11,)` | not installed | the only 1.20.1 Forge build, 1.15 (2024-08-23, SHA-1 `366e0f0c7ca746fee327392d3569b31aefd34b5a`), would be in range | Forge `[47.1.28,)` and Minecraft `[1.20.1,)` mandatory; no Mixins; no `clientSideOnly`; side both. Measured by reading. |
| JEI | optional `[15.2.0.0,)` | 15.56.0.205 | yes | n/a |
| EMI | optional `[1.1.3+1.20.1,)` | 1.1.24+1.20.1 | yes (inference: version compare) | n/a |
| Almost Unified | optional `[0.5.0,)` | 0.11.0 | yes | not in the Modrinth version's list |
| Theurgy | optional `[1.23.4,)` | not installed (a separate candidate, the 1.20.1 build 1.31.0 of 2026-11-09 per candidates.md) | not in range | Modrinth lists it as optional |
| per_viam_invenire | optional `[0.1.57,)` | not installed | not in range | the jar ships `data/per_viam_invenire/tags/entity_types` |

Measured: the mod's own `mods.toml` (above), the Modrinth version's dependency list (Curios, SmartBrainLib, Modonomicon, GeckoLib required; Theurgy and JEI optional), and the installed metafiles in `mods/`.

Side: `both`. The jar has no `clientSideOnly` and every dependency entry is `side = "BOTH"`. The jar has client code (the key mappings, the Third Eye renderer and GeckoLib models), and the server has the rituals and spirits. Modrinth: `client_side` required, `server_side` required. Measured.

Mixins: none in the 1.158.0 jar. No `*.mixins.json`, and no class refers to `org/spongepowered/asm/mixin` (Measured). Access transformer: `META-INF/accesstransformer.cfg`, 14 lines, widening vanilla members (for example `ItemEntity.age`, `ItemRenderer.fillRect`, `ModelPart`, `Item.craftingRemainingItem`). Measured. The access transformers of the installed mods were not compared (section 10).

## 7. Conflicts with the installed mods

Same function (installed mods, Claimed by summary unless marked):
- Iron's Spells 'n Spellbooks 3.16.4: summon spells (`SummonVex`, `SummonHorse`, `SummonPolarBear`, `SummonSwords`, `SummonEnderChest`, plus summoned weapon entities) in the source of tag `v1.20.1-3.16.3` (the nearest tag; candidates.md). No ritual file was found. Measured by file names. Overlap: summoning only (inference).
- Botania 456: "An innovative natural magic themed tech mod" (Modrinth summary, Claimed). Overlap with the magic category (inference).
- Applied Energistics 2: "AE2: A popular automation and storage mod" (Claimed). Overlap: storage and item automation with the Storage Controller and the spirits (inference).
- Mekanism: "High-tech machinery, powerful energy generation, fancy gadgets and more" (Claimed). Overlap: machine automation (inference).
- Options the installed mods already ship for these functions: not read (section 10).

Mixin scan (Measured with `.claude/refs/comparisons/magic-systems/scripts/`):
- `mixin_scan.py` on `occultism-1.20.1-1.158.0.jar`: 0 rows (the jar has no Mixins).
- `mixin_overlap.py` against `installed-mixins.tsv`: no output (0 candidate rows, so no hard conflict and no shared method).
- Installed index: 188 jars in `installed/`; `installed-mixins.tsv` holds 10,992 rows from 147 jars (the other 41 carry no Mixins).
- Hard conflicts: 0. Hard conflict = the same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method (.claude/refs/comparisons/index.md:11).
- Modonomicon 1.79.3 and SmartBrainLib 1.15 (the two libraries Occultism needs): 0 Mixins each. Their Mixin scan rows: 0. Hard conflicts: 0.

Installed Mixins that target Occultism classes (6 rows, 3 Mixins, all in AllTheLeaks 1.1.6, `alltheleaks.mixins.json`: `"required": false`, plugin `ATLMixinPlugin`):
- `MinerSpiritItemMixin`: `WrapMethod` on `MinerSpiritItem.initCapabilities`. No `@CompatibleHashes`. Measured.
- `OccultismCapabilitiesMixin`: `Inject` at TAIL of `OccultismCapabilities.onPlayerClone`. No `@CompatibleHashes`. Measured.
- `SoulGemItemMixin`: `WrapOperation` on the `ItemStack.getOrCreateTag()` call inside `SoulGemItem.getDescriptionId` and `appendHoverText` (`atl$preventCreatingTag`). It carries `@CompatibleHashes(values=[1629780409, -1460291271], method=["getDescriptionId","appendHoverText"])`. Measured with javap.
  - The two methods exist in 1.158.0 with the same call (`SoulGemItem.java` lines 160 and 169). Measured by reading.
  - The Java source tree of 1.158.0 equals 1.157.0 (`diff -rq` of `src/main/java` between the two tags: 0 differing files). Measured.
  - AllTheLeaks' `ATLMixinAdjuster` logs "Method Hash ... calculated" and "cancelled due to not matching hash: Actual ..., Expected ...". So a mismatch cancels that mixin method, it does not crash. Measured (strings of the class). Inference: the cancel is the effect.
  - Whether the hashes match the 1.158.0 bytecode was not tested. The hasher is `dev.uncandango.alltheleaks.utils.MethodNodeHasher.hash` (FNV over opcodes, operands and label indices, 562 lines of javap). It was not ported and not run (the jar is not run). Inference: the mixin applies only if the hash matches, which is unknown. A port of the hasher would decide it.
- Hard conflicts among these: none (they are not `Redirect`, `ModifyConstant` or `Overwrite` on a method that Occultism's jar hooks; the jar has no Mixins).

Dependency-based conflicts: none found beyond the table in section 6 (Curios and GeckoLib both in range). Access transformers: not compared with the installed mods.

Rendering and dimensions:
- Shaders, Oculus, Embeddium, Sodium, Iris: the source has no reference to them (grep, Measured). The Third Eye shader is a vanilla post-process effect loaded through `GameRenderer.loadEffect`, unless `disableDemonsDreamShaders` is true. Whether an Oculus shader pack keeps it: not tested (unverified). .claude/refs/issues.md:196 concerns Botania and is not about Occultism.
- Distant Horizons: no reference in the source (grep). Its world generation is features only (section 4). Not tested (.claude/refs/issues.md:205 is unverified for generators).
- Dimensions: no dimension is added (no dimension file in the jar). The worldgen biome list is in section 4.
- GeckoLib: 16 GeckoLib geo JSON files under `assets/occultism/geo/` (Measured). The render path under a shader pack was not tested.

Key conflicts: see section 5 (B with Punchy Moves `free_camera` and with the rule of .claude/refs/notes.md:11).

## 8. Issues

Negative points, cited (tracker: https://github.com/klikli-dev/occultism/issues; the titles and dates are as read on 2026-12-02; the versions are as stated in each report):

- Compatibility:
  - #1621 (open, bug): freezes the server when an entity wormhole is used with Sable sublevels (1.21.1 report, Occultism 1.215.0). Sable is not installed. Also reported: wormholes on sublevels do not work, and rituals cannot sacrifice entities on a sublevel. Claimed (issue text).
- Conflicting: no issue names another mod on 1.20.1 in the titles read.
- Bugs (closed, first page of 25 of 789, read by title; version as stated):
  - #1670 "Memory Leak because of the hanging ClientLevel instances" (opened 2026-07-09, closed 2026-07-31 via PR #1674). Reported on Occultism 1.223.0 with Minecraft 1.21.1. The reporter says each stale level holds 30 to 52 MB. Claimed.
  - #1695 "Shattered Soul Shards store the whole entity NBT" (closed 2026-09-15). Reported on 26.1.2 / 1.249. It causes lag in AE2 storage. The 1.158.0 tree has no `LootEventHandler.handleCapturing` (grep, Measured). Not a 1.20.1 report.
  - #1706 "Soul Gem Can't Save Mob's ArmorItems or HandItems" (closed 2026-09-28). Version not read. The soul gem is the item that AllTheLeaks' SoulGemItemMixin wraps (section 7).
  - #1702 "Satchel, Ender Satchel and Storage Remote keybinds do not work when the item is in the first hotbar slot" (closed 2026-09-17). Version not read. Relevant to the N and B keys (section 5).
  - #1737 crash with the Dimensional Battlefield (closed 2026-11-05). The feature is not in 1.158.0 (section 4).
  - #1741 "Divination Rod particle crash" (closed 2026-11-12). #1681 "Crash when activating rituals of possession" (closed 2026-08-10). Versions not read.
  - #1719 "Entity Wormhole can pull spectators if previously linked" (closed 2026-10-27). #1753 "Invisible items in sacrificial bowls" (closed 2026-11-29). Versions not read.
- Bugs (open, the 5 open issues): #1621 (section above).
- Heavy:
  - #1670 (closed) as above: memory.
  - #1752 "[Suggestion] Improve Dimensional Battlefield Efficiency" (open, enhancement, 2026-11-25). The feature is not in 1.158.0. Claimed.
- Complicated: none in the titles read.
- Game balance: none in the titles read.
- Other open items: #1662 (satchel dye slot, enhancement), #1622 (unimplemented features discussion).

Mixin-level issues of the installed AllTheLeaks mixins on this class: none reported in the tracker (not searched).

## 9. Checks

Func ✓ · Future ~ (the 1.20.1 line has one release in 2026 and one commit after it; no 1.20.1 roadmap found; the author's main line is 26.x) · DL MR+CF ✓ · Build ✓ (jar, `mods.toml`, libraries read, sha1 matched; not run in game) · Conf ✓ (188 installed jars, 147 with Mixins: 0 hard conflicts; 3 AllTheLeaks mixins on Occultism classes, one with hashes whose match is unknown)

## 10. Not checked

- Game: nothing run. Loading, worldgen, Distant Horizons, shaders (Oculus, Iris), Embeddium and the hardcore features are unverified.
- GitHub API: refused for this repository in this session (`gh api`: "GitHub access to this repository is not enabled for this session", HTTP 403; the unauthenticated API also returns 403). Used instead: `git clone --depth 1` (tags `release/v1.20.1-1.158.0` and `release/v1.20.1-1.157.0`, branches `version/1.20.1` with depth 40 and the default branch), `git ls-remote`, and WebFetch of the issue pages (the page's own view, not the API). Reviews: no CurseForge or Modrinth review data was read.
- Issues: titles and the cited fields only. Of 789 closed bugs, the first 25 were read. The bodies of #1670, #1695 and #1621 were read through WebFetch.
- AllTheLeaks hash: `MethodNodeHasher` was not ported or run (javap 562 lines), so the match of the two hashes with the 1.158.0 methods is unknown.
- Not read: the ring and familiar-summon code in full, the `DimensionalMineshaftBlockEntity` body beyond lines 214 to 257, the `Items` config section, the lifesteal recipient, the 16 geo models, Demon's Dream and the Third Eye shader files, the access transformers of the installed mods.
- Installed options: the config of Iron's Spells, Botania, AE2 and Mekanism was not read, so the "options the installed mods already ship" for the same function are not listed.
- Keys: only Punchy Moves was checked for B and N defaults among the installed mods. The other installed mods' defaults were not scanned.
- Dependencies: the optional Patchouli link of Modonomicon (`[1.20.1-80-FORGE,)`) and Patchouli's installed version were not compared. Theurgy is a separate candidate and was not profiled.
- No `packwiz` or git write command was run. No installed mod was changed. The profile is the only file written in the repository.

Open questions for the researcher: (1) whether to port `MethodNodeHasher` to test the SoulGemItemMixin hashes (the result decides whether that AllTheLeaks mixin applies to 1.158.0); (2) the Backpack key B, which the key rule does not allow as a default without an item limit (the choice of a key is the user's).
