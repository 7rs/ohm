# Profile: AsteorBar (C7, slug `asteorbar`)

Facts only, read on 2026-12-06. No comparison with other candidates. Labels: Measured (a tool computed it: hash, HTTP, scan), Measured by reading (read in the jar or the source), Claimed (author's README, listing, issue text), inference (my reasoning from the reading, not run).

Stopper: none. The 1.20.1 Forge file is a Forge build (`mods.toml` read in the jar). It has not been run in the game, so "loads on Forge 1.20.1" is by its metadata only.

## 1. Identity

- Name: AsteorBar. Slug: `asteorbar`. Kind: mod (client overlay and an entity bar renderer).
- Modrinth: https://modrinth.com/mod/asteorbar (project id `QMWG8bVO`, team `SYdVUKTu`, one member, owner `afoxxvi`). Measured (Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/asteorbar. Page read through WebFetch: the 1.20.1 Forge file is not listed on it (the page shows 26.x files only). Measured by page text, not by the API (the CurseForge API was not read).
- Repository: https://github.com/afoxxvi/AsteorBarMod (MIT, `LICENSE`, 2024). Measured by reading the shallow clone.
- Wiki: https://github.com/afoxxvi/AsteorBarMod/wiki (named as `wiki_url` by Modrinth; not read). Official site: none listed on Modrinth. Discord (community, not a site): https://discord.gg/Ccfv3PEX. Claimed (Modrinth fields).
- Modrinth categories: `utility`. Modrinth `client_side = required`, `server_side = optional`. Claimed (listing).

## 2. Release

- Newest file for 1.20.1 on Forge: version `1.5.3`, file `asteorbar-forge-1.20.1-1.5.3.jar` (162,682 bytes), Modrinth version id `iVnEZhBL`, published 2025-10-18 11:54:56 UTC, release type `release`. Measured (Modrinth version list). Other 1.20.1 files on Modrinth are Fabric 1.5.3 (2025-10-18) and older Forge files back to 1.3 (2024-02-22); no newer 1.20.1 Forge file.
- Hash, Measured (computed here): sha1 `11f55febbe256063b043e95a084fe1f3dae3d286` (equal to the Modrinth sha1); sha512 starts `90903aaa9f914a4cc87c65d5` (Modrinth) and the first 32 characters of the local sha512 are `90903aaa9f914a4cc87c65d5a80a5812`, equal.
- Loader and range as `META-INF/mods.toml` reads in the jar: `modLoader="javafml"`, `loaderVersion="[47,)"`, `[[dependencies.asteorbar]]` forge `[47,)` mandatory, minecraft `[1.20.1,1.20.2)` mandatory. Measured by reading. Modrinth lists the file with loader `forge` and game version `1.20.1`. Measured.
- `META-INF/mods.toml` has no `side` key and no `displayTest` key (Forge default `MATCH_VERSION`). Measured by reading.
- Manifest `Implementation-Timestamp` 2025-10-18T13:57:57+0800. Measured by reading.
- Source match: the jar was compared with the 1.20.1 branch at commit `98e33ac` ("build: version 1.5.3", 2025-10-18 13:58 +0800), which is the branch head (git ls-remote). The jar's key names and config comments match that source. Measured by reading (strings only; the jar was not recompiled, so byte equality is inference).
- Mixin config `asteorbar.mixins.json`: `required: true`, `client` = `EntityMixin`, `third.BotaniaMixin`; `server` = none. Measured by reading.

## 3. Downloads and future

- Downloads, Modrinth project total: 1,021,979 (API, 2026-12-06). Modrinth 1.20.1 Forge file: 164,453 (API, 2026-12-06).
- Downloads, CurseForge project total: 3,281,320 (page, 2026-12-06, through WebFetch summary). Measured by page text. The CurseForge API was not read.
- Last release (any version): 1.5.3, 2025-10-18 (Modrinth). Latest Modrinth upload of the project: 2026-10-05 (26.3 files).
- Last commit on the 1.20.1 branch: 2025-10-18 (`98e33ac`), so no 1.20.1 commit since 1.5.3. Measured (git ls-remote and clone). Default branch of the repository: `1.21.9`, last commit `a2dfb5f` on 2026-10-03 ("fix: entity health bar switch"). Measured. The repository has branches for 1.18.2 to 26.3.
- Open issues: 9 open of 47 (GitHub issue list through WebFetch, 2026-12-06; the GitHub API refused this session, HTTP 403). Measured by page text.
- Issues that touch 1.20.1 or this function (details in section 8): #39 (open, 1.20.1, crash on entering a survival world; the author says 1.5.3 does not fit the latest Legendary Survival Overhaul and points to an unreleased 1.5.4 dev build). #28 (open, "[Incompatibility] ImmediatelyFast": a rendering problem on the bar; the author: "not likely to be fixed"). #49 (open, 2026-11-08, absorption display setting has no in-game effect, reported on 26.3 Fabric). #46 (open, 2026-05-29, config resets on each change, reported on 1.21.1 NeoForge).
- Direction stated by the author: Claimed. README: "Won't be affected by max health. Suitable for situations with high max health." The author's version history lists the 1.21.x and 26.x support as the current work (version_history.md, the 1.5.3 entry is the last 1.20.1 entry). The author's plan for 1.20.1 beyond 1.5.4 (a dev build in a QQ group) is Claimed in the reply to #39 only.
- Maintenance state: one member; 1.20.1 is not the default branch; the 1.20.1 Forge code has not been changed for 14 months. Measured (dates above). Whether the 1.20.1 branch is still maintained: inference, not stated by the author.

## 4. Function

- What it is for: "A simple mod to display player's status in HUD and mob's health using slim bars." Claimed (Modrinth description and README). It has two parts: a player HUD (`Overlays.MAIN`, a Forge overlay) and a mob bar (a renderer above living entities). Measured by reading.
- Player HUD: it replaces the vanilla hearts with one slim bar per status. With the default layout (`overlayLayoutStyle = 2`, "above hot bar short") the health bar sits on the left above the hotbar, 81 px wide (`BOUND_FULL_WIDTH_SHORT`, inner width 79 px); food sits on the right. Measured by reading.
- Health as a number: yes. The text in the bar centre is `current/max` (`displayHealthText`, default true). `Utils.formatNumber` prints an integer at 100 and above (`hideDecimalWhenEqualOrMoreThan = 100.0`) and one decimal below 100 (`19.5/180`, `12/20`). Measured by reading. Absorption, with `displayAbsorptionTextMethod = 1` (separate), is a yellow number on the left of the bar. Measured by reading. Its text is drawn with `overlayTextScale` 1.0 (the README suggests 0.75 with the vanilla font).
- The bar value is the ratio health / max health (`PlayerHealthOverlay.getParameters`), so the bar does not grow with max health. Measured by reading. The bar has 79 px of fill, so one pixel is about max/79 HP (about 14.7 HP at 1160 max). The text is exact. Measured by reading the formula; the pixel width is inference from that formula.
- Hundreds and 1000+ HP: the number prints as an integer, `1160/1160` (9 characters). At `AttributeFix`'s 1,000,000 the text is `1000000/1000000` (15 characters). Inference: at the default font this is about 90 px, wider than the 81 px bar, so the text would run past the bar's edges. Not measured in game.
- Stack mode (`enableStackHealthBar`, default false): health is split into units of `fullHealthValue` (20, default) drawn as coloured stacks. The health number is still drawn. Measured by reading.
- Hearts: the heart rows are gone. There is one bar, so a larger max health changes nothing in the layout (Measured by reading; the vanilla layout is returned by F8, see section 5). Absorption is drawn as a bound outline on the bar (`displayAbsorptionMethod = 2`), not as hearts. Measured by reading.
- Mob bars: a bar with the numbers above every living entity within `maxDistance` 32 blocks that has line of sight. The numbers are `hp/max` and absorption, with no switch for the text alone. Measured by reading (`EntityRenderer.render`).
- Cannot do or does not do: no switch for the number alone (the bar and its text are on or off together); no per-status toggle for the text of the mob bar; no heart compression (there is no heart row to compress). Measured by reading.
- How it draws: `ModEventListener.registerOverlay` adds the overlay `main` with `event.registerBelow(VanillaGuiOverlay.PLAYER_HEALTH)`. `ForgeEventListener.disableVanillaOverlays` (a `RenderGuiOverlayEvent.Pre` subscriber, client) cancels the vanilla `PLAYER_HEALTH`, `FOOD_LEVEL`, `AIR_LEVEL` and `MOUNT_HEALTH` when `enableOverlay` is true, and `ARMOR_LEVEL` and `EXPERIENCE_BAR` when `overwriteVanillaArmorBar` and `overwriteVanillaExperienceBar` are true (both default true). Measured by reading. Mixin: only `EntityMixin` (inject after the `EntityRenderer.render` call in `EntityRenderDispatcher.render`, the mob bar) and `BotaniaMixin` (HEAD inject in `vazkii.botania.client.gui.HUDHandler.renderManaInvBar`, cancelled when the overlay is on and Botania is loaded). Measured by reading. The HUD does not use a Mixin on `ForgeGui`.
- Where the description and the source disagree: the config comment of `overlayLayoutStyle` lists "3: top left, 4: top right, 5: bottom left, 6: bottom right". The code enum has 3 = top both sides, 4 = bottom both sides, 5 = top left, 6 = top right, 7 = bottom left, 8 = bottom right (`Overlays.java`, `NUM_STYLES = 9`). Measured by reading both. The code is the one that works (inference).
- Category: HUD and entity status display (`utility` on Modrinth). Claimed.

## 5. Defaults

- Main feature on by default: yes. `enableOverlay = true` (vanilla hearts hidden on first launch). `enableHealthBar = true` (mob bars on). `displayHealthText = true` (numbers on). Measured by reading `DefaultConfigAdapter`.
- Other defaults that matter here: `overlayLayoutStyle = 2`; `displayAbsorptionMethod = 2` (bound); `displayAbsorptionTextMethod = 1` (separate); `displayAbsorptionDivMaxHealth = false`; `enableStackHealthBar = false`; `hideUnchangingBarAfterSeconds = 0` (never hidden); `enableHealthBlink = true`; `lowHealthRate = 0.2`; `showOnSelf = true` (own mob bar above own head in third person); `showOnPlayers = true`; `showOnBosses = true`; `showOnArmorStands = false`; `showOnFullHealthWithoutAbsorption = true`; `maxDistance = 32`; `hookIronsSpellbooks = true`; `hookBotania = true`. Measured by reading.
- Config file: client config registered with `ModConfig.Type.CLIENT`, so Forge writes `config/asteorbar-client.toml`. Sections: `overlay`, `entity`, `hook`. Measured by reading (`registerConfig`, `push(...)`). The file name is confirmed by a NeoForge log line quoted in issue #46 (Claimed by that report). Not shipped in this pack.
- Default key bindings (Measured by reading `KeyBinding.java`, 1.20.1 source): F8 = `asteorbar.key.toggle_overlay` (cycles the layout style, 9 values: 0 is the vanilla layout, which turns `enableOverlay` off); F10 = `asteorbar.key.toggle_mob_bar` (toggles `enableHealthBar`). Against `.claude/refs/notes.md` (key rule: "no function key except F5"): both defaults are function keys and break the rule. `config/defaultoptions/keybindings.txt` has no F8 or F10 entry (grep, Measured). They are changed in the vanilla Controls screen, not in the config file. Whether another installed mod also takes F8 or F10 by default was not checked (the rule wants the default from the jar or a clean launch; not done here).

## 6. Dependencies and side

- Required mods: none beyond Forge `[47,)` and Minecraft `[1.20.1,1.20.2)`. Measured by reading `mods.toml`. The pack's Forge is 47.4.28 (`CLAUDE.md`), so in range.
- Optional integrations used only when the mod is loaded: Iron's Spellbooks (`irons_spellbooks`) and Botania (`botania`) are installed in this pack; the other integrations (Tough as Nails, Thirst, Mekanism, Parcool, Ars Nouveau, and so on) are not installed. Measured (`installed/` folder names). The installed Iron's Spellbooks jar contains the overlay id `irons_spellbooks:mana_overlay` (`OverlayRegistry.class`), which AsteorBar cancels (Measured by reading the jar); with `hookIronsSpellbooks = true` AsteorBar draws its own mana bar in its place. The Botania mixin cancels Botania's inventory mana bar in the same way (`hookBotania = true`). Measured by reading source; behaviour in game not run.
- Mixin target `vazkii.botania.client.gui.HUDHandler` exists in the installed Botania jar (inference from the name; the class was not opened). The mixin config has no `@Pseudo` or plugin, so a Botania-less instance would load a mixin on a missing class. Inference, not tested; the mixin config is `required: true`.
- Side: client. Measured by reading: the overlay and key handlers are `Dist.CLIENT`, the mixins are client, and the server only gets a network channel (`asteorbar:network`) that accepts any version on both sides (`s -> true`). The jar has no server code path for the HUD. Modrinth lists the server as optional. Claimed (Modrinth) and consistent with the jar.
- Metafile: `side = "client"`. Inference from the jar; no server effect.
- Packwiz: not in the pack.

## 7. Conflicts with the installed mods

Overlap with installed options and mods:

- Vanilla HUD: the candidate cancels vanilla `PLAYER_HEALTH`, `FOOD_LEVEL`, `AIR_LEVEL`, `MOUNT_HEALTH`, `ARMOR_LEVEL` and `EXPERIENCE_BAR` (the last two by default). Installed mods that draw on the same vanilla positions: Immersive UI (`Inject render`, `renderHotbar` on `Gui`/`ForgeGui`), ImmediatelyFast (`Inject renderArmor|renderAir|renderFood|renderHealthMount` on `ForgeGui`), Iron's Spellbooks and VanillaBackport (`renderExperienceBar`), Doggy Talents (`renderHealthMount`). Measured by the installed Mixin index (`installed-mixins.tsv`). Effect: the Mixin hooks inside a vanilla element the candidate cancels will not run for that element (inference from Forge's event order: the element's draw method is called only when the event is not cancelled). Not tested in game.
- Event-level references to `PLAYER_HEALTH` in installed jars (constant-pool byte scan of 195 installed jars, Measured by reading): Balm, Goety, Immersive Vehicles, L_Enders Cataclysm, Puzzles Lib (Overflowing Bars' dependency). Each names the vanilla overlay; whether each one cancels or draws on it was not read. Not checked.
- Mods with a `registerAbove`/`registerBelow` overlay (Create, Botania, Iron's Spellbooks, Mekanism, Shoulder Surfing, Xaero's, Twilight Forest, and others): the candidate's `main` overlay is registered below `PLAYER_HEALTH`, so the order of their overlays relative to the bar is by Forge. Possible overlap of screen positions with the candidate's bars; not checked.
- Gnetum (`gnetum-2.5.1+1.20.1-forge.jar`): its `ForgeGuiMixin` (WrapOperation on `ForgeGui` `m_280421_(GuiGraphics,F)V`, the name is an intermediary name the scanner does not resolve) and its methods `gnetum$render` and `gnetum$renderLayers` iterate the overlay list and fire `RenderGuiOverlayEvent` Pre and Post, with a `renderingCanceled` flag (read from the class constants). Inference: Gnetum sees the candidate's cancels and its `main` overlay as overlays. Its GUI cache and the candidate's text queue (`Overlays.addStringRender`, drawn in a later pass by `Overlays.STRING`) were not tested together; the interplay is not checked.
- Immersive UI, ImmediatelyFast, BetterF3 and Embeddium: each hooks `ForgeGui` or `Gui` (section above). The candidate's overlays are separate `IGuiOverlay` entries. Not tested in game. Issue #28 (ImmediatelyFast) is the only report of this kind on this repository (section 8).
- Oculus: the README lists "Oculus: while using shaders, living entity's health bar may not display correctly." Claimed (README, "Known Incompatibility"). Oculus is installed; the mob-bar hook shares `EntityRenderDispatcher.render` with it (below).
- Shoulder Surfing Reloaded: its overlay registration and `renderCrosshair` hook are not on the candidate's methods (installed index). Not checked further.
- Jade, Immersive Vehicles, Superb Warfare, Iron's Spellbooks (mana bar), Gravestone, Immersive Aircraft, L2 Hostility, Doggy Talents: the function overlap is the bar, the health display of the entity (Jade `EntityHealthProvider` is a tooltip, not a bar), or a HUD element of their own. Not checked one by one.

Mixin scan (`mixin_scan.py` on the candidate jar, then `mixin_overlap.py` against `installed-mixins.tsv`, Measured):

- The candidate's rows: `EntityMixin` CLASS and `Inject` on `net.minecraft.client.renderer.entity.EntityRenderDispatcher.render` (INVOKE of `EntityRenderer.render`, AFTER); `BotaniaMixin` CLASS and `Inject renderManaInvBar(GuiGraphics,II)V` (HEAD) on `vazkii.botania.client.gui.HUDHandler`.
- Hard conflicts (same Redirect or ModifyConstant call, or Overwrite on a hooked method): **0**. Index: `installed-mixins.tsv`, 11,274 rows from 151 installed jars (of 195 installed jars; the other 44 have no Mixin rows).
- Shared method: `EntityRenderDispatcher.render`, 5 pairs: irons-lib (Inject), oculus (Inject), oculus (ModifyVariable), timeless-and-classics-zero (WrapOperation). Not hard.
- `HUDHandler.renderManaInvBar`: no installed row. Measured (the index holds no target row for `HUDHandler`).
- Overlay events are not in the Mixin index (see above). The scan compares names as written; the Gnetum target is an intermediary name not matched.

Options the installed mods already ship that do the same job: none is a player HP number on the HUD (the earlier "no mod" profile lists Heart Crystals, Healing Pretty Good and Improved Mobs with caps only; this profile did not re-read them). Installed mods that show health about a player or entity are listed in `candidates.md` (Jade, Shoulder Surfing Reloaded, Doggy Talents). Not checked here.

Shipped pack settings: nothing for AsteorBar is in `modpacks/ohm/config/` or `.claude/refs/settings.md` (not installed). If it is added, a client setting goes to `config/defaultoptions/extra/config/asteorbar-client.toml` only if the file is not created before Default Options runs (`.claude/refs/settings.md` describes the timing); otherwise `config/`. Inference from the pack rules; not tested.

## 8. Issues

Compatibility:
- #28 "[Incompatibility] ImmediatelyFast", open, opened 2025-04-07, labels `bug`, `compat`. A bar rendering problem ("strange stable states"), reported on Fabric 1.21.1 with ImmediatelyFast 1.6.5. The maintainer: "It is not likely to be fixed since ImmediatelyFast changed the render mechanic as they described." ImmediatelyFast is installed in this pack. The report is not on Forge 1.20.1 (Claimed by the report).
- README "Known Incompatibility": Oculus, living-entity health bar may not display correctly while using shaders. Claimed.
- Legendary Survival Overhaul (not installed): #37 (open, compat request) and #39 below.
- ParCool (not installed): #45 (open, compat request).

Bugs:
- #39 "[1.20.1][Bug] 进入世界时发生不明原因崩溃" (crash on entering a world in survival, 1.20.1, Forge 47.4.16), open, opened 2026-03-16. The author attributes it to a Legendary Survival Overhaul update that 1.5.3 does not fit, and points to a 1.5.4 dev build that "may have fixed" it, distributed in a QQ group, not as a release. Claimed (author's reply). Not in this pack (no LSO), so it is a 1.20.1 crash report that the author attributes to another mod.
- #30 "Crash when enabling Stackable health bars in 1.20.1", closed (labels `bug`, `completed/waiting for release`). Measured by page text. The 1.5.2 entry of the version history names a fix for the stacked bar's ArrayIndexOutOfBound; the link to #30 is inference.
- #49 "[BUG] ... 吸收量显示方式配置修改无效" (absorption display setting has no effect), open, opened 2026-11-08, reported on 26.3 Fabric. Whether it also happens on 1.20.1 was not checked. Measured by page text.
- #46 "[BUG] Config keeps reseting", open, opened 2026-05-29, reported on 1.21.1 NeoForge. The reporter's log shows `asteorbar-client.toml` saving on each change. Not reproduced here.
- #43 licence: "prism launcher reports the license as All-Rights-Reserved" (open, `planned/in progress`). The jar's `mods.toml` has `license="All-Rights-Reserved"`, and the repository `LICENSE` and Modrinth say MIT. Measured by reading.

Heavy:
- Each frame the mob renderer runs `check()` for every living entity within 32 blocks, including `hasLineOfSight` (a ray cast) for entities that pass the other checks (Measured by reading `EntityRenderer.check`). Not measured in game; no frame-time issue on page 1 of the issue list (25 of 47).

Complicated:
- Many options (overlay style, layout, colours, absorption modes, mob bar sizes; `overlay`, `entity`, `hook` sections). Claimed by its size (Measured by the config builder). Heavy but no issue reports it.

Conflicting:
- Hooks of Iron's Spellbooks and Botania (section 6, on by default): AsteorBar replaces their mana bars when they are installed.

Game balance: none reported. The mod changes display, not health values.

## 9. Checks

`Func ✓ (read the source at 98e33ac and the jar's strings), Future ✓ (Modrinth, git ls-remote, issue list through WebFetch; GitHub API refused), DL MR+CF ✓ (CurseForge total by page text, not API), Build ✓ (jar metadata for Forge 1.20.1 read; not run in game: ~), Conf ✓ (151 installed jars with Mixin rows scanned, 0 hard conflicts; overlay-event overlap not scanned: ~)`

## 10. Not checked

- Not run in game: the number format and the text width at 1000+ HP, the Gnetum cache, ImmediatelyFast and Oculus interaction, the Botania and Iron's replacements, the load of the Botania mixin with the Botania jar present (it is present).
- The CurseForge API and the CurseForge file list (the 1.20.1 file is not on the page); CurseForge counts by page text only.
- The GitHub API (HTTP 403, no session access) and the repository's issue pages beyond page 1 (25 of 47 issues read). The 1.20.1 branch commits beyond `98e33ac` (none: branch head).
- The installed jars' event-level `PLAYER_HEALTH` references (the constant-pool scan lists names only; what each does was not read).
- Default keys of installed mods (F8, F10 taken by another mod) were not checked against the jar or a clean first launch.
- The wiki (GitHub wiki) was not read.
- `Gnetum` method `m_280421_` is not resolved to a name.
- Shared jar and source: the jar's classes were not compared byte by byte with a build of the source.
