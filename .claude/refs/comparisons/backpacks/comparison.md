# Backpacks: Traveler's Backpack, Sophisticated Backpacks, or neither

Decision 2026-12-01 (user): Sophisticated Backpacks with Sophisticated Core added; Traveler's Backpack not taken.

Research date: 2026-12-01. Nothing was run in the game. Result is provisional: one discovery round on Modrinth plus CurseForge lookups by name (see Coverage). Evidence labels: Measured (counts, dates, hashes, API data), Measured by reading (jar contents, mixin targets, config source, key codes), Claimed (author text), inference (reasoned, not checked).

## Question

The user asked (translated from Japanese): which is better, Traveler's Backpack or Sophisticated Backpacks, or neither? The pack (Forge 47.4.28, Minecraft 1.20.1, 176 mod metafiles) has no backpack and no storage mod today (read `.claude/refs/list.md`; Curios API 5.14.1, Mouse Tweaks, InvMove, EMI, JEI, AE2, Mekanism, Create 6.0.8, GraveStone Mod, Touhou Little Maid are installed). `.claude/refs/comparisons/index.md` has no row on backpacks, and `.claude/refs/notes.md` and `.claude/refs/issues.md` hold no backpack entry.

## Result

- Hold. Nothing is added until the user decides the direction (backpack at all or not).
- If a backpack is wanted: Sophisticated Backpacks 3.26.22.2264 (with Sophisticated Core 1.5.42.2509, a second mod) is the better fit on evidence: 0 mixin overlap with the installed jars, a far larger upgrade set (about 45 upgrades against about 15), a higher capacity ceiling (120 slots plus stack upgrades against 99), a battery (FE) upgrade, built-in sorting, and no passive potion buffs. Its costs are the extra library, very frequent releases (12 from 2026-10-06 to 2026-11-22) and four open reports (#1829, #1824, #1811, #1734; only #1824 is tagged 1.20.1; see Known issues).
- Traveler's Backpack 1.20.1-9.1.59 is the pick if the user wants one jar and an adventure kit: sleeping bags, two fluid tanks, tool slots, 40-odd themed backpacks and its own Curios `back` slot. Its passive "backpack abilities" (night vision, fire resistance, regeneration and strength for the dragon backpack and so on) are on by default and may not fit a hardcore pack.
- Neither is a valid answer: it keeps carrying capacity scarce, adds no library and no mixin risk. Inventory is then vanilla plus shulker boxes (27 slots each) and whatever AE2 and Mekanism ship (inference: portable storage items of those mods were not read from the jars).
- Do not install both: they are two systems for one job, both open on B, and both give mobs backpacks.

The user has not approved anything.

## Candidates (Forge 1.20.1 builds)

Downloads: Modrinth total (Measured, API 2026-12-01); CurseForge total over all versions and loaders (Measured, CFWidget). "Last" is the newest Forge 1.20.1 file on Modrinth.

| Candidate | Source, version | Downloads (Modrinth / CF) | Last release | Side | Required deps (not installed unless noted) |
| --- | --- | --- | --- | --- | --- |
| Traveler's Backpack | Modrinth `travelersbackpack`, 1.20.1-9.1.59 (CF has the same file, same minute) | 22.29 M / 58.63 M | 2026-11-29 | both | none (Forge 46+, Minecraft 1.20). Optional: Curios (installed), JEI, EMI, Comforts, Polymorph |
| Sophisticated Backpacks | Modrinth `sophisticated-backpacks`, 1.20.1-3.26.22.2264 (CF same day, 1.5 minutes earlier) | 21.54 M / 259.95 M | 2026-11-22 | both | Sophisticated Core 1.5.39 or newer (Modrinth `sophisticated-core` 1.5.42.2509, 2026-11-29, 21.10 M; not installed). Optional: Curios, JEI (installed) |
| No mod | Vanilla shulker boxes, ender chest, AE2 and Mekanism portable items | n/a | n/a | n/a | none |
| Backpacked (MrCrayfish) | CurseForge only (`backpacked`, no Modrinth project under that slug), backpacked-forge-1.20.1-3.0.9, jar not read | n/a / 36.19 M | 2026-04-03 | not read | not read (Framework by the same author is probable: inference) |
| L2 Backpack | Modrinth `l2backpack` 2.6.0 | 0.147 M | 2026-05-24 | both | L2 Library 2.5.0 or newer (2.5.7 installed). Optional: Curios, L2 Complements (installed), Mouse Tweaks (installed) |
| Packed Up (Backpacks) | Modrinth `packed-up-backpacks` 1.1.2 | 0.426 M | 2026-11-01 | both | SuperMartijn642's Core Lib (not installed), Config Lib (installed) |
| Reliable Backpacks | Modrinth `reliable-backpacks` 1.8.3 | 0.052 M | 2026-06-17 | not listed (Modrinth: unknown) | none listed (Cloth Config optional, installed) |
| Nyf's Wearable Backpacks | Modrinth `nyfs-wearable-backpacks` 1.1.1 | 0.062 M | 2025-04-26 | both | none listed |
| yyz's Backpack | Modrinth `yyzs-backpack` 0.0.11 (beta) | 0.355 M | 2026-10-26 | both | none listed |
| Modular Backpacks | Modrinth `modular-backpacks` 0.1.10 | 0.023 M | 2026-07-31 | both | none listed |

Others read as Modrinth metadata only (rows in `products.csv`): Beans Backpacks (legacy, 2024-06), Useful Backpacks (2024-07), Kelka's Backpacks (2025-06), Bag of Holding (2024-03), Upgradable Backpack (2023-09), Saturn's Backpacks (2023-09), Semi's Backpacks (2025-02), RPG Backpacks (2025-07), Arda's Backpack (2026-01, 1.8 k downloads), Ender Pouch (2025-05), Advanced Shulkerboxes (2023-08), Sleeping Bags (2024-10). More Backpack Upgrades is a Sophisticated Backpacks add-on for Refined Storage (not installed): out of scope.

## What each does (Measured by reading: jars, lang files and config source)

| Point | Traveler's Backpack 9.1.59 | Sophisticated Backpacks 3.26.22 with Core 1.5.42 |
| --- | --- | --- |
| Tiers and capacity (config defaults) | Leather 27 slots, 2 upgrade, 2 tool; Iron 45/3/3; Gold 63/4/4; Diamond 81/5/5; Netherite 99/6/6 (tier upgrade through a smithing template). Tank value 1000 per tier | Leather 27 slots, 1 upgrade; Copper 45/1; Iron 54/2; Gold 81/3; Diamond 108/5; Netherite 120/7. Stack upgrades multiply stack size |
| Look | About 40 themed backpacks (block and mob themes) plus dyeing | Colourable, one model per tier |
| Upgrades | Tanks, crafting, anvil, stonecutter, furnace, smoker, blast furnace, jukebox, pickup, magnet, void, feeding, refill, lantern (about 15, plus the blank and four tier-template items; the lang list was read only in part) | About 45: pickup, filter, magnet, feeding, compacting, void, restock, deposit, refill (each with an advanced form), inception, everlasting, smelting, smoking, blasting (plus auto forms), crafting, stonecutter, anvil, smithing, alchemy, jukebox, stack, battery (FE), tank, pump, XP pump, tool swapper, mob catcher, survival infinity |
| Fluids | Tanks Upgrade: 2 tanks, hose for tool slot | Tank Upgrade and Pump Upgrades |
| Energy | none seen | Battery Upgrade |
| Sleeping bag | Yes: 16 colours, placeable block, `quickSleepingBag` true, `enableSleepingBagSpawnPoint` false | None |
| Placeable | Yes (backpack block) | Yes (block with its own container) |
| Worn | Capability on the player; Curios `back` slot through `backSlotIntegration` (default true); its data file assigns the `back` slot to players | Right-click equip. `BackpackItem` overrides `getEquipmentSlot` (a CHEST constant is in the Curios renderer, so it probably takes the chest armor slot without a Curios back slot: inference). `data/curios/tags/items/back.json` lists all tiers for Curios |
| Sorting | A Sort key, unbound by default | Sophisticated Core sort (middle mouse in its screens) |
| Passive buffs | Backpack abilities on by default (`enableBackpackAbilities` true, `forceAbilityEnabled` true): bat night vision, magma cube fire resistance, squid water breathing, dragon regeneration and strength, quartz haste, fox jump boost (default list), plus cooldown abilities (cow, chicken, cake, melon, creeper) | None |
| Mob backpacks | `spawnEntitiesWithBackpack` true, chance 0.005, zombie, skeleton, enderman, wither skeleton, piglin; loot and Librarian trade on | `entityBackpackAdditions.chance` 0.01, loot on, `buffWithPotionEffects` true, `buffHealth` true, `equipWithArmor` true; `chestLootEnabled` true; mobs drop backpacks at 0.5 |
| Item safety | Backpack item `neverDespawn`, `fireResistant`, `explosionResistant`, `invulnerableBackpack`, `voidProtection` all true; `backpackDeathPlace` true (backpack placed where the player died) | Normal item rules |
| Penalty | `tooManyBackpacksSlowness` false (default) | `nerfs.tooManyBackpacksSlowness` false (default) |
| Other | `allowShulkerBoxes` false (shulker boxes cannot go inside) | `canBePlacedInContainerItems` false |

Which settings are off by default and needed to reach the purpose: none. Both mods work as shipped; no main feature is disabled by default.

## Keys against the pack's key rule (Measured by reading: KeyMapping constructor arguments from the jars; GLFW codes B 66, C 67, Z 90, X 88, [ 91, ] 93)

The rule (`.claude/refs/notes.md`, `.claude/refs/settings.md`): no function key except F5, no number key, R only for reload, and Z X C V G B Tab and left Alt only for keys limited to an item, a ride or a screen (wearing an item counts).

| Mod | Mapping | Default | Limit | Against the rule |
| --- | --- | --- | --- | --- |
| Traveler's Backpack | `key.travelersbackpack.inventory` (Open Backpack) | B | worn backpack | passes (item) |
| Traveler's Backpack | `key.travelersbackpack.cycle_tool` (swap tool, hose mode) | Z | worn backpack with tools | passes (item) |
| Traveler's Backpack | `sort`, `ability`, `toggle_upgrade_0` to `3` | unbound | | passes |
| Sophisticated Backpacks | `key.sophisticatedbackpacks.open_backpack` | B (own conflict context) | worn backpack | passes (item) |
| Sophisticated Backpacks | `inventory_interaction` | C (in game) | worn backpack with the upgrades | passes (item) |
| Sophisticated Backpacks | `toggle_upgrade_1`, `toggle_upgrade_2` | Alt+Z, Alt+X (Forge `KeyModifier.ALT`) | worn backpack | passes (item); `toggle_upgrade_3` to `5` and `tool_swap` unbound |
| Sophisticated Core | `sort` | middle mouse button, in its screens | screen | passes (screen) |
| Sophisticated Core | `transfer_to_storage`, `transfer_to_inventory` | [ and ] in container screens | screen | passes |

No candidate uses R, a function key or a number key. Clashes with keys kept by the pack are rebinds only (the user, 2026-11-26): B is also Mekanism feet mode, Immersive Aircraft rocket boost and Deeper and Darker soul elytra boost; Z is TACZ refit; C is Superb Warfare free-cam, Touhou Little Maid broom dismount and Cataclysm helmet ability; X is Superb Warfare interact and others. Whether Key Binding Patch treats Forge `KeyModifier` combinations like its own is not tested (inference: the Alt+Z and Alt+X defaults may behave differently from plain keys). If a key is unbound by the pack: a plain unbind goes in `config/defaultoptions/keybindings.txt`; a combination goes as a `key_` line in `config/defaultoptions/extra/options.txt`.

## Conflicts and overlaps with installed mods

Mixin scan (Measured by reading): mixin classes of the candidates against 176 jars in the Prism instance `ohm-1.0.0/minecraft/mods` (176 jars, the same count as `mods/*.pw.toml`; hashes not compared; 140 jars have mixins, 10,797 rows). Method names are compared as written, so Mojmap and SRG spellings of one method are not matched. Rule: hard conflict only for the same `@Redirect` or `@ModifyConstant` call, or `@Overwrite`.

| Jar | Mixin rows | Shared method with an installed mod | Hard conflicts |
| --- | --- | --- | --- |
| Traveler's Backpack 9.1.59 | 13 (Minecraft.pickBlock, Player.getFlyingSpeed, Entity isInWater, isInvulnerable, onBelowWorld, ignoreExplosion, ItemEntity setItem, tick, fireImmune) | 2 methods with plain injects of installed mods: `Minecraft.pickBlock`, `ItemEntity.tick` | 0 |
| Sophisticated Backpacks 3.26.22 | 2 (one invoker on `Mob`) | none | 0 |
| Sophisticated Core 1.5.42 | 9 (Allay, Parrot, `VanillaInventoryCodeHooks.isFull`, Create `AbstractContraptionEntity.remove`) | none | 0 |
| L2 Backpack, Reliable, Packed Up, yyz, Modular, Nyf | 25, 20, 3, 135, 34, 11 | 0 to 25 pairs each, all plain injects or wraps | 0 |

Hooks by yyz's Backpack (135 rows, redirects of `InventoryMenu` and `CraftingMenu.quickMoveStack`) and Modular Backpacks (34 rows, `CapeLayer.render`, `ItemInHandLayer.renderArmWithItem`) touch rendering and menus other mods hook too; no hard conflict, but both are young (beta and 0.1.x). A scan says nothing about behaviour, registries or save data.

Function overlaps, none a hard conflict:

- Curios API 5.14.1 (installed, pinned for Iron's Spells): Traveler's Backpack adds the `back` slot to the player through its own data file; the Curios jar has no player entity data, and which installed mod, if any, gives players a `back` slot was not checked. Sophisticated Backpacks lists its backpacks in `curios:back` and needs a slot from someone else (inference). The pack unbinds the Curios key (G), so a backpack in a Curios slot is opened through its own key.
- GraveStone Mod: it has no Curios code and hooks `LivingDropsEvent` (`.claude/refs/notes.md`). Traveler's Backpack's `backpackDeathPlace` (true) puts the backpack on the ground where the player died while GraveStone collects drops: which one gets the backpack was not read. Items in Curios slots and the grave were already `unverified` (`.claude/refs/issues.md`); a backpack in the `back` slot adds to that question.
- Create 6.0.8, AE2, Mekanism: Sophisticated Core has a Create mixin and exposes item, fluid and energy capabilities (inference: pipes and AE2 buses can reach placed backpacks). Core issue 524 (Tank Upgrade crashes with Mekanism) is closed 2026-11-06; the current Core (2026-11-29) is newer. Not run.
- Touhou Little Maid: maids have their own backpack items (a different system, no shared code seen; inference).
- Mouse Tweaks and InvMove: no overlap seen. Sophisticated Core's sort is a middle click; Mouse Tweaks uses wheel and drag.
- Hardcore balance: both give backpack-carrying mobs. Sophisticated Backpacks also buffs them (potion effects, health, armor), on top of L2Hostility and Improved Mobs scaling (installed); Traveler's Backpack does not buff them.

## Known issues, maintenance (Measured: GitHub search 2026-12-01; rate limit stopped further queries)

- Traveler's Backpack: 9.1.x releases about every 1 to 2 months (9.1.49 on 2026-01-10 to 9.1.59 on 2026-11-29, 11 releases). Most new reports are for NeoForge 26.x. Relevant: night vision blinking with shaders (#1546, closed 2026-07-14; the bat ability's night vision with shaders), Iris compatibility (#973, closed 2024), crash with Geometrically's Gravestones (#1480, open; a different gravestone mod), Oritech item pipes (#1498, open), Curios back slot ability bug (#1594, closed 2026-07-31), "Cannot equip backpack + game crashing" (#1647, closed 2026-11-26; Minecraft version not read), disabling upgrades does not disable the recipe (#1205, open).
- Sophisticated Backpacks and Core: 12 Backpacks releases from 3.26.9 (2026-10-06) to 3.26.22 (2026-11-22) (the Modrinth list lacks 3.26.10 and 3.26.16). Open: server crash after upgrading multiple backpacks (#1829, 2026-11-30), `[1.20.1]` diamond to netherite with a battery upgrade breaks the upgrade (#1824), inventory and upgrades temporarily disappear until relogging (#1811, 2026-11-05), jukebox upgrade does not stop game music (#1734). Closed recently: shift-click crafting stalls the server thread (#1827, closed 2026-11-24, after the 2026-11-22 release: not checked whether a release holds the fix), backpack and items lost when removing a Curios-equipped backpack with items in the 2x2 crafting grid (#1823), models without transparent rendering (#1825). Core: Tank Upgrade crash with Mekanism (#524), crash on load with Core 1.5.35 (#526). Core #533 (Controller refresh stalls the server with a Create packager) belongs to Sophisticated Storage, not installed.
- Traveler's Backpack: no open report on shaders, Oculus, Embeddium or Distant Horizons was found; the TACZ search found #1246 (creative mode bug, closed 2025-04-05, details not read). Sophisticated Backpacks: the searches for shader, Oculus, Embeddium, TACZ, Create, GraveStone and Touhou hit the GitHub rate limit and returned no result, so that tracker was not covered for the pack's stack. Sophisticated Core: the Oculus and Embeddium searches found only older closed reports of other topics. Nothing was run in the game.

## No mod

A config-only fix does not exist for "carry more". The pack has no backpack, so "no mod" means vanilla inventory (36 slots), shulker boxes and ender chests, plus what AE2 and Mekanism add. It keeps the hardcore constraint, costs no file and no risk; it leaves out sleeping bags, tanks and upgrades.

## Settings the pack would need (only if a mod is added)

Neither needs a setting to work. Optional, for a hardcore pack: Traveler's Backpack `enableBackpackAbilities` false and `spawnEntitiesWithBackpack` false (server config, per world: `defaultconfigs/`; the file name was not read); Sophisticated Backpacks `buffWithPotionEffects` and `buffHealth` false (same place), `nerfs.tooManyBackpacksSlowness` true. Common settings (loot, villager trade) live in `config/`. Key unbinds: see Keys. The user decides; nothing is shipped now.

## What the user must decide

1. A backpack at all, or neither.
2. If yes: Sophisticated Backpacks (more upgrades, sorting, bigger ceiling, second mod, high release churn) or Traveler's Backpack (one jar, sleeping bag, tanks, themed look, passive buffs on by default).
3. Whether to keep the mobs-with-backpacks and passive-buff settings.
4. Whether to read Backpacked's jar (CurseForge only) before ruling it out.

## Not checked

- Anything in the game: rendering with Oculus and Distant Horizons, Key Binding Patch with the Alt combinations, GraveStone and the back slot, Create, AE2 and Mekanism handlers.
- Backpacked (MrCrayfish) jar, dependencies and keys; CurseForge file lists beyond name lookups; Reliable, Packed Up, L2 Backpack, yyz, Modular and Wearable Backpacks were scanned for mixins and keys but not read for function beyond their pages.
- Server config file names and the `serverconfig` path of both mods; whether the 2026-11-22 Sophisticated Backpacks release holds the fix for #1827.
- Whether Iron's Spells or another installed mod assigns a Curios `back` slot to players.
- GitHub issue searches stopped at the API rate limit: Sophisticated Backpacks was not searched for shader, Oculus, Embeddium, TACZ, Create, GraveStone and Touhou (see Known issues).
- No page, jar or mixin scan was done for the 2025 and older mods in `products.csv` marked "metadata only".

## Files

`00_scope.md`, `products.csv`, `sources.md`, `coverage_report.md`, `data/` (candidate mixin rows, overlap table, key scan), `scripts/` (Modrinth and CurseForge queries; the mixin scanner used is `.claude/refs/comparisons/ultra-high-res-screenshot/scripts/mixin_scan.py` and `mixin_overlap.py`, run with `uv run --no-project python -I`).
