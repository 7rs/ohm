# Profile: Heart Crystals by roselotsofunderscores (slug `heart_crystals`)

Topic: max-health-carryover. Profiler output of 2026-12-06. Facts only.

**Name clash, read first.** This is NOT the installed Heart Crystals (author n643064, file `heart-crystals/heart_crystals-1.0.0-forge.jar`, Modrinth `heart-crystals`, pack metafile `modpacks/ohm/mods/heart-crystals.pw.toml`). Both declare the same Forge mod id `heart_crystals` (checked in both jars' `mods.toml`).

**Top stoppers (for this pack):**
1. Hard dependency Blueprint `[7.0.0,)` is required and not installed (no installed jar declares a `[[mods]]` entry with `modId = "blueprint"`; `jtrans` lists it only as a dependency reference). The jar does not start without it (inference from Forge's missing-dependency rule; not run).
2. It shares the mod id `heart_crystals` with the installed Heart Crystals. Both cannot load together (inference from Forge's duplicate-mod-id check; not run). Adding it means replacing the installed one (the user's case).

---

## 1. Identity

- Name: Heart Crystals (author Rose, `rose__________` on CurseForge; artist Yape). Kind: mod (Forge, client and server).
- Slug: `heart_crystals` (Modrinth project id `4RfZdduG`).
- Modrinth: https://modrinth.com/mod/heart_crystals (Claimed by the Modrinth API, read 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/heart-crystals (the jar's `displayURL` points here too; Measured by reading the jar). Slug `heart-crystals` on CurseForge is this project, not the installed one.
- Repository: https://github.com/roselotsofunderscores/heart_crystals (Measured by clone). Default branch `1.21.1`; the 1.20.1 line is branch `origin/1.20.1`.
- Issue tracker: https://github.com/roselotsofunderscores/heart_crystals/issues (jar `issueTrackerURL` points to `rosevcook/heart_crystals`, a different owner name; Measured by reading the jar).
- Discord: https://discord.gg/6uRtghgWnE (Claimed, Modrinth).
- Official site: none found (Claimed: none listed on Modrinth or CurseForge). Wiki: none (Modrinth `wiki_url` null).

## 2. Release

- Newest 1.20.1 Forge file: version `2.1.1`, file `heart_crystals-1.20.1-2.1.1.jar`, 442,497 bytes, published 2025-09-06T22:28:32Z, release type `release`, Modrinth version id `fRQd9pky` (Claimed by the Modrinth API; the file count is 5,121). Modrinth also lists 2.1.0 for 1.20.1 (Claimed); 2.1.1 is the newest.Modrinth changelog for 2.1.1: "added gallery support; general fixes; removed create mixing recipe".
- Hashes (Measured: I downloaded the file from the Modrinth CDN and hashed it): SHA-1 `57d632a5e5d141a0eebbdbd880c4b83bcbf7023b` (matches the API), SHA-512 `36335060cb92dc8557e052204142fafececed7126240e6dbfa6102f8cb314253a9fee9d4b563b19a9e282f7de052b7163369c9283fbe818a465d913957ac2f53` (matches the API).
- Loader as the jar reads it (Measured by reading `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[32,)"`, Forge only (no `neoforge.mods.toml`). Forge dependency `[47.1.0,)`, Minecraft `[1.20.1,)`. The pack's Forge 47.4.28 is in range. Modrinth and CurseForge list "forge, neoforge" for the file (Claimed); the jar has no NeoForge part.
- Manifest: `Implementation-Version: 2.1.1`, `Implementation-Timestamp: 2025-09-02T06:52:47+0100`.
- Loads on Forge 1.20.1: the jar is a valid Forge 1.20.1 build (Measured by reading). It does not run without Blueprint (see section 6).
- Source matching the jar: commit `86a767f` "2.1.1" (2025-09-02) on `origin/1.20.1`, `gradle.properties` `modVersion=2.1.1`, `minecraft=1.20.1`, `forge=47.1.3`. Checked: the jar's `HCEvents` bytecode calls the same `PlayerEvent$Clone`, `PlayerRespawnEvent` and `setBaseValue` paths as the source (Measured by `javap -c`). The jar was not compiled from this commit and not byte-compared.

## 3. Downloads and future

- Downloads: Modrinth project 11,477, file 2.1.1 5,121 (date counted: 2026-12-06, Claimed by the Modrinth API). CurseForge total 222,471 (date counted: 2026-12-06, WebFetch of the page, Claimed). Installed-mod counts are not comparable: different project.
- Last release (1.20.1): 2.1.1, 2025-09-06. Modrinth also lists 1.19.2 and 1.21.1 builds (Claimed).
- Last commit on the 1.20.1 line: `86a767f` "2.1.1", 2025-09-02 (Measured by clone). Last commit on the default branch (1.21.1 line): `edbd228` "minor version bump", 2026-11-07 (Measured by clone). The 1.21.1 `gradle.properties` says `mod_version=3.0.2`, `neoforge=21.1.196`, so the project moved on to NeoForge 1.21.1. The Modrinth project `updated` field (2026-11-07) follows that line (Claimed).
- Open issues (WebFetch of the issue list page; the GitHub API answered 403 "access not enabled" for this repository, so the list is from the page only; Claimed):
  - #13 "Suggestion", opened 2026-07-05, no comment shown.
  - #12 "Heart banner pattern has no anti-aliasing", opened 2026-06-24, 1 comment (visual, not labelled as bug).
  - #11 "[Bug]: When using mods that diminish health count, lost hearts still account for the mod's maximum health", opened 2026-06-18, labelled bug.
  - #3 "Russian translate done 100%", opened 2024-08-08.
  - The page showed 0 closed issues; the closed list was not visible, so it may be incomplete.
- Direction stated: the Modrinth description and the jar say nothing about future releases (Claimed). The 1.21.1 line is active (commit of 2026-11-07), the 1.20.1 line has no commit since 2025-09-02 (Measured by clone).

## 4. Function

- Purpose (Claimed, Modrinth and jar `description`): "Find Heart Crystals underground to permanently increase your health!" Terraria-inspired heart crystals in the world; each one used adds a permanent heart.
- Measured by reading the source (`common/item/HeartCrystalItem.java`): using a crystal item when `heartCount < maximum` increments `heartCount`, syncs it to the client, sets the vanilla `MAX_HEALTH` base to `heartCount * 2` (`HCEvents.setMaxHealthAttribute`), shrinks the stack, heals 2 HP, and applies a 24-tick cooldown. At the cap it shows a message and does nothing.
- Where the count lives (Measured by reading `core/other/HCPlayerInfo.java`): a player capability `PlayerHealthInfo` (`heartCount`, `healthSet`), serialised into the player's own data (player-keyed by the entity, not by name, not in overworld saved data). Keys written: `PlayerHeartsCount`, `PlayerBaseHealthSet`.
- Login (Measured, `HCEvents.onPlayerLoggedIn`): if `healthSet` is false, the base is set to `minimum * 2` and `healthSet` becomes true; if `heartCount < minimum`, the base is set to `minimum * 2` and `heartCount` is set to `minimum`. Otherwise nothing is written: the base then comes from the vanilla attribute data saved with the player.
- Respawn (Measured, `HCEvents.onPlayerRespawn`, `PlayerRespawnEvent`): sets the base to `heartCount * 2` and sets the health to the same value. The event fires for every respawn; Forge's `ForgeEventFactory.firePlayerRespawnEvent(player, endConquered)` does not branch on the flag (Measured by WebFetch of the Forge source, file `ForgeEventFactory.java`, branch 1.20.x).
- **Clone (Measured, `HCEvents.onPlayerClone`, `PlayerEvent.Clone`):** the handler calls `event.getOriginal().revive()`, then copies `heartCount` and `healthSet` from the original to the clone. It does NOT read `wasDeath` (bytecode: only `getOriginal` and `getEntity` are called). So the copy runs for a death and for the End exit. The base attribute is not copied by the clone; it is set by the respawn handler.
- **End exit (inference from the source):** Forge fires `Clone` with `wasDeath = false` and `PlayerRespawnEvent` with `endConquered = true`, both from `PlayerList.respawn` (vanilla/Forge call site not read; Mojang code). Under that order, the clone copies the count and the respawn sets the base to `heartCount * 2`. So the raised max health IS kept after the End exit, by this candidate, at its own count. Not run in the game.
- Death (Measured): the same Clone copy keeps the count; the respawn sets the base to the kept count. No reset on death: `HCConfig` has no reset key.
- Config (Measured, `core/HCConfig.java`, COMMON type): `Minimum Hearts` (default 5, range 1 to 1000; start hearts, so 10 HP), `Maximum Hearts` (default 20, range 1 to 1000; so 40 HP at the default), `Heart Lantern Regen Range` (default 2), `Max Y Level` (default 30, range -60 to 60; the spawn height of the crystals). Forge writes `config/heart_crystals-common.toml` (name by Forge convention, inference; not run).
- Description vs source: the description "start with 5 hearts, max 20" matches the defaults (hearts = 2 HP each, so 10 HP start and 40 HP max). No disagreement found.
- What it does NOT do: no temporary hearts, no death penalty and no reset on death, no GUI, no item-based heal beyond 2 HP per crystal, no key binding, no network channel beyond its own sync packet (`PlayerHealthInfoSync`, channel `heart_crystals:heart_crystals`). It does not read or write the data of any other heart mod.
- Other content (Measured by reading `common/`): Heart Lantern (regeneration within 2 blocks), Cupid's Arrow (its only Mixin, see section 7; heals a hit entity 6 HP), trim material, banner pattern, painting, Heart Crystal Lamp (1.21.1 line only, not this build; Claimed).
- Category: a permanent max-health source (a "heart source"), not a fix or a carry-over mod.

## 5. Defaults

- Main feature on by default: yes, crystals generate underground (biome modifier `add_feature`, `Max Y Level` 30). Measured in the data: `data/heart_crystals/forge/biome_modifier/add_feature/heart_crystal.json`.
- Start: 5 hearts (10 HP), cap 20 hearts (40 HP) at the defaults. The pack's shipped `config/heart_crystals.json` is the installed mod's file, not this one; this candidate ships nothing (the installed one's `maxLife` 120 is a different key in a different file).
- Key bindings: none. `grep` for `KeyMapping` and `Keybind` over the whole source returned nothing (Measured). Key rule (`.claude/refs/notes.md`): nothing to check.
- Default cap: `Maximum Hearts` 20, so 40 HP at most with the defaults, unless the value is raised (Measured, the default).

## 6. Dependencies and side

| Dependency | Required | Range in `mods.toml` | Installed? | In range? | Side |
|---|---|---|---|---|---|
| Forge | yes | `[47.1.0,)` | yes (pack Forge 47.4.28) | yes | both |
| Minecraft | yes | `[1.20.1,)` | yes | yes | both |
| Blueprint (Modrinth `blueprint`, id `VsM5EDoI`) | yes, `ordering = BEFORE` | `[7.0.0,)` | **no** | not installed | both |

- Blueprint: not installed (Measured: no metafile in `modpacks/ohm/mods/` mentions it; no installed jar declares `modId = "blueprint"` as a mod). Blueprint 1.20.1 Forge: 7.1.5 (2026-09-07, release), 7.1.4 (2026-05-06), 7.1.3, 7.1.2 (Claimed, Modrinth). 7.1.5 is in range. Blueprint's Modrinth record lists no dependencies for 7.1.5 (Claimed). Blueprint: project 8,355,434 downloads, client and server `required`, licence `LicenseRef-Abnormals-License`, updated 2026-12-05 (Claimed). Its licence was not read; the Modrinth licence id is the only source.
- Side: `both`. The jar's `mods.toml` marks every dependency `side = "BOTH"`. Client-only code exists only as `DistExecutor` for tab editors (`HeartCrystals.java`, `HCBlocks.setupTabEditors`, `HCItems.setupTabEditors`) and in the client packages (`CupidsArrowRenderer`, `CupidsArrowParticle`). Server needs it too (crystals, the attribute, the Mixin). So `side = "both"` in the metafile, as the installed one has. Modrinth environment `client_and_server` (Claimed).
- Keys: none. Config: `config/heart_crystals-common.toml` (COMMON, written at first start; see section 4).
- Required mod with the pack's Forge: Forge 47.1.0 or newer: yes.
- Libraries: the Blueprint dependency pulls a library the pack does not have: adding this mod adds Blueprint (its own rule: install a library only with the mod that needs it).

## 7. Conflicts with the installed mods

**Same function (replacement, not a sibling):**
- Installed Heart Crystals (n643064, `heart-crystals`, modId `heart_crystals`, file `heart_crystals-1.0.0-forge.jar`, `side = "both"`). Same mod id: the two cannot both load (inference from Forge's duplicate-mod-id rule; not run). The installed one stores its count in overworld saved data keyed by player name and sets the base absolutely at use and respawn (the records, `.claude/refs/issues.md:487`). The candidate stores its count in the player's own data. Swapping would not carry the installed count over: the candidate has no migration code and does not read the installed data (Measured by reading the candidate's source: nothing reads a saved-data file of the installed mod). A player who swaps the jar starts from `healthSet = false`, so the base is set to `Minimum Hearts * 2` (10 HP) at the next login (Measured in the code; the data path after a swap is inference).
- Healing Pretty Good (installed, `healing-pretty-good` 1.5.3): its permanent containers are modifiers and stack with any base (records, `.claude/refs/notes.md`). The candidate does not read Healing Pretty Good data (Measured: no reference). Both handle Clone: the candidate copies its count for every clone (death and End exit); Healing Pretty Good's Clone handler is for death only (`.claude/refs/issues.md:487`, Measured by the installed jar's Clone rows).

**Base-value writer (records `.claude/refs/notes.md:372` and `:384`):** YES. The candidate sets `MAX_HEALTH` base absolutely: at login (conditional), at each crystal use (`HeartCrystalItem.use`), and at each respawn (`HCEvents.onPlayerRespawn`, and by inference the End exit). It is the same class as the installed Heart Crystals, Simple Life Crystals and Customizable Player Health. It must not sit beside any of those, and it replaces the installed one, which is also a base writer.
- Terramity base-changing rings (records): the candidate's absolute base overwrites any base set by Terramity at each use and respawn (same as the installed Heart Crystals; Measured in code, the Terramity side not read here). Whether Curios re-equips a worn ring after respawn before the candidate's handler sets the base is the open question of `.claude/refs/notes.md:376`; not read for this candidate.

**Mixin scan (Measured, `mixin_scan.py` on the jar, then `mixin_overlap.py` against `installed-mixins.tsv`):**
- The jar holds one Mixin config, `heart_crystals.mixins.json` (`required: true`, `compatibilityLevel: JAVA_17`, `minVersion 0.8`), and one class, `com.rosemods.heart_crystals.core.mixin.AbstractArrowMixin`, target `net.minecraft.world.entity.projectile.AbstractArrow`:
  - `@Redirect` on `onHitEntity`, `INVOKE Lnet/minecraft/world/entity/Entity;hurt(Lnet/minecraft/world/damagesource/DamageSource;F)Z`.
- Hard conflicts (same call redirected or constant modified, or an overwrite of a hooked method): **0**. No installed Mixin hooks `AbstractArrow.onHitEntity` or redirects the same `Entity.hurt` call from that method. Compared rows: 11,274 rows of 151 installed jars with Mixins (of 195 installed jars; the index is `<work dir>/installed-mixins.tsv`).
- Shared class only (not hard): `AbstractArrow` is also hooked by Ad Astra (`tick` inject), Aether (`tick` inject), Goety (`canHitEntity` HEAD inject), L2 Library (`tickDespawn` HEAD inject), Touhou Little Maid (`ArrowMixin` `tick` HEAD inject and an accessor), and Iron's Spells (an accessor on `inGround`). None on `onHitEntity`.
- Player path: the candidate has no Mixin on `Player`, `ServerPlayer` or `PlayerList`.

**Other installed mods on the player path (Measured by the clone and Mixin scans):**
- PlayerRevive 2.0.31 (hardcore revive flow): its `PlayerRevive` events are `PlayerBleedOutEvent` and `PlayerRevivedEvent`; it references no `PlayerEvent$Clone` and no respawn event (`clone_scan.tsv`). Its Mixins on the player are `Player.canBeSeenAsEnemy` (HEAD) and `ServerPlayer.getPermissionLevel` (HEAD), plus accessors on `CombatTracker` and `LocalPlayer`. None touches the health base. Inference: a revive keeps the same entity, so the count stays without any event. Not run.
- Hardcore, with the candidate: a death of the player (the bleed-out ending in death, or a plain death) fires `Clone` with `wasDeath = true`, and the candidate keeps the count at death (no reset). The candidate has no hardcore-specific code.
- AttributeFix 21.0.5: no `Clone` or attribute copy (`clone_scan.tsv`); no conflict.
- Curios and Terramity: see the base-writer paragraph above.
- Healing Pretty Good: no Mixin conflict (its Mixins are on `EnderDragon`, `ItemEntity`, `Player`, `ClientPacketListener`; none on `AbstractArrow`).

**Installed mods with the same function (permanent heart sources):** installed Heart Crystals (n643064), Healing Pretty Good's containers (permanent part), Simple Life Crystals and Customizable Player Health (not installed; base writers). Options already shipped by the pack for the installed Heart Crystals: `config/heart_crystals.json` with `maxLife` 120, `starterLife` 20, `lifeIncrement` 1, `resetOnDeath` false (`.claude/refs/settings.md:470` to `:477`). This candidate has no key of those names: its settings are `Minimum Hearts`, `Maximum Hearts`, `Heart Lantern Regen Range`, `Max Y Level` in another file, with the defaults 5, 20, 2, 30 (so 40 HP at the cap, not 240 HP).

## 8. Issues

- Compatibility / conflicting: issue #11 (open, labelled bug, 2026-06-18): "When using mods that diminish health count, lost hearts still account for the mod's maximum health". Claimed, WebFetch of the list page; the body was not read. Its cause is the mod's maximum-health calculation when another mod lowers the count. Not installed here: no installed mod lowers the heart count (Diminishing Health and Limited Lives are not installed, per `candidates.md`).
- Duplicate mod id: the same `heart_crystals` id as the installed mod (section 7). Not an issue of the candidate, but a stopper for any pack that keeps the installed one.
- Bugs (read in source): none found in the death path; the clone copies the count, and the respawn sets the base; `HCEvents.onPlayerLoggedIn` raises a count below the minimum (by design). No confirmed bug.
- Heavy: none reported. The cap is a per-player value (`Maximum Hearts`); no per-tick code (Measured: no tick handler in `HCEvents`).
- Complicated: none reported.
- Game balance: at the defaults the candidate gives at most 40 HP (20 hearts). The installed heart source with the pack's settings gives up to 240 HP. Not a bug: a fact of the settings.
- Visual: #12 (banner pattern anti-aliasing, open, Claimed).

## 9. Checks

`Func ✓` (jar and source read, bytecode compared), `Future ~` (the 1.21.1 line is active, but the 1.20.1 line has no commit since 2025-09-02, and 4 issues are open), `DL ✓ MR+CF` (Modrinth 11,477 and 5,121; CurseForge 222,471), `Build ~` (the jar is a Forge 1.20.1 build, but its required dependency Blueprint `[7.0.0,)` is not installed), `Conf ✓` (151 installed jars with Mixins, of 195 installed: 0 hard conflicts; the candidate has one Mixin on `AbstractArrow`).

## 10. Not checked

- GitHub API (`gh api` and `api.github.com`): the repository answers 403 "access not enabled for this session". Issues came from the WebFetch of the issue list page only (4 open, 0 closed visible); no issue body, no closed issues, no commit messages except the ones above.
- The vanilla/Forge call site of `PlayerRespawnEvent` and `PlayerEvent.Clone` in `PlayerList.respawn` (Mojang and Forge code not in the fetched file): the End-exit result is inference from the handler and the Forge factory.
- Blueprint's jar and licence text (only Modrinth metadata read); Blueprint's own dependencies beyond the Modrinth list.
- The NeoForge build claimed on Modrinth and CurseForge (not part of this jar; not downloaded).
- The Curios and Terramity respawn order (`.claude/refs/notes.md:376`): not read for this candidate.
- PlayerRevive's bleed-out and revive code (only its event classes and Mixin rows read): the hardcore statement is inference.
- The Forge duplicate-mod-id and missing-dependency behaviour: stated from Forge's rules, not run.
- No run in the game: no test of the End exit, the swap with the installed mod, or the Blueprint start.
- The CurseForge file list beyond the page summary (the file list needs a login or the API).
- Work files: `<work dir>` is `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/heart_crystals/` (`jar/hc.jar`, `full/` with history, `src/`, `scan/cand.tsv`, `scan/overlap.md`).
