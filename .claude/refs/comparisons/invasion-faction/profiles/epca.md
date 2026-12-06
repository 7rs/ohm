# Profile: End-Parasitize and Convert All (`epca`)

Topic: invasion-faction. Work dir: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/` (jar in `epca/`, source clone in `epca-src/repo`, Mixin rows in `epca/epca.tsv`, overlap in `epca/overlap.md`).

Stopper: none. The 0.149 jar declares Forge `[47,)` and Minecraft `[1.20,1.21)` and loads on Forge 1.20.1 as its `mods.toml` reads (not run).

Labels: **Measured** (API, hash or a count computed here), **Measured by reading** (jar or source read here), **Claimed** (listing, README, description), **inference** (my reasoning from read code, not run).

## 1. Identity

- Name: End-Parasitize and Convert All (also E-PCA). Slug `epca`. Kind: mod (client and server).
- Modrinth: https://modrinth.com/mod/epca (project id `nuDX9Cmp`, team `5p2UAuZG`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/epca (project id 1293410).
- Repository: https://github.com/tddddasd/End-Parasitize-and-Convert-All, licence MIT (Modrinth and the repository `LICENSE`). The repository README says the art and sound assets may not be reused.
- Official site, wiki, Discord: none on Modrinth (`wiki_url`, `discord_url`, `issues_url` are null). No wiki found.
- The `mods.toml` `displayURL` is an author's Bilibili space (https://space.bilibili.com/1446970336). Claimed, not a site.
- Author in `mods.toml`: a name with Chinese characters (shown with mojibake in the file). Not copied here.

## 2. Release

- Newest 1.20.1 Forge file: `End-Parasitize and Convert All-0.149-1.20.1.jar`, version `0.149`, release type `release`, uploaded 2026-12-01T03:33:49Z (Modrinth). Size 30,680,101 bytes. Measured.
- SHA-1 `2365b343db2413d7a95d3c577859d7c7d443d8b3`, computed on the downloaded file; equal to the Modrinth API value. Measured.
- Modrinth lists this file for `1.20.1` and loader `forge` only. Measured (API). The project also has a NeoForge file for 26.1.2 (0.148o), not relevant here.
- `META-INF/mods.toml` (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `modId = "epca"`, `version = "0.149"`, Minecraft `[1.20,1.21)`, Forge `[47,)`. Loads on Forge 47.4.28 / 1.20.1 as declared.
- Jar contents (Measured by reading): 3,303 entries, 1,056 classes under `org/tdddd/epca/impl`, 41 entity conversion rules, 19 forge biome modifiers, 4 structures. Nested jars under `META-INF/jarjar/`: Registrate MC1.20 1.3.11, mclib 20, yawningapi 1.0.7, epca_dismemberment 1.0.13 (declared in `metadata.json`).
- Previous 1.20.1 Forge files (Measured, Modrinth): 0.148p (2026-11-26), 0.148o (2026-11-21), 0.148n (2026-11-18), 0.148m (2026-11-18).
- Source: the shallow clone of the default branch (HEAD `1a2bc5b`, committer date 2026-12-02, merge of PR #5 from `b-919/1.20.1-forge`). The repository has no tags, so no commit matches 0.149 by tag. The HEAD `gradle.properties` says `mod_version=0.149` (Measured by reading). HEAD and the jar probably match (inference from the version string; the source was not diffed against the jar).

## 3. Downloads and future

- Downloads: Modrinth 91,621 total (counted 2026-12-06, Measured via API). CurseForge 79,875 total (counted 2026-12-06, via api.cfwidget.com; `monthly` 0). Modrinth followers 27.
- Modrinth `published` 2026-01-22. Last release 2026-12-01 (0.149), five 1.20.1 releases in the last 15 days (Measured, Modrinth versions).
- Last commit on the default branch: 2026-12-02 (HEAD, shallow clone). Measured.
- Open issues: the GitHub issue tab shows 0 open issues (WebFetch, 2026-12-06). No closed issues shown. Measured by fetch, not via the API (`gh api` does not reach this repository). Modrinth shows no issues link.
- Direction (Claimed, Modrinth body, English part): the module is "still in its early stages", planned features are "gradually being implemented", the team is "understaffed", and updates are slowed by art assets. The body also says it takes inspiration from Scape and Run: Parasites but is not that mod.

## 4. Function

What it is for (Claimed): an infection mod. Its listing calls it "a magic-themed adventure mod focused on confronting manifestations of outer gods: parasites".

What it does (Measured by reading the source and jar):

- A Para Curse effect (`ParaCurseEffect`) spreads to living mobs, converts them into infested or "incomplete form" mobs, and upgrades by level. The levels and conversion paths are in section 7.
- Parasites spawn naturally in the overworld: biome modifiers `forge:add_spawns` for `#minecraft:is_overworld` (one file read: `infested_enderman_overworld_spawns.json`, weight 1, min 1, max 1). The other 18 modifiers are the same kind (not each read).
- A world-wide evolution stage per dimension (`EvolutionManager`): overworld, nether, End and the Twilight Forest each have their own points (`forEnd`, `forTwilightForest` are in the code). Points come from parasite kills (1 per kill), conversions and block conversions. The stage changes what spawns carry the curse (section 5).
- Beckon cores and hive nodes (block entities, `BeckonPlacementHandler`, `HiveNodeBlockEntity`), organ and RTS controls for a "hive leader" (`HiveRtsCameraMixin`, `HiveRtsHandMixin`, several packets), infested blocks and block conversions (`data/epca/block_conversions`, two files), acid and fluid blocks, weapons and altar structures (per the listing).
- Client-side rendering: organ face overlays, lightning and fog changes, a sky override for the cursed dimension (`ClientLevelSkyMixin`), tint mixins, shader-layer mixins.

What it does not do (Measured by reading):

- It does not change End generation. It adds no End dimension, no End biome and no End structure. Its one custom dimension type is `epca:cursed_overworld` (`data/epca/dimension_type/cursed_overworld.json`, based on the overworld effects, height 384, `min_y` -64). Its world preset `epca:cursed_world` is added to the `minecraft:normal` world preset tag (`replace: false`), so it appears in the create-world list (inference: whether the default preset changes was not read).
- Its biome `epca:parasite_biome` is added to `minecraft:is_overworld` and to the `has_structure/stronghold` tag, so strongholds may place in it (Measured by reading the tags).
- It is not "cursed" in the End: `CursedWorlds.isCursed` is true for the `cursed_overworld` dimension type, or for a level whose biome source is a `FixedBiomeSource` containing the parasite biome. The End has a `TheEndBiomeSource` (inference from the standard game). The cursed chunk converter (`CursedChunkConverter`, converts blocks and fills biomes in new chunks) therefore runs in no End.
- The End's evolution track is real: `EvolutionDataStorage` starts the End at -50 points (`dimensionPoints.put(Level.END, -50)`), and Ripper uses the End track when it is in the End. So parasite activity inside the End can raise the End's stage. Measured by reading.

The dragon (records brief):

- The ender dragon has a conversion rule `data/epca/entity_conversions/ender_dragon.json`: `from: minecraft:ender_dragon`, `priority 1`, `small_entity_priority true`, and no `to`, `fins_to` or `mozzie_to`. `getConversionTarget` returns null without `to`. For a large mob (the dragon) `planConversion` gives no generic conversion either. So a Para Curse on the dragon produces no conversion plan, and the dragon is not converted by the curse (inference from the code path, not run). The curse still lands on it (the dragon is not in `curseImmuneEntities`), and its effect code runs on it.
- `SolidifyEffect` (another effect) excludes `EnderDragon`, `WitherBoss`, `Slime`, `MagmaCube`, `Blaze` by `instanceof` (Measured by reading).
- The candidate does not change the End fight, the End crystals or the dragon's health: no Mixin targets `EnderDragon` or the End crystal, and no source outside the rule and `SolidifyEffect` names the dragon (Measured by reading the Mixin list and `grep`). True Ending's dragon code shares no Mixin target with the candidate in the index (section 7).
- Enderman and endermite have conversion rules (`enderman.json`, `endermite.json`), so endermen in the End can be converted if the curse reaches them in the End (inference). The End's parasite spawns (`is_overworld` modifiers) do not place in the End (inference: the tag is overworld-only).

How it works (Measured by reading): see section 7 for the curse and conversion path. Server side: the `EvolutionManager` stage per dimension, `EntityConversionManager` (rules by entity id and NBT), `ParaCurseEffect`, `CursedChunkConverter`, `ParasiteAiThrottleMixin`, `MobMixin` at stage 13.

Description and source disagree on: the listing says "magic-themed adventure mod"; the source is mostly an infection engine (1,056 classes, 41 conversion rules, 1 world preset). The listing's "outer gods" are not in the code as a separate boss that was read.

Category: infection and mob conversion, with an evolution stage per dimension.

## 5. Defaults

Config files (Measured by reading the `ConfigSpec` in `ModConfig.java` and `ExperimentalConfig.java`): `ModConfig` is COMMON (the file name was not read), `ExperimentalConfig` is CLIENT. The file names were not read.

Main features and their defaults:

- Parasite spawns in the overworld: on, no config switch found for them (biome modifiers are data, Measured by reading one file).
- Para Curse: on, no switch. `defaultExtraDifficulty` = `normal`. Difficulty decides how the curse converts (section 7).
- `allowParaCurseLevel4` = `false`: the curse upgrade stops at level III (amplifier 2) by default.
- `safetyDayEnabled` = `false`, `safetyDayDurationTicks` = 60000.
- `parasitePeaceful` = `false`, `parasiteTargetWhitelist` = empty, `parasiteTargetExclusions` = empty (highest priority when set).
- `curseImmuneEntities` = a list of non-mob entities (area effect cloud, armour stand, arrows, boats, minecarts, end crystal, dragon fireball, item and display entities, potions, tnt, trident, wither skull and others). No villager, wolf, maid, dog or dragon in the default list (Measured by reading `DEFAULT_CURSE_IMMUNE_ENTITIES`). The list's own description: "only blocks the effect; it does not change conversion rules".
- `parasiteConversionModImmunityWhitelist` = empty. The mod IDs listed here are immune to parasite conversion (this is a mod-level switch for the owner's problem: `touhou_little_maid`, `doggytalents`, `iceandfire`, `guardvillagers` could be listed here; not tested).
- `parasiteModPeacefulPairs` = empty. `disabledEntitiesWhitelist` = empty (removes loaded entities of listed names). `infectableMobsAdd` = empty. `infectableMobsRemove` = empty (removal wins over add; "minecraft" or a whole mod ID removes every mob of that namespace).
- Beckons: `beckonsEnabled` = true, `beckonSurfaceOnly` = false, `beckonLoadChunks` = false (comment: "keep beckon block scans inside already loaded chunks"; the default is inference that no chunk is force-loaded), `beckonCoreDegrade` = true, `beckonMaxPerDimension` = 100, `beckonMaxPerChunk` = 2, and summon limits (stage I 4, stage II 3).
- Client (`ExperimentalConfig`): `disableParasiteOcclusion` = true, `showStuckArrowsOnMobs` = true.

Keys (Measured by reading `HiveLeaderOrganKeys.java` and `HiveCommandKeys.java`): ten `KeyMapping`s, all `InputConstants.Type.KEYSYM` in `IN_GAME`.

- `key.epca.open_organs` = `GLFW_KEY_H`.
- The other nine (`organ_teleport`, `decompose_parasite`, `toggle_organ_model`, `species_convert_ripper`, `species_reshape_buff`, `open_hive_command`, `hive_add_route_point`, `hive_finish_route`, `hive_rts_toggle`, `hive_rts_move_mode`) default to `GLFW_KEY_UNKNOWN` (unbound). That is ten names in the lists, of which one is H.
- Against the key rule in `.claude/refs/notes.md`: H is not on the restricted list (F5, number keys, R, Z, X, C, V, G, B, Tab, left Alt), so the rule does not require a change. `config/defaultoptions/keybindings.txt` (50 lines) and `extra/options.txt` hold no `h` or `keyboard.h` entry (Measured by grep). Whether an installed mod uses H as its default was not checked across the 196 jars.

## 6. Dependencies and side

From `mods.toml` (Measured by reading) against `<work>/installed/`:

- `forge` `[47,)` mandatory: pack has Forge 47.4.28. OK.
- `minecraft` `[1.20,1.21)` mandatory: pack has 1.20.1. OK.
- `playeranimator` `[1,)` mandatory (ordering NONE): installed as `player-animation-lib-forge-1.0.2-rc1+1.20.jar` (modId `playeranimator`, read from the installed jar). In range (inference: `1.0.2-rc1` is above `1`; Forge orders it so). OK.
- `geckolib` `[4.8.4,)` mandatory (ordering AFTER): installed `geckolib-forge-1.20.1-4.8.4.jar`. In range; the pin stays at 4.8.4. OK.
- `eej` `[1.0.0,)` optional: not installed (no `installed/eej` directory). Measured.
- `valkyrienskies` `[2.3.0,)` optional: not installed (no `installed/` directory). Measured.
- Modrinth's dependency list for 0.149 is empty (`dependencies: []`). Measured (API). So packwiz would not add `playeranimator` or `geckolib` from Modrinth for this file. The pack already has both.
- Bundled libraries (jar-in-jar): Registrate 1.3.11, mclib 20, yawningapi 1.0.7, epca_dismemberment 1.0.13. Installed copies of the same libraries: Registrate 1.3.11 in `l2library-2.5.7.jar`; Registrate 1.3.3 in `create-1.20.1-6.0.8.jar`; mclib 20 in `geckolib-forge-1.20.1-4.8.4.jar`. So three installed jars carry Registrate (two versions: 1.3.3 and 1.3.11), and this candidate would add a fourth copy. Possible duplicate classes on load (inference from Forge jar-in-jar behaviour; not run). Not measured at runtime.
- Side: `both`. Modrinth `client_side` `required`, `server_side` `required`. `mods.toml` has `side = "BOTH"` for every dependency and no `clientSideOnly`. The jar has client classes (`client.*` Mixins: 20 client Mixins and the `CLIENT` config), so the client needs it, and the server runs the curse and conversion logic (Measured by reading). packwiz metafile: `side = "both"` (inference: the server needs the logic).

## 7. Conflicts with the installed mods

Same function, and options the installed mods already ship:

- The installed infection mod with the same job is Clanging Howl (per the brief: its Beyond Flesh effect converts Animal instances, with no owner check and no config switch). EPCA overlaps it in function (converts animals and mobs). Not compared here beyond what the brief says.
- Owner and tamed mobs (Measured by reading): there is no owner check and no `TamableAnimal` / `OwnableEntity` / `isOwnedBy` check in the conversion path. The only tame-related code is `ParaCurseEffect.convertUsingDataPackRule` (lines 423-431): for a wolf to `epca:infested_wolf` it copies the collar colour and the owner UUID into the new mob, and the wolf is still converted (removed and replaced).
- Conversion path for owned mobs (Measured by reading `ParaCurseEffect`, `EntityConversionManager`, `EntityConversionUtil.convertTo`):
  - Mobs with a rule are converted by it (41 rules: wolf to `infested_wolf`, villager to `infested_villager`, iron golem, fox, sheep, pig, cow, chicken and their babies, and so on).
  - A mob with no rule is converted generically (`planConversion` returns `generic = true` when `rule == null`): `performGenericConversion` turns it into `SMALL_INCOMPLETE_FORM`, `LARGE_INCOMPLETE_FORM` or `MEDIUM_INCOMPLETE_FORM` by size (or into contaminated water when it is small and in water). So `touhou_little_maid:maid`, `doggytalents:dog`, `guardvillagers:guard` and Ice and Fire dragons (juvenile) are converted this way, if the curse reaches them and is not immune.
  - `convertTo` copies position, rotation, head and body rotation and a custom name. It does not copy the inventory, NBT or the owner, and it removes the original with `RemovalReason.UNLOADED_WITH_PLAYER` (Measured by reading). So a maid's inventory and a dog's owner link are lost, the same as Clanging Howl's `convertTo`.
  - The curse reaches a mob by spread (level 0 on a mob within 3 blocks of a cursed non-player mob, every 10 ticks, amplifier-1 and higher), by parasite contact and attacks, by beacons, by infested blocks (`InfestedBlockHandler`, duration 1200, amplifier 0), by items and acid, and by the evolution stage (below).
  - Conversion by amplifier (Measured by reading `ParaCurseEffect.tryConvertEntity`): amplifier 3 converts any mob with width or height under 2.976 (`LARGE * 1.2`), which covers a maid, a dog, a guard and a juvenile dragon; amplifier 4 converts all sizes (not reachable by default, see next).
  - Default cap: `handleUpgrade` raises the amplifier on each expiry (0 to 1 to 2) and stops at 2 unless `allowParaCurseLevel4` is on. So by default the curse level from upgrades alone does not reach 3 (inference from the code: the cap is in `handleUpgrade`). Level 3 comes from the evolution stage: `EvolutionStageEvents.applyParaCurseByStage` gives stage 12 amplifier 1 or 2 (75 percent level 2) and stage 13 amplifier 3, and it bypasses the cap. `MobMixin.finalizeSpawn` (stage 13 only, natural and chunk-generation spawns) also acts on the new mob; its body was read only at its head, so what it does to non-parasite mobs was not confirmed. So default play reaches conversion of owned mobs at stages 12 to 13 in the dimension, and by spread at a higher level. Stage 11 was not read.
  - `LEGENDARY` difficulty (chosen per world; the default is `normal`): every non-player non-parasite mob with the curse is converted at once (`HardLegendaryParasiteEvents.onLivingTick` and `applyEffectTick` call `tryConvertEntity(force = true)`). Under LEGENDARY, a maid or a dog with the curse is converted without waiting for a level (Measured by reading).
- Owner-related switches the pack could use (Measured by reading the config keys; none was tested):
  - Immunity by mod ID: `parasiteConversionModImmunityWhitelist` (mod IDs immune to conversion). Covers `touhou_little_maid`, `doggytalents`, `iceandfire`, `guardvillagers` by namespace (inference: namespace match of the entity id).
  - Immunity by entity id: `curseImmuneEntities` (blocks the effect, so the mob cannot carry or spread it) and `parasiteTargetExclusions` (no attacks).
  - Whole mod out of conversion: `infectableMobsRemove` (for example `"touhou_little_maid"`, `"doggytalents"`). The comment says removal wins over add, and a mod name removes its whole namespace.
  - The curse does not check tame or owner, so none of these is automatic.
- Cure: a `MilkBucketItemMixin` wraps `finishUsingItem` (the milk removal of effects, its Javadoc says the removal of each effect is marked). Whether milk removes the Para Curse was not read in full (not checked).
- "No mod" alternative for the brief: not applicable here (this is a candidate, not an alternative).
- End Remastered (`endrem`, installed `endrem_forge-5.3.3-R-1.20.1.jar`) has Mixins on `EnderEyeItem`, `EnchantmentMenu.clickMenuButton`, `StrongholdPieces$PortalRoom` and a Quark compatibility class. EPCA's shared target with it is `EnchantmentMenu.clickMenuButton` (EPCA `Inject`, endrem `Inject`; not a hard conflict). EPCA hooks no End portal, End structure or `EnderEyeItem` (Mixin list). So EPCA does not change End Remastered's End content (inference from the Mixin targets).
- True Ending: no Mixin rows in the index (the index has 9 rows for `endrem` and none for `true-ending`). EPCA does not hook `EnderDragon`, so no shared target with True Ending's Mixins was found in the index (Measured by the index; True Ending may ship no Mixin or was not scanned; not read).

Mixin scan (Measured, by `mixin_scan.py` on the jar and `mixin_overlap.py` against `<work>/installed-mixins.tsv`):

- The candidate has 114 Mixin rows (18 common, 20 client, plus accessors and `CLASS` rows).
- The installed index holds rows for 152 jars (of the 196 jars in `installed/`; the others have no Mixin rows).
- Same class and method as an installed mixin: 342 pairs. Hard-conflict candidates (the same `@Redirect` or `@ModifyConstant` call, or an `@Overwrite` on a hooked method): **0**.
- Non-hard shared hooks to note (all `Inject` or `WrapOperation`, not `Redirect` on the same call): `LevelChunk.setBlockState` (EPCA `LevelChunkLikeBiomeMixin` `@At("RETURN")`; Harium `Inject` and `Redirect`, Solix `Redirect`). This is the one hook on every block change of a loaded chunk, per the candidate's own comment ("the hottest hook of the mod"). `Mob.serverAiStep` (EPCA `ParasiteAiThrottleMixin`, `Inject` at HEAD, cancellable, only for parasites; TACZ Combined Arms `Redirect`). `Mob.finalizeSpawn` (EPCA `MobMixin`, `Inject` at HEAD, cancellable, natural and chunk spawns at stage 13; Enhanced Celestials 2, Improved Mobs, LMD, Vanilla Backport `Inject`). `LivingEntity.hurt`, `LivingEntity.addEffect` (EPCA `LivingEntityMixin`; installed `Inject`s of Goety, L'Enders Cataclysm, Aether, Ad Astra and others). `LivingEntityRenderer.render`, `GameRenderer.renderLevel`, `Camera.setup`, `FogRenderer.setupFog` and others: render hooks shared with many installed mods, all `Inject`.
- The `LevelChunk.setBlockState` and `Mob` hooks are the ones that can interact with Create, Mekanism-type block mods or spawn mods. None is a hard conflict under the rule. Whether they conflict in play was not tested.
- Relevance to the Sculk Horde question: the candidate's hooks on `Mob.finalizeSpawn` and `LivingEntity.addEffect` touch the spawn and effect path that owned-mob protection would also use. Not tested.

Deeper and Darker (sculk content, Otherside, ancient city) and Vanilla Backport: not checked by name in this profile beyond the shared targets above (Vanilla Backport has `Inject`s on `Mob.finalizeSpawn`, `Camera.setup`, `LivingEntity` renderer, `CactusBlock` and `ItemInHandRenderer`; none is a hard conflict).

## 8. Issues

- Issue tracker (GitHub): 0 open issues, no closed issues shown (WebFetch, 2026-12-06). No negative issue to cite. The Modrinth page has no issues link. The CurseForge comments were not read (not checked).
- Negative points from the candidate's own text (Claimed): "still in its early stages", features planned but not implemented, the team "understaffed", art assets slow updates (Modrinth body).
- Compatibility, conflicting, bugs, heavy, complicated, game balance: none found in an issue tracker. From the code (Measured by reading, not reported as issues):
  - Complicated and heavy: the `LevelChunk.setBlockState` return hook on every block change, the per-cursed-mob spread scan every 10 ticks (`getEntitiesOfClass` in a 3-block box), the per-spawn stage check, the cursed chunk converter on new chunks in the cursed dimension. No TPS numbers were found.
  - Game balance and owner harm: the conversion of owned mobs described in section 7 (no owner check, inventory lost by `convertTo`), the LEGENDARY forced conversion, and the default `normal` difficulty with stage 13 conversion.
  - Naming and config: the config migration in `ModConfig` renames `parasiteImmunityWhitelist` to `parasiteTargetExclusions` (Measured by reading, source line 316-323). Existing configs from older versions are rewritten by the mod.

## 9. Checks

`Func` ✓ (jar and source read; the description and the source disagree as in section 4) · `Future` ✓ (Modrinth and CurseForge dates, the repository commit date and the tracker, the Claimed direction stated as Claimed) · `DL` MR+CF ✓ (91,621 Modrinth, 79,875 CurseForge, counted 2026-12-06) · `Build` ✓ (`mods.toml` read from the jar: Forge `[47,)`, Minecraft `[1.20,1.21)`; the required deps checked against `installed/`; side `both`; key defaults read from source) · `Conf` ✓ (Mixin scan of the jar against 152 installed jars with Mixin rows: 0 hard conflicts, 342 shared-method pairs).

## 10. Not checked

- The game: nothing was run. Owner, End, dragon and cursed-world effects are read from source and the jar, not played. Forced chunk loading was not measured.
- Stage 11 and the stage thresholds (`STAGE_THRESHOLDS` beyond its first values), the full `MobMixin.finalizeSpawn` body, `BlockConversionManager` triggers and radius, `InfestedBlockHandler`, the `MilkBucketItemMixin` effect on the curse, the `HardLegendaryParasiteEvents` entry point (the event that sets the `PARA_CURSE` tag).
- The config file names (`epca-common.toml` and `epca-client.toml` were not confirmed) and the default config written at first start (not run).
- The jar-to-commit match: no tag; HEAD's `mod_version` is 0.149 but the source was not diffed against the jar.
- Forge jar-in-jar handling of the duplicate Registrate copies (three installed jars plus this one); not run.
- The 18 other forge biome modifiers (one read); the 4 structures and their placement in the overworld.
- Touhou Little Maid, Doggy Talents Next, Ice and Fire CE and Guard Villagers were not read in their own jars (their entity classes, `TamableAnimal` or `OwnableEntity` use and size were not checked). The sizes in section 7 are the ones EPCA's code reads from the live entity, not the mods' own; the owner findings rest on EPCA's code only.
- Mod-level effects on the installed Clanging Howl, Zombie Awareness, L2 Hostility, Improved Mobs and Enhanced Celestials 2 (whether the candidate's infested mobs get L2 levels or Improved Mobs changes): not checked.
- Distant Horizons, Embeddium, Oculus, Create, Mekanism, AE2, Enhanced Celestials 2 interaction: not checked beyond the Mixin rows.
- Downloads via `gh api`: not used (the repository is not under 7rs/ohm). The issue count is from a WebFetch of the page, not from the API.
- Licence: MIT, from Modrinth and the repository `LICENSE` (the `LICENSE` file was present in the clone, not read in full).
