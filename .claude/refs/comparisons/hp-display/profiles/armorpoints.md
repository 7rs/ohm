# Profile: C4 Armor Points ++ (slug `armorpoints`)

Topic: hp-display. Profiler facts only; the comparison and any ranking are the `synth` run's. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/armorpoints/` (the jar in `cand/armorpoints/`, the extracted jar in `armorpoints_x/`, the full clone in `armorpoints/src/full/`, the 3.1.1 source export in `armorpoints/src/v311/`, the Gnetum clone in `armorpoints/src/gnetum/`).

Stop check: the newest 1.20.1 Forge file is `armorpointspp-forge-1.20-3.1.1.jar`. Its `mods.toml` range is Minecraft `[1.20,1.21)` and Forge `[46,)`, so it loads on Minecraft 1.20.1 and Forge 47.4.28 by its metadata (Measured by reading). It was not run in a game. No stopper.

Summary of the facts the researcher asked for (all Measured by reading the jar and the 3.1.1 source, not run in game):
- Health as a number: yes. A text next to the health bar shows `current/max`, and `+absorption` when absorption is above 0. Default on (`showHealthValue = true`).
- Hundreds of HP: the text shows them. The heart bar does not: it shows 10 hearts and changes colour in layers of 20 HP up to 200 HP (layer index capped at 10), so above 200 HP the 10 hearts are full in the top colour and do not change.
- Compression: the heart row does not grow. One row of 10 hearts is drawn and the HUD height is raised by one row only. The stacking is in colour layers within the 10 hearts, not in extra rows. Absorption is drawn as a border around the bar (default) and saturates at 10 border positions.
- Drawing: a Forge overlay. It registers with `RegisterGuiOverlaysEvent` and replaces the vanilla `minecraft:player_health` and `minecraft:armor_level` overlays. It also cancels the vanilla tab-list score render through one Mixin (`PlayerTabOverlay.renderTablistScore`, HEAD, cancellable). No Mixin into `Gui` or `ForgeGui`.
- Mixin hard conflicts against the installed index: 0 (scan of 9 Mixin rows against `installed-mixins.tsv`, 195 installed jars indexed, 151 with Mixin rows).
- Side: client only. Dependencies: Forge and Minecraft only. No keys. Config file: `armorpointspp-client.toml` (client config).
- Licence: MIT.
- Maintenance: the 1.20.1 Forge jar has not changed since 2023-06-28. The repository's last commit (default branch `main`) is 2025-07-13, a NeoForge 1.21.x port.

## 1. Identity

- Name: Armor Points ++ (`displayName` ArmorPoints++ in `mods.toml`). Mod id `armorpointspp`. Slug `armorpoints`. Kind: mod.
- Modrinth: https://modrinth.com/mod/armorpoints (project id `xvAim1vw`, Measured: Modrinth API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/armorpoints (the page was read through WebFetch; the file list was not).
- Repository: https://github.com/Cheos137/ArmorpointsPlusplus (MIT, default branch `main`, Measured: `git clone` succeeded; the GitHub API returns 403 in this session).
- Issue tracker: https://github.com/Cheos137/ArmorpointsPlusplus/issues/new/choose (from the Modrinth record).
- Official site: none found (Modrinth `discord_url` https://discord.gg/rBmVqjrazz, Claimed: author's listing). Wiki: the `textureSheet` option comment in `core/.../adapter/IConfig.java` refers to https://github.com/Cheos137/ArmorpointsPlusplus/wiki/Custom-Texture-Sheets (Claimed, the wiki was not opened). Modrinth `wiki_url` is empty.

## 2. Release

- Newest file for Minecraft 1.20.1 with Forge (Modrinth version list, Measured: Modrinth API, 2026-12-06): version `3.1.1`, version id `forge-1.20-3.1.1`, file `armorpointspp-forge-1.20-3.1.1.jar`, size 186,794 bytes, published 2023-06-28T10:18:50Z, release type `release`, environment `client_only`. Modrinth game versions: `1.20`, `1.20.1`. Loader: `forge`.
- Hashes (Measured, computed on the downloaded jar and compared with the Modrinth record): SHA-1 `d64226d008c10562e27b4b4b3d85f76146311563`, SHA-512 begins `f878c66eea113f67`. Both match.
- `META-INF/mods.toml` (Measured by reading the jar): `loaderVersion = "[46,)"`; dependency `forge` `versionRange = "[46,)"` mandatory; dependency `minecraft` `versionRange = "[1.20,1.21)"` mandatory. Its `[[mods]]` has `displayTest = "IGNORE_ALL_VERSION"`, no `[[dependencies]]` beyond Forge and Minecraft.
- The `side="BOTH"` in those two dependency blocks is the side of the dependency (Forge, Minecraft), not of the mod. The candidate table read it as the mod's side; the mod is client only (see section 6).
- Manifest (Measured): `MixinConfigs: armorpointspp.mixins.json`, `Implementation-Title: forge-1.20`, `Implementation-Version: 1.20-3.1.1`, timestamp 2023-06-28T12:16:43+0200.
- Other Forge 1.20.x files on Modrinth (Measured): `forge-1.20-3.1.0` (2023-06-09); the 1.20.2 and 1.20.3/.4 Forge-named files are tagged `neoforge` on Modrinth and are not 1.20.1 files. No Forge 1.20.1 file newer than 3.1.1.

## 3. Downloads and future

- Modrinth (Measured: API, 2026-12-06): project downloads 1,192,689; the 3.1.1 Forge file 1,029,407. Project `updated` 2023-12-24 (the 1.20.3/.4 ports). 113 followers.
- CurseForge (Claimed: WebFetch summary of the project page, not the API, not verified): total downloads "14,130,506". The page's file summary lists 1.20.3/.4 (2023-12-24) and 1.20.2 (2023-11-24) Forge files and no 1.20.1 Forge file in that summary. The file list was not read, so "no 1.20.1 Forge file on CurseForge" is not confirmed.
- Last release: 3.1.1 for Forge 1.20 (2023-06-28). Fabric 1.20 has 3.1.2 (2023-07-31). Last Modrinth upload of any file: 2023-12-24.
- Last commit on the default branch: `24862b8`, 2025-07-13, "port to neo 1.21.1, 1.21.4, 1.21.5 and 1.21.7" (Measured: `git clone` full history). Commits that touched the 1.20.1 Forge folder after 3.1.1: five, from 2025-05-26 to 2025-07-13, all moves and build or port changes (`224c8fb`, `d1a5231`, `df060c2`, `b8ef280`, `24862b8`). The 1.20.1 Forge source at HEAD differs from the 3.1.1 source by 42 changed lines (Measured by `git diff -M`); the visible changes are import order and formatting. The rest was not read. The repository has no git tags (Measured: `git ls-remote --tags`), so the 3.1.1 source was found by the commit "bump version to 3.1.1" (`01fa249`, 2023-06-28, `modVersion=3.1.1`), not by a tag.
- Open issues: 30 on the repository page (Claimed: WebFetch summary). In the issue search the page shows 25 of 111 results: 18 open, 7 closed (Read through a WebFetch summary, see section 8).
- Direction stated by the author (Claimed, Modrinth body and GitHub README via WebFetch): "only the latest version of this mod will ever receive support", and Minecraft versions in the "Unsupported" column "will not receive any updates". The author's supported-version board is on GitHub Projects (not read). The 2025 commits show work on NeoForge 1.21.x ports; no commit after 2023 is a 1.20.1 release.

## 4. Function

- Purpose (Claimed, Modrinth description): "Allows you to see armor values above 20 and stack multiple health bars onto one."
- What the source does (Measured by reading, 3.1.1 `forge-1.20` and the jar, same classes):
  - Health: `HealthComponent` draws 10 heart positions (`max = min(10, (maxHealth+1)*0.5) - 1`, so 10 for maxHealth of 19 and up). Each heart's sprite is chosen from a colour layer `heartStack = min((health-1)/20, 10)`: one colour layer per 20 HP, 11 colours (0 to 10). Above 200 HP every heart is drawn full in layer 10.
  - Health text: `HealthTextComponent` shows `health` (clamped to max) then `/max` when health is below max (both `ceil`), `+absorption` in the absorption colour when absorption is above 0, and `freeze%` when frostbite text is on and the player is frozen. Default position: right-aligned at the left edge of the bar, on the health row (`ctx.x`, `ctx.y + 0.5`). A custom X/Y and alignment exist behind `enableHealthValueConfig` (default off).
  - Absorption: `AbsorptionComponent` draws it as border hearts (`fullBorders = floor(0.05 * absorption * 0.25)`, loop over 10 positions), so the borders saturate at about 800 absorption. The overlay mode (`useAbsorptionOverlay`, default off) draws it inside the bar instead; not read in detail.
  - Armor: replaces the vanilla armor row (`armor_level`) with its own; levels above 20 are drawn as coloured icons (not part of this profile's focus).
  - Tab list: `PlayerTabOverlayMixin` replaces the score render on the tab list when the objective is the health display (default on).
  - Debug: an overlay `debug` registered above all, off by default (`debug = false`).
- Above 200 HP the source does not make the bar show more: the 10 hearts saturate in layer 10, so the difference between 201 and 1160 HP is only the text. Above 1000 HP the text is the only display. Max HP is shown as the value the game reports (`ceil(maxHealth)`); the mod does not change the attribute.
- What it does not do (Measured by reading): no change of the number of heart positions (always 10), no fractional display of hearts, no entity bars, no mount bars (the mount overlay is left alone), no change to the max-health attribute, no server part.
- Where the description and the source agree: "stack multiple health bars onto one" is the colour layering of 20 HP per layer, up to 200 HP. The description does not say that the stack stops at 200 HP (Measured by reading). The description says the text is shown next to the bars: yes.
- Category: HUD (health and armor display; Modrinth categories `adventure`, `decoration`, `utility`).
- Not run: the rendering at 1160 HP and the text width at the GUI scale of the pack were not seen in a game.

## 5. Defaults

Measured by reading `core/.../adapter/IConfig.java` (defaults) and `ApppConfig` (config file). Config file: `config/armorpointspp-client.toml` (client config type; the file name follows Forge's `<modid>-client.toml` convention, Inference, not run).

| Option (`key`) | Default | What it does |
|---|---|---|
| `enableHealthBar` | true | custom health bar (10 hearts, colour layers) on |
| `showHealthValue` | true | the health number text is on (the main feature of this profile) |
| `hideHealthBar` | false | hides bar and text when true |
| `alwaysShow10HeartBGs` | false | 10 heart backgrounds even when max health is lower |
| `enableAbsorption` | true | absorption as border |
| `useAbsorptionOverlay` | false | absorption inside the bar, off |
| `absorption` | 0.25 | pixels per absorption point |
| `enableArmorBar` | true | own armor bar |
| `enableToughness` | true | toughness overlay |
| `showFrostbitePercentage` | true | frostbite % next to the bar |
| `enableTablistHealth` | true | tab-list health (score objective of type hearts) |
| `maxTablistHeartCount` | 10 | tab list max hearts |
| `textShadow` | true | text shadow |
| `textureSheet` | `default` | heart sprite sheet (`StandardTextureSheet`) |
| `debug` | false | debug overlay off |
| `hideCompatWarnings` | false | the Forge log warnings for ColorfulHealthBar, OverloadedArmorBar and Mantle stay on |
| `enableHealthValueConfig` | false | custom position of the text off |

- The main feature (the number and the colour-layer bar) is on at the default settings. No setting needs to change for the number to show.
- The config has no max-health cap and no option that limits the number of heart rows (the rows are always one).
- No key bindings: the jar has no `KeyMapping` class (Measured: 0 hits). Key rule: nothing to check.

## 6. Dependencies and side

- Required mods: only Forge (`[46,)`, installed Forge 47.4.28, in range) and Minecraft (`[1.20,1.21)`, installed 1.20.1, in range). No mod dependency in `mods.toml` (Measured). No optional dependency.
- Puzzles Lib, Kotlin for Forge, Cloth Config: not needed by this jar.
- Side: client only. Evidence (Measured by reading): the `@EventBusSubscriber(value = Dist.CLIENT)` on `Overlays`; the Mixin config lists only `client` (3 entries) and `server` is empty; the mods.toml has no server-side class. Modrinth `environment = client_only`, `client_side = required`, `server_side = unsupported` (Measured: API). The README and the Modrinth body say "Clientside ONLY" (Claimed). So the metafile should be `side = "client"`. The candidates table said "BOTH" from the dependency lines in `mods.toml`; that was a misreading and is corrected here.
- Server: nothing to install. With `side = "client"` the server install skips it.

## 7. Conflicts with the installed mods

### Mixin scan (Measured, with the scripts in `.claude/refs/comparisons/hp-display/scripts/`)

- `mixin_scan.py` on the candidate jar: 9 rows. Mixins: `HealthStateMixin` (Accessor `getLastValue`, `getLastUpdateTick`, `getBlinkUntilTick` on `PlayerTabOverlay$HealthState`), `IRegisterGuiOverlaysEventMixin` (Accessor `getOverlays`, `getOrderedOverlays` on `RegisterGuiOverlaysEvent`), `PlayerTabOverlayMixin` (Inject `renderTablistScore` at HEAD, cancellable, on `net.minecraft.client.gui.components.PlayerTabOverlay`).
- `mixin_overlap.py` against `installed-mixins.tsv`: no pair with the same target class and method. Hard conflicts (same Redirect or ModifyConstant, or Overwrite on a hooked method): 0. The index holds 195 installed jars (151 with Mixin rows, 11,274 rows).
- Reading by hand (the scan compares names as written): the candidate's method is `renderTablistScore`, whose intermediary/SRG name in the candidate's refmap is `m_280582_` (Measured: `armorpointspp.refmap.json` in the jar). ImmediatelyFast's `MixinPlayerListHud` hooks `PlayerTabOverlay` method `m_280406_` (HEAD `beginBatching`, RETURN `endBatching`), a different method by the refmap. So the two do not hit the same method (inference: `m_280406_` is the outer tab list render). No hard conflict on the tab list.
- Installed hooks on the other targets the candidate depends on (Measured from the index): `RegisterGuiOverlaysEvent`: 0 Mixin rows; `PlayerTabOverlay$HealthState`: 0 rows; `PlayerTabOverlay`: only ImmediatelyFast. Candidate does not hook `Gui`, `ForgeGui` or `BossHealthOverlay`.
- The brief's list, one line each: Embeddium (`ForgeGui` renderHUDText, `Gui` render, debug hooks): no overlap with the candidate's hooks. Oculus (`ForgeGui` render, `Gui` renderVignette): no overlap. ImmediatelyFast (`ForgeGui` renderArmor, renderAir, renderFood, renderTitle, renderHealthMount; `PlayerTabOverlay` batching; `BossHealthOverlay`): see below. Gnetum (`ForgeGui` WrapOperation `m_280421_`; `BossHealthOverlay`): see below. Immersive UI (`ForgeGui` render, `Gui` renderHotbar): no overlap by target. Shoulder Surfing Reloaded (`Gui` renderCrosshair, `ForgeGui` renderSpyglassOverlay redirect): no overlap. BetterF3 (`ForgeGui` renderHUDText, renderFPSGraph; `DebugScreenOverlay`; `Gui`): no overlap with the candidate's Mixin hooks. Aether (`BossHealthOverlay`, `Gui` accessors): no overlap. Iron's Spells (`Gui` renderExperienceBar): no overlap. Heart Crystals: no Mixin rows (its jar has none).
- Mixin rows are not the whole story: overlay registration is not a Mixin. Installed jars whose classes contain the strings `RegisterGuiOverlaysEvent`, `player_health` or `armor_level` (string scan of top-level classes, not read): Aether (`player_health`), Puzzles Lib (`armor_level`, `player_health`), Superb Warfare (`armor_level`), Doggy Talents Next (`renderHealth`), and 24 others with `RegisterGuiOverlaysEvent` only (Create, Botania, Mekanism, Xaero's minimap, Irons Spells, and others). Whether any of them replaces or reorders `player_health` or `armor_level` was not read. Superb Warfare and Aether are the two to read first.

### Interaction points (Measured by reading the candidate source; the effect on the installed jars is inference)

- `armor_level` is unregistered and re-registered by this mod. Vanilla `ForgeGui.renderArmor` is then not called by the default path, so ImmediatelyFast's `renderArmor` hook is not reached for the armor bar (inference from the registration, not run). Superb Warfare also uses `armor_level` (string hit above, not read).
- `player_health` is replaced (`registerOverriding`). When `enableHealthBar` is off the candidate calls `gui.renderHealth` again, so a hook on `ForgeGui.renderHealth` would still run then. No installed mixin hooks `ForgeGui.renderHealth` by name (Measured: the index).
- Gnetum: its `ForgeGuiMixin` wraps the `ForgeGui` method `m_280421_` (descriptor `(GuiGraphics, float)V`) and hooks `RenderGuiOverlayEvent` Pre and Post (Measured: the Gnetum 2.5.1 jar). Gnetum's classes include `HudDeltaTracker`, `CacheSetting`, `UncachedElements` (with `moddedOverlay`, `vanillaOverlay`, `moddedPre`, `moddedPost`). Whether Gnetum caches the candidate's overlays (`armorpointspp:*` and the replaced `minecraft:player_health`) or redraws them every frame is not settled: the Gnetum source for 1.20.1 Forge is not in the repository's current tree (its `versions/` has 1.20.1 Fabric only). Not checked. An in-game test is needed: the health text changes every tick.
- Overlay order: the candidate places its overlays above `minecraft:player_health`, `minecraft:item_name` and `mount_health`. Other mods that register above the same ids change the order (not read).
- Installed mods with the same function (a number or a health bar on the HUD): none of the installed mods is a player HUD health number mod (Measured from the index and from `.claude/refs/notes.md`). Jade (entity health), Shoulder Surfing Reloaded (`HealthBarRendererMixin`, not read), Gravestone, Iron's Spells (mana and cast bars), Doggy Talents (`renderHealthMount`), L2 Hostility (`DifficultyOverlay`, not read) are named from class names only.
- Options the installed mods already ship that do the same job: none for the player health number (the config grep of `modpacks/ohm/config/` found no HUD number key; `heart_crystals.json`, `healpgood-common.toml` and `improvedmobs/common.toml` have no display key, per `.claude/refs/comparisons/hp-display/candidates.md`).
- Compatibility warnings in the code (Measured): on Forge FML setup the mod logs a warning when `colorfulhealthbar`, `overloadedarmorbar` or `mantle` is loaded. None of the three is installed (Measured: `installed/` directory names).
- AttributeFix (installed): the Modrinth description says it is needed for armor above 30 when armor comes from attribute modifiers (Claimed). It is not needed for health.

## 8. Issues

Read from the GitHub issue page through WebFetch (a summary of the page, 25 of 111 results, sorted newest first, not verified line by line). Repository: https://github.com/Cheos137/ArmorpointsPlusplus/issues.

- Bugs (open): #93 "Textures broken for HUD (and menu buttons)", labels bug, forge, minecraft 1.20, priority high (2024-01-30). #92 "No text is displayed", bug, forge, minecraft 1.12, priority high (2024-01-28). #91 "Top is not shown", bug, forge, minecraft 1.12, priority high (2024-01-28). #98 "Crash when switching gamemode to survival (NoSuchMethodError with Spectrum 1.7.6)", bug, fabric labels, priority high (2024-02-18). #115 "Having max health reduced while absorption overlay exceeds it freezes excess absorption", bug, fabric and forge labels (2026-09-10). Note: #115 concerns the absorption overlay mode, which is off by default.
- Bugs (closed): #113 "Health number incorrectly rendered with Tinker's Construct" (closed 2025-07-18). #108 "Crash on render attempt" (closed 2025-02-26). #107 "Health point number at top of screen in Survival" (closed, not a bug). #106 "Health text value not where it should be" (closed, not a bug). #103 "Icons have higher y than usual" (closed, invalid).
- Heavy, complicated, game balance: none found in the page summary.
- Conflicting and compatibility requests (open, feature requests, not reports of a crash with an installed mod): #111 Xaero's minimap with libhud (fabric label), #109 Partial Hearts (fabric label), #105 Mindful Eating (forge), #104 Spice of Life (fabric and forge), #102 Overloaded Armor Bar, #101 Colorful Hearts, #100 Tough as Nails (fabric), #95 Quark Elytra indicator (forge).
- Feature requests (open): #97 "Armor hotbar and heart values stack when overflowing beyond 20 HP" (2024-02-17). The page does not say what behaviour the requester expects; the current source already stacks health in colour layers up to 200 HP. #94 translation of the config screen. #114 "Saturation being able to see true value" (2026-05-08, forge and fabric labels). #99 Detailed Armor Bar.
- Sources of the negative points in the Modrinth record (Claimed): "Some mods which override/draw over the armor/health bar may be incompatible and must either be removed or some config setting must be changed".
- The repository has 30 open issues (Claimed: repository page summary). The issue search shows 111 results in total.
- Issues the author closed as "not a bug" (#106, #107): the number's position and its presence at the top of the screen were not bugs according to the author.

## 9. Checks

`Func` ✓ (read from the source, 3.1.1 and jar; not run in game) · `Future` ~ (the 1.20.1 build has not changed since 2023-06-28; the repository's last commit is 2025-07-13 on NeoForge 1.21.x ports; the author states no support for unsupported versions) · `DL` MR+CF ~ (Modrinth read through the API; CurseForge total read through a WebFetch summary, and the 1.20.1 file list not read) · `Build` ✓ (`mods.toml` read: Forge `[46,)`, Minecraft `[1.20,1.21)`; not run) · `Conf` ✓ (candidate's 9 Mixin rows against 195 installed jars; 151 with Mixin rows; 0 hard conflicts; the tab-list hook checked by hand by the refmap; overlay registration in 28 installed jars scanned by strings, not read).

## 10. Not checked

- Run in game: none. The text, the colour layers, the 200 HP saturation, the absorption borders and the overlay replacement are read from the source, not seen. The text width at high max HP at the pack's GUI scale was not measured.
- Gnetum's cache for this overlay (the Gnetum 2.5.1 1.20.1 Forge source was not found: the repository has no 1.20.1 Forge tree in its current tree, and the git history had no `UncachedElements` source). Open question for the researcher: an in-game test with Gnetum on.
- The Forge 1.20.1 version on the git history after 2023 (the 42-line difference from 3.1.1 was not read line by line).
- Registration of the overlays by Superb Warfare, Aether, Puzzles Lib and the other installed jars listed in section 7 (strings only).
- The CurseForge file list (the API was not reachable; the WebFetch summary read no 1.20.1 Forge file, not verified).
- The GitHub API (403 in this session): repository activity, the list of tags and releases, and the commit count were read through `git` and the WebFetch summary, not the API. The repository has no git tags.
- The wiki page (Custom Texture Sheets) and the issue list beyond the 25 entries of the first page.
- The Modrinth page for the Forge 1.20.1 file's changelog (not in the API record).
- Whether the mod would change anything on a server (the mod is client-only and was not checked for server side effects).
