# Profile: "no mod" (PlayerRevive 2.0.31 own config only)

Topic: `playerrevive-guns`. Candidate: "no mod" (slug `no-mod`). Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns/` (source at `src/pr-full`, the jar's Mixin rows in `nomod-scan/`). Nothing was installed, added, updated or run in the game.

## Top

- Stopper: none. The jar is a Forge 1.20.1 build (javafml, see 2). It loads on Forge 1.20.1 by its `mods.toml` (not run).
- Does no config state stop TaCZ 1.2.0-hotfix or Superb Warfare 0.8.9.2 fire (Measured by reading, section 7). PlayerRevive has no reference to any class of TaCZ, Superb Warfare or LR Tactical in its jar, and the fire paths of those mods do not call anything that PlayerRevive changes. The brief's reading is confirmed.
- Finding that changes the shipped setting (Measured by reading the bytecode of `ReviveEventServer.isReviveActive`; not run): `bleedInSingleplayer` is a global flag, not a singleplayer flag. `isReviveActive` returns `bleedInSingleplayer || server.isPublished()`. With the pack's `config/playerrevive.json` (`true`), the downed state is on for every player on the dedicated server too, not only in singleplayer and on LAN. `.claude/refs/settings.md` says the flag switches the mod off in singleplayer and on LAN by default. That holds for the default `false`; with the shipped `true` the flag also applies to the dedicated server.
- Second source of the same flag: Combined Arms `tacz_sewv` 0.1.8 (installed, metafile `side = both`) injects at HEAD into `ReviveEventServer.isReviveActive` (Measured by reading). Its SERVER option `pmcReviveForceSingleplayer` defaults to `true` and makes the method return `true` for every player (except creative players when `triggerForCreative` is false). Nothing of it is shipped in `defaultconfigs/`, so a new world gets the default. This is the case even if `bleedInSingleplayer` is set to `false`.

## 1 Identity

- Name: PlayerRevive (mod id `playerrevive`), slug `playerrevive`, kind: mod (the installed mod; "no mod" means its own options only).
- Modrinth: https://modrinth.com/mod/playerrevive (project id `ABIMzABM`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/playerrevive (project id 266890).
- Repository: https://github.com/CreativeMD/PlayerRevive (issues: https://github.com/CreativeMD/PlayerRevive/issues). The 1.20 line is branch `1.20`; the default branch `1.21` is NeoForge 1.21+ code (Measured: `git ls-remote`, partial clone).
- Official site and wiki: none found (Modrinth `wiki_url` is null). Discord: https://discord.gg/W9QM3fS (Modrinth metadata, Claimed).
- Author: CreativeMD (`mods.toml`, Measured by reading).

## 2 Release

- Newest 1.20.1 Forge file: `PlayerRevive_FORGE_v2.0.31_mc1.20.1.jar`, version 2.0.31, published 2025-01-03, release type `release` (Modrinth and CurseForge, Measured via API on 2026-12-06).
- Hash: sha1 `84c039f20b8f048c835c429c2c4a9fd82a5e65f6` for the Modrinth file, which equals the sha1 of the installed jar (Measured). Size 5,298,162 bytes. The pack's metafile `mods/playerrevive.pw.toml` names this file.
- Loader and Minecraft range as `META-INF/mods.toml` reads them (Measured by reading the jar): `modLoader = "javafml"`, `loaderVersion = "[46,)"`, dependencies `forge [46,)`, `minecraft [1.20,1.21)`, `creativecore 2.11.20`. The classes import `net.minecraftforge` (Forge only). Modrinth lists the same file for `forge` and `neoforge` (Claimed); the jar is not a NeoForge build.
- Loads on Forge 1.20.1: yes by `mods.toml` (Measured by reading; not run).
- License: the jar's `mods.toml` says `LGPL-3.0-only`, and the repository `LICENSE` at the 2.0.31 commit is GNU LGPL v3 (Measured by reading). Modrinth metadata says `LGPL-2.1-only` (Claimed). The two disagree. An unmodified jar can be carried in an `.mrpack` with the licence text and the source offer kept (inference, not a legal reading).
- Same mod, newer lines: Modrinth's newest file is 2.1.4 (2026-11-24) for 26.3 NeoForge; 1.21.1 NeoForge 2.1.3 and 2.1.2 exist. None is a 1.20.1 Forge file.

## 3 Downloads and future

- Downloads: Modrinth 4,870,529 total (counted 2026-12-06, API `project`). CurseForge 18,800,295 total (counted 2026-12-06 through api.cfwidget.com; the monthly figure shows 0). The CurseForge file of 2.0.31 shows 6,278,052 downloads (cfwidget file list).
- Last release on 1.20.1 Forge: 2.0.31 (2025-01-03), about 23 months before 2026-12-06. Before it: 2.0.30 (2024-12-04), 2.0.29 (2024-10-28).
- Last release on any line: 2.1.4 (2026-11-24, NeoForge 26.3). Modrinth project `updated` 2026-11-24 (Measured).
- Last commit on the 1.20 branch: `86d09e7`, 2026-08-08, "Updated gradle tools" (Measured: `git ls-remote` and partial clone). The 1.20 line has no code commit after 2.0.31 (`6a4a7f3`, 2025-01-03) except that one. The default branch's last commit is `94c7901`, 2026-11-24, "Bumped version to 2.1.3".
- Open issues that matter here: #214 "Sophisticated feeding upgrade is consuming food while the player is down" (open, opened 2026-10-30; the Sophisticated Backpacks developer declined and points to PlayerRevive; the owner wrote on 2026-11-05: "Will try to figure out a solution"). The 25 newest issues of 180 (WebFetch) contain no 1.20.1 report.
- Closed issue on this question: #187 "Players can still use tacz's guns to shoot when they are down" (opened 2025-03-31, closed "completed" 2025-04-04, no fix). The owner's reply: "Sorry, but this issue I cannot fix." He says PlayerRevive disables the interaction events of a downed player, some mods bypass this, and the gun mod's developers should be asked (Measured: WebFetch of the issue page; quote from the page).
- Direction stated by the author: the 2026 comments (#214) and the 2026 releases are for NeoForge; no statement about TaCZ or Superb Warfare was found (Claimed, from the issue comments).

## 4 Function

- Purpose (Claimed, Modrinth summary): "Help your friends in need and revive them." (The description does not mention guns or mobs.)
- What it does (Measured by reading the 2.0.31 source at commit `6a4a7f3` on branch `1.20`, which matches the jar's classes and defaults checked):
  - Server `ReviveEventServer.playerDied` (LivingDeathEvent, highest priority): when a player would die and is not bypassed (section 5, `bypassDamageSources`), the death is cancelled, the player is set to `bleedingHealth` (10 HP), `startBleeding` is called, the player dismounts, and the bleed timer starts. A player who is already bleeding and dies is not saved: the death goes through.
  - Server `playerTick` (per tick while `isReviveActive`): `Bleeding.tick` moves the timer on (it stops while helpers are near and `haltBleedTime` is on), adds progress for each helper (`progressPerPlayer` times the helper count), forces the SWIMMING (crawl) pose, drains food from helpers (`exhaustion`), and re-applies `bleedingEffects` (default Slowness III). A helper more than `maxDistance` (3 blocks) away is removed. At progress >= `requiredReviveProgress` the player is revived (`healthAfter` HP and `revivedEffects`); at time zero he is killed.
  - Server `playerInteract` (EntityInteract): a helper who interacts with a bleeding player is added to `revivingPlayers` (with the revive item when `needReviveItem`).
  - Server `playerDamage` (LivingHurtEvent): while bleeding, damage is cancelled by the source type (section 5). Mob-sourced damage is cancelled when `disableMobDamage`; player-sourced when `disablePlayerDamage`; other damage when `disableOtherDamage`; all damage in the first `initialDamageCooldown` ticks and after bleed-out. A non-bleeding player who takes damage is removed as a helper when `abortOnDamage`.
  - Server `executeCommand`: commands of a bleeding player are cancelled when `disableServerCommands`.
  - Client `ReviveEventClient.click` (InputEvent.InteractionKeyMappingTriggered): while bleeding, the event is cancelled. Forge posts this event for the vanilla attack and use mappings (`isAttack` and `isUseItem` are read by other mods), so vanilla left and right click are cancelled. Nothing else in the client input is cancelled.
  - Client `screenOpen` (ScreenEvent.Opening): cancels the inventory screen (`disableInventoryAccess`), the chat screen (`disableChatAccess`) or every screen except the death and pause screens (`disableAllGUIAccess`).
  - Client `clientTick`: holding the vanilla attack key (`keyAttack`) for `giveUpSeconds` sends `GiveUpPacket`, and the server kills the player. Client `tick` sets the local `Minecraft.missTime` to 2, `LocalPlayer.handsBusy` to true and adds a Jump Boost effect (amplifier -10) each tick while bleeding, which blocks jumping; it also draws the timer and progress and starts the tension music and the blob shader. The effect it adds is a Jump Boost with amplifier -10 and duration 0 (`new MobEffectInstance(JUMP, 0, -10)`).
  - Mixins (Measured by reading the Mixin classes; names as written): `Player.canBeSeenAsEnemy` at HEAD returns false while bleeding and in the cooldown or with `disableMobDamage` (so mobs do not target him); `Player.isPushable` (with `canBePushed`); `ServerPlayer.getPermissionLevel` at HEAD (with `changePermissionLevel`); accessors for `CombatTracker`, `LocalPlayer.handsBusy` and `Minecraft.missTime`.
- What it does not do or cannot do (Measured by reading): it does not touch TaCZ, Superb Warfare or LR Tactical in any way (section 7). It does not stop movement; the only movement effect is the Slowness applied by `bleedingEffects` (a list: an empty list removes it). It does not stop vanilla or mod key mappings other than the vanilla attack and use mappings. It does not stop the damage of a player who is not bleeding. Bleed-out and `bypassDamageSources` kill outright.
- Category: gameplay, revive / downed state.
- Description and source disagree on: nothing material that the description states. The changelog of 2.0.31 says "Added disableAllGUIAccess option (disabled by default)" (Measured, `changelog.txt`).

## 5 Defaults

The defaults (Measured by reading the `PlayerReviveConfig` classes of the jar and the source at `6a4a7f3`; both agree on every field read). Unit: ticks (20 per second) unless stated. "Pack" is `config/playerrevive.json`, which holds only `bleedInSingleplayer = true`.

Root: `disableMusic` true (client); `bleedingMusicVolume` 1 (client); `countdownMusicVolume` 1 (client); `banPlayerAfterDeath` false (adds a ban on death while bleeding out); `bypassDamageSources` [`gorgon`, `death.attack.sgcraft:transient`, `death.attack.sgcraft:iris`, `vampirism_dbno`, `hordes:infection`] (these kill outright); `bleedInSingleplayer` false (pack: true; the flag is global, see the top).

`bleeding`:
- `bleedTime` 1200 (60 s), `giveUpSeconds` 5 (client, hold the attack key), `triggerForCreative` true, `bleedingMessage` true, `bleedingMessageTrackingOnly` true, `shouldGlow` false.
- `bleedingEffects` Slowness level 3 (amplifier 2), duration 10, visible.
- `affectHunger` true, `remainingHunger` 6 (food set each tick).
- `initialDamageCooldown` 10 (0.5 s with no damage), `bleedingHealth` 10 (5 hearts).
- `disableMobDamage` true, `disablePlayerDamage` false, `disableOtherDamage` false.
- `hasShaderEffect` true (client blob shader), `changePermissionLevel` false, `permissionLevel` 0, `canBePushed` true.
- `disableAllGUIAccess` false, `disableInventoryAccess` false, `disableChatAccess` false, `disableServerCommands` false.

`revive`:
- `requiredReviveProgress` 100, `progressPerPlayer` 1 (so one helper revives in 100 ticks, 5 s).
- `exhaustion` 0.5 (food drained per helper per tick), `haltBleedTime` true (the timer waits while a helper is near), `abortOnDamage` false, `resetProgress` false.
- `revivedEffects` Slowness level 3, duration 1 (the unit of the CreativeCore `MobEffectConfig` duration was not read).
- `reviveItem` Paper (only with `needReviveItem`), `needReviveItem` false, `consumeReviveItem` false.
- `maxDistance` 3 (blocks), `healthAfter` 2 (HP after revive).

`sounds`: `death` and `revived` (playerrevive sounds).

Key bindings: PlayerRevive registers no `KeyMapping` (Measured: the only class of the jar that names a key-mapping type is `ReviveEventClient`, for the `InteractionKeyMappingTriggered` event). The give-up hold uses the vanilla attack key, which is left mouse by default and is not a new binding. Key rule (`.claude/refs/notes.md`): nothing to check; no keyboard key is involved.

Is the main feature on? With the default (`bleedInSingleplayer` false) it is off in singleplayer and on a LAN world with no `isPublished`, and on a dedicated server it is off. With the pack's `true` it is on everywhere (see the top). With `tacz_sewv` 0.1.8 at its default it is on everywhere too.

## 6 Dependencies and side

- `forge [46,)`, mandatory: Forge 47.4.28 (`pack.toml`) is in range. Installed.
- `minecraft [1.20,1.21)`, mandatory: 1.20.1 is in range. Installed.
- `creativecore 2.11.20` (bare version, mandatory): CreativeCore 2.12.42 is installed (`mods/creativecore.pw.toml`, side both). It is at or above 2.11.20. A bare Maven version is read as a minimum (inference from the Maven range semantics; Forge's own handling of the bare form was not read). The source builds against `creativecore_version=2.11.20` (Measured, `gradle.properties` at the 2.0.31 commit).
- Optional dependencies: none in `mods.toml`.
- Installed mods that use PlayerRevive: Maid Useful Task 1.4.2 (`mods.toml`: optional `playerrevive [2.0.16,)`, side both; its revive task is enabled by `ModList.isLoaded("playerrevive")`, Measured). Combined Arms `tacz_sewv` 0.1.8 (its Mixin plugin applies to PlayerRevive when PlayerRevive is loaded, Measured; `mods.toml` has no PlayerRevive entry in the lines read).
- Side: both. `mods.toml` lists every dependency as `side="BOTH"`; the pack's metafile says `side = "both"`; Modrinth says `client_side` required and `server_side` required (Claimed). The mod is installed on the client and the server.
- Libraries it needs: none beyond CreativeCore.

## 7 Conflicts with the installed mods

Same function, installed: none. No other installed mod revives a downed player: the `tacz_sewv` PMC downed feature (`PMC_DOWNED_ENABLED`) is for PMC units, and it needs PlayerRevive (Measured: its config comment). Maid Useful Task is a consumer of PlayerRevive (above). The revive mods that compete (Incapacitated, Revive Me!, Hardcore Revive+, Hardcore Revival, Bleedout, Better Revive, ...) are not installed (see `candidates.md`).

Options that the installed mods already ship or define for this topic:
- `tacz_sewv` 0.1.8 SERVER option `pmcReviveForceSingleplayer` (default `true`, Measured by reading `SewvConfig`). The injection `MixinReviveEventServer` at HEAD on `isReviveActive` returns `true` for every player unless the player is creative and `triggerForCreative` is false (Measured by bytecode). The pack ships no `tacz_sewv` config in `defaultconfigs/` or `config/`. Setting it to `false` needs a per-world file (`defaultconfigs/tacz_sewv-server.toml`, for new worlds only; an existing world keeps its own `serverconfig/tacz_sewv-server.toml`). Not changed here.
- TaCZ 1.2.0-hotfix config (`config/tacz-common.toml` ships): no key for a downed or bleeding player (grep of the jar's config classes for `downed`, `incapacit`, `bleed`, `revive`, `dying` found only `reviveCaps`, a Forge capability name). Crawl keys (`ENABLE_CRAWL`, `ENABLE_CRAWL_WITHOUT_GUN`, `CRAWL_MAX_DOWN_ANGLE`) are TaCZ's own. Server shoot checks (`SERVER_SHOOT_COOLDOWN_V`, `SERVER_SHOOT_NETWORK_V`) are debug options. None of them reads a player's state.
- Superb Warfare 0.8.9.2: no downed or bleeding key found (grep of its classes: `isDeadOrDying` only, a vanilla-style call). Its config files were not read one by one.
- Pack `keybindings.txt` and `extra/options.txt`: no key of PlayerRevive is set (it has none).

Fire paths (Measured by reading the jars; names as written):
- TaCZ 1.2.0-hotfix: the shoot key is its own `KeyMapping` `SHOOT_KEY` (`ShootKey`, type MOUSE, code 0 = left button by default; polled at the client tick end with `isDown`). It calls `IClientPlayerGunOperator.shoot` → `LocalPlayerShoot` (posts `GunFireEvent` and `GunShootEvent` on the Forge bus, which other mods can cancel) → `ClientMessagePlayerShoot` → on the server `ClientMessagePlayerShoot.handle` → `IGunOperator.fromLivingEntity(sender).shoot(...)` → `LivingEntityShoot.shoot` (checks: gun item, gun id, cooldown and the network check). No call in this path reads `isAlive`, `getHealth`, a bleeding flag or a PlayerRevive class. PlayerRevive's client cancel does not touch this path (it cancels `InteractionKeyMappingTriggered` only, and `ClientPreventGunClick` is TaCZ's own use of that event). The TaCZ jar has no reference to `team/creative/playerrevive`. Result: a bleeding player can fire TaCZ guns with the default left mouse (not blocked by any PlayerRevive state).
- Superb Warfare 0.8.9.2: the fire key is `ModKeyMappings.FIRE` (`fire`, type MOUSE, code 0 = left button by default). `ClickEventHandler.onButtonPressed` (MouseButton.Pre) calls `handleWeaponFirePress`; it sends `ShootMessage` (client to server). The server handler `ShootMessage.handler` (Kotlin) takes the sender (`ServerPacketPayload.sender`), reads its main-hand item and calls `GunData.shoot` → `GunItem.shoot`. Its call list has no `isAlive`, `getHealth` or PlayerRevive class. `FireKeyMessage` (the hold-fire key) and the vehicle messages were not traced to the end. The jar has no reference to PlayerRevive. Result: a bleeding player can fire SBW guns; the vehicle path is inference (same key and client handler; not traced in full).
- LR Tactical 0.3.0 melee: its `AttackKeys` `NORMAL_ATTACK` (MOUSE 0) and `SPECIAL_ATTACK` (MOUSE 1) are its own `KeyMapping`s, read in the client tick and on `MouseButton.Post`; the server `CMeleeAttackRequest` has no alive or bleeding check. PlayerRevive does not cancel these (not the vanilla attack mapping). Result: melee on its own mouse mappings is not blocked (inference from the mapping type; the melee of a downed player was not run).
- LR Tactical throwables: `ThrowableItem.use` (the vanilla item-use path). Starting the use goes through the vanilla use mapping, which PlayerRevive cancels (`InteractionKeyMappingTriggered` with `isUseItem`). So a throw started with the vanilla use key is blocked (inference: that the throw starts from the vanilla use mapping; not run). LR's own interact logic (`LrInteractKey`, on TaCZ's `INTERACT_KEY`, which the pack binds to Ctrl + right click) is not cancelled by PlayerRevive and was not read in full.
- Vehicles: no PlayerRevive hook on vehicles. A bleeding player is made to dismount when he goes down (`player.stopRiding()`, source). Whether he can mount again while bleeding was not read; nothing in PlayerRevive stops it (inference).

Fields that stop no fire, and why: `disableInventoryAccess`, `disableChatAccess`, `disableAllGUIAccess` (client screens only; the TaCZ and SBW fire keys do not open a screen), `disableServerCommands`, `disableMobDamage`, `disablePlayerDamage`, `disableOtherDamage` (damage only), `abortOnDamage`, `haltBleedTime`, `bleedTime`, `giveUpSeconds`, `canBePushed`, `changePermissionLevel`, `affectHunger`, `shouldGlow`, `hasShaderEffect`, `triggerForCreative`, `banPlayerAfterDeath`, `bypassDamageSources`, and the whole `revive` block. No field of PlayerRevive reads or changes the TaCZ or SBW fire state.

What each state changes for the maid revive loop (Maid Useful Task 1.4.2, `MaidRevivePlayerTask` and `PlayerReviveBehavior`; read from bytecode):
- The task is enabled when PlayerRevive is loaded and `Config.enableReviveTask` is on (Measured). It looks for a bleeding player (`IBleeding.isBleeding`) in reach (`checkExtraStartConditions`), so it needs the bleed state active. In singleplayer that needs `bleedInSingleplayer` true (the pack's value) or `tacz_sewv` forcing it.
- The maid walks to the player and is added to `revivingPlayers` (`PlayerReviveBehavior.checkCanReviveAndStartRevive`, `start`). Its fake player (`WrappedMaidFakePlayer`) must stay within `maxDistance` (3). Progress is +1 per tick per helper (100 ticks, 5 s, one maid). The timer stops while the helper is near (`haltBleedTime` true).
- `needReviveItem` false (default): the maid needs no item. With `true`, the maid must hold Paper (`itemConsumeCheck`; `consumeReviveItem` decides whether it is used up).
- `disableMobDamage` true (default): mobs cannot hit the bleeding player, so the 100-tick revive is not interrupted by mobs. With `disableMobDamage` false, mobs hit him during the revive: with 10 HP (`bleedingHealth`) and no cooldown after the first 10 ticks, a few hits kill him outright (the death goes through while bleeding, source `playerDied`). That is the loss case for the maid.
- `bleedTime` shorter: the window in which the maid can arrive is shorter (the timer runs only while no helper is near).
- `haltBleedTime` false: the timer runs during the revive, so the revive window is always `bleedTime`.
- `resetProgress` true: progress is lost when no helper is near (the maid's walk back).
- `abortOnDamage` true: a helper who is damaged stops helping (the maid's fake player is a `Player`; the effect on it was not run).
- `disableAllGUIAccess`, `disableInventoryAccess`: no effect on the maid.
- `banPlayerAfterDeath` true: a bled-out player is banned (the maid does not change this).
- `disablePlayerDamage` true: no effect on the maid (it is not a player attacker in the revive loop).

Singleplayer case: the bleeding player is the local player. With the pack's `bleedInSingleplayer` true the maid revives him within 5 s after arrival, if the maid reaches him inside 60 s and mobs do not kill him (with `disableMobDamage` true, the default, the mob path is closed).

Mixin scan (Measured with `mixin_scan.py` on the PlayerRevive jar, 21 rows: 5 CLASS rows, 11 CombatTracker accessors, 2 LocalPlayer accessors, 1 Minecraft accessor, 2 injects at HEAD on `Player.canBeSeenAsEnemy()Z` (`PlayerMixin`) and `ServerPlayer.getPermissionLevel()I` (`ServerPlayerMixin`)). Compared with `installed-mixins.tsv` (`mixin_overlap.py`): 152 jars in the index, this jar included, so 151 other jars were compared. Hard conflicts (same call with Redirect or ModifyConstant, or Overwrite on a hooked method): 0. The two "same method" pairs the script reports are PlayerRevive's own rows. No other installed Mixin hooks `canBeSeenAsEnemy` or `getPermissionLevel`. The index holds the `tacz_sewv` 0.1.8 row `MixinReviveEventServer` (Inject HEAD on `ReviveEventServer.isReviveActive`), which is not in PlayerRevive's own rows, so the script does not compare it; it is in the text above. Names are compared as written (Mojmap in the source, SRG in the refmap).

## 8 Issues

Compatibility and conflicting:
- #187 "Players can still use tacz's guns to shoot when they are down", opened 2025-03-31, closed "completed" 2025-04-04 with no fix. Owner's comment: "Sorry, but this issue I cannot fix." (Measured by WebFetch.) This is the open point of this comparison.
- #214 "Sophisticated feeding upgrade is consuming food while the player is down", open, opened 2026-10-30. The Sophisticated Backpacks developer declined and points to PlayerRevive. Owner, 2026-11-05: "Will try to figure out a solution." Sophisticated Backpacks is installed (`mods/sophisticated-backpacks.pw.toml`), so the report applies to this pack.
- #84 "Revive Bug with Mr.Crayfish guns mod", closed (2022, not read in detail). #86 "Can still interact with the world after being downed", closed 2022-04-27 (not read in detail).
- #208 "Supplementaries 1.21.1 conflict with PlayerRevive", closed (1.21.1: not this line).

Bugs:
- #199 "[BUG] error when player died, cloned player?" (closed, 2025-11-21), #210 "Bugged Knocked State" (closed, 2026-08-11), #141 "Server acts as if Revived player's is 1 block tall" (closed, 2024-02-10). Closed, not read in detail.

Heavy:
- #149 "[1.20.1] Serious framerate drops while downed for some systems", closed 2024-04-27 (not read in detail). The client sets the blob shader and the timer draw each frame while bleeding.

Complicated: none found in the titles read.

Game balance:
- #203 "Immortal Players", #186 "Upon death the player becomes imortal!" (both closed). Not read in detail.

## 9 Checks

- Func: ✓ (source at the jar's commit, bytecode of the classes, defaults checked, the TaCZ, SBW and LR paths read).
- Future: ✓ (Modrinth, CurseForge, the 1.20 branch commit, the issue tracker's 25 newest and #187, #214).
- DL: MR+CF ✓ (counts 2026-12-06).
- Build: ✓ (`mods.toml` of the jar, Forge 1.20.1 range, sha1 of the installed jar against the Modrinth file, the dependency ranges).
- Conf: ✓ (mixin_scan and mixin_overlap; 151 other jars compared; 0 hard conflicts).

## 10 Not checked

- Nothing was run: no game, no server, no maid, no TaCZ or SBW shot by a downed player. Every "does fire" statement is from the code path.
- `GunShootEvent` cancelability (Forge `Event.isCancelable`) was not verified; it matters only for a mod that would cancel the event.
- TaCZ `ShootKey` calls one `LocalPlayer` method (`m_5833_`) that was not identified.
- SBW `FireKeyMessage` and the vehicle messages (`VehicleFireMessage`, `DroneFireMessage`) were not traced to their end; the vehicle-fire answer is inference.
- LR Tactical `LrInteractKey.doInteractLogic` was not read; the throw answer depends on the vanilla use mapping (inference).
- Mixin library semantics: whether `CallbackInfoReturnable.setReturnValue` also cancels (which `tacz_sewv`'s override depends on) was not read in the Mixin library (not among the installed jars). The bytecode calls `setReturnValue` without `cancel`.
- Forge's handling of the bare `creativecore 2.11.20` range (read as a minimum here by inference).
- The `MobEffectConfig` duration unit (CreativeCore) was not read.
- The issue tracker: 25 of 180 issues read in the newest list, and 14 of the search for "tacz/superb/singleplayer/mobs". Closed issues not read in detail are marked as such.
- The Modrinth licence (LGPL-2.1-only) and the jar's licence (LGPL-3.0-only) disagree; not resolved.
- The add-on `taczsbw-playerrevive-gun-mod-compitability` (Modrinth 1.0.4, 72,376 downloads, GPL-3.0-only, loaders forge) is a separate candidate and is not profiled here.
- The TaCZ and SBW configs were not read file by file; only the key names found by grep.
