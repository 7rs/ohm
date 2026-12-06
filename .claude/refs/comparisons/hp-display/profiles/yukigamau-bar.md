# Profile: yukigamau bar (C15, slug `yukigamau-bar`)

Topic: hp-display. Facts only; no ranking. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/yukigamau-bar/`, extracted in `yuki-x/yuki/`, disassembly of the renderer by `javap -p -c -constants`, Mixin scan in `yuki-scan/`).

Labels: **Measured** (a check I ran and its result), **Measured by reading** (read from the jar bytecode or `mods.toml`), **Claimed** (author or listing text, not confirmed in code), **inference** (my reasoning from the measured facts). Nothing was run in the game.

**Stopper: none.** The jar declares Forge 1.20.1 (`mods.toml`: `[1.20.1, 1.21)`), so it loads on Forge 1.20.1 by its declared range (Measured by reading). Not started in a game (unverified).

## 1. Identity

- Name: yukigamau bar (`displayName` "Yukigamau Bar"), mod id `yukigamau_bar`, slug `yukigamau-bar`. Kind: mod.
- Modrinth: https://modrinth.com/mod/yukigamau-bar (project id `BO7GH6lp`, category `utility`, licence MIT). Measured (Modrinth API, 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/yukigamau-bar (exists; read through WebFetch, not the API).
- Repository: https://github.com/yukigamau/yukigamau-bar (Modrinth `source_url`; default branch `master` per a WebFetch of the page). The GitHub API refused the session (HTTP 403), so the repository was not cloned.
- Official site: none listed. Wiki: none (`wiki_url` null). Discord: none. Modrinth `issues_url`: null.
- Author: the Modrinth team owner is `yukigamau` (listed as Owner). Contact data of the account is not recorded here.
- Licence: MIT (`mods.toml` `license = "MIT"`, Modrinth, CurseForge): Measured by reading and Measured.

## 2. Release (newest 1.20.1 Forge file)

- Version `1.1` (Modrinth version id `pbYxdm9Y`), file `yukigamau_bar-1.1.0.jar`, 6,296 bytes.
- Date: published 2026-03-19 08:36:10 UTC (Modrinth). Release type: `release`. Changelog: "add absorptionHealth".
- Hashes: sha512 `ff376866dee822106de5003dccac3c14fd3db71981540c6d09d3000540b793da79b1c0f0838f5dca657572a6d71246ef0e5bf08c39311b21e9a38fe0a0902f7e`, sha1 `b8368b204a0d86b0605bc940a1f451e23ffa9c99`. Measured: the downloaded jar matches both hashes of the Modrinth record.
- Loader and range from the jar (`META-INF/mods.toml`): `modLoader = "javafml"`, `loaderVersion = "[47, )"`, mod `version = "1.1"` (manifest `Implementation-Version` 1.1.0). Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1, 1.21)` mandatory, both side BOTH. Measured by reading.
- Modrinth lists this file for 1.20.1 to 1.20.6 with loader `forge`. Claimed by the listing; the jar's own range is [1.20.1, 1.21).
- The jar has `META-INF/mods.toml` (Forge, not Fabric), no `fabric.mod.json`, no Mixin config. Measured by reading.
- Newest Forge file on CurseForge: `yukigamau_bar-forge-1.2.0.jar`, tagged **1.20.6**, 2026-03-27, release (WebFetch of the files page, two reads agreed on the list). It is not a 1.20.1 file, so it is not the 1.20.1 candidate. Not downloaded (no CurseForge API: HTTP 522).
- The CurseForge files page has no 1.20.1 file (WebFetch, Measured by a summary of the page; not the API).

## 3. Downloads and future

- Downloads, Modrinth (project, read 2026-12-06): 199 total. Per file: 1.1 (Forge) 82; 1.0 (Forge) 24; 1.0.0 (NeoForge, 1.21.x) 92.
- Downloads, CurseForge (read 2026-12-06 through WebFetch; the project total 238 equals the sum of the four per-file counts): 238 total: 1.2.0 Forge (1.20.6) 105, 1.1.0 Forge (1.20.6) 24, 1.1.0 NeoForge (1.21.11) 90, 1.0.0 NeoForge (1.21.10) 19. Date counted: 2026-12-06. Counted by WebFetch, not the API: treat as approximate.
- Last release: Modrinth 1.1 (Forge 1.20.1 line) 2026-03-19; project `updated` 2026-03-21; CurseForge newest file 2026-03-27 (Forge 1.2.0 for 1.20.6 and NeoForge 1.1.0 for 1.21.11). Measured (dates above), no later file on either site on 2026-12-06.
- Last commit: not read (GitHub 403). A WebFetch of the repository page showed "8 Commits" with no date or message. Unknown.
- Open and recent issues: not read (GitHub 403). Modrinth has no issue tracker link (`issues_url` null). CurseForge issues not read. Unknown.
- Direction (Claimed, README read by WebFetch summary, the README is Chinese and English): the author says the health display has been changed, and that a mod which greatly raises health ("Spice of Life") made the health bar need a change. The README does not state supported loaders or versions. The Modrinth description says it "works on NeoForge and Forge versions" (Claimed).

## 4. Function

What it is for (Claimed, Modrinth body): a "small client-side Minecraft mod that replaces the vanilla heart-based health display with a modern health bar". Category `utility`.

What it does (Measured by reading the bytecode of `com/healthhud/client/HealthHudRenderer.class`, 2 classes in the jar, `HealthHudMod` has only the `@Mod` annotation):

1. A handler on Forge's `RenderGuiOverlayEvent.Pre` for the `VanillaGuiOverlay.PLAYER_HEALTH` overlay calls `setCanceled(true)`. That suppresses the vanilla heart rows, including the absorption (gold) hearts, because they are drawn by that overlay. The mount-health, armour, food and air overlays are other overlays and are not cancelled by this mod.
2. It returns without drawing when the player is null, in creative or in spectator (the cancel is set before this check, so vanilla draws nothing there either).
3. It reads the player's health, maximum health and absorption (float values).
4. It draws one box, 91 px wide and 9 px tall, at x = screen width / 2 - 91 and y = screen height - 39 (the position of the left end of the vanilla heart row, in GUI units). **The box width does not change with health**: the fill is always 91 px (Measured by reading the fixed `+91` in the fill arguments). The box shows health only by its colour and by the number.
5. Colour (ARGB values read from the constants):
   - `health >= max`: green `0xFF00AA00`.
   - `max/2 < health < max`: blue `0xFF0088FF`.
   - `health <= max/2` and not in the flashing case: dark purple-red `0xFF440125` (the "antique purple" of the description).
   - Flashing, when `health <= 0.2 * max` AND `health <= 10`: alternates red `0xFFFF0000` and the purple. The flip happens every 32 calls of the render function, so the speed depends on the frame rate (inference from the code: the counter is per render call, not per game tick).
   - So at max 1160: green only at 1160, blue from 580 up to 1159, purple from 10 up to 580, flashing at 10 or less. At max 20: blue above 10, purple from 4 to 10, flashing at 4 or less (inference from the same thresholds, computed by hand).
6. Number: text is `ceil(health)/ceil(max)`, for example `20/20`, and with absorption `ceil(health)/ceil(max)+ceil(absorption)`, for example `20/20+4`. Measured by reading (the `makeConcatWithConstants` recipes `\u0001/\u0001` and `\u0001/\u0001+\u0001`). Unit: raw health points (1 heart = 2 HP), not hearts. `ceil` means 19.1 HP shows as 20. The text is drawn centred on the box (x + 45 minus half the text width), at y + 1, white (`-1`), no shadow.
7. Absorption: when absorption > 0, the box is drawn with the six-argument fill (`GuiGraphics.m_280024_`, which by its arguments is a vertical gradient fill, inference from the 1.20.1 API) from the colour to `0x88FFD700` (50% gold). The absorption is therefore a gold tint of the whole box and the `+A` text, not separate hearts. Measured by reading the arguments; the gradient reading is inference.

What it does not do (Measured by reading unless marked):
- No option at all: no config file, no `ModConfig`, no keybinding, no language file (`assets/` absent in the jar), so the text is in English numbers only and nothing can be switched off (other than removing the jar).
- No heart compression in the sense of rows: there is no heart row to compress. The bar is always one 9 px row, so the row count does not grow with max health. The length of the bar does not show the amount.
- No mob or entity bars, no change of the hunger, armour or air rows (other overlays are not cancelled).
- No abbreviation of big numbers (no `k`, `M`, no fractions). At 1000+ HP the text is the full integer.

Where the description and the code disagree: the description says "full blood" green, "above half" blue, "below half" purple, "near null" flashing (Claimed). The code matches these bands, except that the code uses `max/2` for the blue/purple split and adds the rule `health <= 10` for the flashing case (on max > 50 the flashing starts at 10 HP, not at 20% of max). The description says the bar shows "digits" for "certain" health (mods.toml description) but does not say the number is always shown; the code shows the number always. The Modrinth description says "Displays player health in a more compact and readable way", which the code supports only for the number.

How it works (for the candidate's fit): a client-only Forge event handler, no Mixin, no network packets, no server code. It uses `Minecraft.getInstance()`, the local player and `GuiGraphics`.

Category: client HUD overlay (replaces one vanilla overlay).

Answers to the questions of the brief:
- Prints health as a number: yes, always, as `H/M` (and `H/M+A` with absorption), in the box. Unit: HP. Format: integer by `ceil`. Config: none.
- At hundreds and 1000+: no special case. The width of the text is not checked against 91 px. Inference with the default Minecraft font (about 6 px per character, from memory, not measured): `1160/1160` is about 54 px (fits); `1160/1160+1000` (14 characters) is about 84 px (fits, barely); `1000000/1000000` (15 characters) is about 90 px; with absorption it is wider than the 91 px box and overflows on both sides (text is not clipped). At 1,000,000 HP the number is the full integer.
- Compresses or replaces hearts and absorption hearts: it replaces the whole overlay (all heart rows and absorption hearts) with one 9 px box. The stack does not grow.
- Drawing method: Forge `RenderGuiOverlayEvent.Pre` cancel for `PLAYER_HEALTH` plus a direct `GuiGraphics` draw. No Mixin (the candidate's jar has no `*.mixins.json` and no Mixin rows).

## 5. Defaults

- No settings: no config file, no default to change. The "main feature" (the bar and the number) is on as soon as the jar is loaded.
- Key bindings: none registered (no `KeyMapping` in the two classes). Nothing to ship in `keybindings.txt` or `extra/options.txt` for this mod (Measured by reading).
- Config files: none in the jar. Nothing to put in `config/` or `config/defaultoptions/extra/config/`.

## 6. Dependencies and side

- Required mods: Forge (`[47,)`) and Minecraft (`[1.20.1, 1.21)`). Both are in range of the pack (Forge 47.4.28, Minecraft 1.20.1, per `pack.toml` as described in the brief). No other mod is required (no `dependencies` entry besides these two). Measured by reading.
- Installed mods required by it: none to install.
- Side: client. The renderer class is annotated `@Mod.EventBusSubscriber(value = Dist.CLIENT, bus = FORGE)`, so the handler is registered only on the client (Measured by reading the annotation). The `@Mod` class is loaded on a dedicated server too, but it registers nothing there (Measured by reading the constructor, which has no body). The Modrinth record: project `environment` `client_only`, 1.1 file `client_only_server_optional` (Claimed by the listing).
- `mods.toml` has no `clientSideOnly`, so Forge's `displayTest` default applies: `MATCH_VERSION`. The comment in the file says that `MATCH_VERSION` shows a red X in the server list when the versions on client and server differ, and that `clientSideOnly = true` sets `IGNORE_ALL_VERSION` (Measured by reading). If the pack sets the metafile to `side = "client"`, the server will not have this jar. Whether the server list then shows a red X for a client without the mod is not tested (open).

## 7. Conflicts with the installed mods

Installed index: 195 jars in `<work dir>/installed/` (of which 151 have Mixin rows in `installed-mixins.tsv`, 11,274 rows).

### Mixin scan (hard conflicts)

- The candidate jar has no Mixin (no `*.mixins.json`, no Mixin class). `mixin_scan.py` on the candidate gave **0 rows from 0 jars**. `mixin_overlap.py` therefore gives **0 hard conflicts** (no `@Redirect`, no `@ModifyConstant`, no `@Overwrite` on a hooked method). The overlap file `yuki-scan/overlap.md` holds only its header.
- Coverage: the scan compares every Mixin row of the 151 Mixin jars of the installed index. Measured.
- Nothing in the index hooks `ForgeGui.renderHealth` or `Gui.renderPlayerHealth` by name (grep of the index for `renderHealth`, `PlayerHealth`: only DoggyTalents `renderHealthMount`, which is the mount row, and ImmediatelyFast `renderHealthMount`). Measured.

### Event-level overlap (not a Mixin, read from the installed jars)

A grep of the 195 installed jars for the `PLAYER_HEALTH` name in class files, then reading of the matching classes (Measured by reading, via `grep_jars.py` on the jars and `javap -c` on the handler classes):

- **Shoulder Surfing Reloaded** (`ClientEventHandler.preRenderGuiOverlayEvent`): cancels only `CROSSHAIR`, when its own crosshair is hidden. No `PLAYER_HEALTH` use. No conflict with the health box.
- **Immersive Vehicles** (`InterfaceEventsEntityRendering.onIVPreLayer`): calls `setCanceled(true)` on the Pre event for some overlays, the `PLAYER_HEALTH` name is among those tested, under a condition on the player riding an IV entity (read in part; the full condition not traced). Both mods cancel the same overlay, which is harmless (cancel is idempotent). When the player rides a vehicle, the bar is absent for both reasons.
- **Cataclysm** (`ClientEvent.onPreRenderHUD`): on `PLAYER_HEALTH`, while the player is in survival and has the Abyssal Burn or Abyssal Curse effect, it calls its own `CustomHealth(Pre, int)` drawing. It does not cancel the event itself. Forge runs every listener, so with these effects Cataclysm's own health drawing can overlap the yukigamau box (inference: its position was not traced).
- **Balm** (`ForgeBalmClientEvents`): on `PLAYER_HEALTH` it passes the event to Balm listeners and cancels the Forge event only if a Balm listener cancels the Balm element. No listener of an installed mod was traced to do so. Effect: none unless a Balm client listener cancels the health element (not checked).
- **Puzzles Lib** (`RenderGuiElementEvents.PLAYER_HEALTH`): an API of constants and invokers, no cancel seen in the names read. Not a conflict by itself.
- **Goety** (`ClientEvents`): has its own health-blink state and a custom hearts texture, and the name `PLAYER_HEALTH` is present in the class but not in a code reference that `javap -c` shows. Its health handler was not traced in full (not checked).
- **Gnetum** (`me.decce.gnetum.mixins.ForgeGuiMixin`): wraps `ForgeGui` rendering and posts the overlay events through the bus (`gnetum$postEvent`), then renders the overlay layers into a cached framebuffer with a catch-up step. A cancelled Pre event should skip the overlay in its layers too, so the box and the cache should agree (inference from the bytecode, not tested in game). This is the interplay with Gnetum's GUI cache that the brief asked for: not verified.
- Mods with a Mixin on the vanilla draw path (Embeddium `Gui.render` Redirect, Immersive UI `Gui.renderHotbar` and `ForgeGui.render`, ImmediatelyFast `ForgeGui.renderArmor|renderAir|renderFood|renderTitle|renderHealthMount`, Iron's Spells and Steam 'n' Rails `renderExperienceBar`, BetterF3 `ForgeGui` and `Gui` hooks, Aether and Create `Gui` accessors): none hooks the `PLAYER_HEALTH` draw, so none is hit by the cancel directly. Whether these hooks touch the box's own region was not traced (the candidate has no Mixin, so the Mixin-level overlap is 0). Named from the index rows.
- Heart Crystals (records: `maxLife` 120) and the Healing Pretty Good caps change the max value that the box shows; they do not draw. Inference from the index, not traced in the mods.

### Options already shipped by installed mods for a player HUD number

None found in the pack's config (`modpacks/ohm/config/`, see the "no mod" profile). Jade and Shoulder Surfing show entity health, not the player's number. This profile does not decide the same-function question; the researcher does.

### Layout (not checked)

Forge computes the vertical offset of the armour, air and mount rows from the health overlay's row count. With the health overlay cancelled, whether these rows keep their vanilla offsets was not checked (it needs the Forge source of the matching version, not read, or a game run). Open.

## 8. Issues

- Tracker: GitHub issues not read (403). Modrinth has no tracker link. CurseForge issues not read. So: no issue list was available; none are cited.
- Compatibility, conflicting: the Cataclysm overlap under its two effects (section 7, read in code; not tested in game). The Immersive Vehicles cancel (same overlay, same result).
- Bugs (from the code, inference): the flashing speed is per render frame, not per tick; the number can read `20/20` at 19.1 HP (`ceil`); the number is not clipped on the 91 px box and overflows at long values with absorption.
- Heavy: none found. Per frame the code does three getters and one or two fills (Measured by reading); the cost was not measured.
- Complicated: none (one class of logic).
- Game balance: none (the mod changes no value).
- Stale: the 1.20.1 Forge file is from 2026-03-19; no later 1.20.1 file on either site. The author's newer Forge file (1.2.0) is for 1.20.6 (CurseForge). Whether 1.2.0 contains the same overlay (and whether it also loads on 1.20.1) was not read.
- Open: `displayTest` default (`MATCH_VERSION`) with `side = "client"` (section 6).

## 9. Checks

`Func ✓ (bytecode of the renderer, 2 classes)` · `Future ~ (Modrinth dates read; the repository commits and issues were not read: GitHub 403; the CurseForge dates via WebFetch)` · `DL MR+CF ~ (Modrinth via API; CurseForge 238 via WebFetch, approximate)` · `Build ✓ (jar read: mods.toml Forge, range [1.20.1,1.21), hashes match Modrinth)` · `Conf ✓ (0 Mixin rows from this jar; 0 hard conflicts; index of 195 installed jars, 151 with Mixins; event-level read of 6 installed classes)`

## 10. Not checked

- The repository (GitHub 403): source, the tag matching 1.1.0, commits, issues, licence file. Behaviour is therefore from the jar bytecode only, not from a source clone.
- The CurseForge 1.2.0 Forge jar (1.20.6): not downloaded (CurseForge API HTTP 522). Its content and whether it loads on 1.20.1 are unknown.
- CurseForge counts and file list: from WebFetch summaries of two pages (approximate), not the API.
- The game: no launch, no screenshot, no text-width measurement (the width figures are inference).
- Forge source for the row offsets (armour, air, mount) after the health overlay is cancelled: not read.
- Gnetum's cache with a cancelled health overlay: not tested.
- Full condition of the Immersive Vehicles cancel; the placement of the Cataclysm bar; Goety's health handler; a Balm client listener that cancels the health element: not traced.
- The Modrinth discussion thread (`DX0TaBXm`): the API returned an authentication error for the public endpoint.
