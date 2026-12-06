# Profile: PartialHearts (partialhearts)

Topic: hp-display. Candidate C6. Facts only; no comparison with other candidates. Work files: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/partialhearts/`, extracted in `x/partialhearts-ph/`, Mixin rows in `ph-scan/partialhearts-cand.tsv`, overlap output in `ph-scan/overlap.md`).

Stopper: none. The jar loads on Forge 1.20.1 by its `mods.toml` (not run).

Labels used: Measured (a tool or a count), Measured by reading (bytecode, jar text, or a web page read in full), Claimed (the author's or a listing's words), inference (my reasoning from the facts, not run).

## 1. Identity

- Name: PartialHearts (`displayName = "Partial Hearts"` in `mods.toml`). Slug: `partialhearts`. Kind: mod (client overlay and Mixins; a config screen and a key binding).
- Author: DialingSpoon (`authors` in `mods.toml`). Modrinth team id `5W4xDXvg`.
- Modrinth: https://modrinth.com/mod/partialhearts (project id `yCDCIq0C`, read 2026-12-06 through the API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/partialhearts (page read through WebFetch; the file list on the page shows no 1.20.1 file, see section 2).
- Repository: https://github.com/19Phin/Partial-Hearts (Modrinth `source_url`). WebFetch shows the same repository under the owner `DialingSpoon527/Partial-Hearts`, and `mods.toml` names `https://github.com/DialingSpoon527/Partial-Hearts/issues` as its `issueTrackerURL`. Measured by reading (WebFetch), so the two owner names point at one repository (inference from the redirect).
- Official site: none (Modrinth `wiki_url` and CurseForge website: none). Wiki: none found. Discord: https://discord.gg/G7aYuWF7ad (Modrinth `discord_url`, Claimed).
- Licence: MIT (Modrinth and `mods.toml`, Measured by reading).

## 2. Release

Newest Forge 1.20.1 file (Modrinth, `loaders=forge`, `game_versions=1.20.1`, read 2026-12-06):

- Version: `1.1.0-1.20.1`. File: `partialhearts-forge-1.1.0-1.20.1.jar`. Released 2025-11-30 00:34:46 UTC. Release type: release.
- Hash: the local jar's SHA-1 is `82ded1f09cd08d532f3ec8c1b829db93f2da8802`, the same as the Modrinth file record. The local SHA-512 starts `09c7986d...`, as on Modrinth (Measured).
- Size: 699,117 bytes (Measured).
- The same version also has a Fabric file for 1.20.1 (`partialhearts-fabric-1.1.0-1.20.1.jar`, same day). Modrinth's 1.1.0 list has no Forge build for other 1.20.x versions in my query (query limited to 1.20.1).
- Modrinth's newest file overall is 1.1.1 for 26.x and 1.21.11 (Fabric and NeoForge builds, 2026-09-17). CurseForge's file list shows only the 1.21.x and 26.x Fabric and NeoForge files (page text, Measured by reading). No 1.20.1 file is in the CurseForge list the page showed; the list may be partial.
- `META-INF/mods.toml` (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[46,)"`, `license = "MIT"`, mod `partialhearts` version `1.1.0-1.20.1`. Dependencies: `forge` mandatory, range `(46,48)`, side BOTH; `minecraft` mandatory, range `(1.19.4,1.20.2)`, side BOTH. Forge 47.4.28 and Minecraft 1.20.1 are both in range. The jar also carries Jar-in-Jar `mixinextras-forge` 0.5.0 (`META-INF/jarjar/metadata.json`).
- Loader: Forge. The `mods.toml` is in the jar (no fabric.mod.json). Loads on Forge 1.20.1: yes by reading (not run).
- `pack.mcmeta` `pack_format` 18 (a resource-pack field of the jar, Measured by reading).

## 3. Downloads and future

- Downloads, Modrinth: 100,036 (API, 2026-12-06). The candidate row's 99,915 was an earlier read. Followers 106.
- Downloads, CurseForge: 86.8K in the header and 86,832 in Details (WebFetch, 2026-12-06; the page shows no reading date). CurseForge download counts are not in the API read (the API was unreachable in this session per the candidate row).
- Last release (Modrinth): 2026-09-17 for the 26.x and 1.21.x builds. Last Forge 1.20.1 release: 2025-11-30 (about one year before this read). Earlier 1.20.1 Forge builds: 1.0.3-1.20.1 (2025-07-08, Forge and NeoForge) and 1.0.2-1.20.1 (2025-04-12).
- Modrinth project `updated`: 2026-09-17. Project `published`: 2025-01-19.
- Last commit on the default branch (`master`): not read. The GitHub API returned HTTP 403 for this repository in this session (no access granted). WebFetch of the repository page shows 13 commits and no commit date (Measured by reading, partial).
- Open issues: 5 (repository page, WebFetch). Closed issues: 11.
- Direction: no roadmap is stated in the README excerpt, the Modrinth description or the repository page (Claimed: the Modrinth description says the mod "shows you the exact health value" and offers "customizable patterns"). The maintainer's open enhancement request #12 asks for a single-row condensed health bar (see section 8), with no reply.
- Maintainer activity on the open issues: each open issue shows only self-assignment and a label by DialingSpoon527 and no comment or fix (WebFetch of issues #11, #12, #13, #15, #16).

## 4. Function

What it is for (Claimed, Modrinth description): "Exact health displayed with fractions of a heart." It shows that Minecraft tracks health more precisely than the half-heart steps shown on the display, and that a heart can be less than half full.

What it does (Measured by reading, bytecode of the 1.1.0-1.20.1 jar):

- It draws the heart sprites with a pixel mask. The mask removes pixels of one heart in a fixed order (a pattern of 81 values, 1 to 81; the in-game editor and the file `config/partialhearts.json` hold the patterns). The `createMask(float)` method works on the health modulo 2 (`frem` by 2.0), so each heart is taken as 2 HP. The exact rounding is read as `Math.ceil` of a float, not run (inference for the formula).
- It keeps the value in `PatternManager.displayHealthFloat`, set from `player.getHealth()` (a `float`) at the field read of `ForgeGui.displayHealth` inside `renderHealth` (Forge's own player-health overlay).
- It applies the same mask to the absorption hearts (`prepareAbsorptionMask` and related methods in `GuiMixin`).
- It loads its own shaders `partialhearts:heart_mask` and `heart_mask_color` (the second only with Colorful Hearts, see section 7), and it wraps the GUI blit (`GuiGraphics.innerBlit`) to set the shader (`GuiGraphicsMixin`).
- It registers a customisation menu (a key binding and a config screen `PatternListScreen`, `PatternEditScreen`).

What it does not do (Measured by reading):

- It prints no number. The jar has no `drawString` call on the HUD path. The only `String.valueOf` calls are in the ArmorPoints++ text mixin (`APPPHealthTextComponentMixin`), which applies only when ArmorPoints++ is loaded (not installed). `PatternEditScreen` draws text labels in its own screen, not on the HUD.
- It does not change the number of hearts or the rows. The Mixins wrap `Gui.renderHeart` calls (3 `WrapOperation` rows on `renderHearts`), add a `TAIL` that resets trackers, and read `displayHealth`. No `ModifyVariable` or `ModifyConstant` on the row layout is in the jar's own `GuiMixin`. So the vanilla row rule (10 hearts per row, rows of fewer pixels above 160 HP) is unchanged (inference from the Mixin list, not run).
- It does not cancel or replace `RenderGuiOverlayEvent` and it registers no overlay (no `RegisterGuiOverlaysEvent` or `RenderGuiOverlayEvent` reference in the classes).
- It does not cap or show a max-health value.

Behaviour at hundreds and at 1000+ HP: not run. From the code (inference): the mask follows the health's fractional part, so it is the same at 150 HP and 1000 HP. The row layout is still vanilla, so above 160 HP the hearts keep the 3-pixel rows that the records describe (`.claude/refs/issues.md:490`). The partial mask would then apply to each drawn heart in those thin rows. Whether the masked hearts stay readable in 3-pixel rows is not checked.

Compression and absorption: it does not compress or replace the heart rows, and it does not change absorption hearts' count (only their masks). Issue #12 asks for a condensed single row, and the author has not built it (Measured by reading of the 1.1.0 jar, issue text by WebFetch).

Where the description and the source disagree: the description says "exact health" and "Most vanilla damage sources still remove hearts in half-heart increments". The source shows a pixel mask over one heart (2 HP); "exact" is the mask level, not a number. No disagreement on the heart display itself.

Category (Modrinth): `decoration`, `utility`. Environment (Modrinth): client_only; `server_side` unsupported.

## 5. Defaults

- Main feature on by default: yes (inference from the code). The Mixins apply with no config check: no config key is read by `GuiMixin`, `GuiGraphicsMixin` or `ForgeGuiMixin` (Measured by reading of the classes). The partial masks therefore run from the start.
- Patterns: the built-in patterns are `original` and `random` (`createOriginalPattern()`, `createRandomPattern()`, Measured by reading). The file `config/partialhearts.json` holds the patterns and the selected name. It is created by the mod (`savePatterns`, `loadPatterns`). Which pattern is selected when the file is missing: not confirmed by reading the static defaults (not checked).
- Config file shipped in the pack: none (`modpacks/ohm/config/` has no `partialhearts` file; the mod writes its own file). Per the CLAUDE.md rule, a file the mod creates is not shipped in `extra/config/`.
- Key bindings (Measured by reading `ModKeys`): one mapping `key.partialhearts.menu` ("Open Customization Menu") in category `key.category.partialhearts`, type KEYSYM, code `-1` (unbound). Registered through `RegisterKeyMappingsEvent`, so it is added after `Options.load(true)`. Against the key rule in `.claude/refs/notes.md`: the mapping is unbound by default, so it takes no key; `keybindings.txt` cannot set it (registered later), and a `key_` line in `extra/options.txt` for a mod mapping is not confirmed to work the same way (the rule says a mapping a mod registers later cannot be set by either file). The pack's `options.txt` has no `key_` line for it (Measured by grep: none).
- Config screen: `ConfigScreenFactory` extension point (client only) opens the pattern list.

## 6. Dependencies and side

Required mods (from `mods.toml`):

- `forge` (46,48): installed, Forge 47.4.28 is in range.
- `minecraft` (1.19.4,1.20.2): installed, 1.20.1 is in range.
- No required mod. Bundled: `mixinextras-forge` 0.5.0 as Jar-in-Jar (`META-INF/jars/`). The records say other installed jars also bundle MixinExtras (`.claude/refs/notes.md`, Healing Pretty Good 0.5.4 and Punchy! Moves); the bundled versions were not compared here.

Optional mods (not in `mods.toml`; the Mixin plugin `PartialHeartsMixinPlugin` loads the mod's Mixin groups only when the named mod is loaded, Measured by reading):

- `colorfulhearts` (Colorful Hearts, not installed): 8 Mixins for colourful hearts.
- `armorpointspp` (ArmorPoints++, not installed): 4 Mixins.
- `overflowingbars` (Overflowing Bars, not installed): 1 Mixin (`OverflowingHealthBarRendererMixin`).
- `immediatelyfast` (installed: `immediatelyfast/ImmediatelyFast-Forge-1.5.5+1.20.4`, `mods.toml` `minecraft` range `[1.20,1.20.4]`, side CLIENT): the group `ImmediatelyFastGuiGraphicsMixin` loads. It is 1 `WrapMethod` on `GuiGraphics.innerBlit`. See section 7.

Side (Measured by reading): `mods.toml` says BOTH (no `clientSideOnly`). Modrinth says `client_only` and `server_side` unsupported. The client Mixins are in the `client` list of `partialhearts.mixins.json` and `partialhearts.forge.mixins.json`; `PartialHeartsForge` registers the config screen only on `Dist.CLIENT`, and the key and shader registration are client events. So a server loads the jar with no client Mixin applied (inference, not run). Side for the pack's metafile: `client` if the pack follows Modrinth's environment; the choice is the researcher's.

## 7. Conflicts with the installed mods

Same function among installed mods: none found. No installed mod draws the player's hearts with a partial mask or a condensed row (`.claude/refs/issues.md:490` records the same finding over the installed jars; here the index search of the 195 installed jars found no such method, which is a name search, not a reading of each mod). Installed mods that show something about health are entity or other displays (Jade, Shoulder Surfing's health bar, Iron's Spells' mana bar, Gravestone), named in `candidates.md` and not read here.

Options the installed mods already ship: not applicable (no installed mod has a heart mask option). The installed Gnetum has a cache setting (section below).

Mixin scan (run 2026-12-06):

- Command: `mixin_scan.py` on the jar (53 rows, 13 `CLASS` rows, 40 injector rows). Kinds: 1 `Accessor` (`ScreenAccessor.getRenderables`), 7 `Inject`, 1 `ModifyArg`, 16 `ModifyVariable`, 1 `Redirect`, 2 `WrapMethod`, 12 `WrapOperation`.
- `mixin_overlap.py` against `installed-mixins.tsv` (the index of 195 installed jars, 151 with Mixin rows, 11,274 rows): the script reports no overlap, because it compares names as written.
- Hard-conflict rows (same call with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): none in the installed index. The jar's single `Redirect` (`APPPHealthTextComponentMixin`, on `HealthTextComponent.render` / `IMath.ceil`) is gated on ArmorPoints++, which is not installed, and no installed row hooks that call.
- By hand (name spelling differs): `GuiGraphics.innerBlit(ResourceLocation, int x5, float x4)` is `m_280444_` in the 1.20.1 intermediary (`partialhearts-common-common-refmap.json`). The installed ImmediatelyFast jar has `MixinDrawContext` with `Inject m_280444_(ResourceLocation,IIIIIFFFF)V HEAD` (the installed index row). Both hook the same method: PartialHearts with `WrapMethod` (its `ImmediatelyFastGuiGraphicsMixin`, applied because ImmediatelyFast is loaded) and ImmediatelyFast with a HEAD `Inject`. Not a hard conflict under the rule (`WrapMethod` and `Inject` are not Redirect, ModifyConstant or Overwrite), but it is a shared method. Its effect with ImmediatelyFast's batching is not run.
- By hand: `Gui.renderHearts` (`m_168688_`), `Gui.renderHeart` (`m_280593_`), `Gui.renderPlayerHealth` (`m_280173_`) and `Gui.displayHealth` (`f_92974_`) are not hooked by any installed row, by name or by intermediary (searched the index). `ForgeGui.renderHealth` is not hooked by any installed row (the index has `renderHealthMount` and `renderArmor|renderAir|renderFood|renderTitle` only).
- Embeddium: `Gui.render` Redirect and `ForgeGui.renderHUDText` Inject; no shared method.
- Oculus: `Gui.render`, `Gui.renderVignette`, `ForgeGui.render` HEAD injects; no shared method with PartialHearts' hooks.
- Immersive UI: `Gui.renderHotbar`, `ForgeGui.render` TAIL; no shared method.
- Gnetum: `ForgeGui.m_280421_` (`render`) WrapOperation on `IEventBus.post`; no shared method. Interplay with Gnetum's GUI cache (read from the Gnetum 2.5.1 jar): Gnetum caches the vanilla elements by `VanillaGuiOverlay`. Its uncached set holds CROSSHAIR and VIGNETTE (Measured by reading `UncachedElements`), so the player-health element is cached unless Gnetum's `CacheSetting` for it is off; the default is `AUTO` (Measured by reading `GnetumConfig`). Whether Gnetum's cache refreshes the masked hearts each frame was not run: this is the open point. Heart masks change with health; a cached element can show a stale mask (inference).
- Shoulder Surfing Reloaded: `ForgeGui` Redirect (`renderSpyglassOverlay`) and `Gui` Redirect (`renderCrosshair`); no shared method.
- Aether: `Gui` accessors `healthBlinkTime`, `lastHealthTime`; PartialHearts' `GuiMixin` keeps its own blink fields. No shared method.
- BetterF3: `ForgeGui.renderHUDText`, `renderFPSGraph`; `BossHealthOverlay`. No shared method.
- Iron's Spells: `Gui.renderExperienceBar`, `renderJumpMeter`. No shared method.

The boss bar: PartialHearts does not hook `BossHealthOverlay` (no row of its own names that class). The boss-bar hooks in the index (BetterF3, Aether, Enhanced Boss Bars, Gnetum, ImmediatelyFast) are not on the heart path. The record at `.claude/refs/issues.md:125` was not opened in this profile.

Resource packs: the mod reads `textures/gui/icons.png` (Measured by reading the `PatternManager` constants) for the heart masks. Issue #16 (below) concerns an empty heart texture. Overlap with the installed resource packs' file paths was not checked.

## 8. Issues

Open (repository issue tracker, WebFetch, 2026-12-06):

- #16 "Resource pack fails with empty hearts" (bug, opened 2026-10-03). Compatibility and bugs. The reporter's log: `java.lang.IllegalArgumentException: (1, 0) outside of image bounds (1, 1)` at `PatternManager.java:184`, and "Caught error loading resourcepacks, removing all selected resourcepacks". The stack trace is Fabric (`knot`, `net.dialingspoon.partialhearts.fabric.ResourceReloadListener`), not Forge. The Forge jar has the same mask code path (`PatternManager` reads `icons.png`); whether the Forge build reproduces it was not run. No maintainer reply.
- #13 "Appleskin preview doesnt fill in fractioned heart." (bug, 2026-05-11, no description). Bugs. AppleSkin is not installed, and the Forge build was not run. No reply.
- #12 "Option to condense heart rows into a single row" (enhancement, 2026-05-03). Heavy (the request is the compression the pack lacks). Text: "condensing the health pool into a single row" and "the partial heart rendering then draws the health out of the total max health". Open, no reply. The 1.1.0 jar does not do it.
- #15 "FancyHealthBar" (enhancement, 2026-07-02). Request to support the FancyHealthBar mod (a Fabric-side mod per the link, not read). Compatibility, not on Forge. No reply.
- #11 "Minecraft crashes at launch" (bug, 2026-02-25). Reporter on Minecraft 1.21.1 Fabric 0.18.4 with Fancy Health Bar. Compatibility (Fabric, 1.21.1). No log, no reply.

Closed (relevant):

- #8 "Version V1.0.2-1.20.1 is incompatible with the latest Forge loader (1.20.1 - 47.4.3)" (bug, closed 2025-07-08). Forge 47.4.3 gave `IllegalAccessError: failed to access class net.minecraft.client.gui.Gui$HeartType` from `PatternManager.onResourceManagerReload`. Closed with no fix text on the page; the 1.0.3 file came out on 2025-07-08. The fix was not read.
- #2 "Bug: The mod makes the first absorption heart a black square" (bug, closed 2025-11-30). #6 "Throws an exception with the Reimagined resource pack" (bug, closed 2025-11-30). #9 "Overflowing Bars Allow Layers Config Compat" (bug, closed 2025-11-30). #4 "Armor Points ++ / Overflowing Bars Support" (enhancement, closed 2025-11-30). All four were closed on the day the 1.1.0 files were published. The fix text was not read (page shows closing dates only).

Heavy: #12 (the condense request above), and by design the mod draws one 9x9 mask per heart, so any row layout stays vanilla. Complicated: none stated. Game balance: none; the mod changes no damage or health value (Measured by reading: it reads `getHealth()` only).

## 9. Checks

`Func` ✓ (read from the jar's bytecode and the Modrinth description; no number printed, confirmed by reading). `Future` ~ (Modrinth dates and open issues read; the repository's last commit date not read: the GitHub API returned 403 and WebFetch shows no date). `DL` MR+CF ✓ (Modrinth 100,036 through the API; CurseForge 86,832 on the page, no reading date). `Build` ✓ (Forge 1.20.1 by `mods.toml`, Forge and Minecraft ranges in range, hash matches Modrinth; not run). `Conf` ✓ with 195 installed jars (151 with Mixin rows) through the index; the overlap is name-level, the one shared method (`innerBlit`) and the Gnetum cache are by hand: `~` for the hand-checked part.

## 10. Not checked

- Runtime: nothing was run (no game, no server). The 1.20.1 jar's behaviour at 160, 500 and 1000+ HP, the readability of the masks in 3-pixel rows, the ImmediatelyFast batching with the `innerBlit` wrap, and the Gnetum cache with the masks are all unverified.
- Forge 47.4.28 source (`ForgeGui.renderHealth` calls `Gui.renderHearts` and the heart path): inferred from the Mixin targets, not read in source.
- The repository source (no clone): the GitHub API returned 403 (no access granted) and the clone was not attempted, so the source of the mask formula (`createMask`) is read from bytecode only.
- The last commit date of the repository and the release tags on GitHub (WebFetch shows 13 commits, no date, no release).
- CurseForge's full file list and its API counts (the page shows the newest files only).
- The default selected pattern when `config/partialhearts.json` is missing (not confirmed).
- Whether issue #16 reproduces on the Forge build (the trace is Fabric).
- Overlap of resource-pack file paths (`textures/gui/icons.png`) with the installed packs.
- Whether a `key_` line in `extra/options.txt` can set the mod's mapping (not tested; the key is unbound anyway).
- The bundled `mixinextras-forge` 0.5.0 against the MixinExtras versions of the installed jars (not compared).
