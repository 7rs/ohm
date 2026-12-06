# Profile: Overflowing Bars (C2, slug `overflowing-bars`)

Topic: hp-display. Facts only; no comparison with other candidates. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/overflowing-bars/`, extracted in `profile-ob/x/`, Mixin scan in `profile-ob/cand.tsv` and `profile-ob/overlap.md`).

Stoppers: none. The 1.20.1 Forge file loads on Forge 47.x and Minecraft 1.20.1 per its `mods.toml` (Measured by reading, not run). It is the last 1.20.1 build of the project, and the 1.20.1 branch is in "Bugfixes only" status (see Release and Downloads).

## 1. Identity

- Name: Overflowing Bars. Slug: `overflowing-bars` (Modrinth). Modrinth project id `XD7XOrAF`. Kind: mod (client-side HUD mod, `mods.toml` `modId = "overflowingbars"`, version 8.0.1).
- Modrinth: https://modrinth.com/mod/overflowing-bars (Measured, API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/overflowing-bars (the URL is linked from the README; the page was read through WebFetch, not the API).
- Repository: https://github.com/Fuzss/overflowingbars (the GitHub name is `overflowing-bars`; both are in use). The repository is read only through WebFetch and the GitHub API (see Not checked). Licence: MPL-2.0 (Measured by reading, `LICENSE.md` in the jar; also Modrinth `license.id`).
- Official site: none found (Modrinth `wiki_url` null; the author's links are a Discord and social accounts in the Modrinth body, Claimed). Wiki: none found. Author: Fuzs (`authors` in `mods.toml`).
- Modrinth "source_url" and "issues_url" point at the repository and its issue tracker (Measured, API).

## 2. Release

- Newest 1.20.1 Forge file: `v8.0.1-1.20.1-Forge`, file `OverflowingBars-v8.0.1-1.20.1-Forge.jar`, published 2024-09-28 08:14:21 UTC, release type `release`, 73,689 bytes.
- Hash: sha1 `047ac47549ae0a21b05f70d74bcf436ee0221eef`. Measured: the local jar gives the same sha1 as the Modrinth version record (Measured, API and local `sha1sum`). sha512 not computed.
- Download URL (Modrinth CDN): `https://cdn.modrinth.com/data/XD7XOrAF/versions/w90XIUWB/OverflowingBars-v8.0.1-1.20.1-Forge.jar`.
- Loader and Minecraft range (Measured by reading `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, `displayTest = "IGNORE_ALL_VERSION"`. Dependencies: `forge` `[47.0.0,)` mandatory; `minecraft` `[1.20.1]` mandatory; `puzzleslib` `[8.0.0,)` mandatory. The `side = "BOTH"` lines are the side of those dependencies, not the side of this mod (see section 6).
- The jar also bundles (jar-in-jar, Measured by reading `META-INF/jarjar/metadata.json`): `puzzlesaccessapi-forge` 20.1.1 and MixinExtras 0.5.0.
- Other 1.20.1 Forge files on Modrinth (Measured, API): v8.0.0-1.20.1-Forge (2023-06-28, same loader), v7.0.0-1.20-Forge (1.20 only). Fabric builds exist for the same versions but are not used.
- Other branches (Modrinth API, Measured): 1.20.4 v20.4.0 (Forge and NeoForge, 2024-09-28, archived per the README); 21.x and 26.x (NeoForge and Fabric, 2025 to 2026). None of them is a Forge 1.20.1 build.
- Date of the file is the date of the 1.20.1 build; the Modrinth project `updated` date (2026-09-26) comes from the 26.3 files, not from 1.20.1.

## 3. Downloads and future

Downloads (counted 2026-12-06):
- Modrinth: 10,862,661 (Measured, API, project `downloads`).
- CurseForge: about 59.1 M (59,160,877 in the Details panel). Read through WebFetch (a model summary of the page), not the CurseForge API, which is unreachable from this session (error 522 in the candidate list). Claimed (WebFetch summary).

Last release and direction:
- Last 1.20.1 Forge file: 2024-09-28 (Measured, API). Last 1.20.1 changelog entry: `v8.0.1-1.20.1`, 2024-09-28, one fix: "Fix hearts turning black when mods batching together hud layers on the same z-level are installed" (Measured by reading `CHANGELOG.md`). The CHANGELOG has no entry after it for 1.20.1.
- README status (Measured, raw `README.md` from `raw.githubusercontent.com` via curl, the 1.20.x table): `1.20.1` row status "⚠️ Bugfixes only"; `1.20.4` "Archived"; `26.3.x` "Primary"; `26.1.x` "Maintained". So 1.20.1 is in bugfix-only status by the author's own table, and the README names no Forge build (the loader columns are Fabric and NeoForge).
- Project `updated` on Modrinth: 2026-09-26 (Measured, API). The newest files are 26.3.0 (Fabric and NeoForge, 2026-09-26). The 1.20.1 branch itself has not changed since 2024-09-28 in the Modrinth file list.
- Last commit on the repository: not read. GitHub API returned HTTP 403 (no access in this session); WebFetch of the repository page shows only the total of 43 commits and no date (Not checked).
- Open issues: 42 (GitHub issues page, WebFetch, Measured by a fetch of the page; 25 shown on page 1). Releases tab: empty in the WebFetch capture.
- Newest open issues (titles from the issue list page, Claimed through WebFetch): #58 "Suggestion: option to draw the armor bar on the right" (2026-11-24); #54 "Suggestion: compatibility with Heart Affects" (2026-07-26); #53 "Bug: compatibility with the Auto HUD mod" (2026-06-01); #51 "Bug: mod still displays after being uninstalled" (2026-04-03); #50 "Suggestion: support for overflowing saturation" (2026-03-05); #49 "Suggestion: rework the detailed armor bar" (2026-01-16); #48 "Suggestion: a way to track maximum health" (2026-01-08).
- Direction the author states (Claimed, Modrinth body and README): the primary branch is the 26.x line; no 1.20.1 feature work is stated. The repository's "1.20.1 Bugfixes only" row is the only statement on 1.20.1.

## 4. Function

- Purpose (Claimed, Modrinth description, and `mods.toml`): "Expand health, armor and armor toughness bars beyond vanilla. Nice and compact without confusing colors."
- What the code does (Measured by reading the bytecode of `fuzs/overflowingbars/client/handler/*` and `mixin/client/GuiMixin`):
  - Health: the mod cancels the vanilla player-health overlay through a Forge `RenderGuiOverlayEvent.Pre` for `VanillaGuiOverlay.PLAYER_HEALTH` (`GuiOverlayHandler`), and draws its own bar with `HealthBarRenderer.renderPlayerHealth` and `BarOverlayRenderer.renderHealthLevelBars`. The hearts are a copy of the vanilla heart drawing with layers: a new layer per 20 HP (one vanilla row) is drawn on the same ten-icon row, so the rows do not grow (Claimed, "Stack health beyond ten hearts without adding extra rows", and the code path above, read by names and call sites, not run). Absorption is passed into the same drawing (`maxAbsorption`, `currentAbsorption` names read).
  - Row counter: a number that counts the layers, not the HP (see section 5).
  - Armor: an armor bar drawn by `ArmorBarRenderer` in the `ARMOR_LEVEL` overlay (the event is handled in `GuiOverlayHandler`).
  - Toughness: a separate armor-toughness bar (`renderToughnessLevelBar`), with a config.
  - Experience: `GuiMixin` injects into `Gui.renderExperienceBar` (a `FIELD` read of `LocalPlayer.experienceLevel` and a `TAIL` injection) to move the level number above the bar when the option is on.
  - Chat: `ChatComponentMixin` `ModifyVariable` on `ChatComponent.screenToChatY` (the chat is moved above the armor bar, through `ChatOffsetHelper`).
- Mixins: `overflowingbars.common.mixins.json` lists the classes only under `client` (`client.ChatComponentMixin`, `client.GuiMixin`), so the server loads no Mixin (Measured by reading).
- What it does not do (Measured by reading, plus the open issues):
  - It prints no player-health number. There is no HP text, no max-HP text and no "current / max" display in the classes (the only number it draws is the row count). The author's README only says "a numeric indicator showing exactly how many layers are present" (Claimed).
  - It does not show the maximum health. Open issue #48 asks for this ("a way to track maximum health", 2026-01-08, label enhancement, not closed by the author; a reply on 2026-03-05 proposed "a/b" and the author said it did not solve it).
  - It does not change the entity bars (mobs, mounts) and does not change the hunger bar (issue #50 asks for saturation; a separate issue #26 asks for mounts).
  - The Modrinth text says that for proper support of armor and toughness above the vanilla limits one should install AttributeFix (Claimed). The pack ships AttributeFix 21.0.5 (`installed/attributefix/AttributeFix-Forge-1.20.1-21.0.5.jar`, Measured by name only).
- Where the description and the source disagree: the description says the bars are "compact" and "stack bars into clear layers", which the code does. The Modrinth text says "Customizable Layout ... Adjust positioning" and "Stays compact even with very high health"; the config has no position or size option for the health bar other than the toughness shift (see section 5), so "adjust positioning" is limited to the toughness bar shift and the left side (Measured by reading the config fields).
- Category: HUD / visual (health, armor and toughness bars). Client only.

## 5. Defaults

Config (Measured by reading the constructors and annotations of `fuzs/overflowingbars/config/ClientConfig*.class`; the file is generated at first run and was not run). Puzzles Lib writes the file; the README gives the name `overflowingbars-client.toml` (Claimed).

- `health` (IconRowConfig): `allowLayers = true` (layers on: the feature is on by default), `allowCount = true` (row counter on), `colorizeFirstRow = false`, `inverseColoring = false`.
- `armor` (ArmorRowConfig extends IconRowConfig): `skipEmptyArmorPoints = true`; the other fields inherited from IconRowConfig.
- `toughness` (ToughnessRowConfig): `armorToughnessBar = true` (separate toughness bar on), `toughnessBarRowShift = 0` (IntRange -5 to 5; the description says "has no effect on Forge"), `leftSide = false`.
- `rowCount` (RowCountConfig): `rowCountColor = WHITE` (ChatFormatting list), `forceFontRenderer = false`, `countFullRowsOnly = false`, `alwaysRenderRowCount = false` (the counter shows only when more than one row exists), `rowCountX = true` (an "x" before the number).
- Top level: `moveChatAboveArmor = true`, `moveExperienceAboveBar = true`. Category `general`.
- There is no numeric option for the row limit, the row height, the number of icons per row, or the text of the health number (no such field in the classes).

Main feature: the layered (compressed) health bar is on by default (`allowLayers = true`). The row counter is on by default only when there is more than one row (`alwaysRenderRowCount = false`).

Key bindings: none. The jar has no `KeyMapping` or keybind class (Measured by grep of the extracted classes). Nothing to add to `keybindings.txt` or `extra/options.txt`.

Pack state: `overflowing-bars` is not in `modpacks/ohm/mods/` or in any `config/` file of the pack (Measured by grep of `modpacks/ohm/`). It is only a candidate.

## 6. Dependencies and side

- Forge 47.x: required `[47.0.0,)`; installed Forge 47.4.28 (pack). In range.
- Minecraft `[1.20.1]`: pack 1.20.1. In range.
- Puzzles Lib (`puzzleslib` `[8.0.0,)`): installed as `installed/puzzles-lib/PuzzlesLib-v8.1.36-1.20.1-Forge.jar`, `modId = "puzzleslib"`, `version = "8.1.36"` (Measured by reading `mods.toml`). In range. Puzzles Lib 8.1.36 requires `puzzlesaccessapi` (mandatory, `*`), which it bundles as jar-in-jar 20.1.1 (Measured by reading `META-INF/jarjar`). So no separate install is needed. Puzzles Lib's own `displayTest` is `MATCH_VERSION` (from the notes, `.claude/refs/notes.md:66`), so client and server must run the same Puzzles Lib version, which the pack does.
- MixinExtras 0.5.0 bundled in Puzzles Lib (jar-in-jar, Measured).
- No other dependency. Optional: none in the Forge jar (the Modrinth 1.20.1 Forge version record lists only Puzzles Lib as required, Measured by API).
- Side: the mod is client only. Evidence: Modrinth `client_side = required`, `server_side = unsupported`, `environment = client_only` (Measured, API); the Mixin config lists its Mixins only under `client` (Measured by reading). The `side = "BOTH"` in `mods.toml` is the side of the three dependencies, not of this mod. Packwiz side for the metafile: `client` (inference from the two items above; the packwiz metafile was not made).
- Puzzles Lib is installed and `side = "both"` (`.claude/refs/notes.md:66`), so no change is needed for it.

## 7. Conflicts with the installed mods

Mods with the same function: none installed. Installed mods that touch the health or experience HUD (names only, from `installed-mixins.tsv` and the install list): Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`, `renderCrosshair`), Superb Warfare (its own overlays), Iron's Spells (`renderExperienceBar` Inject HEAD, `renderJumpMeter`), Steam 'n' Rails (`renderExperienceBar` Inject HEAD), VanillaBackport (`renderExperienceBar` Inject INVOKE), Immersive UI (`renderHotbar` Inject and ModifyArg, `ForgeGui.render` Inject). These mods have no options that draw a player-health number.

Options the installed mods already ship that the candidate would overlap: none for the player-health number. The pack has no HUD health setting: `.claude/refs/settings.md` and `modpacks/ohm/config/` have no key for this (Measured by grep for "overflow", "health", "hearts" under the pack config folders; only the caps of Heart Crystals and Healing Pretty Good, which are not displays).

Mixin scan (Measured): the candidate jar has 5 Mixin rows (2 `CLASS` rows and 3 injectors: `ChatComponentMixin` ModifyVariable `screenToChatY`; `GuiMixin` Inject `renderExperienceBar` at `FIELD LocalPlayer.experienceLevel:I`, and at `TAIL`). `installed-mixins.tsv` holds 195 installed jars, 151 with Mixins, 11,274 rows (the index of the researcher). `mixin_overlap.py` against that index:
- Pairs on the same method: 6 (both `Gui.renderExperienceBar` injectors against three installed mods).
- Hard-conflict rows (the same `Redirect` or `ModifyConstant` call, or an `Overwrite` on a hooked method): 0 of 6.
- Shared method `Gui.renderExperienceBar` with `create-steam-n-rails` (`MixinGui`, Inject HEAD), `irons-spells-n-spellbooks` (`GuiMixin`, Inject HEAD) and `vanillabackport` (`GuiMixin`, Inject INVOKE). These are `@Inject` callbacks, not hard conflicts. Their order relative to the candidate's `FIELD` and `TAIL` injects is not known; not checked in game.
- `ChatComponent`: installed `immediatelyfast` (`MixinChatHud`, Inject `m_280165_`) and `placebo` (`ModifyConstant` on `logChatMessage`). Not the same method name as the candidate's `screenToChatY`, so no overlap by name. Not checked whether `m_280165_` is the same method at runtime (the mapping was not resolved).
- Forge event hooks (not in the Mixin index): the candidate cancels the `PLAYER_HEALTH` overlay event in its handler (`setCanceled` is in the health path of `GuiOverlayHandler`; the condition was not traced) and handles `ARMOR_LEVEL`. Installed mods that hook the same vanilla overlays through Mixin: ImmediatelyFast (`ForgeGui.renderArmor`, `renderAir`, `renderFood`, `renderHealthMount`), Immersive UI and Oculus (`ForgeGui.render`), Embeddium and BetterF3 (`ForgeGui.renderHUDText`). Their interplay with a canceled overlay event is inference only (not run).
- Gnetum (GUI cache, `gnetum-2.5.1+1.20.1-forge.jar`): its `ForgeGuiMixin` wraps `ForgeGui.render` (`m_280421_`, `WrapOperation`, INVOKE) and its classes reference `RenderGuiOverlayEvent.Pre`/`Post`, `GuiOverlayManager.getOverlays`, and `VanillaGuiOverlay` names (Measured by reading the class strings). Gnetum caches the overlays in order and draws them as one pass. Whether the candidate's cancelled `PLAYER_HEALTH` and its own draw are cached correctly is not tested (unverified). No hard conflict with Gnetum by Mixin name.
- Immersive UI, Embeddium, Oculus, Shoulder Surfing, BetterF3, Aether, Heart Crystals and Jade: no hook on the candidate's two target methods (`Gui.renderExperienceBar`, `ChatComponent.screenToChatY`). Aether's accessors `healthBlinkTime` and `lastHealthTime` are on `Gui`, which the candidate does not touch.
- Known conflicts from the issues list (titles only, see section 8): Double Hotbar (#33), Cold Sweat (#39), Alex's Caves irradiated effect (#43), Inventory Profiles Next (#42), Auto HUD (#53), Heart Affects (#54), Quark item share (#36, visual).

Notes on fit with the pack's goal (facts only): Overflowing Bars does not print the HP number. At 1160 HP its row counter would read about 58 (ceil(1160 / 20) = 58, see section 5); at 180 HP about 9 (Measured by reading the row logic, not run; the count is the number of 20-HP layers). It keeps the ten-icon row, so the bar height does not grow with max health (Claimed and by code).

## 8. Issues

Cited by issue number. Titles and dates from the issue list (WebFetch); bodies read where stated.

- Compatibility: #53 "compatibility with the Auto HUD mod" (bug, 2026-06-01, open); #54 "compatibility with Heart Affects" (suggestion, 2026-07-26, open); #43 "incompatibility with Alex's Caves irradiated effect" (bug, 2025-08-20, open); #39 "incompatible with Cold Sweat" (bug, 2025-05-07, open); #33 "incompatible with Double Hotbar" (bug, 2024-11-08, open); #38 "compatibility with the Raised mod?" (suggestion, 2025-04-12, open); #28 "Auto HUD support (partly works already)" (2024-08-02, open); #27 "compatibility with First Aid?" (2024-07-26, open; First Aid is not installed).
- Conflicting: #42 "problem with Inventory Profiles Next" (bug, 2025-08-20, open; title only); #33 (above).
- Bugs on the 1.20.1 Forge build (the issue states v8.0.1, Forge, 1.20.1, read in the body): #37 "`move_chat_above_armor` option has no effect" (opened 2025-01-31, open, no maintainer reply). Other bug titles: #34 "remaining quantity not visible when heart style changes" (2024-11-17, open); #29 "chat becomes one pixel tall on servers" (2024-10-07, open); #36 "visual error when sharing items in chat (Quark)" (2024-12-23, open); #51 "mod still displays after being uninstalled" (2026-04-03, open); #31 "crash: null pointer exception, conflict with Effortless Building configuration GUI" (2024-10-15, open; the reporter uses Overflowing Armor Bars 3.0.0 on 1.18.2, so the version is not 1.20.1; no fix or maintainer reply).
- Heavy: none in the titles. Not checked for performance (no issue with a performance title was found in the list of 25; the list was not read in full).
- Complicated: none in the titles.
- Game balance: none. #48 asks for a max-health display (not a balance issue, but the gap the topic needs; open since 2026-01-08; the author reports that a bar display hides lost health, read from the body).
- Feature requests that touch the topic (open): #48 "a way to track maximum health"; #58 "option to draw the armor bar on the right"; #49 "rework the detailed armor bar"; #44 "API so other mod HUDs can render over hearts" (2025-11-05).

## 9. Checks

`Func ✓ · Future ~ · DL MR+CF ~ · Build ✓ · Conf ✓ (195 jars scanned, 151 with Mixins; 0 hard conflicts)`

- Func ✓: the purpose, the Mixins and the handlers were read in the jar (Measured by reading); no run.
- Future ~: Modrinth dates and the README row read; the repository's last commit date and the GitHub issue body set not read (GitHub API 403; WebFetch only).
- DL MR+CF ~: Modrinth 10,862,661 (API); CurseForge about 59.1 M from WebFetch, not the API.
- Build ✓: Forge 1.20.1 build, `mods.toml` read, sha1 equal to the Modrinth record, Puzzles Lib in range.
- Conf ✓: 195 installed jars scanned against the index; 0 hard conflicts; 6 pairs on `Gui.renderExperienceBar` with three Inject mods (not hard).

## 10. Not checked

- Run in game: nothing was started. The row counter at 180 and 1160 HP, the layer drawing, absorption and the order of the injectors on `renderExperienceBar` are read from bytecode only.
- The generated config file: the defaults are read from the constructors; the TOML file and its comments are not generated (no run).
- Repository (GitHub API 403): last commit date, release tags, commit count (WebFetch says 43 commits), and the issue bodies beyond #37, #31, #48 are not read.
- CurseForge: the file list, the 1.20.1 files and the counts come from a WebFetch summary, not from the API (API unreachable: HTTP 522 in the candidate run). The WebFetch summary said no 1.20.1 Forge file is listed on the first page; not verified in the file list.
- Gnetum GUI cache and ImmediatelyFast batching with the candidate's cancelled overlay events: not run.
- Overlap by name only: the Mixin scan compares names as written (`m_280165_`, `m_280421_` are intermediary-style names that the scanner does not map to Mojmap), so the ChatComponent and ForgeGui overlaps are read by hand, not by method body.
- AttributeFix's own max value and its effect on the candidate's row count at 1000+ HP: not read (AttributeFix 21.0.5 is installed; its code not read).
- No sha512 computed.
