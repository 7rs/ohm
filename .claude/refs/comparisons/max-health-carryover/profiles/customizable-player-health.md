# Profile: Customizable Player Health (customizable-player-health)

Topic: max-health-carryover. Written by mod-profiler, 2026-12-06. Facts only; no ranking.

Stopper: none. The jar loads on Forge 1.20.1 (Measured by reading `mods.toml`).

Answer to the question (End exit, `PlayerEvent.Clone` with `wasDeath == false`): this mod does NOT set the base value on the End-exit clone. Its respawn handler returns at once when `PlayerRespawnEvent.isEndConquered()` is true (Measured by reading the bytecode of `PlayerHealthEvents.onPlayerRespawn`). It also has no `PlayerEvent.Clone` handler. So after an End exit the player gets the vanilla base (20) and the mod writes nothing, and it does not restore the Heart Crystals or Healing Pretty Good hearts. It also does not replace them there.

It is a base-value writer on death (respawn) and on every login. It would replace the installed Heart Crystals base in those two cases, not sit beside it (Measured by reading; see section 7).

## 1. Identity

- Name: Customizable Player Health. Slug: `customizable-player-health`. Kind: mod (Forge, one class package `io.github.Noah4038.customizable_player_health`, modId `customizable_player_health`).
- Modrinth: https://modrinth.com/mod/customizable-player-health (project id `LJHsobz3`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/customizable-player-health.
- Author: Noah6116 (Modrinth account created 2025-11-05; Claimed from the API).
- Repository: none linked on Modrinth or CurseForge (Measured: API `source_url` null; WebFetch of both pages found no link). A GitHub search for the mod name found only unrelated repositories. Not published as far as checked.
- Official site, wiki, issue tracker, Discord: none linked (Measured by WebFetch; the Modrinth footer links belong to Modrinth).

## 2. Release

- Newest 1.20.1 Forge file: version `1.20.1-1.0.0`, file `customizable_player_health-1.20.1-1.0.0.jar`, published 2025-11-10T22:41:26Z, release type `release`, the only version of the project (Measured: Modrinth version API; CurseForge shows the same file, dated Nov 10, 2025, marked "Latest release").
- Hashes (Measured: downloaded to `<work dir>/cand/customizable-player-health/cpH.jar`, 6,828 bytes): sha1 `367875a858f8605e175b99e038840605766eb9f5` (equal to the Modrinth API value); sha512 `8a44d5eff03e4b39d12c7d8b5963c35f8b35432221ade3f4fcd10e22905d0624b77dd7113e880e1a05d322c71c0a956c1081433a49d28d4623c16335cfbadc58` (Modrinth API).
- Loader and range (Measured by reading `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, Forge `[47,)` mandatory, Minecraft `[1.20.1,1.21)` mandatory. Forge 47.4.28 is in range. Not run.
- Jar contents: `META-INF/mods.toml`, `MANIFEST.MF`, `pack.mcmeta` (`pack_format` 15), `Config.class`, `Customizable_player_health.class`, `PlayerHealthEvents.class`. No Mixin class, no `mixins.json`, no access transformer, no bundled library.
- Version in `mods.toml`: `1.20.1-1.0.0`. Licence: MIT (Measured in `mods.toml` and Modrinth).

## 3. Downloads and future

- Downloads: Modrinth project 2,007 and the version file 2,007 (API, read 2026-12-06). CurseForge 3,323 total downloads (WebFetch, read 2026-12-06). Followers on Modrinth: 2.
- Last release: 2025-11-10 (the only version, "Initial release"). Modrinth page says "Updated 12 months ago".
- Last commit: not applicable (no repository found).
- Open and recent issues: no issue tracker linked, so none to read. Modrinth comments and CurseForge comments were not read (not checked).
- Author's stated direction: none found beyond the description (Claimed). No roadmap, no changelog beyond "Initial release".

## 4. Function

- Purpose (Claimed, Modrinth and CurseForge): "lets you easily change the player's default max health using a config file", "a server-side mod", "a simple mod to change the player's default max health via a config file".
- What the code does (Measured by reading `PlayerHealthEvents`, `Config`, the bytecode of the Forge 47.4.28 event classes, read from the Forge sources jar):
  - One config value, `defaultMaxHealth` (double, default 20.0, range 1.0 to Double.MAX_VALUE), in the COMMON config (file `config/customizable_player_health-common.toml`, created by the mod at first load; comment "The default max health of a player.").
  - `onPlayerLoggedIn` (`PlayerLoggedInEvent`, FORGE bus, server side only; returns on client): (a) sets the base value of the `MAX_HEALTH` attribute to the config value, unconditionally, on every login (`AttributeInstance.setBaseValue`); (b) reads the tag `CustomHPMod.LastAppliedMaxHealth` from the player's persistent data (a double, -1 when absent); (c) only if that tag differs from the config value, calls `setHealth(config)` and stores the config value in the tag.
  - `onPlayerRespawn` (`PlayerRespawnEvent`): returns when `isEndConquered()` is true; otherwise (server side) sets the `MAX_HEALTH` base to the config value and calls `setHealth(config)`, unconditionally. It does not read or write the tag.
  - It writes only the base value and the current health. It does not touch modifiers, Curios, a UUID, a name, or any attribute other than `MAX_HEALTH`. No `Clone` handler, no `PlayerChangedDimension`, no `PlayerRespawn` on the End exit.
  - Storage: the player's persistent data (Forge `ForgeData`, one double, key `CustomHPMod.LastAppliedMaxHealth`). Not keyed by UUID or name; it lives on the player entity's NBT. Whether Forge copies persistent data on a clone was not checked (the Forge sources jar has no `Player` or `ServerPlayer` class).
- What it does not do: no carry-over of a raised value at death or at the End exit; no per-world or per-player value; no modifier; no Curios; no hardcore logic; no GUI; no command; no client code.
- Category: utility (Modrinth `categories: ["utility"]`).
- Description vs source: the listing says the mod changes "the player's default max health". The code writes the base at every login and every death respawn, and sets the current health to the config value when the config value changes. The listing does not say that a raised base (by another mod) is overwritten on each login (Measured by reading; the listing is Claimed).

## 5. Defaults

- `defaultMaxHealth` = 20.0 (Measured by reading `Config`). At the default, the mod writes base 20 on every login and every death respawn, which is the vanilla value. So at the defaults the main feature (the config value) is on; the value itself is the vanilla one.
- Config file: `config/customizable_player_health-common.toml` (file name from the Forge convention `<modid>-common.toml` and the WebFetch of the CurseForge description; created at first load, not shipped by the pack).
- Default key bindings: none (no key mapping in the jar). No key rule applies.
- The pack ships no config for this mod (grep of `modpacks/ohm/config/` and `defaultconfigs/`: no match).

## 6. Dependencies and side

- Required mods: none other than Forge `[47,)` and Minecraft `[1.20.1,1.21)`. Modrinth dependency list empty; `mods.toml` lists only `forge` and `minecraft` (both mandatory). Forge and Minecraft are installed in the pack; Forge 47.4.28 is in range.
- Side (Measured by reading the jar): both handlers return on the client (`isClientSide()` check), and there is no client-only class, so the jar loads on a client but does nothing there. Modrinth: `client_side` unsupported, `server_side` required, environment `server_only`. `mods.toml` has no `displayTest` line, so Forge's default (`MATCH_VERSION`) applies to the server list (inference from the Forge default, not run). The metafile side for this jar would be `server` by the platform's environment; the project rule for a server-only effect is a question for the researcher (the jar itself loads on both).
- Installed mods it would need beside: none. Installed mods that the mod touches: the `MAX_HEALTH` attribute (see section 7).

## 7. Conflicts with the installed mods

Same function: none installed. Options the installed mods already ship: not applicable (this mod's only option is the base value).

Mixin scan (Measured): `mixin_scan.py` on the jar gave 0 rows (no Mixin). `mixin_overlap.py` against `<work dir>/installed-mixins.tsv` gave 0 hard conflicts (no Redirect, no ModifyConstant, no Overwrite). The index holds 151 jars with Mixins (11,274 rows); the index is over 195 installed jars. Overlap output: `<work dir>/cand/customizable-player-health/overlap.md` (empty table).

Code-level conflicts (no Mixin; Measured by reading the bytecode of this jar and the installed jars' constant pools):
- Heart Crystals (`heart-crystals`, 1.0.0): its jar references `PlayerEvent$Clone` (`HeartCrystalsForge$ForgeEvents`) and `MAX_HEALTH` / `setBaseValue` (`HeartCrystalsCommon`, `HeartCrystalItem`). It does not reference `PlayerLoggedIn` or `PlayerRespawnEvent`. So:
  - Death: this mod's respawn handler writes the base (config value, 20 by default) and the health unconditionally. Heart Crystals restores its base on Clone (death). The order of the two was not read (the Forge `PlayerList` call site is not in the sources jar); if the Clone runs first, this mod's write is the last base write on death, so it replaces Heart Crystals' base after a death. Inference on the order.
  - Login: this mod's login handler sets the base to the config value on every login, after the player's data is loaded. Heart Crystals has no login handler, so its base stays at the config value until its next write (crystal use or death). Measured by reading the constant pools; the consequence is inference.
  - End exit: this mod writes nothing, so Heart Crystals is neither restored nor replaced there (Measured).
- Healing Pretty Good (`healing-pretty-good`, 1.5.3): references `PlayerEvent$Clone` (`HealPGoodRespawnEvent`) and `MAX_HEALTH` (`PlayerMixin`, `HealPGoodAdvancements`); it writes modifiers and two counters. This mod writes the base only, so it does not touch its modifiers. It has no login or respawn-event handler beyond Clone. On a death, the base written here comes on top of its modifiers. On an End exit, this mod does nothing (Measured).
- Terramity (`terramity`, 0.9.8): its equip procedures write the `MAX_HEALTH` base (`m_22100_` in 79 classes, the rings and baubles) and it has a `PlayerLoggedIn` handler in three classes plus `PlayerChangedDimension`. The order between its login handler and this mod's login write was not checked. A worn ring's bonus on a login is therefore not settled here (the open check of `.claude/refs/notes.md:376`, not resolved by this profile).
- Curios (`curios`, 5.14.1): `PlayerLoggedIn` and `PlayerEvent$Clone` in `CuriosEventHandler`; its behaviour was not read.
- PlayerRevive (`playerrevive`, 2.0.31): references `LivingDeath`, `setHealth` and its own classes; no `PlayerRespawnEvent`, no `Clone`, no `PlayerLoggedIn` (Measured, constant pools). The revive flow was not read in depth. A real death still runs this mod's respawn write.
- AttributeFix (`attributefix`, 21.0.5): references `MAX_HEALTH` only in `AttributeConfig` (the cap); no event handler. No conflict found in the constant pool (Measured).

Shared-state note: the player's persistent data key `CustomHPMod.LastAppliedMaxHealth` is in no installed jar (Measured: a search of the class files of all 195 installed jars for the string).

## 8. Issues

- Issue tracker: none linked; no issues read (not checked).
- Negative points that the code shows (Measured by reading, not reports):
  - Compatibility: it writes the base on every login and every death respawn. Any other base writer (Heart Crystals, Simple Life Crystals, Vital XP, the Terramity rings) is overwritten at those points. This is the reason the pack's notes forbid a second base writer beside Heart Crystals (`.claude/refs/notes.md:384`).
  - Bugs: none found by reading. Note: the first login after the mod is installed resets the base to the config value even when the player had a higher base from another mod.
  - Conflicting: see section 7 (Heart Crystals, Terramity, Healing Pretty Good).
  - Heavy, complicated, game balance: not applicable (one attribute write per event; the balance effect is the one above).
- Listing vs code: the listing does not disclose the every-login base write (Claimed vs Measured).

## 9. Checks

`Func` ✓ (jar read, bytecode of all three classes and the Forge event javadoc) · `Future` ~ (no repository, no issue tracker, one release 2025-11-10, "updated 12 months ago") · `DL` MR+CF ✓ (Modrinth 2,007, CurseForge 3,323, read 2026-12-06) · `Build` ✓ (Forge 1.20.1 `mods.toml` `[47,)`, MC `[1.20.1,1.21)`, sha1 matched the API, no dependency; not run) · `Conf` ✓ (195 installed jars; Mixin index 151 Mixin jars; 0 hard conflicts; code-level conflicts read by hand in section 7).

## 10. Not checked

- Not run: no game, no server, no first login or respawn observed. The answers are from the bytecode.
- The Forge `PlayerList.respawn` call site (the `endConquered` argument for the End exit) is in the Forge-patched Minecraft classes, not in the Forge sources jar (`forge-1.20.1-47.4.28-sources.jar`, read from `maven.minecraftforge.net`). The End-exit answer relies on the Forge javadoc of `PlayerRespawnEvent.isEndConquered()` ("did this respawn come from the player conquering the end") and on the brief's statement that the End exit calls `respawn(player, true)`.
- Order of the event handlers (this mod, Heart Crystals, Terramity, Curios) on death and login: not measured.
- Whether Forge copies the persistent data on a clone (not checked).
- Installed PlayerRevive's revive flow: only its constant pool was read.
- Terramity and Curios login and respawn code: not read beyond the constant-pool references (records `.claude/refs/notes.md:376`).
- Comments on Modrinth and CurseForge, and the CurseForge file list beyond the one file: not read.
- The mod's listed "server required" with `displayTest` default: a Forge default, not run.
- The "Forge tag" on the server: `loaderVersion` as read; the Forge 47.4.28 `[47,)` range was not run.
