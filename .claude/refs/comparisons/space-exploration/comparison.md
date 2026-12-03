# space-exploration: Ad Astra (and other space mods for Forge 1.20.1)

Date: 2026-12-01. Researcher: `mod-researcher`. Nothing was run in the game, nothing was added, and the user has not approved anything.

Decision 2026-12-01 (user): added; Ad Astra 1.15.20 pinned, R unbound, V kept, no L2 Hostility override (the run's recommendations; the user did not answer those questions).

## Question

The user wants Ad Astra (Modrinth `ad-astra`) added to ohm (Minecraft 1.20.1, Forge 47.4.28). Is it a fit, what else does the same job, and what does it need and break?

## Index check

`.claude/refs/comparisons/index.md` has no row for Ad Astra or for space mods. The only mention is `vehicles/` (Immersive Aircraft lists Ad Astra as an optional dependency and "not installed"). `.claude/refs/notes.md` and `.claude/refs/issues.md` hold no Ad Astra entry and no ban on it. Nothing in `.claude/refs/list.md` does this job.

## Recommendation

Add Ad Astra 1.15.21, with conditions (nothing blocks):

- It is the only maintained, stable-release, Forge 1.20.1 space mod with its own planets, rockets and machines that needs no other big mod. Mixin scan: 0 hard conflicts against the 182 installed jars. Its optional hook in the installed Immersive Aircraft (gravity) is satisfied.
- Two new libraries come with it (Resourceful Lib 2.1.29, Botarium 2.3.4). Resourceful Config is installed.
- Conditions: (1) unbind its radio key, which defaults to R (the key rule keeps R for reload); (2) expect a "Broken tags in Mekanism recipes" warning on world load (its own Mekanism recipe uses a tag that nothing defines); (3) test a shader pack in orbit and on the Moon before shipping it as supported; (4) decide whether planet mobs get L2 Hostility's default dimension level (20, see below).
- Closest alternative: Create: Northstar - Redux 0.6.6 (Create addon, 16 planet mobs, beta on Modrinth). Do not add both.

## Search

Platforms: Modrinth (API search, filters Forge, 1.20.1, mod) and CurseForge (web search; project data through the `cfwidget` mirror, because the CurseForge API needs a key).

Terms searched on Modrinth: space, planets, rocket, galaxy, moon, galacticraft, astronaut, space station, oxygen, solar system, interplanetary, cosmic, alien planet, mars. Terms on CurseForge (web): "Galacticraft Forge 1.20.1", "space exploration mod rockets planets 1.20.1 Forge", "Galacticraft 5 versions". Also searched: Northstar by name, because Modrinth lists several add-ons.

Found and kept (Forge 1.20.1 build exists): Ad Astra, Beyond Earth (Forge), Create: Creating Space, Create: Northstar - Redux, Cosmic Horizons, Cosmos Infinia (CurseForge), Space (Modrinth `space`), and two Valkyrien Skies based mods (Starlance, Valkyrien Space War). Also seen, not read: Stellar Explorer (CF, 2.5 k downloads), AlienCraft: Kepler 22b (CF, 3.4 k), Beyond Sol (CF, 165), Cosmic frontier (CF, 111), The Stellar Conquest (CF, last 2023-07).

Not a candidate:

- Galacticraft: Galacticraft Legacy is 1.12.2 (and 1.7.10) only (Modrinth `galacticraft-legacy`, loader Forge, game version 1.12.2). Galacticraft 5 (team fork "Boobcat Edition" on CurseForge) has 1.21.1 builds only, Fabric and NeoForge. No Forge 1.20.1 build found (Measured: platform data).
- Valkyrien Skies based mods (Starlance 2.0.1, Valkyrien Space War 0.6.18, Space 0.0.6): they require Valkyrien Skies, which is on hold (`index.md`, vehicles). Not considered further.
- Add-ons of Ad Astra (Planets+, More Structures, Mekanism: Ad Astra Ores and others) are optional extras, not candidates.
- No mod: nothing in the pack gives rockets or other planets. The other dimensions (Aether, Twilight Forest, Deeper and Darker, End Remastered's End) have no space theme. "No mod" is valid if the pack should stay on its current dimensions.

## Candidates

| Candidate | Source / version | Downloads | Last release | Forge 1.20.1 | Side | Required dependencies | Function, method, category |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ad Astra | Modrinth 1.15.21 (release); CurseForge has the same file | Modrinth 6.11 M (1.15.20: 1.06 M); CurseForge 43.7 M | 2026-09-07 on both | Yes, `javafml [47,)`, 7.5 MB | both (client and server required) | Resourceful Lib `[2.1.23,)`, Resourceful Config `[2.1.0,)` (installed 2.1.3), Botarium `[2.3.0,)` | 5 planets, 6 orbit dimensions, rockets, rover, machines, oxygen; data-driven (dimensions, planets, sky renderers); standalone, Create and Mekanism are only recipe compat |
| Create: Northstar - Redux | Modrinth 0.6.6+1.20.1 (beta); CurseForge 0.6.6 (release) | Modrinth 308 k; CF 501 k | 2026-09-23 | Yes, 11.7 MB | both | Create `[6.0,)` (installed 6.0.8), GeckoLib `[4.7,5.0)` (installed, pinned 4.8.4) | Create addon: rockets as Create contraptions, 8 dimensions, 16 planet mobs, 2 structures, 306 blocks, 118 items |
| Create: Creating Space | Modrinth 1.20.1_1.7.13 (release); CurseForge 1.7.21 (release, newer, 2026-08-13) | Modrinth 80 k; CF 1.64 M | CF 2026-08-13; Modrinth 2026-03-31 | Yes, 2.4 MB | both | Create `[0.6.0.1,)` | Create addon: rockets as contraptions, 6 dimensions (Moon, Mars, Venus and orbits), 2 entities, 66 blocks, 160 items; small |
| Beyond Earth (Forge) | Modrinth and CurseForge 7.0-PRERELEASE (beta) | 91 k (Modrinth), 5.67 M (CF) | 2024-04-14 (CF file 2024-08-12) | Yes, 5.7 MB | both | none | Older predecessor of the Ad Astra idea (same planets plus Phobos and Deimos, 15 dimensions); frozen, prerelease; own keys Space and V |
| Cosmic Horizons | Modrinth 0.1.0.0 (alpha) | 299 k | 2026-11-29 | Yes, 98.7 MB | both | none declared (bundles SoulShade) | Real 3D explorable space with ship physics; replaces the dimension system (see conflicts) |
| Cosmos Infinia | CurseForge 1.2.1.4 | 83 k | 2025-10-10 | Yes (CF lists 1.20.1 Forge) | both | not read | Not read (CurseForge only, no download tested) |
| Galacticraft | none | | | No | | | Not available for Forge 1.20.1 |

Source rule: Modrinth first. For Ad Astra both platforms carry 1.15.21 dated 2026-09-07 (Measured: Modrinth API and cfwidget), so Modrinth. Creating Space is the only candidate where CurseForge is newer (1.7.21 against 1.7.13); the CurseForge jar was downloaded from the CDN and its size matches the listed 2,423,372 bytes.

## Ad Astra 1.15.21: what it is

All Measured by reading the jar (extracted in an empty directory, nothing run), unless a label says otherwise.

- Loader and metadata: `mods.toml` `modLoader = javafml`, `loaderVersion [47,)`, modId `ad_astra`, dependencies `forge [47,)`, `minecraft [1.20.1,)`, `resourcefullib [2.1.23,)`, `resourcefulconfig [2.1.0,)`, `botarium [2.3.0,)`, all `side = BOTH`, no `clientSideOnly`. Jar-in-Jar: jlayer 1.0.1 (the radio's MP3 decoder) and MixinExtras 0.3.2.
- Library jars (downloaded, read): `resourcefullib` 2.1.29 (`[46,)`; 2.1.29 is the newest 1.20.1 Forge file on Modrinth, dated 2024-08-24), Botarium 2.3.4 (`[47,)`, 2024-06-29, Modrinth `required/required`). Neither is in `.claude/refs/list.md` or `mods/`. Resourceful Config is installed as `resourcefulconfig-forge-1.20.1-2.1.3.jar`.
- Dimensions: 11 dimension files: Moon, Mars, Venus, Mercury and Glacio, plus orbit dimensions for each of them and for Earth (`earth_orbit`). Two solar systems per the author (Claimed). 10 biomes (the orbit dimensions share one).
- Sky and effects: custom dimension effects. The client mixin `DimensionSpecialEffectsMixin` registers `ModDimensionSpecialEffects`, and `ModSkyRenderer` draws sun, planets and stars from `assets/ad_astra/planet_renderers/*.json` (e.g. the Moon: `custom_sky`, `custom_clouds`, a sun and a static Earth, star colors). It also injects into `LevelRenderer` (`renderSnowAndRain`, `renderClouds`, `tickRain`). The jar contains no string `iris`, `oculus`, `embeddium` or `sodium` (grep over all classes): no shader compat code. It ships a `shimmer.json` for the Shimmer mod (not installed).
- Overworld change: the structure `oil_well` uses the biome tag `#ad_astra:has_structure/oil_well`, which holds ocean tags (`#minecraft:is_ocean`, `#minecraft:has_structure/ocean_monument`, optional `#c:ocean`). So oil wells generate in Overworld oceans (the fuel start). No biome modifier adds ores to the Overworld.
- Structures: 8 (lunar tower, lunarian village, mars temple, moon dungeon, oil well, pygro tower, pygro village, venus bullet).
- Mobs (from the lang file): Lunarian (13 profession variants, plus a wandering trader), Corrupted Lunarian, Glacian Ram, Martian Raptor, Mogler, Zombified Mogler, Pygro, Pygro Brute, Zombified Pygro, Star Crawler, Sulfur Creeper = 12 mob types. Plus Air Vortex, Ice Spit, 4 rocket tiers, rover and lander. No boss.
- Content size: 333 `block.ad_astra.*` and 84 `item.ad_astra.*` lang keys, 324 recipe files (130 are stonecutting), 30 top-level advancements plus recipe unlocks (562 advancement files in total), 328 block loot tables, a Patchouli book "Astrodux" (35 English entries; Patchouli is installed), JEI and REI plugins (JEI installed; EMI reads JEI plugins). Jar 7.5 MB, libraries 0.6 MB, about 8.1 MB more in the `.mrpack`.
- Progression chain (recipes and advancements read): power (coal generator, solar) and processing machines (compressor, etrionic blast furnace), steel, fuel refinery (oil from ocean wells), NASA workbench for rocket tiers 1 to 4 (4 recipes), oxygen loader and distributor, gravity normalizer, space stations (6 recipes, one per orbit), rover. Metals: steel, desh (Moon), ostrum (Mars), calorite (Venus). This is Claimed by the author text and consistent with the recipe folders; the exact item chain was not traced.
- Config (Resourceful Config, read as class strings; default values not read): server `allowFlagImages`, `launchFromAnywhere`, `planetRandomTickSpeed`, `forcePlanetTick`, `atmosphereLeave`, `disabledPlanets`, `disableOxygen`, `disableTemperature`, `disableGravity`, `disableAirVortexes` and a machine category (energy, fluid, distribution limits); client `showOxygenDistributorArea`, `showGravityNormalizerArea`, `jetSuitEnabled`, oxygen and energy bar position and scale, `spaceMuffler` and a radio category. Nothing switches its main feature off by default (nothing in the jar says so; defaults of the booleans were not read).
- Key bindings (read by `keyscan.js` on the client class): `key.ad_astra.open_radio` default 82 = R; `key.ad_astra.toggle_suit_flight` default 86 = V. Category "Ad Astra". Against the key rule in `.claude/refs/notes.md`: R is reserved for reload, so the radio key needs `keybindings.txt` (plain unbind). V is on the restricted list (Z, X, C, V, G, B, Tab, left Alt) and is allowed only for a key limited to an item: suit flight works only with the jet suit, so it fits the exception, but the user must confirm. Whether the radio key needs a radio in range or a rover was not read.
- Radio: plays real internet radio streams (Claimed in the mod's text; JLayer jar-in-jar). It makes network connections from the client. The config category `radio` exists.
- Jar change 1.15.20 to 1.15.21 (hash diff): 8 files differ (ServerLevelMixin, EnvironmentEffects, OxygenDistributorBlockEntity, OxygenLoaderBlockEntity, FuelRefineryBlockEntity, BasicContainer, SpaceSuitModel, en_us.json); all data files are identical.

## Compatibility and conflicts

### Mixin scan (Measured by reading)

Script: `scripts/mixin_hard.js` (reuses `.claude/refs/comparisons/audio-enhancement/scripts/mixscan.js`). Installed set: the 182 jars of the Prism instance `ohm-1.0.0` (the file names equal the 182 metafiles; checked). Candidate rows: `data/mixin_candidates.csv`. Result: `data/mixin_hard_result.txt`. Definition as in the agent file: same call hooked by two `@Redirect`/`@ModifyConstant`, or `@Overwrite` on a method the other hooks.

- Ad Astra 1.15.21, Resourceful Lib, Botarium: 0 hard. Ad Astra has no `@Redirect`, `@ModifyConstant` or `@Overwrite` at all (55 rows, all inject types). It shares plain injects with many mods on `Camera.setup`, `ItemInHandRenderer.renderArmWithItem`, `LevelRenderer.renderSnowAndRain`/`renderClouds`/`tickRain`, `EntityRenderer.shouldRender`, `PlayerRenderer.renderHand`, `HumanoidModel.setupAnim`, `LivingEntity.tick` and `travel`, `AbstractContainerScreen.renderSlot` (partners: Oculus, Embeddium, Chloride, Weather Refined, AsyncParticles, Punchy!, Punchy! Moves, Shoulder Surfing, Create, Vanilla Backport, Superb Warfare, TACZ, Immersive Aircraft, Small Ships). Shared, not conflicting. Its mixin config uses `defaultRequire = 1`: a changed target would stop the game at launch, but the targets are vanilla and Forge 47.4.28 is the Ad Astra target.
- The older `mixcmp.js` flags 35 pairs as "HARD" for Ad Astra, Creating Space and Northstar because it only matches the method name and any installed `@Redirect`; none survives the call-level definition (Ad Astra and Creating Space only inject or modify variables around the other mod's redirects, for example Harium's redirects in `ServerLevel.tickChunk` and `AbstractMinecart.tick`).
- Create: Creating Space 1.7.13 and 1.7.21: 0 hard. Create: Northstar - Redux 0.6.6: 0 hard (its one `@Redirect`, on `Block.<clinit>`, has no installed partner). Beyond Earth: 0 hard.
- Cosmic Horizons 0.1.0.0: 3 `@Overwrite` rows of AsyncParticles on `ParticleEngine.render` against its injects on the same method (hard by definition); its `@Redirect` on the title screen panorama call is probably the same call that Ice and Fire CE wraps (inference: the installed jar uses Yarn names); other `@Redirect`s share methods with Flerovium and Shoulder Surfing but hook different calls. Plus it redirects `LevelRenderer.renderSky` calls that Oculus, Botania and Enhanced Celestials 2 also hook, and `ClientPacketListener.handleRespawn`. Reject.
- A scan says nothing about behavior, registries or world generation. Jar-in-Jar contents of the candidates were not scanned.

### Installed mods, by name

- Immersive Aircraft 1.5.0 (installed): `mods.toml` lists `ad_astra` as an optional dependency `[1.15.6,)`, and `VehicleEntity.getGravity` references `earth/terrarium/adastra/api/systems/GravityApi` (class present in 1.15.21). So aircraft use planet gravity once Ad Astra is installed. Ad Astra issue 619 (closed, 2024-09) was the crash when the class was missing in an older version. Man of Many Planes sits on Immersive Aircraft. Immersive Vehicles and Small Ships: no reference to Ad Astra gravity found (not searched in the jars beyond Immersive Aircraft); Ad Astra's gravity mixins list `AbstractArrow`, `Boat`, `FishingHook`, `ThrowableProjectile`, `ThrownPotion`, `ThrownExperienceBottle`, `AbstractMinecart`, `ItemEntity`, `PrimedTnt` (so Small Ships boats and TACZ bullets are probably not changed: TACZ bullets are not `AbstractArrow`; inference).
- Mekanism 10.4.16.80 and Mekanism Generators:
  - The jar ships `data/mekanism/recipes/crushing/venus_sandstone_to_venus_sand.json`, whose input tag `forge:sandstone/venus_sandstone` is defined nowhere in the Ad Astra jar (grep over `data/`). Mekanism then reports "Incomplete recipe" and a chat warning "Broken tags in Mekanism recipes detected" on world load. Reported in Ad Astra issues 719 and 723 (open, 1.15.20, 2025-06). Measured by reading: the undefined tag; Claimed: the chat message.
  - Issue 813 (open, 2026-09-08, Forge 47.4.18, Mekanism 10.4.16.80): after 1.15.20 to 1.15.21 the tag `minecraft:fluid/water` is empty on world load and Mekanism's `water_hydrogen` recipe fails; downgrading fixes it. One report, no reply. The jar diff shows that no data file changed, so the cause would be in the 8 changed classes (not found). This is the exact version the pack would take.
  - Tag overlap (`data/tag_overlap.txt`, specific tags): fluid tags `forge:hydrogen` and `forge:oxygen` also exist in Mekanism; steel is tagged by Mekanism, Superb Warfare and Spartan Shields (`ingots/steel`), Mekanism and Superb Warfare (`storage_blocks/steel`), Mekanism (`nuggets/steel`), Superb Warfare (`plates/steel`); `plates/iron` also in Create; `rods/iron` also in Create Crafts & Additions; the wrench tag is shared with Mekanism, AE2 and Create. Ad Astra adds `steel`, `desh`, `ostrum`, `calorite` (ingots, nuggets, plates, ores, raw, blocks) and `ice_shard` ores. Fuel, oil and oxygen of Ad Astra are its own fluids; Mekanism has no oil or fuel fluid tag (Measured: tag list of the installed jar), so no fuel collision is expected there.
  - Ad Astra issue 838 (open, 2026-11-07, 1.21.1): crash when its gas tank distributes oxygen into stacked Mekanism fluid tanks. Reported on 1.21.1; not confirmed on 1.20.1.
  - Mekanism's own oxygen and hydrogen fluids carry the same tags as Ad Astra's, so an Ad Astra oxygen loader may accept Mekanism's fluid (inference from the tag files).
- Almost Unified and Almost Unify Everything: Ad Astra adds a third mod to `ingots/steel` and `storage_blocks/steel` (already shared by Mekanism and Superb Warfare, `.claude/refs/notes.md`) and joins `plates/iron` and `rods/iron`. Whether steel is in the Almost Unified preferred list was not read. Ad Astra issue 769 (open, 2026-02, in a pack with unification): steel from the Etrionic blast furnace turns into another mod's steel and cannot be compressed in the Ad Astra compressor. Not reproduced here (Claimed).
- Create 6.0.8: Ad Astra ships `data/create/recipes/` for crushing (22 ore recipes), cutting (4), milling (1), pressing (4: calorite, desh, ostrum, steel) and a launch pad interaction (`CreateCompat`, `LaunchPadInteractionPoint`). The CurseForge text for 1.15.20 says it was updated for Create 0.6.x (Claimed); Ad Astra issue 692 (Create 6.0.0 crash on 1.15.19) is open, but 1.15.20 and later are the fixed releases and the jar's `mods.toml` has no Create dependency. Issue 627 (open, 1.15.18, Create crushing wheels give Venus cobblestone from normal ores) and issue 708 (open, ClassCastException with Ad Astra blocks in Ponder) were not reproduced. Issue 500 (open, 2024, Create elevators in space stations move after restart).
- Applied Energistics 2: no reference found. Not searched deeper.
- Distant Horizons 3.3.3: no Ad Astra issue names it (search on the tracker returned only issue 421, a REI crash). DH draws LODs per dimension; whether it handles the planet dimensions (fixed-biome noise worlds) and the void-like orbit dimensions was not run. The jar uses vanilla dimension JSON and `DimensionSpecialEffects`, no custom chunk generator for DH to miss (inference).
- Oculus 1.8.0 and Embeddium 0.3.31 with custom dimension effects: no compat code in the jar. Open reports on the tracker: issue 559 (2024-05, Forge 1.20.1, Oculus and Embeddium, Complementary: in orbit everything below the horizon fades to gray; the maintainer: "not much I can do", a BSL config was offered), issue 543 (open, armor with shaders draws a small second player near the crosshair), issue 592 (open, space suit tanks FPS with Complementary Reimagined r5.1.1), issue 818 (open, 2026-09-13, Iris 1.8.14 on 1.21.1: sky and clouds remain on the Moon with shaders). The pack's shader packs (BSL, Complementary Reimagined, Mellow, Solas) were not tested with it. Inference: shader packs treat unknown dimensions as the Overworld, so they draw their own sky over the planet sky (not read from Oculus).
- L2 Hostility 2.5.19: its difficulty data (`l2hostility_config/difficulty/`) has entries only for `overworld`, `nether` and `end`. Read from the L2 Hostility source (`SectionDifficulty`, `WorldDifficultyConfig`, `LHConfig`; default branch, not the 2.5.19 tag): a dimension that is not in `levelMap` uses `defaultLevel()` from the common config: `defaultLevelBase` 20, `defaultLevelVar` 16, `defaultLevelScale` 1.5 ("for mod dimensions"). Ad Astra's planets are such dimensions (for comparison, the shipped End entry is base 40, scale 1.5, variation 16). The pack ships no L2 Hostility config, so planet monsters (Pygro, Mogler, Martian Raptor, Star Crawler, Sulfur Creeper) would start at about level 20 plus the player-based part. Whether this is wanted is the user's call.
- Improved Mobs 1.13.7: its whitelists and dimension handling were not read. Ad Astra's mobs and its `CreeperMixin`, `HoglinMixin`, `ZoglinMixin` (Sulfur Creeper, Mogler) were not checked against Improved Mobs.
- Zombie Awareness, Simple Enemy, Guard Villagers, Enhanced Celestials 2: no interaction found; not checked. Planet temperature and oxygen damage apply to every living entity on a planet, including TACZ NPCs and Superb Warfare vehicles driven there (Claimed by the config text "Disables oxygen damage").
- Other ocean/structure mods: Ad Astra's oil wells share Overworld oceans with ocean monuments; Structure Layout Optimizer (installed, Jigsaw) may touch the `oil_well` jigsaw pool; its option `deduplicateShuffledTemplatePoolElementList` stays off (`.claude/refs/notes.md`). Not run.
- Waystones, Touhou Little Maid (teleport crash 1146), Iron's Spells: planet dimensions are new levels; Waystones across dimensions and the maid teleporting between levels were not checked.
- `.claude/refs/issues.md` and `.claude/refs/notes.md`: no entry bans Ad Astra. The notes on key binding, Distant Horizons with new world generation (Deeper and Darker, End Remastered) and Almost Unified apply.

## How big is it

Ad Astra is a medium world-feature, between a tech mod and a dimension mod: 5 planets plus 6 orbit dimensions and a full machine chain, but no bosses and only 12 mobs. It is smaller in combat content than The Aether or The Twilight Forest and larger in dimensions and tech. 7.5 MB (8.1 MB with the two libraries), 8 structures, about 420 blocks and items, 324 recipes.

Comparison with the others (Measured by reading):

| | Ad Astra | Northstar Redux | Creating Space | Beyond Earth |
| --- | --- | --- | --- | --- |
| Dimensions | 11 (5 planets, 6 orbits) | 8 (Moon, Mars, Mercury, Venus, 4 orbits) | 6 | 15 (adds Phobos, Deimos) |
| Mobs | 12 (+ trader, villagers) | 16 | 0 (2 entities: rocket, room atmosphere) | not counted |
| Structures | 8 | 2 | Moon and Mars folders | not counted |
| Blocks and items (lang keys) | 333 and 84 | 306 and 118 | 66 and 160 | not counted |
| Rockets | 4 tiers, rover | Create contraption | Create contraption | tiers |
| Dependencies | Resourceful Lib, Botarium, (Resourceful Config) | Create, GeckoLib | Create | none |
| Key bindings | R (radio), V (suit flight) | none | none | Space (rocket start), V |
| Release type | release | beta on Modrinth, release on CurseForge | release | beta (prerelease) |
| Last release | 2026-09-07 | 2026-09-23 | 2026-08-13 (CF) | 2024-04-14 |
| Repo activity | pushed 2026-09-13, default branch 1.21.1, 217 open issues | pushed 2026-11-17, default branch 1.20.1/dev, 30 open | pushed 2026-11-12, default branch 1.21.1-release, 24 open | no repository |

Northstar Redux has been committed to this month on its 1.20.1 branch, which is a better maintenance signal for 1.20.1 than Ad Astra's, whose repository default is 1.21.1 and whose 1.20.1 line gets one release per year (1.15.20 on 2025-03-04, 1.15.21 on 2026-09-07).

## Other candidates, short

- Create: Northstar - Redux: the real alternative. Needs Create 6 (installed) and GeckoLib 4.7 to 4.9 (installed, pinned 4.8.4, in range). No key binding. 0 hard mixin conflicts. Its tracker: issue 41 (open, "better shader support"), issues 95 and 126 (closed 2026-06, Distant Horizons renders over a dust storm and particles) and 146 (open, oxygen tag for other mods' recipes). Beta on Modrinth. Hooks `LevelRenderer.renderLevel` with an inject (shared with Oculus, Flerovium, Chloride redirects; not hard). It uses Create's rocket contraptions, not Ad Astra's tiers and machines; the tech chain is Create's. It fits a Create-heavy pack and keeps Mekanism out of the chain. Not the user's request.
- Creating Space: smallest, Create only, 0 mobs, release. Same idea as Northstar with less content. CurseForge has the newer file.
- Beyond Earth: frozen since 2024-04, prerelease, the project Ad Astra grew from (same planet set). Overlaps Ad Astra completely; never both.
- Cosmic Horizons: alpha, 98.7 MB, 3D space and ship physics; hard overwrite conflict with AsyncParticles; reject.
- Cosmos Infinia, Stellar Explorer, AlienCraft, Beyond Sol, Cosmic frontier, The Stellar Conquest: small or old, not read (not enough downloads or activity to justify reading in this run).

## Overlap with the two other candidates (not researched)

DivineRPG and Terramity add their own dimensions and bosses. Ad Astra's planets and mobs share nothing with them (no shared mobs or biome tags are known). What stacks: more custom dimensions for Distant Horizons to generate, L2 Hostility's default level for every mod dimension (base 20, see above), a longer first-launch mod list, and more `LevelRenderer` and `DimensionSpecialEffects` hooks that Oculus has to carry. Not checked: whether either of them also adds planets or a moon.

## Settings the candidate needs and where they would live

Nothing is needed for the mod to do its job (the oxygen, temperature and gravity systems run by default per the config text; the defaults of the booleans were not read). Recommended:

- `config/defaultoptions/keybindings.txt`: unbind `key.ad_astra.open_radio` (R). V (`key.ad_astra.toggle_suit_flight`) may stay by the item-limited exception, if the user agrees. This is `keybindings.txt` work, not `extra/options.txt` (no combination).
- Resourceful Config writes `config/<id>.jsonc` (the installed instance has `structure_layout_optimizer.jsonc`; inference that Ad Astra's files are `ad_astra.jsonc` and `ad_astra-client.jsonc`; names not read from the jar). Gameplay options (`disableOxygen`, `disableTemperature`, `disableGravity`, `disableAirVortexes`, `launchFromAnywhere`, `disabledPlanets`, `planetRandomTickSpeed`) are server settings: if shipped, they go directly in `config/`. Client options (`jetSuitEnabled`, bars, `spaceMuffler`) would go under `config/defaultoptions/extra/config/`, but Resourceful Config may create the file before Default Options runs (as Chloride and Oculus did), so check the `Populated` line.
- `disabledPlanets` can hide planets. `disableOxygen` and `disableTemperature` take the survival core out; nothing here says the pack should.
- L2 Hostility: a shipped override of `defaultLevelBase` and friends (common config of L2 Hostility) if planet levels are too high. Not decided.
- Side: `both` for Ad Astra, Resourceful Lib and Botarium (Modrinth `required/required` for all three; no `clientSideOnly`).
- After adding: `packwiz refresh`; check that packwiz added Resourceful Lib and Botarium (Modrinth lists them as required dependencies of 1.15.21, so it should). Check that the `.mrpack` and the CurseForge export build.

## What was not checked

- Nothing was run in the game or on a server: no launch, no planet, no rocket, no shader in orbit, no Distant Horizons on a planet.
- The defaults of Ad Astra's config booleans and the config file names; the radio key's use condition; the exact item chain of the progression.
- The CurseForge listing of Cosmos Infinia, Stellar Explorer and the small CF mods (not read); CurseForge was searched by web search and the `cfwidget` mirror, not crawled.
- Ad Astra against AE2, Botania, Iron's Spells, Touhou Little Maid, Waystones, Improved Mobs, Guard Villagers, Simple Enemy by name; Jar-in-Jar contents of the candidates in the Mixin scan.
- The L2 Hostility source was read from the default branch, not the 2.5.19 tag.
- How the planet sky behaves with each shader pack of the pack (BSL, Complementary Reimagined, Mellow, Solas); whether `Oculus` 1.8.0 renders the custom sky (reports: 559, 543, 592 open).
- Whether 1.15.21's reported empty water tag (issue 813) happens here; it needs a world load with Mekanism and a look at the log ("Empty tag: TagKey[minecraft:fluid / minecraft:water]").
- Evidence files: `scripts/mixin_hard.js`, `data/mixin_candidates.csv`, `data/mixin_hard_result.txt`, `data/tag_overlap.txt`, `data/adastra_issues_extract.txt`.

Decision 2026-12-01 (user): added; Ad Astra 1.15.20 pinned, R unbound, V kept, no L2 Hostility override (the run's recommendations; the user did not answer those questions).
