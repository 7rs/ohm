# Alchemistry: profile

Topic: magic-systems. Candidate: Alchemistry (slug `alchemistry`). Profiled 2026-12-02 (mod-profiler, Steps 2 and 3). Work folder (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/alchemistry/` (candidate jar, source clones, library jars, scripts). Data file of this profile: `.claude/refs/comparisons/magic-systems/alchemistry-tags.tsv` (50 rows, see Conflicts).

Load on Forge 1.20.1: yes, as the jar's `mods.toml` reads (`javafml`, `loaderVersion` `[47,)`, Minecraft `[1.20.1,1.21)`). Not a stopper. It needs two libraries that are not installed (ChemLib and AlchemyLib): each has a 1.20.1 Forge file that satisfies its range. Nothing was run in the game.

Evidence labels: Measured (counts, sizes, hashes, dates from files or platform data), Measured by reading (class bytes, recipe JSON, source code), Claimed (an author's or a listing's statement), inference.

## 1. Identity

- Name: Alchemistry (`displayName`), mod id `alchemistry`, version 2.3.4 (Measured by reading `mods.toml`).
- Kind: mod (Forge, tech). The jar calls it "a tech mod, inspired by the classic Minechem, that allows you to decompose items into their constituent elements, then recombine them" (Measured by reading `mods.toml`). The repository's About text: "MinecraftForge mod for 1.12.2+ inspired by minechem" (Claimed, WebFetch 2026-12-02).
- Modrinth: none. `api.modrinth.com/v2/project/alchemistry` returns 404 and a search for a 1.20.1 Alchemistry project finds none (Measured 2026-12-02).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/alchemistry (project id 293425, Measured, cfwidget mirror). Owner Dark_Arcana and author Timbroglio_Bat (Claimed, the CurseForge page via WebFetch). Jar author: DarkArcana.
- Repository: https://github.com/smashingmods/alchemistry. Default branch `1.20.1` (`git ls-remote --symref`, Measured). The GitHub API refused this repository in this session (HTTP 403, "GitHub access to this repository is not enabled for this session"), so the repository was read with git (`ls-remote`, shallow clones) and WebFetch.
- Required libraries (both `side = both`, see section 6):
  - ChemLib: https://www.curseforge.com/minecraft/mc-mods/chemlib (project id 340666), repository https://github.com/smashingmods/chemlib. No Modrinth project (404).
  - AlchemyLib: https://www.curseforge.com/minecraft/mc-mods/alchemylib (project id 293426), repository https://github.com/smashingmods/alchemylib (its `issueTrackerURL`). No Modrinth project (404).
- Official site: none found. The changelog points to a Discord server (https://discord.gg/4swu3fy). That is not a site or a wiki. Wiki: none; the repository page has no Wiki tab (WebFetch), and issue #375 "No wiki?" is open. Sites column: `-`.
- Not profiled, one line: Alchemistry Plus (CurseForge `alchemistry-plus`, id 1771784) is a one-author fork with the same mod id. The brief excludes it; it must not be installed beside Alchemistry.

## 2. Release

Newest 1.20.1 Forge file: version 2.3.4.

- File: `alchemistry-1.20.1-2.3.4.jar`, CurseForge file id 4770614, uploaded 2023-09-26T23:44:25Z, release type `release` (Measured, cfwidget). The CDN download is the same file: size 3,654,585 bytes, equal to the CurseForge `filesize`.
- Hashes (Measured on the downloaded file): sha1 `f0656d019a7254befb87e46bcae1dc0ce7acd173`, sha256 `fe993f8e0586a9c65209c230de21225991d9e91c5482a262ce80b3eab2eb02e1`, md5 `46e1caf3400d7cdb91a6c4671de68e7d`. Not compared with a CurseForge hash: the CurseForge API needs an `x-api-key` this session does not have, and cfwidget gives no hash.
- Loader and range (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`; dependencies `forge [47,)`, `minecraft [1.20.1,1.21)`, `chemlib [2.0.18,)`, `alchemylib [1.0.29,)`, all `mandatory = true`, `side = "BOTH"`. A Forge build for 1.20.1, not Fabric.
- Other 1.20.1 files on CurseForge (Measured): 2.3.3 (2023-07-20), 2.3.2 (2023-07-20), 2.3.1 (2023-07-19), 2.3.0 (2023-07-10). No 1.20.1 file has been uploaded after 2023-09-26.
- Newer files are NeoForge builds for 1.20.2 to 1.21.5 (2.4.1 to 2.4.9, uploaded 2026-06 to 2026-08, Measured). They are not 1.20.1 Forge files.

## 3. Downloads and future

- Downloads, counted 2026-12-02: CurseForge total 24,001,437 (file 4770614: 6,243,582; file 2.3.3: 569,720) (Measured, cfwidget mirror of the CurseForge counts). Modrinth: none.
- Last release (1.20.1): 2023-09-26.
- Last commit on the default branch `1.20.1`: 2023-09-26 18:42:01 -0500, "Update for release." (`9783449ac2276aba3dab6b1525342f0a85f025d5`, Measured, shallow clone). It matches the jar's `mod_version` and date. The `Last Updated` value for `docs/modlist.md` would be 2023-09-26 (inference from the rule in CLAUDE.md).
- Other branches (Measured, shallow clones): `1.21.5` 2026-06-13, `neoforge-port` 2026-06-03, `master` 2019-09-06. Tags: none.
- Issues: the Issues tab shows 48 and the Pull requests tab 11 (Claimed by the page, WebFetch; the API was not available). Issue list: section 8.
- Stated direction: none in the pages read. The README is not available (the raw README of the 1.20.1 branch returns 404, and the repository page showed no README text). Activity in 2026 is on the 1.21.x and NeoForge branches (Measured dates). Issue #361 "Why has development stalled for so long?" was closed on 2025-06-14 (WebFetch).

## 4. Function

What it does (Measured by reading the jar; the machine code is from the 1.20.1 source, which matches the jar's version and date, and the jar's config strings match the source comments):

- Dissolver: one input item or tag, decomposed into element items (ChemLib) in one or more groups.
- Combiner: several element items into one item (ChemLib compounds, or 77 vanilla items, for example `minecraft:apple` from sucrose and cellulose, `minecraft:nether_star` from mendelevium, titanium, lutetium and dysprosium).
- Compactor: one input item (with a count) into one result item; 262 recipes, dusts and vanilla items alike (for example 16 `chemlib:tin` into 1 `chemlib:tin_dust`; 1 `chemlib:cellulose` into 1 `minecraft:acacia_log`).
- Atomizer: a fluid into an element item. Liquifier: an item into a fluid.
- Fission controller (multiblock): one element into two items (117 recipes, each 1 input and 2 outputs of 1).
- Fusion controller (multiblock): two elements into one element (3,481 recipes).
- Reactor blocks (core, energy, input, output) form the fission and fusion multiblocks.
- Recipes are data in the jar: dissolver 1,403 files (696 of them under `forge:conditional`), combiner 394 (5 conditional), compactor 262, atomizer 39, liquifier 39, fission 117, fusion 3,481 (Measured).
- Element items come from ChemLib (735 item names, 385 recipes, 468 forge item tags).
- Energy: every machine uses Forge Energy (FE) through its energy handler (section 5). One class (`ReactorEnergyBlockEntity`) refers to the FE API interface by name.
- Category: tech, machines and multiblock reactors.

What it does not do (Measured by reading the jar's 201 classes, and the source): no mob, entity, death, difficulty or hardcore code; no world generation (no `worldgen` data); no key bindings (0 `KeyMapping` references in the three jars and in the source); no Mixins; no ore blocks (ChemLib has no `_ore` item).

Where the description and the source disagree:
- CurseForge text (Claimed): "all versions require JEI and some sort of power generation mod". The jar's `mods.toml` declares neither. The CurseForge dependency tab (WebFetch) lists JEI as optional and Modonomicon as optional, with AlchemyLib and ChemLib required (Claimed). The jar's JEI code is in client classes and in nested JEI transfer handlers only (section 6).
- The repository's About says 1.12.2 and later (Claimed); the 1.20.1 build is the one profiled.

## 5. Defaults

Common config, Forge type COMMON, file `config/alchemistry-common.toml` created at first launch (Measured by reading the source; the file is not shipped in `config/`). 23 keys: for each machine `energyCapacity`, `energyPerTick`, `ticksPerOperation`, plus `fluidCapacity` for the atomizer and the liquifier.

| Machine | energyCapacity | energyPerTick (FE) | ticksPerOperation | fluidCapacity | FE per operation, inference from code |
|---|---|---|---|---|---|
| Atomizer | 100000 | 50 | 50 | 16000 | 2,550 |
| Compactor | 100000 | 50 | 50 | - | 2,550 |
| Combiner | 100000 | 200 | 50 | - | 10,200 |
| Dissolver | 100000 | 100 | 50 | - | 5,100 |
| Liquifier | 100000 | 50 | 100 | 16000 | 5,050 |
| Fission | 100000 | 300 | 50 | - | 15,300 |
| Fusion | 100000 | 300 | 50 | - | 15,300 |

- The FE column is an inference: `processRecipe` extracts `energyPerTick` on every call, and it is called `ticksPerOperation + 1` times per operation (section 8, #362). Not run.
- The config defaults match the source comments (Measured, strings in `Config$Common.class`). Reactor defaults: 50 ticks in the source (fission and fusion). Issue #362 says the reactors default to 100; the 100 belongs to the liquifier in the code.
- Main feature on at first launch: yes. No setting turns the machines or recipes off. Machines are crafted from vanilla and ChemLib items (dissolver: iron ingot, magma block, piston, redstone; combiner: diamond, iron ingot, obsidian, piston, redstone; fission core: yttrium ingot and blaze rod; Measured in the recipe JSON).
- Patchouli guide book: its recipe (book and stone pressure plate) exists only when Patchouli is loaded (condition `forge:mod_loaded` `patchouli`, Measured).
- Default key bindings: none (no `KeyMapping` in the jar or the source). Nothing to check against the key rule in `.claude/refs/notes.md:11`.
- Shipped pack settings: none. The pack has no `alchemistry` file in `config/`, and `.claude/refs/settings.md` has no entry for it.

## 6. Dependencies and side

| Requirement | Installed? | In range? | Note |
|---|---|---|---|
| Forge `[47,)` | yes (pack loader 47.4.28) | yes | |
| Minecraft `[1.20.1,1.21)` | yes | yes | |
| chemlib `[2.0.18,)` | no | the 1.20.1 Forge file 2.0.19 satisfies it | CurseForge file 5128632, 2024-02-22, release, size 13,611,240 (= CurseForge size), sha1 `fe8feeed94c9cd7354c4a075ad81fc6f5e0a0d2c`, sha256 `57d2ffc0...37d36`. Needs Forge `[47,)` and Minecraft `[1.20,1.21)`. |
| alchemylib `[1.0.29,)` | no | the 1.20.1 Forge file 1.0.30 satisfies it | CurseForge file 5037781, 2024-01-16, release, size 101,349 (= CurseForge size), sha1 `7942a72f2df9f09aacd39aaa26803ebcc637ffb6`, sha256 `1bf4d28c70fb671c5b2ca72bfd12f74594db6319f67be7b50bb7bce5d11c4466`. Needs Forge `[47,)`, Minecraft `[1.20.1,1.21)`, chemlib `[1.20.1-2.0.17,)` (satisfied by 2.0.19). |
| JEI | yes, 15.56.0.205 (pinned, `.claude/refs/notes.md:31`) | not declared | Optional on CurseForge. The jar references 15 classes of JEI (`client/jei`, and the nested `TransferHandler` classes of `common/network/jei`). 22 JEI API references resolve in the installed jar (class level; 19 of 22 members in the class itself, 3 inherited from an interface, not walked). The build compiled against JEI 15.2.0.22 (`gradle.properties`). |
| Patchouli | yes, 85 (`Patchouli-1.20.1-85-FORGE.jar`) | not declared | No class reference. The book data and the recipe condition only. |
| Modonomicon | no | not declared | Optional on CurseForge. No reference in the jar (0 matches). |
| Power (Forge Energy) | the API is in Forge | not declared | See below. |

- Power: the machines take FE through the energy handler, and the reactor's energy block refers to `net/minecraftforge/energy/IEnergyStorage` (Measured by reading). The API is part of Forge, so no extra mod provides the API. A source of FE is needed. Installed jars that reference the FE API (class level, 13 jars): AE2, Botania, Create Crafts & Additions, Jade, Mekanism, Sophisticated Backpacks, Spartan Shields, Superb Warfare, Immersive Vehicles, Gravestone, Balm, Botarium and Sophisticated Core. Mekanism has an FE integration package (`mekanism/common/integration/energy/forgeenergy`); Superb Warfare's `BiogasGeneratorBlockEntity` refers to the FE API; Create Crafts & Additions has an electric motor and a modular accumulator that refer to it (Measured by class names). Which installed mod actually produces FE in this pack: not checked (inference; Mekanism Generators' output goes through Mekanism's own energy API, 23 class references).
- Side: `both`. `mods.toml` has no `clientSideOnly`. The jar has no `@OnlyIn` annotation. Its client code (the screens, registered in `FMLClientSetupEvent`, and the JEI classes) is separate. Inference: it runs on a dedicated server (not run).
- ChemLib: `both`. No `clientSideOnly`; 6 `@OnlyIn` annotations on its client classes (`ClientEventHandler`, `PeriodicTableScreen`, and others). AlchemyLib: `both`, no `@OnlyIn`.
- Curios and GeckoLib: none of the three jars depends on them, so the pins (`.claude/refs/notes.md:123`, `:134`) are not affected.
- Mixins: none in the three jars (0 `org/spongepowered` references, no mixin config).
- Keys: none in the three jars.

## 7. Conflicts with the installed mods

Mixins (hard conflicts):

- `mixin_scan.py` on the Alchemistry, ChemLib and AlchemyLib jars: 0 rows from 0 jars (none of the three has a Mixin). `mixin_overlap.py` against `installed-mixins.tsv`: 0 rows, so 0 hard conflicts (the same call with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method). The index holds 147 jars with Mixins, out of 188 installed jars.
- Files (work folder): `alchemistry/cand-mixins.tsv` (empty, header only), `alchemistry/overlap-alchemistry.md`.
- A Mixin scan says nothing about tags, recipes or registries. Those overlaps are below.

Same function among the installed mods: none is an element decomposition or recombination machine. Nearby by name only (class names, not recipes read): Mekanism's Chemical Dissolution Chamber and Chemical Crystallizer (chemical systems, a different process), and Mekanism Generators' Fission and Fusion Reactors (power generation; the names match, the function does not).

Options the installed mods already ship that overlap: none. No Alchemistry-related key in `config/` or `.claude/refs/settings.md`.

Item tag overlap (data: `.claude/refs/comparisons/magic-systems/alchemistry-tags.tsv`, Measured by reading the `forge` and `c` item tags of the 188 installed jars against the ChemLib tags):

- 50 rows, 38 tags, 42 of them with items. By installed mod: Mekanism 22 (21 with items: 9 dusts (copper, gold, iron, lead, lithium, osmium, sulfur, tin, uranium), 4 ingots, 4 nuggets and 4 storage blocks for lead, osmium, tin and uranium; 1 empty sawdust tag), Superb Warfare 9 (iron and tungsten powder, lead, silver and tungsten ingots, a copper plate, lead, silver and tungsten blocks), Create 6 (zinc ingot, nugget and block; copper, iron and gold sheets), Ice and Fire CE 4 (silver ingot in two namespaces, nugget and block), Create Crafts & Additions 1 (zinc sheet), Ad Astra 1 (iron plate), Spartan Shields 7 (empty tag files, no item).
- Effect: a recipe that reads one of these tags accepts the other mod's item too (tag semantics). This applies to Mekanism and Create recipes that read those tags. Inference, not run.
- Element duplicates: ChemLib gives each of tin, lead, osmium, uranium, zinc, silver, tungsten, aluminum, nickel and platinum an ingot, and Mekanism, Create and Superb Warfare give some of the same elements their own ingots. Two items of one element share a tag. Ores: no duplicate (ChemLib has no ore). Iron, gold and copper ingots are vanilla (ChemLib has dusts and plates for them, no ingots).

Dissolver tag inputs (Measured by reading the dissolver recipes):

- 728 tag-input recipes (728 distinct tags): 691 under `forge:conditional`, which load only when their tag is not empty, and 37 plain. 365 tags are filled (ChemLib or an installed jar); 363 stay off until a mod fills the tag.
- 69 tags have an installed filler other than ChemLib. Per mod (a tag can have several): Mekanism 32, Superb Warfare 12, Deeper and Darker 8, Create 8, Create Crafts & Additions 5, Botania 4, Ice and Fire CE 4, The Twilight Forest 3, Vanilla Backport 3, The Aether 2, Mowzie's Mobs 1, Ad Astra 1, AE2 1.
- Ore tags filled by installed mods (15 of 114 ore tags, 15 distinct): Deeper and Darker 8 (coal, copper, diamond, emerald, gold, iron, lapis, redstone; on sculk and gloomslate ores), Mekanism 4 (tin, lead, osmium, uranium ores), Superb Warfare 3 (galena for lead, silver, scheelite for tungsten), Create 1 (zinc ore); lead is filled by both Mekanism and Superb Warfare. The dissolver accepts those ore blocks. Yields (Measured): tin ore 32 tin elements, coal ore 8 graphite and 8 sulfur.

Almost Unified (installed 0.11.0): the pack's settings unify 47 materials on the tag patterns `ingots`, `nuggets`, `dusts`, `plates` and `storage_blocks` among others, with `modPriorities` `minecraft, kubejs, crafttweaker, create, thermal, immersiveengineering, mekanism` (`.claude/refs/settings.md:337`, Measured from the source of 1.20.1). ChemLib is not in that list. How Almost Unified chooses between ChemLib and another mod's item, and what it does to the dissolver's tag recipes: not checked (its jar was not read).

Recipe balance (the review claim "cheap duplication of ingots" from the brief):

- Not found: CurseForge shows no comments (WebFetch of the comments page); the GitHub issue page 1 has no such issue; a web search found no report of such an exploit.
- Checked (Measured by reading the recipe JSON): a graph of single-input recipes (dissolver with fixed outputs, combiner with one input type, compactor, smelting and blasting, shaped and shapeless crafting), 1,387 edges, searched for cycles through any ingot of up to 6 steps: 0 cycles with a gain. The tin chain balances: 1 ingot dissolves into 16 elements, 16 elements compact into 1 dust, and 1 dust smelts or blasts into 1 ingot (1:1). Nine nuggets give 9 elements, which is less than an ingot's 16.
- Not covered: the 525 multi-input combiner recipes, all 3,481 fusion recipes (two inputs, not in the graph), 183 dissolver recipes with probability groups, 343 dissolver recipes whose tag is not a ChemLib tag (filled by other mods, or by nothing), and the fission recipes (117, each one item into two items; no loop through them was searched).

Tick cost (Measured by reading the code; not profiled):

- Each machine block entity ticks on each server tick. Idle machines return early (the dissolver checks its input slot; the processing tick checks for a lock).
- While a machine holds an input and its recipe is unlocked, `updateRecipe` filters the whole cached recipe list of its type every tick (`RecipeRegistry.getRecipesByType` caches the list once per type): up to 1,403 dissolver recipes, 389 combiner recipes, and 3,481 fusion recipes (the fusion tick calls `updateRecipe` through `super.tick()`). Issue #344 reports 1.5 ms per tick used by AlchemyLib with about ten dissolvers (Claimed: the reporter's Spark profile on ATM9, no maintainer reply).
- Reactors: on the server, each tick calls `setMultiblockHandlers` and `isValidMultiblock`, which read every block of the reactor shape (`validateMultiblockShape`), even when idle. While ON, each reactor sends 50 particles per tick. Cost not measured.
- Operation length: each operation takes one tick more than `ticksPerOperation` (issue #362; the `processRecipe` branch agrees: it increments until the progress equals the maximum, then finishes on the next tick).

Other points of contact with the pack's mods:

- JEI 15.56.0.205 is the pinned version (`.claude/refs/notes.md:31`); Alchemistry's JEI references resolve in it (class level). Not run: the JEI categories and the open JEI crashes (section 8).
- Mekanism pipes: the 2.3.4 changelog says PR #327 fixes items pushed through Mekanism pipes into the combiner's inventory (Claimed, changelog). Mekanism is installed.
- Patchouli: installed; the Alchemistry book needs its book crafted (issue #363 reply, Claimed).
- Thermal: not installed. Its 16 recipe conditions (`mod_loaded thermal`) do not load in this pack (Measured by reading).

## 8. Issues

Negative points from the issue tracker (GitHub Issues page 1 of 13, 25 of 306 results, read by WebFetch on 2026-12-02; the titles and dates are as shown; the ones marked "title only" were not opened). The CurseForge page has no comments section.

Bugs:
- #362 "[Bug] Machine operation speed/ticks incorrect from config" (open, 2025-08-10, Forge 47.4.0): each operation takes one tick more than set; reactors described as defaulting to 100 ticks (the 2.3.4 source says 50). Claimed by the reporter, confirmed by reading `processRecipe`.
- #342 "Combiner Resets Recipe When Joining Server" (open, 2024-04-20, title only).
- #365 "Carpet dissolver recipe uses outdated tag ID" (open, 2026-01-02, title only).
- #357 "Cut Sandstone Slabs don't have a dissolver recipe" (open, 2024-12-29, title only).

Conflicting (with other mods, or with JEI):
- #359 "Crash when viewing Liquifier recipe in JEI (FluidStack.setAmount on empty stack)" (open, 2025-05-27; JEI 15.20.0.106, Forge 47.3.0, ATM9): the reporter suspects a Thermal syrup recipe; a user's KubeJS test on 2025-08-21 removed the crash. No maintainer reply. Thermal is not installed, and all 39 liquifier recipes take ChemLib inputs (Measured), so this may not reach this pack (inference).
- #350 "Game crashes upon opening liquefier recipies in JEI" (open, 2024-08-02, title only) and #366 "JEI Issue Between Sucrose and Liquifier" (open, 2026-02-11, title only).
- #363 "patchouli not working 1.20.1" (open, 2025-08-27): the book shows only after it is crafted (reply 2025-11-04, Claimed).

Heavy:
- #344 "TPS Performance issue caused by updateRecipe" (open, 2024-06-13): the reporter attributes 1.5 ms per tick to `updateRecipe` iterating the dissolver list (a LinkedList). No maintainer reply, no fix (Claimed; the code path is confirmed in section 7).

Complicated (the recipe lock and selection):
- #355 and #356 "Can't lock the recipe" (open, 2024-12-03), #371 "Recipes not locking" (open, 2026-06-14), #374 "Not able to select the recipe in the desired machines" (open, 2026-09-03). Titles only.

Game balance and requests:
- #364 "[Suggestion] Support for elemental fission recipes" (open, 2025-11-04), #360 "[Suggestion] Scalable reactors" (open, 2025-06-03), #353 "Recipe additions suggestion" (open, 2024-10-13), #352 "Glowstone and Quartz have no recipes, is this intentional?" (open, 2024-09-10). Titles only.
- Duplication: no issue or review on ingot duplication found (section 7).

Compatibility:
- #346 "Mod incompatible with neoforge" (open, 2024-06-22, title only). NeoForge only.
- #376 "[Feature Request] EMI support" (open, 2026-09-12, title only); #375 "No wiki?" (open, 2026-09-12, title only).

Closed: #361 "Why has development stalled for so long?" (closed 2025-06-14, title only); #354 "Update Addon for 21.1 at least (1.21.1)" (closed 2025-06-14, title only).

Counts: the Issues tab shows 48 open, 11 pull requests (Claimed, page).

## 9. Checks

Func ✓ · Future ~ (1.20.1 has no release or commit since 2023-09-26; the author's 1.21.5 and NeoForge branches are active in 2026) · DL ~ (CurseForge only: 24,001,437 total, no Modrinth project) · Build ✓ (the 1.20.1 jar read; its two required 1.20.1 libraries read; neither library is installed) · Conf ✓ (147 installed jars with Mixins in the index, out of 188; 0 hard conflicts; the three jars carry no Mixins)

## 10. Not checked

- The CurseForge file hash: the API needs an `x-api-key` this session lacks, and cfwidget gives no hash. Only the size matches.
- The GitHub API for `smashingmods` repositories was refused (403). Repository facts come from git reads, shallow clones and WebFetch. The issue list is page 1 only (25 of 306 results); the pull request list and the closed issues were not read; "48 open" is from the page navigation.
- The README was not read (the 1.20.1 raw README returns 404; the repository page shows no README text).
- Source and jar: behaviour is read from the 1.20.1 source (the latest commit, dated like the jar). The jar was not compared byte by byte: 18 data files in the source differ in bytes from the jar, and the jar holds 7,425 generated recipe files that the source does not contain. Recipe facts come from the jar; behaviour facts come from the source.
- No game run. Not measured: machine behaviour and energy flow, the JEI pages, the Patchouli book, Mekanism pipes, the FE supply in this pack (and whether Mekanism's FE integration is switched on by default), Almost Unified's choice between ChemLib and other items, tick costs.
- Loop search: the multi-input combiner recipes, all fusion recipes, the probability-group dissolver recipes, the dissolver recipes whose tag is not a ChemLib tag, and fission were not included (section 7).
- ChemLib and AlchemyLib: their source was read only at the 1.20.1 branch for the tick and item facts; their issue trackers and other branches were not read beyond dates. Their 1.20.1 hashes are not checked against a platform hash (section 6).
- Modonomicon and the power mod named in the CurseForge text: not installed; only the jar's lack of a reference was checked.
- Scripts (work folder, not in the repository): `alchemistry/scripts/analyze.py`, `recipes3.py`, `gain_loops.py`, `refs_check.py`, and the Mixin scripts from `.claude/refs/comparisons/magic-systems/scripts/`.
