# Comparisons index

One-page summary of every comparison in `refs/comparisons/`. Read this first. Open a topic folder only when the evidence behind a result is needed. Install state was checked against `mods/`, `resourcepacks/` and `shaderpacks/` on 2026-11-25 (136 mod metafiles; 135 after Craftspeed was removed on 2026-11-26). Where the table here and a `comparison.md` differ, the later date wins; `refs/notes.md` holds the decisions made after each comparison.

## How to use

- Before adding, removing or replacing a mod, find its topic below. If a row covers the candidate, the comparison was done: do not redo it, and do not add the mod without the user's approval (see CLAUDE.md, Mod Addition).
- A result is a recommendation plus the user's decision. Status says which one holds now.
- Every comparison is provisional: research dates are 2026-11-22 to 2026-11-25 and nothing was run in the game. Facts come from reading jars, zips, source and platform pages. Evidence levels used in the files: Measured (counts, dates, hashes), Measured by reading (mixin targets, config keys, zip contents), Claimed (an author's statement), inference (reasoned, not checked).
- A "hard conflict" in the mixin scans means two mods hook the same call with `@Redirect` or `@ModifyConstant`, or one uses `@Overwrite` on a method the other hooks. Two plain injects on the same method are shared, not a conflict. A scan says nothing about behavior, registries or world generation.

## Folder layout

Each topic is `refs/comparisons/<topic>/`.

| File | Content |
| --- | --- |
| `comparison.md` | The result. Always present |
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
- Jar and metafile counts (91, 111, 118, 124, 132, 135) are snapshots; 136 on 2026-11-25.

## Interrupted runs (2026-11-26)

Five `mod-researcher` runs started on 2026-11-26 (melee-combat, tacz-addons, ally-power, boss-content, enchantment-tooltips) stopped at the usage limit before any `comparison.md` was written. `ally-power/`, `boss-content/` and `enchantment-tooltips/` hold their scripts and raw data; `melee-combat/` and `tacz-addons/` left no files. The user added the mods on their word (see `refs/notes.md`, "Added 2026-11-26: content, companions and TaCZ add-ons"). Rerun a topic only if its result is wanted: nothing here is a result.

## Keeping this index current

- When a comparison is added, add its row, section and folder to this file in the same change.
- When the user decides (add, hold, reject), update Status and Decision here and the matching section of `refs/notes.md`.
- When a mod named here is removed, say so in its section.
