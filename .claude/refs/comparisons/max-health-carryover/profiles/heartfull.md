# Profile: Heartfull (slug `heartfull`)

Topic: max-health-carryover (ohm, Forge 1.20.1). Written by mod-profiler, 2026-12-06. Facts only; no ranking.

Top line: the jar is a Forge 1.20.1 build (`javafml`, `loaderVersion="[47,)"`, Minecraft `[1.20.1,1.20.2)`), but with the pack as it stands it does not load. Its `mods.toml` requires `heart_crystals` `[2.1.1,)` (the roselot project, modId `heart_crystals`) and `healpgood` `[1.5.3,)`. The installed Heart Crystals is n643064's `heart_crystals` 1.0.0, which has the same modId and is out of range, and the roselot project cannot be installed beside it (same modId). The roselot project also needs Blueprint `[7.0.0,)`, which is not installed. Heartfull does not carry the max health over the End exit: it has no Clone code of its own, and its two parts stay death-only. Details below.

## 1. Identity

- Name: Heartfull. Slug: `heartfull`. Kind: mod (Forge, a merge addon of two heart mods, no content of its own beyond two Mixins and recipe/tag/loot overrides).
- Modrinth: https://modrinth.com/mod/heartfull (project id `DLMMXHAl`; version `xWpilPlL`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/heartfull
- Repository: none listed on either site (Measured: Modrinth `source_url` and `issues_url` are null; CurseForge shows no source link). Claimed: none.
- Official site and wikis: none. Modrinth `wiki_url` null; the only link is a Discord invite (`https://discord.gg/vC7JJEzUVQ`, Claimed, Modrinth and CurseForge).
- Author: Modrinth team `x14x7s25` has one member (Owner `Lon4th`); `mods.toml` `authors="L4th"` (Measured by reading; Modrinth team API).
- Related projects it needs: Healing Pretty Good (Modrinth `healing-pretty-good`, project `XHAKyrZL`) and Heart Crystals by roselot (Modrinth `heart_crystals`, project `4RfZdduG`, author Rose/Yape). The installed Heart Crystals is a different project (n643064, Modrinth `heart-crystals`).

## 2. Release

- Newest file for 1.20.1 Forge: version `1.0`, file `heartmodsmerge-1.0.jar` (18,939 bytes), date 2026-08-04T17:31:10Z (Modrinth version `date_published`), release type `release`. Only one version exists on Modrinth; CurseForge shows the same file (Claimed, WebFetch 2026-12-06).
- Hash (Measured: downloaded to `<work dir>/heartfull/jar/`, hashed locally, equal to the Modrinth record): sha1 `e59bb8f77bcf12b74f9677f629f9d8d6b92cbb59`, sha512 `4bd9730b6e87de533c98f7001dabf37279fef4b7253f54475167033ff8b5ae419b8f092061dd89ea2d3b96b40a5fec065d46de6b9f2b82a7bb27742b498dc3cb`.
- Loader and range from the jar (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`, Forge dependency `[47,)`, Minecraft `[1.20.1,1.20.2)`, `displayName="Heartfull"`, `modId="heartmodsmerge"`, `version="1.0"`. Modrinth lists `loaders = ["forge"]`, `game_versions = ["1.20.1"]`; both agree with the jar.
- Loads on Forge 1.20.1 as a jar: yes (Measured by reading the metadata). Loads in the pack as it stands: no (see section 6).
- `pack.mcmeta` `pack_format` 15 (Measured by reading). No resource pack listing is needed; the jar's resources are data and assets for the two mods.
- Licence: Modrinth `LicenseRef-All-Rights-Reserved` and CurseForge "All Rights Reserved" (Claimed). The jar's `mods.toml` says `license="MIT"` and the jar has no LICENSE file (Measured by reading). The two statements disagree; the Modrinth/CurseForge statement is the one a player sees.

## 3. Downloads and future

- Downloads: Modrinth project 81 (Measured, Modrinth API, 2026-12-06). CurseForge 98 (Claimed, WebFetch of the page, 2026-12-06). The file-level count was not read.
- Last release: 1.0, 2026-08-04 (Measured, Modrinth). Last update on Modrinth: 2026-08-04 (`updated` field). CurseForge: "Updated 4 months ago" on 2026-12-06 (Claimed).
- Last commit: no repository (Measured: none listed).
- Open or recent issues: no issue tracker is listed on either site, so none could be read (Measured: `issues_url` null; CurseForge "Links" has only Discord).
- Direction the author states: the Modrinth body says only what the addon does (quoted below); no roadmap (Claimed). Modrinth body, verbatim: "This addon merges Healing Pretty Good and Heart Crystals. Heart Crystals from Heart Crystals mod doesn't generate naturally. Instead Heart Crystal Shards from Heart Crystals mod can be crafted using Heart Crystal Sliver from Healing Pretty Good mod. Heart Crystals from Heart Crystals mod use mechanic of Heart Crystals from Healing Pretty Good mod, giving temporary hearts. Heart Containers from Healing Pretty Good mod are crafted using Heart Crystals from Heart Crystals mod, and give permanent hearts."
- Maintenance signal: one version, one author, no repository, no tracker: this is a single-release addon (inference from the listing).

## 4. Function

- Stated purpose (Claimed, Modrinth description): "Addon that merges two mods: Heart Crystals, and Healing Pretty Good."
- What the jar does (Measured by reading the bytecode):
  - `Heartfull` (`@Mod("heartmodsmerge")`): `commonSetup`, `onServerStarting`, `onClientTick` and `ClientModEvents.onClientSetup` have a body of a single `return`. The entry class does nothing at runtime.
  - `mixins/HeartCrystalItemMixin` targets roselot's `com.rosemods.heart_crystals.common.item.HeartCrystalItem`. It injects at HEAD into `use` (`m_7203_`, cancellable). When `ExtraHealthHelper.addTempHealth(player, 1)` (Healing Pretty Good) returns true, it removes one crystal from the stack, heals 2 HP, adds the stat and the 24-tick cooldown, plays the roselot sound and cancels the vanilla `use`, so roselot's own permanent path never runs. When it returns false, the crystal is refused and the `use` is cancelled. It also injects at HEAD into `appendHoverText` (`m_7373_`) to add a line "+1 Temporary Heart (Max N)" (lang key `block.heartmodsmerge.heart_crystal.desc`, Measured by reading).
  - `mixins/HeartContainerItemMixin` targets Healing Pretty Good's `HeartContainerItem`; it only overrides `appendHoverText` for the line "+1 Permanent Heart (Max N)" (Measured by reading). No behaviour change.
  - Data overrides (Measured by reading the JSON in the jar): `data/heart_crystals/forge/biome_modifier/add_feature/heart_crystal.json` with `"biomes": []` (so roselot's feature is added to no biome: no natural generation, as the body says); a shard recipe under `data/heart_crystals/recipes/`; `data/healpgood/recipes/*` and `data/healpgood/tags/*`, `data/healpgood/loot_tables/blocks/heart_crystal_block.json`. Several of these have the same resource paths as the roselot and Healing Pretty Good files, so the result depends on the load order of the packs. Not checked in game.
- What it does not do (Measured by reading): it adds no Clone or Respawn handler, no attribute write, no config, no key binding, no item, no block, no entity, no network packet. Its classes do not reference `PlayerEvent$Clone`, `PlayerRespawnEvent`, `restoreFrom` or `assignValues` (checked in the constant pool of every class of the jar).
- Effect on the player (inference from the code): a crystal no longer gives permanent max health; it gives temporary hearts (Healing Pretty Good's counter, capped at `heartCrystalMax` × 2). A heart container gives permanent hearts (Healing Pretty Good's counter, capped at `heartContainerMax` × 2). The roselot permanent counter (`heartCount`) is then fed by nothing in the normal path.
- Description against source: the body and the lang strings agree with the bytecode (crystal = temporary, container = permanent). The listing's word "merges" says nothing about which of the two sides wins; the code shows the Healing Pretty Good side wins for the crystal.
- Category: utility / addon (Claimed, Modrinth `categories = ["utility"]`).

## 5. Defaults

- No config file is in the jar; no keys ship (Measured by reading: no `config/` and no `*.toml` other than `mods.toml`).
- The main feature is on as soon as the jar loads: the crystal use replacement and the recipes are always active (Measured by reading). There is no switch.
- Key bindings: none (no key mapping class in the jar; `ClientModEvents` is empty). Nothing to check against the key rule in `.claude/refs/notes.md`.
- Values that the behaviour depends on are the Healing Pretty Good config (`heartCrystalMax`, `heartContainerMax`, `healOnRespawn`) and the Heart Crystals config (roselot's `HCConfig`). Their defaults are the installed Healing Pretty Good's (Measured: installed jar `HealPGoodConfig`; the pack ships `config/healpgood-common.toml` per the records) and roselot 2.1.1's (not read here; the profile of the roselot project covers it).

## 6. Dependencies and side

From `mods.toml` (Measured by reading), with the installed state checked against `<work dir>/installed/` (read, not rebuilt):

| Requirement | Range | Mandatory | Ordering | Installed? | In range? |
|---|---|---|---|---|---|
| forge | [47,) | yes | none | Forge 47.4.28 (pack) | yes |
| minecraft | [1.20.1,1.20.2) | yes | none | 1.20.1 | yes |
| `heart_crystals` (roselot project, 2.1.1) | [2.1.1,) | yes | AFTER | installed `heart_crystals` is n643064's 1.0.0 (`heart_crystals-1.0.0-forge.jar`, modId `heart_crystals`, author n643064) | **no**: 1.0.0 is below 2.1.1; the same modId, so the roselot jar cannot be loaded beside it |
| `healpgood` (Healing Pretty Good) | [1.5.3,) | yes | AFTER | installed `healpgood-1.5.3-all.jar`, modId `healpgood` | yes |

- Transitive, not in `mods.toml` of Heartfull but in the roselot 2.1.1 `mods.toml` (Measured by reading): `forge [47.1.0,)`, `minecraft [1.20.1,)`, and `blueprint [7.0.0,)` (mandatory, ordering BEFORE). Blueprint is not installed: no jar provides modId `blueprint` (Measured: the `mods.toml` scan of `installed/`; the only match is a dependency line in the translation pack `jtrans-1.9.1.jar`, which is not a provider). Modrinth Blueprint (`VsM5EDoI`) has a Forge 1.20.1 build 7.1.5 dated 2026-09-07 (Measured, Modrinth API), so Blueprint is installable; it is not in the pack.
- Missing from the Modrinth dependency list of Heartfull: Blueprint (the Modrinth page lists only the two projects). The CurseForge page shows no dependency (Claimed).
- Side: `both` (Measured by reading: `mods.toml` dependencies `side="BOTH"`; the Mixins are in the common config with an empty `client` list; no client-only code). Modrinth `client_side = required`, `server_side = required` (Claimed). Metafile side should be `both` if it were added.

## 7. Conflicts with the installed mods

Same function, and what the installed mods already ship:
- Installed `heart-crystals` (n643064, `heart_crystals-1.0.0-forge.jar`, modId `heart_crystals`): its crystal adds permanent max health, and its state is kept by n643064's own mechanism (`.claude/refs/issues.md:487`). Heartfull replaces this mod's crystal with a temporary-heart crystal and needs roselot's project instead, so it covers the same ground as the installed mod in a different way. It cannot coexist with it (same modId; the version range is not met).
- Installed `healpgood` 1.5.3: Heartfull uses its counters (`ExtraHealthHelper.addTempHealth`) and its containers; the installed mod already ships both items. Heartfull adds no new heart source on top of them, it changes which heart items exist and what they do.
- Options that the installed mods already ship: `config/healpgood-common.toml` (`heartContainerMax`, `heartCrystalMax`, `healOnRespawn`, per the records) and roselot's config (not installed). Heartfull adds no option.

Mixin scan (Measured): `mixin_scan.py` on the Heartfull jar gave 4 rows (2 `CLASS` rows and 2 `Inject` rows): targets `com.rosemods.heart_crystals.common.item.HeartCrystalItem` (`use` `m_7203_`, `appendHoverText` `m_7373_`) and `net.deadlydiamond98.healpgood.common.items.upgrades.HeartContainerItem` (class only). `mixin_overlap.py` against `<work dir>/installed-mixins.tsv` (11,274 rows, 151 installed jars with Mixins, of the 195 installed jars): **0 hard conflicts** (no `Redirect`, `ModifyConstant`, or `Overwrite` on a target that another jar hooks), and no shared method on those targets. Neither target class is hooked by any installed jar in the index. The index compares names as written: the targets are roselot's and Healing Pretty Good's item classes, and the installed Mixin rows on Healing Pretty Good are on `EnderDragon`, `ItemEntity`, `Player` and the client listener (Measured). The candidate's `HeartCrystalItem` target is not in the installed index at all because the roselot jar is not installed.

Clone behaviour (the question of this topic):
- Heartfull's own code: no `PlayerEvent$Clone` handler, so Heartfull changes nothing on a Clone with `wasDeath == false` (End exit), and nothing on a death (Measured by reading the class constant pools).
- Its roselot dependency (2.1.1, Measured by reading `HCEvents`, `@Mod.EventBusSubscriber(modid="heart_crystals")`, so it is registered on the Forge bus): `onPlayerClone` runs for every Clone, with no `isWasDeath()` check. It copies the `heartCount` and `healthSet` of the original's capability to the new player (`getOriginal().revive()` is called first). Its `onPlayerRespawn` then sets the base max health from `heartCount` and heals. So roselot 2.1.1 would keep its crystal base across the End exit, if Forge fires `PlayerRespawnEvent` on that path (inference: Forge 1.20.1 `PlayerList.respawn` fires it on both paths; not read in the Forge jar, which is not in the work directory). This is the opposite of the records' statement, which covers the installed n643064 jar (`issues.md:487`) and not this project. Do not carry the roselot result over to the installed mod without reading it.
- Under Heartfull, however, the crystal no longer increments `heartCount`, because the crystal path is replaced by temporary hearts. So the roselot carry-over has nothing new to carry from crystals.
- Its Healing Pretty Good dependency (1.5.3, Measured by reading `HealPGoodRespawnEvent.onPlayerClone`): `if (event.isWasDeath())` copies `permHealth` from the original to the new player and, if `healOnRespawn`, heals; no code runs on an End exit. The temporary counter is not copied on any Clone and the attributes are not copied (the new player has no modifier). So the Heartfull temporary and permanent hearts from crystals and containers are both lost on the End exit.
- Result for case (b), End exit by the exit portal: Heartfull does not keep the raised max health. It gives temporary hearts from crystals (lost on End exit) and permanent hearts from containers (lost on End exit, as Healing Pretty Good already does). It does not restore the installed Heart Crystals' hearts and does not restore Healing Pretty Good's hearts without replacing them.
- Second base-value writer: the roselot part writes the base (`setBaseValue` in `setMaxHealthAttribute`, on login and respawn); the Healing Pretty Good part writes modifiers (ADDITION) on the same attribute. That pair is the same as the installed pair (records: "Healing Pretty Good writes modifiers"). Heartfull adds no third writer. It cannot be installed beside the installed Heart Crystals; installing it means replacing that mod, which the records' rule ("never two base-value writers beside Heart Crystals", `.claude/refs/notes.md:372` and `:384`) does not forbid by itself, but the replacement changes which base writer is installed. The installed n643064 jar keeps its base in a SavedData (records); roselot keeps it in a capability (Measured: the `HCPlayerInfo` capability), so the saved base of a world would not be read by roselot 2.1.1 (inference; not run).

Hardcore interplay with PlayerRevive (`playerrevive`, PlayerRevive 2.0.31): Heartfull has no hardcore code (Measured). The clone scan found that PlayerRevive references no `PlayerEvent$Clone`, `PlayerRespawnEvent` or `PlayerChangedDimensionEvent` (`clone_scan.tsv`). So Heartfull does not touch the revive flow directly. The roselot `revive()` call in its Clone handler is `Player.revive()` (an entity method), not the PlayerRevive mod. The exact order of PlayerRevive's revive against roselot's Clone was not read.

Other installed mods on the player path (from the records and the index): Data Anchor and Uranus inject `PlayerList.respawn`/`respawnPlayer`, TaCZ `ServerPlayer.restoreFrom`, Platform `ServerPlayer.tick`, VanillaBackport `Player.createAttributes`. Heartfull's classes do not touch any of them (Measured: the scan).

Rendering: Heartfull has no render code and no Mixin on a renderer. Embeddium and Oculus are not affected by Heartfull itself (inference from the classes; the roselot and Healing Pretty Good renderers are in their own jars).

## 8. Issues

No issue tracker is listed, so no issue could be cited. Negative points found by reading (each with its source):
- Compatibility, conflicting: the jar requires `heart_crystals` `[2.1.1,)` with the modId of the installed n643064 mod. Installing it needs the installed Heart Crystals removed, and the roselot jar and Blueprint added (Measured).
- Missing dependency: Blueprint `[7.0.0,)` (transitive, Measured by reading the roselot `mods.toml`) is not in the Modrinth or CurseForge dependency list of Heartfull.
- Behaviour change: the crystal of the roselot mod gives temporary hearts here, not permanent max health (Measured by reading the mixin and the lang file; the Modrinth body states it).
- Licence: "All Rights Reserved" on both sites, `license="MIT"` in the jar; no LICENSE file (Measured and Claimed). A `.mrpack` redistribution of an All Rights Reserved file needs the author's permission (inference from the licence text; not a legal reading).
- Single release, no repository, no tracker, one author (Measured).
- Refmap: the Mixin config names `mixins.heartmodsmerge.refmap.json`, which the jar does not contain (Measured). Mixin then uses the names as written (SRG names `m_7203_`, `m_7373_`); this is fine in a production Forge run if the names match, but it was not run (inference).
- The `HeartContainerItemMixin` method `m_7373_` has no annotation (Measured); it overrides `appendHoverText` of the target's superclass. Not run.
- Bugs: none found by reading. Not run, so none tested.
- Heavy, complicated, game balance: a crystal that gives temporary hearts with a 24-tick cooldown and a cap of `heartCrystalMax` × 2 (Measured in the code; the values are the Healing Pretty Good defaults, as read from its config class). Not measured.

## 9. Checks

`Func` ✓ (jar read and bytecode of the 2 mixins and the entry class; the description and the code agree on the crystal and the container) · `Future` ~ (one release, no repository, no tracker, no roadmap; "4 months" on CurseForge, Claimed) · `DL` ✓ MR+CF (MR 81 measured by the API, CF 98 claimed by WebFetch) · `Build` ~ (the jar is a Forge 1.20.1 build and its hash is verified; the dependencies are not met in the pack: roselot 2.1.1 is not installed and cannot be installed beside the installed Heart Crystals, and Blueprint is not installed) · `Conf` ✓ (Mixin scan of the jar against the 151 installed jars with Mixins: 0 hard conflicts; the modId clash is a dependency conflict, not a Mixin one, recorded under `Build`).

## 10. Not checked

- The roselot 2.1.1 jar was read for its dependency only: its `HCEvents` and `HeartCrystalItem` were read; its `HeartCrystals` main class, the `HCCommands` and the rest of its Mixins (`AbstractArrowMixin`) were not. Its own profile covers it.
- The Forge 47.4.28 `PlayerList.respawn` and the firing of `PlayerRespawnEvent` on the End exit path: the Forge jar was not downloaded, so the inference that roselot's respawn handler runs on the End exit is not measured.
- The installed n643064 jar's Clone handler (`HeartCrystalsForge$ForgeEvents.copyFrom`, cited in the records): not read by this profiler, it is the Heart Crystals profile's job.
- The data overrides of Heartfull (recipes, tags, biome modifier) against the roselot and Healing Pretty Good files: the load order of the resource packs was not run.
- Hardcore flow of PlayerRevive: not read beyond the clone scan.
- The file-level download count of Heartfull (Modrinth version `downloads`): not read; only the project count.
- No game run: nothing was started, no world was made, no Clone or respawn was observed.
- No source repository exists, so every behaviour is read from the jar, not from source (the brief allows this when no repository is public).
- Open question for the caller: whether a version of roselot 2.1.1 with the installed n643064 jar removed would keep the saved base of a world (inference from different storage; a test was not run).
