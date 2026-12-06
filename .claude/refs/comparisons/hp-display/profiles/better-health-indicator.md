# Profile: Better Health Indicator (C13, slug `better-health-indicator`)

Topic: hp-display. Facts only; no comparison with other candidates. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (candidate jars in `cand/better-health-indicator/`, extracted jar in `x/better_health_indicator-forge-1.20.1-1.0.0+mc1.20.1/`, source clones in `src/bhi/` (main) and `src/bhi-nf/` (feature/neoforge-support)).

Top line: the newest 1.20.1 Forge-tagged file loads on Forge by reading (`mods.toml` is `javafml`), so the profile is not stopped. It is a file named `neoforge` (see Release).

## 1. Identity

- Name: Better Health Indicator (`modId` `better_health_indicator`, author WJZ_P in `mods.toml`).
- Slug: `better-health-indicator`. Kind: mod (client-only).
- Modrinth: https://modrinth.com/mod/better-health-indicator (project id `YWmFykpl`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/better-health-indicator (page exists; read through WebFetch, not the API).
- Repository: https://github.com/WJZ-P/Better-Health-Indicator (AGPL-3.0 or later; Modrinth license `AGPL-3.0-or-later`, GitHub page says AGPL-3.0). Measured (Modrinth API), Claimed for the GitHub page (WebFetch).
- Official site or wiki: none found. Modrinth `wiki_url` is null, `discord_url` is null. Claimed: the README is the only documentation.
- Repository branches (`git ls-remote`, Measured): `main` (HEAD `6f39e58`, 2026-07-17 05:01 -06:00), `feature/neoforge-support` (HEAD `02b00f4`, 2026-07-20 23:51 -06:00). No tags, no releases.

## 2. Release

- Newest file for Minecraft 1.20.1 with the `forge` loader on Modrinth: version `1.0.0+mc1.20.1` (version id `r5ZzCx1c`), published 2026-08-16 02:31:48 UTC, release type `release`, Modrinth downloads 1,160 for this file. Measured (API).
  - File name: `better_health_indicator-neoforge-1.20.1-1.0.0+mc1.20.1.jar`, size 198,349 bytes.
  - sha512 `39d62830d11ade5d45c8df318d8d89f8537fc342...` (sha1 `9756b022...`). Measured: the local sha512 matches the Modrinth value.
  - Its `META-INF/mods.toml`: `modLoader="javafml"`, `loaderVersion="[47,)"`, `clientSideOnly=true`, `forge` `[47.1.106,)`, `kotlinforforge` `[4.11,5)` mandatory, `cloth_config` `[11.1.136,)` optional. No `neoforge.mods.toml`. Measured by reading.
  - Its entry class is `BetterHealthIndicatorNeoForgeLegacy`, which imports `net.minecraftforge.fml` (not `net.neoforged`). Measured by reading (class strings). Inference: it loads as a Forge mod, but the name and the entry class are NeoForge-derived. Not run.
  - Modrinth lists this file's dependency as `ordsPcFz` (Kotlin for Forge) required. Measured (API).
- Second Forge-tagged file of the same version: `better_health_indicator-forge-1.20.1-1.0.0+mc1.20.1.jar` (version id `2avNtfkv`), published 2026-08-16 02:31:28 UTC, 38 downloads, size 198,152 bytes, sha512 `a1d40dcc5e1fc2d9...`, sha1 `e584cf467f6be553...`. Its `mods.toml`: `javafml`, `loaderVersion="[47,)"`, `clientSideOnly=true`, `forge` `[47.4.22,)`, `kotlinforforge` `[4.11,5)` mandatory, `cloth_config` `[11.1.136,)` optional. Modrinth lists no dependency for this version (the dependency is in `mods.toml` only). Measured by reading.
  - The two jars differ in 68 entries (all the classes of the Stonecutter build, the entry class, and `mods.toml`: the forge range). Measured by reading.
- Loader and Minecraft range as `mods.toml` reads them: `minecraft` `[1.20.1]`, `forge` `[47.4.22,)` (Forge file) or `[47.1.106,)` (NeoForge-named file). Pack Forge is 47.4.28, so both ranges hold. Measured by reading.
- Loads on Forge 1.20.1: yes by reading (both files have `javafml` and a Forge entry point). Not run in the game. Unverified in game.
- Listing conflict (Measured, Modrinth API): the Forge-tagged newest version carries a NeoForge-named jar; the author's README calls the mod a Fabric mod (see section 4). The CurseForge page (WebFetch) shows the latest 1.20.1 file as the NeoForge-named jar, dated 2026-08-16, and says the page lists no Forge file for 1.20.1. Measured (WebFetch of the page, read 2026-12-06).
- Which file the pack would take: packwiz uses Modrinth's primary file of the chosen version. Not decided here: that is the researcher's (the two files are the same mod).

## 3. Downloads and future

- Downloads, Modrinth project total: 8,765 (read 2026-12-06, Measured via API). Forge-tagged 1.20.1 files: 1,160 and 38 (Measured via API).
- Downloads, CurseForge: 10,681 (WebFetch of the page, read 2026-12-06; the count is shown as "10.6K" on the page; the API was not used). Measured (page), approximate.
- Last release (Modrinth): 2026-08-16 (1.20.1 Forge and NeoForge files). Other Modrinth versions: 1.21.1 Forge 2026-07-21, 26.1.2 NeoForge 2026-07-20, 1.21.11 NeoForge 2026-07-20. Measured (API). The Modrinth project `updated` date is 2026-08-16. Project `published` is 2026-06-13.
- Last commit, `main` (git clone, Measured): 2026-07-17 05:01 -06:00. Last commit, `feature/neoforge-support` (git clone, Measured): 2026-07-20 23:51 -06:00. The GitHub commit list through the API was blocked (HTTP 403), so the dates are from the clone only.
- Open issues: 3 (WebFetch, Measured by page): #5 (2026-10-05), #4 (2026-09-19), #3 (2026-08-21). No closed issue is listed. Details of section 8.
- Author's direction (Claimed, `main` branch, `MULTIVERSION.md` at HEAD): a Stonecutter multi-version tree (Fabric), with the version matrix listing `1.20.1` as "待适配" (to be adapted, pending) for Java 17. The README compatibility section (Claimed, WebFetch) lists 1.21.4, 1.21.8, 1.21.11, 26.1.2 and 26.2, not 1.20.1. The Forge 1.20.1 build therefore comes from a branch that is not `main`; I did not find the Forge 1.20.1 platform source in `feature/neoforge-support` (its Forge files are `BhiPlatformHooksForgeModern.kt` (1.21.9 and later) and `BhiPlatformHooksForge121.kt`).
- Maintenance state: the project is active on Modrinth (new files in July and August 2026), but the 1.20.1 Forge build is not in the author's compatibility list, and the `main` branch shows 1.20.1 as pending. Inference from those facts: the 1.20.1 Forge build is a maintained side build, not a supported target. Not verified beyond the listing.

## 4. Function

- What it is for (Claimed, Modrinth description): "animated health indicator", "say goodbye to boring health bars". Body text: "a client-side Fabric mod that replaces plain mob health display with a beautiful, dynamic, and smoothly animated indicator, both above entities and in a rich on-screen panel."
- What it does (Measured by reading the 1.20.1 jar and the source of `main` and `feature/neoforge-support`):
  1. Overhead bars for living entities (mobs and other players) within `maxDistance` 48 blocks (`HealthIndicatorConfig`). Shown as hearts, one row of 10 hearts, with a 20 HP layer per row and a colour per layer, and an `xN` count for the number of layers (`HeartLayout.computeTiered`). The name line can show the health value as `current/max` (`showHealthText`, default off), otherwise the `xN` count.
  2. An on-screen panel (`health_panel`, `HealthPanelHud`) at the top left by default. It shows the entity the crosshair points at (`EntitySelector.pickPanelTarget`), or as a fallback the entity the player hit in the last 5 s (`attackTrackingSeconds`). In BAR style (the default) it draws a bar with the text `ceil(health) / ceil(maxHealth)` in integers (`HealthPanelHud.drawHealthBar`). In HEARTS style it draws the tiered hearts. It also shows a 3D model and the potion-effect icons.
  3. Animation (source): heart particles on hit, heart scatter and tilt, low-health tremor under 20% (`lowHealthShakeThreshold` 0.20), death shatter, and a white blink on change.
  4. Hides the vanilla name tag of an entity that has an overhead bar this frame (`hideVanillaNameTag`, default on; `EntityHealthBarRenderer.shouldHideVanillaName`). Measured by reading.
  5. Cancels the vanilla damage heart particles (`hideVanillaDamageParticles`, default on; `ParticleEngineMixin`). Measured by reading.
- Does it print the player's own health as a number? No, by default: `showSelf` is `false` (`Defaults.SHOW_SELF`), and `EntitySelector.passesCommonFilters` drops the viewer (`entity === minecraft.player`) when it is off. Measured by reading.
- With `showSelf` on: the overhead bar can draw above the viewer's own body (inference: the `ON_SCREEN` filter does not exclude the viewer, and the body is drawn only in third person). The screen panel still cannot show the viewer: the crosshair pick (`getLookedAtEntity`) excludes the viewer, and the attacked fallback cannot be the viewer. Measured by reading the filter; the third-person result is inference (not run).
- Does it compress or replace the vanilla heart rows (the player's HUD stack)? No. Measured by reading: the only `Gui` target is `GuiMixin`, whose class has no injection (empty except its constructor; the refmap maps only two methods). There is no `ForgeGui` or `RenderGuiOverlayEvent` hook in the jar; the HUD draw uses `RenderGuiEvent.Post` (a listener, not a cancel). The vanilla player hearts stay as they are, so the 3-px rows above 160 HP stay (issues.md:490 stays open for the player's HUD).
- Absorption hearts: not handled. No `getAbsorptionAmount` or absorption string in any class of the jar. Measured by reading (strings).
- At hundreds of HP (entity bars): one row of 10 hearts for every layer count, a colour per 20 HP layer, the `xN` count (e.g. `x58` at 1160 HP, computed from `ceil(health/20)`); the row does not grow. Measured by reading `HeartLayout.kt`. Not run.
- At 1000+ HP: the same as hundreds, with `xN` up to the layer count; `ceil(maxHealth/20)` layers. With `healthMode` `RELATIVE` the row is a fixed count (`relativeHeartCount`, default 10) and each heart stands for `max/count` HP (Measured by reading). At the top of the range (AttributeFix up to 1,000,000 HP), the number text in the panel is `1000000 / 1000000` (about 17 characters at scale 0.8). Whether the text fits the bar width is inference: the bar is narrower than the panel on some widths; not run.
- Description vs source: the listing and the README say "Fabric"; the jar and the 1.20.1 Forge branch are Forge (see sections 2 and 3). "Animated" matches the source. The listing's "health bars" are entity bars (overhead); the panel is the only player-facing text and it shows the aimed entity, not the player.
- Category: entity health bars with an optional on-screen target panel (client-only). Not a player HUD health number and not a heart-stack compressor for the player.

## 5. Defaults

Measured from `HealthIndicatorConfig.Defaults` in the 1.20.1 source (`main` and `feature/neoforge-support`) and the jar. Default-on main features: yes (overhead bars and the screen panel are both on).

- Global: `enabled` true; `maxDistance` 48.0; `displayMode` `ON_SCREEN`; `trackAttacked` true; `attackTrackingSeconds` 5.0; `hideVanillaDamageParticles` true; `showSelf` false; `occludeBehindWalls` true; `showFullHealthEntities` true.
- Overhead: `headBarEnabled` true; `healthMode` `ABSOLUTE` (2 HP per heart, layers of 20 HP); `tieredHearts` true; `relativeHeartCount` 10; `showName` true; `showHealthText` false (so the name line shows `xN` for multi-bar mobs); `detailBesideBar` true; `headHeartHitEffect` true; `lowHealthShakeThreshold` 0.20; `hideVanillaNameTag` true; `textScale` 1.0; `healthTextScale` 0.7; `barWidth` 26; `barHeight` 4; `yOffset` 0.2; `scale` 0.025; `damageParticlesEnabled` true; `containerShatterEnabled` true.
- Panel: `panelEnabled` true; `panelCorner` `TOP_LEFT`; `panelFrameShape` `SQUARE`; `panelTheme` `LIGHT`; `panelBarStyle` `BAR`; `panelHeartHighlight` true; `panelShowEffects` true; `panelShowModel` true; `panelTextBold` false; `panelScale` 1.0.
- The player's own health: off by default (`showSelf` false). The panel's number is shown for the aimed entity by default.
- Config file: `config/better_health_indicator.json`, JSON (GSON), read and written by the mod itself (`ConfigManager`). Measured by reading. Inference for the pack: the mod loads its config in its constructor (`BetterHealthIndicatorForge.<init>` calls `ConfigManager.load`), so the file is created before Default Options runs. A copy under `extra/config/` would be skipped (`.claude/refs/` rule), and a shipped file goes in `config/`. Not run.
- Key bindings: none. No `KeyMapping` or key registration in any class of the jar (Measured by reading the class strings). Nothing to check against the key rule in `.claude/refs/notes.md`.

## 6. Dependencies and side

- `kotlinforforge` `[4.11,5)`, mandatory (both files). Installed: `kotlin-for-forge` 4.12.0 (`modpacks/ohm/mods/kotlin-for-forge.pw.toml`, side `both`). In range: yes. Measured (metafile).
- `forge` `[47.4.22,)` (Forge file) or `[47.1.106,)` (NeoForge-named file), mandatory. Pack Forge 47.4.28. In range: yes. Measured.
- `minecraft` `[1.20.1]`, mandatory. In range: yes.
- `cloth_config` `[11.1.136,)`, optional. Installed: `cloth-config.pw.toml` (`cloth-config-11.1.136-forge.jar`). In range: yes (equal to the minimum). Used only for the config screen (`ClothConfigScreenFactory`); without it the JSON still loads.
- Mod Menu: not used on Forge (the Modrinth text names it for Fabric).
- Side: `clientSideOnly=true` in `mods.toml`; Modrinth `client_only` and `server_side: unsupported`. Set `side = "client"` in the metafile. Measured.
- The pack lists Kotlin for Forge and Cloth Config as installed; no new library is needed.

## 7. Conflicts with the installed mods

- Mods with the same function (Measured by names, Claimed by the candidates pre-read): none installed that draws overhead entity bars or a player number. Installed names relevant to health display (from the pre-read in `candidates.md`, not read here): Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`), Gravestone (`HUDHandlerGraveStone`), L2 Hostility (`DifficultyOverlay`, `MobHealthCondition`), Doggy Talents (`LowHealthStrategySwitch`), Iron's Spells (mana and cast bars), Superb Warfare (its own overlays). None of them is replaced or switched by this mod.
- Options the installed mods already ship: from `candidates.md` (config grep of `modpacks/ohm/config/`), none of `heart_crystals.json`, `healpgood-common.toml` or `improvedmobs/common.toml` has a HUD or health display key. Not repeated here.
- Mixin scan of this jar against `<work dir>/installed-mixins.tsv` (Measured, `mixin_scan.py` and `mixin_overlap.py`, run in the work directory):
  - Installed index: 195 jars, 151 with Mixins, 11,274 rows.
  - This jar: 6 rows from 1 jar (`better_health_indicator-forge-1.20.1-1.0.0+mc1.20.1.jar`):
    - `EntityRenderer.shouldShowName(Entity)Z`, `Inject` at HEAD (`suppressVanillaNameTagLegacy`).
    - `ParticleEngine.createParticle`, `Inject` at HEAD (`cancelVanillaDamageParticle`).
    - `Gui`, `LevelRenderer`, `ParticleEngine`, `EntityRenderer`: class rows (CLASS). `GuiMixin` and `LevelRendererMixin` contain no injection.
  - Hard-conflict rows (`Redirect`, `ModifyConstant`, or `Overwrite` on a hooked method): 0. The script reports 1 same-method pair: `ParticleEngine.createParticle` with Chloride (`Inject`), not hard.
  - By hand: `EntityRenderer.shouldShowName` has no installed row on that method (Ad Astra's `shouldRender` is another method). The `Gui` targets of the installed jars (Aether accessors `random`, `lastHealthTime`, `healthBlinkTime`; Gnetum and Create accessors) are not touched by this jar. `ForgeGui` has no row from this jar. Nothing overlaps with ImmediatelyFast, BetterF3, Embeddium, Oculus, Immersive UI, Aether, Iron's Spells, Heart Crystals or Gnetum on a hooked method.
  - Chloride: the particle cancel and Chloride's `createParticle` inject both run at HEAD. Not checked which one wins; not a hard conflict by the rule.
- Forge event path (not a Mixin): the HUD draws on `RenderGuiEvent.Post` (not cancelled). It draws at the top left over the vanilla HUD. Overlap with installed HUD elements at that corner is not checked (not run).
- Gnetum's GUI cache (`.claude/refs/issues.md:125` and the pre-read): this jar does not hook `ForgeGui`, so the cache of Gnetum's `ForgeGui` wrap is not involved in the heart rows. Whether a `RenderGuiEvent.Post` overlay is cached or not by Gnetum is not checked.
- Shoulder Surfing Reloaded (`.claude/refs/notes.md:36`): this jar has no `renderCrosshair` hook; the crosshair target is read through `minecraft.crosshairPickEntity` and the camera's ray (`EntitySelector.getLookedAtEntity`), not through the mixin. Not run.
- Boss bars (`issues.md:125`: BetterF3, Gnetum, ImmediatelyFast hook `BossHealthOverlay`): this jar does not touch `BossHealthOverlay`.
- Colour and key conflicts: none (no key, no shader pass in the jar).

## 8. Issues

Repository issue tracker (WebFetch of https://github.com/WJZ-P/Better-Health-Indicator/issues, filtered open, read 2026-12-06; 3 open, none closed):
- #3 "Problem with Shadow" (2026-08-21, reporter Neutral9): details not shown on the page; 2 comments. Category: compatibility or bugs (unread). Not read.
- #4 "添加功能" (Add feature) (2026-09-19): generic request, no detail.
- #5 "[特性请求]新增开关让被骑乘的生物隐藏血条" (feature request: a switch to hide the health bar of ridden creatures) (2026-10-05): a request, not a bug.
- Headings: compatibility: #3 (not read, possibly relevant to the shader or other mod; unverified). Conflicting: none reported. Bugs: none reported beyond #3. Heavy: none reported. Complicated: none reported. Game balance: none reported.
- Modrinth: no issue list (the project links to the GitHub issues). Reviews: none read.
- Not a player-HUD issue: none of the open issues asks for or reports a player health number.
- Fact against the goal (Measured): the mod does not show the player's own health (section 4) and does not compress the player's heart stack. Claimed by the candidates note: entity bars. Not a negative issue, a scope fact.
- Author's own limitation (Claimed, README): "does not affect saves or servers"; client-only.

## 9. Checks

`Func` ✓ (jar and source read; behaviour from the feature-branch and `main` source at the 1.20.1 Stonecutter variant, the Forge hook from the jar) · `Future` ~ (Modrinth dates and downloads, repository through WebFetch and the clone; no GitHub API commit list; the 1.20.1 build is outside the author's list) · `DL` MR+CF (Modrinth via API, CurseForge via WebFetch page, approximate) · `Build` ✓ (both Forge-tagged jars read, `mods.toml`, deps in range) · `Conf` ✓ (195 installed jars indexed; 0 hard-conflict rows; 1 same-method pair with Chloride, not hard).

## 10. Not checked

- Run in game: nothing ran. The overhead and panel rendering, the `showSelf` third-person bar, and the number fit at 1,000,000 HP are inference.
- The Forge 1.20.1 platform source: not located in `main` or `feature/neoforge-support` (the Forge 1.20.1 file is a jar-only build for this profile). Behaviour is taken from the 1.20.1 Stonecutter source of `main` (Fabric-first), and the Forge HUD hook from the jar's `RenderGuiEvent$Post` string.
- GitHub commit list, tags and releases through the API: blocked (HTTP 403). Dates are from `git clone` and `git ls-remote`.
- CurseForge file list through the API: not used. The CurseForge count and file are from the page (WebFetch).
- The 3 open issues: #3 details not read; #4 and #5 read from the list page only.
- Gnetum cache and the top-left overlap with installed HUD elements: not run.
- Kotlin for Forge dependency in the Modrinth Forge file: its `dependencies` list is empty; the requirement is from `mods.toml` only. The pack's installed Kotlin 4.12.0 satisfies it.
- Other profiles and the comparison with them: not in this file, by design.
- Open question for the researcher: which of the two 1.20.1 Forge-tagged files the pack would take (the packwiz primary file of version `r5ZzCx1c` is the NeoForge-named jar, of version `2avNtfkv` the Forge-named jar). The two jars are the same mod for Forge 47.
