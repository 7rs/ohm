# Profile: Easy Bars (easy-bars, C8)

Topic: hp-display. Facts only; the comparison and any ranking belong to the `synth` run of `mod-researcher`.
Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/easy-bars/`, extracted in `x/easybars-1.1.0/`, source clone in `easy-bars/src/` at HEAD `281cb7f`, 2025-05-24).

Stopper: none. The jar is a Forge 1.20.1 build (`mods.toml` read: `javafml`, `[47,)`, `minecraft [1.20.1,1.21)`).

Short answer for the brief (Measured by reading the source and the bytecode, not run in game):
- It hides the vanilla heart stack and the armor, food and air rows while `enableMod` is on (default `true`), and draws its own 180 px bars at the hotbar. It does not compress the hearts; it replaces them. No hearts remain in that mode.
- The health number is a percentage by default (`showHealthAsPercentage = true`). The number `current/max` (`%.0f/%.0f`) appears only with `showHealthAsPercentage = false`. Health is rounded to whole numbers.
- Absorption (the yellow hearts) is not drawn by its code, and the vanilla health overlay that draws it is cancelled. With `enableMod` on, nothing in this mod shows absorption (inference from the code paths read; not run).
- No Mixin. It uses the Forge event `RenderGuiOverlayEvent.Pre`.

## 1. Identity

- Name: Easy Bars (`displayName="Easy Bars Mod"`, `modId="easybars"`, `version="1.1.0"`). Authors: `CHA_DATE` (`mods.toml`, Measured by reading); Modrinth team `GtFFoefx`.
- Slug: `easy-bars` (Modrinth slug). Kind: mod (client HUD).
- Modrinth: https://modrinth.com/mod/easy-bars (project id `ech1rEjl`), Measured (Modrinth API, 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/easy-bars (page read through WebFetch; the CurseForge API was not tried in this session).
- Repository: https://github.com/CHA1007/EASY-BARS (default branch `main`). Shallow clone done; GitHub API refused (HTTP 403).
- Official site and wikis: none. Modrinth `wiki_url`, `discord_url`, `issues_url` are null (Measured, Modrinth API). The Sites column is `-`.
- Modrinth categories: `decoration`, additional `game-mechanics`. Modrinth environment `client_only` (`client_side: required`, `server_side: unsupported`) (Measured, Modrinth API).

## 2. Release

- Newest Minecraft 1.20.1 Forge file on Modrinth (the only 1.20.1 Forge version besides 1.0.0): version `1.1.0`, file `easybars-1.1.0.jar`, 25,558 bytes, SHA-1 `966c31a26d2e6bfba25b9912807b3ac90f83e1f4` (the SHA-1 of the file read here matches the Modrinth hash), published 2025-05-24T08:19:36Z, release type `release` (Measured, Modrinth API and local hash).
- Earlier: `1.0.0` (`easybars-1.0.0.jar`, 2025-05-24T07:00:28Z, Modrinth) (Measured, Modrinth API).
- Loader and range as `mods.toml` reads in the jar (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`, dependencies `forge [47,)` mandatory and `minecraft [1.20.1,1.21)` mandatory. Forge 47.4.28 is in range.
- Jar contents (Measured, zip listing): `META-INF/MANIFEST.MF`, `META-INF/mods.toml`, 5 classes (`EasyBars`, `config/HudBarConfig`, `event/HealthBarEventHandler`, `event/HealthBarRenderer`, `util/TextRenderHelper`), `easybars.png`, `pack.mcmeta` (`pack_format` 15, a resource pack stub with no assets). No `*.mixins.json`, no `fabric.mod.json`, no `META-INF/jarjar`, no nested jars.
- `clientSideOnly` is not set in the jar's `mods.toml` (the line is commented out in the template text). Forge 47.3.25 introduced the key (in the 47.3 changelog of the Forge repository), so the jar does not declare its client-only status. Modrinth does.
- Mods.toml is generated from the source template (`${mod_version}`), so the jar and the source at HEAD agree on the version fields.

## 3. Downloads and future

- Downloads, Modrinth: 1,155 (API, 2026-12-06, project total, all versions) (Measured).
- Downloads, CurseForge: 1,326 (page, 2026-12-06, shown as "1.3K" on the page; the API was not used) (Claimed by the page).
- Last Modrinth release: 1.1.0 on 2025-05-24. Project `updated` field: 2025-05-24T08:19:36Z (Measured, Modrinth API). At 2026-12-06 that is about 18 months with no new file.
- Last commit: 2025-05-24 16:20:11 +0800, `281cb7f` "feat(mod): 添加氧气条显示功能并优化血条样式" (add air bar, polish health bar) (Measured, shallow clone of HEAD). The page shows 7 commits on `main`, the newest from 2025-05-24 (Claimed by the GitHub page via WebFetch; the commit count was not checked in the clone).
- Open issues: 0 on the issue page (Claimed, WebFetch; the GitHub API was not available). No pull request count was read.
- Direction stated by the author: none found. The README in the repository is the Forge MDK template text (`README.txt`, read through WebFetch: mapping names, build instructions), so the mod has no README of its own. The `changelog.txt` in the repository is the Forge 1.20.1 changelog, not the mod's (Measured by reading the clone).
- Modrinth description (Claimed): "A simple HUD display mod that provides clear health, armor, and hunger value indicators." and "A lightweight client-side HUD display mod that replaces and enhances the vanilla health, armor, and hunger value display interface. Provides clear value indicators and customization options without affecting game mechanics."
- Modrinth followers: 3 (Measured, Modrinth API).

## 4. Function

What it is for: a HUD replacement for the player's health, armor, hunger and air (breath) rows, with values next to the bars (Claimed by the description; confirmed by the code, Measured by reading).

What it does (Measured by reading the source at HEAD and the bytecode of the jar; they agree on the handler, the config defaults and the text formats):
- `HealthBarEventHandler` subscribes to `RenderGuiOverlayEvent.Pre` on the Forge bus (`@Mod.EventBusSubscriber(bus = FORGE)`). If `enableMod` is false, it returns and nothing changes (the vanilla rows are drawn).
- If `enableMod` is true, it cancels the Pre event for four vanilla overlays: `PLAYER_HEALTH`, `ARMOR_LEVEL`, `FOOD_LEVEL`, `AIR_LEVEL`. The cancel does not check `showHealthBar`, `showArmorBar` or the other show keys. So with `enableMod = true` the vanilla hearts are not drawn even if every `show*Bar` is false (Measured, source and bytecode).
- After the check, it calls `HealthBarRenderer.renderHealthBar` for every Pre event of every overlay, not only the four cancelled ones. The source has no overlay-type check before the draw (Measured, source line `HealthBarEventHandler.onRenderGuiOverlay` and bytecode offsets 111 to 119). So the bar is drawn once per overlay Pre event in a frame (about as many times as the HUD overlays Forge draws). The redraw is at the same coordinates, so the image should look the same, but it repeats work and the mod's position animation is updated on each call. Not run in game (inference from the code; not timed).
- The bar position: `x = screenWidth / 2 - 91`, `y = screenHeight - 40` (Measured, source), which is the hotbar's left edge and the row of the vanilla hearts.
- Bars: health (colour from the health fraction: green, gold and red), armor (value over 20 and toughness), hunger (food over 20), and air (only while under water). Total width 180 px split across the visible bars with an 8 px gap (`INVENTORY_WIDTH`, `HORIZONTAL_SPACING`, Measured, source). The health bar is `health / maxHealth` of the fill; the bar width does not grow with max health (Measured, source).
- Health text (Measured, source `HealthBarRenderer.renderHealthBar`):
  - `showHealthAsPercentage = true` (default): `String.format("%.0f%%", healthPercentage * 100)`, which is `health / maxHealth`, not the health. At full health it reads `100%`.
  - `showHealthAsPercentage = false`: `String.format("%.0f/%.0f", health, maxHealth)`. That is the current and max health, rounded to whole numbers with `%.0f` (for example 17.5 reads as `18`; the rounding mode of Java's `%.0f` is HALF_UP). No thousands separators.
  - The text is right-aligned to the left edge of the health bar, scaled by `healthTextScale` (default 1.0, range 0.5 to 2.0) and drawn with a shadow. The poison and wither states change the text colour (Measured, source).
- Armor text: `String.format("%.0f/%.0f", armor, armorToughness)` (Measured, source). Hunger text: percentage by default (`showHungerAsPercentage = true`).
- Absorption: the renderer reads `getHealth`, `getMaxHealth`, `getArmorValue`, the `ARMOR_TOUGHNESS` attribute, the food level, the air supply and the max air supply (Measured, bytecode). It does not read `getAbsorptionAmount`. With `enableMod` on, the vanilla health overlay that draws the yellow absorption hearts is cancelled, so absorption is not drawn by any path in this mod (inference: no other path was found in the mod; the other installed mods were not checked for it).
- At 1,160 max health: the bar is still 180 px wide and full at 100%; the text is `1160/1160` (or `100%`). No compression or stacking is needed because no hearts are drawn. Hundreds and 1000+ values are not limited by the code: the health and max values are floats, `%.0f` prints them in full. A max of 1,000,000 would print `1000000/1000000`, which is longer than the bar; the text is not clipped in the code (inference; the right-alignment puts it further left, over the other HUD). Not run.
- Entities, mobs, nametags and the tab list: not affected (no code for them; Measured, source has no entity renderer).
- It does not change game mechanics: no packet, no server class, no registry entry (Measured by reading the class list; the description's claim matches this).

What it does not do (Measured by reading):
- It does not draw the health as hearts or compress the heart rows. It removes them while `enableMod` is on.
- It does not show absorption, and it does not show a max-health number unless `showHealthAsPercentage = false`.
- It does not change the vanilla hearts when `enableMod` is false.
- No keys, no screen, no server side, no commands.

How it works: Forge overlay event only, one static handler and one static renderer. No Mixin, no access transformer, no network. Config through `ForgeConfigSpec` (see section 5).

Category (inference from the description): HUD, the pack's "graphics" side.

Where the description and the source disagree:
- The description says "replaces and enhances" the health, armor and hunger display. The code also replaces the air row (`AIR_LEVEL`), which the description does not list.
- Modrinth says "customization options"; the config has 28 keys for position, text and visibility (Measured, `HudBarConfig`).
- The licence: Modrinth says MIT; the repository `LICENSE.txt` is the Forge 1.20.1 licence text (the LGPL 2.1 text that Forge ships, read from the clone) and `mods.toml` says `license="All Rights Reserved"` (Measured). See section 7 and section 10.

## 5. Defaults

Config file: `config/hudbar-config.toml` (`ForgeConfigSpec` registered for `ModConfig.Type.COMMON` in `HudBarConfig.register`, Measured by reading the source and bytecode). The file is created by the mod when the game starts, not by Default Options (inference from the registration path; the first-launch log was not run).

Defaults, read from `HudBarConfig.java` (HEAD) and matched to the bytecode:
- `enableMod = true`
- `showHealthBar = true`, `showArmorBar = true`, `showHealthText = true`, `showArmorText = true`
- `showHealthAsPercentage = true` (default text is a percent, not the number)
- `showHungerAsPercentage = true`
- Position keys `healthBarXOffset`, `healthBarYOffset`, `armorBarXOffset`, `armorBarYOffset`, `healthTextXOffset`, `healthTextYOffset`, `armorTextXOffset`, `armorTextYOffset`: `0` (range -1000 to 1000)
- `healthTextScale = 1.0`, `armorTextScale = 1.0` (range 0.5 to 2.0)
- `showHungerBar = true`, `showHungerText = true`, hunger offsets `0` (range -100 to 100), `hungerTextScale = 0.75` (0.5 to 2.0)
- `showAirBar = true`, `showAirText = true`, air offsets `0` (range -100 to 100), `airTextScale = 0.75` (0.5 to 2.0), `showAirAsPercentage = true`

Main feature on by default: yes (`enableMod = true`, which draws the bars and cancels the vanilla rows). The health number is off by default, because the default text is the percentage. To show the current number, `showHealthAsPercentage` must be `false`. The pack would need to ship that key (inference from the default; not decided here).

Key bindings: none. The jar and the source have no `KeyMapping`, no keybind and no `lang/` file (Measured: a grep of all five classes for `KeyMapping`, `keybind`, `KeyBinding` and `lang/` returned nothing; source has no keys). Against the key rule in `.claude/refs/notes.md`: nothing to check.

Shipped in the pack now: nothing. No `hudbar-config.toml` in `modpacks/ohm/config/`, `defaultconfigs/` or `config/defaultoptions/` (Measured, grep, 2026-12-06).

Placement, if shipped (inference from `CLAUDE.md`): a player-changeable setting would belong under `config/defaultoptions/extra/config/`, but a file that the mod creates while the game starts is skipped there (see the rule in CLAUDE.md for Chloride and Oculus). Since this file is created at mod construction, the `config/` location is the likely one. Not tested in the pack.

## 6. Dependencies and side

- Required mods: Forge `[47,)` (installed: Forge 47.4.28) and Minecraft `[1.20.1,1.21)` (installed: 1.20.1). No other mandatory dependency in `mods.toml` (Measured by reading). No Modrinth dependency list on the version (Measured, Modrinth API: `dependencies` empty).
- Optional dependencies: none.
- Installed-mod dependencies: none needed.
- Side: client. Evidence: Modrinth `client_only` and `server_side: unsupported` (Measured, API); the handler and renderer use `RenderGuiOverlayEvent`, `Minecraft`, `GuiGraphics` and `Font` with no server path (Measured, source); the jar's `mods.toml` does not set `clientSideOnly` (Measured). The pack rule for a client-only HUD mod is `side = "client"` in the metafile. The candidate table said `BOTH` from the listing. The jar does not support `BOTH`.
- Server load (inference, not run): the mod is not marked `clientSideOnly`, so Forge would load it on a dedicated server. The handler class is registered on the Forge bus and refers to client classes. Whether a dedicated server loads it without an error was not run. With `side = "client"` in the metafile, no server gets it (so the question does not arise for the pack).
- Gnetum GUI cache, Embeddium, Oculus and the other installed mods: not required and not required by it (section 7 for the scan).

## 7. Conflicts with the installed mods

Same function among the installed mods (Measured from the installed jars and the notes):
- Installed mods that already show some health information, none of them a player-health number in the HUD: Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`, entity bars), Superb Warfare (its own overlays), Iron's Spells (mana and cast bars), Gravestone (`HUDHandlerGraveStone`), Doggy Talents (`LowHealthStrategySwitch`). These were named from class names in the candidates brief; this profile did not read them.
- Options the installed mods already ship that show a player number: none found in the config grep recorded in `candidates.md` (Heart Crystals, Healing Pretty Good, Improved Mobs have caps and gains, not display keys). Not a new check in this profile.

Mixin scan (Measured, the scripts in `.claude/refs/comparisons/hp-display/scripts/`):
- `mixin_scan.py` on the candidate jar: 0 rows (no Mixin config, no Mixin annotations in the 5 classes). Output: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/eb_cand.tsv` (header only).
- `mixin_overlap.py` against `/tmp/claude-0/s/202399889098/scratchpad/hp-display/installed-mixins.tsv` (195 installed jars, 151 with Mixin rows, 11,274 rows): no candidate rows, so no hard conflict and no shared method. Output: `eb_overlap.md`, empty table. The index has no row for `easy-bars`.
- Hard conflicts (same call hooked with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): 0. Number of installed jars scanned by the index: 195 (151 with Mixins).

Forge-event overlap, not a Mixin (not a hard conflict in the project rule's sense, but it can change the HUD; Measured by a constant-pool scan of the installed class files, names only, not behaviour):
- The string `VanillaGuiOverlay.PLAYER_HEALTH` appears in the class files of 5 installed jars: Immersive Vehicles 24.0.0, L_Enders_Cataclysm 3.31, PuzzlesLib 8.1.36, balm-forge 7.3.44, goety 2.5.61.1. Whether any of them cancels or draws on that overlay was not read. The overlay strings are not calls; the scan is a first sign only.
- `ARMOR_LEVEL` (4 jars: Immersive Vehicles, Mekanism, PuzzlesLib, Superb Warfare), `FOOD_LEVEL` (4 jars: Immersive Vehicles, PuzzlesLib, goety, Immersive Aircraft), `AIR_LEVEL` (3 jars: PuzzlesLib, Create 6.0.8, Iron's Spells 3.16.4).
- Immersive UI, Gnetum, BetterF3, ImmediatelyFast, Embeddium, Oculus and Shoulder Surfing did not appear in the `PLAYER_HEALTH` scan. Immersive UI and Gnetum hook the vanilla or Forge GUI methods (from `installed-mixins.tsv`, the `ForgeGui` and `Gui` rows), not this overlay name.
- Gnetum: its `WrapOperation` is on the `ForgeGui` method with the intermediary name `m_280421_`, which the scanner cannot match. Whether it wraps the health row is not known. Easy Bars cancels the overlay Pre event before the overlay draws, so a cached GUI element of Gnetum for the vanilla health row would not be drawn, but the effect was not run (inference).
- The mod's bars are drawn on every Pre event, and the draw is not conditional on `isCanceled()`. So if another mod cancels `PLAYER_HEALTH` first, Easy Bars still draws its bars (Measured, source: no `isCanceled` check).
- Position overlap with the installed HUD: the bars sit at the hotbar row (`screenHeight - 40`) where the vanilla hearts are. Iron's Spells mana or cast bar, the experience bar and the Immersive UI hotbar changes all sit near there. Not checked visually.

Notes and issues: no entry in `.claude/refs/issues.md` or `notes.md` for this mod (the brief named BetterF3, Gnetum and ImmediatelyFast for `BossHealthOverlay`; this mod does not touch the boss bar).

## 8. Issues

- Issue tracker: 0 open issues (Claimed, the GitHub issues page via WebFetch; the API was not available). No closed-issue list was read.
- Reviews: Modrinth has no review feature for mods; the CurseForge comments were not read.
- Negative points found in the source (Measured by reading, not from an issue):
  - Bugs or fragility (inference from the code, not run): the cancel does not depend on `showHealthBar`, so the show keys cannot bring back the vanilla hearts; only `enableMod = false` does.
  - Heavy: the bar is drawn on every overlay Pre event (section 4), not once per frame.
  - Complicated: the layout is hard-coded (`180`, `91`, `40`, `8`), and the offsets only shift it.
  - Game balance: none (no mechanics).
  - Compatibility: no Mixin, no declared client-only status in `mods.toml`, and the licence text in `mods.toml` ("All Rights Reserved") differs from Modrinth (MIT) and from the repository `LICENSE.txt` (Forge LGPL text). Stated for the researcher; not a legal opinion.
  - The percentage default: it does not show the number the brief asks for until `showHealthAsPercentage` is set to `false`.
- Heart stack at high max health: the mod removes the stack (no hearts), so the 3-pixel rows from `.claude/refs/issues.md:490` do not appear in this mode; the mod does not change the stack when `enableMod` is false.

## 9. Checks

`Func ✓ · Future ~ (Modrinth and the GitHub page; GitHub API refused) · DL ~ (MR+CF: Modrinth via API 1,155, CurseForge via page 1,326) · Build ✓ (jar read, loader and range from mods.toml, SHA-1 matched) · Conf ✓ (0 Mixin rows; index of 195 installed jars, 151 with Mixins; Forge overlay names scanned in 195 jars, not behaviour)`

## 10. Not checked

- Game run: not started. Nothing in this profile is run in game: the draw count per frame, the position against the other HUD, the text width at 1,000,000 max, and the first-launch config are from code, not from a run.
- Dedicated server load: not run (section 6).
- Gnetum's `m_280421_` wrap: the intermediary name, not matched by the scanner; not read in the jar.
- Installed mods' behaviour on `PLAYER_HEALTH`, `ARMOR_LEVEL`, `FOOD_LEVEL`, `AIR_LEVEL`: only the names in the class files were scanned; their handlers were not read.
- CurseForge API (for CurseForge file list and downloads): not tried in this session; the page value is used.
- GitHub API: refused (HTTP 403). The commit count, the issues count and the pull request count are from WebFetch pages, not from the API.
- The licence: the repository `LICENSE.txt` is the Forge licence text (read from the clone); Modrinth says MIT; `mods.toml` says "All Rights Reserved". Which one is the author's intent was not decided.
- Installed-jar list for the `PLAYER_HEALTH` scan: read as zip entries from `installed/`, not unpacked and not run. The strings are not behaviour.
- The Modrinth team and author identity beyond the public API fields: not checked.
