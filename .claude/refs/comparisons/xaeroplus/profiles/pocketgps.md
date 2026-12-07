# PocketGPS: profile (Steps 2 and 3)

Topic: `xaeroplus`. Slug: `pocketgps`. Profiled 2026-12-07. Facts only: no ranking, no comparison with other candidates.

Stopper: none. The file `pocketgps-forge-1.20.1-1.1.6.jar` is a Forge build for Minecraft 1.20.1 (`META-INF/mods.toml` read in the jar) and loads on Forge 47.4.28 (its range `[46,)` and `[46.0.1,)` contain 47.4.28, its Minecraft range `[1.20, 1.21.2)` contains 1.20.1). Load is not tested in the game (Not checked).

Work folder: `/tmp/claude-0/s/790037643710/scratchpad/xaeroplus/pocketgps/` (jar, shallow clone, unpacked jar, Mixin scan output).

Labels: **Measured** (a tool returned it: API, hash, count), **Measured by reading** (jar or source read), **Claimed** (listing, README, issue text), **inference**.

---

## 1. Identity

- Name: PocketGPS (`pocketgps`), mod id `pocketgps`, author IanAnderson (`mods.toml`). Measured by reading.
- Kind: mod (Forge, Fabric and NeoForge sources in one repository; the Forge jar is the one profiled).
- Modrinth: https://modrinth.com/mod/pocketgps (project id `4VaCQHUg`). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/pocketgps (project id 1083914 in `gradle.properties`). Measured (page read through WebFetch).
- Repository: https://github.com/lanAnderson/PocketGPS (default branch `1.20.1`, MIT). Measured (`git clone --depth 1`, read locally). The issue tracker link in `mods.toml` is https://github.com/IanMods/PocketGPS/issues, which is the old name of the same tracker (GitHub redirects it; issue #26 page showed `IanMods/PocketGPS`). Measured by reading and WebFetch.
- Official site: none listed (CurseForge "Website: Not listed"). Wiki: none (Modrinth `wiki_url` null). Claimed.
- Modrinth categories: adventure, game-mechanics, utility. Measured.

## 2. Release

Newest file for 1.20.1 Forge (Modrinth API, `loaders=["forge"]`, `game_versions=["1.20.1"]`):

- Version: `1.20.1-1.1.6` (`mod_version` 1.1.6), release type `release`.
- File: `pocketgps-forge-1.20.1-1.1.6.jar`, 161,953 bytes.
- Date: 2025-11-28 05:25 UTC (Modrinth `date_published`). CurseForge shows the same date (Nov 28, 2025).
- SHA-1: `842ae22ec112e319c53ce6253b04289b0376a7a0`, SHA-512 `97a896940e62c04bb5d92f09f44d7645bdc3008bf20b3c7b4b7ad00004a0becf0793ab1a06dd7ae8856ec11a46f07623e4249016e84258cff943056f59c8d38c`. Measured (the SHA-1 is of the downloaded file; the SHA-512 from the API matches its first characters as the API returned it; the full SHA-512 of the download was not recomputed).
- Changelog of this file: "Updated to the latest version of Forge and Fabric" (1.1.6, 2025-11-27). Claimed (`CHANGELOG.md`, Measured in the clone).
- Previous 1.20.1 Forge files: 1.1.5 (2025-01-24), 1.1.4 (2025-01-15), 1.1.3 (2025-01-15). Measured.
- Loader in `mods.toml`: `modLoader = "javafml"`, `loaderVersion = "[46,)"`. Only `META-INF/mods.toml` is in the jar, no `neoforge.mods.toml`. Measured by reading. Modrinth lists the file as `forge` and `neoforge` (Measured): the NeoForge tag is the listing's claim, the jar itself is a Forge build.
- Minecraft range in `mods.toml`: `[1.20, 1.21.2)`. Forge range: `[46.0.1,)` (mandatory). Measured by reading.
- Environment (Modrinth version): `client_and_server`. Modrinth project: `client_side` required, `server_side` required. Measured.
- The jar has no mixin class and no Architectury runtime reference: the `architectury_inject_...` folder holds one compiled `PlatformMethods` class, so Architectury is not needed at runtime (Measured by reading: no `dev/architectury` reference in any class).

## 3. Downloads and future

- Downloads, Modrinth: 16,435 (project API, read 2026-12-07). Version `1.1.6`: 785. Measured.
- Downloads, CurseForge: 62,520 (page, read 2026-12-07 through WebFetch, shown as 62.5K). Measured (WebFetch summary, not an API value).
- Last release: 1.1.6, 2025-11-28 (Modrinth and CurseForge). Measured. No later release on either site, nor on any branch of the clone (the clone's tag list ends at `1.1.6`; tags `1.20.1` and `1.1.6` exist). Measured.
- Last commit on the default branch `1.20.1`: `b0ec7371cf7582f3408f2f2185149a8839f3192f`, 2025-11-27 22:25 (-0700), message `## [1.1.6] - 2025-11-27`. Measured (clone). The Modrinth project `updated` is 2025-11-28. The clone is shallow, so the commit count is not known (the WebFetch page said 96 commits on the 1.20.1 branch, Claimed).
- Last update on Modrinth: 2025-11-28. Roughly 1 year and 9 months without a release or commit at 2026-12-07 (inference from the dates).
- Open issues: 7 (the tracker shows "Open 7 (7)"). Closed issues were not read (the closed tab was not expanded; the GitHub API was refused: HTTP 403 "access not enabled for this session"). Measured (WebFetch).
  - #26 "Cannot Boot world with PocketGPS and Xaero" (opened 2026-05-01, label `bug`, no reply). Reporter on NeoForge 21.1.227, Minecraft 1.21.1, PocketGPS 1.0.6: `NoClassDefFoundError` for `xaero/common/settings/ModOptions` in `CurrentMinimap.displayMinimap`. See section 8.
  - #25 "16 x 16 flat image version?" (2026-03-30).
  - #24 "Update PocketGPS to 1.1.6 on 1.21.1 please" (2026-02-09). A request for the 1.21.1 build.
  - #22 Fabric Loader version requirement error, PocketGPS 1.0.6 (2025-11-23). Fabric build.
  - #20 "add optional support for blocking xaeros waypoints" (2025-03-15). A request.
  - #18 "[BUG] Mod causes craftable items to not show in inventory" (2025-02-26). Fabric 1.21.1, no reply.
  - #9 "Suggestion: Higher Tier of the GPS item that bypasses reducedDebugInfo" (2024-11-18). A suggestion.
- Recent direction stated by the author: none found. The README has no roadmap. The CHANGELOG only shows the 1.1.6 line. The 1.20.1 build was updated to the current Forge and Fabric and then not touched (Claimed and Measured).
- Maintainer activity: no reply to any open issue (the issue pages show no comments). Measured (WebFetch of #18 and #26; #9, #20, #22, #24, #25 not opened).

## 4. Function

Purpose (README, Claimed; `mods.toml` description the same): "makes the common minimap mods only display if the PocketGPS item is in the players inventory or Curios/Trinkets/Accessories slot. Useful if you want to limit minimap usage in the early game." Modrinth categories: adventure, game-mechanics, utility.

What the code does (Measured by reading the 1.20.1 source, tag `1.1.6`):

- Adds one item, `pocketgps:gps` (the `BasicGps` class; `stacksTo(1)`). Its recipe is one shaped recipe in the jar (`data/pocketgps/recipes/gps.json`), see section 5.
- On each client player tick (`TickEvent.PlayerTickEvent`, side CLIENT, phase END), and on login and respawn, `PocketGpsClient.cachePlayerState` looks for the GPS in this order: main hand, offhand, the player's inventory container (`Inventory.getContainerSize()` slots, which in vanilla includes the armour and offhand slots, inference), then Accessories, Curios, Trinkets (only when those mods are loaded). The first GPS found is the active one.
- A GPS counts as valid when its toggle is on (`TOGGLE_GPS` NBT boolean). If `need_power` is true, it also needs energy above 0. Default `need_power` is `false`. Measured by reading.
- With no valid GPS, the mod adds the status effect of Xaero's Minimap `xaero.common.effect.Effects.NO_MINIMAP` to the local player, and, when `xaeroworldmap` is loaded, `xaero.map.effects.Effects.NO_WORLD_MAP`. With a valid GPS, it removes those two effects. The effects are applied with `addEffect` / `removeEffect` on the client's player object (Measured by reading `MinimapEffect`, `WorldMapEffect`, `CurrentMinimap.displayMinimap` / `removeMinimap`).
- The effect instance is `duration -1`, amplifier 0, not visible, not ambient (Measured by reading). The effect is client-side state. Whether the server knows it was not checked (Not checked: no packet search in this run).
- Right-click on the GPS in hand toggles it (`BaseGps.use` calls `ItemUtil.toggleGps` on the client). Crafting sets the toggle on (`onCraftedBy`). Measured by reading.
- Also: JourneyMap (`UIManager.setMiniMapEnabled`) and FTB Chunks (`FTBChunksClientConfig.MINIMAP_ENABLED`) are switched in code when they are the only minimap loaded. Neither is installed in ohm. Measured by reading.
- Power (only used when `need_power` is true, otherwise only the energy counter moves): the item drains its own stored energy (`BaseChargeableGps.inventoryTick`) while the player moves and the toggle is on: `gps_energy_cost` 2 per tick, halved when crouching and multiplied by 1.5 when sprinting. Measured by reading. The jar has no charger block and no charging recipe (Measured: the jar's registry holds one item and one recipe; charging through `receiveEnergy` exists in the item code only). Charging path not traced further (Not checked).
- Curios: when Curios is loaded, the mod registers its item as a curio (`CuriosApi.registerCurio`) in the data slot `pocketgps:gps_slot` (`data/pocketgps/curios/slots/gps_slot.json`). Measured by reading. Curios is installed (5.14.1+1.20.1) and the classes used are present in its jar (`CuriosApi`, `SlotContext`, `SlotResult`, `ICurioItem`, `ICuriosHelper`: Measured). The method signatures were not compared (Not checked).

What it does not do (Measured by reading the source and the jar, unless labelled):

- It does not hide Xaero's waypoints or the radar. No code refers to `NO_WAYPOINTS`, `NO_RADAR` or `NO_CAVE_MAPS`, and no source file mentions a waypoint (grep of the tree). The author's issue #20 asks for this option, so it is not in the mod (Claimed by the issue).
- It does not hide the Xaero's World Map pins, the minimap's waypoints or the mini-map's HUD other than the minimap, by the effect it uses. Hiding the World Map is by its own `NO_WORLD_MAP` effect, so the World Map is hidden too (see discrepancies).
- It does not block a map key or a menu. It adds no key binding (see section 5).
- It does not add a mixin (see section 7).
- It does not change server gameplay: no block, entity or recipe other than its own item. Measured by reading (`PocketGps`, `CommonRegistration`, `BaseGps`).
- It does not affect a map on the server (Xaero's Map Server Utils, Xaero's Multiplayer+, server waypoints): not checked.

How it works, in short: a client-side tick reads the player's inventory, and the mod turns the Xaero effects on and off. The Xaero's Minimap and World Map read those effects when they render (Measured by reading: `xaero/hud/minimap/module/MinimapRenderer.class`, `xaero/hud/minimap/controls/key/function/ToggleMapFunction.class` and `xaero/map/gui/GuiMap.class` refer to the effects of the installed jars). The render path itself was not read (Not checked).

Category: client-side gating of two installed Xaero mods, with a server-side item and its recipe. No new content beyond the item.

Where the description and the source disagree:

1. Scope. Listing and README: "minimap mods" with Xaero's Minimap, FTB Chunks and JourneyMap. Code: also Xaero's World Map (`NO_WORLD_MAP` when `xaeroworldmap` is loaded). The World Map is hidden with the minimap. Measured by reading.
2. Carry places. Listing: "inventory or Curios/Trinkets/Accessories slot". Code: also the main hand and the offhand, and the whole player inventory container (armour and offhand slots included, inference). Measured by reading.
3. Charge. Listing: "optional charge". Code: default `need_power = false`, so no charge is needed and the stored energy does not gate the map by default (Measured by reading of `isValidGPS`). With it true, a crafted GPS starts without energy (`NBTUtil.getInt` returns 0 when the tag is missing; inference), so the map stays off until the item is charged.
4. Loaders. Modrinth lists `forge` and `neoforge` on the same file. The jar is a Forge build only (Measured by reading).
5. Dependencies. CurseForge lists "Forge Config API Port" as a required dependency (Claimed, WebFetch). The jar's `mods.toml` lists only `forge` and `minecraft` (Measured by reading), and no class of the jar refers to a Forge Config API package (grep `fuzs` and `forgeconfigapiport`: no match). The Forge config API used is Forge's own (`ForgeConfigSpec`, Measured). Inference: the CurseForge relation is not needed by this file. The Modrinth version lists five optional dependencies (section 6).
6. Issue tracker. `mods.toml` points to the old `IanMods` repository (see section 1).

## 5. Defaults

Config file (Measured by reading `PocketGpsConfig`, Forge COMMON type, registered as `pocketgps-common.toml`; keys under `[PocketGps.Power]`, inference from the builder path):

| Key | Default | Meaning (Measured by reading) |
| --- | --- | --- |
| `energy_unit` | `FE` | Display unit of the energy |
| `need_power` | `false` | When true, the GPS must have energy above 0 for the minimap to show |
| `gps_capacity` | `40000` | Capacity of the energy (only with power) |
| `gps_max_input` | `128` | Charging input (only with power) |
| `gps_max_output` | `128` | Output (only with power) |
| `gps_energy_cost` | `2` | Energy per tick while moving with the toggle on |

- Main feature on by default: yes. With the default `need_power = false`, the minimap and World Map of Xaero are hidden until a GPS is in a carried place and its toggle is on (the toggle is on at craft). Measured by reading (the code path) and inference for the in-game result (not run).
- Fresh player with no GPS: maps off. Craft the GPS: maps on while it is carried and on. Measured by reading the logic; not run.
- The pack ships no PocketGPS config (`modpacks/ohm/config/` has no `pocketgps*` file; `modpacks/ohm/mods/` has no `pocketgps` metafile yet). Measured by listing. Forge creates `config/pocketgps-common.toml` with the defaults on first launch. The mod writes it into `config/` (COMMON type), so a shipped copy would have to go into `config/` and not `extra/config/` (`CLAUDE.md`, Rules).
- Keys: none. The jar has no `KeyMapping` (Measured: no class refers to `KeyMapping` or `net.minecraft.client.KeyMapping`). The GPS toggle is the item's right click, not a key. Key rule of 2026-11-27 (`.claude/refs/notes.md` line 11, `.claude/refs/settings.md` lines 50 to 53): nothing to check, nothing to add to `keybindings.txt`.
- Recipe (Measured by reading `data/pocketgps/recipes/gps.json`, shaped, category equipment):

  ```
  c i i      c = minecraft:lightning_rod
  i m i      i = forge:ingots/iron (6 of them in the pattern)
  i d i      m = minecraft:map
             d = forge:gems/diamond (1)
  ```

  Ingredients: 1 lightning rod, 6 iron ingots, 1 map, 1 diamond. The lightning rod's own recipe was not read (Not checked).

## 6. Dependencies and side

Required (the jar, `mods.toml`, Measured by reading):

- `forge` `[46.0.1,)`, mandatory. Installed: Forge 47.4.28. In range: yes.
- `minecraft` `[1.20, 1.21.2)`, mandatory. Installed: 1.20.1. In range: yes.

Optional (the jar has no entry; the Modrinth version lists these as optional, Measured by API):

| Mod | Project id | Installed in ohm | Used by the code |
| --- | --- | --- | --- |
| Xaero's Minimap | `1bokaNcj` (slug `xaeros-minimap`) | yes, 26.6.0 (`xaerominimap`) | effect `NO_MINIMAP` |
| Xaero's World Map | (not in the Modrinth list, the code uses `xaeroworldmap`) | yes, 1.47.0 (`xaeroworldmap`) | effect `NO_WORLD_MAP` |
| Curios API | `vvuO3ImH` | yes, 5.14.1+1.20.1 (`curios`) | GPS as a curio in `gps_slot` |
| Accessories | `jtmvUHXj` | no | GPS as an accessory |
| JourneyMap | `lfHFW1mp` | no | minimap switch |
| Xaero's Minimap (Fair-Play) | `JkSi2Fzx` | no | minimap id `xaerominimapfair` |

- Trinkets, FTB Chunks: named by CurseForge and in the code, not installed.
- The Xaero's World Map entry is not in the Modrinth version list (the list has five optional entries): it is read from the code (`PocketGps.init`, mod id `xaeroworldmap`, which matches the installed World Map's `mods.toml` `modId = "xaeroworldmap"`, Measured).
- CurseForge "Forge Config API Port", required (Claimed on the page): not in the jar (section 4, item 5), not installed in ohm.
- Libraries: none beyond Forge (inference from the jar: no other package is referenced; Architectury is compiled in, see section 2).

Side (Measured by reading `mods.toml`): the mod has no `side` field, so it is loaded on both the client and the dedicated server. The item, the recipe, the Curios slot and the common config are registered on both sides. Client-only: the effect switching (`PocketGpsClient`, the `Dist`-less tick handler runs only on the client side; `TickEvent.PlayerTickEvent` checks `LogicalSide.CLIENT`), and the item toggle. Server need: the item and recipe exist on a server only with the mod there (inference). Modrinth lists `client_and_server` (Measured). Set the metafile to `side = "both"`, which is what `packwiz` writes for a `both` file (`CLAUDE.md`, Mod Addition, Side).

## 7. Conflicts with the installed mods

Same function or overlap (installed mods):

- Xaero's Minimap 26.6.0 and Xaero's World Map 1.47.0: PocketGPS does not add a feature to them. It switches the status effects that they read (`NO_MINIMAP` and `NO_WORLD_MAP`). Their own options for these effects were not read (Not checked). Xaero's Minimap also has `NO_RADAR`, `NO_WAYPOINTS` and `NO_CAVE_MAPS` effects (Measured: class names of `xaero/common/effect/Effects` and `xaero/map/effects/Effects`). PocketGPS uses none of these other effects. So with PocketGPS the radar, the waypoints and the cave maps are not hidden by it.
- No other installed mod gates a map on an item. Installed: Waystones, Cloth Config, Kotlin for Forge, YACL, Curios. Waystones has its own Xaero compatibility addon (`xaeros-minimap-world-map-waystones-compatibility-forge`) which is not installed (see the other profile for it; not checked here).
- Pack shipped settings for Xaero: `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (size, opacity; see `.claude/refs/settings.md` lines 147 to 160) and `xaerohud.txt`. Neither holds an effect or a gate; the pack ships no Xaero effect setting (Measured by reading `.claude/refs/settings.md`). The World Map's settings were not touched there.
- "No mod" (for the researcher): with no mod, the pack has no item gate, and the maps of Xaero's are always on in the pack; the pack ships no option that gates them (Measured by reading the pack's Xaero settings listed above). Vanilla has no minimap; the Xaero's options were not searched beyond that.

Mixin scan (`mixin_scan.py` on the jar, then `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`):

- The jar's `pocketgps.mixins.json` lists no class (`"mixins": []`, `"client": []`, `required: true`) (Measured by reading the jar). The scan found 0 rows from 0 jars.
- Result: 0 hard conflicts, 0 shared methods. The overlap output holds no candidate row.
- Index: 11,274 rows from 151 jars (the index built for this topic, `scan.log`: "11274 rows from 151 jars"), the Mixin jars of the 196 installed jars. The scan compares names as written, so the hooks of the installed Xaero's jars (not hooked by PocketGPS) were not compared by name beyond the effects above.
- Hard conflict rule: none found. Hooks on Xaero's `GuiMap` by the installed Combined Arms, Create and Jtrans (from the brief) do not meet this jar, which has no Mixin.

Recipe and pack:

- The recipe uses vanilla items and two Forge tags (`forge:ingots/iron`, `forge:gems/diamond`). Almost Unified is installed and changes item tags (`.claude/refs/notes.md` lines 126 and 137). If it changes the content of `forge:ingots/iron` or `forge:gems/diamond`, the recipe takes the same items as before (inference: the recipe reads tags, not items). Not checked in the game.
- The recipe id `pocketgps:gps` is not in the pack (`modpacks/ohm` has no datapack and no recipe file with that id: Measured by grep of `pocketgps` in the pack, no match).
- No recipe rule of `.claude/refs/notes.md` names this item (grep for `lightning`, `diamond` and `pocketgps` in `notes.md`: no PocketGPS entry).

Installed mods that a player would notice next to it: none from the jar. Keys: none.

## 8. Issues

Negative points from the issue tracker and the listing, grouped by the headings of this profile. Issues of other builds are marked as such.

- Compatibility:
  - #26 (open, `bug`, 2026-05-01, no reply): "Cannot Boot world with PocketGPS and Xaero". Report is for PocketGPS 1.0.6 on NeoForge 21.1.227 and Minecraft 1.21.1. Crash: `NoClassDefFoundError` for `xaero/common/settings/ModOptions` in `CurrentMinimap.displayMinimap`. Checked against this build: the 1.1.6 jar does not refer to `xaero/common/settings/ModOptions` (grep: no match), and installed Xaero's Minimap 26.6.0 has no such class (`unzip -l`: 0 matches). So the reported crash does not apply to the 1.1.6 jar on the installed Xaero's, by reading (inference on the runtime). The report is not reproduced on 1.20.1 Forge (Not checked).
  - #24 (open, 2026-02-09): request to update to the 1.21.1 build. Not a 1.20.1 issue.
  - #22 (open, 2025-11-23): Fabric Loader range error on PocketGPS 1.0.6. Fabric build, not this jar.
- Conflicting:
  - #20 (open, 2025-03-15): request to block Xaero's waypoints as an option. Shows that PocketGPS does not hide them now (Claimed by the issue and Measured by reading).
- Bugs:
  - #18 (open, `bug`, 2025-02-26): craftable items not shown in the inventory, Fabric 1.21.1, no other mods named, no reply. Not this build (Measured from the page).
- Heavy: none reported. Not checked (no performance data).
- Complicated: none reported. Inference: the GPS works through the Xaero's effects, a server-side item, and an optional charge, so it has three parts to configure (the config keys of section 5).
- Game balance:
  - #9 (open, 2024-11-18): suggestion for a higher-tier GPS that bypasses `reducedDebugInfo`. A suggestion. The subject is an item tier, which the current item does not have (one item, section 4).
- Other:
  - #25 (open, 2026-03-30): "16 x 16 flat image version?" (a request for a map style, not a negative point of this build).
  - Author has not replied to any open issue (WebFetch of #18 and #26; the others were not opened).

## 9. Checks

`Func ✓ | Future ✓ | DL ✓ MR+CF | Build ✓ | Conf ✓ (0 Mixin rows; the index holds 151 Mixin jars of the 196 installed; 0 hard conflicts)`

- Func ✓: source read at the tag `1.1.6` and the jar's classes read.
- Future ✓: releases, commit and issue list read; no reply from the author.
- DL ✓ MR+CF: Modrinth 16,435 and CurseForge 62,520, both read 2026-12-07.
- Build ✓: `mods.toml` read; Forge and Minecraft ranges contain the installed Forge 47.4.28 and Minecraft 1.20.1; no Forge Config API Port needed by the jar.
- Conf ✓: Mixin scan 0 rows; effects of Xaero's checked by name in the installed jars; the Curios classes present.

## 10. Not checked

- In-game behaviour: the maps are not switched on or off in a running client; the first-launch order, the `need_power` path and the Curios slot were not tried.
- Server side: no packet search; whether the server knows the effect; whether the server's Xaero's Map Server Utils or Multiplayer+ read it.
- Xaero's render path: the effect checks in `MinimapRenderer`, `ToggleMapFunction` and `GuiMap` were located by class name only (the method bodies were not read).
- Xaero's own options for these effects (not read).
- The Curios API method signatures used by the GPS compat (only the class names were compared).
- The lightning rod recipe and the Almost Unified tag contents (not read).
- Closed issues: not read (the closed tab was not expanded; the GitHub API was refused for this repository: "GitHub access to this repository is not enabled for this session", HTTP 403, so `gh api` could not list issues, releases or commits; the clone and WebFetch were used instead).
- Full repository commit count: the clone is shallow (`--depth 1`), so the commit count is unknown (WebFetch: 96 commits on the 1.20.1 branch, Claimed).
- Modrinth and CurseForge pages for the other files (Fabric, NeoForge, 1.21.x) were not used, and not needed for this file.
- The CurseForge comments (18 shown, not read: the WebFetch returned no text).
- The `<work dir>/installed/` jars were read only by name, a class list, and class-name greps; they were not run.
