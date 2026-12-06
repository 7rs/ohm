# Profile: [TaCZ/SBW] PlayerRevive gun mod compitability (taczsbw-playerrevive-gun-mod-compitability)

Topic `playerrevive-guns`. Facts only; the comparison and the recommendation are the `synth` run's.
Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns/` (the jar is `candidate/cand.jar`, its source clone `src/repo`, the PlayerRevive 1.20 branch `src-profiler/pr120`, extracted classes under `cls/`).

Labels: [Measured] = an API, hash or command output; [Measured by reading] = jar bytecode, mods.toml or source; [Claimed] = the author's text; [inference] = my reasoning from read code, not run in the game.

Stopper check: the jar loads on Forge 1.20.1 by its `mods.toml` (loader `javafml`, `loaderVersion = "[47,)"`, Minecraft `[1.20.1,1.21)`) [Measured by reading]. Nothing was run in the game. No load stopper was found. Two functional gaps (section 4 and 7) are the main finding.

## 1. Identity

- Name: "[TaCZ/SBW] PlayerRevive gun mod compitability" (Modrinth title). Display name in `mods.toml`: "PlayerRevive tacz/sbw compitability". [Measured by reading]
- Slug: `taczsbw-playerrevive-gun-mod-compitability`. Mod id: `playerrevive_compat`. Modrinth project id `2ehC7vF4`. [Measured]
- Kind: mod (a compatibility add-on for PlayerRevive; it adds no content). Environment on Modrinth: client required, server required. [Measured]
- Modrinth: https://modrinth.com/mod/taczsbw-playerrevive-gun-mod-compitability
- CurseForge: none found (`api.cfwidget.com/minecraft/mc-mods/taczsbw-playerrevive-gun-mod-compitability` returns nothing). [Measured]
- Repository: https://github.com/thefakedevs/PlayerRevive_TaCZnSBWcomp (13 commits, default branch HEAD `f4fdba6`, no README in the repo). [Measured]
- Official site, wiki, Discord: none (Modrinth `wiki_url`, `discord_url` null). [Measured]
- Author: "Baechka" (`mods.toml` `authors`). Licence: GPL-3.0-only (Modrinth) and "GNU GPL 3.0" (`mods.toml`), with a `LICENSE` file in the repo. [Measured, Measured by reading]

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: version 1.0.4, file `playerrevive_compat-1.0.4-daf51f2.jar`, published 2026-08-09 10:22 UTC, release type `release`. [Measured]
- SHA-1 `bd7596d7a225dd4d1cc10a020431b51cc1e21de4` (matches the Modrinth SHA-1), SHA-512 from the Modrinth API. [Measured]
- Game versions on Modrinth: 1.20.1 to 1.20.6. The jar's `mods.toml` range is `[1.20.1,1.21)`, so only 1.20.1 is in range for this build. [Measured, Measured by reading]
- Earlier 1.20.1 files: 1.0.0 (2026-01-22), 1.0.1 (2026-01-26), 1.0.2 (2026-02-02), 1.0.3 (2026-08-01, `f4fdba6`). [Measured]
- Loader: `forge` only. `mods.toml` has `modLoader = "javafml"`, `loaderVersion = "[47,)"`, no Fabric or Quilt files. [Measured, Measured by reading]
- Forge 1.20.1 build: yes (the mod uses `mods.toml`). Not run. [Measured by reading]
- The jar is version 1.0.4, built `Implementation-Timestamp 2026-08-09T19:13+0900` from commit `daf51f2` (`MANIFEST.MF`). That commit is NOT in the public repository: the history ends at `f4fdba6` (= the 1.0.3 file name). The source below was read at `f4fdba6`; the jar's classes have the same class names, but I did not compare them byte by byte. [Measured by reading] [inference]

## 3. Downloads and future

- Downloads (Modrinth, read 2026-12-06): 72,376; followers 10. [Measured]
- Downloads (CurseForge): none (no project). [Measured]
- Last release: 2026-08-09 (1.0.4). Last commit in the repository: 2026-08-01 `revert: restore SBW visual state handling`. History: 13 commits from 2026-01-22. [Measured]
- Open issues: none. The GitHub issue search returns "No results matched your search" (no issue of any state). [Measured] (The page showed sign-in prompts; a signed-in view could differ.)
- Direction: the repository has no README or roadmap; the Modrinth description is one sentence: "This mod adds compitability for PlayerRevive with TaCZ and SuperbWarfare mods." [Claimed]
- Maintenance signal: one author, 10 followers, 13 commits, a 1.0.3 to 1.0.4 step in 8 days without a public commit for 1.0.4. [inference]

## 4. Function

What it is for: stop a bleeding (downed) player from firing TaCZ or Superb Warfare guns, and fix the hitbox of a bleeding player in TaCZ. [Claimed: `mods.toml` description "Prevents players in bleeding state from shooting and fixes hitboxes while bleeding in TaCZ"]. The code does this, with gaps below. [Measured by reading]

How it works (all keyed on `BleedingHelper.isShootingBlocked(player)` = `!canShootWhenDowned && PlayerRevive says bleeding`, or on `isBleeding` for the TaCZ server packet):

- TaCZ (applied by `TaczMixinPlugin`, which returns `true` when TaCZ is loaded):
  - Server: `ClientMessagePlayerShootMixin` cancels `ClientMessagePlayerShoot.handle` at HEAD for a bleeding sender, and sets the packet handled. The fire request never reaches `enqueueWork`. [Measured by reading]
  - Client: `LocalPlayerShootMixin` cancels `LocalPlayerShoot.shoot()` at HEAD and returns `ShootResult.UNKNOWN_FAIL`. The funnel is `IClientPlayerGunOperator.shoot()` (called from `ShootKey.autoShoot`), which TaCZ's `LocalPlayerMixin` delegates to `LocalPlayerShoot.shoot`. [Measured by reading] (The semi-auto path in `GunInputHandler` was not traced: [inference] that it also reaches the same funnel.)
  - Client: `ShootKeyMixin` cancels `ShootKey.autoShoot(ClientTickEvent)` at HEAD for a bleeding player (the target exists). The other three injections have no target in TaCZ 1.2.0-hotfix (section 7).
  - Event bus, both sides: `TaczEventHandlerImpl` listens (HIGHEST) to TaCZ's `GunShootEvent` and `GunFireEvent` through reflection, and calls `setCanceled(true)` when the shooter is a bleeding `Player`. `GunShootEvent.isCancelable()` returns `true`. TaCZ honours the cancel: the client `LocalPlayerShoot` (`post` then `ifeq`), the server `LivingEntityShoot` (`post` then `ifeq`). [Measured by reading]
  - Hitbox: `HitboxHelperMixin` injects at RETURN of `HitboxHelper.getBoundingBox(Player,int)` and `getFixedBoundingBox(Entity,Entity)`. For a bleeding player it rebuilds the box with `Pose.SWIMMING` dimensions at the same centre and minimum Y. PlayerRevive forces `Pose.SWIMMING` on a bleeding player (`cap/Bleeding.java` lines 36 to 37), so the box matches the pose. The SWIMMING size (vanilla 0.6 by 0.6) was not read from the game code. [Measured by reading] [inference]
- Superb Warfare (applied by `SbwMixinPlugin`): see section 7 for which variant runs on 0.8.9.2. On 0.8.9.2 (version 0.8.9 or newer) the plugin applies only the `.v089.` mixins:
  - Server: `ShootMessageMixin089` cancels `ShootMessage.handler(Supplier)` at HEAD for a bleeding sender (`isShootingBlocked`), and sets the packet handled. [Measured by reading]
  - Client: `ClientEventHandlerMixin089` cancels `shootClient(Player)`, `handleClientShoot()` and `playGunClientSounds(Player)` at HEAD for a bleeding player, and resets the fire fields in `handleClientTick`. `shootClient` and `handleClientShoot` send the infantry `ShootMessage`. [Measured by reading]
  - `ClientInputHandler` resets the fire fields of `com.atsuishio.superbwarfare.event.ClientEventHandler` every client tick through reflection, for a bleeding player (all eight fields exist in 0.8.9.2). [Measured by reading]
- Config reads: `ModConfig.GENERAL` (section 5). The mod registers a COMMON config.
- The mod has no network channel and no key binding of its own. Its only packets are PlayerRevive's: `PlayerReviveStateHandler` re-sends `ReviveUpdatePacket` (to the player and to trackers) and `HelperPacket` (to helpers) every `stateSyncIntervalTicks` ticks per player. [Measured by reading]
- Team kill: `PlayerReviveStateHandler.killIfTeamHasNoOtherOnlinePlayers` (section 5, condition (b)). [Measured by reading]

What it does not do or cannot do (read from the code; "gap" = not covered):

- Superb Warfare vehicle weapons: gap. `VehicleFireMessage` (send) is fired from `ClientEventHandler.clientShootVehicle`, called from `handleVehicleGunShoot`, which is called from `handleClientTick` and `handleWeaponFire`. The client gate of the candidate (`handleClientTick`) only resets fields and does not cancel. The server handler `VehicleFireMessage.handler` calls `VehicleEntity.vehicleShoot` and has no hook. So a bleeding player who is in a vehicle with a gun is not stopped by either side. [Measured by reading] Whether a downed player can ride again: PlayerRevive calls `stopRiding()` at knock-out (`ReviveEventServer`); re-mounting while bleeding was not checked. [inference]
- LR Tactical 0.3.0 melee: gap (not hooked). Melee is driven by `AttackKeys.onNormalAttack/onSpAttack` on `InputEvent.MouseButton.Post` and `tick`, then `CombatProperties.preAttack` and `CMeleeAttackRequest` (server). PlayerRevive cancels only `InteractionKeyMappingTriggered` (`ReviveEventClient.click`), not `MouseButton.Post`, so the melee path is not cancelled by PlayerRevive either. [Measured by reading] [inference] (not run)
- LR Tactical 0.3.0 throwables: not hooked by the candidate. The throw uses the item use action, and PlayerRevive cancels `InteractionKeyMappingTriggered` for a bleeding player (`ReviveEventClient.click`), so PlayerRevive is likely to stop a throw started from the use key. The LR handler `ClientEventsHandler.onClickInput` subscribes to the same event with the default `receiveCancelled = false`. [Measured by reading] [inference] (not run)
- TaCZ melee (`ClientMessagePlayerMelee` exists in TaCZ 1.2.0-hotfix): not hooked. [Measured by reading] (its path was not traced)
- Superb Warfare melee (`MeleeAttackMessage`) and laser (`LaserShootMessage`): not hooked. Their behaviour was not read. [Measured by reading]
- Mobs and environment damage are not handled by this mod: PlayerRevive does that (section 5).
- The candidate does not create or change any revive, and does not block maids (section 7).

## 5. Defaults

Config file: `config/playerrevive_compat-common.toml` (COMMON type, registered in the constructor; the `mods.toml` `[[configs]]` name is `playerrevive_compat`). Section `general`. [Measured by reading]

| Key | Default | Range | Effect |
|---|---|---|---|
| `canShootWhenDowned` | `false` | boolean | `false`: a bleeding player cannot fire TaCZ or Superb Warfare guns (the main feature is on by default). |
| `killDownedPlayerWithoutOnlineTeammates` | `true` | boolean | Kills a bleeding player who has a vanilla team and no other online player on that team (see the condition below). |
| `stateSyncIntervalTicks` | `100` | 20 to 1200 | Period, in ticks, of the state re-send to the clients (5 s by default). |

Condition for the kill (read from `PlayerReviveStateHandler.killIfTeamHasNoOtherOnlinePlayers`, run on every server player tick; [Measured by reading]):

- `killDownedPlayerWithoutOnlineTeammates` is `true`, AND
- `player.getTeam()` is not null (a vanilla scoreboard team, from `/team`), AND
- PlayerRevive reports the player as bleeding, AND
- no other `ServerPlayer` online has the same `Team` object.

So: singleplayer, player in no team: never killed by this mod. Singleplayer, player in a team of one: killed on the first server tick of bleeding (the pack's `bleedInSingleplayer = true` makes this possible). A maid is not a `ServerPlayer`, so a maid does not prevent the kill. Multiplayer: killed only when every member of his team is offline. [Measured by reading]

Other defaults that are the mod's (no key here): none.

Default key bindings: the mod adds no `KeyMapping` (none in its bytecode). PlayerRevive 2.0.31 (1.20 branch source) has no `KeyMapping` either (its client only listens to `InteractionKeyMappingTriggered`). So nothing to check against the key rule (`.claude/refs/notes.md` line 11). [Measured by reading]

What a downed player can still do with the candidate and PlayerRevive 2.0.31 defaults (`PlayerReviveConfig.Bleeding`, [Measured by reading] from the 1.20 branch source; the installed `config/playerrevive.json` sets only `bleedInSingleplayer = true`):

- Still possible by default: open the inventory (`disableInventoryAccess = false`), chat (`disableChatAccess = false`), GUIs (`disableAllGUIAccess = false`), server commands (`disableServerCommands = false`), give up (`GiveUpPacket`, `giveUpSeconds = 5`), be pushed (`canBePushed = true`), melee and throw (section 4), ride a vehicle he is in when the bleed starts is stopped by PlayerRevive (`stopRiding`).
- Blocked by PlayerRevive for the bleed time: vanilla use and attack mappings (`InteractionKeyMappingTriggered` on the client); the candidate adds the guns on top.
- Damage to him: `bleedTime = 1200` ticks (60 s, the bleed); the first `initialDamageCooldown = 10` ticks are immune to all damage; mob damage (any `LivingEntity` source) is cancelled (`disableMobDamage = true`); damage from players is NOT cancelled (`disablePlayerDamage = false`); other damage (fall, fire, poison, drowning, unknown source) is NOT cancelled (`disableOtherDamage = false`); damage after bled-out is cancelled. `bleedingHealth = 10`, `affectHunger = true` (food set to 6), `bleedingEffects` slowness. `bypassDamageSources` (default list) and the bleed-to-death source pass through. [Measured by reading]
- Maid revive: PlayerRevive's revive, `revive.maxDistance`, `needReviveItem = false`, `consumeReviveItem = false`, `haltBleedTime = true` (the bleed timer stops while a helper is set). [Measured by reading]

Bleed in singleplayer: `PlayerRevive.CONFIG.bleedInSingleplayer` is `false` by default. Combined Arms (`tacz_sewv` 0.1.8) forces it, see section 7.

## 6. Dependencies and side

From `META-INF/mods.toml` of the candidate ([Measured by reading]); installed versions from the jars in `work/jars` and `installed-extra/` ([Measured by reading]):

| Dependency | Mandatory | Range | Installed | In range |
|---|---|---|---|---|
| forge | yes | `[47,)` | Forge 47.4.28 (pack) | yes |
| minecraft | yes | `[1.20.1,1.21)` | 1.20.1 | yes |
| playerrevive | yes (`ordering AFTER`) | `[1.9.6,)` | 2.0.31 (`PlayerRevive_FORGE_v2.0.31_mc1.20.1.jar`) | yes |
| tacz | no (`ordering AFTER`) | `[1.0.3,)` | 1.2.0-hotfix (manifest `Implementation-Version`) | yes |
| superbwarfare | no (`ordering AFTER`) | `[0.8.0,)` | 0.8.9.2 (`mods.toml`) | yes |

- Transitive: PlayerRevive 2.0.31 needs `creativecore` `2.11.20` (bare range). Installed CreativeCore 2.12.42. The candidate calls `CreativeNetwork.sendToClient(CreativePacket, ServerPlayer)` through PlayerRevive's `NETWORK`; that method exists in 2.12.42. [Measured by reading]
- Its own classes reference PlayerRevive 2.0.31 members that all exist: `PlayerReviveServer.isBleeding/getBleeding/kill/sendUpdatePacket`, `IBleeding.isBleeding/revivingPlayers`, `HelperPacket(UUID, boolean)`, `PlayerRevive.NETWORK`. [Measured by reading]
- The candidate's TaCZ and SBW class references: `ClientMessagePlayerShoot.handle`, `HitboxHelper`, `LocalPlayerShoot.shoot/data`, `LocalPlayerDataHolder.isShootRecorded/clientIsAiming`, `ShootResult.UNKNOWN_FAIL`, `ShootKey.autoShoot`, `GunShootEvent` and `GunFireEvent` exist in 1.2.0-hotfix; `ShootKey.semiShoot`, `autoShootController` and `semiShootController` do not. SBW 0.8.9.2: `ShootMessage.handler(Supplier)`, all eight `ClientEventHandler` fields, `shootClient`, `handleClientShoot`, `playGunClientSounds`, `handleClientTick` exist. `ClickHandler` does not exist in 0.8.9.2. [Measured by reading]
- Without PlayerRevive the candidate does not load (mandatory dependency). Without TaCZ or SBW it loads and does nothing for that gun mod. [inference from `mods.toml` and `TaczEventHandler`/`SbwMixinPlugin` code paths]
- Side: BOTH. The mod has no `clientSideOnly`. Server classes: `ClientMessagePlayerShootMixin`, `ShootMessageMixin089`, `HitboxHelperMixin`, `PlayerReviveStateHandler`, the event handler. Client classes: `ClientInputHandler` (`Dist.CLIENT`), the `client` mixins. Modrinth: client required, server required. [Measured by reading, Measured]
- Licence and the `.mrpack`: GPL-3.0-only. packwiz links the Modrinth file, so the jar is not embedded in the `.mrpack` [inference from the pack's export method, `CLAUDE.md`]. A GPL licence on a linked file is not a legal reading here.

## 7. Conflicts with the installed mods

Same function among installed mods: none. The installed manifest has no other TaCZ or Superb Warfare bleeding or shoot-block mod (grep of the manifest for bleed, tacz, superb, revive, team: only PlayerRevive, Combined Arms, Maid Useful Task and the gun mods). [Measured] The notes entry (`.claude/refs/notes.md` line 263) says the mod "was not added or read".

Options the installed mods already ship that touch the same thing:
- PlayerRevive 2.0.31: `bleedInSingleplayer = true` (the pack, `config/playerrevive.json`); `bleeding.disableMobDamage = true` (default); no key for guns. [Measured by reading]
- Combined Arms (`tacz_sewv` 0.1.8): `pmcReviveForceSingleplayer` (default `true`, per-world `serverconfig/tacz_sewv-server.toml`, nothing shipped). It injects at HEAD of `ReviveEventServer.isReviveActive` (`MixinReviveEventServer.tacz_sewv$forceSingleplayerRevive`): with the option on, the bleed is active for a non-creative player in any world, even with `bleedInSingleplayer = false`. The pack's `bleedInSingleplayer = true` is therefore redundant while Combined Arms is installed. [Measured by reading]

Mixin scan (this jar against the index):
- Scanned: 1 candidate jar (30 Mixin rows: 9 mixin classes, 21 injector rows, `candidate/cand.tsv`) against `installed-mixins.tsv` (11,140 rows from 151 installed jars, `mixin_scan.py` run in the work directory). [Measured]
- Hard conflicts (same Redirect or ModifyConstant call, or Overwrite on a method another mod hooks): 0. Shared rows at all: 0 (`candidate/overlap.md`). [Measured]
- Why 0: every target class of the candidate is a TaCZ or Superb Warfare class (`HitboxHelper`, `ClientMessagePlayerShoot`, `LocalPlayerShoot`, `ShootKey`, `ShootMessage`, `ClientEventHandler`, `ClickHandler`). The installed index has no row on any of them (0 rows each). [Measured]
- Blind spot: the scan compares names as written. A method hooked by another mod under a different spelling would not show. [Measured by reading] (`mixin_scan.py` header)
- The TaCZ and SBW classes the candidate targets are not hooked by the installed mods' mixins (per the index). The TaCZ 1.2.0 `ShootKey` and `HitboxHelper` are not in any other mixin row. [Measured]

Plugin and target results (the answer to the brief's (a)):

TaCZ 1.2.0-hotfix (`TaczMixinPlugin` applies all TaCZ mixins):
- `ClientMessagePlayerShootMixin` (server): target `ClientMessagePlayerShoot.handle(ClientMessagePlayerShoot, Supplier)` static, HEAD: exists. Applied.
- `HitboxHelperMixin` (server): `getBoundingBox(Player,int)` RETURN and `getFixedBoundingBox(Entity,Entity)` RETURN: both exist. Applied.
- `client/LocalPlayerShootMixin` (client): `LocalPlayerShoot.shoot()` HEAD and `@Shadow data`: exist. Applied.
- `client/ShootKeyMixin` (client): `autoShoot(ClientTickEvent)` HEAD: exists. `semiShoot(MouseButton.Post)`: MISSING. `autoShootController`: MISSING. `semiShootController(boolean)`: MISSING (TaCZ 1.2.0 has `shootControllerTick(boolean)` and `autoShoot` only). The three missing injections are not applied. Their `require` is 0 (`defaultRequire 0`), so Mixin should skip them without a crash [inference from Mixin rules, not run; a game log will show a warning or nothing].
- Server block alone enough? For TaCZ: the damage path is covered on the server by two gates: `ClientMessagePlayerShoot.handle` (packet) and the `GunShootEvent` cancel in `LivingEntityShoot` (the server path from the packet). The client gates are for predicted effects. [inference] The two client gates (LocalPlayerShoot and the event) cover the local shot. A missing semi-auto client hook does not let a shot through the server. [inference]

Superb Warfare 0.8.9.2 (`SbwMixinPlugin`: `SBW_089_OR_NEWER` = true for `0.8.9.2`, so only the `.v089.` mixins apply; the rest return `false` in `shouldApplyMixin`):
- Applied: `v089.ShootMessageMixin089` (server): `ShootMessage.handler(Supplier)` is an instance `void` method: exists, HEAD. Applied.
- Applied: `v089.client.ClientEventHandlerMixin089` (client): `shootClient(Player)`, `handleClientShoot()`, `playGunClientSounds(Player)`, `handleClientTick(ClientTickEvent)`: all exist (instance `public final`). Applied.
- Not applied: `ShootMessageMixin` (its static `handler(ShootMessage, Supplier, CI)` does not match 0.8.9.2's instance method anyway), `client/ClientEventHandlerMixin` (static, not applied), `client/ClickHandlerMixin` (target `com.atsuishio.superbwarfare.client.ClickHandler` is not in the 0.8.9.2 jar: 0 entries).
- Which variant: the `.v089.` one, because the version check reads `superbwarfare` `0.8.9.2` from `mods.toml` (`is089OrNewer`).
- Server block alone enough? For SBW: the server `ShootMessage.handler` block is the only server gate, and the client gates shootClient and handleClientShoot are present on 0.8.9.2, so both exist. Vehicles are not gated on either side (section 4).

Forge event and the reflection layers: `TaczEventHandler` uses reflection that works on 1.2.0-hotfix (`getShooter`), and its `catch (Exception)` hides any failure silently. [Measured by reading]

Combined Arms `tacz_sewv` 0.1.8 (brief (e)):
- Its mixin config `tacz_sewv.playerrevive.mixins.json` (plugin `PlayerReviveMixinPlugin`, soft dependency on `playerrevive`) injects at HEAD of `ReviveEventServer.isReviveActive`. It does not touch `isBleeding`, the candidate's targets, or `killIfTeamHasNoOtherOnlinePlayers`. [Measured by reading]
- Effect: with `pmcReviveForceSingleplayer` on (default), `isReviveActive` returns `true` for non-creative players (and creative players when `triggerForCreative` is set). Bleeding is then active in singleplayer. The candidate reads the bleed state, not the gate, so it works with either source. [Measured by reading] [inference]

Maid Useful Task 1.4.2 revive task (brief (e)):
- `PlayerReviveBehavior` uses `PlayerReviveServer.getBleeding`, `IBleeding.isBleeding/revivingPlayers/isItemConsumed/setItemConsumed`, `PlayerReviveServer.revive(Player)`, `removePlayerAsHelper(Player)`, and `PlayerRevive.CONFIG.revive` (`maxDistance`, `needReviveItem`, `consumeReviveItem`, `reviveItem`). The maid is not a `Player`. [Measured by reading]
- The candidate does not stop the maid, and does not stop a maid-driven revive. The one conflict: a downed player who is alone in a vanilla team is killed on the first server tick, before a maid can act. A player with no team is not killed. [Measured by reading] [inference: in the pack no team is created, no team mod is installed]

Installed mods that create teams: none (the manifest match on "team" is `Steam_Rails`, a false match). [Measured]

## 8. Issues

Compatibility:
- Gaps by design of the code (all read in bytecode, not run): Superb Warfare vehicle weapons; LR Tactical melee; TaCZ and Superb Warfare melee; Superb Warfare laser. See section 4. [Measured by reading]
- Depends on exact class and method names of TaCZ and Superb Warfare. Only TaCZ 1.2.0-hotfix and Superb Warfare 0.8.9.2 were read. [Measured by reading]
- Three of the four TaCZ `ShootKey` injections have no target in TaCZ 1.2.0-hotfix (`semiShoot`, `autoShootController`, `semiShootController`). The author's code has them, so they match an older TaCZ. [Measured by reading]
- The SBW `ClickHandlerMixin` targets a class that does not exist in 0.8.9.2 (not applied on 0.8.9.2). [Measured by reading]

Conflicting:
- Maid revive: the team-of-one kill ignores maids (section 7). [Measured by reading]

Bugs:
- Upstream, PlayerRevive issue #187 "Players can still use tacz's guns to shoot when they are down" (CreativeMD, opened 2025-03-31, closed 2025-04-04): "I cannot fix this. You should rather report it to them" (the TaCZ developers). The add-on is the workaround. [Measured] (`github.com/CreativeMD/PlayerRevive/issues/187`)
- The jar's source commit `daf51f2` is not in the public repository (section 2). [Measured by reading]
- Silent failure: `TaczEventHandlerImpl.handleGunEvent` and `ClientInputHandler.resetSbwFireState` catch every exception with no log. A reflection failure after a game update would not show in the log. [Measured by reading]
- The mod logs "Compatibility layer active" when TaCZ or SBW is loaded, which does not prove the hooks applied. [Measured by reading]

Heavy:
- The state re-send every 100 ticks per player to trackers (`sendUpdatePacket`) and the helper sync. Cost not measured. [inference]

Complicated:
- Five mixin classes for TaCZ-plugin and SBW-plugin, two SBW variants, and reflection into SBW private fields. [Measured by reading]

Game balance:
- A downed player cannot shoot (by design, `canShootWhenDowned = false`). A downed player with no team is not killed by the mod. A downed player alone in a team dies at once (section 5). [Measured by reading]

Upstream PlayerRevive issues that matter here (from the 6 closed issues of the PlayerRevive tracker): #187 (above), #141 "Server acts as if Revived player's is 1 block tall, like he is still in downed state" (closed 2024-02-10), #86 "Can still interact with the world after being downed" (closed 2022-04-27). [Measured]

## 9. Checks

`Func ~` (jar and source read; the 1.0.4 source commit is not public; SBW and TaCZ read in bytecode, not run; LR melee and throwables are inference) · `Future ✓` (Modrinth, repo, issue search) · `DL MR` ✓ (CurseForge: none) · `Build ✓` (mods.toml read, not run) · `Conf ✓` (151 installed jars scanned in the index, 0 hard conflicts, 0 shared rows on the candidate's targets)

## 10. Not checked

- Nothing was run in the game: no load, no Mixin apply log, no hit test. Mixin behaviour for the three missing `ShootKey` targets is inference.
- The 1.0.4 source (`daf51f2`) was not available. The jar was not compared with the 1.0.3 source class by class.
- TaCZ 1.2.0-hotfix and Superb Warfare 0.8.9.2 source were not cloned. Their behaviour was read from bytecode only. The `GunInputHandler` semi-auto path and the `LivingEntityShoot` server path were traced only as far as the calls listed in section 4.
- LR Tactical throwable path and melee dispatch: read in part (`AttackKeys`, `ClientEventsHandler.onClickInput`, `CMeleeAttackRequest` names), not run.
- PlayerRevive 2.0.31: source from the 1.20 branch at `86d09e7` (`mod_version 2.0.31`, the branch's newest commit is dated 2026-08-10). The jar was not compared with it byte by byte; the API used by the candidate exists in the jar.
- The vanilla SWIMMING size (0.6 by 0.6) was not read.
- The PlayerRevive licence differs between Modrinth (`LGPL-2.1-only`) and its `mods.toml` (`LGPL-3.0-only`). Not resolved; not this candidate's licence.
- CurseForge: no page. The `cfwidget` lookup returned nothing; no download or CurseForge file was tried.
- Pre-existing checkouts in the work directory (`src/pr-src` at 2.1.3 and `src/pr-full`) were not made by this run and were not used.
- Open question for the owner: whether the vehicle and melee gaps (section 4) are acceptable for the pack, and whether a team-of-one kill should stay on while Maid Useful Task's revive task runs.
