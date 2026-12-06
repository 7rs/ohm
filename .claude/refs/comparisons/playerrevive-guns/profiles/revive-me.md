# revive-me: profile (topic playerrevive-guns)

Stopper: none for loading. The jar loads on Forge 1.20.1 (its `mods.toml`). It does not run alone: it requires Invocore (`invocore`, mandatory, `[4.3.1,4.3.100)`), which is not installed. Replacing PlayerRevive with it breaks the maid revive task and the Combined Arms PMC auto-revive (section 7).

Labels: Measured (a hash, a count or a script run), Measured by reading (jar, `mods.toml`, source or bytecode read), Claimed (author's text or a listing), inference. Nothing was run in the game.

## 1. Identity

- Name: Revive Me! - Player Revival Mod. Slug: `revive-me` (Modrinth project `e1Ub5iPm`). Modid in `mods.toml`: `revive_me`.
- Kind: mod (Forge, client and server).
- Modrinth: https://modrinth.com/mod/revive-me
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/revive-me (project 676140, from cfwidget)
- Repository: https://github.com/Cycro54/Revive_Me. The 1.20.1 branch is at `60b5515cfe464dbd8e32f63a11c6dabcc6bba832` (2026-10-31), the default branch is `1.16.5`. Author: Invoker54 (`mods.toml`); Modrinth team `FLSeHRgJ`.
- Official site and wikis: none (Modrinth `wiki_url` and `discord_url` are null). The repository's issue tracker is the only support channel named.
- Licence: LGPL-3.0-only (Modrinth and `mods.toml`: "GNU Lesser General Public License version 3 (LGPLv3)"). Invocore (section 6) is LGPL-3.0-only on Modrinth but "All Rights Reserved" in its own `mods.toml`.

## 2. Release

- Newest 1.20.1 Forge file: `revive_me-1.20.1-4.9.2.jar`, version 4.9.2, Modrinth version `XcJ5j30v`, release type `release`, published 2026-10-31T21:33:40Z (CurseForge file 9388930, uploaded 2026-10-31T21:33:38Z).
- Size 1,359,690 bytes. sha1 `e9a654f02c08638d5ba6e276afea355d75237752`, sha512 `3859ac9df7dfd5e568b73807c504f10ae2c6e5f306e931aa5c515a23a316b04345db5e15dcf6e9a433a34c78cbb9251cc94efe5f0804e27f5c3afed89f5169cb`. Measured: downloaded from `cdn.modrinth.com`, both hashes equal the Modrinth listing. The CurseForge copy was not downloaded.
- Loader and ranges (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`; dependencies `forge` `[47,)` mandatory and `minecraft` `[1.20.1]` mandatory; no `clientSideOnly`. The pack's Forge 47.4.28 and Minecraft 1.20.1 are in range. Modrinth lists loader `forge` and game version `1.20.1` for this file.
- Loads on Forge 1.20.1: yes by `mods.toml` (Measured by reading). Not started in a game.
- Source match (inference): the 1.20.1 tag commit message is `# 1.20.1-4.9.2`, and the jar manifest says version 4.9.2, built 2026-10-31T21:31:19. The source was not diffed against the jar.

## 3. Downloads and future

- Downloads: Modrinth 41,090 (API, 2026-12-06). CurseForge 529,863 total (cfwidget, 2026-12-06; cfwidget reports monthly 0 on that date). Modrinth followers 20.
- Last release: 4.9.2 on 2026-10-31 (36 days before 2026-12-06). Earlier 1.20.1 releases: 4.9.1 (2026-10-30), 4.9.0 (2026-08-23), 4.8.5 (2026-06-16), 4.8.1 (2026-05-20), 4.8.0 (2026-05-19). 22 Forge 1.20.1 versions are listed on Modrinth.
- Last commit: 1.20.1 branch `60b5515`, 2026-10-31T15:29:35-06:00. Default branch `1.16.5` `c7284d6`, same day. Other branches: 1.18.2, 1.19.2, 1.21.1, 1.21.11, 26.1 (Measured with `git ls-remote`).
- Issues: 1 open, #61 "[Request] Please port to Fabric 1.21.1" (opened 2026-04-28, 2 comments). The page does not show the closed count (WebFetch). No open issue about guns, keybinds, Mixins, crashes, maids or PlayerRevive.
- Direction (Claimed, README of 1.16.5 and the Modrinth text): a Fabric release "will come AFTER XP Shop rewrite"; the author asks for bug reports as issues.

## 4. Function

- What it is for (Claimed, Modrinth): when a player takes fatal damage, the player enters the "fallen" state instead of dying. A timer runs; a teammate or the player can revive. Source agrees on the main points (`ForgeHooksMixin` on `onLivingDeath`, `FallenCapability`, `ReviveMeConfig`).
- Revive types (Claimed, and the config keys exist in `ReviveMeConfig`): timer, overkill (a damage threshold), overheal, `/reviveme <player>` command, revive items (a JSON list), self-revive options (experience, destroy, and others). Not run: how each one plays.
- Category: revive (downed state). It replaces death; it does not bleed.
- What it does not do: nothing in the 1.20.1 source or the jar mentions TaCZ, Superb Warfare, LR Tactical, guns, shooting, maids or PlayerRevive (grep of `src/main/java`). The only platform-specific code is a Mixin plugin for Controllable (`ControllableButtonBindingMixin`, active only with Controllable, which is not installed).
- Where description and source disagree: the Modrinth text says "No (known) compatibility issues! Works with popular mods like SuperbWarfare, TACZ, Epic Fight, First Aid" (Claimed). The source has no gun code, and the blocking in section 5 is by design of the fallen state, not a tested compatibility. Not tested.

### Answers to the five decisive facts of the brief

1. Gun fire while downed (Measured by reading the jar, its source and the installed jars' bytecode; not run):
   - Mechanism: the candidate blocks keys on the client. Its client Mixin `KeyMappingMixin` (client section of `revive_me.mixins.json`) injects at HEAD into `KeyMapping.isDown()Z` (SRG `m_90857_`, Measured in `revive_me.refmap.json`). If the mapping is down and `VanillaKeybindHandler.canBeDown` is false, it calls `setDown(false)`, so `isDown()` returns false. `canBeDown` is false for a player who is fallen and a mapping that is not vanilla and not on `Allowed_Keybinds` (default empty).
   - TaCZ 1.2.0-hotfix: the only shot path is `ShootKey.autoShoot` (client tick). It reads `SHOOT_KEY.m_90857_()` (`isDown`, bytecode offset 137) and calls `IClientPlayerGunOperator.shoot` (only caller of `LocalPlayerShoot.shoot`), which sends `ClientMessagePlayerShoot`. The bytecode shows no other caller of `shoot`. With `isDown` false the shot is not sent. Verdict (inference from the gate): blocked. The Controllable flag `controllerShootDown` is an alternative input, but Controllable is not installed.
   - Superb Warfare 0.8.9.2: the fire press is `ClickEventHandler.onButtonPressed` (mouse) and `onKeyPressed` (keyboard), which compare `ModKeyMappings.FIRE.getKey().getValue()` with the event's button or key and then call `handleWeaponFirePress` (sends `FireKeyMessage`). `getKey()` is overridden in `KeyMappingMixin` (no annotation, so no Overwrite row in the scan) and returns KEYSYM 314 while fallen and not allowed, so the comparison fails. Whether Mixin applies that unannotated override was not verified. The hold path `FIRE.isDown()` in `ClientEventHandler.handleWeaponMove` is blocked by the `isDown` gate. The `ShootMessage` named in the brief is sent only from `ClientEventHandler.handleClientShoot` (called by the server-to-client `ShootClientMessage`) and from `lockWeaponSeeking`; its trigger chain was not fully traced, so the press path above is the one read. Vehicle weapons use the same `FIRE` and `isDown` paths in `ClientEventHandler.handleControlVehicle` (inference; not traced per vehicle).
   - LR Tactical 0.3.0 melee: `AttackKeys.tick` reads `NORMAL_ATTACK.isDown()` (blocked); `onNormalAttack` and `onSpAttack` (`MouseButton.Post`) call `consumeClick()` (SRG `m_90859_`), which depends on whether a click is counted while fallen (not verified); `ClientEventsHandler.onClickInput` (`InteractionKeyMappingTriggered`) reads `isDown` at offset 15 (blocked). Vanilla attack: `MinecraftMixin.startAttack` and `continueAttack` cancel while fallen (vanilla attack is not in the allowed list). Throwables: the throw path was not traced; not checked.
   - Vanilla use and block breaking: `PlayerControllerMixin` (client `MultiPlayerGameMode.useItem` and `destroyBlock`) cancels them while fallen unless `keyUse` is allowed (it is not).
   - Server side: no shot gate. A client that still sends a shot packet would be processed by the server (inference). Forge-level damage from the player is not gated by this mod.
2. Singleplayer and a maid as reviver:
   - Singleplayer: the client and server Mixins apply in the integrated server too (inference; not run).
   - Maid: Revive Me has no maid or PlayerRevive compatibility code (grep). Maid Useful Task 1.4.2 registers its revive task (`MaidRevivePlayerTask`) only when `studio.fantasyit.maid_useful_task.compat.PlayerRevive.isEnable()` is true (Measured by bytecode of `UsefulTaskExtension`); that method checks `ModList.isLoaded("playerrevive")` (Measured by bytecode). With Revive Me the check is false and the task is not added. Its `PlayerReviveBehavior` imports `team.creative.playerrevive.server.PlayerReviveServer` (`revive`, `getBleeding`, `removePlayerAsHelper`), so the behaviour class needs PlayerRevive.
   - Combined Arms (`tacz_sewv` 0.1.8): `PlayerReviveCompat` is soft and logs "PlayerReviveMod absent: soft-compat facade idle; PMC auto-revive goal not installed" (Measured by the strings of its jar). `MixinReviveEventServer` injects into `team.creative.playerrevive.server.ReviveEventServer.isReviveActive`; its plugin `PlayerReviveMixinPlugin` checks the `playerrevive` modid (Measured by reading the class; the disabling is inference).
   - Consequence of replacing PlayerRevive: the maid revive task stops; the Combined Arms auto-revive stops; `config/playerrevive.json` (`bleedInSingleplayer = true`) has no effect. A maid cannot revive a player through Revive Me (no code path found).
3. What a downed player can still do, and what can still hurt him (Measured by reading the defaults of `reviveme/reviveme-common.toml`, the config file name in `ReviveMe.java`):
   - Damage: while fallen and not targetable, `EntityMixin.isInvulnerable` (server) returns true and `ServerPlayerMixin` checks the damage message against `Damage_Source_Whitelist`. Default whitelist: `;outOfWorld`, `;genericKill`. So by default only those two sources kill or hurt a downed player; other damage is blocked.
   - Mobs: `Fallen_Is_Targetable` = false (default). `ServerPlayerMixin.isCreative` returns the creative-type value while the player is fallen and not targetable, which stops mobs from targeting him (mechanism read in source; not run). `Time_Left` = 60 s (default). `Timer_Type` = TARGETABLE (default): when the timer ends the player becomes targetable by mobs (the inverse of `Fallen_Is_Targetable`). So the default protection against mobs lasts 60 s, not 1200 ticks (PlayerRevive).
   - Movement: `Can_Move` = true, `Can_Jump` = YES (defaults). The fallen pose is `Fallen_Pose` = CROUCH.
   - Keys allowed by default: the mod's four own keys (call for help, toggle GUI, the two GUI mouse keys), and every vanilla mapping in `VanillaKeybindHandler.vanillaKeyMappings` (movement, jump, sneak, sprint, chat, commands, player list, social, screenshot, perspective, fullscreen, advancements, hotbar, pick item and others). Inventory: `Interact_With_Inventory` = LOOK_ONLY (default): look only, no swap or drop. Blocked: vanilla attack and use (not in the list), every mod key not in `Allowed_Keybinds`, block break and item use.
   - Revive values (defaults): `Revive_Time` 3 s, `Revive_Health` 10, `Revive_Radius` 0 (off), `Max_Total_revives` 4, `Max_Self_revives` 2, `Max_Player_revives` -1 (no player limit), `Fallen_Health` 2, `Overkill_Amount` 0 (off), `Fallen_Damage_Scale_In` and `Fallen_Damage_Scale_Out` 1.0, `PVP_Timer` 10 s.
4. Forge 1.20.1 build, loader, dependencies, side, keys, Mixin conflicts: see sections 2, 6, 5 and 7.
5. Maintenance, downloads, issues, licence: see sections 2, 3, 8 and 1.

## 5. Defaults

- Config file: `config/reviveme/reviveme-common.toml` (COMMON, `ReviveMe.java`). Not in the pack. Defaults as in section 4 (answer 3). `Allowed_Keybinds` = empty. `Damage_Source_Whitelist` = `;outOfWorld`, `;genericKill`. `Fallen_Is_Targetable` = false. `Time_Left` = 60. `Timer_Type` = TARGETABLE. `Interact_With_Inventory` = LOOK_ONLY. `Can_Move` = true. `Can_Jump` = YES.
- Main feature on by default: `Revive_Me_Enabled` = true. The fallen state is on.
- Default key bindings (Measured by reading `KeyInit.java`; the category is `key.category.revive_me`):

| Binding | Default key | Context (from source) | Key rule in `notes.md` |
|---|---|---|---|
| `callForHelpKey` | R (KEYSYM) | 3-argument `KeyMapping` through Invocore's `CustomKeybind`; the conflict context is the Forge default (inference: in game) | Breaks the rule: R is the TACZ and Superb Warfare reload, and the call for help is not an item-only key. A rebind in `keybindings.txt` is needed if it is adopted. |
| `toggleGUIKey` | F (KEYSYM) | same as above (inference: in game) | F is left to the mod's default by the rule: fits. |
| `tooltip` | Shift + R | `KeyConflictContext.GUI` (Measured in source) | GUI only: fits (inference for the key-rule reading). |
| `leftOption` | left mouse (GLFW button 1) | `KeyConflictContext.GUI` | GUI only; not in the rule's text. |
| `rightOption` | right mouse (GLFW button 2) | `KeyConflictContext.GUI` | GUI only; not in the rule's text. |

## 6. Dependencies and side

- `forge` `[47,)` mandatory: installed (Forge 47.4.28), in range.
- `minecraft` `[1.20.1]` mandatory: installed, in range.
- `invocore` `[4.3.1,4.3.100)` mandatory, ordering BEFORE: NOT installed. Candidate file: Invocore 4.3.2 (Modrinth project `J07on8wS`, version `DxrFmZDF`, file `invocore-1.20.1-4.3.2.jar`, published 2025-07-19, release, sha1 `46fb3aca88b35ed229a6f272205452cac3f269f6`, which matches the downloaded jar; Modrinth downloads 51,902, CurseForge 1,415,769 total). Its `mods.toml` requires `forge` `[47,)` and `minecraft` `[1.20.1,1.21)`, both in range. Side BOTH. It has no Mixin configuration and no Mixin class (Measured: the scan returns 0 rows). Its `mods.toml` licence is "All Rights Reserved" (Modrinth: LGPL-3.0-only): a conflict in the metadata, to put to the user if the .mrpack is built with it.
- No other dependency. PlayerRevive is not a dependency. Controllable is not required (its Mixin is inactive without it).
- Side: `both`. Measured: `environment` `client_and_server` on Modrinth; `mods.toml` has no `clientSideOnly`; `revive_me.mixins.json` lists 10 common Mixins and 12 client Mixins. Metafile would be `side = "both"`.

## 7. Conflicts with the installed mods

- Mods with the same function among the installed mods: PlayerRevive 2.0.31 (the installed revive mod: bleed, not fallen state; it cancels `InteractionKeyMappingTriggered` on the client and damage to the bleeding player on the server, per the brief). Replacing it removes the maid revive task and the Combined Arms auto-revive (section 4, answer 2). GraveStone Mod is a death mod: with a fallen state a death happens only when the timer ends with Timer_Type Death (not the default) or when the revive fails (inference, not traced).
- Options the installed mods already ship: none found for this function (the `config/` folder of the pack has no Revive Me file).
- Mixin scan of the candidate (`mixin_scan.py`: 60 rows from `revive_me-1.20.1-4.9.2.jar`) against `installed-mixins.tsv` (11,278 rows from 151 jars; the index has 151 jars). `mixin_overlap.py` reports 1 hard conflict: `KeyMappingLookup.getAll` (candidate: `Inject`, installed: `Overwrite` by `[MC-1.20] Key Binding Patch v1.3.3.5`, class `com.kbp.client.mixin.KeyMappingLookupMixin`). The script compares names as written and missed 2 more hard conflicts with the same mod, which were found by hand after the SRG mapping in the candidate's refmap (`matches` is `m_90832_(II)Z`, `matchesMouse` is `m_90830_(I)Z`):
  - `KeyMapping.matches(II)Z`: the candidate injects at HEAD (`KeyMappingMixin.matches`, cancellable). Key Binding Patch `com.kbp.client.mixin.KeyMappingMixin` has an `Overwrite` on `m_90832_` (Measured in the index).
  - `KeyMapping.matchesMouse(I)Z`: the candidate injects at HEAD. Key Binding Patch has an `Overwrite` on `m_90830_`.
  - Total: 3 hard-conflict pairs, all with Key Binding Patch (by the rule: an `Overwrite` on a method another mod hooks). Outcome not verified: whether Mixin applies both, and in which order, is not known without a run (inference). The fallen key block depends on these three methods.
  - No other installed jar has an `Overwrite` or `Redirect` or `ModifyConstant` on these methods. `KeyMapping.isDown()Z` (`m_90857_`) has no installed `Inject` (the only installed hook near it is InvMove's `Redirect` on `LocalPlayer.m_8107_`, not `isDown`).
  - Shared but not hard (the scan's "same method" list, 49 pairs): `Entity.getTeamColor`, `LivingEntity.hurt` (ModifyVariable against several Inject, WrapOperation and WrapWithCondition rows), `LocalPlayer.isCrouching`, `Minecraft.shouldEntityAppearGlowing`, `Minecraft.startAttack` and `continueAttack` (with Punchy Moves and others; the scan lists the installed mod's Injects on these methods), `Options.getCameraType`, `MultiPlayerGameMode.useItem`, `Player.canEat`, `ServerLevel.tickNonPassenger`, `EntityRenderer.render`, `EntityRenderDispatcher.render`, `Slot.mayPickup`, `Slot.mayPlace`.
  - Note on the Key Binding Patch record: `.claude/refs/notes.md` (Key Binding section) lists KBP's targets as `KeyBindsList`, `KeyBindsScreen` and `KeyEntry`. The scan also finds KBP `Overwrite`s on `KeyMappingLookup` (`put`, `getAll`) and on 12 `KeyMapping` methods, including `matches` and `matchesMouse`. This is a record to correct, not a Revive Me fact.
- Key bindings (section 5): `callForHelpKey` R clashes with the reload key rule. The mouse keys and Shift+R are GUI-only.
- Maid Useful Task, Combined Arms (`tacz_sewv` 0.1.8): both depend on PlayerRevive's classes (section 4, answer 2). With Revive Me, their PlayerRevive parts are off; the rest of each mod runs (inference).
- TACZ 1.2.0-hotfix, Superb Warfare 0.8.9.2, LR Tactical 0.3.0: no hard conflict in the scan. Their gun gating is section 4, answer 1.
- Records: no entry in `.claude/refs/notes.md` or `.claude/refs/issues.md` names Revive Me (grep).

## 8. Issues

Negative points from the issue tracker, the changelog and the listing. Cited with the source of each.

- Compatibility (Claimed, not tested here): the listing says it works with SuperbWarfare and TACZ (Modrinth text). The blocking in section 4 does not prove it; a test is needed.
- Conflicting: Key Binding Patch `Overwrite`s on `KeyMapping.matches`, `matchesMouse` and `KeyMappingLookup.getAll`, all hooked by Revive Me (section 7; measured in the two jars, the outcome not run). Reference: the jar scan, not a public issue.
- Bugs (changelog, Modrinth version 4.9.1): "CRITICAL: Game no longer crashes if you empty SELF_REVIVE_OPTIONS"; fixed in 4.9.1 (and 4.9.2 "Emptying SELF_REVIVE_OPTIONS config no longer kicks an error whilst trying to use a revive item"). Both fixed in 1.20.1 4.9.2.
- Open issue #61 (Fabric port request, 2026-04-28): not a defect on this stack.
- Complicated (Claimed, Modrinth text): "Over 50+ sorted configuration values"; the config file has many keys (the source confirms the count order of magnitude, not an exact count).
- Heavy: none found in the source or the tracker (not measured).
- Game balance: the fallen state makes a player immune to most damage for the timer (default 60 s), and the revive options cost health, food, XP or item (default settings are not verified against a balance target). Not run.

## 9. Checks

`Func ✓ (jar and source read, not run) | Future ✓ | DL ✓ MR+CF | Build ~ (loads on Forge 1.20.1 per mods.toml; mandatory Invocore not installed) | Conf ✓ (151 installed jars scanned; 3 hard-conflict pairs, all with Key Binding Patch, 2 of them found by hand)`

## 10. Not checked

- In-game behaviour: nothing was started. The gun blocking, the maid, the singleplayer and the timer are read, not measured.
- Mixin application of the unannotated `KeyMappingMixin.getKey()` override (no Overwrite row in the scan): used in the SBW fire path; unresolved.
- Order and outcome of Key Binding Patch's `Overwrite`s and Revive Me's injects on `KeyMapping.matches`, `matchesMouse` and `KeyMappingLookup.getAll`.
- LR Tactical throwables and the `consumeClick` path of LR's melee under fallen state.
- Superb Warfare vehicle weapons (individual vehicle paths).
- The CurseForge file (not downloaded; only the cfwidget listing read). The Modrinth hash is the one checked.
- The reviews and comments on Modrinth and CurseForge (not read).
- Whether the 1.20.1 source is the exact source of the jar (matched by tag message and version, not diffed).
- Legal reading of LGPL-3.0 in an `.mrpack`, and of Invocore's "All Rights Reserved" in its `mods.toml` (metadata conflict only; not a legal opinion).
- Invocore's own behaviour (not read beyond `mods.toml`, the Mixin scan and `CustomKeybind`'s constructor).
- Open questions for the researcher or the user: (a) is Invocore 4.3.2 acceptable as a new library (its licence metadata conflicts)? (b) is the Key Binding Patch conflict acceptable, or must one of the two be dropped? (c) the call-for-help key R breaks the key rule; a new default would be needed if the mod is adopted.
