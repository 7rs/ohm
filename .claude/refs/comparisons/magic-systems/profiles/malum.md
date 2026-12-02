# Profile: Malum (slug `malum`), topic magic-systems

Stopper: none. The newest 1.20.1 Forge file (Malum 1.20.1-1.6.7) reads as loadable on Forge 47.x and Minecraft 1.20.1 from its `mods.toml`. It has a mandatory dependency that is not installed (Lodestone, `lodestonelib`), so it does not load alone. Nothing was run in the game.

Profiled on 2026-12-02. Work folder (downloads and clones, untrusted, read only): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/malum/`. The Lodestone library is profiled inside this file because Malum needs it.

Labels: [Measured] (counts, dates, hashes, version strings), [Measured by reading] (jar or source contents), [Claimed] (an author's or a listing's statement, or a user's report), [inference].

## 1. Identity

- [Measured] Name: Malum. Slug `malum`. Kind: mod (magic). Author: SammySemicolon (`mods.toml`: "Sammy Semicolon"). Not in `mods/` (not installed).
- [Measured] Modrinth: https://modrinth.com/mod/malum (project id `jgzwYsAN`). CurseForge: https://www.curseforge.com/minecraft/mc-mods/malum (project id 484064).
- [Measured] Repository: https://github.com/SammySemicolon/Malum-Mod. Default branch `1.21.1`. The 1.20.1 line is branch `1.20.1` (Forge). Other branches include `1.20.1-fabric` and `1.6-1.20.1-fabric` (Fabric, not used).
- [Measured] Official site: none found. The Modrinth and CurseForge records list no website. The description links a Discord (https://discord.gg/JFMwSQsebV) and a Patreon. Neither is a wiki.
- [Measured] Wiki: a GitHub wiki, https://github.com/SammySemicolon/Malum-Mod/wiki, by the author. It has two pages: "Home", which holds one line ("Welcome to the Malum-Mod wiki!!!"), and "Kube JS", which showed a loading error. Modrinth `wiki_url` is empty. Counts as an official wiki under the CLAUDE.md rule, but with almost no content.
- [Measured by reading] License: `LICENSE.txt` on the 1.20.1 branch is LGPL v3. `mods.toml` says "All Rights Reserved". Modrinth says LGPL-3.0-or-later. CurseForge has no license. The metadata and the source disagree.
- [Measured] Modrinth categories: decoration, equipment, magic (additional: adventure, technology, worldgen). Client and server both required on Modrinth. `mods.toml` has no `clientSideOnly`.
- [Measured] Required library: Lodestone. Modrinth https://modrinth.com/mod/lodestonelib (project id `bN3xUWdo`), CurseForge slug `lodestone`, repository https://github.com/LodestarMC/Lodestone, GitHub wiki https://github.com/LodestarMC/Lodestone/wiki (13 pages per a WebFetch summary; Modrinth `wiki_url` points to it). Discord https://discord.gg/R6YByhkWsq. No official site field. License: Modrinth LGPL-3.0-only, repository `LICENSE.txt` LGPL v3, `mods.toml` "GPLv3". Modrinth categories: library. Client and server both required.
- [Measured] Required library: Curios API (Modrinth `vvuO3ImH`, slug `curios`). Installed as `curios-forge-5.14.1+1.20.1.jar`.

## 2. Release

- [Measured] Newest 1.20.1 Forge file: Modrinth version `1.20.1-1.6.7` (id `U88VbrNU`), file `malum-1.20.1-1.6.7.jar`, 26,296,223 bytes, published 2025-06-13, release type `release`, loader `forge` only.
- [Measured] Hashes: sha1 `ecf1d9a6e4e69119f9583f90b9587107a75d8195` (computed here, equal to Modrinth). sha512 begins `76b3a9d6fad5a4f0e1a24dd4ff40b321` (computed here, equal to Modrinth for those 32 hex characters).
- [Measured] CurseForge has the same file (id 6646111, uploaded 2025-06-13 06:55:56 UTC). Its tags list NeoForge as well. The jar has only `META-INF/mods.toml` and no `neoforge.mods.toml`, so the NeoForge tag does not match the jar.
- [Measured] Other 1.20.1 Forge builds on Modrinth (7 in total, all release): 1.6.6 (2025-02-20, forge), 1.6.5.1 (2024-11-23, forge), 1.6.5 (2024-10-26, forge and neoforge), 1.6.4 (2024-10-17, forge and neoforge), 1.6.3 (2024-09-12, forge and neoforge), 1.6.2 (2024-07-04, forge; optional dependency Fusion). CurseForge lists the same 1.20.1 Forge line.
- [Measured] Newest Malum overall: 1.8.2 (2026-01-12, NeoForge, Minecraft 1.21.1). Not for this pack.
- [Measured by reading] `META-INF/mods.toml` of 1.6.7: `modLoader="javafml"`, `loaderVersion="[47,)"`, modId `malum`, version `1.20.1-1.6.7`. Dependencies: forge `[47,)` (mandatory, both sides), minecraft `[1.20.1,1.21]` (mandatory, both), lodestone `[1.20.1-1.6.4,)` (mandatory, both), curios `[5.7.0,)` (mandatory, both), fusion `[1.0.0,)` (optional, side CLIENT).
- [Measured by reading] The jar bundles `META-INF/jarjar/mixinextras-forge-0.3.2.jar` (MixinExtras, jar-in-jar). Mixin configs `malum.mixins.json`: required true, compatibilityLevel JAVA_17, minVersion 0.8.5, refmap `malum.refmap.json`; 7 common and 10 client mixins.
- [inference] Loads on Forge 1.20.1: the ranges fit Forge 47.4.28 and Minecraft 1.20.1. Not run. It needs Lodestone to start.
- [Measured] Lodestone newest 1.20.1 Forge file: `lodestone-1.20.1-1.6.4.1.jar`, Modrinth version `1.20.1-1.6.4.1` (id `dRIycWqx`), 670,934 bytes, published 2025-02-20, release, loader forge. sha1 `e6346060ae70cbf103b231d8a1536bcd044c84a8` (computed, equal to Modrinth). sha512 begins `fec5107deb73c06c4b1756349cb874e0` (equal). An earlier file with the same version number exists (Modrinth `riljz5Ik`, 2024-11-23, different sha1). CurseForge has the 2025-02-20 build (id 6213794). The jar has only `META-INF/mods.toml`, Forge only.
- [Measured by reading] Lodestone `mods.toml`: `modLoader="javafml"`, `loaderVersion="[47,)"`, modId `lodestone`, version `1.20.1-1.6.4.1`. Dependencies: forge `[47,)` and minecraft `[1.20.1,1.21]`, both mandatory, side BOTH. No other dependency. No `clientSideOnly`. Manifest timestamp 2025-02-20T16:58:26+0100.
- [Measured] Lodestone newest overall: 1.8.2 (2026-01-12, NeoForge, 1.21.1).

## 3. Downloads and future

- [Measured] Downloads (2026-12-02): Malum 625,757 on Modrinth (followers 459; project published 2024-06-14; project `updated` 2026-01-12). Malum 9,465,433 total on CurseForge (api.cfwidget.com). Lodestone 1,969,355 on Modrinth. Lodestone 14,229,146 total on CurseForge.
- [Measured] Last release for 1.20.1: 2025-06-13 (1.6.7), 17 months 19 days before the count. Lodestone's last 1.20.1 release: 2025-02-20.
- [Measured] Last commit on the 1.20.1 branch: `c62ce3e2` "Fix some recipes", 2025-06-13 08:53:55 +0200, by SammySemicolon. Nothing on 1.20.1 after that date. Its `gradle.properties` has `modVersion=1.6.7` and `lodestoneVersion=1.6.4.1.256`.
- [Measured] Last commit on the default branch 1.21.1: `d6c65673` "Side wool and wind servo tweak", 2026-11-30 02:11:34 -0500.
- [Measured] Lodestone: the 1.20 branch's last commit is `1980158` (2025-08-10, a merge of PR #61). The jar's commit is `e42fd7b` (2025-02-20, "Update ItemStackMixin.java"). After it, 4 commits on the 1.20 branch and none of them changes `src/main/java` (`git diff` is empty), so the source read below matches the jar. Default branch 1.21: `662815dd` (2026-11-23).
- [Measured] Open issues (GitHub search header, 2026-12-02): Malum 88 open; Lodestone 20 open.
- [Measured] Open Malum issues that name 1.20.1 in title or body: #502 (2026-11-03), #453 (2026-04-15), #389 (2025-07-18), #387 (2025-07-11), #340 (2025-01-30), #344 (2025-02-06). Recent 1.21.1 items (not this line): #503 (2026-11-09), #499 (2026-09-29), #496 (2026-09-21), #477 (2026-06-12).
- [Measured] Recent Lodestone issues: #85 (2026-11-10), #84 (2026-10-27), #83 (2026-10-11), #82 (2026-10-10, 1.21.1), #80 (2026-08-07, 1.21.1).
- [Claimed] Direction, in issue replies by the maintainer:
  - #409 (closed 2025-11-23): "1.20 is unsupported". This is the only written statement about 1.20.1 from the maintainer.
  - #391 "Latest update for 1.20.1?" was closed as "not planned" on 2025-08-16. The maintainer wrote nothing. A user quotes the developer on 2025-08-13: no plans to backport the most recent update (second-hand, not the maintainer's own words).
  - #402 (closed 2025-11-22): "Adjusted in 1.21 1.8", about the Runewood tree spawn rate, on the 1.21 line.
  - #392 (2025-08-16, 1.21.1 issue): "it's the deferred renderer ... we have it hooked up to the iris pipeline in 1.20.1, just need to port it". This is about the 1.21.1 port.
- [inference] The 1.20.1 line has no commit since 2025-06-13, so the 1.21 changes (for example the #402 change) are not in the 1.20.1 jar.

## 4. Function

- [Claimed] What it is: "a dark magic mod centered around spirit arcana; a dark study of soul magic" (Modrinth). CurseForge: "spirit arcana", paracausal energy from the soul.
- [Measured by reading] Spirit drops. `SpiritHarvestHandler.spawnSpiritsOnDeath` (LivingDeathEvent) spawns spirits for a dead non-player mob only when `exposedSoulDuration > 0`. It uses the attacker's weapon (`SoulDataHandler.getSoulHunterWeapon`) and then marks the entity `soulless`, so it spawns once.
- [Measured by reading] Exposure comes from two places:
  - Hurt by a damage type in the `malum:can_soul_shatter` tag: scythe_melee, scythe_sweep, voodoo, voodoo_playerless, hidden_blade_counter (`SoulDataHandler.exposeSoul(LivingHurtEvent)`).
  - Iron's Spells damage: `IronsSpellsCompat.spellDamage` on Iron's SpellDamageEvent exposes the target when the config is on. The target is a player (`ironsSpellbooksPlayerSpiritDrops`, default true) or not a player (`ironsSpellbooksNonPlayerSpiritDrops`, default true). `exposeSoul(LivingEntity)` sets 200 ticks.
- [Measured by reading] Spirit data per entity: `data/malum/spirit_data/entity/` (782 entries in the jar, files and folders, many for mobs of other mods). Entities without data use category defaults (`defaultSpiritValues`, default true).
- [Measured] Recipe folders in the jar: `spirit_infusion` 99, `spirit_transmutation` 68, `spirit_crucible` 24, `runeworking` 25, `void_favor` 13, plus compat folders (`create` 27, `tconstruct` 15, `jeed` 10, `farmersdelight` 3).
- [Measured by reading] Totems and rites: classes `TotemBaseBlock`, `TotemPoleBlock`, `TotemicRiteEffect`, `TotemicRiteType`, `TotemicStaffItem`, `TotemicRuneCurioItem`, `TotemicSpiritInfusionRecipes`. Curios: the jar has item tags only (belt, brooch, charm, necklace, ring, rune); no slot definitions.
- [Measured by reading] Codex: Encyclopedia Arcana, given by the first undead kill (`enableCodexDrop`, default true).
- [Measured by reading] Soul ward (`SoulWardHandler`): damage taken is multiplied by `soulWardPhysical` (0.7) or, for damage in `forge:is_magic`, by `soulWardMagic` (0.1). It recovers one point per `soulWardRate` (100) ticks. Touch of Darkness (`TouchOfDarknessHandler`) sets gravity and affliction values for entities standing in the Weeping Well goop, and counts the time players spend near a well.
- [Measured by reading] Entities: 12 entity types (`EntityRegistry`): 2 boats, natural spirit item entity, 2 nitrates, scythe boomerang, pneuma void, hidden blade delayed impact, thrown gluttony, 3 bolts. Block entities: 18 registration lines (`BlockEntityRegistry`). 59 source files use a Lodestone particle builder or emitter. 2 files reference light emission.
- [Measured by reading] Shaders: two core shaders (`TOUCH_OF_DARKNESS`, `DISTORTION`) are registered through Lodestone's `RegisterShadersEvent`.
- [Measured by reading] Worldgen in the jar: runewood trees (`runewood_tree`, `rare_runewood_tree`, `azure_runewood_tree`, `rare_azure_runewood_tree`; biome modifier `add_features` at `vegetal_decoration`, biomes `#malum:has_runewood`); ores (blazing quartz, brilliant, cthonic gold, natural quartz, soulstone in `underground_ores`, deepslate variants); quartz geode and deepslate quartz geode. Totals: 10 configured features, 11 placed features, 11 forge biome modifiers.
- [Measured by reading] Structure `weeping_well`: structure set `random_spread`, spacing 8, separation 6, salt 4206969; biomes `#minecraft:is_overworld`; step `underground_structures`; y -50 to -20; no monster or creature spawns inside. No config switch for worldgen (datapack only).
- [Measured by reading] `ItemStackMixin` is listed in `malum.mixins.json` but its hook is commented out in the source (the jar matches the source: 641 of 642 top-level names, the one missing is `WeepingWellFeature`, fully commented out).
- [Claimed] Description versus source: the Modrinth text names runewood trees, cthonic gold, soulstone and natural quartz; all four exist in the jar. The text says Lodestone and Curios are needed; `mods.toml` agrees.
- [inference] Not in the code: a second spirit school, a worldgen switch, and any 1.20.1 change after 2025-06-13.

Lodestone (library), function as a dependency:

- [Measured by reading] `mods.toml` describes it as "A library containing various utilities." Source (`e42fd7b`): world particles (`LodestoneWorldParticle`), screen particles (`ScreenParticleHandler`), deferred particle and batch buffers (`DELAYED_RENDER`, `LATE_DELAYED_RENDER`), a post-process hook (`LevelRenderer.renderLevel` injection before `PostChain.process`), a custom GLSL preprocessor for post shaders (`EffectProgramMixin.compileShader`), screenshake, fire overlay offset, ghost blocks, world events, placement assistant, attribute tooltip helper (`AttributeLibClientMixin`, @Pseudo), block-entity range helpers, and the held state of the attack and use keys.
- [Measured by reading] Shader path: with `oculus` loaded, `OculusCompat.isShadersEnabled()` calls `Iris.getIrisConfig().areShadersEnabled()`. Shaders on: batches are drawn on `RenderLevelStageEvent.AFTER_LEVEL`. Shaders off: batches are flushed on `AFTER_WEATHER`.
- [Measured by reading] Embeddium or Rubidium loaded (`LARGER_BUFFER_SOURCES`): each render type gets a `BufferBuilder` of 2,097,152 bytes (2 MiB). Otherwise the render type's own size.
- [Measured by reading] `copyDepthBuffer` copies the main render target's depth into a Lodestone target at each flush. Per-tick and per-frame handlers: `PlayerTickEvent` (click timers), `LevelTickEvent` (world events, END phase, server), `ClientTickEvent` (key state, one packet per change), `RenderTickEvent` (screen particles and tick counter), `RenderLevelStageEvent` (2 handlers).
- [Measured by reading] Client config (`lodestone-client.toml`, `ModConfig.Type.CLIENT`): `client/graphics/particle.buffer_particles` = true (comment: "could cause issues with mods like sodium"); `client/graphics.experimental_fabulous_layering` = false; `client/graphics/fire.fire_overlay_offset` = 0.0 (0 to 1); `client/screenshake.screenshake_intensity` = 1.0 (0 to 5); `client/screen_particles.enable_screen_particles` = true.

## 5. Defaults

- [Measured] Malum key bindings: none. `javap` on the 1.6.7 jar finds no `KeyMapping` constructor and no `RegisterKeyMappingsEvent`. Lodestone has none either. Malum's codex reads the player's own keys: `keyInventory` (closes the codex, `AbstractMalumScreen`), `keyLeft` and `keyRight` (page turns, `EntryScreen`). Lodestone reads `keyAttack` and `keyUse` as held state (`LodestonePlayerDataCapability`). The pack sets none of these keys: `config/defaultoptions/keybindings.txt` (46 lines) and `config/defaultoptions/extra/options.txt` have no line for them. So the key rule (`.claude/refs/notes.md:11`) has nothing to check for either mod.
- [Measured by reading] Malum config, client (`malum-client.toml`): `client/codex` `bookTheme` = default; `scrollDirection` = false.
- [Measured by reading] Malum config, common (`malum-common.toml`): `enableCodexDrop` = true; `noFancySpirits` = false; `noFancySpiritsTotem` = true; `lameSpawners` = false; `defaultSpiritValues` = true; `soulWardPhysical` = 0.7; `soulWardMagic` = 0.1; `soulWardRate` = 100; `ironsSpellbooksPlayerSpiritDrops` = true; `ironsSpellbooksNonPlayerSpiritDrops` = true.
- [Measured by reading] Main features on at defaults: spirit drops (through Iron's exposure, on by default), the codex drop, the soul ward, the Weeping Well and the ores and trees (no switch in config). Spirits take item form only with `noFancySpirits`.
- [Measured by reading] Config file names by Forge convention (inference): `malum-client.toml`, `malum-common.toml`, `lodestone-client.toml`. Malum and Lodestone register no SERVER-type config (no `serverconfig/` files). Both create their client file at launch, so under the CLAUDE.md rule a client copy in `extra/config/` would be skipped (the Chloride and Oculus case). Nothing is shipped now (no file in `config/` or `extra/config/`).

## 6. Dependencies and side

- [Measured] Malum, from `mods.toml`:
  - Forge `[47,)`: installed (Forge 47.4.28), in range.
  - Minecraft `[1.20.1,1.21]`: in range.
  - Lodestone `[1.20.1-1.6.4,)`, mandatory: NOT installed (no `lodestone` or `lodestonelib` metafile). Lodestone 1.20.1-1.6.4.1 satisfies the range once added.
  - Curios API `[5.7.0,)`, mandatory: installed 5.14.1, in range. The pack's rule that Curios stays exactly 5.14.1 (`.claude/refs/notes.md:123`) is not affected: Malum needs no change.
  - Fusion (`fusion`) `[1.0.0,)`, optional, client: not installed; not required.
- [Measured] Lodestone requires only Forge `[47,)` and Minecraft `[1.20.1,1.21]`. Oculus, Curios and Embeddium are read with `ModList.isLoaded`, not required.
- [Measured] GeckoLib: neither mod declares or references it. The GeckoLib pin (4.8.4, `.claude/refs/notes.md:134`) is not affected.
- [Measured] No installed metafile names Lodestone or Malum, and no installed Mixin row targets a class of `com.sammy.malum` or `team.lodestar`. Whether another installed jar uses Lodestone's API without a mixin was not checked.
- [Measured] MixinExtras: none installed as a separate mod (no metafile). Malum bundles 0.3.2 (jar-in-jar). Other installed jars bundle MixinExtras too (`.claude/refs/notes.md`, Punchy Moves). The bundled versions were not compared.
- [Measured by reading] Side: `both` for Malum and for Lodestone (Modrinth client and server required; `mods.toml` has no `clientSideOnly`). Client-only parts inside: Malum's 10 `client` mixins and its client config; Lodestone's 11 `client` mixins and its client config. Both mixin configs are required: true.

## 7. Conflicts with the installed mods

Same function:

- [Measured] No installed mod has a spirit or soul system. The installed magic mods are Iron's Spells 'n Spellbooks 3.16.4 (spells, mana, schools), Botania 456 (mana) and Touhou Little Maid: Spell (maid spells). None is the same function.
- [Measured by reading] Iron's Spells schools, from source at tag `v1.20.1-3.16.3` (the nearest tag; the installed 3.16.4 jar was not read for this): FIRE, ICE, LIGHTNING, HOLY, ENDER, BLOOD, EVOCATION, NATURE, ELDRITCH. Its `RaiseDeadSpell` is in the BLOOD school and `SoulfireRaySpell` in FIRE. Malum has no school system.
- [Measured by reading] Iron's Spells and Malum share code, not a function: Malum reads Iron's staffs, generates Iron's mana, recovers Iron's spell cooldowns (Replenishing enchantment) and adds spell power from Malum's soul hunter and gluttony effects, only when `irons_spellbooks` is loaded.
- [inference] Iron's damage types are `irons_spellbooks:*_magic` (`ISSDamageTypes`). No `forge:is_magic` or `minecraft:magic` tag in the installed jars lists them (the tag files found are in the L2 Complements and L2 Hostility jars, and vanilla's pair in Lodestone). So the soul ward's magic factor (0.1) probably does not apply to Iron's damage, and its physical factor (0.7) probably does.
- [Measured] Options installed mods already ship that cover spirits: none.

Mixin scan (`mixin_scan.py` and `mixin_overlap.py`, `.claude/refs/comparisons/magic-systems/scripts/`):

- [Measured] Installed index: 188 jars, 147 with Mixins, 10,992 rows (`installed-mixins.tsv`).
- [Measured] Malum jar: 46 rows (17 CLASS, 29 method rows: Inject 10, ModifyArg 6, WrapOperation 3, ModifyVariable 2, ModifyReturnValue 2, Accessor 2, Invoker 2, ModifyExpressionValue 1, WrapWithCondition 1). Lodestone jar: 44 rows (16 CLASS, 28 method rows: Inject 19, ModifyVariable 7, ModifyArg 2).
- [Measured] `mixin_overlap.py` on the names as written: Malum 55 installed pairs on the same class and method, 0 hard. Lodestone 159 pairs, 0 hard.
- [Measured] Second pass (`srg_join.py`, in this profile's work folder, joins the candidate's own refmap so SRG and Mojmap spellings both match): Malum 54 installed rows share a class and method (8 only by SRG spelling), 0 hard. Lodestone 112 rows (18 only by SRG spelling), 0 hard. Overwrite on any hooked method of either jar, in either spelling: 0.
- [Measured] Hard-conflict rows quoted: none. The definition is `.claude/refs/comparisons/index.md:11`.
- [Measured] SRG-spelled rows in the index: 653 rows (601 outside BadOptimizations, 52 in it). The name scan cannot match them. The join above covers the classes these two jars hook, and nothing else.

Read by hand (the overlaps on the classes these features depend on; not hard by the rule, shared or same call):

Malum:
1. `Player.attack`, Malum ModifyArg on the `Entity.hurt` call (scythe and spirit damage). Botania ModifyArg on the same call: both chain, order and effect not read. Simply Swords Inject on the method (SRG `m_5706_`). Vanilla Backport WrapOperation (`resetAttackStrengthTicker`) and Better Combat Redirects (`getMainHandStack`, `setStackInHand`) are other calls.
2. `ItemInHandRenderer.renderArmWithItem` (Malum ModifyVariable at HEAD) and `ItemInHandLayer.renderArmWithItem` (Malum Inject at HEAD). Other installed hooks on the same methods: Superb Warfare ModifyVariable (HEAD), Oculus Inject (HEAD), Punchy! FPA Inject (HEAD) and Redirects (`renderPlayerArm`, `isUsingItem`), TenshiLib ModifyVariable (`isUsingItem`), Iron's Lib WrapOperation and Inject, ParCool Inject, Vanilla Backport WrapOperation and Inject, Entity Model Features Inject (SRG `m_117184_`), Punchy! Moves WrapOperation. None on the same call as Malum. The hand-render reports (Malum #359 and #409) sit on this method cluster. Which pair causes them is not known [inference].
3. `Explosion.finalizeExplosion` (Malum ModifyArg on `BlockState.getDrops` and two `Block.popResource`, and Inject at HEAD), and `Explosion.<init>` (Inject at RETURN). Vanilla Backport Inject (`ProfilerFiller.push`). Harium Inject on `<init>` (TAIL) and Redirect and ModifyConstant on `collectBlocksAndDamageEntities` (another method). Wither Reincarnated ModifyArg on `explode` (another method). No shared call.
4. `Font$StringRenderOutput.accept` (Malum ModifyExpressionValue, two WrapOperations, WrapWithCondition, Inject at RETURN; codex text). Chloride Inject (HEAD) and Jade Inject (INVOKE) on the same method. ImmediatelyFast Redirects on `MultiBufferSource.getBuffer` and `Font.getFontSet` (SRG `m_6411_`, taken to be `accept` [inference]). None is a call Malum hooks.
5. `LivingEntity.eat` (Malum Inject HEAD), `LocalPlayer.hasEnoughFoodToStartSprinting` (Malum Inject HEAD), `ForgeGui.renderFood` (Malum ModifyArg; ImmediatelyFast Inject on the method), `ElytraLayer.getElytraTexture` (Malum Inject RETURN; Aether Inject on the method). Shared, not on the same calls.
6. `ClientPacketListener.handleEnabledFeatures` (Malum WrapOperation on `FeatureFlagRegistry.fromNames`) and `FeatureFlagSet` equals and hashCode (Malum ModifyReturnValue): no installed row in the index.
7. Overwrites on Malum's hooked methods: none. BadOptimizations' SRG Overwrites are entity-data getters (Entity 13, Player 6, LivingEntity 7); their bodies read `bo$` fields [inference from the method bodies; the SRG-to-Mojmap map was not read]. None is `eat`, `attack`, `aiStep` or an explosion method.
8. Data overlap: the 10 vanilla recipe IDs Malum overrides (comparator, daylight_detector, diorite, granite, lead, magma_cream, observer, quartz_block, slime_block, sticky_piston) are not in any installed jar (name check of the installed jars).

Lodestone:
1. `LevelRenderer.renderLevel`: Lodestone Inject at HEAD and Inject at INVOKE `PostChain.process(F)V`. Installed hooks on the method: Oculus (Inject HEAD, Inject on `RenderSystem.clear`, Inject on `renderEntity` twice, ModifyArg on `MultiBufferSource.getBuffer`, Redirect on `ParticleEngine.render`); Create (plain Inject on the same `PostChain.process` call); Chloride (Redirect on `entitiesForRendering`); Flerovium (Redirect on `long2ObjectEntrySet`); OBE (WrapOperation on `getRenderableBlockEntities`); Create Steam 'n' Rails (WrapWithCondition on `renderHitOutline`); Embeddium (Inject and ModifyVariable on the `globalBlockEntities` field); Botania (Inject on `applyModelViewMatrix`); Immersive Vehicles (Inject HEAD, INVOKE, TAIL); Enhanced Celestials (Inject TAIL). Entity Texture Features and Simply Swords inject the SRG name `m_109599_` (renderLevel) with plain Inject. No Redirect or ModifyConstant sits on a Lodestone call. Embeddium's 11 Overwrites on LevelRenderer (SRG `m_109821_`, `m_109825_`, `m_172993_`, `m_194338_`, `m_109494_`, `m_109490_`, `m_109732_`, `m_109501_`, `m_202430_`, `m_109820_`) are on other methods: none is `m_109599_`.
2. `EntityRenderDispatcher.render`: Lodestone Inject at INVOKE `EntityRenderer.render`. Timeless & Classics Zero WrapOperation on the same call (not hard; the order not read). Entity Model Features and Entity Texture Features inject SRG `m_114384_` (plain Inject and ModifyExpressionValue). Iron's Lib Inject HEAD and RETURN. Oculus Inject and ModifyVariable on `pushPose` and `popPose` (other calls).
3. `ScreenEffectRenderer.renderScreenEffect` and `renderFire`: Lodestone Inject at `isSpectator` and `translate`; Punchy! FPA Redirect on the `renderFire` call (another call); Iron's Lib ModifyExpressionValue on a field of `renderFire` (another point).
4. `Camera.setup`: Lodestone Inject at RETURN. Shoulder Surfing Reloaded Redirect on `Camera.move(DDD)`, Small Ships WrapOperation on `Camera.setPosition(DDD)` (other calls), Create ModifyArg, Ad Astra Inject TAIL.
5. `Entity.baseTick`: Lodestone Inject at INVOKE `updateSwimming`. Harium Inject at INVOKE `hasVehicle` and Redirect at INVOKE `shouldSpawnSprintingParticles` (other calls). Bedrockoid and Vanilla Backport Inject at TAIL. Simply Swords Inject (SRG `m_7355_`).
6. `BlockItem.place`: Lodestone ModifyVariable (`getPlaceSound`) and Inject (`Level.playSound`). Bedrockoid WrapOperation (`BlockState.getSoundType`) and Create Inject HEAD: other calls.
7. `MultiPlayerGameMode.continueDestroyBlock`: Lodestone ModifyVariable and Inject on `SoundManager.play`. Punchy! FPA Inject on the method (the call was not compared).
8. `ItemStack.getTooltipLines` (Lodestone ModifyVariable twice; Simply Swords Inject SRG `m_41651_`; Deeper and Darker Inject). Shared.
9. `GuiGraphics.renderItem`, `Gui.renderHotbar` (Lodestone Inject, shared with Immersive UI, AE2, ImmediatelyFast and Smooth GUI).
10. No installed hook in the index: `EffectProgram.compileShader` (Lodestone ModifyArg), `GameRenderer.resize` (Lodestone Inject HEAD), `Entity.playStepSound`, `LivingEntity.playBlockFallSound` (Lodestone ModifyVariable and Inject).
11. Overwrites on Lodestone's hooked methods: none (both spellings). Mixin configs: `lodestone.mixins.json` required true, minVersion 0.8.5, JAVA_17; no `plugin` key.

Data (Measured):
- Tags: Malum adds `forge:items/ingots` (`malum:soul_stained_steel_ingot`, `malum:hallowed_gold_ingot`), `forge:items/nuggets/copper` (`malum:copper_nugget`), `forge:items/ores` and `forge:blocks/ores` (8 ores), `storage_blocks` (many), `gems/quartz` and `ores/quartz` (`malum:natural_quartz`, its ores), `slimeballs`, `forge:damage_type/is_magic` (`malum:voodoo`, `malum:voodoo_playerless`), `forge:damage_type/can_trigger_magic_damage` (`malum:scythe_melee`, `malum:scythe_sweep`), and `curios` item tags. Installed holders of the same tag names: `nuggets/copper` in Create 6.0.8 and Vanilla Backport; `ingots` in Create, Botania, Iron's Spells and others. These are unions, not conflicts.
- Almost Unified (installed, 0.11.0 per `.claude/refs/notes.md:126`): its revisit rule there is about a second mod adding copper or another listed metal. `malum:copper_nugget` joins `forge:nuggets/copper`, which Create and Vanilla Backport already share [inference: AU unifies forge tags; not run].

Botania: ModifyArg on `Player.attack` (shared with Malum, above); Inject on `renderLevel` (shared with Lodestone). No worldgen overlap. Its client `rendering.shaders` switch (`.claude/refs/notes.md:127`) does not touch Malum or Lodestone.

Rendering and shaders (Measured by reading unless stated):
- Oculus 1.8.0: Lodestone calls Iris's API when `oculus` is loaded (`OculusCompat`). Not run. Malum #409 (Oculus, Forge 1.20.1) is closed, see Issues.
- Embeddium 0.3.31: Lodestone's 2 MiB buffers (above). Lodestone's jar has no Embeddium mixin target. The Fabric-era Embeddium conflict (Lodestone #46) is not in the 1.6.4.1 jar.
- Distant Horizons 3.3.3 (fabric-forge): neither source mentions it (grep). Worldgen (runewood trees, ores, the underground well) and Distant Horizons are unverified (`.claude/refs/issues.md:205`).
- JEI 15.56.0.205 (installed) and EMI (installed): Malum has a JEI compat folder (`jei`). Malum #502 (JEI recipes on a multiplayer server) is open; its version (15.74.0.233) differs from the pack's.
- Create 6.0.8 with Flywheel (bundled): Lodestone #63 (Create 6 and Flywheel 1.0.0-215) reported a render-thread crash in Lodestone's batch flush. Its workaround removed FogLooksModernNow (not installed here). Not reproduced.

## 8. Issues

Malum (read through WebFetch: quotes are the page summary's wording, verify on the page before a decision):

- Compatibility:
  - #409 "[Forge 1.20.1] Conflict between Oculus and Malum": opened 2025-10-25, closed 2025-11-23 by the maintainer, "1.20 is unsupported". Symptom: the player's hand does not render right when flying spirits or inscribed totems are drawn, also with no shader pack. No log. No cause or fix named.
  - #359 "[Forge 1.20.1] [Bug] Malum Shader/Particle Issue": opened 2025-03-22, closed "not planned" 2025-06-10 without a comment. Hand render goes wrong when a spirit renders from an altar, crucible or jar (1.6.5.1 and 1.6.6). Suspected Embeddium or Flywheel by a user; the logs showed nothing. No cause.
  - #391 "Latest update for 1.20.1?": closed "not planned" 2025-08-16. No written maintainer reply. Second-hand quote from a user, 2025-08-13: no plans to backport the latest update.
  - #502 "Malum 1.20.1 Incompatible with JEI 1.20.1 on multiplayer server only": open, 2026-11-03. Malum 1.6.7, JEI 15.74.0.233, Forge 47.4.28. JEI shows no recipes on the server (single player works). No maintainer reply. A commenter (2026-11-13) says EMI over JEI shows recipes. Not reproduced.
  - #453 "FastSuite causes runewood logs to smelt into arcane charcoal": open, 2026-04-15. Malum 1.6.7, FastSuite 5.1.2, Forge 47.4.20. The reporter proposes removing runewood from `#minecraft:logs_that_burn`. No maintainer reply.
  - #456 "Spirits dropped by Create deployers fly to the nearest player": closed by the reporter 2026-04-21, citing the 1.21.1 "passive spirit" behaviour. Malum 1.6.7, Create 6.0.8, Forge 47.4.20. Not confirmed for 1.20.1.
  - #443 "Crashes Minecraft with warning about resource pack issues": open, 2026-02-07. A Fabric user (Malum 1.20.1-1.6.3.0b). Not a Forge report.
- Conflicting:
  - #387 "World creation crash with Sawmill and Malum installed": open, 2025-07-11. Malum 1.6.3.0b with Sawmill 1.20-1.4.7. Log: "Found null recipe with ID malum:impetus_creation_zinc" inside Sawmill's recipe interception. No maintainer reply. Sawmill is not installed.
  - The conflicts above: #409 (Oculus), #502 (JEI), #453 (FastSuite), #456 (Create), #359 (Embeddium or Flywheel, suspected only).
- Bugs:
  - #389 "[Forge 1.20.1] Weeping Well associated with ticklag": open, 2025-07-18. Malum 1.6.6, Forge 47.4.0. A join-time spike ("6062ms or 121 ticks behind"). Spark named `TouchOfDarknessHandler`, no numbers. No reply.
  - #344 "[BUG] Book renderer shows Unicode control character which shouldn't be rendered": open, 2025-02-06. Title only read.
  - #351 "[1.20.1] Spirit Motes can replace any block when placed on partial blocks": closed 2025-11-26. Title only read.
  - #340 "(1.20.1 Bug/Suggestion) Spirit crafting JEI viewing improvements": open, 2025-01-30. Title only read.
- Heavy:
  - #389 (1.20.1, above).
  - #503 "Block entity position lookup cost in checkForWeepingWell() with no Weeping Wells in loaded chunks": open, 2026-11-09. Malum 1.8.2, Lodestone 1.8.2, NeoForge 1.21.1. Spark over 10 minutes (ticks of 40 ms or more): `RuntimeEvents.onLivingTick()` 6.07%, `WeepingWellRejectionHandler.entityTick()` 5.82%, `WeepingWellData.checkForWeepingWell()` 5.81%, `ChunkAccess.getBlockEntitiesPos()` 3.09%, `HashSet.add()` 2.61%. The reporter says the shares overlap and are not additive. No reply. This is the 1.21.1 code.
  - #477 "ServerHangWatchdog deadlock in WeepingWellData.checkForWeepingWell() caused by unsafe chunk loading on entity tick": open, 2026-06-12. Malum 1.8.2, NeoForge 1.21.1. No reply. 1.21.1 code.
  - 1.20.1 code path [Measured by reading]: `TouchOfDarknessHandler.checkForWeepingWell` calls `BlockHelper.getBlockEntitiesStream(VoidConduitBlockEntity, pos, 8)` for each player every 20 ticks. That is Lodestone's AABB helper, which walks every chunk in the box and calls `getBlockEntitiesPos()` on each one. The 1.20.1 cost was not measured.
- Complicated: none named in an issue. The setup adds a second mod (Lodestone) that Malum cannot run without.
- Game balance:
  - #402 "Reduce Runewood trees spawn rate": opened 2025-09-03 (Forge 1.20.1), closed 2025-11-22 by the owner: "Adjusted in 1.21 1.8". No measurement. The 1.20.1 line has no commit after 2025-06-13.
  - #456: the reporter calls the spirit movement "rather clunky".
- Not read (titles only): #491 (1.21 line), #476 (1.21.1 line).

Lodestone (library):

- Compatibility and shaders:
  - #77 "Lodestone causes the game to perpetually gets stuck in loading when used with Iris": open, 2026-04-06. No version, no loader, no reply, no fix.
  - #63 "Incompatibility with Create update 6 and Flywheel 1.0": open, 2025-03-01. Lodestone 1.6.4, Flywheel 1.0.0-215, Forge 47.1.106. Render-thread NullPointerException on `FogShape` in Flywheel's `FogUniforms.update`, reached from Lodestone's `RenderHandler.beginBufferedRendering` and `endBatches`. Workaround: remove FogLooksModernNow. No maintainer reply.
  - #46 "Crash on startup - mod incompatibility [1.20.1-1.6.2.3]": open, labelled wontfix 2024-09-18. Fabric user. Cause relayed from an Embeddium developer: Lodestone's mixin into Sodium or Embeddium internals. The 1.6.4.1 jar has no Embeddium target [Measured].
  - #57 "[1.20.1] Crash with Supplementaries": open, 2024-11-04. Tested only on Fabric. A Supplementaries cannon firing a fire charge freezes and crashes. No cause.
  - #23 "Particles aren't showing up when using shaders.": closed 2024-07-30. The maintainer (2024-03-06) said Lodestone needs a compatibility layer for the chosen shader mod, Iris. A contributor (2024-07-30): "Latest lodestone has shader compat", no version.
  - #82 "Concerning warns within logs (scrolling_texture & scrolling_triangle_texture)": open, 2026-10-10, Lodestone 1.8.2 on 1.21.1. Shader uniform warnings ("may cause issues").
- Conflicting:
  - #63 (Flywheel, FogLooksModernNow), #46 (Embeddium and Sodium), #57 (Supplementaries), #78 "Kleider's Custom Renderer API and Lodestone are conflicting with each other." (open, 2026-05-02; title only; Kleider's not installed).
- Bugs:
  - #84 "Serious launch crash": open, 2026-10-27. No version or loader stated. Log analysis: "MixinApply in: latest.log". No mod named. No reply.
  - #66 "Lodestone crashing in dev enviornment" (open, 2025-06-08) and #64 "Trouble with commands" (open, 2025-03-02): titles only.
  - #83 "Chrono API, Lodestone & Immersive portals crash" (open, 2026-10-11; title only; Chrono and Immersive Portals are not installed).
- Heavy:
  - #80 "[1.21.1] BlockEntity lookup stalls main thread and causes lag" (open, 2026-08-07; title only; the same helper as Malum #503).
  - #76 "FPS drop + questions (NeoForge 1.21.1)" (open, 2026-03-11; title only).
- Complicated: none found.
- Game balance: none.
- Closed for 1.20.1 or other lines (not counted): #71 (1.8.0 GPU error), #74 (Fabric), #54 (World particles stop working, closed 2024-10-28), #56, #55 (license mismatch, closed).
- [Measured] The "24 Lodestone crash" in `.claude/refs/comparisons/difficulty-mods/comparison.md:34` does not match a Lodestone issue: Lodestone #24 is a merged PR, "Fix Post Processing" (2024-04-01). Which tracker holds that item was not checked.

## 9. Checks

Func ✓ · Future ✓ · DL MR+CF ✓ · Build ~ (Forge 1.20.1 and the ranges read from the jar; not run; Lodestone not installed) · Conf ✓ (188 installed jars, 147 with Mixins: 0 hard; SRG-spelled rows joined on the hooked classes)

## 10. Not checked

- Not run in the game: no client or server start, no Spark, no tick or frame numbers for 1.20.1. The costs in sections 4 and 8 are read from source.
- Weeping Well and Touch of Darkness on 1.20.1: the scan frequency is from source. The cost of `ChunkAccess.getBlockEntitiesPos()` is vanilla code, not read here [inference].
- Worldgen: no world was generated. Tree and ore density, the well's frequency and Distant Horizons LOD effects were not measured. Distant Horizons is not referenced in either jar's source; its interaction was not tested.
- Shaders: the Oculus and Iris path (`OculusCompat`, `RenderLevelStageEvent`) was read, not run. Malum #392 ("hooked up to the iris pipeline in 1.20.1") is a claim.
- Issues were read through WebFetch, which summarises each page. The quotes are the summary's wording; check them on the page before a decision. Titles only, not read: Malum #340, #344, #351, #491, #476; Lodestone #66, #64, #76, #78, #80, #83.
- GitHub API blocked: `gh api` and curl to `api.github.com` returned 403 ("GitHub access to this repository is not enabled for this session"). Used `git ls-remote`, `git clone` and github.com pages. The open-issue counts (88, 20) come from the search header.
- CurseForge: no API key; totals from api.cfwidget.com (2026-12-02). CurseForge's file tags were checked against the jar only.
- Curios slots: the jar ships item tags for brooch, charm and rune but no slot definitions. Whether Curios 5.14.1 defines them was not checked.
- Mixins: SRG names of the installed mods are joined only on the classes these two jars hook (through their own refmaps). `m_6411_` is taken to be `accept` [inference]. BadOptimizations' SRG Overwrites are described from their method bodies [inference]. Order of the chained ModifyArg pairs (Botania on `attack`; Timeless on `EntityRenderer.render`) was not read.
- Lodestone: `RenderHandler.beginBufferedRendering`, `renderBufferedParticles`, the body of `WorldEventHandler.tick` and `ScreenParticleHandler` were not read in full.
- Keys: the vanilla defaults of inventory, left, right, attack and use were not read from the Minecraft jar. Neither mod registers a key, so no default of theirs applies.
- MixinExtras versions in other installed jars: not compared.
- Iron's school list: from source tag `v1.20.1-3.16.3`, not from the installed 3.16.4 jar.
- Fusion (optional, client): not installed, not checked.
- The 1.21 lines (Malum 1.8.2, Lodestone 1.8.x) are outside this profile.
- Open question for the caller: none for this profile. The 1.20.1 maintenance status (section 3) is the main fact for the comparison.
