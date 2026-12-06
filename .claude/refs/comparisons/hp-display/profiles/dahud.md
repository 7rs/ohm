# Profile: DAHUD - Hud Medieval (slug `dahud`, candidate C9)

Topic: hp-display. Date of the reads: 2026-12-06. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/dahud/dahud-1.jar`, extract in `x/dahud-1/`, Mixin rows in `dahud-work/dahud.tsv`, overlap in `dahud-work/overlap.md`, overlay-event scan in `scan_overlay_events.py` and `overlay_events.txt`).

Labels: Measured (a value from an API or page read in this session), Measured by reading (read from the jar's files or bytecode), Claimed (the author's text or a listing), inference (not run in game).

## 1. Identity

- Name: DAHUD - Hud Medieval (Modrinth title). The Modrinth version is named "DAHUD Forge"; the mods.toml `displayName` is "DAHUD". The CurseForge title is "DAHUD - Medieval RPG HUD".
- Slug: `dahud` (Modrinth project id `dQ1rpWjI`, `mod`).
- Kind: mod (client HUD). Measured by reading: the jar is a Forge mod with a client Mixin.
- Modrinth: https://modrinth.com/mod/dahud (Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/dahud-medieval-rpg-hud (Measured by WebFetch of the page, not the API). The Modrinth slug `dahud` on CurseForge gives 404 (Measured). The CurseForge project is a different author and a different file (see section 2 and 3), so the link between the two projects is not established.
- Repository: none. Modrinth `source_url` is null (Measured). The jar carries no source.
- Official site: none (Measured: Modrinth `wiki_url` null, `discord_url` null, `issues_url` null, no donation URL).
- Wiki: none.

## 2. Release

Newest 1.20.1 Forge file on Modrinth (Measured by the Modrinth v2 API, version `mdXDubjO`):

- Version number `1`, release type `release`, published 2025-09-17T20:01:28Z, loaders `forge`, game versions `1.20.1`.
- Primary file `dahud-1.jar`, 2,689,354 bytes, sha1 `4966c2c31df2b469083e2f9b673166d17b1b6699`, sha512 `55550cd131fe64c46a091df62dea3605fed087e27b166014c4a570a02a15a95f0316e29916349741b042e5dd62a13bc4bf37d7799e811fd64a11f385ddc5cfdf`. Both hashes match the local download (Measured).
- The same Modrinth version also holds `dahudfabric-1.jar` (2,738,325 bytes, not primary, Fabric build). It was not read. A metafile must take the primary Forge file.

Loader and range (Measured by reading `META-INF/mods.toml` in the jar):

- `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `modId = "dahud"`, `version = "1"`, license "All Rights Reserved", `authors = "Doudou"`.
- Dependencies: `forge` `[47,)` mandatory, side BOTH; `minecraft` `[1.20.1,1.21)` mandatory, side BOTH.
- The jar's `MANIFEST.MF` has `Implementation-Timestamp: 2025-06-05T00:25:44+0200`, so the build is from June 2025 and the Modrinth upload is from September 2025.

Loads on Forge 1.20.1: yes by its metadata (Measured by reading). Not run in game (inference that it loads).

CurseForge file list (Measured by WebFetch of the page, no API): the Forge 1.20.1 main file is `dahudForge1.2.jar`, version 1.2, dated Jun 4, 2025, marked as latest release. The Fabric file is `dahudfabric1.1.jar` (Jun 3, 2025). The CurseForge Forge file is a different version string (1.2) from the Modrinth file (1). Not downloaded: no API, and the CurseForge file URL was not read.

## 3. Downloads and future

- Downloads, Modrinth: 539 (project total, the Modrinth v2 API, counted 2026-12-06). The search record shows 538 on the same day.
- Downloads, CurseForge: 4,463 (the details panel, read by WebFetch on 2026-12-06). This is the CurseForge project `dahud-medieval-rpg-hud`, not checked as the same mod.
- Last Modrinth release: 2025-09-17 (about 14.5 months before the check). Modrinth project `updated` 2025-09-17 (search `date_modified` 2025-09-17T20:01:27Z).
- Last CurseForge update: Jun 4, 2025 (WebFetch).
- Last commit: none (no repository).
- Open issues: none public (no issue tracker link). Modrinth `thread_id` `qW4wHEWV`: the thread API returned no messages (Measured, not a full read). CurseForge shows "Comments (7)"; the text was not in the page read.
- Direction stated by the author: none. The Modrinth body (Claimed) describes the current feature list only; the version title is "Update Release" with no date or roadmap.
- Team: one member on Modrinth, `Yoplay` (Owner) (Measured). The jar says author `Doudou`, and the CurseForge page says author `Alyaaa` (Measured). Three names for one mod: the identity of the maintainer is not established.
- Monetization: Modrinth field `monetization_status` is `monetized` (Measured; the meaning of the field is Modrinth's). No donation URL.
- License: "All Rights Reserved" in `mods.toml`, Modrinth license id `LicenseRef-All-Rights-Reserved`, and CurseForge "All Rights Reserved" (Measured). No licence grants reuse.

## 4. Function

What it is for (Claimed, Modrinth body): a client-side medieval RPG-style HUD with health and hunger bars, an experience bar and level, the player name, a custom hotbar, and an edit mode (key K) that moves the HUD and the hotbar.

What the code does (Measured by reading the bytecode of `booftoo/dahud/client/DahudOverlay` and `booftoo/dahud/CustomHudOverlay`):

- Hides vanilla overlays. `DahudOverlay.onPreRenderGuiOverlay` (`RenderGuiOverlayEvent.Pre`, no config) cancels PLAYER_HEALTH, FOOD_LEVEL, HOTBAR and EXPERIENCE_BAR. `CustomHudOverlay.hideVanillaHud` (same event, class annotated `@Mod.EventBusSubscriber(Dist.CLIENT)`, so auto-registered) also cancels ARMOR_LEVEL and AIR_LEVEL. So vanilla hearts, armour, air bubbles, food, hotbar and XP bar are not drawn.
- Draws its own HUD on `RenderGuiOverlayEvent.Post`. `DahudOverlay.onRenderGuiOverlay` has no overlay check: it calls `renderHud` on every Post event of every overlay, and returns early only when there is no player or a screen is open. Bytecode, so it runs once per overlay per frame, not once per frame (inference that the frame cost grows with it; not measured).
- `renderHud` draws, in order: a background texture (`textures/gui/hud.png`); the player skin head (`getSkinTextureLocation`, 8x8); the player name (`LocalPlayer` display name, Minecraft font, `Font.width`); a health bar of width 50 * (health / maxHealth) (`getHealth`, `getMaxHealth`); a percentage label `String.format("%.0f%%", health / maxHealth * 100)`; a food bar of width 50 * (food / 20) and a food percentage label; an absorption bar of width 50 * absorptionAmount (no division and no clamp in the bytecode); and the nine hotbar slots with their items (slot textures `slots.png` and `slots_hover.png`, item and count drawn from `Inventory`).
- `CustomHudOverlay.onRenderOverlay` (Post, HOTBAR only) draws a vertical XP bar (`drawXpBarVertical`) with an XP icon and the text `"Niveau : " + experienceLevel` (French: "Level: N"), colour 8978346.
- Loads the effect icons (speed, fire, shield, jump, blind, poison, invisibility, and others) into `EFFECT_ICONS`. `renderHud` does not read that map (checked in the bytecode): effects are not drawn.
- Reads `config/dahud_config.json` (`FMLPaths.CONFIGDIR`) for `hudX`, `hudY`, `hotbarX`, `hotbarY`. The file is written by `saveConfig` (the caller that closes the edit screen was not traced). Keybinding `key.dahud.edit_hud`, default key code 75 (K), category "Dahud HUD", opens `HudEditScreen` and prints "Key K pressed, opening HudEditScreen" to stdout.
- A mixin `ItemInHandRendererMixin` injects at TAIL of `ItemInHandRenderer.renderHandsWithItems`, returns when the off-hand is empty, and otherwise renders the off-hand item again with its own transform (`FIRST_PERSON_LEFT_HAND`). It does not cancel. `ItemInHandRendererInvoker` exposes `renderArmWithItem`; no code of the mod calls it (checked in the bytecode).
- Ships a font override: `assets/minecraft/font/default.json` replaces the provider list of `minecraft:default` with one TTF, `dahud:font/Augusta.ttf`, size 8, oversample 1 (Measured by reading the jar). This is the medieval font of the body text. See section 7.

What it does not do (Measured by reading):

- It shows no health number. The health label is a percentage of max health (for example "100%" at full health). The absolute HP and the max HP are not printed. At 1160 max HP the bar is still 50 px wide and the label still shows a percent.
- It does not draw hearts. The heart stack and its 3-px rows are gone when the mod is on (the vanilla health overlay is cancelled).
- It does not show armour (the ARMOR_LEVEL overlay is cancelled and `renderHud` reads no armour value) and not the effect icons (the map is loaded, not drawn). Inference: no armour row is left.
- It has no config for any of: the percentage label, the font, the absorption bar, the vanilla overlays. No setting turns the cancel off.
- It does not change the crosshair, the boss bar, the tab list, the chat, the selected item name, the mount health or the jump bar: none of these are cancelled. Inference: they stay vanilla.

Category (Claimed, Modrinth categories): adventure, game-mechanics, magic. Client HUD.

Where the description and the source disagree:

- The body says "Health & Hunger Bars" and "Experience Bar & Level Display": the health element is a bar with a percent label, and the level is a French text "Niveau : N" (not a bar label). Agreed for the bar, but the number is a percent.
- The body says "Loaders: Forge & Fabric": the Modrinth version holds a Fabric jar, but the version's loader list is `forge` only. The Fabric jar (`dahudfabric-1.jar`) is not read.
- The body says "Player Name Display – shown in an elegant medieval font": true in effect, because the name uses the default font that the jar overrides (section 7).
- The body says "Lightweight": no measurement in this session.
- The jar carries a stray `assets/dahud/resources/fabric.mod.json` (Fabric metadata with id `dahudfabric`) and a template `dahud-common.toml` (the Config class: `logDirtBlock`, `magicNumber` 42, `magicNumberIntroduction`, `items` = `minecraft:iron_ingot`). The Dahud main class registers example blocks, items and a creative tab (`EXAMPLE_BLOCK`, `EXAMPLE_ITEM`, `EXAMPLE_TAB`). These are template leftovers (Measured by reading). They do nothing for the HUD.

## 5. Defaults

- The main feature (replacing the vanilla HUD) is on at first launch, with no config (Measured by reading: the cancels are unconditional).
- Default key bindings: one, K (code 75), category "Dahud HUD", `key.dahud.edit_hud` (Measured by reading the `DahudOverlay` static initialiser). Against the key rule in `.claude/refs/notes.md` (lines 11): K is a letter that the rule leaves to the mod's default ("the other keys ... are left to the mods' defaults"). It is not one of the restricted keys (function keys except F5, numbers, R, Z, X, C, V, G, B, Tab, left Alt). Not in `modpacks/ohm/config/defaultoptions/keybindings.txt` (grep of the 50 lines: no `keyboard.k`). Not checked: the default K of every other installed mod, so a clash with another mod's K is not excluded.
- Default HUD positions (`hudX`, `hudY`, `hotbarX`, `hotbarY`): not read (the `Config` constructor was not traced). The file `dahud_config.json` is not created until the edit screen is saved (inference from `saveConfig`).
- `dahud-common.toml`: created by Forge at first launch with the template values (Claimed: Forge naming, not run). No HUD value. The pack does not ship it.

## 6. Dependencies and side

- Required mods: Forge `[47,)` (installed: Forge 47.4.28, in range) and Minecraft `[1.20.1,1.21)` (installed 1.20.1). No mod dependency: Modrinth `dependencies` is an empty list (Measured) and `mods.toml` lists only forge and minecraft (Measured by reading). No library is needed.
- Side: Modrinth `client_side` `required`, `server_side` `unsupported` (Measured). The jar's HUD classes are client-only (`@EventBusSubscriber(Dist.CLIENT)` on `DahudOverlay` and `CustomHudOverlay`, and the Mixin is client side in its config). The main class `Dahud` registers blocks, items and a creative tab with no `Dist` check, so a server that loads the jar also registers the template items (Measured by reading; not run: inference). The pack metafile should be `side = "client"`, which matches the Modrinth tag.
- The mixin config `dahud.mixins.json` has `required: true`, `minVersion 0.8`, `defaultRequire 1`, `compatibilityLevel JAVA_8`, one client Mixin and one client accessor (Measured by reading).
- Key bindings: see section 5.
- Resource pack: none. The jar is a mod with its own `pack.mcmeta` (`pack_format` 15) at the root, which Forge reads as a mod resource pack (inference that Forge reads it that way: standard).

## 7. Conflicts with the installed mods

Mods with the same function (Measured by the Mixin and overlay scans, not by reading each mod's HUD):

- The installed mods already show health elsewhere: Jade (entity health), Shoulder Surfing Reloaded (entity health bars), Superb Warfare (its own overlays), Iron's Spells (mana and cast bars), Gravestone, Immersive Aircraft, L2 Hostility, Doggy Talents (mount health). Named from class names in `.claude/refs/comparisons/hp-display/candidates.md`, not read here.
- No installed mod replaces the player's health, hunger or hotbar with its own number. The options of the installed HUD mods (Immersive UI, Gnetum, Embeddium, ImmediatelyFast) are the profile of "no mod", not this one.

Mixin scan (Measured): `mixin_scan.py` on the jar gave 4 rows (2 `CLASS` rows, 1 `Invoker` row on `renderArmWithItem`, 1 `Inject` on `ItemInHandRenderer.renderHandsWithItems` at TAIL). `mixin_overlap.py` against `installed-mixins.tsv` (151 installed jars with Mixin rows, 195 jars installed): 6 pairs, 0 hard conflicts. The shared method is `ItemInHandRenderer.renderHandsWithItems`, with `Inject` in five installed jars: create-steam-n-rails, playeranimator, punchy-fpa, small-ships, timeless-and-classics-zero. Not a hard conflict: no `Redirect`, `ModifyConstant` or `Overwrite` on either side. The overlap is on the first-person hands, which the pack's Punchy! and TaCZ also touch; not checked beyond the scan.

Event-level overlap (not in the Mixin scan): the cancels in section 4 are Forge events, not Mixins. A string scan of the 195 installed jars (`scan_overlay_events.py`, class names only, read-only) finds `RenderGuiOverlayEvent` or `VanillaGuiOverlay` in 40 jars (36 top-level and 4 in jar-in-jar). A string match does not say the jar cancels or draws the same overlay, so no hard conflict is decided here. The installed Mixin rows on the overlay methods that DAHUD's cancels touch:

- ImmediatelyFast: `ForgeGui` `renderArmor|renderAir|renderFood|renderTitle|renderHealthMount` (HEAD and RETURN). DAHUD cancels ARMOR_LEVEL, AIR_LEVEL and FOOD_LEVEL. Inference: those injections do not run while DAHUD cancels the overlay (Forge cancels the overlay body when the Pre event is cancelled; Claimed from the Forge event doc, not read in source here). ImmediatelyFast's title and mount-health injections are not cancelled by DAHUD.
- Immersive UI: `ForgeGui.render` TAIL, `Gui.render` TAIL and `Gui.tick` TAIL, `Gui.renderHotbar` INVOKE/ModifyArg. DAHUD cancels HOTBAR. Inference: `Gui.renderHotbar` does not run while HOTBAR is cancelled; not checked.
- Oculus: `ForgeGui.render` HEAD, `Gui.render` HEAD, `Gui.renderVignette` HEAD. Not on a cancelled overlay: no conflict on the health path (inference).
- Embeddium: `ForgeGui.renderHUDText` INVOKE (post), `Gui.render` redirect. No cancelled overlay.
- Iron's Spells: `Gui.renderExperienceBar` HEAD and `Gui.renderJumpMeter` HEAD. Steam 'n' Rails: `Gui.renderExperienceBar` HEAD. DAHUD cancels EXPERIENCE_BAR, so those injections on the XP path may not run; Iron's mana and cast bars may be affected. Not checked in Iron's Spells code.
- Gnetum: `ForgeGui.render` WrapOperation on the `IEventBus.post(Event)` call (`gnetum$render`). Bytecode (read from the installed jar): Gnetum renders the HUD into a framebuffer, with `passManager`, `markForCatchUp` and `FramebufferManager.ensureSize`. DAHUD's draws happen in the Post event, which is posted inside that call. Whether Gnetum's cache copies, repeats or drops DAHUD's draws was not decided (it needs Gnetum's source or a game run). Open.
- Doggy Talents: `ForgeGui.renderHealthMount` HEAD. Not cancelled by DAHUD (no conflict).
- BetterF3 and Aether (`Gui.render`-level and `BossHealthOverlay`): not on any overlay DAHUD cancels. Boss bar is not touched.
- Shoulder Surfing Reloaded: `ForgeGui.renderSpyglassOverlay` redirect and `RenderGuiOverlayEvent`. Not on a cancelled overlay. `.claude/refs/notes.md` line 36 lists its incompatibilities (Better Third Person, Nimble, YDM's Custom Camera View); DAHUD is not among them.
- Heart Crystals: its jar was not read here, and no Mixin row of the index hooks a HUD method under its name. Iron's Spells is covered by the XP note above.

Resource files that overlap installed packs and mods (Measured by the zip scan of the installed jars, read-only):

- `assets/minecraft/font/default.json` and `assets/minecraft/font/` are also in `simply-swords/simplyswords-forge-neoforge-1.70.2-1.20.1.jar` (the only installed jar with a font file). Both mods ship the same path, so one of them wins by load order (inference: not checked). The Simply Swords glyphs are small (11, from the pack's notes).
- `resourcepacks/`: Visual Traveler's Titles (`Visual Titles 1.3.zip`) ships bitmap providers for `minecraft:default` and the Japanese pack `AzukiV57.zip` ships `ja_jp.json`. Both are file packs above `mod_resources` in `resourcePacks` (`modpacks/ohm/config/defaultoptions/extra/options.txt`, line 25), so both would be read after DAHUD's font. Inference: Minecraft 1.20.1 merges the provider lists of all the `font/default.json` files in the stack (a higher pack adds providers, it does not replace the whole list), so the Augusta provider is added to the default font for the whole game (chat, menus, tooltips, the Japanese pack's Latin text), not only the HUD. The ja_jp language uses glyphs from the vanilla providers; the Augusta TTF covers Latin only (inference from the file type). Not run in game.
- Textures: no override of `minecraft:textures/gui/icons.png` or any vanilla HUD texture in the jar (Measured: the only textures are `dahud:` textures and the font).

Side note for the researcher: the Modrinth `version` holds the Fabric jar next to the Forge jar, so an automatic pick could take the wrong file. The primary file is the Forge one.

## 8. Issues

No public issue tracker, no repository, no reviews read. The negative points below are from the reading in sections 4 and 7 (inference marks what is not run). Cited by source, not by issue number.

- Function (the goal of this topic): the health display is a percentage of max health, not a number of HP. It does not show "current / max". Hearts are gone, so the 3-px heart rows are not an issue while it is on, but the HP value is not visible (Measured by reading, `renderHud`).
- Compatibility: it cancels the vanilla player health, food, hotbar, XP, armour and air overlays. Installed mods that add to those overlays (ImmediatelyFast, Immersive UI, Iron's Spells, Steam 'n' Rails) may lose their draws (inference, section 7).
- Conflicting: it ships `minecraft:default` font JSON, the same path as Simply Swords; the Visual Titles and Japanese packs sit above it. A game-wide font change is likely (inference, section 7). Not run.
- Bugs (by reading): the absorption bar is `50 * absorptionAmount` with no clamp, so a large absorption draws a bar wider than the screen (inference: not run). The XP text is hard-coded French. The `dahud-common.toml` config is template text (`magicNumber`, `items` of iron ingot): it does nothing. The `EFFECT_ICONS` map is loaded but not drawn. The `ItemInHandRendererInvoker` is unused.
- Heavy: `renderHud` runs on every `RenderGuiOverlayEvent.Post` of every overlay, with no overlay check (Measured by reading). The cost per frame was not measured (inference: more than once per frame).
- Complicated: the HUD is moved with an edit screen (K) and a JSON file; there is no config in the TOML for the HUD (Measured by reading).
- Game balance: none. It changes no gameplay value.
- Maintenance: no release since 2025-09-17, no repository, a maintainer identity that differs across the platforms (section 3), and All Rights Reserved.

## 9. Checks

`Func ✓ | Future ~ (Modrinth dates read; no repository; CurseForge through WebFetch, no API; no direction stated) | DL ~ MR+CF (MR 539 by API; CF 4,463 on the page of another CurseForge project, WebFetch) | Build ✓ (Forge 1.20.1 by mods.toml and the Modrinth file; not run) | Conf ✓ (Mixin scan against 151 installed jars with Mixin rows: 6 pairs, 0 hard conflicts; overlay-event string scan of 195 installed jars: 40 hits, not decided)`

## 10. Not checked

- The CurseForge file list and download counts through the API (not reachable): WebFetch of the page only. The CurseForge Forge file `dahudForge1.2.jar` was not downloaded or read.
- The Fabric jar `dahudfabric-1.jar` (Modrinth) was not opened.
- No game run: none of the HUD draw, the font merge, the cancels, the Gnetum interplay or the absorption bar was seen on screen (all marked inference).
- Forge's cancel semantics for `RenderGuiOverlayEvent.Pre` were taken from the event's name and the mod's own use, not from the Forge source (not in the work directory).
- The Modrinth thread (`qW4wHEWV`) and the 7 CurseForge comments: no messages read.
- The default HUD positions (`Config` constructor), the caller of `saveConfig`, and the use of `EFFECT_ICONS` in other classes (not traced).
- The default key of other installed mods on K (not checked; the pack's `keybindings.txt` has no K).
- The installed HUD mods' own options (Immersive UI, Gnetum, Embeddium, ImmediatelyFast, Iron's Spells, Simply Swords font): not read here; the "no mod" profile covers them.
- Gnetum's cache handling of DAHUD's draws: open (needs Gnetum's source or a run).
- The repository and the author's intent: none exists.
