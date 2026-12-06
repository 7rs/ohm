# Profile: Workshop 47 - Heart (C12, slug `workshop-47-heart`)

Topic: hp-display. Profiled 2026-12-06 by mod-profiler (Steps 2 and 3, one candidate). Facts only; no ranking. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/workshop-47-heart/` (jar extracted to `x/`, the Mixin scan `mixins.tsv`, the overlap output `overlap.md`, and the extracted classes of four installed jars in `ph/`).

Loads on Forge 1.20.1: yes (Measured by reading `META-INF/mods.toml` of the jar: `modLoader="javafml"`, `loaderVersion="[47,)"`, dependency `minecraft` `[1.20.1]`). Not run in the game.

## 1. Identity

- Name: Workshop 47 - Heart [М47] (`displayName` in `mods.toml`: "Workshop 47 - Heart"). Modid `m47_heart`. Version 1.2. Author and credits: DeM0RG (`mods.toml`). Claimed: the Modrinth description calls the mod a client-side Forge mod (page read by WebFetch and API).
- Slug: `workshop-47-heart`. Kind: mod (a client HUD overlay; it has no item, block, entity or recipe; Measured by reading: no registry class in the jar, only `net.dem0.m47_heart` and `net.mcreator.m47_heart` client classes).
- Modrinth: https://modrinth.com/mod/workshop-47-heart (project id `fdBWpr67`).
- CurseForge: not found. A slug URL (`curseforge.com/minecraft/mc-mods/workshop-47-heart`) returned HTTP 404 and a web search found no CurseForge project for the title (the search found two third-party listings, not CurseForge). Not confirmed absent from CurseForge.
- Repository: none. The Modrinth API has `source_url: null` and `issues_url: null`. The mod jar has no repository link in `mods.toml` (the `displayURL` is the Modrinth page). GitHub not checked (no repository to look up).
- Official site and wikis: none. `wiki_url`, `discord_url` are null; the only other link is a donation page (`donation_urls`: DonationAlerts, Other). The `modpackindex.com` and `mado-hosting.com` pages are third-party listings (Measured, search result).
- Licence: MIT (`mods.toml` `license="MIT License"`, Modrinth `license.id` MIT). Measured by reading and API.

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Modrinth version list, the 1.20.1 forge files; Measured, API read 2026-12-06):

- Version 1.2, file `m47_heart-1.2-forge-1.20.1.jar`, size 981663 bytes, published 2026-02-19T12:30:07Z, release type `release`, loaders `forge`, game versions `1.20.1`.
- sha512 `4d54ec667f5322430f9b5bf0b84e24540057054582f02b3824f1c42c0f21f37bdb8ac4a9af5642b268c3e4197caa80ff6e862e62039dedfe160ae82d5720266d`, sha1 `7201d8eced97338a9a95e5e929cc2393e07c6d9d`. Measured: the downloaded jar (in `cand/workshop-47-heart/`) gives the same sha512 and sha1 and the same size.
- Loader and Minecraft range as `mods.toml` reads (Measured by reading): Forge (`javafml`, `loaderVersion [47,)`), Minecraft `[1.20.1]`. No Fabric or Quilt file in the jar (no `fabric.mod.json`, no `quilt.mod.json`).
- Other 1.20.1 files (Modrinth): 1.1 (2026-02-17, 37 downloads), 1.0 (2026-02-15, 30 downloads). A 1.19.2 file 1.2 (2026-03-31) is also listed; not for 1.20.1.
- The `mods.toml` version field is `1.2`, matching the file name.

## 3. Downloads and future

- Downloads (Modrinth, read 2026-12-06): project total 377, followers 2. Per file: 1.2 (1.20.1) 221, 1.2 (1.19.2) 85, 1.1 37, 1.0 30 (Measured, API).
- CurseForge: not found, so no count (see Identity).
- Last release: 2026-03-31 (the 1.19.2 build of 1.2). Last 1.20.1 release: 2026-02-19 (Measured, API `updated` of the project 2026-03-31 and the version dates).
- Last commit: no public repository, so not applicable (`–`).
- Issues: no issue tracker linked (`issues_url` null). Open or recent issues: none can be read. Modrinth comments were not read.
- Direction stated by the author: none beyond the description. The body (RU and EN) lists the changes and says a resource pack can replace the heart texture (Claimed; the author's text). No roadmap.
- Activity: 2 followers and 377 downloads in about 10 months; a small, single-author project (Measured, API; the "8 months ago" of the page matches `updated` 2026-03-31).

## 4. Function

What it is for: a HUD replacement for the vanilla player health row. Claimed (Modrinth body and description): "a new player health overlay in the form of a heart, similar to the one in 'Workshop 47'"; "Original health display hidden"; "New hotbar"; "All elements above the hotbar shifted up by 5 pixels". Modrinth categories: adventure, game-mechanics, utility; additional: decoration.

What the source does (Measured by reading the classes; not run):

- `net.dem0.m47_heart.HideHealth` (Forge bus, `@Mod.EventBusSubscriber(value = Dist.CLIENT)`): on `RenderGuiOverlayEvent.Pre`, if the overlay is `VanillaGuiOverlay.PLAYER_HEALTH`, calls `setCanceled(true)`. So the vanilla heart row is not drawn. Nothing else is cancelled.
- `net.mcreator.m47_heart.client.screens.HealthOverlay` (`RenderGuiEvent.Pre`, priority HIGH, `Dist.CLIENT`): draws a heart frame (`m47_heart:textures/screens/heartframe.png`) and a heart (`m47_heart:textures/screens/heart.png`) at a fixed screen position, in survival and adventure only (the `GameType` check returns early otherwise). It keeps two smoothed values (`currentHealth` and `targetHealth`) that follow `Player.getHealth()` with a damage and regeneration animation (speeds 0.18, 0.35, 0.25; timers in `System.currentTimeMillis`). The fill is `currentHealth / Player.getMaxHealth()`, clamped to 0 to 1; the drawn height is derived from that fraction (the exact pixel mapping is inferred from the blit sizes 61 and 23; not decoded line by line). It also draws a second heart with a sine-based colour alpha from the animation time (a pulse; the branch condition was not decoded).
- `net.dem0.m47_heart.client.screens.HotbarOverlay` (`RenderGuiEvent.Pre`, priority HIGHEST, client): draws `m47_heart:textures/screens/hotbar_up.png` (a 181x13 texture) at a fixed position above the hotbar, after a game-mode check against creative, survival and adventure (the branch that draws it was not decoded). It does not cancel the vanilla hotbar (Measured: no cancel call in that class).
- `net.dem0.m47_heart.MoveStatsOverlay` (`RenderGuiOverlayEvent.Pre` and `Post`, client): for the vanilla overlays FOOD_LEVEL, AIR_LEVEL, ARMOR_LEVEL, EXPERIENCE_BAR and MOUNT_HEALTH, it pushes the pose and translates by -5 px on Y, then pops it in `Post`. This is the "shifted up by 5 pixels".
- `net.dem0.m47_heart.M47HeartMod` (`@Mod`, common): registers a `SimpleChannel` and a server-tick work queue (`queueServerWork`, `tick` on `ServerTickEvent`). Client effects come from the classes above only.

What it displays as a number: nothing. The jar's classes contain no call to a text or font method (`drawString`, `Font`, `Component` for a label) and no `Component` or number format string. Measured by reading (javap constant pool of the five mod classes). The only text in the jar is the `lang/en_us.json` (2 bytes, `{}`).

Heart rows and absorption: the vanilla row is hidden and replaced by a single heart graphic, so the stack does not grow with max health and no row is compressed or split (Measured by reading the cancel, and the one-heart draw). Absorption (the yellow hearts) is not drawn: the mod never calls `getAbsorptionAmount` (no `m_21230_` reference in the classes) and the vanilla row that would draw it is cancelled (Measured by reading; inference that nothing else draws it).

Hundreds and 1000+ HP: the heart is a fill of `health / maxHealth`, so the display stays one graphic for any max health (no row overflow, no clamp at 20 HP). The resolution is limited by the drawn height: with a 61 px fill, one pixel is roughly maxHealth/61 (about 19 HP per pixel at 1160 HP), so small changes are not visible (inference from the geometry). No number is shown at any value, so 1160 HP cannot be read as a number.

Where the description and the source disagree:
- "displays the player's health as in Workshop 47": a fill gauge in a heart shape; the source has no number.
- "New hotbar": the source draws one texture (`hotbar_up.png`) above the hotbar; the vanilla hotbar is not cancelled (not a hotbar replacement in the code).
- "Original health display hidden": true (PLAYER_HEALTH cancel).

What it does not or cannot do (Measured by reading): no number of any kind, no config (there is no config class and the `mods.toml` config block is empty), no option to turn the feature off, no absorption display, no change of max health or of any game value (it only reads `getHealth` and `getMaxHealth`), no server effect.

How it works (summary): Forge events only (`RenderGuiOverlayEvent.Pre` cancel, `RenderGuiEvent.Pre` draws, `RenderGuiOverlayEvent.Pre/Post` pose shift). No Mixin (see section 7).

Category: HUD health gauge (heart-shaped), with a small hotbar texture and a 5 px shift of four other HUD rows.

## 5. Defaults

- Default settings: none. No config file, no `ForgeConfigSpec`, no `defaultconfigs` key. The feature is on as soon as the jar is loaded on the client (Measured by reading: no condition in `HideHealth`; `HealthOverlay` only checks the game mode).
- Main feature on by default: yes (the heart and the cancel are unconditional in survival and adventure).
- Player choice: a resource pack can replace `m47_heart:textures/screens/heart.png` and `heartframe.png` (Claimed, Modrinth body; the textures are in the jar, Measured). No other switch.
- Key bindings: none. No `KeyMapping` reference in any class of the jar (Measured by reading). The key rule in `.claude/refs/notes.md` does not apply. No key is shipped.

## 6. Dependencies and side

- Required mods (mods.toml, Measured by reading): only `minecraft` `[1.20.1]` (mandatory) and Forge (`loaderVersion [47,)`). No other mod is required. Installed: Forge 47.4.28 (the pack's), in range. Minecraft: 1.20.1, in range.
- Bundled library: `META-INF/jarjar/mixinextras-forge-0.5.0.jar` (version range `[0.5.0,)`). It is a jar-in-jar, not a separate required mod. Many installed jars nest the same library (at least 40 of the 195 installed jars have a nested `mixinextras-forge` by name, from `unzip -l`; versions not compared).
- Side: client. Modrinth: `client_side: required`, `server_side: unsupported`, `environment: client_only` (API, Measured). From the jar: every event handler that draws or cancels is annotated `@Mod.EventBusSubscriber(value = Dist.CLIENT)` (Measured by reading). The `M47HeartMod` main class is common, so a dedicated server loads the jar, but it only registers a network channel and a tick queue (no visible effect, inference). Metafile: `side = "client"` per the rule for client-only mods (the decision is the researcher's; the shipped `mods.toml` does not set a side).

## 7. Conflicts with the installed mods

Mods with the same function (a HUD health display that replaces or shows the player's health), among the installed mods:
- No installed mod shows the player's health as a number on the HUD in a way the candidate would duplicate (not decided here; `no mod` profile).
- Installed mods that cancel or draw the same vanilla overlay: see the event scan below.

Mixin scan (`mixin_scan.py` on the jar, then `mixin_overlap.py` against `installed-mixins.tsv`):
- The jar has no `*.mixins.json` and no Mixin class (Measured: `unzip -l` and the scan). The scan returned 0 rows (`mixins.tsv`: header only).
- Overlap: `overlap.md` is empty. Hard conflicts (Redirect or ModifyConstant on the same call; Overwrite on a hooked method): 0.
- The index holds 195 installed jars (151 with Mixins, 11,274 rows), per `installed-mixins.tsv`. The candidate adds no Mixin row, so its overlap with them is 0 by construction (the scan reads the candidate, not the index against itself).

Event-level overlaps (not Mixin; scanned by string search in the installed jars, 195 jars, `RenderGuiOverlayEvent` and `PLAYER_HEALTH` in their classes; Measured by grep, then read by javap for the four jars that name `PLAYER_HEALTH`):
- `L_Enders_Cataclysm-3.31.jar` (Ender's Cataclysm, installed): `ClientEvent.onPreRenderHUD` cancels `RenderGuiOverlayEvent.Pre` for `PLAYER_HEALTH` and draws its own heart row (`EFFECT_HEART`) only while the player has the Abyssal Burn or Abyssal Curse effect. With this candidate, both cancel the vanilla row (the same event, no conflict in the cancel), and during those effects the two heart drawings can sit on the same HUD area (inference; not seen in game). Conditional, not always.
- `balm-forge-1.20.1-7.3.44.jar` (Balm, installed): reads `PLAYER_HEALTH` in its own GUI event bridge (`GuiDrawEvent`). It does not cancel; no conflict expected from the cancel (Measured by reading the method names; not decoded further).
- `PuzzlesLib-v8.1.36-1.20.1-Forge.jar` (Puzzles Lib, installed; a dependency of Overflowing Bars and others): exposes `RenderGuiElementEvents.PLAYER_HEALTH` before and after events. Whether a Before listener cancels by default was not decoded (not checked).
- `goety-2.5.61.1.jar` (Goety, installed): one class names `PLAYER_HEALTH` in a string or constant; the handler that uses it was not decoded (not checked).
- Other installed mods that subscribe to `RenderGuiOverlayEvent` (about 25 jars, for example Gnetum, Xaero's Minimap, Shoulder Surfing Reloaded, Immersive UI's `renderHotbar` hooks, Mowzie's Mobs, Platform, Touhou Little Maid, Superb Warfare, TACZ): they do not reference `PLAYER_HEALTH` by name (string search), so they do not cancel the player row. Their draw order against this candidate's `RenderGuiEvent.Pre` draw is not checked.
- Gnetum (`gnetum-2.5.1+1.20.1-forge.jar`): no reference to `PLAYER_HEALTH` (string search). Its GUI cache (the `ForgeGui` wrap in the Mixin index) is not read; this candidate does not touch `ForgeGui`, so no Mixin overlap. Interplay with the cache: not checked by reading the cache code.
- Immersive UI (`ImmersiveUI-FORGE-0.3.0.jar`, Mixins `renderHotbar`, `ModifyArg renderHotbar`): the candidate's `HotbarOverlay` draws above the hotbar on `RenderGuiEvent.Pre`; a visual overlap with Immersive UI's hotbar changes is possible (inference; not checked in game).
- Shoulder Surfing Reloaded (`HealthBarRendererMixin` in the index): a third-person health bar on the entity, not the HUD row. No overlap with the candidate's draw is expected (inference).
- The pose shift of `MoveStatsOverlay` (-5 px) applies to FOOD_LEVEL, AIR_LEVEL, ARMOR_LEVEL, EXPERIENCE_BAR and MOUNT_HEALTH. Installed mods that position the same rows (ImmediatelyFast `renderArmor|renderAir|renderFood` injects, Iron's Spells `renderExperienceBar`, Steam 'n' Rails `renderExperienceBar`) are not checked for the offset.
- Resource packs: `assets/minecraft/textures/gui/widgets.png` (22,377 bytes) is inside this jar, so the mod overrides the vanilla GUI sheet. It is a vanilla path that other mods and resource packs also ship. The content was not compared with the vanilla file (not available locally). Inference: a user resource pack normally overrides mod assets, so a pack with its own `widgets.png` would replace it, and this jar's copy would replace the vanilla one. The installed resource packs were not checked for this path.

Options the installed mods already ship that do the same: none read for this profile (the `no mod` profile does the checks of the config grep).

## 8. Issues

- No issue tracker (Modrinth `issues_url` null, no repository). No issue can be cited from a tracker.
- Negative points from the Modrinth page: none written by the author. The body lists only the changes and the resource pack option. Comments and reviews were not read (not reachable through the API used here).
- Heavy: none found by reading (the code has no loop, one draw per frame, and two `RenderSystem` state changes; inference that this is light).
- Bugs: none reported; not run in game.
- Compatibility: the event-level points above (Ender's Cataclysm conditional overlap; the widgets.png override).
- Conflicting: none by Mixin.
- Complicated: no config, no key, so no complication for the player beyond the resource pack option.
- Game balance: none (display only; no game value changed; the `getMaxHealth` read has no cap, so 1160 HP is read as a fraction, not clamped to 20).

## 9. Checks

`Func` ✓ (jar read, all five mod classes, javap; the number and the absorption checks by constant pool and bytecode) · `Future` ~ (Modrinth dates and counts only; no repository, no issue tracker, the author's direction stated only in the body) · `DL` MR (Modrinth read 2026-12-06; CurseForge not found by slug or search) · `Build` ✓ (Forge 1.20.1 in `mods.toml`, hash of the jar matches Modrinth sha512 and sha1, loads by reading; not run) · `Conf` ✓ (195 installed jars indexed; Mixin scan: 0 rows, 0 hard conflicts; event scan of `RenderGuiOverlayEvent` and `PLAYER_HEALTH` in the 195 jars: 4 jars name `PLAYER_HEALTH`, 1 of them (Ender's Cataclysm) cancels it on a condition).

## 10. Not checked

- CurseForge: no project found (slug 404, search); no CurseForge count.
- Repository activity: none exists. GitHub not queried.
- Modrinth comments and reviews: not read.
- In-game run: nothing was run (static reading only; the jar was not executed).
- The exact fill geometry of `HealthOverlay` (the mapping of the fraction to pixels) and the position of the heart on screen: inferred from the blit sizes, not decoded line by line.
- `widgets.png` content versus the vanilla file: not compared.
- The `addNetworkMessage` callers and the server-side effect of `M47HeartMod`: not decoded (no visible server effect found in the code read).
- Gnetum's GUI cache code, Immersive UI's and Embeddium's HUD code, Balm's bridge, Puzzles Lib's `PLAYER_HEALTH` cancel default, and Goety's `PLAYER_HEALTH` use: not decoded.
- Installed resource packs and the order of resource packs against this jar's `widgets.png`: not checked.
- Draw order of the other `RenderGuiOverlayEvent` subscribers against this candidate's draws: not checked.
