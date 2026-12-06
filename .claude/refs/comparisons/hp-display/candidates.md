# hp-display: candidates (Step 1, fan-out stop)

Goal: a Forge 1.20.1 mod that shows the player's current (and ideally max) health as a number on the HUD, and ideally stops the heart stack from growing (compress the hearts). Topic folder: `.claude/refs/comparisons/hp-display/`. Work directory (outside the repository): `/tmp/claude-0/s/202399889098/scratchpad/hp-display`.

Filter as applied: Forge 1.20.1 file listed (Modrinth API, or the CurseForge page); Forge confirmed in `mods.toml` where the jar was read (marked "Measured by reading"); no known conflict with Embeddium or Oculus in the listings (not checked in jars: profilers). Latest file is the first Forge 1.20.1 file in the Modrinth version list, not verified against the CurseForge file list. "Claimed" means not read yet.

Installed-mod checks are not part of this table: each profiler does its own Mixin scan against `installed-mixins.tsv`.

## Candidates (15, not counting "no mod")

| # | Name | Slug | Kind | Modrinth | CurseForge | Repository | Forge 1.20.1 file (listing) | Jar read | Note from the listing |
|---|---|---|---|---|---|---|---|---|---|
| C1 | BetterHP | betterhp | mod | https://modrinth.com/mod/betterhp | https://www.curseforge.com/minecraft/mc-mods/better-hp (page not read) | https://github.com/Bandit-bytes/betterHP | 8.2.1-1.20.1-forge, 2026-11-15, release | Yes: Forge (`mods.toml`), CLIENT, no mandatory mod dep beyond Forge; optional irons_spellbooks, appleskin, eidolon, legendarysurvivaloverhaul (irons_spellbooks is installed) | "health, hunger, armor ... as crisp numbers" (Measured, Modrinth description) |
| C2 | Overflowing Bars | overflowing-bars | mod | https://modrinth.com/mod/overflowing-bars | not found in search | https://github.com/Fuzss/overflowingbars | v8.0.1-1.20.1-Forge, 2024-09-28, release | Yes: Forge, BOTH, mandatory `puzzleslib` (installed); Mixin client `GuiMixin` | "Expand health, armor and armor toughness bars beyond vanilla" |
| C3 | Colorful Hearts | colorful-hearts | mod | https://modrinth.com/mod/colorful-hearts | not checked | https://github.com/Terrails/colorful-hearts | 4.3.16, 2024-09-15, release | Yes: Forge, CLIENT, no mandatory mod dep | "replaces multiple vanilla heart rows with a single row using colored hearts" (compression, no number claimed) |
| C4 | Armor Points ++ | armorpoints | mod | https://modrinth.com/mod/armorpoints | not checked | https://github.com/Cheos137/ArmorpointsPlusplus | forge-1.20-3.1.1, 2023-06-28, release (a 1.20 build the listing also tags 1.20.1) | Yes: Forge, BOTH, no mandatory mod dep; Mixin client 3 | "see armor values above 20 and stack multiple health bars onto one" |
| C5 | Simple Health Bar | simple-health-bar | mod | https://modrinth.com/mod/simple-health-bar | not checked | https://github.com/Lanfix8/SimpleHealthBar-Fabric (Fabric-named repository) | 1.0.2 [Forge 1.20.1], 2023-07-21, release | Yes: Forge, BOTH, no mod dep | "changes the way your health is displayed" (Claimed) |
| C6 | PartialHearts | partialhearts | mod | https://modrinth.com/mod/partialhearts | not checked | https://github.com/19Phin/Partial-Hearts | 1.1.0-1.20.1, 2025-11-30, release | Yes: Forge, BOTH, no mod dep; Mixin client 8 | "Exact health displayed with fractions of a heart" (still hearts) |
| C7 | AsteorBar | asteorbar | mod | https://modrinth.com/mod/asteorbar | not checked | https://github.com/afoxxvi/AsteorBarMod | 1.5.3, 2025-10-18, release | Yes: Forge, BOTH, no mod dep; Mixin client 2 | "display player's status in HUD and mob's health using slim bars" (Modrinth server optional) |
| C8 | Easy Bars | easy-bars | mod | https://modrinth.com/mod/easy-bars | not checked | https://github.com/CHA1007/EASY-BARS | 1.1.0, 2025-05-24, release | Yes: Forge, BOTH, no mod dep; no Mixin | "clear health, armor, and hunger value indicators" (values, Claimed) |
| C9 | DAHUD - Hud Medieval | dahud | mod | https://modrinth.com/mod/dahud | not checked | none listed | 1, 2025-09-17, release (the listing also has a Fabric file) | Yes: Forge, BOTH, no mod dep; Mixin client 1 | "displays health, hunger, player name" |
| C10 | CustomHealthHUD | customhealthhud | mod | https://modrinth.com/mod/customhealthhud | not checked (CurseForge lookup failed) | none listed | 1.3 (`customhealthhud-1.0.jar`), 2026-01-14, release | Yes: Forge, BOTH (the listing says server required), no mod dep; no Mixin | "you can customize your HUD" (Claimed) |
| C11 | BiaoHealthBarX | biaohealthbarx.biaocraftstudio | mod | https://modrinth.com/mod/biaohealthbarx.biaocraftstudio | not checked | https://github.com/PATHfrost11/BiaoHealthBarX | 0.1.0, 2025-11-29, release | Yes: Forge, CLIENT, no mod dep; Mixin client `GuiMixin` cancels a vanilla draw | "replaces Minecraft's classic hearts with a clean, modern" (bar) |
| C12 | Workshop 47 - Heart | workshop-47-heart | mod | https://modrinth.com/mod/workshop-47-heart | not checked | none listed | 1.2 (`m47_heart-1.2-forge-1.20.1.jar`), 2026-02-19, release | Yes: `mods.toml` with loader Forge, BOTH, no mod dep; no Mixin (Forge events) | "a similar heart that displays the player's health as in Workshop 47" |
| C13 | Better Health Indicator | better-health-indicator | mod | https://modrinth.com/mod/better-health-indicator | not checked | https://github.com/WJZ-P/Better-Health-Indicator | 1.0.0+mc1.20.1 (Forge file), 2026-08-16, release | Yes: Forge, CLIENT, mandatory Kotlin for Forge (installed), optional Cloth Config (installed); Mixin client 4 | "animated health indicator" (probably entity bars: not confirmed) |
| C14 | Z80Z healthbar | z80z-healthbar | mod | not found in search | https://www.curseforge.com/minecraft/mc-mods/z80z-healthbar | not listed | 1.0.152 (Forge and Fabric builds), 2026-11-17, release; file ID 9669129 | Not read (no file name read from the page; CurseForge API unavailable) | "fully customisable health and status HUD": player HUD has text-only mode; also mob bars. Environment "Client & Server" (listing) |
| C15 | yukigamau bar | yukigamau-bar | mod | https://modrinth.com/mod/yukigamau-bar | not checked | https://github.com/yukigamau/yukigamau-bar | 1.1.0 (`yukigamau_bar-1.1.0.jar`), 2026-03-19, release | Yes: Forge, BOTH (listing: server optional), no mod dep; 2 classes, no Mixin | "Change MC HUD. Digital health." (Claimed) |

Downloads (Modrinth, project total): C1 120,859; C2 10,862,446; C3 4,849,564; C4 1,192,675; C5 101,023; C6 99,915; C7 1,021,444; C8 1,154; C9 538; C10 63,515; C11 1,287; C12 376; C13 8,735; C15 198. C14 on CurseForge: 208 (page, 2026-12-06).
CurseForge download counts of C2 to C13 and C15 were not read (the CurseForge API was unreachable, error 522).

Repository activity: not read. The GitHub API refused every candidate repository in this session (HTTP 403, no access). The Modrinth "updated" dates are: C1 2026-11-15; C2 2026-09-26; C3 2026-07-03; C4 2023-12-24; C5 2025-12-20; C6 2026-09-17; C7 2026-10-05; C8 2025-05-24; C9 2025-09-17; C10 2026-01-14; C11 2025-11-29; C12 2026-03-31; C13 2026-08-16; C15 2026-03-21.

Note on C2 and C4: their latest 1.20.1 Forge file is from 2024 and 2023, so the Modrinth project date is newer than the file (maintenance state to check).

## "No mod" (row, not a candidate in the count)

- What it is: no new mod; the pack keeps vanilla hearts and accepts the stack (about 180 HP at 1160 HP is half the window).
- Installed options checked by config grep (`modpacks/ohm/config/`): `heart_crystals.json`, `healpgood-common.toml` and `improvedmobs/common.toml` have no HUD, health display or number key. `heart_crystals.json` holds only `addHeartCrystalShardsToDungeonLoot`; the records give Heart Crystals `maxLife` 120 (its file is not in this folder). The Healing Pretty Good file has `heartContainerMax = 120` and `heartCrystalMax = 360`; the Improved Mobs file has `Max Health Increase = 17.0`. All of them are caps or gains, not display keys.
- Config-only route that reduces the problem: lower the caps (Healing Pretty Good `heartContainerMax`, `heartCrystalMax`; Heart Crystals `maxLife`). That is a balance decision, not a display fix: the decision is the user's.
- Not yet checked by reading: whether Immersive UI (`InGameHudMixin`, Gui.renderHotbar hooks), Gnetum, Jade (`EntityHealthProvider`, entity only), Platform (HUD events, library) or Embeddium has a player-health number option. The "no mod" profiler does this.

## Excluded (with the reason)

Passed the Forge 1.20.1 check but not the function (not a player number or a compression):
- Raised 6.0.2 (Forge 1.20.1, 2026-09-22/23, 2.9M downloads on Modrinth): moves and rearranges HUD elements; no health number and no row change.
- AppleSkin (Forge build; food and saturation only; an optional dependency of BetterHP).
- Fervente's Life Hearts 0.1.5 (CurseForge, Forge 1.20.1, 2025-12-11, 338 downloads): hardcore life count, hearts unchanged.
- eron4u's PvP Utils (Forge, PvP utilities with a custom HUD and low-health warnings): a PvP toolkit, not a health display.
- Melancholic Hunger & HUD (hunger system): not a health display.
- ExplorerKit (adventure toolkit with a mob health HUD): mob health and toolkit.
- Health Bar Plus 1.1.0+1.20.1 (Forge; "visible bars above entities"): entities only.
- Heartline (CurseForge; "health bars above every mob"; Forge 1.20.1 listed in the compatibility table, no 1.20.1 Forge file on the page; 2026-12-04): entity bars only.
- MobHealthBar (Forge, mobs), YDM's MobHealthBar (Forge, mobs), Entity Hover Information (Forge, the hovered entity's health): entity health.
- Health Indicator (Forge, datapack, players' health under the name), Player Health Indicator (datapack), HideName (Forge, nametag health), TAB Health Display (Forge, tab list), Health Displays (datapack), Nametags (server plugin): nametag or tab.
- Hearttogether 1.0.0 (Forge 1.20.1; shares health among players, server required): a gameplay mod, not a display.
- Simple Absorption, Absorption Bottles (Forge; absorption gameplay): not a display.
- NaNny (Forge; fixes NaN health): not a display.
- Epic RPG: Party HUD (Forge 2026-11-27; party members' health bars): party members, not the player.
- Better Party X Mine and Slash (Forge; RPG health from another mod): not a display.

No Forge 1.20.1 build (filter fails):
- DetailedHP (Keksuccino; "show your current HP and food as number in the HUD" is the function it would fit): CurseForge page lists 1.16.x and 1.12.2 files only, the newest 2021-04-27, needs Konkrete; no 1.20.1 file found, so the filter fails.
- All HUD Bars (Modrinth loaders: Fabric only), Fancy Health Bar (Fabric), Provi's Health Bars (Fabric, Quilt), VitalStats (Fabric), True Health (Fabric), HP Near Crosshair (Fabric), Health Fixer (Fabric), Health Indicators (Fabric, NeoForge, Quilt), Absorption Fix (Fabric), DarkUnbug NaN fix (Fabric), Hunger Remover (Fabric), ZakoHealthIndicator (Fabric), Player Health Indicators (Fabric), HealthBar+ (Fabric), Combat Indicator (Fabric). Loader tags from the Modrinth search, not per version.
- Server-only plugins (Paper, Spigot, Folia, Purpur, Bukkit): HealthBar, MobHealthHologram, HoloMobHealth, Damage Indicator, NVus Tags.

Resource packs (no Forge filter; they cannot print a number, and they keep the 10-hearts-per-row layout, so the stack grows the same way):
- Health Bars (replaces hearts, armor and food with bars), Health Bars Reforged, Fresh Hearts, Hearts to Health Bar, 284a's healthBar, Enhanced Health And Hunger Bar, Vanilla Enhanced, AdvanceBars, Cyber Hearts, Diego's 3d Health bar, Fish hearts & kelp hunger, Monster SOUL Health Bar, EtG health bar, RussiaHeart, Reworked icons, Cleaner Armour Armor Bar, Blue, Purple, Green and Orange Absorption Hearts, Blue PvP, No Absorption Hearts, HAH, HardcoreAbsorptionFix, Fixed Hardcore Absorption Hearts, First Aid Health UI (needs First Aid, not installed), Torturable Healthbars (mob injuries).

Fabric or other loader, or an unverified Forge file, in the candidate table only where the listing shows a Forge 1.20.1 build.

## Pre-read for the profilers (not conclusions)

From `installed-mixins.tsv` (195 jars, 151 with Mixins; 11,274 rows). Hooks on the vanilla health or HUD draw path, by target (no hard conflict is decided here):
- `net.minecraft.client.gui.Gui`: Embeddium `Redirect render`; Oculus `Inject render`, `renderVignette`; Immersive UI `Inject render`, `renderHotbar`, `ModifyArg renderHotbar`; Iron's Spells `renderExperienceBar`, `renderJumpMeter`; VanillaBackport `renderExperienceBar`, `renderJumpMeter`; Steam 'n' Rails `renderExperienceBar`; Better Combat and Punchy Moves and Shoulder Surfing `renderCrosshair`; Aether accessors `healthBlinkTime`, `lastHealthTime`; Create and Gnetum accessors.
- `net.minecraftforge.client.gui.overlay.ForgeGui`: ImmediatelyFast `Inject renderArmor|renderAir|renderFood|renderTitle|renderHealthMount`; Embeddium `Inject renderHUDText`; BetterF3 `Inject renderHUDText`, `renderFPSGraph`; Oculus, Immersive UI, Travelers' Titles `Inject render`; Doggy Talents `Inject renderHealthMount`; Gnetum `WrapOperation m_280421_` (an intermediary name: the scanner does not match it, so the profiler reads it from the jar).
- No installed mixin hooks `ForgeGui.renderHealth` by name. Forge overlay cancellation (`RenderGuiOverlayEvent`) by a mod is a separate path and was not scanned.
- `BossHealthOverlay`: BetterF3, Aether, Enhanced Boss Bars, Gnetum (in the Mixin classes), ImmediatelyFast (`MixinBossBarHud`).

Installed mods that already show something about health (not a player number): Jade (`EntityHealthProvider`, `HealthElement`), Shoulder Surfing Reloaded (`HealthBarRendererMixin`), Superb Warfare (its own HUD overlays), Iron's Spells (mana and cast bars), Gravestone (`HUDHandlerGraveStone`), Immersive Aircraft, L2 Hostility (`DifficultyOverlay`, `MobHealthCondition`), Doggy Talents (`LowHealthStrategySwitch`). Named from class names only, not read.

## Installed index (done)

- `dl_installed.py modpacks/ohm/mods /tmp/claude-0/s/202399889098/scratchpad/hp-display/installed`: 195 metafiles, 195 ok, 1214 MB, 0 download problems, 0 hash mismatches.
- `mixin_scan.py installed-mixins.tsv installed`: 11,274 rows from 151 jars (the other 44 jars have no Mixin rows). Output: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/installed-mixins.tsv`.
- Installed mods that the candidates depend on: Puzzles Lib (Overflowing Bars), Kotlin for Forge (Better Health Indicator), Cloth Config and Irons Spells (BetterHP optional), no AppleSkin, no Eidolon, no Legendary Survival Overhaul (BetterHP optional, not needed).

## Scripts

`/home/user/ohm/.claude/refs/comparisons/hp-display/scripts/`: `dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py` (copied from `ally-power`). The helper that extracts a jar and reads `mods.toml` (`inspect_jar.py`) and the CurseForge fetch helper are in the work directory `/tmp/claude-0/s/202399889098/scratchpad/hp-display/scripts/` (`inspect_jar.py`) and `/tmp/claude-0/s/202399889098/scratchpad/hp-display/fetch_cand.py`. Candidate jars: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/cand/<slug>/`; extracted: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/x/`.

## Open

- CurseForge API (api.cfwidget.com) returned HTTP 522 for every slug: CurseForge counts and CF-only files were not read. The CurseForge pages (Z80Z, DetailedHP, Fervente's, Heartline) were read through WebFetch: page text, not the file list.
- GitHub API refused every candidate repository (HTTP 403): repository activity is not read.
- Search coverage: 16 Modrinth keyword searches with the 1.20.1 and Forge facets, 10 without the loader facet, and 2 web searches (English and Japanese). CurseForge was searched only through the web. A gap is possible.

Next: one mod-profiler per candidate (C1 to C15) and one for "no mod", then mod-researcher with "synth".
