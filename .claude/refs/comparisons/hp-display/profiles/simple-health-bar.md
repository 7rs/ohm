# Profile: Simple Health Bar (C5, slug `simple-health-bar`)

Topic: hp-display (ohm, Minecraft 1.20.1, Forge 47.4.28). Profiler output: facts only, no ranking. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/simple-health-bar/`, extracted in `x/Simple Health Bar v1.0.2 [Forge 1.20.1]/`, bytecode read with `javap -p -c -constants` and `javap -v`).

Stopper: none. The Forge 1.20.1 file loads on Forge 1.20.1 by reading `mods.toml` (not run in the game).

Labels: **Measured** = a check run in this session (hash, script output, API value); **Measured by reading** = read from the jar's bytecode or the source; **Claimed** = the author's or the listing's text; **inference** = my conclusion from the facts, not run.

## 1. Identity

- Name: Simple Health Bar (`displayName` in `mods.toml`). Modid `simplehealthbar`. Author `Lanfix` (`authors` in `mods.toml`).
- Slug: `simple-health-bar`. Kind: mod (Forge and Fabric builds are published on Modrinth; this profile covers the Forge build only).
- Modrinth: https://modrinth.com/mod/simple-health-bar (project ID `mUkrhMZ1`, team `ejx3KbjZ`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/simple-health-bar (title "Simple Health Bar (Forge/Fabric)"; read through WebFetch, page summary only; see section 3).
- Repository (listed on Modrinth as the source, Fabric-named): https://github.com/Lanfix8/SimpleHealthBar-Fabric (default branch `main`, 44 commits, 4 open issues, no release, no Forge folder).
- Forge repository (linked from the Fabric README): https://github.com/Lanfix8/SimpleHealthBar-Forge (default branch `main`, 5 commits, no release, no license file; `src/main/java/fr/lanfix/simplehealthbar/` holds `SimpleHealthBar.java`, `events/` and `overlays/`). The Forge source of `overlays/HealthBar.java` was read through WebFetch (a summary of the raw file, consistent with the bytecode in section 4). The jar is the file that was profiled.
- Official site: none listed (Modrinth "Wiki: none"; no website on the Fabric repo, "No description, website, or topics provided"). Discord invite is listed on Modrinth (Claimed, not opened).
- Licence: `license="All-Rights-Reserved"` in the jar's `mods.toml` (Measured by reading). Modrinth shows `LicenseRef-All-Rights-Reserved` with no licence name or URL (Claimed/listing). No licence grant for redistribution was found. This matters for the `.mrpack`, which redistributes the jar: the researcher and the user decide.

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge (Modrinth version list, the only 1.20.1 Forge entry): version `1.0.2`, name `Simple Health Bar v1.0.2 [Forge 1.20.1]`, file `Simple Health Bar v1.0.2 [Forge 1.20.1].jar`, 45,368 bytes, published 2023-07-21 18:39:42 UTC, release type `release`.
- Hashes: sha1 `5d1af5c2acf6bf479f9238192df29eeb5e2e5cad`, sha512 starts `87eb5bb9`. The local jar's sha1 and sha512 (first 8 hex) match the Modrinth values (**Measured**: `sha1sum` and `sha512sum` on the downloaded file in `cand/simple-health-bar/`).
- A 1.20 Forge build also exists (`Simple Health Bar v1.0.2 [Forge 1.20]`, 2023-07-21 17:28, 45,369 bytes, sha1 `a2321765`). Not profiled.
- Loader as `mods.toml` reads in the jar (**Measured by reading**): `modLoader="javafml"`, `loaderVersion="[47,)"`, `[[mods]] modId="simplehealthbar"`, `version="1.0.2"`. Dependencies: `forge` mandatory, `versionRange="[47,)"`, side BOTH; `minecraft` mandatory, `versionRange="[1.20.1,1.21)"`, side BOTH. So it is a real Forge build (not a Fabric jar with a Forge tag). It has no `fabric.mod.json` and no `META-INF/neoforge.mods.toml`.
- Loads on Forge 1.20.1 (47.x): yes by reading. Not run.
- Jar contents (**Measured**, listing of the 14 entries): five classes (`fr/lanfix/simplehealthbar/SimpleHealthBar.class`, `events/OverlayRegisteringHandler.class`, `events/VanillaGuiHandler.class`, `overlays/HealthBar.class`, `overlays/Overlays.class`), seven textures under `assets/simplehealthbar/textures/gui/healthbars/`, `image.png`, `pack.mcmeta` (pack_format 15), `META-INF/mods.toml`, `META-INF/MANIFEST.MF`. There is no `*.mixins.json`, no access transformer, no `config/` code path and no key mapping.

## 3. Downloads and future

- Downloads, Modrinth: 101,024 (API, project total, read 2026-12-06; the candidate table had 101,023 from an earlier read). Measured (platform value).
- Downloads, CurseForge: 220,924 (WebFetch of the project page, read 2026-12-06; the count of the page, the file list is not reliable: the page summary listed Forge files for 1.19.4 only, with a v1.0.2 file dated 2024-10-30, which does not match the Modrinth file of 2023-07-21). The CurseForge Forge 1.20.1 file was not confirmed. The CurseForge API was not used.
- Last release (Modrinth): 1.1.3+1.21.11 (Fabric), 2025-12-20. Last Forge file: 1.0.2 for 1.20.1 (2023-07-21), and the Forge files on Modrinth stop at 1.20.1 (Forge 1.18.2 to 1.20.1 is the range of the Modrinth body, Claimed). So no Forge build exists for any version after 1.20.1 on Modrinth (**Measured**, API version list).
- Last commit: not shown on either repository page (the WebFetch returned commit counts only). Fabric repo: 44 commits; Forge repo: 5 commits. Both repositories have an empty Releases tab (WebFetch). Dates not read: the GitHub API was refused (HTTP 403, no access in this session).
- Open issues: Fabric repo 4 open issues (count only; titles and dates not visible). Forge repo: the count was not shown. No issue was read (see section 8).
- Direction stated by the author: the Modrinth body says "a utility mod that changes how player health is displayed", supports Fabric 1.18.2 to 1.21.8 and Forge 1.18.2 to 1.20.1 (Claimed). It recommends All HUD Bars for a broader set of bars (Claimed). The Forge repo README has no config and no version-support sentence (heading "Simple Health Bar (Forge version)").

## 4. Function

What it is for (Claimed, README and Modrinth): "replaces the default health rendering of minecraft with a cool health bar". Features as listed: wither, poison and freezing colours, custom maximum health, absorption.

What the jar does (**Measured by reading**, bytecode of the five classes; the Forge source matches the bytecode for the text, the widths and the absorption, see below):

- `VanillaGuiHandler.disableVanillaHealth` (a `RenderGuiOverlayEvent.Pre` handler, `@EventBusSubscriber(bus=FORGE, value=CLIENT)`) cancels the vanilla overlay `minecraft:player_health` (the hearts) when all of these hold: the event is not already cancelled, `Options.hideGui` is false, `ForgeGui.shouldDrawSurvivalElements()` is true, and the camera entity is a `Player`. Before it cancels, it raises `ForgeGui.leftHeight` by 10, and by another 10 when the player has absorption (`getAbsorptionAmount() > 0`), so the armour, food and other rows keep their place above the bar. So the vanilla hearts are not drawn at all: the mod does not compress or shrink them, it removes them.
- `OverlayRegisteringHandler.registerHealthBar` (`RegisterGuiOverlaysEvent`, `@EventBusSubscriber(bus=MOD, value=CLIENT)`) registers the overlay `health_bar` with `registerBelow(minecraft:chat_panel, "health_bar", Overlays.healthBar)`. The overlay id is the string as written; the namespace is Forge's default (inference: `minecraft`).
- `HealthBar.render` (runs when `shouldDrawSurvivalElements()` and a player exist) draws, at x = width/2 − 91 and y = height − 39 (the place of the vanilla hearts):
  - the bar: texture by status (full, wither, poison, frozen), 80 px wide, 9 px tall, length `ceil(80 × health / maxHealth)`, capped at 80. An intermediate (lagging) segment eases toward the health value by 8 % of the difference each frame and snaps at 0.25 HP difference;
  - the health text: `text = ceil(health × 10) / 10 + "/" + (int) maxHealth`, then `.0` removed (Measured by reading; the source gives `Math.ceil(player.getHealth() * 10) / 10`, `(int) player.getMaxHealth()`). Drawn with `GuiGraphics.drawString(font, text, x − width(text) − 6, y + 1, 0xFF0000, false)`: red, no shadow, right-aligned against the bar's left edge;
  - the absorption (if > 0): a bar segment of `ceil(80 × absorption / maxHealth)` px in the absorption texture, and a yellow text `ceil(absorption) / 2` (with `.0` removed) at x − width − 16, y − 9, with a heart-sprite icon. The absorption number is therefore in heart units (2 points per heart), not in HP (inference from the `/ 2`; the source gives the same formula).
- No config file, no `ModConfig` or `ForgeConfigSpec`, no option, no key mapping, no command. The player cannot change colour, format, position, bar length or the fact that the vanilla hearts are gone.

Does it print the number? Yes: current health and max health as `H/M`, red, to the left of the bar. Health is shown to 0.1 (rounded up), max health as an integer (truncated; a max of 180.5 shows 180).

Hundreds and 1000+ HP (**Measured by reading**, formulas above; **not run**):
- No cap, no branch and no special case for large values in the code. The text grows with the digits; the bar is always 80 px at most and is proportional, so one bar pixel is `max/80` HP: about 2.25 HP per px at 180 max, about 14.5 HP per px at 1160 max. At 180 HP of 1160 the bar is 13 px. The number stays exact to 0.1 HP.
- A 7-digit max (AttributeFix's 1,000,000) prints `…/1000000`, still a single line, drawn to the left of the bar. No overflow check was found (inference: the text is about 13 characters at most, which should stay on screen at the usual GUI scales; not measured).
- `ceil(health × 10) / 10` in `float` at 1e6 keeps about 0.06 HP of precision: the displayed value can be 0.1 higher than the real one only at the rounding step (inference).

Where the description and the source disagree: the README/Modrinth say "custom maximum health" is supported. The code reads `getMaxHealth()` (the attribute), so any attribute change (AttributeFix, Heart Crystals, Healing Pretty Good) is reflected; no special support code exists (Measured by reading). The Modrinth text "changes the way your health is displayed" is accurate for the vanilla hearts: they are removed, not restyled.

Category: HUD health display (Forge overlay, client side). Not a compression of the heart stack: it replaces the stack with a single bar and one number, so the 3-pixel-row problem of `.claude/refs/issues.md:490` does not occur with this mod (inference from the removal: no hearts are drawn).

## 5. Defaults

- No default setting exists: the mod has no config. The main feature (the bar and the number) is on as soon as the jar is loaded on the client (Measured by reading). There is no switch to turn the number off.
- Default key bindings: none. No `KeyMapping` is registered (the five classes reference no key class; Measured by reading the constant pool with `javap -v`). Nothing to check against the key rule in `.claude/refs/notes.md`.
- Shipped settings to add: none. `.claude/refs/settings.md` has no entry to write; `config/` gets no file from this mod.

## 6. Dependencies and side

- Required mods: Forge `[47,)` (installed: Forge 47.4.28, in range) and Minecraft `[1.20.1,1.21)` (1.20.1, in range). No other mandatory mod (Measured by reading, `mods.toml`). No optional dependency is declared.
- Side: client. Both event handlers are `@EventBusSubscriber(value=CLIENT)` (Measured by reading, `javap -v`), and the code that draws is in the client classes. The main class `SimpleHealthBar` only registers itself on the Forge bus, so the jar loads on a dedicated server without effect (inference, Forge skips `Dist.CLIENT` subscribers on a server; not run). The Modrinth environment is "client-side required, server-side unsupported" (Claimed); the CurseForge environment is "Client" (Claimed, page summary). Set `side = "client"` in the metafile if the researcher adopts it (the pack's rule for client-only mods).
- Modrinth lists no dependency on any version (`dependencies: []` for all 34 versions, Measured via API).
- Display test: `mods.toml` has no `displayTest` key, so Forge's default `MATCH_VERSION` applies (Measured by reading). Not checked whether it causes a red X on a server that does not have the mod.

## 7. Conflicts with the installed mods

### Same function and options already shipped

- Mods with a similar function among the installed jars: none found that prints the player's health as a number or draws a bar for the player's health. Installed mods that draw health (from the candidate notes): Jade (entity health, `EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`, a compat mixin for the NEAT mod, `com/github/exopandora/shouldersurfing/compat/mixin/neat/`), Doggy Talents (`ForgeGuiMixin` on `renderHealthMount`, a mount's health), Iron's Spells (mana and cast bars). None changes the player's hearts (not read in detail; class names and constant pools only).
- Options the installed mods already ship for this function: none (see `.claude/refs/comparisons/hp-display/candidates.md`, "No mod": `heart_crystals.json`, `healpgood-common.toml`, `improvedmobs/common.toml` have no HUD or number key).

### Mixin scan against `installed-mixins.tsv`

- The jar has no Mixin config, so `mixin_scan.py` produced 0 rows (**Measured**: `python3 -I mixin_scan.py shb/scan.tsv cand/simple-health-bar`, output 0 rows from 0 jars; the file has only its header line).
- `mixin_overlap.py` against `installed-mixins.tsv` (195 installed jars in the index, 151 of them with Mixin rows, 11,274 rows): **0 hard conflicts** (no Redirect or ModifyConstant on the same call, no Overwrite on a hooked method), because the candidate has no Mixins. Measured.
- Hooks on the same vanilla or Forge methods by other mods are not a conflict by themselves, and the scan does not see Forge events. Listed for the researcher:
  - ImmediatelyFast `MixinForgeGui` batches `ForgeGui.renderArmor|renderAir|renderFood|renderTitle|renderHealthMount` (begin and end). It does not hook `renderHealth` or the overlay `health_bar` (inference from the scan row; not run).
  - Gnetum `ForgeGuiMixin` `WrapOperation` on `m_280421_(GuiGraphics, float)` (intermediary name of `ForgeGui.render`, gnetum$render). The scan does not match intermediary names. Gnetum's packed-element classes reference no `player_health` string (Measured: constant pool search). How Gnetum handles a cancelled vanilla overlay, and whether its cache holds the new `health_bar` overlay, was not determined (unverified; see section 9).
  - Embeddium `VanillaGuiOverlayMixin` references `VanillaGuiOverlay` (its constant pool has no `player_health` string); what it changes was not read in detail. Embeddium `ForgeGuiMixin` `renderHUDText`/`accessDebugOverlay` and BetterF3 `ForgeGuiMixin` `renderHUDText`/`renderFPSGraph` do not touch the health overlay (class and method names only).
  - Immersive UI `InGameHudMixin` (`Gui.renderHotbar` and `render`) and Oculus `MixinForgeGui`: no `player_health` string or health reference in the constant pool (Measured).
  - ImmediatelyFast `MixinDrawContext` `ModifyArg` on `drawString(Font, String, FFIZ)I` (float coordinates): the candidate calls `drawString(Font, String, IIIZ)I` (int coordinates), so the descriptor does not match (inference from the descriptor; not run).

### Forge event overlap (not a Mixin, found by reading the constant pools of the installed jars)

Installed jars that cancel the vanilla `minecraft:player_health` overlay (`RenderGuiOverlayEvent.Pre`, `VanillaGuiOverlay.PLAYER_HEALTH`) under a condition (Measured by reading the bytecode; not run):

- Goety 2.5.61.1 (`com/Polarice3/Goety/client/events/ClientEvents.class`, `RenderHealthBarPre`): when the player has the effects SPASMS, CURSED, ACID_VENOM or NECROSIS, it calls `setHearts`, which cancels the vanilla hearts and draws its own hearts (`CUSTOM_HEARTS`). Otherwise it does nothing.
- Cataclysm 3.31 (`com/github/L_Ender/cataclysm/client/event/ClientEvent.class`, `onPreRenderHUD` and `CustomHealth`): when the player has EFFECTABYSSAL_BURN or EFFECTABYSSAL_CURSE, it cancels the vanilla health and draws its own.
- Immersive Vehicles 24.0.0 (`mcinterface1201/InterfaceEventsEntityRendering.class`, `onIVPreLayer`): when the player rides a controller seat (`PartSeat` with `isController`) in the configured camera mode (`renderHUD_1P` or `renderHUD_3P`), it cancels the vanilla HUD overlays, PLAYER_HEALTH included.
- Balm (a library, `ForgeBalmClientEvents`): forwards `RenderGuiOverlayEvent.Pre` for PLAYER_HEALTH to Balm listeners, cancels only when a Balm listener does.

Effect on this mod (inference, not run): `VanillaGuiHandler` checks `isCanceled()` first, so when one of these mods cancels first, this mod does not raise `leftHeight`, and the bar still draws in the same place as the other mod's hearts. The two would overlap. The order of the handlers depends on Forge's priority and is not known. The overlay `health_bar` is not cancelled by any of them (no string `health_bar` in an overlay registration of the installed jars: Enhanced Boss Bars has the string in its own classes, not as an overlay registration).

Aether 1.5.2 registers `silver_life_shard_hearts` with `registerAbove(minecraft:player_health, …)` (Measured by reading). It draws above the vanilla health position. With this mod the vanilla overlay is cancelled, but `leftHeight` is still raised, so the position of Aether's row depends on whether this mod's `leftHeight` change ran (inference; not run; in the scene of Aether, see the note in `.claude/refs/notes.md` and the Aether notes).

PuzzlesLib 8.1.36 (`RenderGuiElementEvents.PLAYER_HEALTH`, an element id `player_health`) is an API for other mods. No conflict by itself (inference).

## 8. Issues

No issue was read. Negative points that are known from the source and the listing:

- compatibility (Forge overlap, see section 7): the vanilla hearts are removed for every mod that cancels the same overlay; Goety, Cataclysm and Immersive Vehicles draw their own hearts in some states, and the bar of this mod still draws there. Not run. Issue number: none (not in any tracker read).
- conflicting: Aether's silver hearts row sits above the vanilla health position (section 7); the result was not run.
- bugs: none found by reading. Rounding: the health text rounds up to 0.1 (`ceil(10h)/10`), so 179.95 prints 180; the max prints truncated. Not a bug by the code, a choice.
- heavy: not measured. The overlay draws one text and up to five textured quads per frame (inference from the code: no cost found).
- complicated: no config, no colour, no position, no format option, no way to get the hearts back (Measured by reading).
- game balance: none; the mod changes no value.
- Scale of the bar: at 1160 max, one pixel is about 14.5 HP, so the bar barely moves between 180 and 200 HP (inference from the formula).
- Licence: All-Rights-Reserved (section 1).
- Open issues: 4 on the Fabric repository, titles not read (GitHub API refused: HTTP 403 in this session, `gh api` said access is not enabled for the repository). The Forge repository's issue count was not shown.
- Records check: `.claude/refs/issues.md:490` (the 3-px rows above 160 HP) is the problem this mod removes; `.claude/refs/issues.md:125` (BetterF3, Gnetum and ImmediatelyFast hooking `BossHealthOverlay`) does not involve this mod (no boss bar code).

## 9. Checks

`Func` ✓ (bytecode of all five classes, plus the Forge source of `HealthBar.java` read through WebFetch, consistent) · `Future` ~ (Modrinth dates and repository counts read; GitHub API refused, so no commit dates and no issue titles; the Forge repository's last commit not shown) · `DL` MR+CF ✓ (Modrinth 101,024 by API; CurseForge 220,924 by page summary, the file list not reliable) · `Build` ✓ (Forge `javafml` build read from `mods.toml`; hash matches Modrinth; loads on Forge 1.20.1 by reading, not run) · `Conf` ~ (195 installed jars in the index: 0 Mixin hard conflicts, 0 rows of this jar; Forge-event overlap with Goety, Cataclysm, Immersive Vehicles and Balm found by reading, not run; Gnetum's cache and Aether's silver hearts not run).

## 10. Not checked

- The game: nothing was run. The HUD position, the number, the Aether row, the Goety/Cataclysm/Immersive Vehicles overlaps and the Gnetum cache are all inferences from bytecode and formulas.
- GitHub: `gh api` refused the repositories (HTTP 403, no access in this session). Commit dates, the Forge repository's last commit, the 4 open issues' titles and the release history of the repositories were not read. WebFetch gave only page summaries.
- CurseForge: the page summary is not a file list; the 1.20.1 Forge file on CurseForge was not confirmed, and the CurseForge API was not used.
- Gnetum: the classes that Gnetum packs were searched for `player_health`, not traced; `ForgeGuiMixin.gnetum$render` was not read method by method.
- Embeddium `VanillaGuiOverlayMixin`: its target and what it changes were not read.
- The Forge priority order of the overlay cancels: not known.
- The 1.20 Forge build (`Simple Health Bar v1.0.2 [Forge 1.20]`, sha1 `a2321765`) and the Fabric builds: not profiled.
- Server behaviour: loading on a dedicated server was not run.
- The Forge repository's changelog: the WebFetch returned a summary of another changelog, so it was not used.
