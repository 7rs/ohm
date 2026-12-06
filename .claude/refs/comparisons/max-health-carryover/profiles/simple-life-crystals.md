# Profile: Simple Life Crystals (simple-life-crystals)

Topic: max-health-carryover. Profiler: mod-profiler (Steps 2 and 3, one candidate). Date of reading: 2026-12-06. Facts only; no comparison with other candidates.

Labels: **Measured by reading** = read from the jar's class files, `mods.toml` or the Modrinth JSON; **Claimed** = listing or web page of the author or a platform; **inference** = my reasoning from the measured facts; **not checked** = not read or not run.

Kind: mod. Forge 1.20.1 build: yes (`mods.toml`, `loaderVersion="[47,)"`, `minecraft [1.20.1]`). Nothing was run in the game.

## 1. Identity

- Name: Simple Life Crystals (jar and CurseForge page title "Life Crystals"; the in-game names are "Life Crystal" and "Mini Heart Lantern" / "Medium Heart Lantern" in `en_us.json`).
- Slug: `simple-life-crystals`. Modrinth project id `Ufp1ecKC`.
- Kind: mod (MCreator-generated code).
- Modrinth: https://modrinth.com/mod/simple-life-crystals (**Measured**: API, `mr/mr_proj_simple-life-crystals.json`)
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/simple-life-crystals (**Claimed**: WebFetch, page title "Life Crystals")
- Author: `Tazgirl_` (CurseForge `tazgirl_`; Modrinth team list empty). **Measured by reading**: `mods.toml` `authors="Tazgirl_"`.
- Repository: none on Modrinth or CurseForge; none named in the jar (`mods.toml` `displayURL` is a broken MCreator link, `https://mcreator.nethttps://www.curseforge.com/members/tazgirl_/projects`). Shallow clone: not possible.
- Official site: none found. Wiki: none found. Issue tracker: none listed (Modrinth `issues_url` null).

## 2. Release

- Newest file for 1.20.1 Forge: version 1.2.1, file name `simplelifecrystal-1.2.1-1.20.1 (forge).jar`, Modrinth version id `TjObbi9o`. Release type: `release`. Date: 2025-04-06T23:45:46Z (Modrinth). CurseForge lists the same file as uploaded 2025-03-25 (**Claimed**). The jar's entries are dated 2025-03-25 (**Measured by reading**).
- Hash: sha1 `f1d1f85ab89dbae414751f1ded092cac9458bfb7` (checked on the downloaded file, equal to the Modrinth value). sha512 `539bd6dc745db71a281790d359a41ff70bf8c55bc086053e9b3c799ce11297e83abb79b1d3e69d0df0f83e563b1169cb4875e59eb89d767c785e26d4ae461962` (first 40 characters checked; the full value matches the Modrinth JSON).
- Size: 142,734 bytes (Modrinth).
- Jar: `<work dir>/simple-life-crystals/jar/simplelifecrystal-1.2.1-1.20.1-forge.jar`.
- Loader and range (**Measured by reading**, `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`, `modId="simplelifecrystal"`, `version="1.0"` (the jar's own version string does not match the file name 1.2.1), `minecraft` `versionRange="[1.20.1]"`, mandatory, side BOTH. No other `[[dependencies]]` entry. The jar also carries `META-INF/neoforge.mods.toml` (NeoForge metadata; Forge 47 reads `mods.toml`).
- Other files on Modrinth: 1.2.1 NeoForge 1.20.6, 1.1 NeoForge 1.20.4, 1.1 Forge 1.20.1 (2024-10-13). Not used here.
- Loads on Forge 1.20.1: **Measured by reading** the metadata only; not run.

## 3. Downloads and future

- Downloads: Modrinth project 17,460, the 1.2.1 Forge file 8,579 (API, read 2026-12-06). CurseForge 141,961 (page, WebFetch, 2026-12-06; **Claimed**). Modrinth followers 12.
- Last release: 2025-04-06 (Modrinth), about 20 months before today.
- Last commit: none (no repository).
- Issues: no public issue list. The CurseForge page shows "Comments (18)", but the fetched text contains no comment (**not checked**).
- Direction: the Modrinth description ends with "Update 1.2" (undated in the text) and states no plan (**Claimed**).
- Platforms: the Modrinth project lists game versions 1.20.1, 1.20.4 and 1.20.6; the Forge file is 1.20.1 only (**Measured**, API).

## 4. Function

What it is for (**Claimed**, Modrinth description): "Adds rare life crystals that appear in caves between y = -64 and y = 32"; the default config lets a player consume 10 crystals and gain a heart per crystal; generation and structures are configurable; a Mini Heart Lantern block is also added.

What it does (**Measured by reading**, class files):
- `LifeCrystalItemItem` / `LifeCrystalItemPlayerFinishesUsingItemProcedure`: using the item (on finish) reads the player's counter `NumberOfLifeCrystalsUsed` (a `double` in a Forge capability on the player entity). If the counter is below `USES` (default 10), the counter goes up by 1 and the attribute `generic.max_health` base value goes up by `AMOUNT` (default 2.0). If the counter has reached `USES`, the server sends the message "You have reached your maximum uses of this item" and the stack loses one item; no health is added.
- The base value is written **additively**: `setBaseValue(getBaseValue() + AMOUNT)` (bytecode lines 181-214). The records (`.claude/refs/notes.md:372`, `:384`) say "sets the base absolutely"; the bytecode does not show that for the use path.
- `SetHealthOnSpawnProcedure.onPlayerRespawned` (`PlayerRespawnEvent`, static, `@SubscribeEvent`, class `@Mod.EventBusSubscriber`, so registered automatically): `setBaseValue(getBaseValue() + NumberOfLifeCrystalsUsed * AMOUNT)`. Also additive. On a player whose base is the vanilla 20 (a new player), this gives 20 + 2 × counter; with any other base writer it adds to that base instead.
- `SimplelifecrystalModVariables$EventBusVariableHandlers.clonePlayer` (`PlayerEvent.Clone`): calls `getOriginal().revive()` (the MCreator template call; its effect in vanilla was not checked), then copies `NumberOfLifeCrystalsUsed` from the original's capability to the new player's capability. The copy is done **before** and **regardless of** `isWasDeath()`: the branch on `isWasDeath()` at bytecode 65-69 jumps to the same `return` either way. So on death and on leaving the End the counter is copied; the attribute base is not copied by this handler.
- `onPlayerLoggedInSyncPlayerVariables` and `onPlayerRespawnedSyncPlayerVariables`: send the counter to the client (sync packet). No attribute write.
- Persistence: `PlayerVariablesProvider` (`serializeNBT`/`deserializeNBT`) and `writeNBT`/`readNBT` with key `NumberOfLifeCrystalsUsed`; the capability is attached to entities by `onAttachCapabilities`. The counter is stored in the player's own saved data (keyed by the player entity, not by name). **Measured by reading.**
- Generation: `spawn_health_crystal` biome modifier and four structures (heart shrine, heart chamber, stone and deepslate buried altars), all with configurable failure chances (**Measured by reading**, file names and config keys; the heights and biome lists were not read).
- Lanterns: `HeartLanternOnTickUpdateProcedure` and `MediumHeartLanternOnTickUpdateProcedure` with config keys `MILENABLE`, `MILRADIUS`, `MILTICKCHANCE`, `MILREGENLEVEL`, `MILREGENDURATION`, `MELENABLE`, `MELRADIUS`, `MELTICKCHANCE`, `MELREGENLEVEL`, `MELREGENDURATION` (names read; the regeneration logic was not read).
- The crystal block drops the item (loot table `life_crystal.json`). The item is not craftable: the only recipe in the jar is `mini_lamp_craft.json` (the lantern) (**Measured by reading**).

What it does not do (**Measured by reading**): no `Mixin` (no `mixins.json`, no Mixin annotation), no change of max health on login or on death by itself beyond the respawn handler above, no key binding (no key mapping class in the jar), no network change beyond the sync packet.

Description against source: the description says "gain a heart per crystal"; the config key `Health per crystal` is 2.0 HP (one heart). Consistent. The description says the crystals are in caves between y -64 and y 32; the biome modifier was read by file name only, so this is **not checked**.

Category: heart source (a progression item that raises base max health, with its own counter).

## 5. Defaults

- Config file: `config/LifeCrystalConfigs.toml`, type COMMON (**Measured by reading**, `ModLoadingContext.registerConfig`). Mods write it at first launch.
- Keys: 23 keys (`define` calls counted in the class). Defaults relevant here: `USES` (Maximum uses per player) 10.0, `AMOUNT` (Health per crystal) 2.0, `GENERATE` (Do generation) true, `REMOVALCHANCE`, and the structure failure chances (0.8 for the one-shrine default).
- Main feature on by default: yes (generation on; the item is usable at once). Maximum from the crystals at defaults: 10 × 2 = 20 HP above the vanilla 20 (**Measured by reading**, defaults).
- Key bindings: none.

## 6. Dependencies and side

- Required mods: none besides Minecraft 1.20.1 and Forge (`loaderVersion [47,)`). Installed: Minecraft and Forge are the pack's (Forge 47.4.28, in range). Dependencies: none, so nothing to install.
- Side: both. Common code (item, block, config, capability, event handlers). The particle and its provider are `Dist.CLIENT` (**Measured by reading**). The mod can be on a server without the client part.

## 7. Conflicts with the installed mods

- Mods with the same function (installed): Heart Crystals (`heart-crystals`), Healing Pretty Good (`healing-pretty-good`), Terramity rings (modifiers and base-changing items) for max health. Not weighed here (the synth run does that).
- Mixin scan: this jar has 0 Mixin rows (`<work dir>/simple-life-crystals/simple-life-crystals.tsv`, header only). `mixin_overlap.py` against `<work dir>/installed-mixins.tsv` gives an empty result (`overlap.md`: no rows). The index holds 151 installed jars with Mixins (11,274 rows); the installed set has 195 jars. **0 hard conflicts** (the Mixin check cannot see non-Mixin conflicts).
- Attribute and event overlap (**Measured by reading**, not a Mixin conflict):
  - SLC writes `generic.max_health` base on `PlayerRespawnEvent` (additive, see section 4) and on use (additive). Heart Crystals and Healing Pretty Good are also recorded (`.claude/refs/issues.md:487`) as handling `PlayerEvent.Clone` for death only; SLC copies its counter on every Clone.
  - Does SLC restore the installed Heart Crystals or Healing Pretty Good hearts after an End exit without replacing them? **No, neither.** SLC does not read Heart Crystals' saved data (overworld, keyed by name) and does not read Healing Pretty Good's modifiers or its two fields. For Healing Pretty Good, SLC is not involved in its restore.
  - Does SLC count as a second base-value writer under `.claude/refs/notes.md:372` and `:384`? **Yes, by that rule**: it writes the same attribute base (`generic.max_health`) at use and at respawn, as Heart Crystals does (records). The result on the End exit with both installed depends on the order of the two respawn handlers, which was not determined (inference; not read in Forge's source).
  - Effect on the End exit (**inference** from the measured handlers and the vanilla order): a new player starts at the vanilla base 20; the Clone copies the counter; the respawn handler then sets the base to 20 + 2 × counter. So SLC alone restores its own bonus on the End exit, if the Clone event fires before `PlayerRespawnEvent` on that path. The order of these two events in Forge 47 `PlayerList.respawn(player, true)` was not read (no Forge source in the work dir).
- Options the installed mods already ship: not applicable (no installed mod ships a life-crystal option).
- Shipped settings of this pack: none for this mod (`.claude/refs/settings.md` has no section for it; **Claimed** by the records, `.claude/refs/notes.md:376`-`:384`).
- PlayerRevive (installed, `playerrevive/PlayerRevive_FORGE_v2.0.31_mc1.20.1.jar`): its server classes reference `PlayerList` (`PlayerReviveServer`, `ReviveEventServer`), and its Mixins target `Player` and `ServerPlayer`. Neither the Clone event nor `PlayerRespawnEvent` is referenced by PlayerRevive's classes (strings check, not a full read). Hardcore revive interplay: **not checked** in game; no direct code path found.
- Curios and Terramity: not read for this profile (open question `.claude/refs/notes.md:376`).

Records check (the records say "sets the base absolutely", `.claude/refs/notes.md:372`, `:384`): the bytecode is additive in both places (`base += AMOUNT` on use; `base += counter × AMOUNT` on respawn). It equals an absolute value only while the base is the vanilla 20 when the respawn handler runs. This is a correction of the wording, measured by reading.

## 8. Issues

- Compatibility / conflicting: the base is written additively on use and on respawn, so any second writer on `generic.max_health` changes the result (see section 7). No issue tracker, so no public report (**not checked** beyond the listing).
- Bugs: none found in the code read. The `mods.toml` `version` is "1.0" while the file is 1.2.1 (cosmetic, **Measured by reading**). The `displayURL` is malformed (`mcreator.nethttps://...`, cosmetic).
- Heavy: none found (no tick handler for the item; the lanterns have tick handlers, cost not measured).
- Complicated: none noted.
- Game balance: at defaults 20 HP from the crystals (10 uses), and a use past the cap is lost to the player (the stack shrinks, no health). **Measured by reading.**
- Licence: "All Rights Reserved" on Modrinth and CurseForge (**Claimed**), and `Not specified` in the jar (`mods.toml` `license`). A `.mrpack` distribution of the jar would need the author's permission; the records do not decide this (`.claude/refs/notes.md` already lists the licence concern for Healing Pretty Good).

## 9. Checks

`Func ✓ · Future ~ (no repository, no commit, last release 2025-04-06, direction not stated) · DL MR+CF ✓ · Build ✓ (jar read, not run) · Conf ✓ (151 Mixin jars in the index of 195 installed; 0 rows)`

## 10. Not checked

- Running the game (no test of the End exit, of death, or of the stack with another base writer).
- The order of `PlayerEvent.Clone` and `PlayerRespawnEvent` in Forge 47 `PlayerList.respawn` for the End exit (no Forge or vanilla source in the work dir; a shallow clone is not possible because the mod has no repository).
- Vanilla `ServerPlayer.restoreFrom` attribute behaviour and `Player.revive()` (taken from the brief and the MCreator template; not re-read here).
- The CurseForge comments (18) and the CurseForge file list beyond the page text.
- Biome modifier heights, structure placement and the lantern regeneration code (read by file name and config key only).
- Curios and Terramity respawn behaviour (open question `.claude/refs/notes.md:376`).
- PlayerRevive's revive flow in full (its classes were not read beyond strings).
- The licence text itself (only the platform labels and the jar's `license` field).
