# Profile: BetterHP (C1, slug `betterhp`)

Topic: hp-display. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar `cand/betterhp/better_hp-8.2.1-1.20.1-forge.jar`, extracted `betterhp-x/`, Mixin scan `betterhp-scan/`). Read date for all counts and dates: 2026-12-06.

Loads on Forge 1.20.1: yes (Measured by reading: `mods.toml` of the jar has `loaderVersion = "[47,)"` and `minecraft [1.20.1,1.21)`, and the Modrinth file hash matches the jar).

## 1. Identity

- Name: BetterHP (`displayName = "Better HP"`, modId `better_hp`). Author: BanditBytes / Bandit-Bytes (`mods.toml`, Modrinth team).
- Slug: `betterhp`. Kind: mod (client-only HUD).
- Modrinth: https://modrinth.com/mod/betterhp (project id `xfGXfoxY`). Modrinth `client_side` required, `server_side` unsupported (Measured, Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/better-hp (project 1076521 per web search; page read by WebFetch 2026-12-06).
- Repository: https://github.com/Bandit-bytes/betterHP (public page; default branch `master`; the README says each Minecraft version and loader lives on its own branch). The GitHub API is refused for this session (HTTP 403, `gh api` says access to the repository is not enabled).
- Official site and wiki: none found. Modrinth `wiki_url` and `discord_url` are null. The Modrinth body links a Discord of the author and a partner studio (Claimed, not a wiki). The sidebar of the GitHub page is the only documentation (README in the repository, not read through the API).

## 2. Release

- Newest 1.20.1 Forge file (Modrinth API, version `6ZUXRyst`): version `8.2.1-1.20.1-forge`, file `better_hp-8.2.1-1.20.1-forge.jar`, 57,982 bytes, published 2026-11-15T16:29:34Z, release type `release`.
- Hashes (Measured, the jar was downloaded and the hash computed here): sha1 `68f2d43fd77cfa32935a5c56542d6cf00bdc041a` (matches Modrinth), sha512 `9c5b7d1409cfde75c3d34fcf590f1818d5b51ad3740aed9e2bd6ea0b6c8457c783b467d59d51068b8cf95e77ebd22e4ae8d0c73833c4fb8c20d18e266f4c49c5` (matches Modrinth).
- Previous 1.20.1 Forge file: `8.2.0-1.20.1-forge`, 2026-11-12, release. Earlier 1.20.1 Forge files: 8.0.0 (2025-03-30), 7.5.2, 7.5.1, 7.5.0, 7.0.0, 6.0.0, 5.x (2024).
- Loader and range from the jar (Measured by reading `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `forge` mandatory `[47,)`, `minecraft` mandatory `[1.20.1,1.21)`. Forge only: no `fabric.mod.json`, no `neoforge.mods.toml`. The Modrinth listing tags 1.20.1 Forge only for this file.
- `pack.mcmeta` `pack_format` 15 (a resource pack part of the jar, Measured by reading).
- The jar manifest timestamp is 2026-11-15T11:23:42-0500 (Measured by reading).

## 3. Downloads and future

- Downloads: Modrinth 120,872 (project total, 2026-12-06). CurseForge 1,440,395 (WebFetch of the page, 2026-12-06; the header shows "1.4M"). Both are project totals across all loaders and versions, so they do not show the 1.20.1 Forge share.
- Modrinth dates: published 2024-08-17; updated 2026-11-15. The 1.20.1 Forge history has a gap: 8.0.0 on 2025-03-30, then 8.2.0 on 2026-11-12 (Measured, Modrinth API). Modrinth followers 117.
- Last release (Forge 1.20.1): 2026-11-15 (8.2.1). CurseForge's Main File is a NeoForge 1.21.1 file (2.3.1) of the same date (WebFetch).
- Last commit: not read. The GitHub API was refused (403). WebFetch of the repository page shows 24 commits, 1 star, 3 forks, no release listed, and no commit date (Measured by WebFetch, a rendered page, not the API).
- Open and recent issues: the WebFetch read of https://github.com/Bandit-bytes/betterHP/issues shows no issues (no results). Not checked through the API. Modrinth's issues link goes to the same repository.
- Direction: the README and the Modrinth body state the supported versions and compat (Claimed). No roadmap or planned features are on the page (WebFetch summary of the repository page; Claimed, not read in the README file itself).
- Modrinth body: "Fully configurable" and "Edit it in-game (NeoForge config screen, or Mod Menu on Fabric)" (Claimed). For Forge 1.20.1 the jar has no config screen handler: no `ExtensionPoint`/`ConfigScreenHandler` reference (Measured by grep of the classes, 0 hits). So on this Forge build the settings are edited in the file `config/better_hp-client.toml`, which the Modrinth FAQ names (Claimed; the file name follows from the CLIENT config type, inference).

## 4. Function

- What it is for (Claimed, Modrinth body and `mods.toml` description): a client HUD that shows health, hunger, armour and more as numbers and icons, replacing the vanilla rows.
- What it does (Measured by reading the bytecode of `client/HudOverlay`, `client/ClientEvents`, `config/BetterHPConfig$Client`):
  - It registers one Forge overlay: `RegisterGuiOverlaysEvent.registerAbove(VanillaGuiOverlay.AIR_LEVEL, "hud", HudOverlay)` (ModBus, `ClientEvents$ModBus.registerOverlays`).
  - It cancels the vanilla overlays on the Forge bus: `RenderGuiOverlayEvent.Pre.setCanceled(true)` for `PLAYER_HEALTH`, `FOOD_LEVEL`, `ARMOR_LEVEL`, `AIR_LEVEL`, `MOUNT_HEALTH` and for `irons_spellbooks:mana_overlay` (`ClientEvents$ForgeBus.onOverlayPre` and `shouldHide`). Each is hidden only when its `show…` option is off (the defaults are off for the vanilla bars).
  - It draws the health as a text `current/max` (format `%.1f/%.1f` when `showDecimalHealth` is on, which is the default; otherwise a whole-number `%d/%d` from `Mth.floor`), with one heart icon (`health_icon.png`, hardcore, poisoned, withered, frozen variants), absorption as `+N`, armour and toughness as numbers and icons, hunger as `N/20` with saturation `+N`, oxygen as a number and icon, mount health as a number and icon.
  - The HUD is wrapped in `RenderSystem` and a try/catch that logs `Better HP: error while rendering the HUD` once (Measured by reading).
- Does the number show the player's health: yes, current and max, as text (Measured by reading). Format: `current/max`, one decimal by default. Where: at `healthDisplayX` (default -85) and `healthDisplayY` (default 43) relative to the overlay anchor (Measured by reading the config defaults). Config: `showNumericHealth` (default true), `showDecimalHealth` (default true), `healthTextOffset` (default 25), `healthColor` (default 0xFF5555), `showHealthOutline` (default false), `enableDynamicHealthColor` (default true).
- Hundreds and 1000+ HP: the health display is a text string, and no code path in `HudOverlay.renderHud` limits the number or the width (Measured by reading: no clamp, no row logic). At 1160 HP the text is `1160.0/1160.0` (inference from the format). At 1,000,000 max (AttributeFix's cap) the text is about 19 characters. The text width is not clamped in the code, so a very long string can run into the other HUD elements. Not tested in game (inference).
- Compress or replace the heart rows: it replaces them. There is no heart row to compress: the vanilla hearts are cancelled (`showVanillaHearts` off), and the number and one icon are drawn in their place (Measured by reading). The absorption hearts are drawn as the text `+N` after the health text (`showAbsorptionText` on). The vanilla absorption is not drawn as a heart row.
- What it does not do (Measured by reading): no boss bar, no entity or mob health, no nametag, no tab list, no camera, no key binding, no server code (the `BetterHP` mod class only registers the client config, `ModLoadingContext.registerConfig(CLIENT, …)`).
- Where the description and the source disagree: the Modrinth body says that "Mod Menu on Fabric" and "NeoForge config screen" are the in-game editors; the Forge 1.20.1 jar has no config screen (see section 3). The body says health and armour above 20 "display correctly and stay in sync": the source shows numbers without any cap, consistent with this (Measured by reading). Not checked in game.
- Category: client HUD replacement (text and icons), not a compression mod.
- How it works: a Forge client overlay (no Mixin). The HUD reads `Player.getHealth()`, `getMaxHealth()`, `getAbsorptionAmount()`, `getFoodData()` and the status effects (`POISON`, `WITHER`, `isFullyFrozen`) (Measured by reading the bytecode).

## 5. Defaults

- Main feature on by default: yes. The numeric HUD is on and the vanilla hearts, armour, hunger, oxygen and mount bars are off (Measured by reading `BetterHPConfig$Client` defaults and `shouldHide`).
- Defaults that matter here (Measured by reading the `define` calls):
  - `showVanillaHearts` false (the vanilla hearts are hidden), `showNumericHealth` true, `showDecimalHealth` true, `showHealthIcon` true.
  - `showVanillaArmor` false, `showArmorIcon` true, `showToughnessIcon` true.
  - `showVanillaHunger` false, `showNumericHunger` true, `showHungerIcon` true, `showSaturationText` true, `hideSaturationIfVanillaHunger` true.
  - `showVanillaOxygen` false, `showNumericOxygen` true, `showOxygenIcon` true.
  - `showVanillaMountHealth` false, `showMountIcon` true.
  - `showAbsorptionText` true, `absorptionFollowHealthWidth` true, `absorptionOffsetX` -18, `absorptionOffsetY` 0.
  - `enableIronsManaCompat` true, `hideIronsManaOverlay` true, `showMana` true, `showNumericMana` true, `showManaIcon` true.
  - `showStatusHealthIcons` true, `enableDynamicHealthColor` true, `showHealthOutline` false.
  - Compat switches for AppleSkin, Eidolon and LSO are on by default, and they are active only when the other mod is installed.
- Default key bindings: none. The jar has no `KeyMapping` class (Measured by grep, 0 hits), so there is no key to check against the key rule in `.claude/refs/notes.md`.
- Config file: `config/better_hp-client.toml` (Claimed in the Modrinth FAQ; the config type is `ModConfig.Type.CLIENT`, Measured by reading `BetterHP.<init>`). The config is created when the mod loads its client spec, which is before `Default Options` runs (inference: the CLAUDE.md rule for Chloride and Oculus). A pack file in `config/defaultoptions/extra/config/better_hp-client.toml` would probably be skipped, so such a file would go in `config/` (the pack rule), not checked in an instance.

## 6. Dependencies and side

- Required: `forge` `[47,)` (pack Forge 47.4.28, in range, Measured by reading `mods.toml` and `pack.toml` of the pack), `minecraft` `[1.20.1,1.21)` (pack 1.20.1, in range). No mod dependency is mandatory.
- Optional (Measured by reading `mods.toml`, `mandatory = false`, `ordering = "AFTER"`, side `CLIENT`):
  - `irons_spellbooks`: installed (`irons-spells-n-spellbooks/irons_spellbooks-1.20.1-3.16.4.jar`), so the compat is active. It draws Iron's mana in the BetterHP style and hides Iron's own mana overlay (`irons_spellbooks:mana_overlay`, registered in `OverlayRegistry` of the installed jar) while `enableIronsManaCompat` and `hideIronsManaOverlay` are on (defaults on). The Iron's XP bar and spell bars are not changed (Modrinth body, Claimed; the hide branch is Measured by reading).
  - `appleskin`: not installed, so the compat is inert. With it: the hunger and saturation a held food restores, and the health it regenerates (Modrinth body, Claimed; code branch measured).
  - `eidolon` (Eidolon: Repraised): not installed, so the compat is inert. With it: the health icon becomes an ice bottle and the number turns icy blue while Chilled, and the ethereal health is shown as a purple `+N` (config text and Modrinth body).
  - `legendarysurvivaloverhaul`: not installed, so the compat is inert. With it: thirst, body temperature and cold hunger icons, shield health and broken hearts (Modrinth body, Claimed; code classes `LsoCompat` present).
  - Cloth Config is not a BetterHP dependency (the candidate list said it was; it is a dependency of Better Health Indicator, not of this mod).
- Side: CLIENT (Measured by reading: the `side = "CLIENT"` on every dependency, `displayTest = "IGNORE_ALL_VERSION"`, and the comment "Client-side HUD mod: servers don't need it"). The Modrinth listing says `client_only`. For the pack the metafile must be `side = "client"`. Not for the server.

## 7. Conflicts with the installed mods

Mixin scan (the jar has no Mixin):
- BetterHP jar: no `mixins.json`, no `org/spongepowered` reference in any class (Measured by reading, grep 0 hits). `mixin_scan.py` gave 0 rows from this jar.
- `mixin_overlap.py` against `installed-mixins.tsv` (11,274 rows from 151 installed jars with Mixins; 195 installed jars in total): 0 candidate rows, so 0 hard conflicts (the same Redirect or ModifyConstant call, or an Overwrite on a hooked method).

Event overlap (not a Mixin, so the scan cannot see it; checked by reading the candidate and by constant presence in the 195 installed jars, Measured by reading):
- BetterHP cancels `VanillaGuiOverlay.PLAYER_HEALTH`, `FOOD_LEVEL`, `ARMOR_LEVEL`, `AIR_LEVEL`, `MOUNT_HEALTH` and `irons_spellbooks:mana_overlay` on the Forge bus when the matching option is off (defaults). A mod that hooks one of these elements with a Mixin on `ForgeGui` still runs unless the event is cancelled first. Inference: the Forge overlay loop skips the element's method when the event is cancelled, so an injection on `ForgeGui.renderArmor`, `renderAir`, `renderFood` or `renderHealthMount` (ImmediatelyFast, Index rows) does not run for the cancelled elements. This is a no-op for that mod, not a Mixin conflict (inference, not run in game).
- Installed jars that reference `PLAYER_HEALTH` by class constant (string presence only, the code was not read, so it is not known whether they cancel it): `balm-forge-1.20.1-7.3.44.jar` (`ForgeBalmClientEvents`), `goety-2.5.61.1.jar` (`ClientEvents`), `Immersive Vehicles-1.20.1-24.0.0.jar` (`InterfaceEventsEntityRendering`), `L_Enders_Cataclysm-3.31.jar` (`ClientEvent`), `PuzzlesLib-v8.1.36-1.20.1-Forge.jar` (`RenderGuiElementEvents`). Two cancels of the same event are not a hard conflict by the project rule, but the result depends on the order of the handlers (not measured).
- Gnetum (`gnetum-2.5.1+1.20.1-forge.jar`): index row `WrapOperation` on `ForgeGui.m_280421_` (the `render(GuiGraphics, float)` method), at the `IEventBus.post(Event)` call, calling `gnetum$render`. Gnetum keeps a GUI cache of the HUD. BetterHP's HUD is one overlay in that list. Whether Gnetum's cache captures the BetterHP text and what it shows with the hearts cancelled is not checked (inference: the cache follows the render, so it holds the BetterHP output). Gnetum's jar was not scanned again.
- Iron's Spells: BetterHP hides Iron's mana overlay by default (see section 6). This changes the installed mod's HUD on purpose: the mana value is drawn by BetterHP.
- Shoulder Surfing Reloaded (`HealthBarRendererMixin`, `RenderGuiOverlayEvent` references): BetterHP does not touch the camera or the entity health bar. The records entry `.claude/refs/notes.md:36` is about camera mods: not affected by BetterHP (inference from the class list).
- Installed mods with the same function (player HUD health): none. Jade (`EntityHealthProvider`, entity) and Shoulder Surfing (entity health bar) are not the player HUD (class names only, not read).
- Options the installed mods already ship that do the same: none for the player's HP number (the `config/` checks of `.claude/refs/comparisons/hp-display/candidates.md` found no HUD key). The vanilla heart row stays visible unless this mod is installed.

## 8. Issues

- Compatibility: none reported. Modrinth lists AppleSkin, Eidolon, LSO and Iron's Spells compat for Forge 1.20.1 (Claimed). Web search found no 1.20.1 bug report (WebSearch, 2026-12-06). Other Forge crash logs found by the search belong to other mods.
- Conflicting: none found by reading the jar (section 7). The Mixin scan is empty.
- Bugs: none listed in the GitHub issue page read (WebFetch, not the API). The author's changelog and the 8.2.0 to 8.2.1 difference are not read.
- Heavy: not measured. The HUD runs every frame with text and a few icons. The author says "no server performance impact" (Claimed; client-only).
- Complicated: many options (dozens of `define` keys, per-element X and Y and scale, per compat switch). The FAQ says the settings are in `config/better_hp-client.toml` (Claimed).
- Game balance: none. HUD only.
- Long text at 1000+ HP: not reported by anyone (no reports found). Not tested.
- Licence (a point for the researcher, not an issue listed by the author): All Rights Reserved (Modrinth licence `LicenseRef-All-Rights-Reserved`, the GitHub page "All Rights Reserved © Bandit-Bytes", `mods.toml` `license = "All Rights Reserved"`). The source is public on GitHub but grants no right to reuse it. The pack refers to the jar by its download URL; the jar is not copied into the repository.

## 9. Checks

`Func` ~ (source and jar read, not run in game; the text width at 1000+ HP not seen) · `Future` ~ (Modrinth dates yes; GitHub commits and API refused, the issue list read by WebFetch only) · `DL` MR+CF ✓ (MR 120,872; CF 1,440,395; both 2026-12-06) · `Build` ✓ (Forge 1.20.1 file read in the jar, `mods.toml` [47,) and [1.20.1,1.21), sha1 and sha512 match Modrinth) · `Conf` ✓ (0 hard conflicts; the Mixin index of 151 jars with Mixins, the candidate has no Mixin; event overlap checked by constant presence in 195 installed jars).

## 10. Not checked

- The game: no client launch, so the rendering, the position of the text, the colour and the width at 1000+ HP are not seen.
- The GitHub API (403 for every call), so the last commit date, the commit history, the open and closed issue counts and the README text are not read through the API. The repository page was read by WebFetch only.
- The CurseForge file list and comments (not read).
- The Gnetum cache path (its code was not read; only its Mixin row).
- The body of `IronsSpellbooksCompat.shouldHideIronsManaBar` (only its call site is read) and the precedence of `healthColor` against `enableDynamicHealthColor`.
- Whether the five installed mods that reference `PLAYER_HEALTH` cancel it (constant presence only).
- The first-launch behaviour of `config/better_hp-client.toml` under Default Options (no instance run).
- Modrinth comments and reviews (no public API for them).
