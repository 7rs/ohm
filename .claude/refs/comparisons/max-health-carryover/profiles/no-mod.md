# Profile: no mod (max-health-carryover)

Question: keep the player's raised max health when the player is cloned without death (leaving the End by the exit portal, `PlayerList.respawn(player, true)`, `PlayerEvent.Clone` with `wasDeath == false`).

No stopper. "No mod" has no file, so Release is not applicable. This profile describes the status quo: what the installed heart mods (Heart Crystals `heart-crystals`, Healing Pretty Good `healing-pretty-good`) and the other installed mods do on that clone, read from the jars in `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/` (`installed/`, `no-mod/`). Nothing was run.

Labels: "Measured" = read from bytecode or a config file in this session. "Claimed" = a record, a listing or a search result. "inference" = my deduction from the read facts.

## 1. Identity

- Name: no mod (the current state of the installed heart mods and of the pack).
- Slug: none (`no-mod`).
- Kind: no mod.
- Modrinth, CurseForge: none.
- Repository, official site, wikis: none.
- Installed mods this profile reads (Measured by reading the jars):
  - `heart-crystals`: `installed/heart-crystals/heart_crystals-1.0.0-forge.jar` (author `n643064`; metafile URL project `L49lo4m9`).
  - `healing-pretty-good`: `installed/healing-pretty-good/healpgood-1.5.3-all.jar` (author `Deadlydiamond98`).

## 2. Release

Not applicable (no file). The two installed jars, as their `META-INF/mods.toml` reads:

- `heart_crystals-1.0.0-forge.jar`: `modLoader = "javafml"`, `loaderVersion = "[47,)"`, modId `heart_crystals` 1.0.0, mandatory dependencies `forge [47,)` and `minecraft [1.20.1,)`, both `side = "BOTH"`. Loads as Forge 1.20.1 (Measured by reading).
- `healpgood-1.5.3-all.jar`: `modLoader="javafml"`, `loaderVersion="[47,)"`, modId `healpgood` 1.5.3, mandatory `forge [47,)` and `minecraft [1.20.1,1.21)`, both `side="BOTH"`. Bundles MixinExtras 0.5.4 (`META-INF/jarjar/mixinextras-forge-0.5.4.jar`). Loads as Forge 1.20.1 (Measured by reading).

Hashes and file dates are in the metafiles and were not recomputed here. The records say heart-crystals 1.0.0 (2024-06-14) is the only 1.20.1 Forge file, and healing-pretty-good 1.5.3 (2026-06-01) is the newest (Claimed, from `candidates.md`).

## 3. Downloads and future

Not applicable. Download counts, last release and last commit of the installed heart mods were not read in this session. From the candidates record (Claimed): no newer 1.20.1 Forge build of either heart mod exists on Modrinth, so a version update is not a route.

## 4. Function

### What the status quo does on the End-exit clone (wasDeath == false)

Measured by reading the bytecode, except where marked.

- Heart Crystals, `HeartCrystalsForge$ForgeEvents.copyFrom(PlayerEvent$Clone)`: the first instruction is `isWasDeath()`, and the branch `ifeq` jumps to `return` when the clone is not a death. Nothing is copied and nothing is written. The count stays in `HealthState` (a `SavedData` in the overworld's data storage, id `heart_crystals HealthState`, a map from player name to the count).
- Heart Crystals, `EntityJoinLevelEvent` (`loadEntity`): it calls `setupNewPlayer` (sets the count to `starterLife`, the base to `starterLife`, and the health) only when the player's name is not in the map. So it runs on first join only. There is no login hook and no command in the jar, so nothing re-applies the base after the End exit (Measured: the jar has no other event handler and no command class).
- Result (inference from the two points above and vanilla's default for a new entity): the new player entity has the vanilla default max-health base (20). The `HealthState` count N is kept, so the base stays 20 while the saved count is N.
- Heart Crystals restores the base only in two cases:
  - A crystal use (`HeartCrystalItem.use`): the use path writes the base (Measured) when `count + lifeIncrement <= maxLife`. At `count == maxLife` the use is refused with the message `heart_crystals.limit_reached` (Measured: `if_icmpgt` branch to the refusal).
  - A death: `copyFrom` with `wasDeath == true` sets the count to `max(1, N - lifeLostOnDeath)` and writes the base and the health from it (Measured). With the shipped `lifeLostOnDeath = 0`, the count is N.
- Healing Pretty Good, `RespawnEvent.onPlayerClone`: the first instruction is `isWasDeath()`, and the `ifeq 40` branch skips everything when the clone is not a death (Measured). Nothing is copied.
- Healing Pretty Good keeps its two counters as fields `healpgood$permHealth` and `healpgood$tempHealth` on the player (`PlayerMixin`). They are also written to the player's NBT root as `healpgoodPermHealth` and `healpgoodTempHealth` by `addAdditionalSaveData` and read back by `readAdditionalSaveData` (Measured). The permanent and the temporary hearts are attribute modifiers with fixed UUIDs (`ExtraHealthHelper`: permanent `ffd34a3d-591f-445b-968f-057152634a3d`, temporary `c1732758-a5cb-4825-bc2c-53e95a3d290b`, operation ADDITION, Measured).
- Result on the End exit (inference): the new entity has both fields at 0 and no modifier with those UUIDs. Nothing in the mod reads the NBT of a new entity on respawn, and the mixin's `tick` only fires the advancement at 20 and 20. So the permanent and temporary parts are gone from the entity. The old values are in the old entity's NBT only. They are overwritten on the next save of the new entity (inference: the respawn path does not load the old NBT; not checked against vanilla).

### Question 2: datapack route (advancement and function)

Verdict: not realistic as a clean route. A datapack can technically write the base, but it cannot know the count, and it would break Healing Pretty Good's counters.

- Advancement trigger: `minecraft:changed_dimension` with `from` and `to` conditions exists (Claimed, a wiki user page found by search). Whether it fires on the End-exit clone was not verified. Mojang bug MC-203165 (Claimed, search summary only) reports that dying in the End and respawning in the Overworld did not fire it. A datapack would therefore have to rely on the exit path, which is not checked.
- Writing the base: `/attribute <target> minecraft:generic.max_health base set <value>` exists, added in 1.16 (Claimed, Minecraft Wiki search result, page not opened). So a function can write the base.
- Reading the base: `attribute ... base get` exists too (Claimed, same source). Reading the saved player NBT (`data get entity @s`) is possible for a live player (inference).
- The count N cannot be read: Heart Crystals keeps it in `HealthState`, which no command reads (Measured: `HealthState` is a `SavedData`, and no datapack command reads level saved data). A function would need a copy made earlier, by a tick function that stores the base into a scoreboard. That copy races with the new entity's first tick (inference).
- A 1.20.1 function cannot pass a score as the value of `attribute ... base set`: function macros came in 1.20.2 (inference, from version knowledge, not checked). A restore would need one line per value (a lookup over the possible range).
- Healing Pretty Good's modifiers: a function could read them with `attribute ... modifier value get <uuid>` on the old entity and write them back with `modifier add`, using the same UUIDs (inference: the `attribute modifier` subcommands exist in 1.20.1, not checked). This leaves HPG's counter field at 0. HPG's `applyHealth` (Measured) removes the modifier by UUID and adds a new one with the value it is given. So the next heart use computes `0 + 2` and replaces the restored modifier. The two would diverge.
- A datapack also would be a new file in the pack, which the user asked not to write for this comparison.

### Question 1: does any config key, gamerule or option change the End-exit clone?

No. Every key of the installed heart mods that touches the clone or respawn is inside the death branch:

- Heart Crystals `heart_crystals.json` (shipped in `config/`): `maxLife` 120, `starterLife` 20, `lifeIncrement` 1, `resetOnDeath` false, `lifeLostOnDeath` 0, `addHeartCrystalShardsToDungeonLoot` true. `resetOnDeath` and `lifeLostOnDeath` are read only in the death branch. `starterLife` is read at first join and in the death branch when `resetOnDeath` is true. `maxLife` is read at use. None is read on the End-exit path (Measured).
- Healing Pretty Good `healpgood-common.toml` (shipped in `config/`): `heartContainerMax` 120, `heartCrystalMax` 360. `healOnRespawn` (not shipped; default `false`, Measured from the static init) is read only in the death branch of `onPlayerClone`. The other keys are caps and drop settings (Measured).
- Curios `curios-common.toml` (shipped; no keep key in it). Its `keepCurios` is in the server config (not shipped, so the default applies). Measured: `keepCurios` is read only in `playerDrops`, the death-drop path.
- Vanilla gamerule `keepInventory`: inference only (vanilla source not available here). It concerns the death path, not the End exit, whose `keep` argument is `true` in every case.
- No installed mod has a config under `defaultconfigs/` for these paths (the three files there are for Smallships, TaCZ SEWV and ParCool).

## 5. Defaults

- Heart Crystals (shipped `config/heart_crystals.json`): the values above. The jar's own defaults, used only if the file is missing, are `maxLife` 80, `starterLife` 20, `lifeIncrement` 1, `resetOnDeath` false, `lifeLostOnDeath` 0 (Measured from the static init). The shipped file overrides `maxLife` to 120. The record `.claude/refs/notes.md` line 384 still says "up to 80 HP" for Heart Crystals: that line is stale since the 2026-12-06 change to 120.
- Healing Pretty Good (shipped `config/healpgood-common.toml`): `heartContainerMax` 120, `heartCrystalMax` 360. Defaults of the other keys are not repeated here.
- Main feature on: the heart items and their use exist at the defaults (Measured: the use paths exist). Not checked in game.
- Key bindings: none. Neither jar's file list has a key-mapping class (Measured from the file lists). Nothing to bind under the key rule in `.claude/refs/notes.md`.

## 6. Dependencies and side

- Heart Crystals: no required mod beyond Forge `[47,)` and Minecraft `[1.20.1,)`. In range with Forge 47.4.28 (Measured from `mods.toml`).
- Healing Pretty Good: no required mod beyond Forge `[47,)` and Minecraft `[1.20.1,1.21)`. In range. MixinExtras 0.5.4 is bundled (jar-in-jar). No separate MixinExtras jar is installed, and none is needed by the pack for these two (Measured).
- Side: both mods are `side = "both"` in the metafiles (the records). The jars support both sides: Healing Pretty Good has client classes (`HealingPrettyGoodClient`, `ClientPacketListenerMixin`, `HeartPickupEntityRenderer`) and server logic. Heart Crystals has no client package in its listing (Measured from the class list), so its client side is the item and its server-side events.

## 7. Conflicts with the installed mods

### Installed mods with the same function

- `heart-crystals` and `healing-pretty-good`: both installed. They do the same thing (add max health) in different ways: Heart Crystals sets the base absolutely at each use and death; Healing Pretty Good adds modifiers with fixed UUIDs. Both are on the End-exit path with the loss described in section 4.
- Other installed mods on Clone (Measured by reading, or by the class-level scan of the jars):
  - Curios (`curios-forge-5.14.1+1.20.1.jar`): `playerClone` calls `revive()` and copies the Curios inventory from the original to the new player (`writeTag` into `readTag`) with no `isWasDeath` check. So worn curios come back on the End exit. Their attribute modifiers are added and removed in the tick lambda (`addTransientAttributeModifiers` and `removeAttributeModifiers` at the tick), so a worn ring's modifier returns on the first tick (inference from the tick code; the modifiers' values were not traced). This is the open question `.claude/refs/notes.md` line 376.
  - Goety (`goety-2.5.61.1.jar`): `onPlayerClone` copies its own capabilities (lichdom, soul energy, misc) with no death check and no attribute write on the Clone path (Measured). Its `AttributeInstance` use is at mob spawn (`CheckSpawnEvents`), not on Clone.
  - Data Anchor (`Data_Anchor-forge-1.20.1-1.0.0.24.jar`): `PlayerList.respawn` TAIL calls `PlayerTrackedData.respawn` for each tracked data of the old player. The only player tracked data class in the jar is a test (`test/data/player/TestSyncedPlayerTrackedData`), and no non-test class references the test package (Measured). So in this pack Data Anchor does nothing on the clone. Enhanced Celestials 2 Core references Data Anchor's registry for level and entity data, not for players (Measured by the class list).
  - Uranus (`uranus-2.2.6-bugfix.2-1.20.1-forge.jar`): `PlayerList.respawnPlayer` HEAD dispatches `PlayerEvents.LOGGED_OUT` with the old player. No listener is registered in the Uranus jar (Measured). Ice and Fire (`iceandfire-ce`) registers one (`IceAndFire.class`), which calls `ServerEvents.onPlayerLeaveEvent`. That handler acts on the leaving player's passengers (`getPassengers` and a call on each); it does not touch attributes (Measured; the exact call was not resolved).
  - TaCZ (`timeless-and-classics-zero/tacz-forge-1.20.1-1.2.0-hotfix.jar`): `ServerPlayerMixin` injects `restoreFrom` and calls `initialGunOperateData` (gun data). No attribute class is referenced in that jar (Measured from the constant-pool scan).
  - AttributeFix (`attributefix`, 21.0.5): no Clone or respawn reference (Measured). It lifts the attribute cap (record). It does not copy the base.
  - Mekanism, Alltheleaks, Medical Remedies, Sophisticated Backpacks, Occultism, Superb Warfare, Puzzles Lib and others with a Clone handler: the class-level scan found no attribute reference in their Clone classes (Measured). Their Clone handlers were not read.

### Options the installed mods already ship

- `config/heart_crystals.json` and `config/healpgood-common.toml`: see section 5.
- Curios `keepCurios` (server config, default in the jar): affects death drops only.
- No option in the installed mods changes the End-exit clone (section 4).

### Mixin scan

No jar, so `mixin_scan.py` and `mixin_overlap.py` were not run for this profile. The index `installed-mixins.tsv` (195 installed jars, 151 with Mixins) was read for the player classes. Rows on the respawn or clone path:

- `PlayerList.respawn` TAIL, Data Anchor (`dataAnchor$restoreFrom`).
- `PlayerList.respawnPlayer` HEAD, Uranus (`onPlayerLoggedOut`).
- `Player.tick` HEAD, `Player.addAdditionalSaveData` HEAD and `Player.readAdditionalSaveData` HEAD, Healing Pretty Good (`PlayerMixin`).
- `PlayerList.placeNewPlayer` (join path, not respawn): Balm and ModernFix.
- `ServerPlayer.restoreFrom`, TaCZ (`initialGunOperateData`).

Hard-conflict rows (same call hooked with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): none for this profile, since there is no jar to compare.

## 8. Issues

Negative points for "no mod", from `.claude/refs/issues.md` and the reading in section 4:

- Bugs (the state after the End exit is inconsistent): Heart Crystals keeps the count N in `HealthState` but the base stays 20 until the next use or death. The player's displayed max health and the saved count disagree. Healing Pretty Good's counters are gone from the entity. Cited: `.claude/refs/issues.md` line 487 (status `open`).
- Game balance: the loss grows with the caps raised on 2026-12-06 (Heart Crystals 120, Healing Pretty Good 120 and 360, on the record). Cited: `.claude/refs/issues.md` line 487 and `.claude/refs/comparisons/max-health-carryover/candidates.md`.
- Death path, by design: `.claude/refs/issues.md` line 488 (status `by design`): after a death, the Heart Crystals base is restored and Healing Pretty Good's containers come back empty (`healOnRespawn` false). That is the death path, not the End exit.
- Not read: the upstream issue trackers of the two heart mods (see section 10).

## 9. Checks

`Func` ✓ (the status quo of the installed heart mods, read from the jars; not a candidate) · `Future` – · `DL` – · `Build` – (no file) · `Conf` ~ (no jar, so no hard-conflict scan; the 195 installed jars were scanned by the constant pool for Clone, Respawn and attribute references, and the 151-jar Mixin index was read for the player classes)

## 10. Not checked

- Vanilla 1.20.1 code (`PlayerList.respawn`, `ServerPlayer.restoreFrom`, the End-exit path, the attribute default of a new entity, whether the old NBT is saved on respawn): no vanilla jar is in the work directory or on this machine, so these are the brief's and the records' claims, or inference. Not verified.
- The `changed_dimension` trigger on the End-exit path: not verified. Only a search summary (MC-203165) was read; the wiki pages were not opened.
- `/attribute ... base set` and `base get` in 1.20.1: a search summary (Minecraft Wiki mirror) says 1.16; the page was not opened.
- Function macros (1.20.2) and `attribute ... modifier` subcommands in 1.20.1: from version knowledge, not checked.
- In-game behaviour: nothing was run (the question asks for the state from the jars).
- Curios: the modifier values of a worn ring and the exact tick path were not traced in full.
- Ice and Fire `onPlayerLeaveEvent`: the exact call on each passenger was not resolved.
- Heart Crystals `HeartCrystalItem.use`: the exact formula of the base written at the use was partly read (the `Math.max` arguments).
- Healing Pretty Good: the `applyHealth` removal and addition were read from the method calls, not from a run.
- Upstream issue trackers, download counts, last commits and release dates of the two heart mods: not read in this session.
- Mekanism, Alltheleaks, Medical Remedies, Sophisticated Backpacks, Occultism, Superb Warfare, Puzzles Lib: their Clone classes were not read (the class-level scan found no attribute reference).
