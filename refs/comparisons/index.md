# Comparisons index

One-page summary of every comparison in `refs/comparisons/`. Read this first. Open a topic folder only when the evidence behind a result is needed. Install state was checked against `mods/`, `resourcepacks/` and `shaderpacks/` on 2026-11-25 (136 mod metafiles; 135 after Craftspeed was removed on 2026-11-26). Where the table here and a `comparison.md` differ, the later date wins; `refs/notes.md` holds the decisions made after each comparison.

## How to use

- Before adding, removing or replacing a mod, find its topic below. If a row covers the candidate, the comparison was done: do not redo it, and do not add the mod without the user's approval (see CLAUDE.md, Mod Addition).
- To learn which mods a comparison named, what became of each and which checks it made, read the table Candidates and checks. It answers that without opening `comparison.md`.
- A result is a recommendation plus the user's decision. Status says which one holds now.
- Every comparison is provisional: research dates are 2026-11-22 to 2026-11-25 and nothing was run in the game. Facts come from reading jars, zips, source and platform pages. Evidence levels used in the files: Measured (counts, dates, hashes), Measured by reading (mixin targets, config keys, zip contents), Claimed (an author's statement), inference (reasoned, not checked).
- A "hard conflict" in the mixin scans means two mods hook the same call with `@Redirect` or `@ModifyConstant`, or one uses `@Overwrite` on a method the other hooks. Two plain injects on the same method are shared, not a conflict. A scan says nothing about behavior, registries or world generation.

## Folder layout

Each topic is `refs/comparisons/<topic>/`.

| File | Content |
| --- | --- |
| `comparison.md` | The result. Always present |
| `candidates.md` | The candidates that passed the filter, "no mod", and the excluded ones with the reason. Only in a topic with 4 or more candidates (fan-out of 2026-12-02) |
| `profiles/<slug>.md` | One file per candidate from `mod-profiler`: the facts of that candidate, no comparison, in a fixed section order. Same topics as `candidates.md` |
| `00_scope.md` | Question, market, criteria, weights |
| `products.csv`, `measurements.csv` | Ledger of candidates and measured values |
| `sources.md`, `coverage_report.md` | Sources and what was not covered |
| `gh_issues.md`, `gh_raw_*.txt` | Third-party problem reports |
| `scripts/`, `data/` | Scripts that collected the data and the raw extracts |

Topics with `comparison.md` only: `create-flywheel`, `enum-values-memory`, `flywheel-shader-compat`, `mixin-library`, `pack-format-warning`, `tacz-scope-shaders`. A comparison made after `mod-researcher` became a three-step task (2026-12-01) holds `comparison.md` and, where the result needs them, `scripts/` and `data/`.

## Overview

| Topic | Date | Outcome | Status |
| --- | --- | --- | --- |
| [borderless-fullscreen](#borderless-fullscreen) | 11-23 | Cubes Without Borders | Added |
| [boss-bar](#boss-bar) | 11-23 | Enhanced Boss Bars | Added |
| [item-rendering](#item-rendering) | 11-23 | Fast Items yes, Fast Item Frames no | Decided |
| [igpu-culling](#igpu-culling) | 11-23 | Opticores not recommended | Pending, not added |
| [opengl-context](#opengl-context) | 11-23 | ThreatenGL not recommended | Pending, not added |
| [shader-packs](#shader-packs) | 11-23 | Complementary Reimagined, BSL, then Mellow, I Like Vanilla (removed 2026-12-01), Solas | Added |
| [tacz-scope-shaders](#tacz-scope-shaders) | 11-23 | No mod fixes it; TACZ 1.2.0-hotfix installed 2026-12-01, untested | Decided |
| [entity-model-support](#entity-model-support) | 11-23 | EMF, ETF, EntityModelShaderFix and six packs | Added |
| [create-flywheel](#create-flywheel) | 11-23 | Create 6.0.8 (brings Flywheel) | Added |
| [flywheel-shader-compat](#flywheel-shader-compat) | 11-23 | Iris & Oculus Flywheel Compat: never add | Rule stands |
| [experimental-warning](#experimental-warning) | 11-22 | Yeetus Experimentus | Added |
| [pack-format-warning](#pack-format-warning) | 11-23 | NoPackCompatCheck or No Resource Pack Warnings | Pending, not added |
| [resource-loading](#resource-loading) | 11-23 | Quick Pack | Added |
| [structure-locating](#structure-locating) | 11-23 | Async Locator | Added |
| [leaf-decay](#leaf-decay) | 11-23 | Leaves Be Gone | Added |
| [enum-values-memory](#enum-values-memory) | 11-23 | Redirected clashes with Harium | Pending, not added |
| [mixin-library](#mixin-library) | 11-23 | MixinBooster: do not add | Pending, not added |
| [movement-rollback](#movement-rollback) | 11-23 | NoRollback does little; use a game rule | Pending, not added |
| [japanese-localization](#japanese-localization) | 11-24 | jtrans plus Japanese Language Pack | Added |
| [content-additions](#content-additions) | 11-24 | 19 content mods | Mostly added |
| [superb-warfare](#superb-warfare) | 11-24 | Superb Warfare | Added |
| [vehicles](#vehicles) | 11-24 | Five added, Valkyrien Skies held | Decided |
| [iv-car-packs](#iv-car-packs) | 11-24 | Craftspeed plus GT CRAFT | GT CRAFT added; Craftspeed removed 11-26 |
| [mob-difficulty](#mob-difficulty) | 11-24 | Simple Enemy, Enhanced Celestials 2, Clanging Howl | Added |
| [difficulty-mods](#difficulty-mods) | 11-25 | L2Hostility, Cold Sweat, Cataclysm, No Mindless Shooting | Scaling added 11-26 (L2Hostility, Improved Mobs); rest pending |
| [ultra-high-res-screenshot](#ultra-high-res-screenshot) | 11-25 | HiResShot after a scratch-instance test; Forgeshot as fallback | Pending, not added |
| [debug-keybind](#debug-keybind) | 11-26 | Debug Keybind 5.0.0 pinned (9.1.1 needs BoxLib by hand) | Added 11-27 |
| [backpacks](#backpacks) | 12-01 | Sophisticated Backpacks with Sophisticated Core (the user, 12-01) | Added 12-01 |
| [audio-enhancement](#audio-enhancement) | 12-01 | AmbientSounds, Sound Physics Perfected, Audio Improvements, Presence Footsteps (the user, 12-01) | Added 12-01 |
| [gui-resource-packs](#gui-resource-packs) | 12-01 | JavaUI does nothing on 1.20.1; Unique Dark Refined (Lite) leaves most modded screens light | Not added (the user, 12-01) |
| [monster-girls-mobs](#monster-girls-mobs) | 12-01 | My Monster Girls: add only if broken Twilight Forest and skull textures and 10 mobs lost from Fresh Animations are accepted | Not added (the user, 12-01) |
| [space-exploration](#space-exploration) | 12-01 | Ad Astra: add with conditions (version, keys, Mekanism tag warning) | Added 12-01 (1.15.20, pinned) |
| [dimension-rpg](#dimension-rpg) | 12-01 | DivineRPG: hold (a second whole-world mod, frozen 1.20 branch, inventory-swap crash) | Not added (the user chose the other two, 12-01) |
| [terraria-bosses](#terraria-bosses) | 12-01 | Terramity: add with conditions (needs Caelus API, 7 keys, third gun system, no release since 2025-01) | Added 12-01 |
| [nuclear-tech](#nuclear-tech) | 12-01 | HBM's Nuclear Tech Modernized: hold (pre-alpha, duplicates Mekanism radiation, terrain-removing nukes) | Pending, not added |
| [bulk-storage](#bulk-storage) | 12-01 | Storage Drawers 12.15.1: hold until a scratch-world run; Functional Storage, Sophisticated Storage and Iron Chests not now | Added 12-01 (12.15.1, before the scratch-world run) |
| [model-gap-fix](#model-gap-fix) | 12-01 | Model Gap Fix 1.15: hold until an in-game seam and torch check | Pending, not added |
| [render-distance](#render-distance) | 12-01 | Farsight and Better FPS - Render Distance: recommend rejecting both (no effect here; hard conflict with Oculus); no mod | Pending, not added |
| [magic-systems](#magic-systems) | 12-02 | Occultism, Blood Magic, Goety: hold; Malum and Alchemistry: reject; no mod (keep) | Pending, not added |
| [healing-items](#healing-items) | 12-02 | Medical Remedies 1.3.0.0: recommend adding (instant heals of 8 to 20 HP, no injury system); Bandagez: hold; ShineaL's Bandages: reject; no mod | Pending, not added |

## Candidates and checks

One row per comparison: the mods it named, what became of each, and which checks it made. `records-checker` reads this table, so that it need not open `comparison.md`.

The checks are the ones CLAUDE.md asks for before a mod is added (Mod Addition, "Compare at least"), one column each:

| Column | Check | `✓` when |
| --- | --- | --- |
| Func | Function | the author's description and the jar or the source were both read |
| Future | Maintenance and direction | release dates and repository activity were measured |
| DL | Download counts | counts were measured; `MR` is Modrinth only, `MR+CF` is both platforms, no suffix is not recorded here |
| Build | Forge 1.20.1 build, required dependencies, side | read from the jar's `mods.toml` against the installed mods |
| Conf | Conflicts with installed mods | a Mixin hard-conflict scan ran against the installed jars; the number is how many jars, so mods added later were not scanned. For a resource pack, `files` is the overlap of file paths with the installed packs and jars |
| No mod | "No mod" as a candidate | it was listed and weighed |

- `~` is partly: the main candidate was checked and the others only from the platform listing, or only Claimed evidence exists, or the installed mods were compared by name and by reading two jars with no scan. `–` is not checked. The Gaps cell says which candidates and what.
- In Compared, the word in brackets is the outcome: `added`, `not added`, `held`, `rejected`, `pending` (the user has not decided) or `installed`. `listed only` means the comparison named the mod and did not read it: that candidate is not covered. An excluded mod carries its reason.
- Nothing was run in the game for any row. The topics that name a ledger (`products.csv`) hold more candidates than this table lists; the table lists the ones that were decided or read.
- The five runs of 2026-11-26 (see Interrupted runs) have no row: they wrote no `comparison.md`, so none of their candidates was compared.

| Topic | Compared | No mod | Func | Future | DL | Build | Conf | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [borderless-fullscreen](#borderless-fullscreen) | Cubes Without Borders (added); Fullscreen Tweaks, True Window (not added); excluded: Concentration (1.20.6 and newer), Windows Titlebar Delete (declared incompatible), Fullscreeno (other goal) | ✓ (Chloride's own mode, found late) | ~ | ✓ | ✓ MR | ~ | ~ | Only the jars of Cubes Without Borders and Chloride were read. Conf is by reading against Chloride, ThreatenGL, Ixeris and Embeddium, no scan. CurseForge-only borderless mods not crawled |
| [boss-bar](#boss-bar) | Enhanced Boss Bars (added); Refined Bossbars, Boss Bar Begone (not added); excluded as other goals: Mini Boss Boss Bars, EEEAB's Mobs custom bossbars, Minibossbars, Bossbar Expansion, Souls Combat HUD, VitalBar, Bossbar Timer, TabTPS | – | ~ | ✓ | ✓ MR | ~ | ~ | Only the jar of Enhanced Boss Bars was read, and not the default of `enhanced_boss_bars_enabled`. Its other-mod effect on bars is the author's word. Modrinth only |
| [item-rendering](#item-rendering) | Fast Items (added); Fast Item Frames (not added); excluded: drop mergers and cleaners, cosmetic item frame mods | – | ✓ | ✓ | ✓ MR | ✓ | ~ | The effect of both is a claim, not measured. Entity Culling and ImmediatelyFast compared by name; the Embeddium and Oculus paths untested. Repository code not read. Modrinth only |
| [igpu-culling](#igpu-culling) | Opticores (not added; pending, not recommended); excluded: Particle Core, Cull Leaves, SE LeafCulling, Create NoWheel; listed only: Optitritium, CLab, Accelerated Rendering (fork), Cullify, brute-force-rendering-culling, occlusion-culling-fix-sodium | ✓ (the installed Entity Culling, Chloride, Embeddium) | ✓ | ✓ | ✓ MR | ~ | ~ | Whether each Mixin target resolves on Forge 1.20.1 was not checked. The only effect evidence is the author's 1.21.1 table. Overlap by name, no scan. Modrinth only |
| [opengl-context](#opengl-context) | ThreatenGL (not added; pending, not recommended for the shared pack); ForceGL20 (not added); ForceGL2.0 remapped (listed only); excluded: Radiance, GLA, WATERMeDIA | – | ~ | ✓ | ✓ MR | ~ | ~ | ForceGL20 and ForceGL2.0 remapped from platform data only. Distant Horizons, shader packs and Colorwheel on a 4.6 context not checked. Conf by reading against Cubes Without Borders, Chloride and Ixeris, no scan. Modrinth only |
| [shader-packs](#shader-packs) | 106 packs scanned (`products.csv`), 54 ranked. Added: Complementary Reimagined, BSL (pinned 10.1), Mellow, Solas, I Like Vanilla (removed 2026-12-01). Ranked high, not added: Photon, Complementary Unbound (the same pack as Reimagined, one line differs), Bliss, Lumina, Glimmer, Pegasus, Rethinking Voxels, MakeUp. Not compared: Euphoria Patches (a mod project). Excluded: 51 that fail the feature gate, 13 outside the market filter, Reverie (needs Iris 1.8) | – | ✓ | ✓ | ✓ MR | ~ | ~ | Market: Modrinth, Iris tag, 1.20.1 tag, 100,000 downloads or more; CurseForge not crawled. The Iris version a pack needs is Claimed (about a dozen found). Visual quality and FPS not collected. Problem reports searched for 16 packs. Shader packs have no Mixin: Conf is the Colorwheel files and Oculus 1.8.0's feature classes |
| [tacz-scope-shaders](#tacz-scope-shaders) | No mod or config (no setting found); TACZ 1.2.0 and 1.2.0-hotfix (installed 2026-12-01, effect unknown); LR Tactical 0.4.4 (needed by TACZ 1.2.0; the pack pins 0.3.0); rejected: TaCZ:Accel, TACZ PIP (1.21.1 only), [TaCZ] Optimization (targets 1.1.8), CGC Compat: Shader (another gun mod), Shader Carry (Fabric, Carry On) | ✓ | ~ | ✓ | ~ | ~ | ~ | Evidence is third-party issue text (TACZ 662 and 755, Oculus 797) and Modrinth pages. Whether 1.2.0 clears the black band is unknown; the reporter's Distant Horizons version is unknown. CurseForge-only add-ons not enumerated |
| [entity-model-support](#entity-model-support) | Entity Model Features, Entity Texture Features, EntityModelShaderFix (added); Entity Sound Features (not added: not needed); six entity resource packs and Melody's Cute Girl Traders (added); excluded: OptiFine, MoreMcMeta, MoreMcMeta Emissive, Fresh Moves, Fresh Moves+, Fresh Animations Player Extension | – | ✓ | ✓ | ✓ MR | ~ | ~ | Requirements and effects are Claimed. Flerovium loses emissive textures (its issue 56, open). Pack overlap by file path, no jar scan. Modrinth only |
| [create-flywheel](#create-flywheel) | Create 6.0.8 (added; carries Flywheel 1.0.5); no mod, meaning remove Colorwheel and Colorwheel Patcher (offered, not chosen); standalone Flywheel (none for 1.20.1 Forge); Create: Nowheel (not needed); Iris & Oculus Flywheel Compat (excluded: Colorwheel declares it incompatible) | ✓ | ✓ | ✓ | ✓ MR | ✓ | ~ | The `mods.toml` of 89 installed jars was read for mentions and the Create tracker searched; Create's Mixin targets against the installed jars were not compared. Colorwheel's Flywheel backend with Embeddium, Flerovium and Oculus unverified |
| [flywheel-shader-compat](#flywheel-shader-compat) | Iris & Oculus Flywheel Compat (rejected: never add, Colorwheel declares it incompatible) | – | – | ✓ | ✓ MR | ~ | ✓ | The jar was not read. The incompatibility comes from the Modrinth dependency data of Colorwheel 1.3.2 and its `mods.toml` (`refs/notes.md`). Ocuwheel was checked on 2026-11-22 (`refs/notes.md`) |
| [experimental-warning](#experimental-warning) | Yeetus Experimentus (added); Experimental Settings Disabler, Hide Experimental Warning (needs Collective), Experimentalist (a different tool) (not added); excluded: Shutup Experimental Settings (no 1.20.1 build), No Worldgen Warning (log message only), DirectEntry (1.21.1), Fabric- and Quilt-only mods, DeclutterUI (NeoForge) | ✓ (Forge 47.4.28 has no config key for it) | ✓ | ✓ | ✓ MR+CF | ✓ | ~ | CurseForge per-file counters not used (`coverage_report.md`). Yeetus and Experimental Settings Disabler both hook `confirmWorldCreation`: never both. No scan |
| [pack-format-warning](#pack-format-warning) | NoPackCompatCheck, No Resource Pack Warnings (Forge port) (not added; pending); no mod, meaning `incompatibleResourcePacks` in `options.txt` (the shipped baseline); excluded: Version (an API pack) | ✓ | ✓ | ✓ | ✓ MR | ✓ | ~ | 0Pack2Reload also calls `isCompatible()`; compared by name, no scan. CurseForge not enumerated. The branch order of the vanilla "removed from incompatibility list" message was not verified |
| [resource-loading](#resource-loading) | Quick Pack (added); PackForge (not added; platform data only); 0Pack2Reload (installed); excluded: PAXI, ResourcePackCached, Lightload, RDPL, Resource Reload Guard, Hot-Reload Resource Packs forked | – | ~ | ✓ | ✓ MR | ~ | ~ | PackForge not read. The gain is the author's test only. ModernFix's texture stitching compared by name. Modrinth only |
| [structure-locating](#structure-locating) | Async Locator (added); BiomeSpy (not added; not read); excluded: Nature's Compass, Explorer's Compass, Structure Compass, Locate Fixer, Async Locator Refined | – | ~ | ✓ | ✓ MR | ~ | ~ | BiomeSpy not read. The effect is unmeasured and the 1.20.1 build is frozen at 2023-06. ModernFix `faster_structure_location` compared by name. Modrinth only |
| [leaf-decay](#leaf-decay) | Leaves Be Gone (added); Rapid Leaf Decay (not added; logic not read); Tree Harvester (not added; not collected); excluded: Cull Leaves, SE LeafCulling, Better Harvesting, FastLeafDecay, Falling Leaves, Passable Foliage, Leaf Me Alone, Better Foliage Renewed | – | ~ | ✓ | ✓ MR | ~ | ~ | Rapid Leaf Decay's logic and Tree Harvester were not read; modded leaves untested; no performance evidence for any. Modrinth only |
| [enum-values-memory](#enum-values-memory) | Redirected (not added; pending, clashes with Harium); Harium (installed) | – | ✓ | ✓ | ✓ MR | ✓ | ✓ (the two jars read against each other) | A config-only fix (Harium's `enum_values` group) not checked. The `@Redirect` type is inferred. Redirector (the original) not read; CurseForge not enumerated |
| [mixin-library](#mixin-library) | MixinBooster (not added; pending, do not add) | – | – | ✓ | ✓ MR | ~ | ~ | The jar was not read. Only the Modrinth dependency data of 72 installed Modrinth mods was checked; six CurseForge mods were not. No similar library enumerated |
| [movement-rollback](#movement-rollback) | NoRollback (not added; a game rule does its 1.20.1 part); Too Fast, Im Fast (not added; unread); excluded: MythicalAC, InvTools Inventory Rollback, PrismProtect, AquaGuard, Fiw Graves, Return by Death | ✓ (`/gamerule disableElytraMovementCheck true`) | ~ | ✓ | ✓ MR | ~ | ~ | Only NoRollback's jar was read. Which rollbacks the user means is open. Modrinth only |
| [japanese-localization](#japanese-localization) | jtrans 1.9.1, Japanese Language Pack V57 (added, both); AutoTranslation and its AI fork (not added; unverified, page and README only); single-mod and per-mod packs (not read); an own pack for the 251 leftover keys (not built) | ✓ (official `ja_jp` alone covers 61.3 %) | ✓ | ✓ | ✓ MR+CF | ~ | ~ | Coverage measured on 13,177 keys in the 91 jars of that day. jtrans's frame cost is unmeasured and its risk score is inference. A resource pack above jtrans wins per key. The catalogue part is from CurseForge pages |
| [content-additions](#content-additions) | Added: Waystones, 3D Skin Layers, Spawn Animations, Deeper and Darker, Mekanism, Mekanism Generators, Create Crafts & Additions, Applied Energistics 2, Botania, Touhou Little Maid, Iron's Spells 'n Spellbooks, Zombie Awareness, End Remastered, True Ending, Vanilla Backport, Almost Unified, Almost Unify Everything, TACZ-Sound Attracts Zombies, Superb Warfare. Not added: Wither Storm (advised against), Ars Nouveau, Ice and Fire (its Community Edition `iceandfire-ce` was added on 2026-11-26 on the user's word, `refs/notes.md`) | – | ~ | ✓ | ✓ | ✓ | ✓ 91 | Function is judged by overlap and reports, not by reading each jar through. Facts per project in `products.csv`, third-party reports in `gh_issues.md`. The scan covers the 91 jars of that day |
| [superb-warfare](#superb-warfare) | Superb Warfare (added, with Kotlin for Forge, Almost Unified and Almost Unify Everything) | – | ✓ | ✓ | ✓ MR | ✓ | ✓ 111 | One candidate. Its TaCZ links were checked against TACZ 1.1.8-hotfix2 and re-checked against 1.2.0-hotfix (`refs/notes.md`). Superb Warfare 0.8.9.2 crashes at launch on GeckoLib 4.8.5, so the pack pins 4.8.4 (`refs/issues.md`) |
| [vehicles](#vehicles) | Create: Steam 'n' Rails, Immersive Aircraft, Man of Many Planes, Small Ships, Immersive Vehicles (added); Valkyrien Skies 2.4.11 (held: not recommended, revisit at 2.5) | – | ✓ | ✓ | ✓ | ✓ | ✓ 118 | Third-party reports from GitHub (`gh_issues.md`). Open: Small Ships camera with Shoulder Surfing Reloaded (issue 54); the world-damage defaults of Immersive Aircraft and Small Ships were not read |
| [iv-car-packs](#iv-car-packs) | GT CRAFT and Official Content Pack V29 (its dependency) (added); Craftspeed (added 2026-11-24, removed 2026-11-26); Kaminari Motor Works (not added: abandoned since 2025-05, 176 MB); excluded: New Cars (on Immersive Vehicles' crash list), packs without a 1.20.1 build, fictional-brand and non-car packs, standalone car mods (Kuruma, Valiant Vehicles, Ultimate Car Mod, [ST]Drive, Automobility); not scanned: Sungradsk RP Cars 90's, Repair Car Pack, The Cars, Asphalt 8 Cars | – | ✓ | ✓ | – | ✓ | ~ | Downloads were not collected. Jars measured (vehicle definitions, recipes, icons). CurseForge enumerated from inventories and web searches, not crawled. The New Cars to BeautyDriveHome match is inference. No Mixin scan |
| [mob-difficulty](#mob-difficulty) | Added: Simple Enemy, TaCZ Combined Arms, Enhanced Celestials 2 (Core, Default Lunar Events, Shader Support), Clanging Howl, Guard Villagers (Zombie Awareness was installed). Held: Champions Unofficial, In Control!. Not added: TaCZ NPCs, Enhanced Celestials 1. Excluded: Project TaCZ (abandoned). The other candidates are light records in `products.csv` | – | ~ | ✓ | ✓ | ✓ | ~ | 9 of the 31 listed candidates were read in depth. CurseForge by three web searches only. TaCZ class references were checked against TACZ 1.1.8-hotfix2; TACZ 1.2.0-hotfix is installed since 2026-12-01 and Combined Arms was re-checked (`refs/notes.md`). No in-game behavior |
| [difficulty-mods](#difficulty-mods) | 121 jars read (`products.csv`), 17 finalists. Added: L2Hostility (with L2 Library and L2 Complements), Improved Mobs (with TenshiLib); L_Ender's Cataclysm and Mowzie's Mobs were added on 2026-11-26 on the user's word (`refs/notes.md`). Pending: Cold Sweat 2.4.5, Thirst Was Reclaimed 3.0.5, Homeostatic, No Mindless Shooting 2.3.0, TaCZ Bleeding (the user tries it first), Legendary Monsters, Mutant Monsters and Illager Invasion (alternatives). Not added: Block Factory's Bosses (overwrite pair with AllTheLeaks), First Aid (not wanted unless asked). Excluded: Custom Entity Attributes, Mob AI Tweaks, Mebahel's mods, Eldritch End (no Forge `mods.toml`); Advent of Ascension and DivineRPG (total conversions, not downloaded; DivineRPG was read later in dimension-rpg) | ✓ (turn up the settings of installed mods) | ✓ | ✓ | ✓ | ✓ | ✓ 135 | A sample, not exhaustive: three discovery rounds and the last still found new mods. CurseForge-only mods (Infernal Mobs, Eldritch Mobs) not read. How hard any mod makes the game was not measured. The scan covers 135 jars |
| [ultra-high-res-screenshot](#ultra-high-res-screenshot) | HiResShot (not added; pending, the pick after a scratch-instance test); Forgeshot (not added; the fallback); Power Screenshot, Pixelshot, BigShot, Picture Mode, Snapmatica (not added); RenderScale (installed on 2026-11-26, after this comparison) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 136 | No image, GPU memory or frame time was observed. GPU limits unknown. CurseForge not crawled (Snapmatica's CurseForge count not checked). Nobody reported HiResShot with Oculus or Distant Horizons. The scan came before RenderScale |
| [debug-keybind](#debug-keybind) | Debug Keybind 5.0.0 (added, pinned); Debug Keybind 9.1.1 (not added: built for 1.20.2, needs BoxLib) and BoxLib 11.3.2 (not added); XYZ Copy, Better Gamemode (partial overlap; read from their pages only); no mod, meaning an OS or keyboard remap; excluded: Thorough Keybindings, F3 CHANGER, RebindMyKeys, Rebind All The Keys (Fabric only); not alternatives: no f3, DebugUtils, simpler keybinds | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 138 | Nothing run: the first launch is the test. CurseForge-only 1.20.1 candidates not searched. Better Gamemode and XYZ Copy not read beyond their pages. Start-up and frame cost unmeasured |
| [backpacks](#backpacks) | Sophisticated Backpacks (added, with Sophisticated Core); Traveler's Backpack (not taken); Backpacked (not added; CurseForge only, jar not read); L2 Backpack, Packed Up, Reliable Backpacks, Nyf's Wearable Backpacks, yyz's Backpack, Modular Backpacks (not added; scanned for Mixins and keys, not read for function); about a dozen older mods (Modrinth metadata only); no mod (valid) | ✓ | ~ | ✓ | ✓ MR+CF | ✓ | ✓ 176 | Backpacked's jar, dependencies and keys not read. The GitHub search stopped at the rate limit: Sophisticated Backpacks was not searched for shader, Oculus, TACZ, Create, GraveStone and Touhou reports |
| [audio-enhancement](#audio-enhancement) | AmbientSounds, Audio Improvements, Sound Physics Perfected (the competitor, read before adding) and Presence Footsteps [FORGE] (added); ExtraSounds Next, Sounds, Sound Physics Remastered (not added); competitors listed from a search only: Satisfying Buttons, Quality Sounds, More Sounds, Ambient Environment, MAtmos and others | ✓ (what installed mods already cover) | ✓ | ✓ | ✓ MR | ✓ | ✓ 176 | CurseForge not checked for any candidate (`coverage_report.md`), so which platform is newer is unknown. Mixin hooks inside Jar-in-Jar files and non-Mixin hooks not scanned. Footstep mods other than Presence Footsteps not found |
| [gui-resource-packs](#gui-resource-packs) | Unique Dark Refined Lite (not added; held), JavaUI (not added; rejected: changes nothing on 1.20.1); Unique Dark Lite, Default Dark Mode and its Expansion, Mandala's GUI Dark mode, GUI Revision Dark, Dark Smooth GUI, Colourful Containers Dark, Dark Coffee GUI (not added); no pack | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ files | The Full versions (Patreon) were not read; about 80 small Modrinth packs not downloaded; OptiGUI variants have no Forge build; CurseForge only by the cfwidget mirror. Legibility with and without a shader pack untested |
| [monster-girls-mobs](#monster-girls-mobs) | My Monster Girls 1.4.0 (not added); (Pie's) Female Mobs, Human Player Mobs, Cute Mob Models, Zombie Girls (not added; Modrinth rows and pack structure read); no pack | ✓ | ~ | ✓ | ✓ MR | ✓ | ✓ files | The CurseForge listing was not found. Pie's pack beyond its structure and Human Player Mobs' micro packs not read. Skeleton, stray, wither skeleton, brute and snow golem renders, the overlap with Presence Footsteps and frame cost not checked |
| [space-exploration](#space-exploration) | Ad Astra (added, 1.15.20 pinned); Create: Northstar - Redux, Creating Space, Beyond Earth (not added; read); Cosmic Horizons (rejected: `@Overwrite` against AsyncParticles); Galacticraft (no 1.20.1 Forge build); listed only: Cosmos Infinia, Stellar Explorer, AlienCraft, Beyond Sol, Cosmic frontier, The Stellar Conquest; no mod (nothing in the pack does this job) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 182 | Config defaults and the radio key's condition not read. Planet skies under BSL, Mellow and Solas untested (Ad Astra issues 559, 543 and 592 open). CurseForge by web search and cfwidget only. L2 Hostility read from its default branch, not the 2.5.19 tag |
| [dimension-rpg](#dimension-rpg) | DivineRPG (not added; hold); Advent of Ascension, Blue Skies, The Undergarden, Eternal Tales (not added; read); listed only: The Bumblezone and Deep Aether (not read), The Forgotten Dimensions, Journey Into The Light, Tropicraft, Shadowlands, Infinite Abyss, Dimensional Dungeons; The Betweenlands (no 1.20.1 Forge release); no mod (keep the installed whole-world mods) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 138 | The scan used the 138 of 182 installed jars that have Mixins; The Bumblezone and Deep Aether not scanned. Mobs under TaCZ and Superb Warfare damage, L2 Hostility, Improved Mobs and Distant Horizons untested. Whether 1.10.7.6 loads on Forge 47.4.28 is inference. Licenses not checked |
| [terraria-bosses](#terraria-bosses) | Terramity (added, with Caelus API 3.2.0); Confluence: Otherworld, Terra Entity, Armageddon, Marium's Soulslike Weaponry, Meet Your Fight, Legendary Monsters, Bosses of Mass Destruction (not added; read); listed only: Fargo's Bosses and Born in War Ashes (CurseForge only, jars not read), Arsenal (RPG Series), Eternal Tales, Infinite Abyss, Dungeon Now Loading; no mod | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 182 | Whether Terramity's guns ignore a TaCZ gun in hand and the biome injection beside Deeper and Darker were not read to the end. CurseForge by web search and cfwidget only. Confluence's `portlib` source not found. No Terramity release for 23 months |
| [nuclear-tech](#nuclear-tech) | HBM's Nuclear Tech Modernized 0.2.1-alpha (not added; hold, pending); 0.3.0-beta.2 and Space-Modernized (GitHub only: packwiz cannot take them under the Modrinth and CurseForge rule); HBM Nuclear Tech 1.20.1 Port (Masala37), Muddy Edition, HBM-NTM high-edition, Nuclear Science, Radiach (not added; read); HBM NTM Rebirth (CurseForge only, jar not read); HBM NTM CE and Hamster Reloaded (excluded: no 1.20.1 build); other nuclear and radiation mods (listed only: Radiated Infection, Create Nuclear Radiation and more); no mod (Mekanism radiation and fission are installed) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 189 | 0.3.0 and Space-Modernized are binary only. CurseForge numbers are WebFetch summaries (Claimed) and the Rebirth download was refused. Issue text not read, only titles. SRG-named Mixins of the installed jars compared by name (566 rows). Almost Unified's choices not read |
| [bulk-storage](#bulk-storage) | Storage Drawers 12.15.1 (added); Functional Storage (not added: beta, needs Titanium), Sophisticated Storage (not added; can be added later without a new library), Iron Chests and Iron Chests: Restocked (not added: 2023 builds); installed alternatives: Create item vault, Mekanism bins, AE2; no mod (viable); excluded by search row: Tom's Simple Storage, Refined Storage, Ender Storage, Storage Delight, Create: Bigger Storage, Create: Storage | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 194 | The five checks of the scratch-world test gate the merge (`comparison.md`, Before adding). The excluded mods were judged from search rows, not read. CurseForge counts from the page, not the API. The config file name `storagedrawers-common.toml` was not verified |
| [model-gap-fix](#model-gap-fix) | Model Gap Fix 1.15 `og4A1nN8` (not added; held, pending); Model Gap Fix 1.14, 1.12 and the duplicate 1.15 upload (not chosen); excluded: Model Gap Fix Fabric and 1.21 builds, Item Stitching Fix (1.16.4 to 1.19), No Gaps in Yo Items (Fabric), UV Fixes (1.17), Item Model Fix (Fabric, not opened), Better Mipmaps (Fabric); no mod (status quo) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 188 | Nothing run in the game. The Oculus issue 592 behind `refs/issues.md` (BSL seam dots), Mojira MC-73186 and the moddex page could not be read. Forge's own UV expansion in `FaceBakery` not read; Embeddium 0.3.31 read from the jar only. Distant Horizons not traced. Search not exhaustive |
| [render-distance](#render-distance) | Farsight 5.8 (not added; pending, recommend reject); Better FPS - Render Distance 6.0 (not added; pending, recommend reject: hard conflict with Oculus 1.8.0); DRD - Dynamic Render Distance 1.0.4 (not added; hard conflict with Embeddium 0.3.31); DynamicRenderDistance 1.3.2 (not added; run-time distance, key F8); Cupboard 4.2 (not added; the library both need); no mod (recommended) | ✓ | ✓ | ✓ | ✓ MR+CF | ✓ | ✓ 188 | Nothing run in the game. The Better FPS and Oculus conflict was found by hand (the overlap script compares target strings literally and missed it); whether two `@Redirect`s on one call crash or only log was not tested. The server's `view-distance` and the integrated server's radius in single-player not checked. Embeddium 0.3.31 and Oculus 1.8.0 read from bytecode only. moddex returned 403; downloads are the CurseForge widget's. Nine CurseForge-only installed jars fetched by file id, no hash. CurseForge search not exhaustive |
| [magic-systems](#magic-systems) | Occultism 1.158.0 (not added; hold, pending); Blood Magic 3.3.8-50 (not added; hold, pending); Goety 2.5.61.1 (not added; hold, pending); Malum 1.6.7 (not added; reject: the maintainer says 1.20 is unsupported); Alchemistry 2.3.4 (not added; reject: a tech mod, 1.20.1 unchanged since 2023-09-26); no mod (keep); libraries read, none added: Lodestone, Modonomicon, SmartBrainLib, ChemLib, AlchemyLib; listed only, not profiled: Theurgy, Hex Casting, Hexalia, Spell Engine, Mahou Tsukai, Enchanted: Witchcraft; Ars Nouveau (not carried: not chosen 2026-11-24, see content-additions) | ✓ | ✓ | ~ (Malum, Alchemistry ✗) | ✓ MR+CF (Alchemistry CF only: ~) | ~ (Goety: literal placeholders in `mods.toml`; Malum, Alchemistry: libraries missing) | ✓ 188 | Nothing run in the game; no per-tick cost measured. AllTheLeaks hashes (`@CompatibleHashes`) of Occultism's SoulGemItemMixin and Blood Magic's ARC mixin not computed. Goety's load on Forge and the held-item condition of its X key not checked. Blood Magic's server crash path (#2194) read, not run. Issue trackers read through WebFetch summaries (the GitHub API refused); closed issues mostly by title. Iron's casting read in the 3.16.3 source, not the 3.16.4 jar. Theurgy, Hex Casting, Hexalia and Spell Engine not profiled |
| [healing-items](#healing-items) | Medical Remedies 1.3.0.0 (not added; recommend add, pending); Bandagez 0.2.5 (not added; hold: adds Bleeding and fractures); ShineaL's Bandages 1.0 (not added; reject: dev build, no source, last update 2024-06-19); no mod (the installed healers stay); listed only: FFBandage, Immersive Healing (hooks not read), Medkit, Zoni's War Supplies, Delta's MedKit, GTTHIB, Healing Campfire; excluded: First Aid (`refs/comparisons/index.md` difficulty-mods: not wanted unless asked) | ✓ | ✓ | ~ (Bandagez partial, ShineaL's ✗) | ✓ MR+CF (ShineaL's CurseForge not checked: ~) | ✓ | ✓ 188 (147 with Mixins) | Nothing run in the game. ShineaL's bleed rate and tier III effects are inference (bytecode only). Immersive Healing's hooks not read (the one candidate that could change natural regeneration). Bandagez's two 2026-11-04 fixes are later than 0.2.5: whether 0.2.5 holds them is unverified. The seven mods of the open branch are not in the Mixin index. CurseForge counts are Claimed. Installed healers' numbers (Ring of Healing, Heal spells, Heal Clip) are names only |

## Rendering and display

### borderless-fullscreen

- Question: a borderless fullscreen mode. Candidates: Cubes Without Borders (CWB), Fullscreen Tweaks, True Window. The first review missed that installed Chloride has its own borderless mode (`fullscreen.mode`).
- Result: CWB leads on every axis (30 M downloads, active, 5.0.0). It is opt-in per player.
- Decision 2026-11-24 (user): CWB in, with `fullscreenMode = BORDERLESS` and `useDelayedFullscreen = false` (shipped as `config/defaultoptions/extra/config/cwb.json`). Chloride stays with `fullscreen.mode = BORDERLESS` (changed on 2026-11-30 at the user's word: CWB `fullscreenMode = EXCLUSIVE`, Chloride `fullscreen.mode = FULLSCREEN`). With the delayed start off, vanilla `fullscreen` is already true when Chloride checks it, so the two do not fight. `fullscreen` is not set in `options.txt`.
- Open risk: Chloride resets `GLFW_DECORATED`, which may bring the title bar back (`refs/issues.md`). Fallback: remove CWB.
- Constraints: CWB wraps the same `GLFW.glfwWindowHint` call that ThreatenGL redirects; do not add both without a test. Excluded: Concentration (1.20.6+), Windows Titlebar Delete (declared incompatible), Fullscreeno.
- Not covered: CurseForge-only borderless mods.

### boss-bar

- Candidates: Enhanced Boss Bars, Refined Bossbars, Boss Bar Begone.
- Result and decision 2026-11-23 (user): Enhanced Boss Bars added. Client only, needs Cloth Config 11.1.136 (exact minimum, installed), one HUD mixin, designs for Aether and Twilight Forest bosses.
- Open: the default of `enhanced_boss_bars_enabled` was never read; check in the game. The author says all vanilla bars are replaced, so other mods' bars are affected.
- Excluded: mods that add bars for mobs, HUD and health-bar mods, timers.

### item-rendering

- Candidates: Fast Items, Fast Item Frames. Neither has independent measurements.
- Decision 2026-11-23 (user): Fast Items added (with MidnightLib). Fast Item Frames not added: it turns frames into blocks (mechanics change), needs Puzzles Lib (now installed for Leaves Be Gone) plus Forge Config API Port, and must be on the server too.
- Fast Items makes dropped items 2D by default (visual change).

### igpu-culling

- Candidate: Opticores (young aggressive suite, 1.1.2.5, about 3.6 k downloads for 1.20.1). Its only evidence is the author's 1.21.1 table on an Intel UHD laptop.
- Result: not recommended; pending the user. It duplicates Entity Culling, Chloride, Embeddium and the particle mods (entity, particle, item frame and leaf culling, chunk upload pacing). Its crash handler hooks `Minecraft.crash` and opens a GitHub issue URL, and crash hooks can hide the real error.
- Do not add: Particle Core, Cull Leaves, SE LeafCulling (overlap installed mods).

### opengl-context

- Candidate: ThreatenGL (requests an OpenGL 4.6 context; ForceGL20 goes the other way).
- Result: not recommended for the shared pack; pending the user. Benefit depends on each player's driver, nobody measured it, and it redirects `glfwWindowHint` in `Window.<init>` like Cubes Without Borders. A player may install it alone.
- Not checked: behavior of Distant Horizons, shader packs and Colorwheel on a 4.6 context.

### shader-packs

- Question: shader packs with shadows, reflections and a water surface on Oculus 1.8.0. 106 packs read, 54 ranked (gate: shadows, reflections and a water surface found in the code, and fit with Oculus 1.8.0).
- Rules from the user: only packs that support Distant Horizons (zip has `dh_*` programs; DH draws LODs only with such packs; 37 packs were left on that basis, `dh_ranking.md`). Lightness mattered (`lightness.md`).
- Top five under almost every weighting: Photon, Complementary Reimagined, Complementary Unbound, Solas, BSL. Complementary Reimagined and Unbound are one pack: the two r5.10 zips differ in one line (`SHADER_STYLE`). Add one only. Reimagined's default water has no waves; Unbound or "Reimagined + Waves" gives them.
- Decision 2026-11-23 (user): Complementary Reimagined r5.10 and BSL added, plus Colorwheel Patcher. BSL is pinned to 10.1 because the patcher lists exactly that version. Mellow, I Like Vanilla and Solas were added the same day; the user removed I Like Vanilla on 2026-12-01. All client-only. No shader pack is selected at first launch. The first-launch options of the four packs are in `refs/settings.md`.
- Colorwheel: official support counted as a plus, but Colorwheel 1.3.2 crashes when a pack with `shaders/colorwheel.properties` is selected and no Flywheel is installed. That is why Create was added (see create-flywheel).
- Ranked high but not added (the files give no reason; the user chose): Photon, Bliss, Lumina, Glimmer, Pegasus, Rethinking Voxels, MakeUp. Euphoria Patches is a mod project and was not compared.
- Same stack, open report: scope rendering with TACZ (see tacz-scope-shaders).
- Evidence: `final_scores.csv`, `features.csv`, `dh_ranking.md`, `lightness.md`.

### tacz-scope-shaders

- Problem: a TACZ scope with a shader pack and Distant Horizons shows a black band or rendering errors (TACZ issue 662, Oculus issue 797; out-of-memory with separate entity draws, TACZ issue 755, closed).
- Result: no mod fixes it and no config setting was found. Installed: TACZ 1.1.8-hotfix2, LR Tactical 0.4.3. Closest fix is TACZ 1.2.0 (2026-11-06) and 1.2.0-hotfix, which needs LR Tactical 0.4.4. Whether 1.2.0 clears the band is unknown. It is a content update and an add-on rejected earlier breaks on 1.2.x, so test in a scratch world. Simple Enemy, Combined Arms and Superb Warfare were checked only against 1.1.8-hotfix2 (see mob-difficulty). Decision 2026-12-01 (user): update TACZ to 1.2.0-hotfix, on the branch that was open, as long as it cures the crash. Installed now: TACZ 1.2.0-hotfix and LR Tactical 0.3.0 (pinned: the "Installed" line above predates both; 0.4.4 would break the Knifes pack). Combined Arms, TACZ-Sound Attracts Zombies, LR Tactical and Superb Warfare references to TACZ were re-checked against the new jar (`refs/notes.md`). Nothing run in the game.
- Rejected: TaCZ:Accel (performance add-on, no claim of a fix), TACZ PIP (1.21.1 only), [TaCZ] Optimization (targets 1.1.8 `BulletHoleParticle`), CGC Compat: Shader (other gun mod), Shader Carry (Fabric, Carry On).

### entity-model-support

- Question: what the six entity resource packs need. Result: EMF plus ETF (EMF requires ETF) for five packs; Piglin-Chan needs nothing; ESF is not needed (the pack sounds are plain `.ogg`); EntityModelShaderFix is worth having because Oculus is installed.
- Decision 2026-11-23 (user): EMF, ETF, EntityModelShaderFix, the six packs and Melody's Cute Girl Traders added. ESF left out. Pack order: Melody's Witches above Iron Girl, girl packs above Fresh Animations. Flerovium stays; its loss of emissive (glowing) textures is accepted (Flerovium issue 56, open).
- Pack facts: Minecraft 1.20.1 reads only `pack_format`. Iron Girl (32) counts as too new, the Melody packs (10) as too old; Fresh Animations, Piglin-Chan, Fluid & Foolish are 15. Fresh Animations overlaps every other pack by file path; the higher pack wins per file.
- Excluded: OptiFine, MoreMcMeta, Fresh Moves and Fresh Moves+ (both rewrite player poses like Punchy! Moves).

### create-flywheel

- Problem: selecting a shader pack with `colorwheel.properties` crashed with `NoClassDefFoundError ... flywheel/api/material/Transparency`, because Colorwheel's shader hook runs without Flywheel (crash reports 2026-11-23).
- Candidates: Create 6.0.8 (carries Flywheel 1.0.5 as Jar-in-Jar), no mod (remove Colorwheel and Colorwheel Patcher; offered as the recommended option, not chosen), standalone Flywheel (none for 1.20.1 Forge), Create: Nowheel, Iris & Oculus Flywheel Compat.
- Decision 2026-11-23 (user): add Create 6.0.8 (`side = "both"`). Create's own config is not shipped.
- Not verified: Colorwheel's Flywheel backend with Embeddium 0.3.31, Flerovium and Oculus 1.8.0; mixin targets of Create against the other jars.

### flywheel-shader-compat

- Candidate: Iris & Oculus Flywheel Compat. Colorwheel 1.3.2 declares it `incompatible`. Never add it. (Ocuwheel was already checked on 2026-11-22; see `refs/notes.md`.)

### ultra-high-res-screenshot

- Question: a mod for screenshots larger than the window (8K and up) that works with Oculus 1.8.0 shader packs and Distant Horizons 3.3.3. Seven candidates plus "no mod"; 0 hard conflicts for all seven against the 136 installed jars (Mixin scan). Not exhaustive: CurseForge was not crawled.
- Result: HiResShot 0.0.1 (client, key F9, Cloth Config installed) is the pick, after a test in a scratch instance. Forgeshot 1.0 is the fallback. Pending the user; nothing added.
- Why: Oculus and Distant Horizons size their buffers from the main render target, so only a mod that resizes the main target is expected to work with shaders (HiResShot, Forgeshot, Power Screenshot's normal command). BigShot and Pixelshot's default path render into a separate target and are reported to give black, blue or cropped images with Iris (BigShot's report includes DH). Picture Mode is isometric only; Snapmatica has an open render-thread freeze report with DH.
- Limits: HiResShot checks the GPU texture limit and prints a chat error; the others do not (a crash is expected, inference). Estimated GPU memory with a shader pack: about 3 to 5 GiB at 8K, 12 to 19 GiB at 15360x8640. No mod makes real detail beyond the GPU limit reliable with shaders; Pixelshot's tiled mode is the only route and is unproven with Oculus.
- Risks: HiResShot has one release, one author and no commit since 2026-01-17; nobody reported it with Oculus or DH. It calls `Iris.reload()` after each shot. Its CPU_UPSCALE mode is bicubic, not detail, and uses the Java heap.
- Settings: the defaults already work (F9, REAL_TIME, multiplier 4, `realtimeDelay` 20, GUI and player hidden). Ship nothing; a player may raise `realtimeDelay` to 40-60 if shots look dark.
- Constraints: key clashes are not a reason to exclude a mod, only a rebind (the user, 2026-11-26): Power Screenshot and Pixelshot (F8) share Punchy!'s main-menu key; Forgeshot (F6) shares Punchy!'s `save_session`; Key Binding Patch fires both, so rebind one. Do not add a second capture mod beside HiResShot. RenderScale was added on 2026-11-26 (the user; `refs/notes.md`), HiResShot was not; with HiResShot it has 0 hard conflicts but both touch `Window` size and Oculus's `RenderTargets.resizeIfNeeded`, untested.
- Evidence: `comparison.md`, `data/memory_estimate.csv`, `gh_issues.md`, `coverage_report.md`.

### model-gap-fix

- Question: Model Gap Fix (`modelfix`, MehVahdJukaar), which removes the small gaps between faces of block and item models (MC-73186) by switching off the vanilla texture zoom at bake time. The user named it to add (2026-12-01).
- Result: hold; pending the user. Client only, no dependency, no key binding, 0 hard conflicts against 188 jars, nothing to ship (defaults: `item_quads_expansion` 0, `item_quads_indent` 0.007). The benefit here is not shown: the one record it could address (`refs/issues.md`, BSL seam dots) is unverified, and its tracker has an open Oculus report of a white line on a held torch (issue 61, no reply). Gaps on 1.20.1 are reported as remaining (issues 55 and 60). The 1.20.1 line has had no release since 2024-03-21 and no commit since 2024-06-18.
- Build if added: Modrinth `og4A1nN8` (`modelfix-1.15.jar`, the same file as CurseForge 5200949). Not chosen: 1.14 (expansion on by default), 1.12, the duplicate 1.15 upload.
- Test first (about 15 minutes, BSL on and off): block seams and flat items in hand; a torch in hand in a dark cave with Oculus. Add if the seams clear and no white line appears; otherwise reject.
- Read, not run: Embeddium's UV path takes the changed values (not a no-op); Create 6.0.8 calls `uvShrinkRatio` for its fluid meshes, so fluid UVs change too; `mipmapLevels:0` makes the atlas bleeding the author warns about unlikely; on macOS the block fix is off by default.
- Moddex said "merged into vanilla": that is 1.21 and newer, not 1.20.1.

### render-distance

- Question: are Farsight and Better FPS - Render Distance meaningful in a pack that ships `renderDistance` 8 and uses Distant Horizons (LOD radius 64) for the far range? The user asked (2026-12-01). Also compared: DRD - Dynamic Render Distance, DynamicRenderDistance and "no mod".
- Result: recommend rejecting all four; pending the user. Nothing added.
- Farsight 5.8 (client, CurseForge only, needs Cupboard): no meaningful effect here. By the code it keeps forgotten chunks only within `renderDistance + 10` (18 chunks at 8), not 64, so at render distance 8 nothing new is drawn unless the server's view distance is below 8. Its chunk preview writes every received chunk to `farsightpreview/` and nothing deletes it. Its config is created at `Options.load`, racing Default Options, so a shipped value would belong in `config/`.
- Better FPS - Render Distance 6.0 (client, CurseForge only, needs Cupboard): a large effect at its defaults (vertical stretch 2.0 removes about 73 % of Embeddium's sections at render distance 8; the 1.0 / 1.0 the author advises beside DH removes about 42 %; computed, not in game), but a hard conflict with Oculus 1.8.0 (two `@Redirect`s on `OptionGroup$Builder.add` in `SodiumGameOptionPages.general`). Its effect with DH and Oculus shadows is unverified. No 1.20.1 change in 26 months.
- DRD 1.0.4: hard conflict with Embeddium 0.3.31 (`@Redirect` of `getEffectiveRenderDistance` in `LevelRenderer.allChanged`). DynamicRenderDistance 1.3.2: changes the distance at run time against the fixed 8; its open-config key defaults to F8, which the function-key rule unbinds.
- No mod: DH draws the far range and Embeddium's fog occlusion is on by default. Chloride already culls entities vertically (`entityDistanceY`, not in `refs/settings.md`, unverified).
- Open: the server's `view-distance`; whether a render distance above 8 is ever wanted (Farsight's only use); whether a scratch-instance test of the Oculus conflict is wanted before any decision on Better FPS.

## Startup, loading and world

### experimental-warning

- Candidates (hide the experimental-settings warning): Yeetus Experimentus, Experimental Settings Disabler, Hide Experimental Warning (needs Collective), Experimentalist (global feature toggles).
- Decision 2026-11-22 (user): Yeetus Experimentus added. Forge 47.4.28 has no config key for this warning. Yeetus and Experimental Settings Disabler both hook `confirmWorldCreation`: never install both. Yeetus also skips one more prompt when a world is loaded (probably the backup confirmation).
- Excluded: Shutup Experimental Settings (no 1.20.1 build), No Worldgen Warning (log message only), DirectEntry (1.21.1), Fabric-only and NeoForge-only mods.

### pack-format-warning

- Candidates (hide the "made for another version" label): NoPackCompatCheck, No Resource Pack Warnings (Forge port). Nothing added; pending the user.
- Baseline shipped now: the incompatible packs are listed in `incompatibleResourcePacks` in `options.txt` so the game keeps them enabled; the red label and confirm dialog remain. If either mod is added, remove that key.

### resource-loading

- Candidates: Quick Pack, PackForge, 0Pack2Reload (installed). Decision 2026-11-23 (user): Quick Pack added. Expected gain is small (the pack ships one zip resource pack). `parallelMipmapGeneration` does nothing because `mipmapLevels:0`.

### structure-locating

- Candidates: Async Locator, BiomeSpy. Decision 2026-11-23 (user): Async Locator added (`side = "both"`, so single-player uses it). The 1.20.1 build is frozen at 2023-06; effect unmeasured. BiomeSpy covers biomes and was not read.

### leaf-decay

- Candidates: Leaves Be Gone, Rapid Leaf Decay, Tree Harvester. Decision 2026-11-23 (user): Leaves Be Gone added with Puzzles Lib. Convenience, not optimization. Server side, so `side = "both"`.

### enum-values-memory

- Candidate: Redirected against installed Harium (`alloc.enum_values`). Result: do not add. Both redirect `Direction.values()` in at least two piston/redstone methods; two redirects on one call do not both apply, Harium has `defaultRequire = 1`, so the result depends on load order. Pending the user; the earlier decision (not to add) stands. A config-only fix (switching off Harium's group) was not checked.

### mixin-library

- Candidate: MixinBooster (swaps Sponge Mixin for Fabric's fork). Result: do not add. No installed Modrinth mod depends on it (72 checked; six CurseForge mods not checked) and the pack depends heavily on Mixin.

### movement-rollback

- Candidates: NoRollback, Too Fast, Im Fast. NoRollback's 1.20.1 path only sets `disableElytraMovementCheck`, which needs no mod: `/gamerule disableElytraMovementCheck true`. On-foot rollbacks would need Too Fast or Im Fast (unread), which turn off a vanilla anti-speed check on the server. Pending the user; nothing added.

## Localization

### japanese-localization

- Measured on 13,177 text keys, 56 namespaces, 91 jars: official `ja_jp` only 61.3 %; plus jtrans 1.9.1 90.7 %; plus Japanese Language Pack V57 86.2 %; both 98.1 % (251 keys left).
- Decision 2026-11-24 (user): both added. jtrans is a code mod that hooks text drawing (frame-time cost unmeasured), 52.7 MB, one author with fast churn. Japanese Language Pack is a resource pack with no code (covers Punchy!, AsyncParticles, Optimized Block Entities, Cubes Without Borders).
- Placement: jtrans `side = "client"` (packwiz marks it `both`), CurseForge source. Japanese Language Pack `pack_format` 15, enabled at first launch through the `resourcePacks` key (file name `AzukiV57.zip`; update the key when the name changes). A resource pack above jtrans wins per key.
- Not chosen: AutoTranslation (online translation, last 2023-12, unverified) and its fork, single-mod packs.

## Content and gameplay

### content-additions

- 19 content mods proposed 2026-11-24; a mixin scan against the installed mods found no hard conflict.
- Decision 2026-11-24 (user): added Waystones, 3D Skin Layers, Spawn Animations (mod jar, not the data pack), Deeper and Darker, Mekanism, Mekanism Generators, Create Crafts & Additions, Applied Energistics 2, Iron's Spells 'n Spellbooks, Botania, Zombie Awareness, End Remastered, True Ending (data pack wrapped as a mod), Touhou Little Maid, with their libraries (GuideME, GeckoLib, Iron's Lib, playerAnimator, Patchouli, CoroUtil). Second decision the same day: Vanilla Backport (with Platform), Almost Unified, Almost Unify Everything, TACZ-Sound Attracts Zombies, Superb Warfare (with Kotlin for Forge); Bedrockoid `fallenTrees = false` because Vanilla Backport also places fallen trees.
- Not added: Wither Storm (advised against: open reports match this stack, the boss vanishes with Distant Horizons #2505, distant render layers break with Oculus #2293), Ice and Fire (if ever: Community Edition `iceandfire-ce`, not save-compatible with the original; the original has only a beta and an open DH crash #5416), Ars Nouveau (Iron's Spells and Botania were chosen).
- Open risks: Botania shaders under shader packs (`useShaders`), AE2 with FastSuite (check with spark), Touhou Little Maid server crash on long-distance teleports (#1146; Waystones teleports are long-distance), Distant Horizons with new world generation, 20 mods at once make a crash hard to trace.

### superb-warfare

- Result and decision 2026-11-24 (user): added with explosion block destruction left on (`serverconfig/superbwarfare-server.toml` `explosion_destroy`, per world), plus Almost Unified and Almost Unify Everything (lead and steel overlap with Mekanism). Loader: Kotlin for Forge 4.12.0. Its TACZ links all resolve against TACZ 1.1.8-hotfix2.
- It is a second gun system next to TACZ; its real addition is vehicles and heavy weapons. 42 MB. Bundles Flywheel 1.0.5 and Ponder 1.0.91 (same as Create 6.0.8). Do not add GeckoAnimFix (declared incompatible).
- Open: Punchy! draws held items itself, so Superb Warfare guns may hit the same double-render fight as TACZ items; TaCZ gun in the offhand issue #181 (unconfirmed).

### vehicles

- Decision 2026-11-24 (user): added Immersive Vehicles, Immersive Aircraft, Create: Steam 'n' Rails, Man of Many Planes, Small Ships (all `side = "both"`). Held: Valkyrien Skies 2.4.11 (not recommended: open reports on exactly this stack, Distant Horizons and shader packs, Entity Culling and Immersive Optimization suspected, fixes only in the 2.5 playtest; revisit at 2.5; needs an add-on such as Eureka).
- Immersive Vehicles has no vehicles by itself: content packs are chosen in iv-car-packs. Shaders with its renderer are reported fragile.
- Open: Small Ships camera with Shoulder Surfing Reloaded's "replace default perspective" (issue #54); Immersive Aircraft and Small Ships have world-damage settings whose defaults were not read; Steam 'n' Rails with Flywheel backend and cased tracks (#768).

### iv-car-packs

- Question: Immersive Vehicles content packs for JDM, American and European cars. Field enumerated from three inventories plus web searches; not a crawl of CurseForge.
- Decision 2026-11-24 (user): Craftspeed 1.7.5 (CurseForge, the only pack covering all three regions: 38 JDM, 18 American, 39 European; cheap recipes) plus GT CRAFT 2.1.2 (best JDM pack, Modrinth, Japanese names, expensive recipes), with Official Content Pack V29 as GT CRAFT's required dependency. All `side = "both"`.
- Decision 2026-11-26 (user): Craftspeed removed (not needed). GT CRAFT and OCP stay. The "only pack covering all three regions" claim above no longer matters for the pack. Craftspeed had no CurseForge API download URL, which is why the build once needed a download script.
- Not added: Kaminari Motor Works (largest catalogue, 199 definitions, but abandoned since 2025-05, 176 MB, needs OCP). Not a fit: New Cars (on IV's crash list), fictional-brand and non-car packs. Craftspeed: 13 of 97 vehicles have no recipe list.
- Standalone car mods (Kuruma, Valiant Vehicles, Ultimate Car Mod, [ST]Drive, Automobility) have no real-brand sets.

### mob-difficulty

- Question: make enemies harder (gun enemies, zombie senses, elite mobs, blood moons, scaling).
- Shared fact: TaCZ bullets are indirect damage with one message id (`tacz.bullet`); each hit is split into `tacz:bullet` and `tacz:bullet_ignore_armor`. Anything that reduces indirect, projectile or physical damage works against guns.
- Decision 2026-11-24 (user): added Simple Enemy 0.1.6 (beta) and TaCZ Combined Arms, Enhanced Celestials 2 (Core, Default Lunar Events, Shader Support) with CorgiLib and Data Anchor, Clanging Howl 1.1.0, Guard Villagers 1.6.19. Zombie Awareness config: `wanderingHordes = true`, `awareness_Light_OnlyZombies = false`, `enhancedMobs` extended with spiders and illagers. Simple Enemy's village garrison was switched off that day (`config/sem-common.toml`, `general_settings.enableVillageGarrison = false`) because it would fight Guard Villagers' guards; the user switched it back on on 2026-11-30 and the file is removed.
- On hold: Champions Unofficial (four default affixes work against guns, maintainer advises against it with True Ending, needs a shipped server config), In Control! (clashes with Champions on health). Not added: TaCZ NPCs (a second gun-enemy system), Enhanced Celestials 1.
- Constraints: one gun-enemy system only. Enhanced Celestials 1 and 2 never together (two event schedulers). Simple Enemy is beta; Combined Arms is locked to its version. Their TaCZ class references were checked only against TACZ 1.1.8-hotfix2; TACZ 1.2.0 can break TaCZ NPCs, Simple Enemy and Combined Arms.
- Open: Clanging Howl's 50 % damage resistance (day 100, removed by fire); meteor showers and blood moons both block sleeping; Enhanced Celestials 2 issue 258 (fairy spawns on the Fabric port) not tested on Forge.

### difficulty-mods

- Question: a mod that raises difficulty, four directions chosen by the user. 121-row ledger, 17 finalists, 119 candidate jars scanned against 135 installed (0 hard conflicts). A sample, not exhaustive.
- Decision 2026-11-26 (user): L2Hostility 2.5.19 (with L2 Library and L2 Complements) and Improved Mobs 1.13.7 (with TenshiLib) added, both. No config shipped, so their stat and gear scaling stacks; splitting them (Improved Mobs for behavior only) is open and untested (`refs/notes.md`). The other axes stay pending.
- Result by axis (pending the user, except Scaling):
  - Scaling: L2Hostility 2.5.19 (needs L2 Library and L2 Complements) is the best fit; its traits Adaptive, Reflect, Repelling, Dementor, Teleport, Undying work against bullets from level 100 to 150. Alternative Improved Mobs 1.13.7 (stats and behavior, no traits). Install at most one of L2Hostility and Champions. Shipping L2Hostility's data would need a data pack channel such as Open Loader.
  - Survival: Cold Sweat 2.4.5 plus one thirst mod (Thirst Was Reclaimed 3.0.5, or Homeostatic). TaCZ Bleeding on hold: the user will try it first (2026-11-25). First Aid turns natural regeneration off and keeps it off after removal; not wanted unless asked.
  - Content: Cataclysm 3.31 (70.5 MB; 97 entity types, 188 structure templates) first; lighter Mowzie's Mobs 1.8.2 and Legendary Monsters 2.2.4. Do not add Block Factory's Bosses (overwrite pair with AllTheLeaks).
  - Enemies: No Mindless Shooting 2.3.0 (TaCZ gunfire spawns mobs; stacks with Zombie Awareness and TACZ-Sound Attracts Zombies, silencer values must be set separately). Not recommended: TaCZ More Level, Insurgents, The Hordes, Undead Nights, Zombie Apocalypse Addon.
- Rules: never both Tough As Nails and Cold Sweat (both temperature); never both Thirst Was Taken and Thirst Was Reclaimed (same mod id `thirst`). Fabric-only jars appear in Forge listings (Custom Entity Attributes, Mob AI Tweaks, Mebahel's mods, Eldritch End): do not add. Alex's Mobs is heavy because of per-tick AI searches and unlimited populations, not content size.
- No installed difficulty mod was found that a candidate clearly beats. Staged adding is suggested: one axis, then measure in the same world.
- Evidence: `followup_alexsmobs_perf.md`, `content_counts.csv`, `mixin_conflicts.txt`.

### space-exploration

- Question: add Ad Astra? (the user, 2026-12-01). Nothing covered it before; it appeared only as an optional hook of Immersive Aircraft (`vehicles`).
- Result: add, with conditions. Ad Astra 1.15.21 (Modrinth release 2026-09-07, same file on CurseForge, 7.5 MB, 6.1 M Modrinth and 43.7 M CurseForge downloads) needs Resourceful Lib 2.1.29 and Botarium 2.3.4 (neither installed) and Resourceful Config (installed 2.1.3). It has 11 dimensions (5 planets, 6 orbits), 10 biomes, 8 structures, 12 mob types, no boss and a Patchouli book; oil wells also generate in Overworld oceans. A medium whole-world feature: a tech and travel mod with dimensions, not a combat world. 0 hard conflicts against the 182 installed jars (it has no `@Redirect`, `@ModifyConstant` or `@Overwrite`).
- Alternatives: Create: Northstar - Redux 0.6.6 (beta, 8 dimensions, a Create addon; never install both), Creating Space 1.7.x (6 dimensions, no mobs), Beyond Earth 7.0-PRERELEASE (frozen predecessor, same planets), Cosmic Horizons 0.1.0.0 (alpha, `@Overwrite` conflict with AsyncParticles: reject), Galacticraft (no 1.20.1 Forge build), "no mod" (nothing in the pack does this job).
- Constraints and risks: Mekanism's crushing recipe from Ad Astra uses the undefined tag `forge:sandstone/venus_sandstone` (read from the jar), so expect the "Broken tags in Mekanism recipes" chat warning on world load (issues 719 and 723, open). Issue 813 (open, one report, Claimed): 1.15.21 empties `minecraft:fluid/water` and breaks Mekanism's `water_hydrogen` recipe, 1.15.20 does not; the jar diff shows only 8 changed class files. Issue 559 (Claimed): the orbit sky fades to gray with Complementary; BSL, Mellow and Solas untested. Tag overlap: steel (Mekanism, Superb Warfare, Spartan Shields), `plates/iron`, `rods/iron`, fluid tags `hydrogen` and `oxygen`; whether Almost Unified covers steel was not read. L2 Hostility has no entry for planets (default for an unmapped dimension is base 20, variation 16, scale 1.5, read from its default branch, not the 2.5.19 tag). Keys: `open_radio` R (unbind in `keybindings.txt`; R is reload) and `toggle_suit_flight` V (jet suit only). Immersive Aircraft's `GravityApi` hook resolves, so planet gravity works for aircraft. Nothing was run in the game.
- Decision 2026-12-01 (user): add Ad Astra. The user did not answer the three open questions, so the picks are the run's recommendations: 1.15.20 with `pin = true` (not 1.15.21), V kept and R unbound in `keybindings.txt`, no L2 Hostility override. Added with Resourceful Lib 2.1.29 and Botarium 2.3.4 (Resourceful Config 2.1.3 was installed); its 1.15.20 `mods.toml` ranges are met. Nothing run in the game. Files: `refs/comparisons/space-exploration/`.

### dimension-rpg

- Question: add DivineRPG? (the user, 2026-12-01). The user gave the CurseForge page; the Modrinth project `divinerpg` carries the same files. `difficulty-mods` had excluded it unread as a total conversion (a different question), so its jar was measured here for the first time.
- Result: hold. Add it only if a second whole-world mod is wanted. It has 8 dimensions, 32 biomes, 33 structures (280 templates), 23 bosses, about 920 items and 690 blocks, and 980 advancement files (The Aether, The Twilight Forest and Deeper and Darker have 1 dimension and 253 to 342 advancements each). It also changes the vanilla overworld: 9 mobs spawn in every biome, 3 ores are added to every biome, loot is added to 4 vanilla chests; only a data pack could change that and the pack has no global data pack channel. 0 hard conflicts, no Mixin, no key bindings, no tag overlap with Almost Unified. The 1.20 branch is frozen (last commit 2024-12-05).
- Forge file: 1.10.7.5 (2024-09-12, 28 MB; release on Modrinth, beta on CurseForge). 1.10.7.6 (2024-12-05) is tagged NeoForge only on both platforms; it would need a hand-made metafile and `pin = true`, and whether it loads on Forge is inference. With 1.10.7.5 the Vethea inventory swap is on by default and crashes on dimension change: ship `saferVetheanInventory = true` in `config/divinerpg-common.toml` (it overwrites the player's file on every update; `refs/settings.md` needs a section).
- Reports (Claimed, from issue threads): crash on leaving the End after the dragon with True Ending and End Remastered installed (718, 732, 746, 691); Curios and backpack contents duplicated or lost on dimension change (623, fixed in 1.10.7.4; 748 open on 1.21.1). Not checked: mob stats under TaCZ and Superb Warfare damage (the jar has obfuscated names), L2 Hostility and Improved Mobs on its mobs, Oculus drawing its three sky classes, Distant Horizons LODs, and anything at run time. Overlap: Terramity (bosses and weapon tiers), and with Ad Astra the pack would have 12 or more dimensions.
- Alternatives read (0 hard conflicts each): Eternal Tales 1.7.20.16 (2026-11-19, Forge only, 9 dimensions, 135 MB), Advent of Ascension 3.7.1 beta (2023-12, 6 dimensions, 140 MB), Blue Skies 1.3.31 (2 dimensions, needs Structure Gel API), The Undergarden 0.8.14 beta (1 dimension). Betweenlands has no 1.20.1 Forge release; Bumblezone and Deep Aether were not read.
- Decision 2026-12-01 (user): not added; the user chose Ad Astra and Terramity only. The hold stands. Files: `refs/comparisons/dimension-rpg/`.

### terraria-bosses

- Question: add Terramity? Is it a whole-world feature? (the user, 2026-12-01). Earlier only a ledger row in `difficulty-mods` (a different question; 135 jars, 0 hard conflicts), stale since: the installed set is 182 jars.
- Result: add, with conditions. Terramity 0.9.8 (2025-01-05, 25.8 MB, same file on Modrinth and CurseForge, 2.43 M and 4.14 M downloads): a Terraria-style progression ladder, MCreator code plus data, no Mixin, 0 hard conflicts. 45 entity keys (7 bosses), 569 items, 207 blocks, 17 structures (47 templates), 1 biome, 0 dimensions, 38 guns, 24 Better Combat weapon files and about 179 Curios accessories. Smaller than The Aether and The Twilight Forest in world terms, larger in items; the class of Cataclysm and Mowzie's Mobs. Needs one new library, Caelus API 3.2.0 (Modrinth `caelus`, both sides, 2024-04-22); GeckoLib and Curios are installed, Patchouli is book data only.
- Constraints and risks: seven default keys (C slam, V dash, H active ability, X armor set, Space double jump, left mouse sword swing, right mouse fire gun) clash with kept keys (C Cataclysm and Sophisticated Backpacks, V TACZ, Cataclysm and Maid Useful Task, X Cataclysm, H TACZ inspect); all are normal `KeyMapping`s, so `keybindings.txt` can unbind them. A third gun system next to TaCZ and Superb Warfare (right click fire; whether it ignores a TaCZ gun in hand is inference). It overrides the vanilla loot tables `entities/hoglin` (the hoglin loses leather), `entities/villager` and `blocks/spawner`, injects a biome into the overworld noise settings and has 2 core shaders (behavior with Distant Horizons, Turbo for DH, Oculus and Deeper and Darker untested). No Terramity data in L2 Hostility or Improved Mobs, so bosses (450 to 1000 health) get the generic rules (inference). No release for 23 months, no repository (bugs go to a Discord), and a "v1.0 rework" announced and never shipped. GraveStone Mod with 179 Curios accessories untested. Optional config in `config/`: Mob Griefing, boss health, Can Bosses Despawn, Multiplayer Boss Health Scaling.
- Alternatives: Confluence: Otherworld 1.2.13 (closest copy of Terraria, 46 biomes, needs `portlib` not in the pack: not recommended), Terra Entity 1.2.3, Armageddon (a gate: a boss must die before iron and other tiers can be used, Claimed; cuts across Create, Mekanism and TaCZ, inference), Marium's Soulslike Weaponry 1.4.10 (needs Ranged Weapon API; `@Overwrite` pair on `KeyMapping` against Key Binding Patch), Meet Your Fight 1.6.2, Legendary Monsters 2.2.4, Bosses of Mass Destruction (2024-01), "no mod" (Cataclysm, Mowzie's Mobs, IceAndFire CE, Wither: Reincarnated, Simply Swords, Iron's Spells, TaCZ and Superb Warfare are installed).
- Decision 2026-12-01 (user): add Terramity 0.9.8 with Caelus API 3.2.0 (Modrinth). No key is unbound: C, V and X are limited to a worn item (inference), so they meet the key rule; the clashes are left to the player. No config shipped. Nothing run in the game. Files: `refs/comparisons/terraria-bosses/`.

### nuclear-tech

- Question: add HBM's Nuclear Tech Modernized? (the user, 2026-12-01). Run by `mod-researcher` on haiku with `effort: xhigh`, the first run on that setting. Nothing covered HBM before; the `difficulty-mods` ledger has undecided rows for HBM-NTM-high-edition and Radiach.
- Result: hold. 0.2.1-alpha (Modrinth `hbms-nuclear-tech-modernized`, 2026-08-09, 45 MB, modId `hbm_m`, forge [47.3.31,), 97,495 downloads, side both) is a from-scratch rewrite whose page says "DO NOT use it in your important worlds" and that it "contains very little content". It has radiation, nukes, industry, ores and 20 jigsaw structures, 7 own mixins (inject only), no dimension; a Concepts/Mechanics mod. It duplicates the radiation and reactor content of Mekanism and Mekanism Generators (fission). Its nukes remove and convert terrain (read: `ExplosionNukeRayBatched`, `ExplosionNukeGeneric`), and its ores and dud nukes generate in overworld biomes. 27 open issues, all opened 2026-11-26 to 2026-11-29 (titles only: "Radiation poisoning is constant", "fallout turns water into trinidite and terracotta"). The newer 0.3.0-beta.2 (2026-11-28, 84 MB; RBMK, satellites, Distant Horizons code) is on GitHub only, so packwiz cannot take it under the Modrinth and CurseForge rule; its addon Space-Modernized has 11 dimensions and overlaps Ad Astra.
- Alternatives: HBM 1.20.1 Port (Masala37) 1.0.33-alpha, Muddy Edition 2.0.0-alpha (its page says Forge 47.4.9 and up is incompatible: not a fit), HBM-NTM high-edition 0.4.10-beta (partial port), HBM NTM Rebirth (CurseForge only, jar not read), Nuclear Science 0.9.4 (needs Electrodynamics and Voltaic, overlaps Mekanism Generators fission), Radiach 1.04.0 (radiation survival, overlaps Mekanism radiation), "no mod" (Mekanism radiation and Mekanism Generators fission are installed). HBM NTM CE and Hamster Reloaded have no 1.20.1 build.
- Conflicts and constraints: 0 hard Mixin conflicts against 189 jars (0.2.1, 0.3.0, Space-Modernized and the alternatives); two radiation systems side by side with Mekanism; tag overlap with Mekanism (`ingots/lead`, `ores/lead`, `ingots/steel`, `ingots/uranium`, `ores/uranium`, `storage_blocks/uranium`, `ores/fluorite`), Superb Warfare (steel, lead) and Ad Astra (steel, desh); Almost Unified's choice was not read. Keys: `open_config` is Alt+0 (a number key, against the key rule), V, C and X are limited to worn armor, and R has a raw GLFW listener that `keybindings.txt` cannot unbind. If added, keep `deduplicateShuffledTemplatePoolElementList` off. Nothing was run in the game or on a server; effect on Superb Warfare's `explosion_destroy`, Distant Horizons, Turbo for DH and Oculus is untested.
- Decision: pending (user). Open questions: wait for 0.3.0 on Modrinth or add 0.2.1 now, a second radiation system beside Mekanism, the Alt+0 binding, terrain-removing nukes with `explosion_destroy` on. Files: `refs/comparisons/nuclear-tech/`.

### magic-systems

- Question: which magic mods to add beside Iron's Spells 'n Spellbooks and Botania? The user named Occultism, Blood Magic, Malum and Alchemistry (2026-12-02) and asked whether the current magic is only the scroll-cast type. Goety was added by the main session as the most active necromancy mod. Run by `records-checker`, `mod-researcher` (fan-out stop), six `mod-profiler` runs and `mod-researcher` with `synth`. Nothing covered these mods before.
- Result: hold Occultism, Blood Magic and Goety; reject Malum and Alchemistry; no mod keeps the status quo. Pending the user. Nothing added. 0 hard Mixin conflicts in every pair (188 installed jars, 147 with Mixins).
- Iron's Spells is not scroll-only: spellbook (worn in the Curios slot, mana, cooldown), sword spells (mana only if `swordsConsumeMana`, cooldown x0.5) and scroll (no mana, no cooldown, a recast count); 9 schools, 114 spells, summons. The pack unbinds the spell wheel (R), the cast key (V) and the spell-bar modifier (left Alt) in `keybindings.txt` (lines 18, 30, 39), so a spellbook needs a key the player binds and a scroll needs none. Botania adds the mana network, the Gaia ritual structure and the alchemy catalyst.
- Occultism 1.158.0 (hold): rituals (67 recipes), spirit jobs, storage controller, 16 familiars, Soul Gem; 0 Mixins; needs Modonomicon 1.79.3 and SmartBrainLib 1.15 (new libraries, 0 Mixins). `key.occultism.backpack` is B and works with no item (breaks the key rule; Punchy Moves `free_camera` is B too). A Guardian familiar cancels a lethal hit (1 to 5 lives). The description's void-dimension mining and Dimensional Battlefield are not in 1.158.0. 1.20.1 releases in 2026: 3, last 2026-06-04.
- Goety 2.5.61.1 (hold): necromancy, servants, Soul Energy, bosses, 16 structure sets; most active line (7 builds in 30 days). Totem of Souls and Arca cancel a lethal hit at full Soul Energy. B (`ceaseFire`) and R (`lich.magnet`, `mount.roar`) break the key rule; X is open. `mods.toml` keeps literal `${forge_version_range}` placeholders (the installed Doggy Talents Next has the same pattern), so its load on Forge is unverified.
- Blood Magic 3.3.8-50 (hold): blood as LP, altar, rituals, sigils; no death save, no key bound, no worldgen. A short Soul Network takes HP (1 HP for 1 to 99 LP, ceil(LP/100) above); the Sacrificial Dagger kills at about 2 HP. A dedicated-server crash path (#2194) is open. No 1.20.1 commit since 2026-07-26.
- Malum 1.6.7 (reject): the maintainer wrote "1.20 is unsupported" (#409, 2025-11-23); no 1.20.1 commit since 2025-06-13; needs Lodestone (last 1.20.1 release 2025-02-20), which shares the `renderLevel` path with Oculus, Create and Botania.
- Alchemistry 2.3.4 (reject): a tech mod, not magic; CurseForge only; 1.20.1 unchanged since 2023-09-26; needs ChemLib and AlchemyLib (2024) and a Forge Energy source the pack lacks; machines scan their recipe list every tick (source reading); item tags shared with Mekanism, Superb Warfare and Create.
- Open: the death-save design (Occultism Guardian, Goety Totem and Arca; their order if both are installed is untested); the HP cost of Blood Magic in a hardcore pack; the key unbinds for B and R; a dedicated-server run before Blood Magic. Theurgy, Hex Casting, Hexalia and Spell Engine were found by search and not profiled. Files: `refs/comparisons/magic-systems/`.

### healing-items

- Question: the user asked for healing-item enhancement (2026-12-02) and then for how much and what kind. Run by `records-checker` and `mod-researcher` (3 candidates, no fan-out). Nothing covered these mods before.
- Result: recommend adding Medical Remedies 1.3.0.0; hold Bandagez 0.2.5; reject ShineaL's Bandages 1.0; "no mod" keeps the installed healers (Terramity's The Pill, L2 Hostility's Ring of Healing, Iron's Spells' Heal spells, Aether stones, Superb Warfare's Heal Clip). Pending the user. Nothing added.
- Medical Remedies (about 27 items): the heal applies when the use ends. Medkit 20 HP (and Regeneration I for 45 s), First Aid Kit 16, Bandages 12, Stimpack 8, Band-Aid 4; use time 0.5 to 13.5 s; durable items last 2 to 32 uses; pills, medicines and syringes give Regeneration I, Absorption, Resistance or Speed, or remove effects. No side effects and no injury system. Morphine, which the medkit, first aid kit and medical bag need, comes only from the brewing stand; nothing drops or is traded. No config, key or library; side both; 0 hard Mixin conflicts (its 3 Mixins have no injector).
- Bandagez 0.2.5: heals only through Regeneration (2, 4 or 8 HP over 5 s, use time 2 to 5 s) and adds Bleeding (0.8 HP every 3 s until treated) and fractures (an arm fracture cuts melee damage by 40 %); it touches the TaCZ Bleeding question that is on hold (`refs/notes.md`). ShineaL's Bandages 1.0: a dev build with no source or config, no update since 2024-06-19; Bleeding starts with a 1-in-20 roll on 44 damage types.
- With PlayerRevive: a downed player cannot use an item on self; a helper can treat a downed player with Medical Remedies (shift, within 5 blocks); a heal does not stop the bleed-out timer and a revive sets health to 2, so a heal given while downed is overwritten. Natural regeneration is unchanged by all three; the item heals add to it.
- Open: whether the pack wants injuries (Bleeding, fractures); how strong a heal may be (the medkit fills the whole 20 HP bar in one use); whether a helper may treat a downed player. Files: `refs/comparisons/healing-items/`.

## Controls

### debug-keybind

- Question: add Debug Keybind (Modrinth `debug-keybind`, Boxadactle) to make the F3 debug key and its combos rebindable? What does it need, and does it fit the installed key-handling mods?
- Result: add, with conditions. 17 rebindable keys (F3, Hide GUI F1, 15 combos) with vanilla defaults, client only, 0 hard conflicts against 138 installed jars (BetterF3 shares `handleDebugKeys` with plain injects). The file the user named, 9.1.1, is built for 1.20.2 (bare `/f3` calls two 1.20.2-only methods) and needs BoxLib 11.x, which Modrinth does not list as its dependency. 5.0.0 is built for 1.20.1 with BoxLib inside, but has no `hideGui` field. No other Forge 1.20.1 mod does this.
- Decision 2026-11-27 (user): add. Version 5.0.0 with `pin = true` (the assistant's recommendation; the user told to push and open the PR without naming another). No BoxLib metafile. Nothing shipped.
- Constraints (`refs/notes.md`): do not rebind the Debug key to a combo letter beside BetterF3; keep the pin or add `boxlib` 11.3.2 by hand to move to 9.1.1; its keys are invisible to Key Binding Patch, Controlling and Default Options.
- Not run in the game; first launch is the test (`refs/issues.md`).

## Storage and audio

### backpacks

- Question: Traveler's Backpack or Sophisticated Backpacks, or neither? (the user, 2026-12-01)
- Result: hold. If a backpack is wanted, Sophisticated Backpacks 3.26.22.2264 with Sophisticated Core 1.5.42.2509 (a second mod): 0 hard conflicts against 176 installed jars, about 45 upgrades against Traveler's about 15, up to 120 slots, no passive buffs. Traveler's Backpack 1.20.1-9.1.59 is one jar with sleeping bags, two tanks, tool slots, about 40 skins and its own Curios `back` slot, but its passive abilities are on by default (bat night vision, dragon regeneration and strength). "Neither" is valid: the pack has no storage mod, so capacity stays scarce. Never both: both open on B and both give mobs backpacks.
- Others on Forge 1.20.1: Backpacked (CurseForge only, jar not read), L2 Backpack (uses the installed L2 Library, 0.15 M downloads), Packed Up (needs SuperMartijn642's Core Lib), Reliable Backpacks, yyz's Backpack (beta), Modular Backpacks; none recommended (`products.csv`).
- Constraints (`refs/notes.md`): GraveStone Mod and Traveler's `backpackDeathPlace` (default true) may both claim the backpack; Sophisticated Backpacks buffs mobs that carry one (on by default) beside L2Hostility and Improved Mobs; the keys B, Z, C and X clash with kept keys, which means a rebind only.
- Decision 2026-12-01 (user): add Sophisticated Backpacks 3.26.22.2264 with Sophisticated Core 1.5.42.2509; Traveler's Backpack not taken. Mobs that carry backpacks and the passive effects: the user did not decide, defaults kept. Nothing shipped except records; nothing run in the game. Files: `refs/comparisons/backpacks/`.

### audio-enhancement

- Question: which of ExtraSounds, AmbientSounds, Sounds, Sound Physics Remastered and Audio Improvements overlap, which is better, and what competes with each? (the user, 2026-12-01)
- Result: only ExtraSounds Next 1.5.6 and Sounds 2.2.1 do the same job (UI and interaction sounds, shared hooks, every click would play twice): ExtraSounds Next wins (Sounds is frozen since 2024-11 and needs MRU, all beta). AmbientSounds 6.3.11 (ambience, client, 53 MB, needs CreativeCore, installed) overlaps none of the others. Sound Physics Remastered 1.5.1 (reverb and occlusion, alpha, 1.20.1 code on a branch named `outdated/1.20.1`): test first with TACZ and Superb Warfare gunfire, a Create machine room and a mob crowd; Sound Physics Perfected 1.17.5 is the competitor and was not read. Audio Improvements 2.0.1 (engine tweaks, speed of sound, Doppler, music disc fade): skip unless wanted; open issue 8 says TACZ gun sounds get muffled. AmbientSounds, Sound Physics Remastered and Audio Improvements can run together. 0 hard conflicts for all five against 176 jars.
- Competitors: MAtmos 7.9 for ambience, Sounds or the Enhanced Audio resource pack for UI and effects, Sound Physics Perfected for reverb, Constant Music or True Adaptive Music for the music part of Audio Improvements. Footsteps: only Presence Footsteps (1.0.0 beta on 1.20.1) turned up.
- Constraints (`refs/notes.md`): `side = "client"` by hand for ExtraSounds and AmbientSounds (the jars do not declare it); nothing needs a setting switched on; Sound Physics Remastered may create its config before Default Options runs (check the `Populated` line); test Sound Physics Remastered beside Superb Warfare (both patch `Library.init`) and Audio Improvements (both change `Channel.linearAttenuation`).
- Decision 2026-12-01 (user): add AmbientSounds 6.3.11, Sound Physics Perfected 1.17.5 (the competitor, not Remastered; read before adding, `addendum_2026-12-01.md`: 0 hard conflicts), Audio Improvements 2.0.1 and Presence Footsteps [FORGE] 1.0.0 (a beta). Not taken: ExtraSounds Next, Sounds, Sound Physics Remastered. Presence Footsteps' F10 key is unbound in `keybindings.txt`; nothing else shipped. Nothing run in the game; CurseForge was not checked. Files: `refs/comparisons/audio-enhancement/`.

### bulk-storage

- Question: add Storage Drawers? (the user, 2026-12-01). No comparison covered storage blocks; `backpacks` (Sophisticated Backpacks and Core, added the same day) is the only storage one. Run by `records-checker` and then `mod-researcher` (haiku, `effort: xhigh`); the records brief was spot-checked.
- Result: hold; add Storage Drawers 12.15.1 after a scratch-world run, not blind. 12.15.1 (2026-09-28, release, same file on Modrinth and CurseForge, 4.44 M and 244 M downloads, author Texelsaur) has no dependency (Chameleon code is bundled, 45 classes), 0 Mixins and 0 key bindings (its key items are items). It draws up to 4 3D item models and the quantity text per drawer within 20 blocks.
- Alternatives: Functional Storage 1.2.14 (beta, needs Titanium 3.8.37, a new library): not now. Sophisticated Storage 1.5.25.2254 (needs Sophisticated Core, installed; slot storage; not recommended beside drawers because the job overlaps, but no conflict was found: inference): only if slot storage is wanted. Iron Chests 14.4.4 (2023): reject. Iron Chests: Restocked 5.0.2 (2023-07): not chosen. "No mod" is viable: Create's item vault (20 stacks per block by default), Mekanism's bins (4,096 to 262,144 items by tier) and AE2 are installed.
- Conflicts: 0 hard Mixin conflicts against 194 jars (4,997 Mixin rows); no installed Mixin targets a storage mod class; no tag overlap with Almost Unified. Create threshold switch crash (issue 1305, 12.15.0) was fixed by commit `fa13651` in 12.15.1 (the issue is still open; the link is inference). Claimed, not reproduced: duplication of the new Push and Pull upgrades with a smeltery (issue 1309, 12.15.1; Tinkers' Construct is not installed), a Mekanism logistical transporter freeze (issue 1130, 12.0.3, 2024), Jade count display problems on 1.20.1 (issues 1256, 1306), an FPS cost (issue 1216). Untested: a hopper into a drawer beside Harium's Lithium hopper Mixins, GraveStone with a broken drawer (its contents are in the item's NBT), AE2's storage bus, Create's packager and Mekanism's transporters on drawers (all use the standard item capability: inference). Optimized Block Entities and Chloride's fast chests do not touch drawers (read).
- Settings: none required, nothing for keys. If the scratch test shows Push and Pull duplication: `enableUpgrade = false` in the config group `Upgrades`, sections `Push` and `Pull`, in `config/` (file expected `storagedrawers-common.toml`, not verified).
- Scratch-world test (five checks in `comparison.md`): clean log and Jade counts; vanilla hopper, Mekanism transporter, AE2 storage bus, Create packager and funnel into and out of drawers; Push and Pull upgrades; frame time with 40 or more drawers in view, with and without a shader pack; save and reload.
- Decision 2026-12-01 (user): add Storage Drawers 12.15.1 ("Drawersは入れるか"). The scratch-world run was not made a condition, so it was added on the defaults (no config, Push and Pull on) and the five checks are the gate before the pull request is merged. Sophisticated Storage and Functional Storage stay out; Sophisticated Storage can be added later without a new library. Files: `refs/comparisons/bulk-storage/`.

## Resource packs

### gui-resource-packs

- Question: add and enable Unique Dark Refined and JavaUI at first launch? (the user, 2026-12-01)
- Result: reject JavaUI, hold Unique Dark Refined. JavaUI 1.0 (2025-01-16, `pack_format` 9) keeps all its textures under `textures/gui/sprites/`, the layout of 1.20.2 and later; 1.20.1 reads `widgets.png` and no installed mod uses the sprites, so the pack changes nothing (read from the zip). The 1.20.1 build of Unique Dark Refined is "UD Refined - Lite - 1.20.1" 1.9 (2025-11-04, 5.8 MB, `pack_format` 15): it replaces 49 of the 86 vanilla GUI textures, and also covers Create and the ETF icons, and leaves Sophisticated Backpacks, AE2, JEI, EMI, Curios, Mekanism, Botania, Iron's Spells, TACZ, Touhou Little Maid, Aether and Better Advancements light, so the interface would be half dark. Its language file blanks the container titles and the names of the horse, donkey, mule, llama and camel, and a core shader turns the `0x404040` label text white (inference: white on light in modded screens; Iris documents that it ignores resource-pack core shaders while a shader pack is on; not tested with Oculus). The full version is Patreon only.
- Alternatives: Unique Dark Lite 2.10 (same author, 2026-11-13, 1.04 M Modrinth and 5.58 M CurseForge downloads) covers what Refined covers plus AE2 (38 of 39 GUI textures), JEI (46 of 49), Sophisticated Core (7 of 7, the Sophisticated Backpacks library), Curios (2 of 2), Waystones (3 of 4) and EMI (3 of 8); Default Dark Mode (frozen in 2023) with its Expansion (2026.9.1: Mekanism, Botania, TACZ, Aether; `pack_format` 18); "no pack". Two packs that both change `widgets.png` cannot be stacked: the top one wins whole files.
- Constraints: if one is added later, `side = "client"`, and it sits between `file/Visual Titles 1.3.zip` and `file/AzukiV57.zip` in the `resourcePacks` key of `extra/options.txt`; `incompatibleResourcePacks` stays as it is for a `pack_format` 15 pack. The only shared file with an installed pack is `ja_jp.json` (Japanese Language Pack, which lacks those keys). Nothing was run in the game; legibility with and without a shader pack is untested.
- Decision 2026-12-01 (user): none of them is added. Files: `refs/comparisons/gui-resource-packs/`.

### monster-girls-mobs

- Question: add and enable My Monster Girls 1.4.0? (the user, 2026-12-01)
- Result: add only on conditions. The pack (2025-09-18, 3.3 MB, `pack_format` 15, no repository or tracker, 151 k downloads, Modrinth only) replaces zombie, husk, drowned, skeleton, stray, wither skeleton, enderman, piglin, piglin brute, warden and snow golem with 13 `.jem` models, 24 PNGs and 68 mono `.ogg`. It needs only EMF and ETF (installed), not ESF and not Fresh Animations. It must sit directly after `file/Piglin-Chan.zip`, above Fresh Animations (16 shared paths: Fresh Animations loses 10 mobs) and above Piglin-Chan (both ship `piglin.png`, 64x64 against 128x128; Piglin-Chan keeps only the zombified piglin). The textures on the vanilla paths of zombie, skeleton and piglin are 128x128 atlases, so Twilight Forest (Rising Zombie, Loyal Zombie, Lich Minion, skull candles), vanilla skull blocks, Iron's Spells summons and Simply Swords' Caelestis Hollow probably show scrambled textures (inference). Six mobs have emissive `_e` textures that do not glow under Flerovium (issue 56). The content is textures, models and sounds only; the models have a modelled bust and hips, nothing explicit was seen, the Modrinth tag is "cursed".
- Alternatives: (Pie's) Female Mobs 1.4 (7 mobs, no sounds, needs Respackopts, which needs Connector, not in the pack), Human Player Mobs 4.8.5 (not a drop-in: four packs plus micro packs), Cute Mob Models 1.0 (replaces the Melody packs), Zombie Girls 1.4 (zombie, husk and drowned only), "no pack" (keeps Fresh Animations and Piglin-Chan intact). The CurseForge listing was not found.
- Constraints: no overlap with Iron Girl, Fresh Maids or the Melody packs, and no sound overlap with any installed pack. Presence Footsteps targets all entities and may mask or double the zombie and husk steps (unresolved).
- Decision 2026-12-01 (user): not added. Files: `refs/comparisons/monster-girls-mobs/`.

## Statements in the comparisons that are out of date

- "Create is not installed" (create-flywheel, flywheel-shader-compat, igpu-culling): Create 6.0.8 was added 2026-11-23.
- "The pack has no `defaultconfigs/` folder" (mob-difficulty, difficulty-mods, superb-warfare): the folder exists now (CLAUDE.md, Structure). A global data pack channel is still not in the pack.
- "The Immersive Vehicles content pack is chosen later" (vehicles): chosen in iv-car-packs.
- "The pack's GeckoLib 4.8.5 wins over Superb Warfare's bundled 4.4.6" (superb-warfare, content-additions): it wins, and Superb Warfare 0.8.9.2 then crashes at launch on 4.8.5. The pack pins GeckoLib 4.8.4 (`refs/notes.md`, `refs/issues.md`).
- "RenderScale is not installed" (ultra-high-res-screenshot): RenderScale 2.0.0-beta.1 was added 2026-11-26.
- "The pack has no backpack and no storage mod today" and "No installed backpack or storage mod exists" (backpacks, `comparison.md` and `00_scope.md`): Sophisticated Backpacks and Sophisticated Core were added 2026-12-01.
- "24 Lodestone crash" (difficulty-mods, `comparison.md:34`): it is not a Lodestone issue; Lodestone #24 is a merged pull request (magic-systems, Malum profile).
- Jar and metafile counts (91, 111, 118, 124, 132, 135) are snapshots; 136 on 2026-11-25.

## Interrupted runs (2026-11-26)

Five `mod-researcher` runs started on 2026-11-26 (melee-combat, tacz-addons, ally-power, boss-content, enchantment-tooltips) stopped at the usage limit before any `comparison.md` was written. `ally-power/`, `boss-content/` and `enchantment-tooltips/` hold their scripts and raw data; `melee-combat/` and `tacz-addons/` left no files. The user added the mods on their word (see `refs/notes.md`, "Added 2026-11-26: content, companions and TaCZ add-ons"). Rerun a topic only if its result is wanted: nothing here is a result.

## Keeping this index current

- When a comparison is added, add its row, section and folder to this file in the same change, and its row in Candidates and checks: the candidates with their outcome, and a mark for each check taken from what the file says it did and did not do (its `Not checked` or `Coverage` section, the Mixin scan line, the platforms it counted downloads on).
- When the user decides (add, hold, reject), update Status and Decision here, the outcome words in its row of Candidates and checks, and the matching section of `refs/notes.md`.
- When a later change makes a check stale (a new Mixin scan, a jar read afterwards, mods added after the scan), update the mark and the Gaps cell of that row.
- When a mod named here is removed, say so in its section.
