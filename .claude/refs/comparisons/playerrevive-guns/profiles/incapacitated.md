# Profile: Incapacitated (slug `incapacitated`)

Topic: `playerrevive-guns`. Candidate: Incapacitated, the revive mod that would replace PlayerRevive (not beside it). Facts only; the comparison is the `synth` run's.

No stopper: the 1.20.1 Forge jar loads on Forge 47.4.28 and on Minecraft 1.20.1 (mods.toml, read). Its one 1.20.1 Forge file is the jar read below. It does not stop a downed player from firing TaCZ or Superb Warfare guns (see Function and Conflicts).

Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns/incapacitated/` (jar, source clone, extracted classes, Mixin scan of the jar, overlap output).

## 1. Identity

- Name: Incapacitated (`mod`, Forge 1.20.1 build exists; the same project also ships Fabric and NeoForge builds for 1.20.1 and 1.21.1).
- Slug: `incapacitated` (Modrinth project id `CmDgNtOI`; CurseForge project id 528135).
- Modrinth: https://modrinth.com/mod/incapacitated (Measured: API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/incapacitated (Measured: cfwidget API).
- Repository: https://github.com/CartoonishVillain/Incapacitated (Measured: clone). Its default branch is `1.21` (NeoForge and Fabric, version 2.0.1). The 1.20.1 Forge code is in the history, not on a branch: the commit that builds the jar is `214f911` ("Bump Version", 2023-07-15 01:43:19 -04:00, `build.gradle` says `1.20.1-1.4.4.2`). The jar manifest says `Implementation-Timestamp: 2023-07-15T01:43:11-0400`. Its Java sources are the same as in `e67b48e` ("Fix #10"), since `214f911` changes `build.gradle` only (Measured: git diff).
- Official site: none. Modrinth lists a Discord (https://discord.com/invite/hnPEuPZPmw) and no wiki (Measured: API `wiki_url` null).
- Author: Cartoonish Villain (Modrinth team; jar `mods.toml` `authors="Cartoonish Villain"`, `credits="Caltinor"`).
- Licence: MIT (Measured: Modrinth `license` and the repository `LICENSE`, "Copyright (c) 2021 Cartoonish Villain"). The jar has no `LICENSE` file inside it (Measured: `unzip -l`). An `.mrpack` carries it as a plain jar: the MIT notice is the repository's, not the jar's (inference: MIT allows redistribution when the notice is kept, so the notice would have to come with the copy).

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth and CurseForge agree):

- Version `1.20.1-1.4.4.2` (`version="${file.jarVersion}"`, manifest `Implementation-Version: 1.20.1-1.4.4.2`).
- File name `incapacitated-1.20.1-1.4.4.2.jar`, 54,587 bytes.
- Date: 2023-07-15 05:49:05 UTC (Modrinth `date_published`); CurseForge uploaded 2023-07-15T05:47:44Z.
- Release type: `release` (both sites).
- SHA-1 `4656516660ab7f9dd8f64dc5e109ed1acffcd99c`: the downloaded file (from https://cdn.modrinth.com/data/CmDgNtOI/versions/iyEtB1EB/incapacitated-1.20.1-1.4.4.2.jar) matches the Modrinth hash (Measured).
- Loader: Forge only (Modrinth `loaders` `["forge"]`, game versions `["1.20.1"]`; the jar has `META-INF/mods.toml` and no `fabric.mod.json` or `META-INF/neoforge.mods.toml`: Measured by `unzip -l`).
- Minecraft range as `mods.toml` reads it: `[1.19.4,)` (no upper bound; it is in range for 1.20.1).
- Forge range as `mods.toml` reads it: `loaderVersion="[45,)"`; Forge 47.4.28 is in range.
- Previous 1.20.1 Forge file: `1.4.4.1` (2023-06-25, 328 downloads on Modrinth).

Verdict on loading: it loads on Forge 47.4.28 and Minecraft 1.20.1 by its `mods.toml` (Measured by reading). It has never been run in the game here (Measured by reading only).

## 3. Downloads and future

- Downloads, counted 2026-12-06: Modrinth 200,383 for the project (all versions); the 1.20.1 Forge file `1.4.4.2` alone has 89,159 (Modrinth version `downloads`). CurseForge 744,735 for the project (cfwidget, total; the monthly figure is 0). The CurseForge per-file counts were not read for the 1.20.1 file (cfwidget lists the 1.20.1 Forge file without a count).
- Last release, any loader: Modrinth `updated` 2026-04-11 (the 1.21.1 NeoForge and Fabric line, version 2.0.1, `neoforge` and `fabric` files of 2025-08-24 and 2026-04-11). The last Forge 1.20.1 file is 2023-07-15: no later 1.20.1 Forge file on either site (Measured: API lists). The 1.20.1 Fabric line continues to 1.9.3LTS (CurseForge, 2025-01-11).
- Last commit: 2026-04-11 (`9117174`, default branch `1.21`). The last commit of the 1.20.1 Forge code: 2023-07-15 (`214f911`, `e67b48e` before it). The 1.20.1 Fabric backport branch `1.20.1-fabric-backport` ends on 2025-01-11 (Measured: git log).
- Open issues: the issue list (33 results) has 4 open issues shown on the first page: #33, #32, #29, #13 (WebFetch of the GitHub issue page, read through a summary; not checked line by line). None of them names the 1.20.1 Forge line.
- Direction stated by the author: the Modrinth page describes the current line; the 1.21 issues (#28 "1.21.4 Support", closed; #30 GiveUp button, closed "In Next Release") are for that line, not for 1.20.1 Forge (inference from the dates and the jar's config keys).

## 4. Function

- Category: revive (a downed state before death, revived by another player). It is the same job as PlayerRevive (the pack's installed revive mod), but on a different model: a crawl state and a limited number of downs.
- What it does (read in source 214f911 and the jar classes, Measured by reading):
  - On the death of a player (`LivingDeathEvent`, `ForgeEvents.playerDeath`, calls `AbstractedIncapacitation.downOrKill`), while the player has downs left (`downsUntilDeath` above -1), the death is cancelled (`event.setCanceled(true)`), the player is set to full health, a glowing effect is added (`glowingWhileDowned`, default true), and the forced pose `SWIMMING` (crawl) is set every server tick (`ForgeEvents.playerTick`). Each down takes one from the count (`downCounter`, default 3; `unlimitedDowns` default false).
  - While downed, the player's damage is not blocked: `LivingHurtEvent` (`playerHurtCheck`) sets damage to 0 only when `merciful` is true (default false) and the source is not `bleedout`. Mobs and other players keep damaging a downed player; each lethal hit is another down until the count runs out.
  - Time: `downTicks` 2000 ticks (100 s) before death (default), then the player dies (`player.hurt(sourceOfDeath, maxHealth*10)`).
  - Revive: another player who is crouching and within 3 blocks of the downed player (`getEntitiesOfClass(Player.class, bounds.inflate(3))`, `isCrouching()`) starts a revive that takes `reviveTicks` 150 ticks (7.5 s). Revive sets health to one third of the maximum, clears the glow and the slow and weak effects, and plays a sound.
  - Food: an item in `foodReviveList` (default `minecraft:enchanted_golden_apple`) revives at once (`playerEat`, `LivingEntityUseItemEvent.Finish`); an item in `foodHealList` (default `minecraft:golden_apple`) resets the down count.
  - Instant death: `someInstantKills` default true. The damage types in `Incapacitated.instantKillDamageSourcesMessageID` (matched by `contains` on the message id) kill outright: `bleedout`, `fell_out_of_world`, `lava`, `wither`, `outOfWorld`.
  - Commands: `/incap die` (`KillPlayer`), `/incap get`, `/incap set`, and an `incapacitated` alias set; `/incap` dev mode.
- What it does not do (Measured by reading the jar and the source; no key, mixin, packet hook or input event for these):
  - It does not stop shooting, melee or item use. The jar references no class of TaCZ, Superb Warfare or LR Tactical, no `InputEvent`, no `KeyMapping`, no shoot packet, and no Mixin (grep of the jar: 0 hits for `tacz`, `superbwarfare`, `InputEvent`, `KeyMapping`, `ClientMessagePlayerShoot`, `GunFire`, `Shoot`; `spongepowered` 0 files). So a downed player can fire these guns (inference from the absence of any hook; the gun code was not run).
  - It does not block mob damage by default (`merciful` false). It has no "mobs ignore downed players" option in the 1.20.1 jar: the 17 `CommonConfig` keys are the list above and `ClientConfig` has one key, `lastDownDesaturate` (default false).
  - It does not give up by a key or a jump: `giveUpJumpCount()` has no call site in the 1.20.1 code (Measured: grep of the source), and the jump counter is read only in dev mode (`ForgeEvents` line 158, `getJumpCount() == 2`).
  - It does not check `MinecraftServer.isSingleplayer()` (grep of the jar: 0 hits), so singleplayer and LAN work as on a server.
  - It does not reference PlayerRevive, Maid Useful Task or Combined Arms (grep: 0 hits).
- Where the description and the source disagree: the Modrinth text (read in part) describes the current 1.21.1 line, including options that the 1.20.1 jar does not have (see Issues: #12 and #21). The 1.20.1 jar's own `mods.toml` description says only "revived a small handful of times by other players before dying", which matches the source.
- How the maid case works: the revive loop only sees `Player` objects (`getEntitiesOfClass(Player.class, ...)`). Touhou Little Maid's `EntityMaid` extends `TamableAnimal` and is not a `Player` (Measured: `javap` of the jar in `work/jars`). So a maid cannot revive a player downed by Incapacitated.

## 5. Defaults

Defaults in `config/` (COMMON type, `ConfigHelper.register(ModConfig.Type.COMMON, CommonConfig::new)`; the file name is not read in the game, Forge's usual name would be `incapacitated-common.toml`, inference):

| Key | Default | What it does |
|---|---|---|
| `merciful` | false | downed player takes no damage (except bleedout) |
| `hunter` | false | a kill by a player revives a downed player only for non-player kills (inverse wording in the source: a non-player kill by a downed player's killer) |
| `slow` | false | slowness effect while downed |
| `weakened` | false | weakness effect while downed |
| `regenerating` | false | being restful gives another down |
| `unlimitedDowns` | false | no down count |
| `downLogging` | false | death on log out while downed |
| `reviveMessage` | true | chat message on revive |
| `foodReviveList` | `minecraft:enchanted_golden_apple` | revives at once |
| `foodHealList` | `minecraft:golden_apple` | resets the down count |
| `downTicks` | 2000 (min 20) | ticks downed before death |
| `reviveTicks` | 150 (min 5) | ticks of crouch revive |
| `downCounter` | 3 (min 1) | downs before the next one is fatal |
| `glowingWhileDowned` | true | glow effect while downed |
| `someInstantKills` | true | lava, void, wither and bleedout kill outright |
| `globalIncapMessage`, `globalReviveMessage` | true | chat messages to all players |

`ClientConfig` (CLIENT): `lastDownDesaturate` false.

Is the main feature on by default: yes. The downing and the crouch revive run without any setting (read from the source).

Key bindings: none. The jar registers no `KeyMapping` (Measured: no `KeyMapping` reference). So no default key to check against the key rule in `.claude/refs/notes.md`. The commands are typed, not bound.

## 6. Dependencies and side

- Required by `mods.toml`: `forge` `[45,)` (mandatory) and `minecraft` `[1.19.4,)` (mandatory). Forge 47.4.28 installed and in range; Minecraft 1.20.1 in range.
- Modrinth dependencies of the 1.20.1 Forge file: none (Measured: API `dependencies` empty).
- Optional dependencies: none.
- So nothing needs to be installed beside it.
- Side: both. The jar has no `clientSideOnly` and no `displayTest` change (Measured: `mods.toml`). Modrinth lists `client_side` required and `server_side` required (Measured). The one client part is `ClientConfig`. Set `side = "both"` in the metafile (packwiz's value is not read, inference: it follows Modrinth's `client_and_server`).

## 7. Conflicts with the installed mods

- Same function, installed: PlayerRevive 2.0.31 (`playerrevive`), which Incapacitated would replace. Both act on the player's death and on the bleeding or downed state: installed together, both would try to take the same death (inference; not run). Do not run both.
- Options the installed mods already ship that do the same: PlayerRevive's `bleedInSingleplayer` (`config/playerrevive.json`, `true`, `.claude/refs/settings.md`) makes solo players bleed. Incapacitated has no singleplayer switch (its `isSingleplayer` count is 0), so it works in a solo world at its defaults.
- Mixin scan: the jar has no Mixin config and no Mixin class (0 hits for `spongepowered`), so `mixin_scan.py` gives 0 rows (`cand-mixins.tsv`, header only). The index `installed-mixins.tsv` holds rows of 151 jars with Mixins (of the 196 installed jars). `mixin_overlap.py` against that index: 0 candidate rows, so 0 hard conflicts (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite`) with the 151 jars. The overlap is nothing, not "none found after a check": there is no Mixin to compare.
- Class and event overlap (not Mixin): the jar hooks only Forge events (`LivingHurtEvent`, `LivingDeathEvent`, `TickEvent.PlayerTickEvent`, `PlayerWakeUpEvent`, `LivingEntityUseItemEvent.Finish`, `EntityJoinLevelEvent`, `PlayerEvent.Clone`, `PlayerLoggedOutEvent`, `AttachCapabilitiesEvent<Entity>`, `RegisterCommandsEvent`). It does not cancel any input or any gun packet.
- Forced pose and crawl mods: Incapacitated sets `Pose.SWIMMING` on every tick while downed (only when no forced pose is set). TaCZ 1.2.0-hotfix has its own crawl (`com/tacz/guns/entity/shooter/LivingEntityCrawl`, `tickCrawling` reads `getForcedPose() == SWIMMING`, and `LocalPlayerCrawl` on the client). Whether TaCZ's shooting checks its crawl state was not traced (`ClientMessagePlayerShoot` has no `crawl` reference; `ShooterDataHolder` and `LocalPlayerMixin` do read `isCrawling`). Notes: ParCool's crawl does not start while a forced pose is set (`.claude/refs/notes.md`, Key Binding section); so the pack's ParCool crawl on Tab does nothing while a player is downed (inference from that note).
- First Aid (installed as `marbledsfirstaid`, `medical-remedies`): Incapacitated has an open-or-closed issue #13 "Add First Aid compat" and closed #20 "First Aid compat" on the tracker; the 1.20.1 jar has no reference to First Aid (0 hits). Not run together.
- Maid Useful Task 1.4.2 (`maid-useful-task`): its revive task (`studio/fantasyit/maid_useful_task/behavior/PlayerReviveBehavior`, `compat/PlayerRevive`) uses PlayerRevive's API. With Incapacitated, the maid cannot revive (see Function) and the task would find no bleeding player (inference: the task was not run). PlayerRevive would be gone, so `maid-useful-task` would still load (its PlayerRevive compat class is a separate class; it was not checked whether it fails at load without PlayerRevive).
- Combined Arms `tacz_sewv` 0.1.8: its PlayerRevive Mixin config `tacz_sewv.playerrevive.mixins.json` is `required: false` and gated by `PlayerReviveMixinPlugin` (Measured: the json and the plugin name). Its revive goal `PlayerReviveGoal` and `PlayerReviveCompat` target PlayerRevive. With Incapacitated, no PlayerRevive class is present: its revive is inactive (inference).

## 8. Issues

Source: the GitHub issue list (WebFetch of https://github.com/CartoonishVillain/Incapacitated/issues, read through a summary; the summary gave titles and dates, not the discussions). Line of each issue not read from the issue body. The 1.20.1 Forge jar is the 2023 line; most issues are for the 1.21 line.

- Compatibility:
  - #10 "Incompatibility with GoProne" (closed, 2023-07-15). The 1.20.1 era; GoProne is a prone mod, the same pose system as the forced `SWIMMING` pose.
  - #20 "First Aid compat" (closed, 2024-10-12) and #13 "Add First Aid compat" (open, conditionally planned, 2024-03-16).
  - #34 "ClassCastException crash with SA Planting (FakePlayer)" (closed, 2026-04-11): 1.21 line (inference from the date and the fix commit `9117174`).
- Conflicting: none about guns, TaCZ or Superb Warfare in the list (the WebFetch summary flagged none).
- Bugs:
  - #29 "Missing class in mod causing crashes" (open, 2025-07-10, label "Suspected System Issue"): line not stated.
  - #11 "/incap die crashes game on respawn" (closed, 2023-08-12): 1.20.1-era.
  - #16 "Crash when in third person" (closed, 2024-07-28).
  - #23 "[1.20.1 Fabric] Elytra flight while incapacitated" and #22 "[1.20.1 Fabric] Running out of downed time breaks armor" (both closed, 2024-10-27): Fabric line, not Forge.
  - #24 "1.21.1: Down time always 99 seconds" (closed, 2025-01-04): 1.21 line.
- Heavy: none in the list.
- Complicated: #19 "Two config files" (closed) and #33 "Suggestion: 4 New Configs" (open): the config layout is being changed on the 1.21 line (inference).
- Game balance:
  - #21 "Too easy to exploit; need a way to disable attacking monsters" (closed, 2024-10-27). The author's fix (`a2e2641`, "Add in config to disable all player damage while incapacitated. Fixes #21") is in the 2024 history, not the 1.20.1 jar: the 1.20.1 jar has only `merciful`, default false.
  - #12 "Make mobs ignore downed players (option)" (closed, 2025-08-24, "In Next Release"): not in the 1.20.1 jar (no such key).
  - #27 "Configuring mob kills for Hunter" (closed, 2025-08-24, "Planned").

Issues that matter for this question: no issue reports that a downed player can still shoot guns or that mobs keep attacking a downed player as a bug. The jar's behaviour is that mobs do attack, by design (`merciful` false).

## 9. Checks

`Func` ✓ (jar and source at `214f911`, read by bytecode and source), `Future` ✓ (Modrinth, CurseForge, GitHub; 1.20.1 Forge line stopped 2023-07-15), `DL` MR+CF ✓ (2026-12-06), `Build` ✓ (jar `mods.toml`, hash matches Modrinth, Forge 1.20.1 only), `Conf` ✓ (0 Mixin rows in the jar; 0 hard conflicts against the 151 installed jars with Mixins, of 196 installed).

## 10. Not checked

- The game: nothing was run (no client, no server, no singleplayer, no maid). All behaviour is from the source and the jar.
- Gun firing while downed: not run; the absence of hooks is the basis (see Function). TaCZ's shooting path for its crawl state (`ShooterDataHolder`, `LocalPlayerMixin`) was not traced; Superb Warfare and LR Tactical shooting paths were not read.
- Maid Useful Task and Combined Arms behaviour with Incapacitated: inference from the classes, not run.
- The `accesstransformer.cfg` line (`public net.minecraft.resources.ResourceKey f_135777_`): the field name is not mapped, so it was not read.
- The downloaded Modrinth Fabric and NeoForge files, and the 1.21 source: not relevant to the Forge 1.20.1 jar, not read.
- The issue bodies and comment threads: only titles, dates and labels (WebFetch summary).
- The Modrinth page body (read in part): the current line's features.
- Forge's config file name for COMMON type: not checked in a run.
- Whether packwiz's `side` for this project would be `both` (inference from Modrinth's `client_and_server`).
- No new jar was downloaded into the pack or the installed folder; nothing was added or changed in `modpacks/`.
