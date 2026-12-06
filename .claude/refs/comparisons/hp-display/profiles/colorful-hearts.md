# Profile: Colorful Hearts (C3, slug `colorful-hearts`)

Topic: hp-display. Profiled by `mod-profiler` (Steps 2 and 3 for this one candidate). Facts only; no comparison with other candidates. Labels: Measured (tool output), Measured by reading (source or jar read), Claimed (author, listing, tracker text), inference.

Top line: no stopper. The newest 1.20.1 Forge file loads on Forge 1.20.1 (`mods.toml` read from the jar: `loaderVersion = "[46,)"`, Minecraft `[1.20,)`). It does not load the game (not run).

## 1. Identity

- Name: Colorful Hearts. Slug: `colorful-hearts`. Mod id: `colorfulhearts`. Kind: mod (client-side HUD renderer, no server part). Measured by reading (`mods.toml`).
- Modrinth: https://modrinth.com/mod/colorful-hearts (project id `wQfMUdZT`). Measured (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/colorful-hearts. Page read through WebFetch, file list not read.
- Repository: https://github.com/Terrails/colorful-hearts (author Terrails). Measured (`git ls-remote`, shallow clones). GitHub API refused (HTTP 403), so the repository pages were read by WebFetch and `git`.
- Official site: none listed (Modrinth `wiki_url` null, no Discord link of its own). Wikis: none. Measured (API).
- Licence: MIT. Measured by reading (`mods.toml` `license = "MIT"`, `LICENSE` file in the repository) and Modrinth API.

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth version list, filtered to `game_versions=1.20.1` and `loaders=forge`; Measured via API, 2026-12-06):

- Version: 4.3.16. File name: `colorfulhearts-forge-1.20.1-4.3.16.jar` (122,868 bytes).
- Date: 2024-09-15 11:07:29 UTC (Modrinth `date_published`). Release type: release.
- Hashes of the local copy (`cand/colorful-hearts/`, Measured): sha1 `840036c824edfe6e155f4488337e5f5aec26a17f` (equal to the Modrinth sha1), sha512 starts `4f0c9400669b36b6` (equal to Modrinth), sha256 `cff4fe41c167b6bdf15d41ab6778994434daddad833b938602b998890c86b696`.
- Loader and range as the jar says (Measured by reading, `META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[46,)"`, dependency `forge` `[46,)` mandatory, dependency `minecraft` `[1.20,)` mandatory. The jar is a Forge build (no `fabric.mod.json`). The Modrinth version is listed for `forge` and `neoforge`, but the file is the Forge build. Pack Forge is 47.4.28, so the range is met.
- `pack.mcmeta` in the jar: `pack_format` 15 (Measured by reading), which is the 1.20.1 value.
- Older 1.20.1 files on Modrinth: 4.3.15 (2024-08-15), 4.3.13 (two files, 2024-07-04 and 2024-08-09), 4.2.13, 4.2.11, 4.1.8. Not profiled further.

## 3. Downloads and future

- Downloads, Modrinth (project total for all versions, Measured via API 2026-12-06): 4,849,697.
- Downloads, CurseForge: 49,296,113 on the page (WebFetch, 2026-12-06). This is the page total for all versions, not the 1.20.1 count. The CurseForge API was not reached, so no per-file count.
- Modrinth dates (Measured via API): published 2023-04-20; updated 2026-07-03 (the project page, which can change without a new file: the newest 1.20.1 file is from 2024-09-15).
- Last commit on the 1.20.1 branch: 2024-09-15 13:05 +02:00, message "bump version" (Measured: shallow clone of branch `1.20.1`, head `71b36e4`). No later commit on the 1.20.1 branch was seen.
- Default branch: `1.21.1`, head `670cec5` dated 2025-07-31 ("make gradlew executable") (Measured: `git clone --filter=blob:none --no-checkout`, head commit date). Branches for 1.19.2 to 26.2 exist (`git ls-remote`). Tags 21.4.0, 21.11.0, 26.1.2.0, 26.2.0.0 exist. The branch dates of 1.20.2 to 26.2 were not read (no API).
- Last release on GitHub: the Releases section is empty on the page (WebFetch).
- Open issues: 13 (GitHub Issues page, WebFetch, 2026-12-06). Two of them are from November 2026 and ask for Minecraft 26.3 (#68, #69), so the tracker is active for newer versions. No 1.20.1 maintenance is visible.
- Direction: Claimed. The README and the Modrinth description state no roadmap. The Modrinth listing lists 1.14 to 26.2 as game versions (Measured, API). Inference: the author's work is on the newer branches, and 1.20.1 receives no new build since 2024-09-15.
- Not read: the Modrinth `updated` date reason; closed issues (the page shows open issues only).

## 4. Function

What it is for (Claimed, README and Modrinth description, and read in the source): "replaces multiple vanilla heart rows with a single row using colored hearts". It replaces the vanilla heart renderer so the health row no longer grows above 10 hearts.

How it works (Measured by reading the source at `1.20.1` head `71b36e4`, which has `mod_version=4.3.16` in `gradle.properties`, the same version as the jar; not compared class by class):

- Forge: `ColorfulHeartsCommon` creates the mod only on `Dist.CLIENT`. `ColorfulHearts` adds `RenderEventHandler.renderHearts` to `MinecraftForge.EVENT_BUS` at `EventPriority.HIGH` on `FMLClientSetupEvent`. It listens to `RenderGuiOverlayEvent.Pre`, returns if the event is already cancelled, if the overlay is not `PLAYER_HEALTH`, if `hideGui` is on, and if the camera is not a player. Otherwise it draws its own hearts with `HeartRenderer.renderPlayerHearts`, calls `gui.leftHeight += 10` (or `+20` when absorption makes a second row), and cancels the event. No mixin hooks the vanilla health method. The Forge-side Mixins are only for AppleSkin and Farmer's Delight (see section 7).
- Drawing: `HeartUtils.calculateHearts` fills an array of 20 slots: slots 0 to 9 are the health row, slots 10 to 19 the absorption row. Each slot is one heart (2 HP). The health row shows at most 10 hearts whatever the health. Health above 20 is not drawn as more hearts: `maxHealth` is capped at 20 for the containers (`maxHealth = Math.min(20, maxHealth)`), and `health % 20` gives the part of the current band that uses the newer colour.
- Colour bands: each 20 HP (one row of 10 hearts) takes the next colour of a palette. The palette is the vanilla red (only if `health.vanillaHearts` is true) followed by the `health.colors` list. The colour index is `(floor(health / 20) - 1) % palette size` (Measured by reading, `HeartUtils`). Default palette: 11 (vanilla red plus 10 colours), so the colours repeat every 220 HP. With `vanillaHearts = false` the palette is the 10 colours and it repeats every 200 HP. The list has no size limit (the validator checks only `#RRGGBB`), and the modulo makes any length work (inference from the code, not run).
- Above the palette: the colour index wraps (`%`), so colours repeat. No error is raised.
- Absorption: a second row (slot 10 to 19) drawn 10 px above the health row. Absorption is clamped to 20 for the draw (`maxAbsorbing` is 20 when max health is 19 or more), and absorption above 20 is shown as the colour band of `absorbing % 20`, so the second row never shows more than 10 hearts.
- Low health: the shake of vanilla is kept for health plus absorption at 4 or less; the blink is kept (`RenderEventHandler`, `displayHealth`).
- Hardcore, poisoned, withered and frozen: separate colour lists (`poisonedColors`, `witheredColors`, `frozenColors`) and the matching textures (Measured by reading).
- Tab list: a second mixin, `PlayerTabOverlayMixin` (common config, client), targets `PlayerTabOverlay.renderTablistHearts` at the `GuiGraphics.blit` INVOKE, cancels it and draws its own row with `TabHeartRenderer`. The tab row shows at most 20 HP (`Math.min(health, 20)`) and uses the same colour bands. The mixin comment says the tab falls back to the vanilla "NNhp" text above that, which was not read in code (the fallback path was not found in `TabHeartRenderer`). So this changes the tab list too, which the goal did not ask for.
- Does not print numbers: no text is drawn on the HUD. The keyword scan of the jar's classes (`inspect_jar.py`) found no `drawString` in any class; `Font` appears only in the config screen (Measured by reading). So the health is not printed as a number, and the maximum is not shown either.

What it does not do (Measured by reading unless said otherwise):

- It does not print the current or the maximum health. The count is readable only by the colour band (one band = 20 HP) and by the partial top segment.
- It does not show more than 10 hearts in the health row. At 180 HP and at 1160 HP the row looks the same (10 full hearts), except for the colour.
- It does not compress the row by height: the health row stays 10 px tall at any health (the vanilla 3-px row of rows above 160 HP does not happen), and the absorption row is a second row. The stack is at most two rows.
- It cannot be switched off to the vanilla row by config: `RenderEventHandler` cancels the vanilla overlay whenever the mod runs (a client mod: the only way to go back is to remove it). The `vanillaHearts` option only keeps the vanilla red in the palette.
- There is no option to move absorption to the health row, although the README says there is one ("there is a toggle that instead moves absorption to the same row as health"). The 4.3.16 config (`Configuration.java`) has only `vanillaHearts`, `colors`, `poisonedColors`, `witheredColors` and `frozenColors` for each of health and absorption. The row offset `absorbingOffset` only puts absorption in the same row when max health is below 20 (code comment: "when there are less than 10 health hearts"). The README statement is Claimed and disagrees with the 1.20.1 code.
- Above 1000 HP (inference from the code, not run): the integer arithmetic holds (`health` is an int from `Mth.ceil`), so 1,000,000 HP gives a band index around 50,000 and the modulo still picks a colour. The display is the same 10 hearts. Not tested.
- Edge case (Measured by reading, not run): an empty `health.colors` with `vanillaHearts = false` gives a palette of size 0, and `bottomHealthRow % 0` in `HeartUtils` throws an `ArithmeticException` each frame. A pack file must not set that.

Category: HUD, health display (client renderer). Not a mob or entity display.

## 5. Defaults

Config file: `config/colorfulhearts.toml` (Forge CLIENT type, `ColorfulHearts` constructor: `fileName = modid + ".toml"`, registered with `ModConfig.Type.CLIENT`; Measured by reading). Forge writes the file when the config is first loaded (inference from Forge's behaviour; the pack notes record that Chloride and Oculus create theirs before Default Options runs, see `.claude/refs/notes.md` and CLAUDE.md Rules). Any shipped copy would go in `config/`, not `config/defaultoptions/extra/config/`.

Default values (Measured by reading, `Configuration.java`, 4.3.16):

- `health.vanillaHearts = true`; `health.colors` = `#F06E14, #F5DC23, #2DB928, #1EAFBE, #7346E1, #FA7DEB, #EB375A, #FF8278, #AAFFFA, #EBEBFF`.
- `health.poisonedColors` = `#739B00`; `health.witheredColors` = `#0F0F0F`; `health.frozenColors` = `#3E70E6`.
- `absorption.vanillaHearts = true`; `absorption.colors` = `#E1FA9B, #A0FFAF, #AAFFFA, #AACDFF, #D7B4FF, #FAA5FF, #FFB4B4, #FFAA7D, #D7F0FF, #EBFFFA`; `absorption.poisonedColors` = `#BFF230, #7AA15A`; `absorption.witheredColors` = `#787061, #73625C`; `absorption.frozenColors` = `#90D136, #36D183`.

Main feature on by default: yes. The colour row replaces the vanilla row at once, with no switch (see section 4). Number display: none exists, so none is on or off.

Key bindings: none. No `KeyMapping` in the sources or the jar class list (Measured by reading). The key rule in `.claude/refs/notes.md` does not apply.

Keys in config: none beyond the config file above. No default key conflicts.

## 6. Dependencies and side

- Required mods: none beyond Forge and Minecraft (`mods.toml`, `forge` `[46,)`, `minecraft` `[1.20,)`). Modrinth lists no dependencies (Measured, API). Pack: Forge 47.4.28 meets `[46,)`; Minecraft 1.20.1 meets `[1.20,)`.
- Optional integrations (compatibility code only when the mod is loaded, Measured by reading `ColorfulHearts.COMPAT` and `ForgeMixinPlugin`): AppleSkin, Undergarden, Farmer's Delight, Overflowing Bars, Eidolon: Repraised. None is installed (directory check of `<work dir>/installed/`). So none of those compat paths runs here. Raised is named in the README but has no Forge code in the 1.20.1 branch.
- Side: client only. Measured by reading (the `mods.toml` dependencies are `side = "CLIENT"`, `displayTest = "IGNORE_ALL_VERSION"` with the comment "client only mod", `ColorfulHeartsCommon` does nothing on a dedicated server, the mixin configs have no `server` section) and Modrinth (`environment: client_only`, `client_side required`, `server_side unsupported`). Set `side = "client"` in the metafile.
- Pack: the metafile must carry `side = "client"`. Nothing needed on the server.

## 7. Conflicts with the installed mods

Same function among the installed mods: none compresses or replaces the player's health row. The installed jars that show health are listed here by class name and constant strings only, not read in full (the "no mod" profile reads the rest):

- Installed mods that listen to the overlay `PLAYER_HEALTH` (keyword scan of the installed jars, `RenderGuiOverlayEvent` plus `PLAYER_HEALTH` constant, Measured by strings only):
  - Goety 2.5.61.1: `client/events/ClientEvents`, `RenderHealthBarPre`, `setCanceled`, priority `HIGHEST`. It draws its own player bar (`healthRows`, `setHearts`). The condition under which it cancels was not read.
  - L'Enders Cataclysm 3.31: `client/event/ClientEvent`, `CustomHealth`, `setCanceled`, priorities `HIGHEST` and `NORMAL`.
  - Balm 7.3.44: `ForgeBalmClientEvents` (`isCanceled`, `setCanceled`). Priority not read.
  - Immersive Vehicles 24.0.0: `InterfaceEventsEntityRendering` (`setCanceled`). Priority not read.
  - PuzzlesLib 8.1.36: `RenderGuiElementEvents`, constants `player_health`, `mount_health`. Priority not read.
  - Effect on this mod (Forge event bus rule, from knowledge; not checked in the Forge source): the candidate listens at `HIGH`. Listeners at `HIGHEST` (Goety, Cataclysm) run first. If one cancels the event, the candidate returns early and draws nothing. If the candidate cancels first, the `NORMAL` listeners (Cataclysm) and the listeners below `HIGH` are skipped. The result depends on each mod's condition, which was not read. This is inference and needs a run with Goety or Cataclysm.
- Mixin scan against `<work dir>/installed-mixins.tsv` (Measured, `mixin_scan.py` on the candidate jar, then `mixin_overlap.py` with `colorful` as the jar filter). The candidate's Mixin rows: 6 rows from one jar, two Mixin configs:
  - `colorfulhearts-common` (client): `PlayerTabOverlayMixin` `Inject` on `net.minecraft.client.gui.components.PlayerTabOverlay`, method `renderTablistHearts` (`m_280237_`), INVOKE `GuiGraphics.blit`, cancellable.
  - `colorfulhearts-forge` (client): `HUDOverlayHandlerAccessor` (AppleSkin, accessor `getFlashAlpha`) and `ComfortHealthOverlayMixin` (Farmer's Delight, `ModifyVariable` on `drawComfortOverlay`). Both are gated by `ForgeMixinPlugin` on the mod being present (Measured by reading), and neither mod is installed, so both are skipped.
  - Hard conflicts (same call hooked with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): 0. The overlap script wrote `{}`. The index holds 195 installed jars, of which 151 have Mixins (11,274 rows).
  - Shared class, not a hard conflict: `PlayerTabOverlay`. ImmediatelyFast 1.5.5 (`MixinPlayerListHud`) injects at HEAD and RETURN into `m_280406_`, and the candidate injects into `m_280237_` (`renderTablistHearts`). The names differ, so these are different methods (inference from the SRG names; the scanner compares names as written, and no decompiler was run). The candidate's change to the tab list can meet ImmediatelyFast's batching of the same class: not run.
  - The candidate's HUD path has no Mixin: it hooks no `Gui` or `ForgeGui` method. So the installed hooks on `ForgeGui.render`, `renderHUDText`, `renderArmor|renderAir|renderFood` (ImmediatelyFast, Embeddium, Oculus, Immersive UI, BetterF3, Gnetum, Travelers' Titles) do not collide with it by name.
- Gnetum 2.5.1 (installed; source read at the tag `2.5.1`, `a61e9a7`):
  - `SuggestedPass.get("minecraft:player_health")` falls to the `minecraft:` default and returns pass 3. The default `numberOfPasses` is 3, and there is no Gnetum config in `config/` (Measured: `ls config`), so the defaults apply.
  - Gnetum renders the overlay in its pass with `gnetum$pre`, which posts `RenderGuiOverlayEvent.Pre`. If the event is cancelled, the vanilla render is skipped (`return` in the `renderLayers` lambda). The candidate draws inside the Pre handler, so its hearts go into the framebuffer of pass 3, and Gnetum blits the cached frame on the other passes.
  - Inference: the hearts (and their colour) refresh only on pass-3 frames, the same as vanilla hearts. The `gui.leftHeight` change of the candidate is made each render and Gnetum carries `leftHeight` between passes, as it does for vanilla. Not run.
- Other installed HUD mods: no HUD replacement is named with the player's health (Jade: entity provider, Shoulder Surfing: `HealthBarRendererMixin` (entities, not read), Iron's Spells: mana and cast bars, Heart Crystals: sets max health only, Immersive Aircraft, L2 Hostility, Doggy Talents). Named from class names, not read.
- Resource packs: the candidate draws with the vanilla `gui/icons.png` (containers and vanilla red) and its own `colorfulhearts:textures/*.png`. Packs in `modpacks/ohm/resourcepacks/` that replace `gui/icons.png` change those hearts. Not checked file by file.
- Heart Crystals and Healing Pretty Good: change max health only (`.claude/refs/issues.md`, lines 485 to 491). With the candidate, the health row stays 10 hearts at any max health, so the max does not change the layout.

## 8. Issues

Tracker (GitHub Issues page, WebFetch, 2026-12-06: titles and dates only; bodies and comments not read; 13 open, no closed list):

- Compatibility:
  - #61 "[Compatability] Spectrum Neoforge: Poison & Hardcore Hearts" (2026-03-09, NeoForge; not a Forge 1.20.1 item).
  - #54 "[Compatability] Alex's Caves Irradiated Effect" (2025-06-08; mod not installed).
  - #49 "[Compatibility Issue] Illager Revolution's effect" (2024-11-02; mod not installed).
  - #50 "1.20.1 Armor Bar is levitating when used with Overflowing Bars" (2025-01-02, 2 comments). A 1.20.1 bug with Overflowing Bars, which is not installed (the candidate C2 is not installed).
  - #30 "Eidolon:Repraised Compat (Dev to Dev)" (2024-06-22, 2 comments; not installed).
- Bugs:
  - #52 "Errors on Startup" (2025-01-22). Version and content not read: unverified for this file.
  - #60 "Error: Failed to parse atlas definition minecraft:atlases/gui.json in pack mod/colorfulhearts" (2025-12-14). The atlas error may be a newer-branch problem: the 1.20.1 file was not checked for it. Unverified for the 1.20.1 file.
- Heavy, complicated, conflicting, game balance: none named by the titles.
- Requests not about this function: #68 and #69 (Minecraft 26.3 support, 2026-11), #62 "Colored hearts in code", #33 "More Heart Types Compatibility", #32 "Add Colorful Hearts support for Mount/Animal Health", #44 "green" (no content read).
- No issue asks for a number display (Measured from the titles).

Design limits found in the source (not tracker items; Measured by reading):

- No number and no maximum shown (section 4).
- Colour-only reading: one colour band per 20 HP, so the exact health is not read from the row alone.
- No switch back to the vanilla row (section 4).
- Above the palette: colours repeat, so 180 HP and 400 HP can look alike (for a palette of 11, 180 HP is band 8 and 400 HP is band 19 mod 11 = 8: the same colour). Inference from the formula, computed.
- Tab list changed too (section 4).
- README claim of an absorption toggle with no config key (section 4).

## 9. Checks

`Func` ✓ (source at the 1.20.1 head read, jar `mods.toml` and classes read; no run) · `Future` ~ (Modrinth dates by API; 1.20.1 branch last commit 2024-09-15 by clone; default-branch date by clone; GitHub API refused, so no release list and no per-issue detail) · `DL` ~ (MR+CF: Modrinth 4,849,697 by API; CurseForge 49,296,113 is the page total for all versions, not the 1.20.1 count) · `Build` ✓ (jar hash matches Modrinth, `mods.toml` Forge `[46,)`, Minecraft `[1.20,)`, no mandatory mod dependency, client side) · `Conf` ~ (Mixin scan of 195 installed jars: 0 hard conflicts; the shared class `PlayerTabOverlay` with ImmediatelyFast is by name only; the Forge `PLAYER_HEALTH` listeners of Goety and Cataclysm are read by strings and priority only; Gnetum read in source, not run).

## 10. Not checked

- Runtime: nothing was run. Every "inference" above needs a game run (Goety or Cataclysm listed, Gnetum cache timing, ImmediatelyFast batching, the tab list).
- GitHub API: refused (HTTP 403), so no releases list, no commit list beyond the branch heads, no issue bodies. The issue titles come from the WebFetch page.
- CurseForge: API not reached; the file list and the 1.20.1 download count were not read.
- Forge event rule for priorities: stated from knowledge of the Forge event bus, not read in the Forge source.
- Priorities of Balm, PuzzlesLib and Immersive Vehicles listeners: not read.
- The condition under which Goety and Cataclysm cancel the player overlay: not read.
- Class-by-class match of the jar with the 1.20.1 source (only the version string and the mods.toml were compared).
- The vanilla "NNhp" text fallback of the tab list: the mixin comment says it exists, the code path was not found.
- Resource packs in `resourcepacks/` against `gui/icons.png`: not read.
- Shoulder Surfing, Jade, Iron's Spells and the other installed HUD mods: named from class names, not read.
- Tracker issue #52 and #60: details not read.
