# Profile: Xaero Zoomout (`xaero-zoomout`)

Topic: `xaeroplus`. Date of the reading: 2026-12-07. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/xaero-zoomout/` (jar, clone, JSON of the APIs, Mixin scan). Nothing was run.

Stopper: none found. The jar is a Forge build with `loaderVersion = "[46,)"` and Minecraft `[1.20,)`, so it loads on Forge 47.4.28 and 1.20.1 by reading (not launched). Two facts the researcher should weigh: the file is from 2023-12-31 and the author says its feature is now built into Xaero's World Map (see Function and Future).

Labels used: **Measured** (run or computed here), **Measured by reading** (read from a file, a jar class or source), **Claimed** (an author's or a site's statement not read in the source or jar), **inference**.

## 1. Identity

- Name: Xaero Zoomout. Slug: `xaero-zoomout`. Mod ID (mods.toml): `xaerozoomout`. Kind: mod (client only).
- Modrinth: https://modrinth.com/mod/xaero-zoomout (project ID `T6oqPfxF`). Measured (API).
- CurseForge: project ID `845615` (from the badge in the README), page https://www.curseforge.com/projects/845615. The URL `https://www.curseforge.com/minecraft/mc-mods/xaero-zoomout` returns 404 to WebFetch; the candidate listing's guessed slug is therefore not the page. Measured (WebFetch).
- Repository: https://github.com/TerminalMC/XaeroZoomout (the jar's `issueTrackerURL` and the source names `NotRyken/XaeroZoomout`; the same repository on GitHub, the owner's account is NotRyken). Measured by reading (`git ls-remote`, clone).
- Official site: none found. Wiki: none found. Discord (Modrinth field): https://discord.terminalmc.dev. Claimed.
- License: Apache-2.0 (Modrinth field, Claimed); the jar carries `LICENSE_XaeroZoomout` and the README names GPL-3.0-only (Claimed, the two disagree; not decided here).

## 2. Release (Forge 1.20.1)

- Newest file for Minecraft 1.20.1 on Forge: **`XaeroZoomout-Forge-1.20-1.1.0.jar`**, version `1.1.0`, release type `release`, uploaded 2023-12-31 04:20:51 UTC (Modrinth), file ID `Njq4wNB7`. It is the only Forge file on Modrinth whose game versions include 1.20.1 (game versions `1.20` to `1.20.4`). Measured (API).
- Hashes (Measured, the jar downloaded here): sha1 `df81b6b8ad33119b267089c32372eeb4b907e63e` (matches Modrinth), sha512 begins `2899694aeb0220c9a62c85c45b216a2fb38cbdb2...` (matches Modrinth).
- The jar's build: `Built-On-Minecraft: 1.20`, `Implementation-Timestamp: 2023-12-31T11:06:06+0800`, `Built-On-Java: 17`. Measured by reading (MANIFEST.MF).
- Loader and range from `META-INF/mods.toml` (Measured by reading): `modLoader="javafml"`, `loaderVersion="[46,)"`, `[[mods]]` `modId="xaerozoomout"`, `version="1.1.0"`. Dependencies: `forge` `[46,)` mandatory, side CLIENT; `minecraft` `[1.20,)` mandatory, side BOTH; `xaerosworldmap` `[1.37.2_Forge_1.20,)` optional, side CLIENT.
- Other Modrinth files (not for 1.20.1 Forge): a Fabric/Quilt 1.20 file (`XaeroZoomout-Fabric-1.20-1.1.0.jar`), and the 2.0.0 files for 1.21 and 26.1 (Fabric, NeoForge). The 2.0.0 files are not Forge and are not the candidate file. Measured (API).
- Last release of any loader: 2.0.0+26.1.2, uploaded 2026-04-21 (Modrinth). Measured (API).
- The Forge jar loads on Forge 1.20.1 by reading only: not launched.

## 3. Downloads and future

- Downloads, Modrinth: **9,556,219** (API, read 2026-12-07; the candidate listing had 9,556,057 earlier). Measured.
- Downloads, CurseForge: **1,898,892** (WebFetch of https://www.curseforge.com/projects/845615, read 2026-12-07; the page showed "1.8M" in the summary). Measured by a fetch of the page (WebFetch, not an API). The CurseForge "last update" shown is Apr 21, 2026.
- Last release: 1.1.0 on 2023-12-31 (Forge file); last upload of the project: 2026-04-21 (Modrinth, 2.0.0+26.1.2).
- Last commit: on the branch `mc1.20` (the branch the 1.1.0 jar is built from) `d757c53`, 2024-01-29 ("Update licensing and README"). On the default branch `mc26.1`: `4f47147`, 2026-07-09 ("Add archival notice to README.md"). Measured by reading (clone of `origin/mc1.20` and `origin/mc26.1`; the GitHub API was not reachable from this session, see Not checked).
- Repository state: the GitHub issue page (WebFetch) says the repository "was archived by the owner on Jul 10, 2026. It is now read-only". Claimed (read from a page, not from the API).
- Modrinth project body: an "Archival Notice" section: "As of v1.42.0, extended zoom-out is a built-in option in Xaero's World Map, so this mod is no longer required." Measured (API, body text). The candidate listing's disclosure type `archived` is the same notice; the API field `status` reads `approved`.
- Open issues: **1** (GitHub, #3, see section 8). Measured by a fetch of the open-issue page (WebFetch; `is:issue state:open`). The closed issues were not read.
- Direction the author states: the feature is in World Map since 1.42.0 and the mod is no longer required; the issue #3 thread (2026-07-08) says the author closed it as "wontfix" and then reopened it "for visibility". Claimed (author's statements, Modrinth body and GitHub).

## 4. Function

- What it is for: it lowers the minimum zoom of Xaero's World Map from 0.0625x to 0.0025x (Modrinth description, Claimed). The source matches: `changeZoom` clamps `destScale` to `0.0025` (low) and `50.0` (high). Measured by reading (`forge/src/main/java/notryken/xaerozoomout/mixin/MixinGuiMap.java` at `d2bf31c`, the commit of 2023-12-31 that the jar's date matches; the clone of `mc1.20` has it).
- How it works: a Mixin `@Inject(method="changeZoom", at=@At("HEAD"), cancellable=true)` on `xaero.map.gui.GuiMap` (class `notryken.xaerozoomout.mixin.MixinGuiMap`, `remap=false`). It reimplements the zoom step (Ctrl branch with powers of two, otherwise `destScale *= 1.2^factor`), clamps, and calls `ci.cancel()`, so the World Map's own `changeZoom` body does not run for the scroll or key zoom. Measured by reading (source and class constants; the jar class `notryken/xaerozoomout/mixin/MixinGuiMap.class` has the same method and string set).
- Consequence (inference): because the mod cancels the whole World Map `changeZoom`, the World Map's own zoom limits (`applyZoomLimits`, which reads the `unlimited_zoom_out` option) are not reached while the mod is loaded. Not run in game.
- Settings: none. The jar has no config screen, no key, `assets/xaerozoomout/lang/en_us.json` is `{}`. Measured by reading.
- What it does not do: no UI, no waypoints, no server part (`server_side = unsupported`, Modrinth), no Fabric or NeoForge code in this jar. The README says there are "no settings, no setup", and that "some lag" can appear when fully zoomed out. Claimed (README on `mc1.20`).
- Description versus source: the description (0.0625x to 0.0025x) matches the clamp in the source. The README's "display width is increased to about 760k" is not checked here.
- Built-in alternative (Measured by reading): Xaero's World Map 1.47.0 (installed) has the option `unlimited_zoom_out` (lang key `gui.xaero_wm_unlimited_zoom_out`, "Unlimited Fullscreen Zoom-out", tooltip "Experimental! Not actually unlimited but allows you to zoom out the fullscreen map way beyond the usual limit. It is not properly optimized for regular gameplay..."). Its default in the bytecode is `false` (`iconst_0` in `WorldMapProfiledConfigOptions.<clinit>`). The pack does not ship this key (`grep` of `config/` and `defaultconfigs/` finds no `unlimited`). The issue #3 comment by the author (2026-07-08) points to the same option. Whether the two give the same limit is not checked.
- Category: client-side map tweak (Modrinth categories: adventure, transportation, utility, Claimed).

## 5. Defaults

- Settings: none to default. The clamp (0.0025 low, 50.0 high) is always on once the mod is loaded: the feature is on by default. Measured by reading.
- Key bindings: the jar registers none (no `key.` or `keybind` strings in the mod class, the lang file is `{}`). Measured by reading.
- Key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50-53): nothing to check, the mod adds no mapping. The existing unbinds in `config/defaultoptions/keybindings.txt` (`keybind.name.ZOOM`, `chloride.zoom`) belong to Essential and Chloride, not to this mod. Measured (grep of the pack).
- The World Map option `unlimited_zoom_out` default is `false` (see section 4). The pack does not change it. Measured.

## 6. Dependencies and side

- Forge `[46,)`: required, installed (Forge 47.4.28). In range. Measured by reading (mods.toml); the pack's Forge version is in `modpacks/ohm/pack.toml`.
- Minecraft `[1.20,)`: required, the pack is 1.20.1. In range. Measured by reading.
- Xaero's World Map `[1.37.2_Forge_1.20,)`: optional, installed as `xaeros-world-map` 1.47.0 (`xaeroworldmap-forge-1.20.1-1.47.0.jar`, `modId xaeroworldmap`). In range by Maven ordering: `1.47.0` > `1.37.2_Forge_1.20` (inference, not run). The mod does not work without World Map in practice (its only target class is `xaero.map.gui.GuiMap`), but the file lists it as optional (inference).
- Required libraries: none beyond Forge and Minecraft (Modrinth dependencies: none required). Measured (API, `dependencies` of the 1.1.0 file are `optional` for World Map only, not required).
- Side: **client**. The jar's `mods.toml` sets no `side` for the mod (the dependency rows say CLIENT for Forge and World Map); the Mixin target `xaero.map.gui.GuiMap` is a client class; Modrinth says `client_only`, `server_side = unsupported`. Measured by reading (mods.toml, Mixin target) and Claimed (Modrinth).
- Metafile side for the pack: `side = "client"` (the mod is client-only; the researcher decides).

## 7. Conflicts with the installed mods

### Same function and options the installed mods already ship

- Same function in the installed set: Xaero's World Map 1.47.0 `unlimited_zoom_out` (default `false`, see sections 4 and 5). It is the built-in option the author names. Measured by reading.
- Not installed: XaeroPlus and the other addons are other candidates (other profiles); not checked here.

### Mixin scan against the installed index

- Scan of this jar: `mixin_scan.py` on `XaeroZoomout-Forge-1.20-1.1.0.jar` gives 2 rows: `notryken.xaerozoomout.mixin.MixinGuiMap` `CLASS` on `xaero.map.gui.GuiMap`, and `Inject` `changeZoom` at `HEAD`. The method is hooked with `@Inject` with `cancellable = true`, not `@Redirect`, `@ModifyConstant` or `@Overwrite`.
- Index: `installed-mixins.tsv` holds Mixin rows of **152 installed jars** (of the 196 jars in `installed/`; the other 44 have no Mixin rows, or none that the scan reads). Measured.
- `mixin_overlap.py` output: **0 hard conflicts** (the overlap file has no rows). Measured.
- Overlap on the class the feature depends on, `xaero.map.gui.GuiMap` (read by hand, names as written):
  - `changeZoom`: no installed row hooks it (grep of the index for `changeZoom` returns nothing). Measured.
  - Create 6.0.8 (`create/create-1.20.1-6.0.8.jar`): `XaeroFullscreenMapMixin` `Inject` on `render(GuiGraphics,int,int,float)` at the `blit` call, and the accessors `getCameraX`, `getCameraZ`, `getScale`, `getMapProcessor`. No `changeZoom`. Measured.
  - Combined Arms (`tacz-combined-arms/tacz_sewv-0.1.8.jar`, the 13 rows of `tacz_sewv`'s `MixinGuiMap`): `init` (RETURN), `mouseScrolled` (HEAD), `keyPressed` (HEAD), `render` (TAIL, three rows), `mapClicked`, `mouseClicked`, `mouseReleased`, `removed`, `getRightClickOptions`. No `changeZoom`. Measured.
  - Interaction (inference, not run): Combined Arms' `mouseScrolled` handler at HEAD gives the scroll to its `OrderFlyout` and `UnitRibbon` (and `RtsPanel`) and sets the return value when they take it (bytecode, `CallbackInfoReturnable.setReturnValue`). A scroll that these panels take does not reach the World Map zoom, so the zoom-out is not reached there either. Not checked in game.
  - Jtrans: the notes (`.claude/refs/notes.md`, the Combined Arms/Create/Jtrans list) say Jtrans hooks `GuiMap`. The index has **no Jtrans row on `xaero.map.gui.GuiMap`**; its only Xaero row is `xaero.lib.client.gui.GuiUpdateAll`. The `jtrans-1.9.1.jar` in `installed/` has no class that refers to `GuiMap` (scan of the class constants). So the note does not hold for this jar version: flagged for the researcher. Measured by reading.
- Resource packs, shaders: not applicable.

## 8. Issues

- **Compatibility (open, #3, unverified for this file)**: "Crash on startup with Xaero's World Map v1.42.0" (github.com/TerminalMC/XaeroZoomout/issues/3, opened 2026-07-08, labelled `E/wontfix`). The report names Xaero's Minimap v26.2.0 and XaeroZoomout 2.0.0 on Fabric and NeoForge (Minecraft 26.1.2, 1.21.1, 1.21.11). It is not about the Forge 1.1.0 file, but it shows that the mod's last changes were not tested with World Map 1.42.0 or later on Forge. No log was read (the crash log is on mclo.gs, not in the issue). Claimed (issue read by WebFetch).
- **Compatibility, no test (unverified)**: the 1.1.0 Forge file was built for World Map of 2023 (the dependency range starts at 1.37.2). Its Mixin target `GuiMap.changeZoom(DI)V` exists unchanged in World Map 1.47.0 (measured: the descriptor `(DI)V` and the name are in the class). Whether it runs in game with 1.47.0 is not tested.
- **Bugs (packaging, measured by reading)**: `META-INF/mods.toml` lists two Mixin configs named `commandkeys.mixins.json` and `commandkeys.forge.mixins.json`. Neither is in the jar; the jar's manifest names the real configs (`MixinConfigs: xaerozoomout.mixins.json,xaerozoomout.forge.mixins.json`). The same lines are in the source (`forge/src/main/resources/META-INF/mods.toml` at `d2bf31c`), so this is a template leftover. Effect on Forge 47.4.28: not checked (inference: the manifest's configs load). Flagged, `unverified`.
- **Bugs, open**: none other on the GitHub open list (only #3).
- **Heavy**: the README says there can be "some lag when fully zoomed out". Claimed.
- **Conflicting**: none in the issue list. Mixin scan: 0 hard conflicts (section 7). The Combined Arms interaction in section 7 is inference.
- **Complicated**: none reported.
- **Game balance**: not applicable.

## 9. Checks

`Func` ✓ (jar and source read) · `Future` ✓ (Modrinth and CurseForge and GitHub read; archived) · `DL` MR+CF ✓ (9,556,219 Modrinth and 1,898,892 CurseForge, read 2026-12-07) · `Build` ~ (mods.toml, dependency ranges, hashes read; not launched on Forge 47.4.28, so the load is inference) · `Conf` ✓ (152 installed jars scanned, 0 hard conflicts).

## 10. Not checked

- The game: no launch, no Forge run, no World Map 1.47.0 run. So the load, the zoom and the interaction with World Map 1.47.0 and Combined Arms are inference.
- GitHub API: `gh api` and the unauthenticated API returned "GitHub access to this repository is not enabled for this session" (HTTP 403). So the repository's `archived`, `pushed_at` and the closed issues were not read. Issue data came from WebFetch of github.com pages (open-issue filter only). Git over HTTPS worked (`git ls-remote`, clone).
- CurseForge: only the project page (ID 845615) was read by WebFetch. Its file list shows one "Minecraft 1.20" Forge file ("[Forge] Xaero Zoomout 1.1.0 for 1.20", dated Jan 1, 2024 on the page, game version listed 1.20.4). Not confirmed by the API. The candidate's guessed slug URL is 404.
- The World Map `unlimited_zoom_out` option and the 0.0025 limit: whether they produce the same zoom in game is not checked (the default is read from bytecode, not the in-game effect).
- Whether a Forge loader warns or fails on the two missing `commandkeys` Mixin config names: not checked.
- The `Jtrans` hook on `GuiMap` that the notes name: not confirmed by the index or the jar (section 7).
- The README claim "about 760k" display width: not checked.
- Java 17 is required by the jar's `java_version` feature (Forge 1.20.1 runs on Java 17 anyway). Not checked against the pack's Java setting.
