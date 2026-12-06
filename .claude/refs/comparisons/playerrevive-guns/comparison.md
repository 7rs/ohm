# playerrevive-guns: comparison

Topic `playerrevive-guns`. Synthesis of `candidates.md` and the six profiles in `profiles/`. The decisive facts were checked again in this run against the jars (bytecode with `javap -p -c`), the add-on and PlayerRevive source (`<work dir>/src/`), and the Mixin source of `CallbackInfoReturnable`. Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns/` (checks in `verify-synth/`). Nothing was run in the game, and nothing was installed, added or changed in `modpacks/`.

Labels: Measured (an API, a hash or a command output), Measured by reading (bytecode, source, `mods.toml`, config keys), Claimed (an author's or a listing's text), inference (not run).

Question: PlayerRevive 2.0.31 is installed with `bleedInSingleplayer = true`. A downed player is immune to mobs (`disableMobDamage` true) and can still fire TaCZ 1.2.0-hotfix and Superb Warfare (SBW) 0.8.9.2 guns. Which candidate or option stops that, what does it leave open, and what should the pack ship?

## Recommendation

Add "[TaCZ/SBW] PlayerRevive gun mod compitability" (`taczsbw-playerrevive-gun-mod-compitability`, 1.0.4, Forge 1.20.1, `side = "both"`). It is the only candidate or option that stops guns and keeps PlayerRevive, so the maid's revive task and Combined Arms' revive stay in place. Reject the four revive mods: each replaces PlayerRevive and none stops a gun. "No mod" keeps the gun gap.

Ship one key: `killDownedPlayerWithoutOnlineTeammates = false` in `config/playerrevive_compat-common.toml`, section `[general]`. The add-on does not cover vehicle weapons, drones, lasers or melee, and no candidate and no config closes them (section 2). The user must accept or refuse those gaps.

## 1. Candidates

| Candidate | Kind | Replaces PlayerRevive | Stops TaCZ fire | Stops SBW infantry fire | Maid revive | Forge 1.20.1 build | Downloads MR / CF | Last 1.20.1 Forge release | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| [TaCZ/SBW] PlayerRevive gun mod compitability (`taczsbw-playerrevive-gun-mod-compitability`) | add-on of PlayerRevive | no (needs it) | yes (server packet gate and client gate) | yes (server `ShootMessage` gate and client gate) | kept | yes (`mods.toml`, javafml) | 72,376 / none | 1.0.4, 2026-08-09 | Add |
| Incapacitated (`incapacitated`) | own downed state (crawl, limited downs) | yes | no (no hook, measured by absence) | no | lost (a maid is not a `Player`) | yes | 200,383 / 744,735 | 1.4.4.2, 2023-07-15 (no later 1.20.1 Forge file) | Reject |
| Revive Me! (`revive-me`) | own fallen state, needs Invocore (not installed) | yes | client key gate only (`KeyMapping.isDown` forced false), no server gate; inference, not run | client key gate, inference, not run | lost | yes, but mandatory Invocore missing | 41,090 / 529,863 | 4.9.2, 2026-10-31 | Reject (3 hard-conflict pairs with Key Binding Patch, outcome not run; licence metadata conflict on Invocore) |
| Hardcore Revive+ Classic (`hardcore-revive-plus-classic`) | datapack, ghost after death, Soul Charm revive | no (not a downed state) | no | no | not applicable | a datapack, `pack_format` 26 against 15 (not run) | 25,309 / none | 1.7.1, 2024-12-02 | Reject |
| Hardcore Revival (`hardcore-revival`, Modrinth and CurseForge) | K.O. state with a 120 s timer | yes | no (no hook on TaCZ or SBW, read) | no | lost | yes (javafml, needs Balm, installed) | 10,314,371 (1.20.1 file 20,350) / 7,773,736 | 20.1.19, 2026-09-08 | Reject (replaces, no gun gate; licence "All Rights Reserved", permissions page forbids re-hosting: a user question) |
| No mod (PlayerRevive 2.0.31 own options) | baseline | no | no (no reference, checked in the jar) | no | kept | yes (`mods.toml`) | 4,870,529 / 18,800,295 (the installed mod) | 2.0.31, 2025-01-03 | Baseline: guns stay open |

The candidates list said Hardcore Revival is not on Modrinth. That is wrong: Modrinth `hardcore-revival` (id `HqKoXaXz`) carries the same 1.20.1 file (same SHA-1 as CurseForge 8849484). Measured by the profile.

### Checks, for `comparisons/index.md`

- Add-on: `Func` ✓ (jar and source read, the server gates checked in bytecode in this run; the 1.0.4 source commit `daf51f2` is not public, 1.0.3 source read) · `Future` ~ (one author, 10 followers, 13 commits, last commit 2026-08-01, GitHub issues: none) · `DL` MR 72,376, CF none · `Build` ✓ (`mods.toml`, not run) · `Conf` ✓ (151 installed jars with Mixins in the index: 0 hard conflicts, 0 shared rows; the add-on's targets are not in any installed Mixin row).
- Incapacitated: `Func` ✓ · `Future` ✗ (1.20.1 Forge line stopped 2023-07-15; the author works on 1.21) · `DL` MR 200,383, CF 744,735 · `Build` ✓ · `Conf` ✓ (no Mixin in the jar).
- Revive Me: `Func` ✓ (not run) · `Future` ✓ (release 2026-10-31, one open issue, a Fabric request) · `DL` MR 41,090, CF 529,863 · `Build` ~ (mandatory Invocore 4.3.x not installed) · `Conf` ✗ (3 hard-conflict pairs with Key Binding Patch, two found by hand).
- Hardcore Revive+ Classic: `Func` ✓ (datapack read) · `Future` ✗ (last release 2025-01-07, no repository) · `DL` MR 25,309, CF none · `Build` ~ (`pack_format` 26, not run) · `Conf` ✓ (0 rows).
- Hardcore Revival: `Func` ✓ (source at v20.1.19) · `Future` ✓ (0 open issues, release 2026-09-08) · `DL` MR 10,314,371 (1.20.1 file 20,350), CF 7,773,736 · `Build` ✓ (Balm installed) · `Conf` ✓ (14 same-method pairs with installed Mixins, 0 hard).
- No mod: `Func` ✓ (PlayerRevive source at 2.0.31 and bytecode) · `Future` ✓ (the 1.20 line has no feature commit after 2.0.31; the mod moved to NeoForge) · `DL` MR 4,870,529, CF 18,800,295 · `Build` ✓ · `Conf` ✓ (0 hard).

## 2. Reasons not to add the add-on (question 1)

None was found. What the profiles could have shown as a stopper was checked:

- Loads: `mods.toml` is javafml, `loaderVersion [47,)`, Minecraft `[1.20.1,1.21)`, PlayerRevive `[1.9.6,)` (installed 2.0.31), TaCZ `[1.0.3,)` and SBW `[0.8.0,)` optional (installed 1.2.0-hotfix and 0.8.9.2). Not run. Measured by reading.
- Conflicts: `mixin_overlap.py` of the add-on's 30 Mixin rows against the installed index: header only, 0 shared rows. The add-on hooks `HitboxHelper`, `ClientMessagePlayerShoot`, `LocalPlayerShoot`, `ShootKey`, `ShootMessage` and `ClientEventHandler` (SBW), and no installed Mixin touches these (0 rows each, `grep` of the index; the two `ClientEventHandler` rows are Embeddium's `BCClientEventHandler`). Combined Arms 0.1.8 has no hook on these classes either. Measured.
- Hooks that do nothing on this stack:
  - TaCZ `ShootKey`: three of its four injections have no target in 1.2.0-hotfix (`semiShoot`, `autoShootController`, `semiShootController`; only `autoShoot` and `shootControllerTick` exist). The config is `required: false` with `defaultRequire 0`, so Mixin skips them (inference, not run; no crash expected). They are not needed: `ShootKey.autoShoot` is the only caller of the player's shoot operator (measured: the callers of `IClientPlayerGunOperator.shoot` and `LocalPlayerShoot.shoot`), and `ClientMessagePlayerShoot` is built only in `LocalPlayerShoot.shoot`. The server gate on `ClientMessagePlayerShoot.handle` (HEAD) covers every TaCZ player shot. Measured.
  - SBW `ClickHandlerMixin` targets `com.atsuishio.superbwarfare.client.ClickHandler`, which is not in 0.8.9.2 (measured by the profile). The old static `ShootMessageMixin` is not applied on 0.8.9.2 (the `.v089.` variant is). The applied `ShootMessageMixin089` (HEAD on `ShootMessage.handler`) exists and is the gate for SBW infantry fire. Measured.
  - `TaczEventHandler` swallows reflection exceptions silently. The server block does not depend on it. Measured by reading.
- Risks that do not block: not run in the game (the Mixin application and the hitbox size are inference); the 1.0.4 source commit is not public (a binary whose source is not published; a question only if the pack redistributes the jar, and packwiz links the Modrinth file, inference); one maintainer; the client hooks depend on exact TaCZ and SBW class names, so a TaCZ update can make them do nothing without an error (three of four are already gone in 1.2.0-hotfix, so the add-on was written for an older TaCZ). The server gate is one method per gun mod and is the part that matters.

## 3. What it leaves open on this stack (question 2)

| Path | Closed by the add-on | Closed by a config-only state | Evidence |
|---|---|---|---|
| TaCZ guns, all fire modes | yes (server `ClientMessagePlayerShoot.handle`, client `LocalPlayerShoot.shoot` and `ShootKey.autoShoot`) | not needed | Measured by bytecode: one shot packet, one constructor |
| SBW infantry guns | yes (server `ShootMessage.handler`, client `ClientEventHandler.shootClient`, `handleClientShoot`) | not needed | Measured: `GunData.shoot` callers are `ShootMessage`, `Tom6Entity`, `VehicleEntity` and `GunShootGoal` (mobs). `FireKeyMessage` only sets flags (`onFireKeyPress` makes no shot call) |
| SBW vehicle weapons | no | no | Server `VehicleFireMessage.handler` fires the vehicle with the id sent by the client and has no seat check in `VehicleEntity.vehicleShoot`. The vanilla client sends it only from a seat (`handleVehicleGunShoot` reads `LocalPlayer.getVehicle`). PlayerRevive calls `stopRiding()` at knock-out (`ReviveEventServer`, bleed start). Re-mounting needs a right-click (`VehicleEntity.interact`), which PlayerRevive cancels on the client (inference). So a vanilla client that does not re-mount is kept out of the seat; a modified client is not stopped. Re-mount not run. |
| SBW drones (`DroneFireMessage`) | no | no | Measured: the server sets the drone firing from the controller item in the main hand, with no seat and no state check. Whether the controller can be used while downed: inference |
| SBW laser (`LaserShootMessage`) | no | no | Measured: the server applies `forceHurt` to the named entity, no state check |
| SBW melee (`MeleeAttackMessage`) | no | no | Measured: server `attack`, no state check |
| TaCZ melee (`ClientMessagePlayerMelee`) | no | no | Measured: the server calls `IGunOperator.melee()` with no state check |
| LR Tactical 0.3.0 melee | no | no | Profile, by reading: its own mappings `AttackKeys` (not the vanilla attack mapping PlayerRevive cancels); server `CMeleeAttackRequest` has no alive or bleeding check |
| LR Tactical 0.3.0 throwables | no | no | Inference: a throw started with the vanilla use key is cancelled by PlayerRevive; `LrInteractKey` not read |

Config-only states: the config keys of TaCZ, SBW, LR Tactical, PlayerRevive, Combined Arms and Maid Useful Task were listed (constants of the config classes). None disables firing, the drone, the laser or melee for a downed player. The SBW vehicle keys are display or team-entry options (`SAME_TEAM_ENTER_VEHICLE`, `VEHICLE_ITEM_PICKUP`, `VEHICLE_CHUNK_LOADING`, the `vehicle_*` display keys); LR Tactical's melee keys set durability and target count only. PlayerRevive has no gun key. So no config-only state closes any gap in the table.

## 4. What to ship (question 3)

| Key | Default | Recommendation | Where | Reason |
|---|---|---|---|---|
| `canShootWhenDowned` | `false` | keep the default, do not ship | — | the fire block is on by default (`isShootingBlocked` = `!canShootWhenDowned && bleeding`) |
| `killDownedPlayerWithoutOnlineTeammates` | `true` | ship `false` in `[general]` | `config/playerrevive_compat-common.toml` | the kill rule (measured in source, `killIfTeamHasNoOtherOnlinePlayers`): a bleeding player whose vanilla team has no other member in `getPlayerList().getPlayers()` dies on the first server tick. A maid is an `EntityMaid` (`TamableAnimal`, not a `Player`), so it does not count. Its revive fake player `WrappedMaidFakePlayer` extends `FakePlayer`, which is not in the online list (inference: Forge behaviour not read). With `true`, a team of one dies before a maid can act. |
| `stateSyncIntervalTicks` | `100` | keep the default, do not ship | — | no reason found |

Why shipping `false` costs nothing today: a scan of the installed jars for `Scoreboard.addPlayerToTeam(String, PlayerTeam)` (`scripts/addteam_scan.py`, 198 jars, 76,184 classes) found two calls, both not players: SBW's `AutoAimableEntity` adds the turret entity by its UUID string, and Mowzie's Mobs' `EntityUmvuthi$SpawnFollowersAbility` adds its minion mobs (`EntityUmvuthanaMinion`) to the boss's team. Combined Arms 0.1.8 only reads team membership (two `Scoreboard` lookups returning a `PlayerTeam`, no add call). So no installed mod puts a player in a team, and the rule fires only after an operator's `/team` (or a future mod). The change matters then, and `false` keeps the maid's revive for a lone team member: the downed player bleeds on PlayerRevive's own 60 s timer, as a player with no team does.

Decision for the user: whether a multiplayer team should be killed when all its online members are gone. The pack has no team now.

Placement: `config/`, because it is a gameplay setting that must be enforced (`CLAUDE.md`, Rules). Write only the key that differs from the default. Check the first-launch log of a new instance for a config error (inference: Forge fills the other keys with defaults).

## 5. What else changes (question 4)

- PlayerRevive's bleed gate (measured by reading the source and the bytecode of `ReviveEventServer.isReviveActive`): `return bleedInSingleplayer || player.getServer().isPublished()`, with a creative exception when `triggerForCreative` is false. The pack's `bleedInSingleplayer = true` makes the bleed active on every server: singleplayer, LAN and dedicated. With the default `false`, singleplayer is off and a LAN world (published) is on.
- Records to correct: `.claude/refs/settings.md` (the PlayerRevive section, `bleedInSingleplayer` row) says the flag `false` "switches PlayerRevive off on every integrated server ... `MinecraftServer.isSingleplayer()` ... (also on a world opened to LAN)". The code uses `isPublished()`, and a LAN world is on with the default. `.claude/refs/issues.md` (line 342) already states the code's behaviour. The behaviour with the pack's `true` is the same either way.
- Combined Arms 0.1.8, `pmcReviveForceSingleplayer` (default `true`, measured in the constant pool of `SewvConfig`; per-world `serverconfig/tacz_sewv-server.toml`, nothing shipped): its HEAD injection on `ReviveEventServer.isReviveActive` calls `setReturnValue`, and Mixin's `setReturnValue` calls `cancel()` (measured in the Mixin source). With the default `triggerForCreative` true, the returned value is `true` for every entity, creative players included, in every world. So while Combined Arms 0.1.8 runs at its defaults, `bleedInSingleplayer` adds nothing. The profiles said "non-creative players only"; that holds only when `triggerForCreative` is false. No change recommended. Its comment says the same ("not just LAN/dedicated servers").
- Maid revive: not stopped or changed by the add-on. Its only change to revive is the team kill above.
- Hitbox: the add-on rebuilds the TaCZ hitbox of a bleeding player with the `SWIMMING` size. Not measured in game.
- Dependencies: no new library. PlayerRevive (installed) is mandatory for the add-on. Side `both` (no `clientSideOnly`, server classes present, Modrinth lists both sides as required).
- PlayerRevive issue #214 (open, 2026-10-30): Sophisticated Backpacks' feeding upgrade eats food while a player is down. Sophisticated Backpacks is installed. Not related to guns; check `.claude/refs/issues.md`.

## 6. Conflicts and corrections

- No hard conflict between the add-on and any installed mod (section 2). No replacement can be installed with PlayerRevive: Incapacitated, Revive Me and Hardcore Revival each take the same death event and set their own downed state (profiles, inference). Hardcore Revive+ Classic is not a downed state and does nothing here, so it is not a candidate to install beside anything. The add-on needs PlayerRevive, so it cannot be installed with a replacement.
- Corrections to the profiles (checked in this run):
  - Add-on profile, "semi-auto path not traced" (section 4): resolved. `ShootKey.autoShoot` is the only caller of the shoot operator. The three missing injections therefore change nothing.
  - Add-on profile, section 5 "non-creative players": only with `triggerForCreative` false (see section 5 above).
  - No-mod profile, "re-mount not checked": the mount path is a right-click, cancelled on the client by PlayerRevive (inference, not run).
  - `candidates.md`: Hardcore Revival is on Modrinth (`hardcore-revival`). Corrected in the table above.
- Records to update, by the caller: `.claude/refs/settings.md` (the `bleedInSingleplayer` description, and the add-on's shipped key once decided), `.claude/refs/notes.md` line 263 (the add-on was "not added or read": now read; do not add it until the user decides), `.claude/refs/issues.md` line 341 (the add-on question: `open` until the decision), and `.claude/refs/comparisons/index.md` (the Overview row, the section and the Candidates and checks row).

## 7. What the profiles did not check

- Nothing was run: no game, no server, no maid, no shot. Every "does fire" or "does not stop" statement is from the code path.
- `MinecraftServer.isPublished()` on a dedicated server (the Minecraft source is not in this environment). The pack's `true` does not depend on it.
- The add-on's Mixins at runtime (the apply log, the hitbox size, the silent reflection in `TaczEventHandler`).
- Re-mounting a downed player into an SBW vehicle, and the drone controller state while downed.
- The laser's trigger, LR Tactical's throwables and `LrInteractKey`.
- The 1.0.4 source (`daf51f2`) and its diff from 1.0.3.
- Whether Forge adds a `FakePlayer` to the online player list (inference: it does not).
- The Hardcore Revival licence question for a release (the author's permissions page forbids re-hosting; for the user).
- The Revive Me Key Binding Patch outcome (not run).
- CurseForge for the add-on (none exists: cfwidget returned nothing).

## 8. Open questions for the user

1. Accept that melee, SBW vehicle weapons, drones and lasers stay open? No candidate and no config closes them.
2. Ship `killDownedPlayerWithoutOnlineTeammates = false` in `config/playerrevive_compat-common.toml`?
3. Accept the add-on's maintenance state (one maintainer, a 1.0.4 source commit that is not public, client hooks tied to exact TaCZ and SBW class names)?

## Files

- `comparison.md` (this file).
- `scripts/team_scan.py` and `scripts/addteam_scan.py` (the scoreboard scans in section 4, run with `python3 -I` over the jar folders of the work directory).
- `candidates.md` and `profiles/*.md` (unchanged).

Decision: pending (user).
