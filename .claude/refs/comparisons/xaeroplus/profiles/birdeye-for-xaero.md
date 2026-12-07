# Profile: Birdeye for Xaero's Map (`birdeye-for-xaero`)

Topic: `xaeroplus`. Profiled 2026-12-07 by `mod-profiler`. Facts only: no ranking, no recommendation. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/birdeye-for-xaero/` (jar, clones, scan output).

Top line: the newest 1.20.1 Forge file, `birdeye-forge-1.0.0.jar`, is a Forge build (`mods.toml` read) and loads on Forge 47.4.28 by its ranges. No stopper for the profile. One dependency (`xaerolib`) is mandatory in the jar but not on Modrinth, and it is provided by Xaero's World Map's jar-in-jar (inference, see section 6). The Mixin scan gives 2 hard-conflict rows (a `@Overwrite` by Key Binding Patch on the two `KeyMapping` methods that Birdeye injects into).

Labels: **Measured** (tool output, hash, API value), **Measured by reading** (jar or source read), **Claimed** (author's README, listing or page), **inference**.

## 1. Identity

- Name: Birdeye for Xaero's Map (`displayName` in `mods.toml`: "Birdeye", modId `birdeye`). Slug `birdeye-for-xaero`. Kind: mod, client only.
- Modrinth: https://modrinth.com/mod/birdeye-for-xaero (project id `l3weOeKi`). Measured (Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/birdeye-for-xaeros-map. The slug was guessed; the page read by WebFetch shows Birdeye's files, so the match is by content. Not confirmed through an API (the CurseForge API is behind Cloudflare, `curl` blocked).
- Repository: https://github.com/mifort-github/Birdeye. Branches (measured with `git ls-remote`): `main` (commit `490375d`, 2026-08-29, contains only `LICENSE.txt`), `1.20.1` (commit `071f538`, 2026-08-30), `1.21.1` (`09de08f`). The 1.20.1 branch has 6 commits (WebFetch and `git rev-list --count`). No tags, no releases (WebFetch of the repository tree page). No README in the repository (file list of the 1.20.1 branch).
- Official site: none. Modrinth `wiki_url` is empty. Modrinth `discord_url`: https://discord.com/invite/qAEWgpaJrZ (Claimed, listing). Issue tracker: https://github.com/mifort-github/Birdeye/issues (Modrinth `issues_url`, `mods.toml` `issueTrackerURL` is commented out in the jar).
- Authors in `mods.toml`: "mifort, JonMyDude" (Measured by reading).
- License: "All Rights Reserved" (Modrinth `LicenseRef-All-Rights-Reserved`; `mods.toml` `license`; the repository's `LICENSE.txt` reads "Copyright (c) 2026 mifort. All rights reserved." and forbids reproduction and distribution without permission). Measured by reading. Inference: packwiz links the file to Modrinth's CDN and does not copy it, so the pack does not redistribute the jar; the `.mrpack` and the CurseForge `.zip` should be checked against this before a release.

## 2. Release

- Newest 1.20.1 Forge file (Modrinth, version `7LR0PQty`, version number `1.0.0`): `birdeye-forge-1.0.0.jar`, 69,079 bytes, release, published 2026-08-31 17:43:23 UTC. Measured (Modrinth API).
- Hash of the downloaded file: sha1 `d4d6bdfcc1a444fb4eebadda79542e3a1d6f70d0`, sha512 starts `d3fa9b0593b52eaa4120cee573e32574...`. Both equal the Modrinth values. Measured.
- Loaders on Modrinth for this file: `forge`, `neoforge`. Game versions of the file: 1.20, 1.20.1, 1.20.4. Measured (Modrinth API). The Modrinth listing for the project also tags 1.21 to 1.21.8 on other builds (Fabric, Quilt, NeoForge).
- `META-INF/mods.toml` (Measured by reading the jar): `modLoader = "javafml"`, `loaderVersion = "[46,)"`, mod `birdeye` version `1.0.0`. Minecraft dependency `versionRange = "[1.20.0,1.20.1][1.20.4]"`, which includes 1.20.1. Forge `[46,)`, which includes Forge 47.4.28. Loads on Forge 1.20.1: yes by its ranges (not run in game).
- The jar's `META-INF/MANIFEST.MF` names `MixinConfigs: birdeye.mixins.json`; the Mixin config is `required: true`, client list of 11 Mixins (Measured by reading).
- Jar has no `pack.mcmeta` issue: it carries a `pack.mcmeta` (127 bytes) and an icon. Not relevant to function.
- Modrinth "updated" 2026-08-31 17:48:30 UTC. Last file of the 1.20.1 Forge build is the one above.

## 3. Downloads and future

- Downloads, Modrinth: 768 total (Modrinth API, read 2026-12-07). Followers 25. Measured.
- Downloads, CurseForge: "Total Downloads 1.9K" (the Details section lists 1,910), read through WebFetch on 2026-12-07. The WebFetch model summarises the page: the value is approximate, and the date counted by CurseForge is not shown. Partly measured.
- Last release: 2026-08-31 (Modrinth, all builds). Last commit: 1.20.1 branch 2026-08-30 ("third person support", `071f538`); `main` 2026-08-29 (`LICENSE`). The repository's default branch is `main`, so the Last Updated badge of the Mod List would show 2026-08-29 (inference from the rule in `CLAUDE.md`, not a badge check).
- Open issues: 0 (the issue page read by WebFetch: "Open 0 (0)"). Closed issues: not counted (the WebFetch summary shows no count). The repository has no README, so the direction is only in the listing and the Discord link.
- Direction stated by the author: none found in the repository or the listing (Claimed: nothing). Inference: a project with 6 commits, no release tags and a 2026-08-31 last release is in an early or stopped state; the activity since 2026-08-31 is zero in every source read.
- Maintenance status: no commit or release after 2026-08-31 in the sources read (about 3 months to 2026-12-07).

## 4. Function

- What it is for (Claimed, Modrinth description and `mods.toml`): "an addon for Xaero's World Map that adds a map opening animation". The listing says it adds "a smooth animation to the map ... without touching anything else about how the map works", and it needs Xaero's World Map.
- What it does (Measured by reading, `CameraAnimation.java`, `BirdeyeClient.java`, the Mixins):
  - Opening: on the toggle key it moves the camera up from the player (an `endPosition` above the player, a height from `calc()` capped at `8 * renderDistance` unless `UNLOCK_HEIGHT` is on), turns the view to yaw 180 and pitch 90 (looking down), over a duration of `1000 ms * clamp(height / 8, 1, 3) * ANIMATION_DURATION_MUL` (default multiplier 0.5, so 0.5 s to 1.5 s). At the end it calls `mc.setScreen(new GuiMap(...))`, the World Map screen.
  - Closing: the reverse animation back to the player's camera, then `setScreen(null)` when the map is still open.
  - Skip: the skip key ends the animation at once.
  - Detached camera: after the opening the camera stays above the player, the player model is forced visible in third person (`CameraMixin`, `ModifyVariable` on `Camera.setup`, when the camera is at least 1 block above the eyes), and the hand is not drawn (`GameRendererMixin.renderItemInHand` cancelled), the HUD is not drawn (`GuiMixin.render` cancelled and the Forge `RenderGuiEvent.Pre` cancelled), and the dynamic FOV is replaced by the base FOV while animating (`getFov`).
  - Input: `KeyMappingMixin` injects at the head of `KeyMapping.click` and `KeyMapping.set` (both `static`) and cancels them (`ci.cancel()` unconditionally). The replacement loops over all key mappings with the same key: it counts clicks and sets the key state, and while animating it skips every mapping except its own two (on `down` only for `set`). So the vanilla `click` and `set` never run for any key; the replacement does what they did for the matching mappings (Measured by reading, not run).
  - `BlockMapOpenMixin` cancels `Minecraft.setScreen(GuiMap)` while the animation runs.
  - `CloseMixin` (on `xaero.map.gui.GuiMap`) reads Xaero's zoom (`applyZoomLimits`, `changeZoom`) into `zoomMul` and closes the animation on `onInputPress` (for its key), `removed` and the zoom methods.
  - Xaero's `OPENING_ANIMATION` option (constant present in the installed World Map 1.47.0 jar: `WorldMapProfiledConfigOptions`) scales the height (1.5 instead of 1.0). Measured (constant string) and by reading.
  - Per frame cost while animating (inference from the code, not measured): `getSkyObstructionDistance` reads one block state per block of the column up to the height (at most `8 * renderDistance` reads, for render distance 12 about 96), and `getFreeCameraDistance` casts 8 `ClipContext` rays (VISUAL shape) for the third-person offset. Both run once per frame, only during the animation (in `apply`: `detached && !animating` returns before them). Outside the animation the cost is an update of the player's visibility and a camera transform. No measurement was made.
- What it does not do (Measured by reading): it does not change the map itself, the minimap, the map's markers or the map data. It has no server part.
- Where the description and the source disagree: the listing says it touches nothing else "about how the map works". The source cancels vanilla `KeyMapping.click` and `KeyMapping.set` for every key at all times (not only while the animation runs), hides the HUD and the held item while the camera mode is active, forces third-person rendering of the player, and suppresses dynamic FOV during the animation. Also the listing says "M for no animation": the Birdeye source binds no `M` (Claimed by the listing; Xaero's own key is not read here).
- Category: client UI and camera (Modrinth categories `adventure`, `utility`; additional none). Measured (Modrinth API).

## 5. Defaults

- Config file: `config/birdeye.json`, created by the mod when missing (`BirdeyeConfig.load`, from `FMLClientSetupEvent`). Defaults (Measured by reading): `UNLOCK_HEIGHT = false`, `ANIMATION_DURATION_MUL = 0.5`, `ANIMATION_DURATION_MIN = 1`, `ANIMATION_DURATION_MAX = 3`. Config screen `BirdeyeConfigScreen` (Cloth Config). The Modrinth listing says speed, min and max duration and unlock height are set with Cloth Config (Claimed).
- Main feature on by default: yes. The toggle mapping is set, no setting needs to be turned on (Measured by reading: `TOGGLE_CAMERA` is a plain `KeyMapping` with `GLFW_KEY_N`, `KEYSYM`).
- Default key bindings (Measured by reading `BirdeyeClient.java`, category `category.birdeye`):
  - `key.birdeye.toggle_camera` (label "Open Map Using Birdeye"): `N`, keyboard.
  - `key.birdeye.skip_animation` (label "Skip Animation"): mouse button 0 (left click), mouse.
- Against the key rule (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50-53): `N` is not on the list of the rule (no function key, no number, not R, not Z, X, C, V, G, B, Tab, left Alt). The pack's `keybindings.txt` and `extra/options.txt` do not touch `N` (grep of `config/defaultoptions/` for `keyboard.n`: no hit). So `N` stays on its default. Not checked: that no other installed mod uses `N` by default (the default keys of the 196 jars were not read).
- The skip key is the left mouse button, which is also the default of the attack key. The rule covers keyboard keys, so it does not apply. Behaviour (measured by reading `KeyMappingMixin`): with no animation running, the loop still counts the click for every matching mapping, so attack still works; during the animation the attack click is not counted.
- Key Binding Patch: its combinations are not read here (the Birdeye key path is the one cancelled by KBP's Overwrite, see section 7).
- `config/birdeye.json` is not shipped by the pack (`config/` has no `birdeye*` file, measured). If the pack wants to ship values, they go in `config/` (the mod writes the file at client setup, which may be before Default Options copies `extra/config/`: the first-launch log decides, see `CLAUDE.md` Rules). Not checked in a launch.

## 6. Dependencies and side

- Required by the jar (`mods.toml`, Measured by reading):
  - `forge` `[46,)`: installed (Forge 47.4.28). In range.
  - `minecraft` `[1.20.0,1.20.1][1.20.4]`: installed 1.20.1. In range.
  - `xaerolib` `[1.0.42,)`, mandatory, side CLIENT: no metafile in the pack (candidates.md: not installed as its own metafile). Measured: the installed `xaeroworldmap-forge-1.20.1-1.47.0.jar` carries `META-INF/jarjar/xaerolib-forge-1.20.1-1.7.3.jar` whose `mods.toml` declares `modId = "xaerolib"`, `version = "1.7.3"`. Inference: Forge loads the nested jar and the `xaerolib` modId is present at 1.7.3 (in range). Not run.
  - `xaeroworldmap` `[1.40.4,)`, mandatory, CLIENT: installed 1.47.0. In range.
- Optional (`mods.toml`): `cloth_config` `[0,)`: installed (`cloth-config-11.1.136-forge.jar`, modId `cloth_config`). `xaerominimap` `[25.3.5,)`: installed 26.6.0 (in range).
- Modrinth dependency list of the 1.20.1 Forge file (Measured, API): `NcUtCpym` required (Xaero's World Map), `9s6osm5g` optional (inference: Cloth Config), no `xaerolib` entry, no `xaerominimap` entry. So the Modrinth list does not show the mandatory `xaerolib` of the jar.
- Side: client. `mods.toml` dependencies all `side = "CLIENT"`; `BirdeyeForge` is a `@Mod` without a `Dist`, and the client-only event handler is `Dist.CLIENT` (Measured by reading). Modrinth: `client_side` required, `server_side` unsupported (Measured). The metafile should carry `side = "client"` (packwiz `both` is to be checked by the researcher; this profile does not change it). Server load: not run; the Modrinth "unsupported" is Claimed.
- Dependency of the pack: none of the installed mods requires Birdeye.

## 7. Conflicts with the installed mods

### Same function or shared options
- No installed mod has a map opening animation (measured by the name list of the installed index; the researcher's list of similar addons is the other profiles' work).
- Xaero's World Map 1.47.0 ships the `OPENING_ANIMATION` option (constant found in the jar). Its default was not read here (the option value is in its config, not in `config/`: `ls config | grep -i xaero` showed the pack's `xaero` config files only; the value of the opening animation in the pack's shipped World Map profile was not checked).
- `config/`: the pack ships no Birdeye file (see section 5).

### Mixin scan against `installed-mixins.tsv`
- Scan run: `mixin_scan.py` on the jar (32 rows, 1 jar; `cand.tsv`), then `mixin_overlap.py` against `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/installed-mixins.tsv` (the 196 installed jars; 11,274 Mixin rows; 151 jars with Mixin rows, from the researcher's index). Output: `overlap.md` in the work directory.
- The overlap script reports 10 pairs of the same class and method with an installed Mixin, and 2 hard-conflict rows (Measured):
  - `KeyMapping` `m_90835_` (`click`): Birdeye `com.mifort.mixin.KeyMappingMixin` `Inject` HEAD (`birdeye$click`), installed `key-binding-patch/[MC-1.20] Key Binding Patch v1.3.3.5 - 2025-4-1.jar` `com.kbp.client.mixin.KeyMappingMixin` `Overwrite` `m_90835_`. The project rule counts an `@Overwrite` on a hooked method as hard.
  - `KeyMapping` `m_90837_` (`set`): the same pair (Birdeye `birdeye$set` HEAD, Key Binding Patch `Overwrite m_90837_`). Hard.
  - Note on the source of the hard rows: Birdeye's `@Inject` strings and Key Binding Patch's `@Overwrite` strings are both in the SRG names of the Forge jars. The scan compares names as written, so the match here is on `m_90835_` and `m_90837_` on both sides. Inference: `m_90835_` is `KeyMapping.click` and `m_90837_` is `KeyMapping.set` (the Birdeye source names them so; the SRG pairing was not checked against a mapping file).
  - Other pairs on the same method, plain Inject (not hard): `Minecraft` `m_91152_` (`setScreen`, shared with dynamic-fps and smooth-gui); `GameRenderer` `m_109120_` (`renderItemInHand`, gnetum); `GameRenderer` `m_109141_` (`getFov`, entity-model-features and simply-swords); `Gui` `m_280421_` (`render`, dynamic-fps); `MouseHandler` `m_91523_` (`turnPlayer`, simply-swords).
- Consequence (inference, not run): the two Birdeye injectors cancel the method at its head, so if Mixin applies them on the method Key Binding Patch overwrites, Key Binding Patch's combination logic in `click` and `set` would not run while Birdeye's head injector cancels, and Birdeye's loop would act on plain keys only. Whether Mixin applies the injector, drops it or fails at load was not run. The project rule (hard conflict) applies regardless. Key Binding Patch is installed for TACZ's interact combo (`.claude/refs/notes.md`, line 13), so this overlap touches a shipped rule.
- Hand check on `GuiMap` (the scan does not match SRG and Mojmap spellings): installed Combined Arms `tacz_sewv-0.1.8.jar` `MixinGuiMap` has `Inject removed HEAD` (`tacz_sewv$rtsClosed`), and Birdeye's `CloseMixin` has `Inject m_7861_ HEAD` (its `removed`; the scan wrote `m_7861_`, the SRG name of `Screen.removed`). Both are plain Inject at HEAD, no hard conflict. `GuiMap` does not declare `removed` (the World Map 1.47.0 class has no `removed` string but has `m_7861_` as a method reference); whether Mixin finds an inherited method for an injector was not run. This is a load-time risk to check in the game log.
- `GuiMap` other hooks: `onInputPress`, `applyZoomLimits` (`require = 0`), `changeZoom` (`require = 0`): no installed Mixin targets these names (scan rows for `xaero.map.gui.GuiMap`: Combined Arms (init, mapClicked, mouseClicked, mouseReleased, mouseScrolled, keyPressed, removed, render x3, getRightClickOptions), Create (`render` INVOKE; accessors), so no overlap with those three names). `onInputPress`, `applyZoomLimits` and `changeZoom` exist in the installed World Map jar's `GuiMap.class` (constant pool). Signatures not checked.
- Create's `XaeroFullscreenMapMixin` (`GuiMap.render`, INVOKE `GuiGraphics.blit`) and Birdeye's camera mode: not hooked by Birdeye (no `render` injector in Birdeye's `CloseMixin`). Combined Arms's TAIL injectors on `render` are on the same method as Birdeye's HUD cancel? No: Birdeye cancels `Gui.render` (the HUD), not `GuiMap.render`.
- Jtrans: `XaeroUpdateConstructorMixin` on `xaero.lib.client.gui.GuiUpdateAll`. Not related to Birdeye's targets.
- Hard conflicts count: 2 rows (the two KeyMapping methods, both against Key Binding Patch). Installed jars scanned: 196 (the index). Installed jars with Mixin rows: 151.

### Key Binding Patch and the key rule
- Birdeye has no key combination; its two keys are plain `KeyMapping`s. The conflict above is the path, not the keys.

## 8. Issues

Bugs, conflicting and compatibility (by reading and the tracker):
- Issue tracker: 0 open (WebFetch of `https://github.com/mifort-github/Birdeye/issues`, "Open 0 (0)"; closed not counted). No issue number to cite. Claimed by the page only: this is not checked against the API (`gh api` was refused: "GitHub access to this repository is not enabled for this session", HTTP 403).
- Conflicting (Measured by reading, see section 7): 2 hard-conflict rows with Key Binding Patch on `KeyMapping.click` and `KeyMapping.set`, which the pack's key combinations use. Not run.
- Compatibility (inference): `GuiMap.removed` is inherited (section 7); a load failure here would be a required injector failure (`defaultRequire 1`) and would stop the game at start. Not run.
- Heavy: no measure. Per-frame loops only during the animation (section 4).
- Complicated: the mod cancels `KeyMapping.click` and `set` for every key, and it changes the HUD and the hand. Its own source comment-free design; the author states the map "without touching anything else" (listing), and the source does more (section 4).
- Game balance: not applicable (a client camera feature).
- Stated limits: no server side.

## 9. Checks

`Func ✓ | Future ~ | DL MR+CF ~ | Build ✓ | Conf ✓ (196 installed jars scanned; 2 hard-conflict rows)`

- Func ✓: jar and 1.20.1 source read (`/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/birdeye-for-xaero/src1201`, `git clone --depth 1 --branch 1.20.1`), not run in game.
- Future ~: the repository and the listing were read; `gh api` was refused, the repo was read with `git ls-remote` and WebFetch. The last commit is 2026-08-30 and the last release 2026-08-31 (3.5 months to 2026-12-07 from the last commit: about 3.3 months). No direction stated.
- DL MR+CF ~: Modrinth 768 (measured); CurseForge about 1.9K (WebFetch summary of the page; date counted not shown).
- Build ✓: `mods.toml`, `birdeye.mixins.json` and the manifest read from the jar; the 1.20.1 Forge file hash matches Modrinth. The jar was not rebuilt from the source (the Gradle build was not run).
- Conf ✓ with 196 installed jars scanned: 2 hard conflicts (Key Binding Patch, `KeyMapping.click` and `set`).

## 10. Not checked

- The game: nothing was run, no launch, no key press, no measure of frame time. The render cost is inference from the code.
- The CurseForge API (behind Cloudflare; WebFetch only). The CurseForge slug was guessed and matched by content.
- GitHub API (`gh api` refused for this repository: "GitHub access to this repository is not enabled for this session", HTTP 403). The issue count and the commit dates come from WebFetch and `git ls-remote` / clone. Closed issues not counted.
- The Mixin apply/drop behaviour in Mixin for the overwritten `KeyMapping` methods and for the inherited `GuiMap.removed`: not run.
- The signature of `GuiMap.onInputPress`, the `GuiMap` constructor used in `CameraAnimation` and the `ClientConfigManager` API of World Map 1.47.0: not read in the World Map source (none is in the repository; only the jar constants were read).
- Whether another installed mod binds `N` by default: the default keys of the 196 jars were not read.
- The server load of the jar (`side = CLIENT` is read; the Modrinth "server unsupported" is Claimed).
- The license consequence for the `.mrpack` and the CurseForge `.zip` (a reading of the license is for the maintainers).
- The 1.21.1 branch and the Fabric, Quilt and NeoForge builds: out of scope (not 1.20.1 Forge).
- Xaero's World Map `OPENING_ANIMATION` default in the pack's configs: not read.
