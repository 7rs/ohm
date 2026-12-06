# Profile: Z80Z healthbar (z80z-healthbar, C14)

Topic: hp-display. Profiled 2026-12-06 by mod-profiler. Facts only; no comparison with other candidates.
Stopper: none. The Forge 1.20.1 file loads on Forge 1.20.1 (read from the jar).
Evidence: jar read and extracted, source read at tag `v1.0.152`, CurseForge page and file list read through WebFetch, Mixin scan against `installed-mixins.tsv`. Nothing was run in the game.

## 1. Identity

- Name: Z80Z Health Bar (`displayName`), mod id `z80zhealthbar` (Measured by reading, `mods.toml`).
- Slug: `z80z-healthbar`. Kind: mod (the author ships a Forge and a Fabric build; this profile covers the Forge build only).
- Modrinth: none. Modrinth search "z80z healthbar" returned 0 hits (Measured, API, 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/z80z-healthbar (Measured, page text).
- Repository: https://github.com/Z80Z99/z80z-healthbar, public (Measured: `gh search repos` row; default branch read by a shallow clone).
- Official site and wiki: none found. The README links only to GitHub Releases (Measured, `README.md`). GitHub Wiki not checked.
- Author: Z80Z99 (`mods.toml` `authors`). Licence: MIT (Measured: `mods.toml` `license` and the `LICENSE` file, "Copyright (c) 2026 shiroha").

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (CurseForge only):

- Version: 1.0.152. CurseForge file ID 9669129. Uploaded 2026-11-17. Release type: release ("R" on the page; "Latest release" in the page summary).
- File name: `z80z-healthbar-forge-1.0.152.jar`. The page shows no file name. The name comes from the CDN path that answered with the file (`mediafilez.forgecdn.net/files/9669/129/...`, HTTP 200, 645,313 bytes, which matches the page's 630.2 KB). Measured by download.
- Hashes (computed here, Measured): SHA-1 `3096e1d958b1861e078f4d7f2a99dc1d9e9380d0`; SHA-512 starts `7ca2284c80b9b093ffb699bdcce9c9ea`. The CurseForge API hash was not fetched (the API returned 522 and 403), so the hash is not compared with the platform's.
- Loader and range (Measured by reading, `META-INF/mods.toml` of the jar): `modLoader = "javafml"`, `loaderVersion = "[47,)"`. Dependencies: `forge` `[47,48)` mandatory; `minecraft` `[1.20.1,1.21)` mandatory. Both `side = "BOTH"`. Forge 47.4.28 is in range. It loads on Forge 1.20.1.
- The Forge file of the previous release: 1.0.151 (file ID 9320989, uploaded 2026-10-25, 43 downloads).
- The Fabric file of 1.0.152 (file ID 9669218) is not profiled (Fabric build).

## 3. Downloads and future

- Downloads: CurseForge project total 208 (page, counted on 2026-12-06). File counts: 1.0.152 Forge 54; 1.0.152 Fabric 7; 1.0.151 Forge 43 (page). Modrinth: not listed.
- Last release: 1.0.152 on 2026-11-17 (CurseForge). Tag `v1.0.152` points at commit `d0a4de47` dated 2026-11-04 (Measured, git). Default branch HEAD: `da7400f7`, dated 2026-11-18, message "ci: republish accepts custom CF display name" (Measured, git, shallow clone on 2026-12-06).
- GitHub API: blocked for this repository (HTTP 403 for `gh api`). Repository metadata from `gh search repos` only (updated 2026-11-04).
- Issues: GitHub issue list shows 0 open and 0 closed issues (WebFetch of the issue list, 2026-12-06; Measured page text). No issue was found for the negative points below.
- Direction: the README describes features (Claimed). No roadmap or planned list was found in `README.md` or `docs/` (grep for roadmap, TODO, planned, future: no hit). `docs/` holds `architecture.md`, `development.md`, `testing.md`, `source-mod-audit.md`, `completion-report.md`, `third-party-licenses.md` (names only; not read).
- CurseForge reviews and comments: not read.

## 4. Function

What it is for (Claimed, page and README): a health display mod. It has three parts: (a) entity health bars for mobs (styles A, B, C; mob bars are out of scope for this topic); (b) a player HUD replacement, with a layout editor; (c) damage popups, a floating chat window and a data-source framework that reads numbers from other mods.

Player HUD, read from source at `v1.0.152` (Measured by reading):

- Style switch `overlay.hudStyle` with three values: `VANILLA` (nothing taken over), `ASTEORBAR` (one long bar, the default), `CUSTOM` (a component layout). `HudRenderer.java`, `HudStyle.java`.
- `ASTEORBAR` (default): the vanilla hearts are cancelled (`shouldCancelVanilla` returns true for `PLAYER_HEALTH`, `FOOD_LEVEL`, `AIR_LEVEL`, `MOUNT_HEALTH` when `overlayLayoutStyle` is not 0; `ARMOR_LEVEL` and `EXPERIENCE_BAR` follow `overwriteVanillaArmorBar` and `overwriteVanillaExperienceBar`, both true by default). What is drawn is a bar, with the number as text (`PlayerHealthOverlay.java`, `displayHealthText` true). One heart icon is drawn next to the bar; it turns golden while there is absorption (`selectHeartIcon`). No heart row is drawn in this style.
- The number in `ASTEORBAR` is the current health, formatted by `trimNum` (rounded to 0.1; a whole value prints without decimals, so 1160 prints as `1160`). With absorption it prints `current + absorption` (`PlayerHealthOverlay.java` lines 213 to 218). The maximum is not printed in this style (Measured by reading).
- The bar length is the health over `maxValue`. `overlay.fullHealthValue` default is 0, which means `maxValue` = the player's maximum health. A positive value fixes the scale (`ConfigValidator` clamps it to 0 to 100000). With absorption, the bar capacity grows to `max(max, health + absorption)` when `absorptionMode` is 0 (the default: absorption is merged into the bar, `PlayerHealthOverlay.java` lines 149 to 154).
- `CUSTOM`: each core component (health, hunger, air, experience, armor, mount, hotbar) has `mode` (`BAR`, `ICON`, `OFF`) and flags `showBar`, `showIcon`, `showText`. "Text-only" is `showBar` and `showIcon` off with `showText` on (`HudLayoutConfig.java`, `ComponentMode` has no text-only value; the README's "text-only" is this combination, Measured by reading). The health component's text, when `textFormat` is empty, is `current/max` (`CustomHudRenderer.java` lines 681 to 682). A template can use `{health}`, `{max_health}`, `{absorption}`, `{food}`, `{food_max}`, `{air}`, `{air_max}` and more (`CustomHudRenderer.java` line 392 and `formatText`). So CUSTOM can print `health/max` with no bar.
- Vanilla hearts in `CUSTOM`: the health component draws one heart icon plus the bar and/or text (`renderHealth`, line 559). It does not draw a heart row. The hotbar and other components are separate.

How it draws, on Forge (Measured by reading):

- No `RegisterGuiOverlaysEvent` is used for its own overlay. The HUD is drawn in `ForgeClientEvents.onRenderGuiOverlayPost` on `RenderGuiOverlayEvent.Post` of the `VIGNETTE` overlay, which calls `HudRenderer.render`.
- Vanilla overlays are cancelled in `ForgeClientEvents.onRenderGuiOverlayPre` by `event.setCanceled(true)` on `RenderGuiOverlayEvent.Pre`, for PLAYER_HEALTH, FOOD_LEVEL, AIR_LEVEL, EXPERIENCE_BAR, ARMOR_LEVEL, MOUNT_HEALTH and HOTBAR (the last only in CUSTOM).
- Mixins (client, `z80zhealthbar.mixins.json`, `required: true`): `GuiMixin` injects at HEAD of `Gui.renderPlayerHealth`, `Gui.renderVehicleHealth`, `Gui.renderExperienceBar` and `Gui.renderHotbar`, and cancels there when `shouldCancelVanilla` is true. Its comment says the mixin is for the Fabric side and that Forge uses the event; the mixin is in the Forge jar's client list, so it applies on Forge too (Measured by reading the config; runtime effect not run).
- Other mixins: `ChatComponentMixin`, `EntityRenderMixin`, `LevelRendererMixin`, `MinecraftMixin` (client); `FoodDataMixin` and `LivingEntityMixin` (common, so they also run on a server). The server list is empty.

What it does not do, or cannot do (Measured by reading, and inference where marked):

- It does not change the health value, the max health, or the absorption. It only draws them.
- In `ASTEORBAR` it does not show the max health as a number.
- It does not print a number on each heart. It does not compress the heart row in the sense of stacking hearts: it removes the row (ASTEORBAR) or draws one icon (CUSTOM).
- At 1000 HP and above: no code path caps the text or the bar. The number is printed as the value (`1160`). The bar is proportional, so at 1160 HP one pixel of a 118-px-wide bar is about 10 HP (inference from the bar width; the actual `innerW` was not measured). Not run in the game with 1000+ HP, so the visual result is not checked.
- Absorption: vanilla absorption hearts are not drawn in ASTEORBAR; absorption is a bar segment plus the `+N` text. In CUSTOM the heart icon turns golden (inference from `selectHeartIcon`; CUSTOM absorption path not traced).
- Server: the README says saturation, exhaustion and entity absorption are synced by a packet, so the server needs the mod (Claimed). The packet classes exist (`AbsorptionSyncPacket`, `ExhaustionSyncPacket`, `SaturationSyncPacket`, `NetworkHandler`, Measured by reading the names). The behaviour without the server mod was not run.

Category: HUD replacement and health display (entity bars are a second part).

Where the description and the source disagree: none found on the player HUD. The README calls the player HUD "customisable"; the source has three styles and a layout editor, which fits. The `ComponentMode` enum has no "text-only" value, although the README and the CurseForge page say "bar / icon / text-only / off"; text-only is a flag combination (see above). The page says the ParCool stamina bar is "text-only when the max is unknown" (Claimed; not traced).

## 5. Defaults

- `overlay.enableOverlay` = true. `overlay.hudStyle` = `ASTEORBAR`. `overlay.overlayLayoutStyle` = 2. `overlay.displayHealthText` = true. `overlay.absorptionMode` = 0 (together). `overlay.fullHealthValue` = 0 (follow max). `overlay.lowHealthRate` = 0.2 (Measured by reading `OverlayConfig.java`).
- The main feature (the health bar with its number on the player HUD) is on by default. The vanilla hearts are off by default in the same step (ASTEORBAR).
- `compat.takeoverParcool` = false (the ParCool stamina bar is not taken over). `compat.hookParcool`, `hookIronsSpellbooks`, `hookAppleSkin`, `hookThirstWasTaken` are true, but only apply to installed mods (AppleSkin and Thirst Was Taken are not installed; ParCool 4.0.2.0 and Iron's Spells 3.16.4 are). Not traced: what the Iron's Spells hook reads.
- Config file: `config/z80zhealthbar.json` (`ConfigManager.java`, `PlatformService.getConfigDir()`). It is written by the mod. Whether it is written at first start, and when, was not run (not checked). The pack's rule applies: a client config that the mod writes before Default Options runs must sit in `config/`, not in `extra/config/`.
- Default keys (Measured by reading `KeyBindings.java`):
  - `K` (`TOGGLE_PLAYER_HUD`): toggles the player HUD (`overlay.enableOverlay`).
  - `M` (`TOGGLE_ENTITY_BAR`): toggles the mob bars.
  - Unbound by default: open settings, cycle HUD style, cycle entity style, open layout editor, reload config.
  - Against the key rule (`.claude/refs/notes.md`, "Key defaults"): K and M are letters not on the list of limited keys (the list covers F5, numbers, R, Z, X, C, V, G, B, Tab and left Alt). The rule leaves the other letters to the mod's default, so K and M are allowed as they stand. No `key_` line for K or M exists in `config/defaultoptions/extra/options.txt` or `keybindings.txt` of the pack (Measured, grep). Not checked: whether any installed mod binds K or M by default (the installed jars were not scanned for default keys).
  - Inference: K and M are not vanilla defaults in 1.20.1 (not verified against the vanilla source).

## 6. Dependencies and side

- Required: Forge `[47,48)` (installed Forge 47.4.28 is in range) and Minecraft `[1.20.1,1.21)`. No other mandatory dependency, so Architectury is not needed (`mods.toml` lists no Architectury; README says the Forge build needs none, Claimed and consistent with the jar).
- Optional integrations (not in `mods.toml`, code-level): AppleSkin (not installed), Thirst Was Taken (not installed), ParCool (installed, 4.0.2.0), Iron's Spells (installed, 3.16.4) through `CompatAdapters`/`CompatConfig` (code-level, Measured by reading).
- Side: `BOTH` (jar `mods.toml`). Client mixins: 5. Common mixins: 2 (`FoodDataMixin`, `LivingEntityMixin`). Server mixins: none. Packets: absorption, exhaustion and saturation sync. The metafile should carry `side = "both"` (the default `both` of packwiz) if this mod is added. The CurseForge page says "Client & Server" (Claimed, same result).
- Installed mods it touches: ParCool (stamina adapter, not taken over by default), Iron's Spells (hook), no Thirst Was Taken, no AppleSkin.

## 7. Conflicts with the installed mods

Mods with the same or a close function (Measured by the installed list and the Mixin index, not by reading their options):

- Jade and Jade Addons (installed): entity health tooltips, entity only (Claimed from the earlier candidate pre-read, `EntityHealthProvider`).
- Shoulder Surfing Reloaded (installed): `HealthBarRendererMixin` on the entity bar, not the player HUD (pre-read; not read here).
- Immersive UI (installed): `InGameHudMixin` on `renderHotbar`; `GooeyMixin` on `ForgeGui.render`. No player health number from the pre-read; not read here.
- Iron's Spells (installed): mana and cast bars. Not a player health number.
- Doggy Talents (installed): `ForgeGuiMixin.renderHealthMount` (mount health). Mount health is also replaced by this mod's `MOUNT_HEALTH` cancel in ASTEORBAR (see below).
- The pre-read of the candidate list names no installed mod with a player health number option. The "no mod" profile does the option check.

Options already shipped by installed mods: none that show a player health number (`heart_crystals.json`, `healpgood-common.toml`, `improvedmobs/common.toml` checked by the caller's pre-read; no HUD key).

Mixin scan (Measured, script run here):

- Candidate jar: 21 Mixin rows from 1 jar (`mixin_scan.py`, output `/tmp/claude-0/s/202399889098/scratchpad/hp-display/z80z/scan/cand.tsv`).
- Index: `installed-mixins.tsv` holds 195 installed jars; 151 of them have Mixin rows (11,274 rows).
- `mixin_overlap.py`: 103 pairs on the same class and method. Hard-conflict candidates (same Redirect or ModifyConstant call, or Overwrite on a hooked method): 0.
- Hooks of the candidate and installed mods on the same method (not hard):
  - `Gui.renderExperienceBar` (candidate `Inject` HEAD): Create Steam 'n' Rails `Inject`, Iron's Spells `Inject`, VanillaBackport `Inject`.
  - `Gui.renderHotbar` (candidate `Inject` HEAD): Immersive UI `Inject` and `ModifyArg`.
  - `LivingEntityRenderer.render` (candidate `Inject` TAIL): about 14 rows of Punchy Moves, Goety, Immersive Vehicles, ModernFix (`Redirect`), PlayerAnimator (`Inject`, `Redirect`), VanillaBackport, Small Ships and others (all `Inject`, `ModifyArg`, `WrapOperation`, `WrapMethod`, `ModifyVariable`, not hard).
  - `LevelRenderer.renderLevel` (candidate `Inject` TAIL): Embeddium, Oculus (`Redirect`, `ModifyArg`, `ModifyVariable`, `Inject`), Create, Botania, Superb Warfare and others. Not hard; this is the world render, not the HUD.
  - `LivingEntity.actuallyHurt`, `LivingEntity.aiStep`, `FoodData.tick`, `Minecraft.setScreen`, `LivingEntityRenderer.shouldShowName`: other mods hook these methods with `Inject`, `WrapOperation`, `ModifyVariable`; not hard.
- No installed Mixin hooks `Gui.renderPlayerHealth` or `Gui.renderVehicleHealth`. No installed Mixin hooks `ForgeGui.renderHealth` (the pre-read says the same).
- Forge event path (not in the Mixin scan): the candidate cancels the vanilla overlays by `RenderGuiOverlayEvent.Pre`. Installed mods that hook `ForgeGui` (ImmediatelyFast `renderArmor|renderAir|renderFood|renderTitle|renderHealthMount`, Doggy Talents `renderHealthMount`, Embeddium and BetterF3 `renderHUDText`, Oculus and Immersive UI `render`) are not hard-conflicting in the scan. Inference: where the candidate cancels an overlay in ASTEORBAR, `ForgeGui` does not call that overlay's method at all, so an injection on it does not run (no crash expected from a skipped HEAD/RETURN pair; not run).
- Gnetum (installed): `WrapOperation` on `ForgeGui.m_280421_` (the intermediary name of `render(GuiGraphics, float)`, the same descriptor that Dynamic FPS targets on `Gui`; inference from the descriptor), wrapping an `IEventBus.post` call to `gnetum$render`. Gnetum's GUI cache and this candidate's `Pre` cancel and `Post` draw on the `VIGNETTE` overlay were not traced. Interplay with Gnetum's cache: not checked (not run; a cache that holds the vanilla HUD would not hold this HUD, inference only).
- Immersive UI and BetterF3 `BossHealthOverlay` hooks are not on the path of this mod.

Routes for the player number that the candidate does not use: none of the mixins touches `BossHealthOverlay`.

## 8. Issues

- Compatibility: none listed (GitHub issues: 0 open, 0 closed). CurseForge comments not read.
- Conflicting: none known. The commit `d0a4de4` fixes the Thirst Was Taken residue (1.0.152), which is not installed.
- Bugs: none listed. Not run in the game, so no bug was observed.
- Heavy: not measured. The code has caches (`ModClassScanner`, `IconTextures`) and the README's performance claims are Claimed.
- Complicated: a large config surface (`ASTEORBAR` with 9 layouts, a CUSTOM editor with components and per-slot settings, a data-source framework). The default is `ASTEORBAR`, so the default path is one bar.
- Game balance: not applicable (no balance change; health, max health and absorption are not changed).
- Limits found in the source (not issues in the tracker): the number is current health only in `ASTEORBAR`; the bar resolution at 1000+ HP is coarse (inference).

## 9. Checks

`Func` ✓ (source at `v1.0.152` and the jar); `Future` ~ (last commit 2026-11-18 on the default branch and the tag 2026-11-04 read; GitHub issues 0 open and 0 closed read; no roadmap; GitHub API blocked, reviews not read); `DL` ~ (CurseForge only: project 208, file counts; Modrinth has no project); `Build` ✓ (jar hash computed, `mods.toml` read, Forge `[47,48)`, Minecraft `[1.20.1,1.21)`); `Conf` ✓ (195 installed jars in the index, 151 with Mixins, 0 hard conflicts; ~ on the Forge event path, which the scan does not cover).

## 10. Not checked

- CurseForge API (`api.cfwidget.com` returned 522 with a retry hint of 120 s; `www.curseforge.com/api` returned 403). The CurseForge hash, the file's own dependency list and the reviews are not read.
- GitHub API blocked for this repository (`gh api` 403). Repository activity beyond the default branch head and the tag commit (commit count, PR list, release notes) not read.
- The game was not run: the HUD look, the ASTEORBAR number at 1000+ HP, the absorption render, the Gnetum cache interplay and the Immersive UI and Oculus draw order were not tested.
- Installed mods' default keys for K and M (not scanned). The CUSTOM text-only behaviour and the ASTEORBAR text-only option (whether ASTEORBAR can show the number without the bar) were not traced.
- The Iron's Spells and ParCool hooks (what they read and draw) not traced.
- Whether the mod writes `config/z80zhealthbar.json` at first start (not run).
- Modrinth: no project found; the search was by name only.
- Fabric file 9669218: not read (Fabric build).
- The shared brief's question "does it print the player's health as a number, what happens at hundreds and at 1000+ HP": answered from source, not run.
