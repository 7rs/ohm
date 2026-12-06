# Profile: "no mod" (hp-display)

Topic: hp-display (ohm, Minecraft 1.20.1, Forge 47.4.28). Candidate: "no mod" (not counted in the 15 candidates). Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (installed jars in `installed/`, Mixin index `installed-mixins.tsv`, HUD scan `scripts/hud_scan.py`, extracted jars in `nomod-x/`, bytecode dumps of two classes in `nomod-x/cls/`).

No stopper: there is no file to load, so the Forge 1.20.1 load check does not apply. The vanilla hearts stay as they are.

Labels: Measured (a tool output this session), Measured by reading (a file or class read this session), Claimed (an author's or listing's statement), inference, computed (a value worked out from a formula, not run in the game).

## 1. Identity

- Name: none. "No mod" is the pack keeping vanilla Minecraft 1.20.1 hearts (Forge 47.4.28 draws them through `ForgeGui`).
- Slug: none. Kind: no mod.
- Modrinth, CurseForge, repository, official site, wiki: none (no project).

## 2. Release

- Not applicable: no file. Nothing is added to `modpacks/ohm/mods/`.
- The installed set is unchanged by this candidate.

## 3. Downloads and future

- Not applicable: no project, so no download count, last release or last commit.
- Direction: none. The only future event is a future mod that changes the hearts (see the other profiles).

## 4. Function

What the vanilla display does (the figures come from the formula in `.claude/refs/issues.md:490`, not from the vanilla source, which is not in the work area):

- Health is drawn as hearts, 2 HP per heart, 10 hearts per row (20 HP per row). Rows = ceil(HP / 20). Row spacing = max(10 - (rows - 2), 3) GUI pixels. A heart sprite is 9 px high. The stack height = (rows - 1) x spacing + 9 GUI px. (computed, from the formula recorded in `issues.md:490`)
- There is no number on the HUD for the player's own health. Nothing in the installed jars prints it (see section 7).
- Limit: at 161 HP and above the row spacing is 3 px, so a row shows about 3 px of each heart and stands for 20 HP.

What it does not do: it does not count hearts, compress rows, or show a number. The rows are drawn at fixed spacing; no option in the pack changes that (section 5).

Category: none (vanilla HUD).

Where the description and the source disagree: not applicable (no description).

Computed view of the stack (GUI pixels; at GUI scale 3 multiply by 3; 1080p gives 360 GUI pixels high):

| HP | Rows of 10 hearts | Row spacing (GUI px) | Stack (GUI px) | Stack at GUI scale 3 (screen px) | Hearts |
|---|---|---|---|---|---|
| 20 | 1 | (one row) | 9 | 27 | 10 |
| 120 | 6 | 6 | 39 | 117 | 60 |
| 161 | 9 | 3 | 33 | 99 | 80.5 |
| 180 | 9 | 3 | 33 | 99 | 90 |
| 360 | 18 | 3 | 60 | 180 | 180 |
| 600 | 30 | 3 | 96 | 288 | 300 |
| 1160 | 58 | 3 | 180 | 540 | 580 |

(The 161 HP row shows the first HP value at which the spacing is 3 px. Computed, `issues.md:490` gives 39, 60, 96 and 180 GUI px for 120, 360, 600 and 1160 HP, which this table repeats.)

What the player sees, with no mod (computed from the rows above; not seen in the game, so `unverified`):

- 20 HP: one row of 10 hearts, each heart = 2 HP, a half heart = 1 HP. The count is readable by eye. No number.
- 120 HP: 6 rows of 10 hearts, 6 px apart; each 9 px heart is partly covered by the row drawn over it (which row is on top was not read; inference). The rows can be counted, not a number. Readable with effort.
- 180 HP: 9 rows, 3 px apart. Each row shows about 3 px of its hearts above the next row (inference, draw order not read). Hearts cannot be counted; the player sees a striped band 33 GUI px tall (99 screen px at GUI scale 3).
- 1160 HP: 58 rows, 3 px apart, 580 hearts. A band 180 GUI px tall (540 screen px at GUI scale 3), half of a 1080p window. No number and no row can be told apart. The armor bar, the held item name and the action bar move up with the stack (`issues.md:490`).

Health above 1024 also depends on AttributeFix (max 1,000,000, no file shipped), which the other profiles and `issues.md:493` cover.

## 5. Defaults

- Vanilla option for a health number: none found in the options the pack ships. `modpacks/ohm/config/defaultoptions/extra/options.txt` sets `guiScale:3` (Measured by reading) and no HUD key. Whether vanilla 1.20.1 has a health-number option was not checked against vanilla source (inference: it does not).
- GUI scale changes the stack in proportion (it does not change the row count): at GUI scale 1 the 1160 HP stack is 180 screen px, at scale 3 it is 540. Lowering it is not a display fix.
- Default key bindings: none involved. Nothing is bound by this candidate, so the key rule of `.claude/refs/notes.md` does not apply.

Config-only levers that change the number of hearts (balance, not display; the decision is the user's, and this profile does not recommend them):
- Heart Crystals `maxLife` is 120 in `modpacks/ohm/config/heart_crystals.json` (Measured by reading). This corrects `candidates.md`, which said the file is not in the folder.
- Healing Pretty Good `heartContainerMax = 120` and `heartCrystalMax = 360` in `modpacks/ohm/config/healpgood-common.toml` (Measured by reading).
- Improved Mobs `Max Health Increase = 17.0` (`candidates.md`, not re-read here).

## 6. Dependencies and side

- No dependency. Side: both (vanilla). Nothing is installed or removed.

## 7. Conflicts with the installed mods

Installed options that already show something about health, checked by reading the 195 installed jars (`scripts/hud_scan.py`, class constant pools and `mods.toml`) and the pack config:

- No installed mod prints the player's own health as a number. Checked by reading the HUD code of the mods that could: no `drawString` or text draw on the health path in Immersive UI, Gnetum, Jade, Platform, Embeddium, BetterF3, Shoulder Surfing Reloaded, Healing Pretty Good, Heart Crystals, Terramity, Iron's Spells (its HUD classes are mana and cast bars), L2 Hostility (`DifficultyOverlay` is a menu tab, the difficulty), Gravestone, Doggy Talents and Medical Remedies (no HUD class found by name). The scan of the 195 installed jars (class constant pools) found no player health text in any HUD class.
- Immersive UI (`ImmersiveUI-FORGE-0.3.0`): `InGameHudMixin` injects `Gui.renderHotbar` (`Inject`, `ModifyArg`), `GooeyMixin` injects `ForgeGui.render`. Its config (`Config`) has hotbar, slot, shake and enchant options, no health key (Measured by reading the class strings). The `renderHotbar` rows are in `installed-mixins.tsv`. Not a health display.
- Gnetum (`2.5.1+1.20.1-forge`): caches the vanilla HUD (`ForgeGuiMixin`, `WrapOperation` on an intermediary name); its only drawn text is a config slider (`IntSlider`). No health number. Not a number display.
- Jade (`11.13.3`): `EntityHealthProvider` implements `IEntityComponentProvider` (the tooltip of the entity the crosshair points at). Not the player's own HUD (Measured by reading the class). Superb Warfare adds a Jade element for the same tooltip (`WrenchHealthElement`, class name only).
- Shoulder Surfing Reloaded (`5.3.1`): `ForgeGuiMixin` only redirects the spyglass overlay. Its `HealthBarRendererMixin` targets `vazkii.neat.HealthBarRenderer` (Neat), which is not installed, so it does nothing here (Measured by reading the target name in the class).
- Platform (`1.4.2`): a library with HUD events (`HudRenderEvent`); it does not draw. Puzzles Lib (`8.1.36`, a dependency of Overflowing Bars): `RenderGuiElementEvents` has a `PLAYER_HEALTH` event, a hook for other mods, no draw.
- Embeddium (`0.3.31`), ImmediatelyFast (`1.5.5`): batch the vanilla health draw (`ForgeGui.renderHealth` in ImmediatelyFast's `MixinForgeGui`). They change speed, not the layout or the text.
- BetterF3 (`7.0.2`): debug text (`DebugMixin`, `ForgeGuiMixin` on `renderHUDText`). The F3 screen was not read for a health line.
- Doggy Talents (`1.19.3`): `renderHealthMount` (the dog's health), not the player's.
- Superb Warfare (`0.8.9.2`): vehicle HUD overlays (`VehicleHudOverlay`, `LandVehicleHud`, `getHealth` of vehicles); class names only, not decompiled.
- Immersive Aircraft (`1.5.0`): vehicle health, not the player's.

Mods that cancel or replace the vanilla player-health element (`RenderGuiOverlayEvent$Pre` with `VanillaGuiOverlay.PLAYER_HEALTH`, `setCanceled`), read with `javap -c` on the two classes:

- Goety (`2.5.61.1`), `ClientEvents.RenderHealthBarPre`: when the player has an effect of Goety (SPASMS, CURSED, ACID_VENOM or NECROSIS), it cancels the vanilla row and calls `setHearts`, which draws its own heart sprites (`CUSTOM_HEARTS`, `GuiGraphics.blit`). Its draw has no text call (Measured by reading the bytecode). The number of hearts it draws at high HP was not read.
- Cataclysm (`3.31`), `ClientEvent.onPreRenderHUD` and `CustomHealth`: when the player has the Abyssal Burn or Abyssal Curse effect, it cancels the vanilla row and draws its own heart sprites (`EFFECT_HEART`, `blit`). No text call (Measured by reading the bytecode). The heart count at high HP was not read.
- Immersive Vehicles (`24.0.0`), `InterfaceEventsEntityRendering`, and Balm (`7.3.44`), `ForgeBalmClientEvents`: reference `PLAYER_HEALTH` and `setCanceled`. Not read: their conditions and what they draw.

These are effect-based swaps, not a change for every player. They do not print a number.

Mixin scan: there is no candidate jar, so no overlap run. The index `installed-mixins.tsv` (195 jars, 151 with Mixins, 11,274 rows) was read for the health and HUD targets only, as in the profile of the candidates. Hard conflicts for "no mod": none (nothing is added).

Resource packs: a resource pack can change the heart textures, not print a number (inference from how a pack works: a pack supplies textures and text fonts, not the value of the player's health). The pack ships none for hearts (the resource pack list in `.claude/refs/comparisons/hp-display/candidates.md` is the set considered there).

## 8. Issues

Negative points of the vanilla display at high HP (from `.claude/refs/issues.md`; the records are the pack's own notes, read here):

- heavy: 1160 quads per HUD pass (`issues.md:490`). ImmediatelyFast batches them and Gnetum caches them; the cost was not measured (`unverified`).
- game balance: the caps of Healing Pretty Good and Heart Crystals allow the high HP that makes the rows 3 px (`issues.md:485` to `:489`). A cap is a balance decision, not a display fix.
- game balance and bugs, as recorded: a player who leaves the End by the exit portal loses the permanent and temporary hearts (`issues.md:487`, `open`); after a death the player respawns with the Heart Crystals base (`issues.md:488`, `by design`).
- With a large max health the effects that take a percent of it grow (`issues.md:493`).
- No issue tracker for vanilla HUD was read (vanilla is not a repository here).

## 9. Checks

`Func ~` (read by class names, constant pools and bytecode of the key classes, and the formula in `issues.md:490`; not run in the game), `Future –` (no project), `DL –` (no project), `Build –` (no file), `Conf –` (no candidate jar; the 195 installed jars were read for HUD markers with `hud_scan.py`, no Mixin overlap run, no jar to scan).

## 10. Not checked

- The vanilla 1.20.1 source of `Gui.renderPlayerHealth` (the formula, the row order and the draw order were not read from source; the table uses the formula of `issues.md:490`). The vanilla source is not in the work area, and no decompiler was run.
- The game: nothing was run. What the player sees is computed (section 4), not measured.
- The heart count and layout of the Goety and Cataclysm swaps at high HP, and the conditions and drawing of Immersive Vehicles and Balm's `PLAYER_HEALTH` cancel.
- Aether (`AetherOverlays`, `HeartType`, `GuiAccessor.healthBlinkTime`): it draws its own heart types; whether it changes the row layout was not read. Its jar name says NeoForge, and its `mods.toml` says Forge `[47,)` (Measured by reading); not checked further here.
- BetterF3's F3 lines (no health line read), Superb Warfare's vehicle HUD (names only), Terramity's scouter overlay (names only), Medical Remedies (no HUD class found by name).
- The CurseForge and Modrinth data: not applicable (no project).
- Whether a vanilla option shows a health number was not checked against the vanilla options (inference, section 5).
