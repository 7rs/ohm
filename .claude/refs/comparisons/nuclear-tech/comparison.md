# HBM's Nuclear Tech Modernized (topic: nuclear-tech)

Question: add HBM's Nuclear Tech Modernized (Modrinth `hbms-nuclear-tech-modernized`, repository `Raptor324/HBM-Modernized`) to ohm (Minecraft 1.20.1, Forge 47.4.28)? Compared with the other HBM ports and rewrites, nuclear, radiation and reactor mods on Forge 1.20.1, and with "no mod".

Research date: 2026-12-01. Nothing was run in the game or on a server. Evidence labels: Measured (counts, dates, hashes, API values), Measured by reading (jar entries, mods.toml, mixin targets, source lines, tag and config JSON), Claimed (an author or a page statement; CurseForge figures come from a WebFetch summary of the page), inference (reasoned, not checked).

Decision: pending (user).

## Result

Recommendation: hold. Do not add now.

- Packwiz can only take the Modrinth 0.2.1-alpha build (2026-08-09) under the pack's source rule. The newer 0.3.0-beta.2 (GitHub, 2026-11-28) is on neither Modrinth nor CurseForge (Measured: Modrinth version list; CurseForge files page, WebFetch, 2026-12-01).
- The mod is pre-alpha by its own page ("DO NOT use it in your important worlds") and has 27 open issues opened 2026-11-26 to 2026-11-29, two of them about radiation and world changes (#248, #246).
- Its radiation duplicates the radiation system of the installed Mekanism (Measured by reading the Mekanism jar). Its reactor blocks overlap Mekanism Generators (function only).
- Its nukes remove and convert terrain (Measured by reading) and its ores and dud nukes generate in every overworld biome (Measured by reading the worldgen JSON). This needs a test in a scratch world before any shared pack takes it.
- No Mixin hard conflict with the 189 jars scanned (0 for every HBM build and the Space addon).
- Fit with the hardcore aim: the radiation and nuke content fits the theme. The pre-alpha stability and the duplicate radiation do not fit yet (inference).
- Category if added: Concepts/Mechanics for the Modrinth 0.2.1 build (no dimension; 3 biomes). Main Feature only with the GitHub 0.3.0 line plus the Space-Modernized addon (11 dimensions), and that would overlap Ad Astra (inference).

## Candidates

| Candidate | Source, last release, downloads | Forge 1.20.1 | Side (Measured by reading the mods.toml) | Required dependencies | Function, method, category |
| --- | --- | --- | --- | --- | --- |
| HBM's Nuclear Tech Modernized 0.2.1-alpha (candidate) | Modrinth: 2026-08-09, file 26,986 downloads, project 97,495 total, 105 followers. CurseForge: same file, 41.3K, total 124,059 (Claimed, WebFetch). 45 MB | Yes: `hbm_m`, forge `[47.3.31,)`, minecraft `[1.20.1]` | both (no `clientSideOnly`; Modrinth `client_and_server`) | Architectury `[9.2.14,)` (embedded, Jar-in-Jar; installed 9.2.14). Create `[6.0.8,6.1.0)` optional (installed 6.0.8). JEI and Cloth Config optional on Modrinth; no Cloth Config import in the source | Radiation, nukes, industry, ores and structures. Own Mixins: 7 handler rows (Inject, ModifyVariable), no Redirect, no ModifyConstant, no Overwrite. Data-driven worldgen and recipes. No dimension. Category: Concepts/Mechanics |
| HBM NTM 0.3.0-beta.2 (same project, GitHub only) | GitHub release 2026-11-28 (beta.1 2026-11-25), "Public Beta Test Build". Forge jar 83.9 MB, 29 asset downloads | Yes: `hbm_m`, forge `[47.3.31,)`, minecraft `[1.20.1]` | both (no `clientSideOnly`) | Architectury `[9.2.14,)` embedded. Create `[6.0.0,6.1.0)` optional | Adds RBMK, satellites, a Soyuz pipeline, a radiation config as data (`data/hbm_m/ntm_radiation/config.json`), Sable, Distant Horizons and Create integration. 65 own handler rows with 7 Redirects, 0 Overwrite, 0 ModifyConstant. Not on Modrinth or CurseForge |
| Space-Modernized 0.1.0-beta.2 (addon of 0.3.0, GitHub only) | same release, 51 MB | Yes: `space_m` | both | `hbm_m [0.3.0-beta,)`, Architectury | 11 dimensions with Kerbal names (Dres, Duna, Eve, Ike, Laythe, Minmus, Moho, Mun, Orbit, Tekto, Thatmo), 31 biomes, 419 configured features, 15 Mixin rows, 0 hard. Overlaps Ad Astra (planets). Category: Main Feature if added |
| HBM NTM Rebirth (CurseForge only) | 4 beta files; latest 0.5.0beta, 2026-09-07; 11.2K downloads (Claimed, WebFetch). No Modrinth listing found | Claimed yes (page says 1.20.1 Forge port) | not read: the jar was not downloaded (the CurseForge download was refused by the permission check; no workaround used) | none listed on the page (Claimed) | Not read. Listed for completeness |
| HBM's Nuclear Tech 1.20.1 Port (Masala37), `1.0.33-1.20.1-port-alpha` | Modrinth 2026-09-14, 50.5 MB, 2,732 total downloads (project); 1,816 for this file | Yes: modId `hbm`, forge `[47,)`, minecraft `[1.20.1,1.21)` | both (Modrinth) | JEI optional | 1,020 blockstates, 3,206 item models, 585 recipes, 40 structure sets, 3 biomes, no mixin config. Same modId `hbm` as the other HBM ports (they cannot be installed together). Category: Concepts/Mechanics |
| HBM's Nuclear Tech - Muddy Edition 2.0.0-alpha | Modrinth 2025-11-23, 5.9 MB, 12,894 total | Yes: modId `hbm`, forge `[47.4.0,)` | both | GeckoLib `[4.7.2,)` required; JEI optional | 114 blockstates, 144 recipes, no mixin config. The project page says "47.4.9 and up is incompatible" (Claimed); the pack runs 47.4.28. Not a fit |
| HBM-NTM high-edition 0.4.10-beta | Modrinth 2025-11-02, 25.6 MB, 16,079 total | Yes: modId `hbm` | both (Modrinth) | none listed | 48 blockstates, 744 item models; machines testable in Creative only; radiation not ported (page, Claimed); its mixin list is empty. Partial port, not a fit |
| Nuclear Science 0.9.4 (not an HBM port) | Modrinth 2026-11-04, 6.3 MB, 248,285 total | Yes: modId `nuclearscience`, 25 Forge 1.20.1 versions | both | Electrodynamics `[1.0.11,)` and Voltaic `[1.0.10,)`, both required and not installed | Fission and fusion reactor cores, fission control rods, radioisotope generator, nuclear boiler, gas centrifuge, radioactive air. 51 blockstates, no mixin. Overlaps Mekanism Generators' fission. Category: Concepts/Mechanics. Brings two libraries |
| Radiach 1.04.0 (radiation survival) | Modrinth 2025-07-14, 2.5 MB, 6,751 total | Yes: modId `radiach` | both (Measured by reading mods.toml) | GeckoLib `[0,)` (any version; installed 4.8.4 likely satisfies it, inference) | 13 blockstates, 51 item models, no mixin. Survival, not nuclear tech. Overlaps Mekanism's radiation |
| HBM's NTM Community Edition (`ntm-ce`) and Hamster Reloaded | Modrinth 102,025 and 9,050 total | No: newest Modrinth builds are 2.6.1.0 and 1.6.3, both for 1.12.2. A web search found CE pages for 1.12.2 only (Claimed) | - | - | Excluded (no 1.20.1 Forge build) |
| No mod | - | - | - | - | Installed Mekanism already has radiation (below). Installed Mekanism Generators has fission reactors. Nukes are not in the pack |

Other nuclear and radiation mods were found by Modrinth search and not read: Radiated Infection 1.5.4 (2025-02-26, worldgen radiation), Create Nuclear Radiation, Create: Nuclear Shell, Nuclear Bomb Bay, Mekanism Nuclear Weapons & Explosives, Nuclear Boiler, Nuclear Winter, The Desolator. They are not in the table.

Installed mods that cover the same ground (Measured by reading the installed jars):
- Mekanism 10.4.16.80: radiation service (`META-INF/services/mekanism.api.radiation.IRadiationManager`), radiation gas attribute, `radiation` damage type, advancements `radiation_poisoning`, `environmental_radiation`, `personal_radiation`, a Geiger counter and a Dosimeter, a radiation shielding module.
- Mekanism Generators 10.4.16.80: fission reactor casing, port, fuel assembly, logic adapter (blockstates).

## Content of the candidate (Measured: file counts with `scripts/count_ns.ps1`, not registrations)

| Item | 0.2.1-alpha (Modrinth) | 0.3.0-beta.2 (GitHub) | Space-Modernized 0.1.0-beta.2 |
| --- | --- | --- | --- |
| Blockstates | 974 | 1,365 | 382 |
| Item models | 3,409 | 5,493 | 2,092 |
| Recipes | 1,026 | 7,294 | 3,615 |
| Advancements | 553 (2 top-level, 551 recipe unlocks) | 2,746 | 1 |
| Structures (NBT) and structure sets | 25 NBT, 20 sets | 101 NBT, 56 sets | 2 NBT, 11 sets |
| Configured features | 29 | 68 | 419 |
| Biome modifiers | 25 | 13 | 1 |
| Biomes | 3 (crater) | 4 | 31 |
| Dimensions | 0 | 0 | 11 |

Source counts (0.2.1 sources, Measured by reading): 814 `registerBlock` calls, about 1,900 item registrations (loops over the ingot and powder enums), about 70 entity registrations, 127 and 66 matching lines in the block-entity and menu registries (grep counts). Lang keys: 1,965 item, 959 block, 178 fluid, 5 entity (0.2.1).

Worldgen (Measured by reading the JSON):
- All 24 ore and resource features target `#minecraft:is_overworld` at `underground_ores`. Uranium: 6 per chunk, Y -64 to -20. Lead: 20 per chunk, Y -64 to 10.
- Bomb generation (`mine_ap`, `dud_conventional`, `dud_salted`, `dud_nuke`) targets every overworld biome at `surface_structures`.
- 20 structure sets with `random_spread` spacing 16 to 128. The underground cluster sets (spacing 16, separation 4) target every overworld biome. The naval mine targets ocean biomes.
- 0.3.0 adds a worldgen biome modifier set (`add_ntm_terrain`, `add_hbm_strata`, `add_spawns`, `spawn_pigeon`, `spawn_plastic_bag`, and more).

Vanilla data (Measured by reading `data/minecraft`, 0.2.1): HBM blocks are added to `mineable/*`, `needs_iron_tool`, `needs_stone_tool` and `beacon_base_blocks`; 3 HBM damage types are added to `is_explosion` (`nuclear_blast`, `blast`, `bang`); 28 to `bypasses_armor` (including `radiation`); one music disc. No file has `"replace": true`. Three recipes and three advancements sit in the `minecraft` namespace (`fallout` recipes).

Radiation (Measured by reading): chunk-based radiation (`com/hbm_m/radiation`, `ChunkRadiationManager`, handlers), `LivingEntityRadiationMixin` (injects `LivingEntity.tick`), command `/hbm_m rad`, advancements `radiation_200` and `radiation_1000`. The effects listed on the Modrinth page (blindness, confusion, weakness, hunger, poison, death; block mutation to dead grass) are Claimed; the effect code was not read.

Explosions (Measured by reading): `ExplosionNukeRayBatched` sets blocks to air (line 259), `ExplosionNukeGeneric` sets them to dirt (line 156). The condition that gates them was not read.

Reactors (Measured by blockstate names, 0.2.1): `machine_reactor`, `machine_reactor_small`, fusion components. No fission block by name. 0.3.0 adds an RBMK (crane keys).

Size class (inference): 0.2.1 is a large content mod with no dimension, so Concepts/Mechanics. The 0.3.0 line with the Space addon is a Main Feature.

## Release, cadence, downloads and issues

- Modrinth (Measured): 8 versions, all `alpha`, all Forge 1.20.1. Dates: 0.0.4 2025-08-01, 0.0.5 2025-08-12, 0.0.6 2025-09-02, 0.1.0 2025-10-14, 0.1.1 2025-12-04, 0.1.2 2026-03-04, 0.2.0 2026-06-11, 0.2.1 2026-08-09. Gaps: 11, 21, 42, 51, 90, 99 and 59 days. About 53 days per release on average. The last Modrinth release is 114 days old.
- GitHub (Measured): 11 releases, the newest five marked prerelease. v0.3.0-beta.1 (2026-11-25) and v0.3.0-beta.2 (2026-11-28) are "Public Beta Test Build"s with a Forge and a NeoForge jar, and the Space-Modernized addon. The repository was created 2025-06-10, last pushed 2026-11-29, 60 stars, 28 open items (27 issues and 1 pull request) on 2026-12-01.
- Open issues (Measured: titles, dates and comment counts from the GitHub API; contents not read, so the reports are Claimed). All 27 were opened 2026-11-26 to 2026-11-29. The ones that matter here:
  - #248 "Radiation poisoning is constant" (2026-11-29).
  - #246 "fallout turns water into trinidite and terracotta" (2026-11-29).
  - #241 "mines hover above the ground"; #244 "the silo structure has multiple issues"; #251 "doors spawn broken in hbm structures".
  - #220 "Game crashes while trying to save crate content" (2026-11-26).
  - #226 "zombies burning in the rain" (2 comments); #249 "b93 energy pistol mod is missing" (2 comments).
  - Texture and model issues (#217, #223, #233, #234, #236, #237, #243) and feature requests (#231, #232, #235, #242).
  - Crash and softlock issues closed on 2026-11-28 (#211, #213, #214 "Game crashes when the RBMK explodes", #218, #227), the day of beta.2.
- Full list: `data/github_open_issues.tsv`. Releases: `data/github_releases.tsv`.
- Modrinth page (Claimed): "Compatibility: not tested with most mods, conflicts are possible."

## Mixin and tag checks against the installed jars

Method (Measured by reading): `scripts/mixin_scan.ts` reads the Mixin configs and the annotations of every class they list, in each jar and its JarJar nested jars. It scanned 189 jars: the 182 in the played instance, the 5 metafile jars the instance lacks (Ad Astra, Botarium, Caelus API, Resourceful Lib, Terramity; SHA-512 matches the metafiles), and the candidates. Hard conflict = Redirect or ModifyConstant on the same call, or Overwrite on a method another mod hooks. The candidate's named methods were also mapped to SRG names through its refmap for the Overwrite check. Limits: the scan says nothing about behavior, registries or worldgen; installed mods' SRG-named handlers (566 rows) are compared by name only; 0.3.0 has a mixin plugin (`HbmMixinConfigPlugin`) that can disable mixins, so its counts are an upper bound.

- 0.2.1: 7 own rows (CreeperMixin, LivingEntityRadiationMixin, ItemRenderer template preview, GameRendererMixin, LightTextureMixin x3) and 10 from the nested Architectury 9.2.14. Redirect 0, ModifyConstant 0, Overwrite 0. Hard conflicts: 0. Shared plain injects: 58 counts (Oculus 3, VanillaBackport 5, Platform 3, ModernFix 2, Ad Astra 2, and others). Overwrite by installed mods on the candidate's SRG methods: none. BadOptimizations overwrites several `LivingEntity` methods, none of them the candidate's `tick` (m_8119_). `data/mixin_hard_scan.txt`.
- The nested Architectury 9.2.14 is the same version as the installed one. Forge's JarJar selection should load one copy (inference, not run).
- 0.3.0 (beta.2): 65 own rows, 7 of them Redirect: `LevelChunk.setBlockState` (the `onRemove` call), `LevelChunk.clearAllBlockEntities`, `ChunkMap.processUnloads` (the `saveChunkIfNeeded` call), two in `LevelRenderer.renderSky`, Embeddium `EmbeddiumWorldRenderer.isBlockEntityRendererVisible`, Sodium `SodiumWorldRenderer.renderBlockEntities` (the `getRenderBoundingBox` call). Hard conflicts: 0. Four same-method pairs with a different call (three on `LevelChunk.setBlockState` beside Harium (lithium mixins) and Solix (Starlight mixin), one on `renderBlockEntities` beside Oculus). Not hard by the definition, not run. `data/mixin_hard_scan_0.3.0-beta.2.txt`.
- Space-Modernized: 15 rows, no Redirect, Overwrite or ModifyConstant. 7 shared hooks (Aether 4, Ad Astra 1, the 0.3.0 jar 1, Wither: Reincarnated 1). Hard conflicts: 0.
- Alternatives: Masala port, Muddy, high-edition, Nuclear Science and Radiach have no active mixin config. Hard conflicts: 0 (nothing to scan).
- Tags (Measured by reading the `forge`, `c` and `minecraft` tag JSON of all 189 jars; `data/tag_overlap.tsv`, `data/tag_overlap_0.3.0-beta.2.tsv`). The candidate's items join these tags that already hold items of other mods:
  - `forge:ingots/lead`, `forge:ores/lead`: Mekanism, Superb Warfare (0.3.0 also `storage_blocks/lead`: Mekanism).
  - `forge:ingots/steel`: Mekanism, Superb Warfare, Ad Astra.
  - `forge:ingots/uranium`, `forge:ores/uranium`, `forge:storage_blocks/uranium`: Mekanism.
  - `forge:ores/fluorite`: Mekanism.
  - `forge:ingots/tungsten`, `forge:ores/tungsten`: Superb Warfare.
  - `forge:ingots/desh` (0.3.0 also `storage_blocks/desh`): Ad Astra.
  - `forge:ingots` (generic): Create Crafts & Additions, Iron's Spells, Clanging Howl, L2 Complements (0.3.0 list).
  - Vanilla tags (`beacon_base_blocks`, `mineable/*`): Botania, Mekanism, Aether, and others. Additive, not a conflict.
  - Almost Unified and Almost Unify Everything merge these tags. Their preferred-item choice was not read, so the effect on lead, steel and uranium is inference.
- Worldgen overlap (Measured by feature names): Mekanism has `ore_uranium_buried`, `ore_uranium_small`, `ore_lead_normal`, `ore_fluorite_normal`. Both mods would put uranium and lead ores in the overworld.

## Conflicts and overlaps with the named mods

- Mekanism, radiation: two radiation systems would run side by side (Measured: both jars have their own radiation; inference: both tick the player; not run).
- Mekanism Generators, fission: HBM's reactors are `machine_reactor` and fusion parts. No fission block by name. Function overlap only.
- Mekanism, ores and tags: see the tag and worldgen lists above (Measured).
- Almost Unified, Almost Unify Everything: the lead, steel, uranium, tungsten, fluorite and desh tags (Measured). Effect not read.
- Ad Astra: steel and desh tags (Measured). HBM `ore_bedrock_oil` (Y -64 to -63) and Ad Astra's oil (both oil content; no shared item; inference).
- Create: optional in both HBM lines (7 source files import `com.simibubi`; 0.3.0 hooks `Contraption`). 0 hard. Untested.
- Applied Energistics 2: no reference in the 0.2.1 source (grep: 0 files). Not checked in 0.3.0.
- Superb Warfare and TaCZ: no reference in the 0.2.1 source (grep: 0 files). HBM nukes remove terrain (Measured) and add 3 damage types to `minecraft:is_explosion` (Measured): the effect on Superb Warfare's `explosion_destroy` and on TaCZ damage is not read. 0.3.0 has two TaCZ-named classes (names not read).
- Distant Horizons and Turbo for DH: 0.2.1 has no DH code (grep: 0 files); 0.3.0 has DH compat classes (`com/hbm_m/compat/dh`, `client/compat/dh`; Measured by names). Turbo draws terrain from noise, so HBM's structures and ores may not appear in the LODs (inference). Untested.
- Oculus and Embeddium: 0.2.1 hooks GameRenderer, LightTexture (3), ModelBlockRenderer, ItemRenderer, and the player skin on the client. 0.3.0 adds Iris `ShadowRenderer` (3 rows) and the Embeddium and Sodium Redirects above. Untested.
- L2 Hostility and Improved Mobs: no reference in the HBM source (grep: 0 files). The HBM mobs get their scaling by default (inference).
- Structure Layout Optimizer: 20 jigsaw structures and 24 template pools (0.2.1), 56 structure sets (0.3.0). Keep `deduplicateShuffledTemplatePoolElementList` off (existing rule; inference from the counts).
- Superb Warfare, TaCZ, AE2, Botania, Ad Astra, Create, JEI: HBM's 0.2.1 source has JEI compat (23 files under `mezz.jei.api`, optional by design) and Create compat (7 files). The others have no reference.

## Keys (0.2.1 source, Measured by reading; the key rule is in `.claude/refs/notes.md`)

- `key.hbm_m.open_config`: Alt + 0 (`KeyModifier.ALT`, `GLFW_KEY_0`, UNIVERSAL context). It opens the HBM config screen when no screen is open. The key rule says "no number key", so this one is flagged. Unbinding an Alt combination goes in `config/defaultoptions/extra/options.txt` as a Key Binding Patch line, not in `keybindings.txt` (the rule in `.claude/refs/notes.md`).
- `key.hbm_m.power_armor_dash` V, `power_armor_vats` C, `power_armor_thermal` X: the dash and VATS consumers check that FSB power armor is worn (`ModPowerArmorItem.hasFSBArmor`), so the item limit holds. The thermal consumer was not read in full. `consumeClick()` runs even without armor.
- `key.hbm_m.multi_detonator_open` R: a KeyMapping (consumed in `onClientPostTick`) and a raw `InputEvent.Key` listener on `GLFW_KEY_R` (`MultiDetonatorKeyInputHandler`). The raw listener is not cancelled, opens the detonator GUI when a `MultiDetonatorItem` is in the main or off hand and no screen is open. A `keybindings.txt` unbind removes the KeyMapping only, so the raw listener cannot be unbound by files. With a gun in the main hand and a detonator in the off hand, R can open the GUI and reload the gun (inference, not run).
- 0.3.0 lang (first 12 entries read) adds `copy_tool_alt`, `copy_tool_ctrl` and `rbmk_crane_*` keys; more may exist. Their defaults were not read (no source in the release, no `javap` on this machine).

## Settings the candidate needs, and where they would live

- 0.2.1: nothing is required to run. The config classes exist (23 in `config`), their file names and defaults were not read. Nothing is shipped.
- 0.3.0: the radiation tuning is data in the jar (`data/hbm_m/ntm_radiation/config.json`: half-life 120 s, diffusivity 10, `world_rad_effects` true, fog chance 20). Changing it needs a data-pack channel; the pack has none (`.claude/refs/notes.md`).
- Keys, if the user wants Alt+0 unbound: `config/defaultoptions/extra/options.txt` (Key Binding Patch line). The R raw listener needs a mod change, not a file.
- Structure Layout Optimizer: keep `deduplicateShuffledTemplatePoolElementList` off (existing rule).
- Libraries: none new for 0.2.1 or 0.3.0. Architectury 9.2.14 and Create 6.0.8 are installed and in range. If Nuclear Science were added instead: Electrodynamics `[1.0.11,)` and Voltaic `[1.0.10,)` (not installed).

## Not checked

- Nothing ran in the game or on a dedicated server. The side is taken from the mods.toml and the Modrinth tag. The client imports in non-client classes (`ModConfigKeybindHandler`, `RadawayEffect`, `ExplosionEffectStandard`) were not tested for dedicated-server loading.
- Radiation and nuke behavior, block mutation, performance, ore density in play, and the nuke gate condition.
- 0.3.0 and Space-Modernized: binary only; key defaults, the mixin plugin's conditions, the meaning of the `ChunkMap.processUnloads` and `LevelChunk.setBlockState` redirects (they touch chunk saving and block removal), and the TaCZ and Sable classes were not read.
- HBM NTM Rebirth: the CurseForge download was refused by the permission check. Its numbers are from a WebFetch summary (Claimed).
- CurseForge numbers for the candidate and the search results are from WebFetch summaries, not raw data. One web search for the CE build (1.12.2 only, Claimed).
- Almost Unified's config and preferred items; Mekanism's radiation effects; Superb Warfare and TaCZ explosion handling; Distant Horizons generation; Oculus with the candidate.
- Issue contents (only titles, dates and comment counts were read).
- Nuclear Science's Electrodynamics and Voltaic and their size; Radiach's GeckoLib range against the installed 4.8.4.
- Modrinth search: the nuclear and radiation searches were filtered to Forge 1.20.1; the HBM search had no version filter.
- Installed mods' SRG-named mixins were not mapped (566 rows compared by name).

## Files

- `.claude/refs/comparisons/nuclear-tech/comparison.md` (this file)
- `.claude/refs/comparisons/nuclear-tech/scripts/mixin_scan.ts` (Mixin scan and compare: `bun run mixin_scan.ts scan <rows.tsv> <jars...>`, `compare <rows.tsv> <jar name> <out.txt>`)
- `.claude/refs/comparisons/nuclear-tech/scripts/tag_overlap.ts` (tag overlap; candidate name in env `CAND`)
- `.claude/refs/comparisons/nuclear-tech/scripts/count_ns.ps1` (file counts per asset and data namespace)
- `.claude/refs/comparisons/nuclear-tech/data/mixin_hard_scan.txt`, `mixin_hard_scan_0.3.0-beta.2.txt`, `mixin_hard_scan_space_m-0.1.0-beta.2.txt`, and five `mixin_hard_scan_<alternative>.txt`
- `.claude/refs/comparisons/nuclear-tech/data/tag_overlap.tsv`, `tag_overlap_0.3.0-beta.2.tsv`, `content_counts.txt`, `github_open_issues.tsv`, `github_releases.tsv`
