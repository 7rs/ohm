# Profile: CustomHealthHUD (C10, slug `customhealthhud`)

Topic: hp-display. Profiler output (facts only; no ranking). Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/` (jar in `cand/customhealthhud/`, extracted in `chud-x/customhealthhud-1.0/`, disassembly in `chud-overlay.txt` and `net_poh_customhealthhud_*.txt`).

Stopper: none. The jar loads on Forge 1.20.1 by its `mods.toml` (not run in a game).

Short answers to the brief:
- Does it print the player's health as a number? No. Its only number is the experience level. No health text is drawn anywhere (Measured by reading: `CustomHealthOverlay`, 3 overlays, and the only `String.valueOf` call is on the XP level).
- Hundreds and 1000+ HP: it draws one heart icon per 2 HP in one horizontal row with no cap and no wrap (Measured by reading). The row gets wider, not shorter. See Function.
- Compress or replace the rows: it replaces the vanilla hearts with its own single row; it does not compress them. Absorption is not a separate row; it only raises the icon count (Measured by reading).
- The server: the listing says required. The jar makes the channel required on both sides (inference, see Dependencies). The server does nothing with the HUD; it only relays the HUD config between players (Measured by reading).
- The version: the file name `customhealthhud-1.0.jar` and the `mods.toml` version `1.0` are the jar's own identity. The Modrinth version `1.3` is the release that holds this file (the SHA-1 matches the Modrinth file, Measured). Both are true: the release is 1.3, the jar says 1.0.

## 1. Identity

- Name: CustomHealthHUD. `mods.toml` displayName "Custom Health HUD", modId `customhealthhud`, authors "POH" (Measured by reading). Modrinth owner account "POHH" (one member, the owner; Measured, Modrinth API).
- Slug: `customhealthhud`. Kind: mod.
- Modrinth: https://modrinth.com/mod/customhealthhud (project id `K9yEi5IL`, Measured, Modrinth API).
- CurseForge: none found. The CurseForge page for the slug returned HTTP 404, and a web search of 2026-12-06 found no CurseForge project for the name (Measured, WebFetch and WebSearch). The CurseForge API was not read.
- Repository: none. Modrinth `source_url` is null (Measured, Modrinth API); no GitHub link in the listing or the jar.
- Official site: none listed. Wiki: none (`wiki_url` null). Issue tracker: none (`issues_url` null). Discord: https://discord.gg/REK6mNajKa (Claimed, Modrinth field).
- Licence: Modrinth and a third-party listing say Apache-2.0 (Claimed). The jar's `mods.toml` says `license="All Rights Reserved"` (Measured by reading), and the jar has no LICENSE file. The two statements conflict; the author's intent is not known (open question below).

## 2. Release

Newest file for 1.20.1 on Forge (Modrinth version list, the first entry):
- Version: `1.3` (Modrinth version id `cgcG9hIt`), type release, published 2026-01-14T08:57:52Z (Measured, Modrinth API).
- File: `customhealthhud-1.0.jar`, 37,226 bytes. SHA-1 `3c5dafae3d5fa4459738745366e2d1c8cc298dbe`, SHA-512 `f101b1eb4049579b72c7f4772d6af271e317e41ea2dcebf3e3c52f6a7fffa92e1da038dbc5c65ceae83359f6fd4265e54090776722e690358ac1079403333d60`. The downloaded jar's SHA-1 and SHA-512 prefix match the Modrinth hashes (Measured).
- Jar's own version: `mods.toml` `version="1.0"`, manifest `Implementation-Version: 1.0`, manifest timestamp 2026-01-14T05:48:34-0300 (Measured by reading). The Modrinth version number and the jar's internal version differ; the file is the same.
- Loader and Minecraft range in `mods.toml` (Measured by reading): `loaderVersion="[47,)"`, dependencies `forge` `[47,)` and `minecraft` `[1.20.1]`, both mandatory, side BOTH. `pack.mcmeta` `pack_format` 15. So it loads on Forge 47.4.28 and Minecraft 1.20.1 (inference from the metadata; not run).
- Older 1.20.1 Forge files on Modrinth (for the record): 1.2 beta (2025-08-03, `CustomHealthHud-1.2.jar`), 1.0.1 beta (2025-05-04), 1.0.0 alpha (2025-02-22).

## 3. Downloads and future

- Downloads: Modrinth project total 63,519 (API read 2026-12-06; the earlier candidate row said 63,515). Per version (Modrinth): 1.3 19,601; 1.2 10,437; 1.0.1 32,452; 1.0.0 1,028 (Measured, Modrinth API, 2026-12-06).
- CurseForge downloads: not available (no project).
- Last release: 1.3, 2026-01-14, 326 days before 2026-12-06. Project `updated` is the same date (Measured, Modrinth API).
- Release history: 1.0.0 alpha 2025-02-22, 1.0.1 beta 2025-05-04, 1.2 beta 2025-08-03, 1.3 release 2026-01-14 (Measured, Modrinth API).
- Last commit: none (no public repository), so Last Updated is `-` (Measured, no repository).
- Open and recent issues: no tracker is linked; none could be read. No reviews were read (the Modrinth API gives no comments).
- Author's direction: the listing says only "you can customize your HUD" (Claimed). A search snippet quoting the 1.2 Modrinth page claims hot reloading, config validation, presets and backups (Claimed, the 1.2 page was not read; the 1.3 jar has no such classes: 9 classes in total, see Function).
- Maintenance state (inference): one owner, 8 followers (Modrinth), no release since January, no repository. Low activity.

## 4. Function

What it is for: a HUD replacement for the player's health hearts, the experience bar and the experience level number, with a live config screen (`/hud`) (Measured by reading of the 9 classes; the listing's description is consistent).

What it does (Measured by reading, `CustomHealthOverlay`, `HudConfig`, `OverlayEvents`):
- Registers three Forge GUI overlays above all vanilla overlays with `RegisterGuiOverlaysEvent.registerAboveAll`: `custom_health`, `custom_exp_bar`, `custom_exp_number`. It does not use a Mixin.
- Cancels vanilla overlays with `RenderGuiOverlayEvent.Pre`: PLAYER_HEALTH unless `showVanillaPlayerHealth`; FOOD_LEVEL unless `showFood`; ARMOR_LEVEL unless `showArmor`; MOUNT_HEALTH unless `showMountHealth`; AIR_LEVEL unless `showAir`; HOTBAR unless `showHotbar`; EXPERIENCE_BAR always (no config check, so the vanilla XP bar is always cancelled).
- Custom health bar: count of icons = `max(ceil(maxHealth), absorption) / 2`. One row. Icon i is drawn at x = screenWidth/2 - (count x spacing)/2 + heartX + i x spacing, with spacing = `heartSpacing` x `heartScale` (int) and y constant (`heartY`). Each icon uses four `GuiGraphics.blit` calls from `minecraft:textures/gui/icons.png` (the vanilla heart sprites), inside the loop. The loop has no cap, no row wrap and no visibility test (the only `irem` is the odd-health half-heart test). Below 8 HP the row shakes (a sine/cosine offset), as vanilla does at low health.
- Number: none for health. The XP number (`String.valueOf` of the player's experience level, Mojang field mapping inferred from the config label "Experience Number") is drawn with `Font.drawInBatch` at `expNumberX/Y` and `expNumberScale`.
- Experience bar: a 182 px bar (the vanilla width) at `expBarX/Y`, colours from config.
- Hidden in creative and spectator (the overlay returns when the game mode is CREATIVE or SPECTATOR; Measured by reading).

What it does not do (Measured by reading):
- It does not print the health as text, as a fraction or as an abbreviation. It has no number option for health.
- It does not compress or wrap the hearts. With the default `heartSpacing` 13 and `heartScale` 1.0, the row is 13 GUI px per 2 HP. Examples at default spacing (inference from the formula; not run): 180 HP is 90 icons, 1170 GUI px; 1160 HP is 580 icons, 7540 GUI px. The row is centred and has no clipping, so on a 1920x1080 screen the ends run off the edges: at GUI scale 3 (640 GUI px wide) about 49 icons fit, about 98 HP; at GUI scale 2 (960 GUI px) about 73 icons, about 147 HP. Outside that window the current health fill can be off-screen.
- Cost (inference, not measured): one loop iteration per 2 HP with four blits. At 1160 HP that is 580 iterations and about 2,300 blits per frame; at the 1,000,000 max health AttributeFix allows, 500,000 iterations and about 2,000,000 blits per frame. No cap exists in the code.
- It does not draw mob or entity health, nametags or boss bars (the classes do not hook them).
- It does not touch Forge's `BossHealthOverlay` or the Gui heart text.
- It has no Mixin (`customhealthhud.mixins.json` lists zero mixins, and no class is in the `mixin` package), so it changes nothing by bytecode patching.
- Text is hard-coded English (no `assets/*/lang` file in the jar; Measured).

Server side (Measured by reading):
- `NetworkHandler` registers the channel `customhealthhud:main`, protocol version "1", on both sides.
- `HudConfigPacket` (client to server): the server's handler takes the sender and broadcasts a `SyncHudConfigPacket` to all players. It does not check the sender's permission level or validate the values.
- `SyncHudConfigPacket` (server to client): on each client, `HudConfig.copyFrom` and `save()` overwrite that player's `config/customhud.json`. So one player's saved layout becomes every player's layout on that server.
- The `/hud` command is a client command (`RegisterClientCommandsEvent`), with `requires(hasPermission(2))` evaluated on the client; it opens `HudConfigScreen`. The screen sends `HudConfigPacket` (`HudConfigScreen` calls `NetworkHandler.sendToServer` with a `HudConfigPacket`; which button is not traced).

How it works in one line: a client overlay that draws vanilla heart sprites in one row, configured by a JSON file, with a server relay for the layout.

Category: HUD replacement (health bar and XP bar); not a health display in the number sense.

Where description and source disagree:
- The listing: "Custom Health Bar: Replace the vanilla hearts with a fully customizable version" and "Scale Options: resize hearts"; the source agrees on replacement and on scale and spacing, but not on any compression: the spacing is the only layout control and it does not wrap.
- The listing: "Toggle visibility of ... Vanilla Health Bar (independent control)"; agreed (`showVanillaPlayerHealth`, default off).
- The listing: "Drag and drop elements"; the screen has a `dragElement` field and X/Y fields (Measured by reading). Not run.
- The listing: "Live Preview" and "Two Tabs: Tools and Colors"; the screen has the "Tools" and "Colors" labels (Measured by reading). Not run.
- The 1.2 page quoted by a search snippet (Claimed): "real-time JSON configuration" and config `config/customhealthhud.json`. This 1.3 jar reads `config/customhud.json` (Measured). The snippet's file name does not match this jar.
- The listing says `/hud` requires OP; the check is a client-side `requires` (Measured). The server accepts the packet from any client (Measured).

## 5. Defaults

Config file: `config/customhud.json` (path `<game dir>/config/customhud.json`, Measured by reading `HudConfig`). It is created at the first start (`mkdirs` plus `save` on first use). Nothing is shipped in the pack (no file in `modpacks/ohm/config/`, Measured).

Defaults (Measured by reading `HudConfig.<init>`):
- `showPlayerHealth` true (the custom health bar is on).
- `showVanillaPlayerHealth` false (vanilla hearts hidden).
- `heartX` 0, `heartY` -39, `heartScale` 1.0, `heartSpacing` 13.
- `showHotbar`, `showExpBar`, `showExpNumber`, `showFood`, `showArmor`, `showMountHealth`, `showAir` all true.
- `expBarX` 0, `expBarY` -29, `expNumberX` 0, `expNumberY` -31, `expNumberScale` 1.0.
- Colours: heart 255/255/255, hotbar 255/255/255, exp bar 130/217/130, exp number 128/255/128.
- Range of `heartSpacing` and `heartScale` in the screen: not read.

So the main feature (the custom health row) is on by default and the vanilla hearts are off by default. A player who installs it sees a 13 px-per-2-HP row in place of the hearts from the first launch.

Keys and key bindings (Measured): no `KeyMapping` or `registerKeyBinding` in the jar. The only entry point is the `/hud` command. Nothing for the key rule in `.claude/refs/notes.md`.

## 6. Dependencies and side

- Required mods (from `mods.toml`, Measured): `forge` `[47,)` and `minecraft` `[1.20.1]`. Both are satisfied by the pack (Forge 47.4.28, Minecraft 1.20.1 in `pack.toml`).
- No other required mod. No optional mod. No library bundled (no JarJar). Its code uses `com.google.gson`, which Minecraft ships (inference).
- Installed: no mod with the `customhealthhud` id (Measured against `installed/`: no jar with it).
- Side: BOTH. The Modrinth environment is `client_and_server`, with `client_side` and `server_side` both `required` (Measured, Modrinth API). The jar has client-only classes (`Dist.CLIENT` overlay, command, screen) and a common network channel.
- Server required: the channel's two version predicates are `"1".equals(...)` on both sides (Measured by reading `NetworkHandler`). Forge passes `NetworkRegistry.ABSENT` to such a predicate when the other side has no channel. A predicate that does not accept `ABSENT` makes the connection fail, so the mod is required on both sides to join (inference from the Forge API semantics; the Forge Javadoc search and `acceptMissingOr` are the basis; not run in game).
- What the server does with the mod: only the config relay (above). It draws nothing and has no HUD code path. So the answer to "does the server need it for anything": for the handshake yes (inference), for a feature no (Measured).
- Pack consequence (inference): because the server gate applies, packwiz should mark it `side = "both"` (the Modrinth environment says both, and the jar requires both sides). If the pack does install it, it must be installed on the server too.

## 7. Conflicts with the installed mods

Same function (installed mods that show health): none shows the player's health as a number (`.claude/refs/comparisons/hp-display/candidates.md`, pre-read). The installed mods that touch the health or HUD draw path are listed in the pre-read; none is a replacement of the same element. Named only from class names in the pre-read, not read here: Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`), Superb Warfare, Iron's Spells, Gravestone, Immersive Aircraft, L2 Hostility, Doggy Talents.

Mixin scan (Measured):
- The candidate has zero Mixin rows (`mixin_scan.py` on the jar: 0 rows; the jar has no Mixin classes).
- `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`: 0 overlapping rows. The index holds 195 installed jars; 151 of them have Mixin rows (11,274 rows); the other 44 have none. Hard conflicts (Redirect, ModifyConstant, Overwrite on a hooked method): 0 of 0. No hard conflict with the installed mods.
- Output: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/chud-overlap.md` (empty result), `chud-mixins.tsv` (the candidate's rows: none).

Event-level interplay (not a Mixin conflict; not run): this mod cancels vanilla overlays through Forge events. Installed mods that hook the same vanilla draws are:
- ImmediatelyFast: `ForgeGui` injects `renderArmor|renderAir|renderFood|renderTitle|renderHealthMount` (Measured, installed index). The cancelled vanilla armor, air, food and mount draws would be skipped. Whether ImmediatelyFast batches them or relies on them is not checked.
- Immersive UI: `ForgeGui.render` inject, `Gui.renderHotbar` inject (Measured, installed index).
- Gnetum: a `ForgeGuiMixin` that wraps the `RenderGuiOverlayEvent` Pre/Post posts in a `WrapOperation` (Measured by reading `gnetum-2.5.1+1.20.1-forge.jar`, class `ForgeGuiMixin`). Gnetum spreads HUD updates over frames. The cancelled overlays and the new `custom_*` overlays are not checked against its frame distribution (not run).
- Iron's Spells, VanillaBackport, Steam 'n' Rails: `Gui.renderExperienceBar` injects (Measured, index). This mod cancels the vanilla XP bar always. A mod that draws on that method may be hidden; not checked.
- Doggy Talents: `ForgeGui.renderHealthMount` inject (Measured, index); this mod cancels MOUNT_HEALTH only when `showMountHealth` is false (default true, so not cancelled by default).
- BetterF3, Embeddium, Oculus, Travelers' Titles: `ForgeGui.renderHUDText|render`; this mod does not cancel those overlays.
- Boss bars: none of this mod's code touches `BossHealthOverlay`.

Options that the installed mods already ship and that bear on this topic: none that shows player health as a number (`.claude/refs/comparisons/hp-display/candidates.md`, "No mod").

## 8. Issues

No tracker, no reviews could be read. Findings from the jar and the listing:
- Heavy: the health row has no cap, so its cost grows with max health (Measured by reading the loop; cost inference). Relevant at the pack's 180 to 1160 HP and at AttributeFix's 1,000,000 (inference).
- Complicated / unreadable at high max health: the row runs off screen at about 100 HP at GUI scale 3, and at about 147 HP at GUI scale 2 with default spacing (inference from the formula; not run). It does not solve the problem named in `.claude/refs/issues.md:490`; it changes the row shape only.
- Conflicting: the server gate (both sides required, inference). Vanilla overlays it cancels can hide what other installed HUD mods draw in those places (event-level, not run).
- Compatibility: the server relay means one player's layout is written to every player's `config/customhud.json` on that server (Measured). A player who does not want that cannot opt out with the config (no option found).
- Bugs (from the code, not from the tracker): `HudConfigPacket` is accepted from any client; the server does not check the sender's op level (Measured). No validation of the values (Measured by reading `HudConfigPacket.handle`).
- Licence: `mods.toml` "All Rights Reserved" vs Modrinth Apache-2.0 (Measured vs Claimed). Open question for the researcher and the user.
- Game balance: none (a HUD mod).
- Not an issue in the listing: none listed.

## 9. Checks

`Func` ✓ (9 classes read by bytecode; overlays, cancels, config and channel verified; not run in game) · `Future` ~ (Modrinth dates only, no repository, no tracker) · `DL` MR (CurseForge: not found) · `Build` ✓ (jar read, `mods.toml`, hash match) · `Conf` ✓ (0 Mixin rows against 195 installed jars, 151 with Mixin rows; event-level overlap ~, not run).

## 10. Not checked

- Nothing was run: no game, no first launch, no server handshake. The Forge join behaviour (ABSENT predicate) is inferred from the Forge API.
- CurseForge: no project found; no file list, no downloads.
- Repository and tracker: none exists, so no commit, issue or review was read.
- The Modrinth comments and reviews: not in the API.
- The slider ranges of `heartSpacing` and `heartScale` in the config screen; the floor of the spacing.
- The XP number's Mojang field name: inferred from the config label, not from a mapping file.
- The four blits per heart: their branches were not traced, so the exact draws per icon are not known.
- Gnetum's frame distribution and cache with these overlays; ImmediatelyFast's batching of the cancelled draws; Iron's Spells on the XP bar.
- The 1.2 jar and the 1.0.x jars were not read (the 1.2 page's config name is a search snippet only).
- Licence: the author's intent behind the two statements is not known.

Open questions for the researcher and the user: (1) which licence applies (Modrinth Apache-2.0 or `mods.toml` All Rights Reserved), and whether a pack that ships the jar in an `.mrpack` is allowed; (2) whether a server-side install is acceptable given that every player's HUD layout is overwritten by the layout of whoever saves it last.
