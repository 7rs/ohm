# Profile: Hardcore Revival (slug `hardcore-revival`)

Topic: `playerrevive-guns`. Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/hardcore-revival/` (jar `jar/hr.jar`, source `src/repo1201/` at tag v20.1.19, CurseForge check copy `cf/cf.jar`, Mixin rows `cand.tsv`, overlap outputs `overlap*.md`).

Top line: the candidate loads on Forge 1.20.1. No stopper. The listing in `candidates.md` said "not found on Modrinth". That is wrong: Modrinth project `hardcore-revival` (id `HqKoXaXz`, same team and title) has the same 1.20.1 Forge file, and it is the same jar (SHA-1 matches the CurseForge file 8849484). The file is not a different mod.

What this profile answers (the brief's decisive facts):
1. Gun firing (TaCZ 1.2.0-hotfix, Superb Warfare 0.8.9.2, LR Tactical 0.3.0 melee and throwables): no hook on TaCZ or Superb Warfare. Details in Conflicts (7) and Function (4).
2. Singleplayer works by default. A maid cannot be the reviver (rescue is a player action in the code). Replacing PlayerRevive breaks the maid and Combined Arms revive paths. See Function.
3. What the downed player can and cannot do: Function (4) and Defaults (5).
4. Build, loader, dependencies, side, keys, Mixin overlap: sections 2, 5, 6 and 7.
5. Maintenance, downloads, issues, licence: sections 3 and 8.

## 1. Identity

- Name: Hardcore Revival (`hardcorerevival` mod id, version `20.1.19`). Kind: mod.
- Slug: `hardcore-revival` (Modrinth, project id `HqKoXaXz`). Modrinth: https://modrinth.com/mod/hardcore-revival. CurseForge: https://www.curseforge.com/minecraft/mc-mods/hardcore-revival (project id; file id for 1.20.1 is 8849484). Measured (API responses on 2026-12-06).
- Repository: https://github.com/TwelveIterations/HardcoreRevival (Measured: cloned at tag `v20.1.19`, commit `85dc471`, branch `1.20.1` head is the same commit). Issues: https://github.com/TwelveIterations/HardcoreRevival/issues.
- Official site: https://mods.twelveiterations.com/minecraft/hardcorerevival (`displayURL` in `mods.toml`, Measured). Wiki: none found (not searched beyond that link). Author: BlayTheNinth (`mods.toml`, Measured). Team on Modrinth: `7o4Y1keX` (Claimed by the API).
- Licence: `LicenseRef-All-Rights-Reserved` on Modrinth, and `LICENSE_hardcorerevival` in the jar ("All Rights Reserved", Measured). The author's permission page (https://mods.twelveiterations.com/permissions, Claimed by WebFetch) says: "Use in modpacks is allowed on all supported platforms", "Do not use the mods' names in your pack title", and "Publicly reuploading or rehosting mod files or associated material is not allowed." An `.mrpack` attached to a GitHub release carries the jar. Whether that is a "supported platform" or a public re-upload is for the user to decide. Open question.

## 2. Release

- Newest 1.20.1 Forge file on Modrinth (filter `game_versions=1.20.1`, `loaders=forge`): `20.1.19+forge-1.20.1`, file `hardcorerevival-forge-1.20.1-20.1.19.jar`, published 2026-09-08 12:19:36 UTC (Modrinth), release type `release`, 243,947 bytes.
- SHA-1 `606d42466b21a4409e9c300e561101fdfc7e9baf` (Measured: Modrinth hash equals the hash of the downloaded file, and of the CurseForge file 8849484 downloaded from mediafilez.forgecdn.net). SHA-512 not taken.
- CurseForge: the same file, file id 8849484, uploaded 2026-09-10 09:29 UTC (cfwidget). Same bytes.
- Loader and range, read from `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[46,)"`, mod `hardcorerevival` version `20.1.19`. Dependencies: `forge` `[46.0.0,)` mandatory, `minecraft` `[1.20,1.21)` mandatory, `balm` `[7.3.32,)` mandatory. The jar has `META-INF/MANIFEST.MF` with `MixinConfigs: hardcorerevival.mixins.json`. It is a Forge-only build: no Fabric or NeoForge entry point in it.
- Loads on Forge 1.20.1 (47.4.28): Claimed by the range (`[46.0.0,)`, `[1.20,1.21)`) and by the Forge build. Not run in game (Not checked).
- Modrinth lists the same file for 1.20.1 as the only Forge 1.20.1 file newer than 12.0.x (versions 12.0.17 of 2026-08-14, 20.1.18 of 2026-08-21, 20.1.19 of 2026-09-08). The version scheme changed in August 2026.

## 3. Downloads and future

- Downloads, Modrinth (API, 2026-12-06): total 10,314,371; the 1.20.1 Forge file 20,350 (Measured). Downloads of the 1.20.1 file are small compared to the total, which counts all versions.
- Downloads, CurseForge (cfwidget, 2026-12-06): total 7,773,736 (Measured). Per-file download count not read.
- Last release on 1.20.1: 2026-09-08 (Modrinth file date; 89 days before 2026-12-06). Other 1.20.1 files: 20.1.18 (2026-08-21), 12.0.17 (2026-08-14), earlier 12.0.x series from 2023.
- Last commit on the 1.20.1 branch: 2026-09-08 12:13:01 +0000, "Set version to 20.1.19" (Measured by `git clone`). The default branch of the repository is `26.3` (its head commit is a 26.3 build change; not the 1.20.1 line).
- Open issues: 0 (WebFetch of https://github.com/TwelveIterations/HardcoreRevival/issues on 2026-12-06 showed "Open 0"; the page was a filtered view, the closed count was not shown). Claimed by the page. No open 1.20.1 issue is known.
- Direction: none stated on Modrinth, in the description or on the author's site that was read (Claimed: not found). The 1.20.1 changelog of 20.1.19 (Modrinth) lists fixes: "Fixed Totem of Undying not preventing knockout on Fabric", "Fixed players still looking like they can be attacked to mobs, possibly fixing some modded mob targeting behavior", "Fixed regression that caused armor to once again be damaged when getting hit while knocked out", "Fixed edge case when a player dies without their knockout state being reset", "Fixed potential zero health state after rescue if `rescueRespawnHealth` is configured badly" (Claimed by the Modrinth changelog; the Totem item is a Fabric-side fix, the others are in the 1.20.1 source at the tag). The same changelog text is shown on the 1.21.1 files.
- The Modrinth 1.20.1 page and the CurseForge comments were not read (see section 10).

## 4. Function

- What it is: a knockout (K.O.) state for hardcore play. When a player would die, the player is knocked out with a timer (`ticksUntilDeath`, default 2400 ticks = 120 s), and a friend can rescue (hold use on the player within `rescueDistance` 3 blocks for `rescueActionTicks` 40 ticks). The rescued player respawns with `rescueRespawnHealth` 1 and hunger and weakness effects. If the timer runs out, the player dies with `not_rescued_in_time`. The player can also accept fate (`allowAcceptingFate` true). Source: `handler/KnockoutHandler`, `handler/RescueHandler`, `HardcoreRevivalManager` and `config/HardcoreRevivalConfigData` at tag v20.1.19 (Measured by reading).
- Category: adventure/game mechanic (Modrinth categories: `adventure`, `game-mechanics`, `social`, Claimed).
- How it is built (Measured by reading):
  - Balm events: `LivingDamageEvent` and `LivingDeathEvent` (KnockoutHandler, priority High) decide the knockout on the server; a knocked-out `ServerPlayer` gets `setCanceled(true)` on each damage event, unless the source has `DamageTypeTags.BYPASSES_INVULNERABILITY`, or is in `bypasses_knockout` (`minecraft:out_of_world`, `contagion:infection`), or is in `instantDeathSources` (default `minecraft:lava`, which kills at once), or is `not_rescued_in_time`. A mob that hits the player gets `setTarget(null)`.
  - Mixins (all in `hardcorerevival.mixins.json`, plus `LocalPlayerMixin` on the client): `LivingEntity.isImmobile` (HEAD), `LivingEntity.canBeSeenAsEnemy` (HEAD, returns false for a knocked-out player), `LivingEntity.canAttack` (HEAD, a Player target that is knocked out is not attacked), `Player.travel` (ModifyVariable, zero movement), `Player.isHurt` (HEAD, natural regeneration off), `ServerGamePacketListenerImpl.handleMovePlayer` and `handlePlayerAction` (cancel moves and item toss; rotation is still applied), `ServerPlayer.teleportTo` (cancel only if `allowTeleports` false; default true), `LocalPlayer.drop` (client toss), `ThrownEnderpearl.tick` (pearls vanish, `enderPearlsVanishOnKnockout` true).
  - Balm events for use and attack (KnockoutRestrictionHandler, priority Highest): `UseItemEvent` (cancel unless the item is in `hardcorerevival:allow_use_while_knocked_out` or is a bow with `allowBows`), `UseBlockEvent`, `PlayerAttackEvent` (cancel unless the held item is in `allow_attack_while_knocked_out`, or the hand is empty and `allowUnarmedMelee` is true), `DigSpeedEvent` (speed 0 unless the block is in `allow_break_while_knocked_out`). The jar ships no item tag data (Measured: no `data/hardcorerevival/tags/item` in the jar), so no item is in those tags.
  - The mod registers no key binding (Measured: no `KeyMapping` in `common/` or `forge/`).
- Where the description and the source agree: the Modrinth text ("K.O. players can look around and chat, but can't move, attack nor use items") agrees with the code for movement, attack and item use. Chat is not touched by the mod (not found in the handlers; Claimed by the description, not tested). "Works in both Hardcore and Normal mode": `disableInNonHardcore` is false, so it is active in Normal too (Measured by the config default).
- Gun fire (the question of this comparison), measured by reading:
  - TaCZ 1.2.0-hotfix: `tacz-forge-1.20.1-1.2.0-hotfix.jar`, `com/tacz/guns/network/message/ClientMessagePlayerShoot.handle` (server side) calls `IGunOperator.shoot(...)` on the sender (javap). Hardcore Revival does not hook `IGunOperator`, the TaCZ classes, or the packet. The Forge or Balm events the mod hooks (`UseItemEvent`, `PlayerAttackEvent`, `UseBlockEvent`, `DigSpeedEvent`) are not on this path. Conclusion: a knocked-out player can still fire TaCZ guns on this stack (inference from the absence of a hook; the shot path was read at the packet handler, not through `shoot`). The only gun hook the mod has is `compat/MrCrayfishsGunModAddon` (a Forge `GunFireEvent.Pre` for Mr Crayfish's Gun Mod, `cgm:pistol`), which is not installed.
  - Superb Warfare 0.8.9.2: `com/atsuishio/superbwarfare/network/message/send/ShootMessage` (Kotlin, `ServerPacketPayload`) reads the main-hand item and the aim, and does not reference any hooked event (javap, Measured). The class files of the jar name no `PlayerInteractEvent`, `AttackEntityEvent` or `UseItemEvent` on that path. A knocked-out player can still fire, including from a vehicle, which uses the same kind of packet (inference: vehicle packets not read).
  - LR Tactical 0.3.0 melee: `CMeleeAttackRequest` runs `IMeleeWeapon.attack` and `Entity.hurt` directly, not a vanilla `PlayerAttackEvent` (javap, Measured). A knocked-out player can still melee with LR Tactical knives and bats on this stack (inference; the client also has `AttackKeys`, not read).
  - LR Tactical 0.3.0 throwables: `ThrowableItem.use` (the vanilla use path). If the server use goes through Forge's `RightClickItem` event (Balm `UseItemEvent`), HR cancels the throw for a knocked-out player (inference: the Forge path was not checked in Forge 47 source).
- What a downed player can still do (defaults): look around, chat (not affected by the mod, Claimed), teleport (`allowTeleports` true), use a bow (`allowBows` false, so no), drop nothing (toss is cancelled except items in `allow_toss_while_knocked_out`, which is empty), punch with an empty hand (`allowUnarmedMelee` false, so no), fire pistols of CGM (`allowPistols` false, and CGM is not installed).
- What can still hurt him: `out_of_world`, `contagion:infection`, lava (instant death, `instantDeathSources`), and anything in `instantDeathEntityTypes` (empty default). Mobs, PvP and fall damage are cancelled (LivingDamageEvent). The timer (`not_rescued_in_time`) kills him after `ticksUntilDeath` (2400 ticks by default).
- Maid as reviver: the rescue starts only from a player. `HardcoreRevivalManager.getRescueTarget(Player...)` and `RescueHandler` (ServerPlayer tick), and the rescue message (`RescueMessage`) come from a client. Maid Useful Task 1.4.2 and Combined Arms (`tacz_sewv` 0.1.8) have no reference to `hardcorerevival` (Measured: grep of the jar of Maid Useful Task 1.4.2 and of `tacz_sewv` 0.1.8). So a maid cannot revive a Hardcore Revival player: inference from the code (no API call from another mod exists in the jars), not tested. The HR API (`HardcoreRevivalAPI`) is for other mods to use; none of the installed ones calls it (Measured: the grep above).
- If HR replaced PlayerRevive, the following would stop (inference, not tested): the Maid Useful Task revive task (`PlayerReviveBehavior`, `compat/PlayerRevive`, which need PlayerRevive `[2.0.16,)`), the Combined Arms PlayerRevive goal and compat (`PlayerReviveGoal`, `PlayerReviveCompat`, which read PlayerRevive's `ReviveEventServer` by mixin), the PlayerRevive config `bleedInSingleplayer` and the PlayerRevive add-on `taczsbw-playerrevive-gun-mod-compitability` (it requires PlayerRevive). Two downed-state mods would fight each other (both cancel `LivingDeathEvent` and set health, and both inject into `canBeSeenAsEnemy`): run only one (inference).

## 5. Defaults

- Main feature: on by default in singleplayer and LAN (`disableInSingleplayer` false, `disableInLonelyMultiplayer` false, `disableInNonHardcore` false). Measured from `HardcoreRevivalConfigData`.
- Config: Balm config (`@Config("hardcorerevival")`). File name not read (`config/hardcorerevival.json` is likely, Balm's naming; not checked). The pack ships no `hardcorerevival` config now (Measured: no such file in `modpacks/ohm/config/`, not read in this run; check before shipping).
- Keys: no key binding is registered (Measured: no `KeyMapping`). Nothing to check against the key rule in `.claude/refs/notes.md`. Rescue uses the vanilla use key (right-click) on the downed player (Claimed by the description, consistent with `RescueHandler`).
- Values that differ from the pack's view (for the record): `ticksUntilDeath` 2400 (120 s, not PlayerRevive's 1200 ticks); `rescueRespawnHealth` 1; `allowUnarmedMelee` false; `allowBows` false; `allowPistols` false; `allowTeleports` true; `allowAcceptingFate` true; `glowOnKnockout` true; `enderPearlsVanishOnKnockout` true; `instantDeathSources` `["minecraft:lava"]`; `instantDeathEntityTypes` empty; `continueTimerWhileOffline` false.
- Synced keys (`@Synced`): `ticksUntilDeath`, `rescueActionTicks`, `rescueDistance`, `allowTeleports`, `allowUnarmedMelee`, `allowBows`, `allowPistols`, `allowAcceptingFate`? (no: `allowAcceptingFate` has no `@Synced`); the rest are server-side (Measured).

## 6. Dependencies and side

- Required: Forge `[46.0.0,)` (installed: Forge 47.4.28, in range); Minecraft `[1.20,1.21)` (in range); Balm `[7.3.32,)` (installed: `balm-forge-1.20.1-7.3.44.jar`, in the jars directory and in `installed-manifest.tsv`; in range). Balm is in the pack (Measured: the file name). No other dependency.
- Balm is `[7.3.32,)` in HR; Balm's own dependencies are installed (`platform`, `architectury`? not checked here; the Balm 7.3.44 jar was not read for its dependencies).
- Side: `client_and_server` (Modrinth `environment`, `client_side` and `server_side` both `required`), `side="BOTH"` for every dependency in `mods.toml` (Measured). Metafile side: `both` (not `client`). The client part is `LocalPlayerMixin` and the screen (`KnockoutScreen`, `GuiHelper`), so a server without the client part still runs the server rules.
- Mixin config: `hardcorerevival.mixins.json`, `required: true`, `refmap: hardcorerevival.refmap.json`, `compatibilityLevel: JAVA_17`. Mixin classes: 7 common plus `LocalPlayerMixin` (client).

## 7. Conflicts with the installed mods

Function. Hardcore Revival is a downed-state revive mod. The installed mods with the same function are:
- PlayerRevive 2.0.31 (`playerrevive`, installed; `bleedInSingleplayer` true in the pack). The same job (a downed state with a bleed timer and a revive by a friend). Both would run on the same death and the same damage events. Do not run both; if one is chosen, the other goes (inference from the code of both).
- No other installed mod with a knockout. The installed Medical Remedies and Morphine notes in `.claude/refs/notes.md` (items on a downed player) are for PlayerRevive; HR blocks item use on self for a knocked-out player by default, so the same notes apply (inference).
- "No mod" options for the installed mods: PlayerRevive's own config (`config/playerrevive.json`, the gun part is not configurable in PlayerRevive's config: the jar was not searched for it in this run, see the PlayerRevive comparison's evidence).

Mixin scan (the index of installed jars, `installed-mixins.tsv`, from 151 installed jars that carry Mixins; the 196 installed metafiles are all hash-checked in the same index):
- Candidate: 20 Mixin rows (Measured: `cand.tsv`, from `hr.jar`). Target classes: `LivingEntity` (4 rows), `Player`, `LocalPlayer`, `ServerGamePacketListenerImpl`, `ServerPlayer`, `ThrownEnderpearl`.
- Result: 14 pairs of the same class and method with installed mixins, and 0 hard conflicts (no `Redirect` or `ModifyConstant` on the same call, no `Overwrite` on a hooked method). Output: `overlap.md` in the work directory.
- The pairs (installed jar, kind, method):
  - `LivingEntity.canAttack`: L_Enders_Cataclysm-3.31.jar (Inject), goety-2.5.61.1.jar (Inject), witherreincarnated-1.20.1-1.0.5.jar (Inject). All HEAD injections with cancel; a combined result needs a load test (not run).
  - `ServerGamePacketListenerImpl.handleMovePlayer`: ParCool-1.20.1-4.0.2.0.jar (Inject), VanillaBackport-forge-1.20.1-1.2.2.jar (2 Inject), irons_lib-1.20.1-2.4.0.jar (ModifyArg). HR's injection is at INVOKE after `PacketUtils.ensureRunningOnSameThread` and is cancellable.
  - `ServerGamePacketListenerImpl.handlePlayerAction`: VanillaBackport-forge-1.20.1-1.2.2.jar (Inject), superbwarfare-0.8.9.2-mc1.20.1-65d985a64-all.jar (Inject), tacz-forge-1.20.1-1.2.0-hotfix.jar (2 Inject). HR cancels only item toss (`DROP_ITEM`, `DROP_ALL_ITEMS`) for a knocked-out player. The TaCZ and Superb Warfare injections are on the same method; no hard conflict by name, but the two mods' cancels must not change the same packet case (not read in this run: read the TaCZ injection by hand if this matters).
  - `ThrownEnderpearl.tick`: VanillaBackport-forge-1.20.1-1.2.2.jar (Inject and WrapOperation). HR cancels the pearl when its owner is knocked out.
- Overlap by name on a class that the candidate's feature depends on: the `LivingEntity.canBeSeenAsEnemy` and `canAttack` hooks of HR are on `LivingEntity`. PlayerRevive's `canBeSeenAsEnemy` hook is on `Player` (installed rows). Both return the same value (false) for a downed player, so they do not fight (inference from the injection bodies, not compared in bytecode).
- The working-tree jars of the topic (`installed-extra/`: `tacz_sewv-0.1.8.jar`, `touhou_little_maid_spell-1.9.4.2`, `ad_astra`, `bedrockoid-0.2`, `DoggyTalentsNext-1.19.3`) were checked against the candidate with their Mixin rows (`extra-mixins.tsv` and `new3-mixins.tsv`): 0 pairs.
- The scan compares names as written. Overlap on a class the feature depends on was read by hand (above).
- Installed jars scanned for hard conflicts: 151 (the jars of the index with Mixin rows; the index holds 11,278 rows).

Settings of installed mods: none of the installed mods ships a setting for Hardcore Revival (Measured: no `hardcorerevival` key in the installed jars' configs; the pack has no such file). The gun settings of PlayerRevive do not reach HR.

Install-level conflicts: none found. Both `balm` and HR are installed-compatible. Replacing PlayerRevive has the side effects in section 4 (maid and Combined Arms revive paths).

## 8. Issues

- Compatibility: none in the tracker (0 open issues, see section 3). Not checked: closed issues (the closed tab count was not read).
- Conflicting: no conflict with an installed mod is listed in the tracker or the changelog (Claimed: the open list is empty). Mixin overlap: section 7 (0 hard).
- Bugs: the 20.1.19 changelog lists fixes only (see section 3). The Fabric totem fix is a Fabric bug, not 1.20.1 (Claimed by the changelog wording "on Fabric"). No open bug for 1.20.1 is known.
- Heavy: none recorded.
- Complicated: the knockout is a full state (movement, use, attack, toss and regeneration all off), and the timer (120 s default) with the "Accept your Fate" button is a design choice (Claimed by the description). The author's own limit is that friends must be present to rescue ("However, friends are not included :(", the description).
- Game balance (for the pack, measured by the defaults): the knocked-out player keeps the damage immunity from all mobs and PvP for the whole timer, and the mobs stop targeting him (`canAttack`, `canBeSeenAsEnemy`). Guns and LR Tactical melee are not stopped (section 4). This is the same gap the comparison started from, on the HR side. Source: `LivingEntityMixin`, `KnockoutHandler`.
- Mods that the author names as compatible (Claimed): only Mr Crayfish's Gun Mod has a hook (`compat/MrCrayfishsGunModAddon`). No TaCZ, Superb Warfare or LR Tactical compat exists in the 1.20.1 source (Measured).
- Reviews: Modrinth has no review list for this project. CurseForge comments not read (Not checked).

## 9. Checks

`Func` ✓ (jar and source at v20.1.19 read, and the gun paths checked by javap); `Future` ~ (last release and commit dated, 0 open issues; no direction stated); `DL` MR+CF ✓ (Modrinth 10,314,371 and 1.20.1 file 20,350; CurseForge 7,773,736; counted 2026-12-06); `Build` ✓ (Forge-only, javafml, `[46,)`, Minecraft `[1.20,1.21)`, Balm `[7.3.32,)` installed 7.3.44; not run in game); `Conf` ✓ (14 same-method pairs, 0 hard, against 151 installed jars with Mixin rows; plus 0 pairs with the changed jars of `installed-extra/`).

## 10. Not checked

- The game: nothing was run. The gun behaviour (fire, melee, throws) is read from the packet handlers and the Balm event mapping, not played. The Balm-to-Forge event mapping of `UseItemEvent` (RightClickItem) on the server path in Forge 47 was not read from the Forge jar (only that Balm's `ForgeBalmCommonEvents` references `RightClickItem` and `AttackEntityEvent`).
- The sides of the Forge mapping for vehicles (Superb Warfare vehicle shots) and the TaCZ client aim path.
- Balm 7.3.44's own dependencies (the HR range is `[7.3.32,)`); the config file name (Balm writes it at first run).
- The CurseForge per-file download count and the comments on Modrinth and CurseForge.
- The closed issues list; the author's stated roadmap beyond the changelog.
- The licence question for the `.mrpack` (section 1): a decision for the user.
- The `hardcorerevival` settings the pack would ship: none is shipped (not read in `modpacks/ohm/config/`).
- Whether the maid revive path is blocked by something other than the missing reference (inference).
- The sha512 of the 1.20.1 file (SHA-1 only).
