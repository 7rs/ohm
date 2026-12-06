# Profile: BiaoHealthBarX (C11)

Topic: hp-display. Slug: `biaohealthbarx`. Profiled 2026-12-06. Facts only: no ranking, no comparison with other candidates.

Summary of what was measured: the Forge 1.20.1 jar loads on paper (mods.toml, Mixin config, class version 61 = Java 17). It shows the player's current health as a centred number, but the number is health plus absorption, not max health. It removes the vanilla heart row entirely and draws a single fixed-width bar, so it does not compress or stack the hearts. It is client-only, has no config and no key binding, and is on by default.

Evidence labels used below: Measured (command output or a value I produced by running code), Measured by reading (bytecode or source read by me), Claimed (author's or listing text), inference (my reasoning from the labelled facts).

## 1. Identity

- Name: BiaoHealthBarX. Slug: `biaohealthbarx` (metafile name). Modrinth slug: `biaohealthbarx.biaocraftstudio`. Kind: mod.
- Modrinth: https://modrinth.com/mod/biaohealthbarx.biaocraftstudio (project id `Tx8UVHVY`, Measured: Modrinth API).
- CurseForge: no listing found. A WebSearch returned no CurseForge page for the mod (Measured). A hosting-provider page (mado-hosting.com) lists it for Forge and Fabric 1.20.1; that is an ad page and was not read further (Claimed, not used).
- Repository: https://github.com/PATHfrost11/BiaoHealthBarX (Modrinth `source_url`, Measured by the API). Shallow clone at `bfc8e6d` (HEAD, Measured: `git clone --depth 1`). The repository has no tag, so no tag matches the jar's version; `gradle.properties` says `mod_version=0.1.0` and the forge source matches the jar's bytecode (Measured by reading, see section 4).
- Official site and wikis: none. Modrinth `wiki_url` and `discord_url` are empty (Measured). The README links only a Discord server (Claimed).
- Author / team: BiaoCraft Studio; one Modrinth team member, `PATHfrost11` (Measured: Modrinth members API). Followers: 2 (Measured).

## 2. Release

- Newest 1.20.1 Forge file: version `0.1.0`, file `BiaoHealthBarX-forge-0.1.0.jar`, 10,320 bytes.
- Date: 2025-11-29 10:03:49 UTC (Modrinth `date_published` of the version, Measured). The project was published 2025-11-29 09:25:58 UTC (Measured).
- Release type: `release` (Measured, Modrinth API).
- Hashes (Measured: I downloaded the file from the Modrinth CDN and hashed it; both match the Modrinth values):
  - sha512 `e8037fb62f413cf2d6c6a3e04ec8826b4da0055efebbd78348dc49d6930c58e85b917a49372258326b129d6ee393753099444923c3037968509d2dbcc77b09c2`
  - sha1 `141a1f0b2d13b122cbb7b1d258cd4999595b73b3`
- Loader and Minecraft range as `mods.toml` reads in the jar (Measured by reading): `modLoader="javafml"`, `loaderVersion="[47,)"`. `[[mods]] modId="biaohudx"`, `version="${file.jarVersion}"` (the jar's manifest version is `0.1.0`, inference from the repository's `mod_version`). Dependencies: `forge [47,)` mandatory, `minecraft [1.20.1]` mandatory, both `side="CLIENT"`. The mod has no `clientSideOnly` key and no `displayTest` key.
- Modrinth lists the same file as `loaders: ["forge"]`, `game_versions: ["1.20.1"]` (Measured). Its second version `0.1.0` is a Fabric file (`BiaoHealthBarX-fabric-0.1.0.jar`, `loaders: ["fabric"]`, same date). The Fabric file is not used here.
- Does it load on Forge 1.20.1? Inference from the reading: `loaderVersion` `[47,)` covers Forge 47.4.28, the minecraft range is 1.20.1, and the class files are major version 61 (Java 17, the level Forge 1.20.1 runs). Not run in the game: no stopper found, but the load is unverified in the game (Not checked, section 10).
- Jar contents (Measured by reading `unzip -l`-equivalent listing): `com/biaocraft/biaohudx/forge/` with `BiaoHudXForge`, `client/HudOverlay`, `hud/HealthBarRender`, `mixin/GuiMixin`, `util/GuiUtil`; `biaohudx.mixins.json`; `BiaoHealthBarX-forge-forge-refmap.json`; `META-INF/jars/BiaoHealthBarX-common.jar` (Jar-in-Jar, 1,205 bytes, one class `CommonInit`, Fabric manifest with `Fabric-Minecraft-Version: 1.20.1`; no mixin, no mods.toml inside it: a library, not a second mod (inference from its contents)).
- No config file ships in the jar (Measured: no `*.toml`/`*.json` config other than mixin, refmap and mods.toml).

## 3. Downloads and future

- Modrinth downloads: 1,288 on 2026-12-06 (project API, Measured). Earlier reading in the candidate table: 1,287.
- Modrinth followers: 2. Modrinth `updated`: 2025-11-29 (Measured).
- CurseForge download count: not available (no CurseForge listing found).
- Last release: 0.1.0, 2025-11-29 (Forge and Fabric builds, Measured). No later version on Modrinth.
- Last commit: `bfc8e6db3497add596927103ac8cc48c9cfb162a`, committer date 2026-09-01 08:36:51 +07:00, message "Add README content for BiaoHealthBarX mod" (Measured: shallow clone). The shallow clone shows one commit only; the GitHub page shows 3 commits in total (Measured by WebFetch of the repository page, Claimed as a count of that page). The last commit's message says it only adds README text (Claimed by the message; not checked against the diff). Repository activity is therefore 2026-09-01 for the last commit, but no new jar since 2025-11-29 (Measured).
- GitHub issues: 0 open, the closed count is not shown on the page (Measured by WebFetch of the issue page, page text). No issue numbers exist to cite.
- GitHub releases: the page says the Releases section is empty (Measured by WebFetch, page text).
- Direction stated by the author: none beyond the Modrinth and README text (Claimed): "clean, modern RPG-style health bar". No roadmap found.
- Note: the GitHub API returned HTTP 403 for this session (`gh api`), so the repository data above comes from the shallow clone and the web page, not from the API.

## 4. Function

What it is for (Claimed, Modrinth description, Thai and English text): "replaces Minecraft's classic hearts with a clean, modern RPG-style health bar: a long red HP bar with a centered numeric value".

What the source and the bytecode do (Measured by reading the source at HEAD and the jar's bytecode, both agree):

- Removes the vanilla heart row: `GuiMixin` injects at the HEAD of `Gui.renderHearts` (intermediary/SRG name `m_168688_`) and calls `ci.cancel()` (Measured by reading the jar and the source). `renderHearts` draws the hearts, the absorption hearts and, in vanilla 1.20.1, the hardcore hearts (vanilla behaviour, inference from the method's role; not run).
- Draws a horizontal bar and a number: `HealthBarRender.renderHealthBar` (Measured by reading, bytecode and source):
  - `health = player.getHealth()`, `absorption = player.getAbsorptionAmount()`, `healthPlusAbs = health + absorption`, `maxHealth = player.getMaxHealth() + absorption`.
  - Fill width = `min(barWidth, round(healthPlusAbs / maxHealth * barWidth))`, with `barWidth = 78` px (bytecode constant `bipush 78`). Fill colour is a red bar (`genColorInt` with fixed RGB values); a yellow part is drawn for absorption (Measured by reading).
  - Number text: `("" + Math.ceil(healthPlusAbs * 10f) / 10f).replace(".0", "")`. The number is current health plus absorption, rounded up to one decimal, drawn with `GuiGraphics.drawString` at scale 0.8, white, no shadow, centred on the bar (Measured by reading the bytecode, the source `HealthBarRender.java:49`).
  - Max health is not printed. Only the bar's fill uses it.
- Position: `x = screenWidth / 2 - 91`, `y = screenHeight - 39`, the same row as the vanilla hearts (Measured by reading, source `HealthBarRender.render`). It is drawn left of the hotbar; food, air and armour rows are not touched by this mod (Measured: no other injection in the jar).
- Drawing path: `HudOverlay` (client, `@Mod.EventBusSubscriber(Dist.CLIENT)`) subscribes to `RenderGuiOverlayEvent.Pre`: when the overlay is `VanillaGuiOverlay.PLAYER_HEALTH` and `mc.gameMode.canHurtPlayer()`, it cancels it (Measured by reading). It subscribes to `RenderGuiEvent.Post` and calls `HealthBarRender.render` when `!mc.options.hideGui` and `canHurtPlayer()` (Measured by reading).
- The mixin on `Gui.render` (`@Inject TAIL`, `GuiMixin.biaohudx$render`) also calls `HealthBarRender.render`. Forge 47.4.28 overrides `render` in `ForgeGui` (method `m_280421_` in the Forge jar) and does not call `super.render` (Measured by reading: `javap` of `net/minecraftforge/client/gui/overlay/ForgeGui.class` from `forge-1.20.1-47.4.28-universal.jar`, sha1 `1c2208dc1db2a61ddb6d5dcbe8eae4fd44629e9d`, downloaded from maven.minecraftforge.net). So in Forge the `Gui.render` TAIL injection is not reached by `ForgeGui` (inference from the bytecode). The bar is drawn once, from `RenderGuiEvent.Post`. This is inference from the bytecode; the game was not run.
- Vanilla `ForgeGui.renderHealth` calls `m_168688_` (`renderHearts`) (Measured by reading the Forge jar), so the mixin cancel is the path that removes the vanilla hearts when `PLAYER_HEALTH` is not already cancelled by `HudOverlay`. Both paths cancel the same overlay; they do not fight (inference).

What it does not do or cannot do (Measured by reading unless labelled):
- It does not show max health as a number. The number is health plus absorption. A player with 160 max and 20 absorption shows "180" (Measured by running the same formula in Java: `160+20 -> 180`).
- It does not compress or stack hearts. It removes the heart row and draws a bar of fixed width (78 px). Above 160 HP the vanilla hearts issue (`.claude/refs/issues.md:490`) is not present, because the hearts are not drawn. The bar's precision is one fill pixel per about `maxHealth / 78` HP (inference: at 1160 max it is about 15 HP per pixel; the number itself is exact to 0.1).
- Number format at large values (Measured by running the same formula in Java 17): `1160 -> 1160`, `1000000 -> 1000000`, `9999999 -> 9999999.2`, `10000000 (1e7) -> 1E7`, `16777216 -> 1.6777216E7`, `1e8 -> 1E8`. Java's `Double.toString` switches to scientific notation at 10^7, so a player at 10 million HP or more sees "1E7"-style text, not digits. AttributeFix's 1,000,000 cap stays below that threshold (inference). 9999999.x values show a decimal (ceil to 0.1).
- Rounding is up (ceil), so 179.96 shows "180" and 12.34 shows "12.4" (Measured by running the formula).
- It does not change the absorption hearts: they are part of `renderHearts`, so they are removed. Absorption is added into the number and the yellow part of the bar (Measured by reading).
- It does not change the hardcore heart style (inference: the same method).
- It does not show mount health, food, or armour (Measured: no hooks for them).
- Hidden when `hideGui` (F1) and when `canHurtPlayer()` is false (the source gate; the exact game modes for which it is false were not checked; creative is hidden in vanilla too).

Where the description and the source disagree:
- "precise, easy-to-read health information": the number is rounded up to 0.1 and includes absorption; the max is not shown (Measured: source). The description does not say it includes absorption.
- "RPG-style": the bar has a fixed width (78 px), so it cannot show a large range with fine steps (inference).
- README and Modrinth describe a "centered numeric value": matches the source (Measured).

Category: HUD replacement for player health (Claimed by the Modrinth categories: `optimization`, `technology`, `utility`; the categories do not describe a HUD). The category tags are Modrinth's, not checked against the function.

## 5. Defaults

- Settings: none. No config file, no options screen, no config class in the source or jar (Measured: source grep for `config` and `option` gave nothing).
- The main feature (the bar and the removal of the hearts) is on as soon as the mod loads. There is no switch (Measured by reading).
- Key bindings: none. A source grep for `KeyMapping`/`key` found no key binding (Measured). Nothing to set in `keybindings.txt`, nothing in `extra/options.txt`. The key rule in `.claude/refs/notes.md` does not apply.
- Hardware-dependent values: none.

## 6. Dependencies and side

- Required mods: Forge `[47,)` and Minecraft `[1.20.1]` only (Measured: mods.toml). Both are provided by the pack (Forge 47.4.28, Minecraft 1.20.1). No other required mod, so no installed library is needed (Measured: no `dependencies` entry for another modId).
- Optional mods: none declared in the mods.toml (Measured).
- Installed-mod dependency status: Forge OK, Minecraft OK. Nothing to install.
- Side: client only. `mods.toml` marks both dependencies `side="CLIENT"`. The Mixin config is `"client": ["GuiMixin"]` (Measured by reading `biaohudx.mixins.json`), so the mixin is only applied on the client. `HudOverlay` is `Dist.CLIENT` (Measured). Modrinth `client_side: required`, `server_side: unsupported` (Measured). Metafile `side = "client"` (inference from the above; the pack's rule for client-only mods).
- Server: nothing to install (the mod is not on the server).

## 7. Conflicts with the installed mods

### Mods with the same function, and options the installed mods already ship

- No installed mod replaces the player's health with a bar or a number on the HUD. The candidate table (`candidates.md`) names the installed mods that show something about health, none of which is a player number on the hearts row: Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`, entity bar), Superb Warfare (its own HUD overlays), Iron's Spells (mana and cast bars), Gravestone (`HUDHandlerGraveStone`), L2 Hostility (`DifficultyOverlay`, `MobHealthCondition`), Doggy Talents (`LowHealthStrategySwitch`). Named from the candidate table, not read by me.
- Installed options that already cover this: none found in `modpacks/ohm/config/` (`heart_crystals.json`, `healpgood-common.toml`, `improvedmobs/common.toml` and the other config files have no HUD or health display key; see `candidates.md`, "No mod", not re-read by me).

### Mixin scan of this jar against the installed index

- Command: `mixin_scan.py` on `BiaoHealthBarX-forge-0.1.0.jar` gives 3 rows (Measured): `GuiMixin`, target `net.minecraft.client.gui.Gui`, `Inject render TAIL`, `Inject renderHearts HEAD`, plus the class row. Output: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/cand/biaohealthbarx/cand_mixins.tsv`.
- Command: `mixin_overlap.py` against `installed-mixins.tsv` (11,274 rows from 151 jars with Mixins; the other 44 of the 195 installed jars have no Mixin rows, Measured in the index): result `{BiaoHealthBarX-forge-0.1.0.jar: (5 pairs, 0 hard)}`. Output: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/cand/biaohealthbarx/overlap.md`.
- Hard-conflict rows: **none** (0 of 5 pairs). The 5 pairs are all on `Gui.render`, none of them a `Redirect`/`ModifyConstant` pair on the same call, none an `Overwrite`:
  - `Gui render`: embeddium (Redirect), iceandfire-ce (Inject), immersive-ui (Inject), oculus (Inject), small-ships (Inject). Shared method, not hard.
  - Note: the candidate's `Gui.render` inject does not run under Forge (section 4), so this overlap is most likely inert (inference).
- `renderHearts`: no installed mixin row on `Gui.renderHearts` (Measured: the index has no `renderHearts` row, the overlap found no pair for it).
- Not scanned by the Mixin index: Forge event listeners. A string scan of the 195 jars in `installed/` (constant pool, Measured) found `PLAYER_HEALTH` (the overlay this mod cancels) in: Balm (`ForgeBalmClientEvents`), Goety (`ClientEvents`), Immersive Vehicles (`InterfaceEventsEntityRendering`), L_Enders_Cataclysm (`ClientEvent`), PuzzlesLib (`RenderGuiElementEvents`). The classes were not read; `.claude/refs/notes.md` (the hp-display entry) says Cataclysm and Goety cancel `PLAYER_HEALTH` and redraw the hearts under some effects. Both would overlap this mod on the same overlay: a cancel and a redraw of the same overlay (not a Mixin hard conflict; behaviour not run).
- `Gnetum` (`gnetum-2.5.1+1.20.1-forge.jar`): `ForgeGuiMixin` `WrapOperation` on `ForgeGui.m_280421_` (the `IEventBus.post` inside `ForgeGui.render`), and `ForgeGUIEventMixin` on `RenderGuiOverlayEvent`. Gnetum wraps the event post; the bar draws in `RenderGuiEvent.Post`, which is inside that wrapped post (inference from the Gnetum class names and the Forge bytecode). Gnetum caches the HUD in a framebuffer (`FramebufferManager`, `markForCatchUp`, `needsCatchUp`, `uncached` profiler section, Measured by constant names and calls). Whether the cached frame refreshes the number at the health change rate was not measured (not run). Gnetum's config (`config/gnetum.json`) is not in `modpacks/ohm/config/` (Measured: no file), so Gnetum runs with its defaults.
- Embeddium, Oculus, ImmediatelyFast, Immersive UI, Shoulder Surfing, BetterF3, Aether, Iron's Spells, Heart Crystals: no hard-conflict row (the index scan above). Aether's `AetherOverlays` has its own private `renderHearts` (life shard hearts, Measured by javap); it does not call `Gui.renderHearts`, so the cancel does not hit it (Measured, one class read). Its life-shard hearts are drawn in its own overlay, whose order against the bar was not checked.
- Heart Crystals (`maxLife` 120, from the records): no Mixin on the HUD (index: no row).

## 8. Issues

- Compatibility: none found. No GitHub issue (0 open; the closed count is not shown, WebFetch of the issues page). No Modrinth issue link (`issues_url` empty, Measured). No conflict report in the reviews seen (Modrinth page text, Claimed).
- Conflicting: the mod cancels `PLAYER_HEALTH` and draws on `RenderGuiEvent.Post`, so any installed mod that draws a health overlay on the same overlay (Cataclysm, Goety, see section 7) may show its own hearts or bars at the same time. Not tested (not run).
- Bugs: none reported (Claimed: no issue). Found by reading: the `Gui.render` TAIL injection is dead code under Forge 47.4.28 (inference from the bytecode, section 4). No functional bug found by reading.
- Heavy: not measured. The render code is a few `fill`/`drawString` calls per frame (Measured: bytecode, no loops), so the cost is not expected to be large (inference).
- Complicated: no config, no keys (Measured).
- Game balance: none. The mod does not change the health values, only the display.
- Numeric and display limits (not a reported issue, read from the source): the number is health plus absorption, the max is not printed, a bar of 78 px fixed width at 1160 HP is about 15 HP per pixel, and the number switches to scientific notation at 10^7 (section 4).
- Licence conflict (Measured): Modrinth `license` is `LicenseRef-All-Rights-Reserved` with no name or URL; the `mods.toml` says `license="LGPL-3.0"`; the repository has no `LICENSE` file in its listing (Measured by the clone's file list). The two licences disagree. Redistribution through the pack is only the metadata that points to the Modrinth CDN (inference: packwiz stores the URL and hash; the pack does not host the jar).
- Maintainer: one member, a small follower count (2 followers, Measured): a single-maintainer project.

## 9. Checks

`Func ✓ | Future ~ (last commit 2026-09-01 read, last release 2025-11-29, 0 open issues; GitHub API 403, shallow clone and WebFetch only) | DL ~ (MR 1,288; no CurseForge listing found) | Build ✓ (jar read, Forge `mods.toml`, Mixin config, hash checked; not run in the game) | Conf ✓ (151 installed jars with Mixins scanned against the index; 195 jars string-scanned for PLAYER_HEALTH and renderHearts; 0 hard conflicts)`

## 10. Not checked

- Not run in the game: no client start, no screenshot, no check of the number, the bar, the overlap with the armour row or with the food row, or the Gnetum cache timing. The behaviour above is from the bytecode, the source and a Java run of the text formula.
- GitHub API blocked (HTTP 403 for this session): no issue list with numbers, no commit count from the API, no release list from the API. The page via WebFetch gave 3 commits and 0 open issues; the closed issues were not listed.
- CurseForge: no listing found (WebSearch, no CurseForge page); no file list, no download count.
- The Forge event listeners of the installed mods that also touch `PLAYER_HEALTH` (Balm, Goety, Immersive Vehicles, L_Enders_Cataclysm, PuzzlesLib) were found by a string scan only; their classes were not read. Whether they cancel or redraw the same overlay was not measured.
- Gnetum's cache timing and whether the number refreshes inside it: not measured.
- The exact game modes for which `canHurtPlayer()` is true: not checked (only the source gate).
- The Forge 47.4.28 `ForgeGui` bytecode was read from the Forge universal jar downloaded from maven.minecraftforge.net (sha1 `1c2208dc1db2a61ddb6d5dcbe8eae4fd44629e9d`); the mapping of `m_` names to vanilla names was not checked against the Mojmap names.
- The Modrinth Thai and English text was read from the API, not from a rendered page; the screenshot on Modrinth was not viewed.
- No licence text: the repository has no `LICENSE` file in the shallow clone, and the licence choice on Modrinth and in the `mods.toml` is not settled (section 8).
