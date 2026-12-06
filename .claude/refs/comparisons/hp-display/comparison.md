# Comparison: hp-display

Topic: `hp-display` (ohm, Minecraft 1.20.1, Forge 47.4.28). Step 4 of `mod-researcher` (synth), 2026-12-06. Nothing was added, removed or updated in the pack.

Goal: a mod that shows the player's current (ideally max) health as a number on the HUD, and ideally stops the heart stack from growing. The pack lets max health reach about 180 HP typical and about 1160 HP on paper (`.claude/refs/issues.md:485` to `:493`).

Inputs: `candidates.md` and the 16 profiles in `profiles/` (15 candidates and "no mod"). Work directory: `/tmp/claude-0/s/202399889098/scratchpad/hp-display/`. Source clones made in this run: `<work dir>/src2/betterhp` (master, HEAD `0439039`, 2026-11-15), `<work dir>/src2/yukigamau` (master, HEAD `b6ebfbd`, 2026-03-27), `<work dir>/src2/armorpoints-check/ap` (HEAD `24862b8`, 2025-07-13). The Easy Bars clone is from the profiler (`<work dir>/easy-bars/`).

Labels: **Measured** (a tool output or a count in this session), **Measured by reading** (jar, bytecode or source read in this session), **Claimed** (author, listing, or a WebFetch page summary), **inference** (not run in a game).

## 1. Result

- Primary pick: **BetterHP** (`betterhp`, 8.2.1-1.20.1-forge). It shows current and max health as text (`%.1f/%.1f` by default, absorption as `+N`), hides the vanilla hearts by default, and has no keys and no config screen. Its licence is All Rights Reserved: the user decides on that (section 7).
- Runner-up: **yukigamau bar** (`yukigamau-bar`, 1.1). It is the lightest (MIT, no config, no keys, no Mixin, text `ceil(health)/ceil(max)`). It has a layout risk with the vanilla armour row that no pack setting can fix (section 5), and very low adoption (199 Modrinth downloads). It is a runner-up only if the armour check passes.
- Held: Easy Bars, Armor Points ++, Z80Z healthbar, BiaoHealthBarX (reasons in section 2).
- Rejected for this goal: AsteorBar (its default keys F8 and F10 break the key rule), Simple Health Bar (2023 build, All Rights Reserved, absorption in heart units), Custom Health HUD, DAHUD, Better Health Indicator, Workshop 47 - Heart, Partial Hearts, Colorful Hearts and Overflowing Bars (no HP number; they only compress the stack).
- No mod: the vanilla stack stays (9 rows of 3 px at 180 HP, `issues.md:490`). Only balance levers reduce it (Heart Crystals `maxLife`, Healing Pretty Good caps). Those are the user's decision.

## 2. Candidates

Downloads: MR = Modrinth project total (API), CF = CurseForge project total (WebFetch page, Claimed; the CurseForge API was unreachable, HTTP 522). The newest 1.20.1 Forge file is the one the listing shows, read in the jar (`mods.toml`).

| Candidate (slug) | Number on HUD | Hearts | Newest 1.20.1 Forge file | DL MR / CF | Licence | Keys | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BetterHP (`betterhp`) | `current/max`, `%.1f` by default, `+N` absorption (Measured by reading, source HEAD = jar 8.2.1) | hidden by default (`showVanillaHearts` false) | 8.2.1-1.20.1-forge, 2026-11-15 | 120,872 / 1,440,395 | All Rights Reserved (gradle `mod_license`, README, Modrinth) | none (no KeyMapping in source) | **primary** |
| yukigamau bar (`yukigamau-bar`) | `ceil(health)/ceil(max)`, `+ceil(absorb)` (Measured by reading the 1.1 jar) | hidden (`PLAYER_HEALTH` cancelled) | 1.1 (`yukigamau_bar-1.1.0.jar`), 2026-03-19 | 199 / 238 | MIT in `mods.toml` and Modrinth (its `forge/LICENSE.txt` is Forge's LGPL template text) | none | **runner-up, conditional** |
| Armor Points ++ (`armorpoints`) | `health/max` only while below max; at full health only `health` (Measured by reading HEAD `HealthTextComponent`) | one row of 10 hearts with colour layers per 20 HP up to 200 HP; no row growth | forge-1.20-3.1.1 (a 1.20 build tagged 1.20.1), 2023-06-28 | 1,192,675 / 14,130,506 | MIT | none | held |
| Easy Bars (`easy-bars`) | `%.0f%%` by default; `%.0f/%.0f` only with `showHealthAsPercentage = false` (Measured by reading) | removed; armour, food and air rows removed too | 1.1.0, 2025-05-24 | 1,155 / 1,326 | `mods.toml` All Rights Reserved; Modrinth MIT (Measured) | none | held |
| Z80Z healthbar (`z80z-healthbar`) | ASTEORBAR: current health only; CUSTOM: any text template, e.g. `{health}/{max_health}` (Measured by reading `v1.0.152`) | removed (ASTEORBAR) | 1.0.152 (file 9669129), 2026-11-17, CurseForge only | none / 208 | MIT | `K` toggles the player HUD, `M` the mob bars (Measured) | held |
| BiaoHealthBarX (`biaohealthbarx`) | health + absorption, `ceil` to 0.1; **no max** (Measured by reading) | removed (`renderHearts` cancelled) | 0.1.0, 2025-11-29 | 1,288 / none | Modrinth All Rights Reserved; `mods.toml` LGPL-3.0; repository has no LICENSE (Measured) | none | held (no max; licence conflict) |
| Simple Health Bar (`simple-health-bar`) | red `ceil(10h)/10` over `int(max)`, left of the bar; absorption as `ceil(abs)/2` (heart units, Measured by reading) | removed | 1.0.2, 2023-07-21 | 101,024 / 220,924 | All Rights Reserved (`mods.toml`, Modrinth) | none | rejected (stale, licence, unit mismatch) |
| AsteorBar (`asteorbar`) | `current/max`, integer from 100 up (Measured by reading) | removed; mob bars on by default | 1.5.3, 2025-10-18 | 1,021,979 / 3,281,320 | `mods.toml` All-Rights-Reserved; repository and Modrinth MIT (issue #43) | **F8** (cycles layout, 9 styles), **F10** (mob bars) | rejected (keys, open 1.20.1 crash #39) |
| Custom Health HUD (`customhealthhud`) | none (XP number only) | one row, 13 px per 2 HP, no wrap; leaves the screen at about 100 HP at GUI scale 3 (inference) | 1.3 (jar 1.0), 2026-01-14 | 63,519 / none | Modrinth Apache-2.0 (Claimed); `mods.toml` All Rights Reserved | none | rejected |
| DAHUD (`dahud`) | percent `health/max` (Measured by reading) | removed; replaces the hotbar, XP and armour too | 1, 2025-09-17 | 539 / 4,463 | All Rights Reserved | K opens its edit screen | rejected |
| Better Health Indicator (`better-health-indicator`) | entity bars; the player's own number is off (`showSelf` false) | not touched | 1.0.0+mc1.20.1, 2026-08-16 | 8,765 / 10,681 | AGPL-3.0-or-later | none | rejected (not a player number) |
| Workshop 47 - Heart (`workshop-47-heart`) | none (fill gauge) | removed | 1.2, 2026-02-19 | 377 / none | MIT | none | rejected |
| Partial Hearts (`partialhearts`) | none (masks on one heart) | kept, 10 per row, 3 px rows above 160 HP | 1.1.0-1.20.1, 2025-11-30 | 100,036 / 86,832 | MIT | `menu` unbound | rejected (no number, stack kept) |
| Colorful Hearts (`colorful-hearts`) | none | compressed to 10 hearts with colour bands of 20 HP | 4.3.16, 2024-09-15 | 4,849,697 / 49,296,113 | MIT | none | compression only, not the goal |
| Overflowing Bars (`overflowing-bars`) | none (row counter `x58` at 1160 HP counts 20-HP layers) | compressed into layers | 8.0.1-1.20.1-Forge, 2024-09-28 | 10,862,661 / about 59.1 M | MPL-2.0 | none | compression only; 1.20.1 is "Bugfixes only" (README) |
| No mod | none | vanilla stack | n/a | n/a | n/a | n/a | the baseline |

Notes on the held and rejected rows:

- **BetterHP**: the 8.2.1 commit fixes numbers that other HUD overlays hid (depth state). The 8.2.0 file predates it. Its Forge file is the only 1.20.1 build listed.
- **yukigamau bar**: the 1.1 jar predates the HEAD source (section 4). Only the 1.1 jar is the candidate. The mod has no config to change its layout.
- **Armor Points ++**: the 1.20.1 build is from 2023. The author says only the latest version gets support (Claimed, Modrinth and README). Issue #93 "textures broken for HUD (and menu buttons)" is open since 2024-01-30 with no fix (WebFetch; the maintainer suggested a Forge update). It is the only candidate that keeps the vanilla heart shape with a number, so it stays a fallback if the user wants the hearts kept.
- **Easy Bars**: the number needs a config change. The bar is drawn once per `RenderGuiOverlayEvent.Pre` of every overlay, with no overlay check (Measured by reading `HealthBarEventHandler`), so its lag animation steps once per call (inference, not timed). Last update 2025-05-24. The licence differs between `mods.toml` and Modrinth.
- **Z80Z**: CurseForge only, 208 downloads on the project, 54 on the file (WebFetch). Its `mods.toml` declares `side = BOTH`, and its common Mixins (`FoodDataMixin`, `LivingEntityMixin`) sync saturation, exhaustion and absorption by packets (Measured by reading), so the server should run it. The default style does not show max. Its config is written by the mod (`z80zhealthbar.json`), so a shipped copy goes in `config/`.
- **BiaoHealthBarX**: the number includes absorption and never shows max. Its licence is stated three ways. It has one maintainer and one commit since the jar (README, 2026-09-01).
- **AsteorBar**: its F8 and F10 defaults are function keys (Measured by reading the source at `98e33ac`, `KeyBinding.java`). The key rule (`notes.md` line 11) allows no function key except F5. CLAUDE.md says a mapping a mod registers after `Options.load` cannot be set by either file; whether AsteorBar's mapping is such was not checked. Its issues are open: #39 (1.20.1 crash entering survival; the author blames Legendary Survival Overhaul, not installed), #28 (ImmediatelyFast, "not likely to be fixed").

## 3. What the candidates do not do

| Candidate | Does not | Open issues or risks (cited) |
| --- | --- | --- |
| BetterHP | draw a bar: it is text only. It replaces hunger, armour, air, mount and Iron's mana by default | GitHub issues: 0 open (WebFetch, Claimed). Text is not clamped at 1000+ HP (Measured by reading; width not measured) |
| yukigamau bar | have any setting; show absorption as hearts (gold tint of the box); keep the armour row where it is (section 5) | Modrinth 199 downloads, one author. Its repository's `forge/LICENSE.txt` is Forge's LGPL text (Measured) |
| Armor Points ++ | show max at full health; have a current 1.20.1 build | #93 open, no fix (WebFetch); 2023 build |
| Easy Bars | keep the hearts, absorption or the armour row (all removed while on) | 0 open issues (Claimed); licence mismatch |
| Z80Z | work without a server part (packets) | 208 downloads; CurseForge only |
| BiaoHealthBarX | show max | licence conflict; single maintainer |
| AsteorBar | run without its F8 and F10 defaults | #39, #28, #43 (licence, open), #49 (absorption setting has no effect, 26.3 Fabric) |
| Custom Health HUD | stay on screen above about 100 HP at GUI scale 3 (inference from the formula) | the server relay overwrites every player's `config/customhud.json` with the layout of whoever saves it (Measured by reading) |
| DAHUD | print HP | its `minecraft:default` font override touches all text (inference) |
| Partial Hearts, Colorful Hearts, Overflowing Bars | print any number of HP | Overflowing Bars: open #48 (max health display request), #37 (`move_chat_above_armor` has no effect on 1.20.1) |

## 4. Checks run in this synth (against the jar or the source)

- BetterHP source at HEAD `0439039` (commit "8.2.1: fix HUD numbers disappearing with other HUD mods (Forge 1.20.1)"; `mod_version=8.2.1-1.20.1-forge`) matches the jar profile. Measured by reading: `showVanillaHearts`, `showVanillaArmor`, `showVanillaHunger`, `showVanillaOxygen`, `showVanillaMountHealth` default `false`; `showDecimalHealth` default `true`; `hideIronsManaOverlay` default `true`; the number is `String.format("%.1f/%.1f", health, maxHealth)` when decimals are on; the text uses a see-through render type (no depth test, a comment in `HudOverlay`). The cancel is `shouldHide(PLAYER_HEALTH)` = `!showVanillaHearts`. No mixins, no `KeyMapping`, no config screen in source. `mods.toml` `displayTest = "IGNORE_ALL_VERSION"`; `mod_license` = All Rights Reserved.
- yukigamau, jar 1.1 (`HealthHudRenderer.class`, javap): box width `bipush 91`, flashing `irem 32`, text `ceil`. The HEAD source (`b6ebfbd`, 2026-03-27, "fix flash too quick") uses `BOX_WIDTH = 80` and a game-time flash every 10 ticks. So **the HEAD source is not the 1.20.1 jar on Modrinth**: HEAD is newer (perhaps the CurseForge 1.2.0 tagged 1.20.6, not downloaded). Only the 1.1 jar is the candidate.
- ForgeGui bytecode (`forge-universal.jar`, the copy the BiaoHealthBarX profile downloaded; Measured by javap): `renderArmor` sets its row top to `height - leftHeight` and then adds 10 to `leftHeight`; `renderHealth` adds 10 to `leftHeight` per health row. The start value is 39. When a mod cancels `PLAYER_HEALTH`, the health draw does not run, so `leftHeight` stays 39 and the armour row starts at `height - 39`, the top of the health box (inference: the Forge loop itself was not run).
- Easy Bars source: the handler draws on every `RenderGuiOverlayEvent.Pre` with no overlay check; config type `COMMON`, file `hudbar-config.toml`; `showHealthAsPercentage` default `true`.
- Armor Points ++ HEAD `core/.../HealthTextComponent`: `health` alone at full health, `health/max` below max, `+absorb` when absorption is above 0.
- Mixin overlap (`mixin_overlap.py`, 195 installed jars, 151 with Mixin rows, 11,274 rows): BetterHP 0 rows, 0 pairs, output `<work dir>/betterhp-scan/overlap-final.md`; yukigamau 0 rows, 0 pairs, `<work dir>/yuki-scan/overlap-final.md`. Hard conflicts: 0 for both.
- Records read: `.claude/refs/notes.md` key rule (line 11: no function key except F5; letters left to the mods' defaults unless limited); `.claude/refs/issues.md:485` to `:493` (max health caps, the 3-px rows, AttributeFix).

## 5. Conflicts

Replacements of the player's health are alternatives: BetterHP, yukigamau bar, Easy Bars, AsteorBar, Armor Points ++, Simple Health Bar, BiaoHealthBarX, Z80Z (ASTEORBAR), Custom Health HUD, DAHUD and Workshop 47 each cancel `PLAYER_HEALTH`. Only one of them can be installed. Installing two was not checked and is not recommended.

Event-level overlaps with installed mods (not Mixins; read by the profiles from bytecode, not run):

- Goety (`ClientEvents.RenderHealthBarPre`), Cataclysm (`ClientEvent.onPreRenderHUD`) and Immersive Vehicles (`onIVPreLayer`, when riding a controller seat) cancel the vanilla health and draw their own hearts under certain effects or seats. Their draw can sit over any replacement, including BetterHP's box (inference, not seen in game). This is the same for every candidate and does not separate them.
- BetterHP cancels `FOOD_LEVEL`, `ARMOR_LEVEL`, `AIR_LEVEL`, `MOUNT_HEALTH` and the Iron's Spells mana overlay by default. Mixins on those draws (ImmediatelyFast `renderArmor|renderAir|renderFood|renderHealthMount`, Doggy Talents `renderHealthMount`) then do not run for those elements (inference from Forge's event order). The mount display of Doggy Talents and Iron's mana bar change (decision: section 6).
- yukigamau cancels only `PLAYER_HEALTH`. The vanilla armour row keeps the position that `leftHeight` gives it (section 4), so it lands on the box while the player wears armour. No setting exists to fix it. This is why it is only a runner-up.
- Gnetum's GUI cache: whether it keeps a cancelled health overlay, or text drawn in a `RenderGuiOverlayEvent.Post`, is not decided for any candidate (open).
- Embeddium, Oculus, Immersive UI, BetterF3, Shoulder Surfing: no Mixin overlap with BetterHP or yukigamau (scan).
- BetterHP's text uses a no-depth render type since 8.2.1. Prefer the 8.2.1 jar over 8.2.0 for that reason (Measured by reading the commit and the source comment).

## 6. Settings needed

BetterHP (pick):

- With the defaults the goal is met: no key, no option file, nothing in `extra/`. Write nothing unless the user decides on one of the following.
- Decision: `showDecimalHealth` (default on: `1160.0/1160.0`, the text is not clamped). Integers need `showDecimalHealth = false` in a shipped config.
- Decision: the vanilla rows it replaces (`showVanillaArmor`, `showVanillaHunger`, `showVanillaOxygen`, `showVanillaMountHealth`, all `false` by default) and `hideIronsManaOverlay` (`true` by default: Iron's own mana bar is hidden and BetterHP draws the mana).
- If any value differs from the default, the file goes in `config/better_hp-client.toml`, not `extra/config/`: the mod registers its CLIENT config in its constructor, so a copy in `extra/config/` would be skipped (the rule in CLAUDE.md for Chloride and Oculus). The file name is inference.

yukigamau bar: nothing to set (no config). The armour overlap has no pack setting.

Easy Bars: `showHealthAsPercentage = false` for the number, in `config/hudbar-config.toml` (COMMON, written at construction).

Z80Z: `overlay.hudStyle = CUSTOM` with a text template `{health}/{max_health}`, in `config/z80zhealthbar.json` (written by the mod). Its K and M defaults need no pack change under the key rule (letters, left to the mods' defaults).

Armor Points ++: nothing. Its client config `armorpointspp-client.toml` (inference) goes in `config/` if it ever changes.

## 7. Licences (the user decides; no decision here)

The packwiz metafile points to the jar on Modrinth or CurseForge; the pack does not contain the jar. A `.mrpack` or the CurseForge zip carries a link, not the file (inference from the packwiz export, the same case as the note in `.claude/refs/notes.md` for Visual Traveler's Titles). An All Rights Reserved licence grants no right to copy or redistribute. Whether a link to such a jar is acceptable in this pack is the user's decision. This is not a legal reading.

- All Rights Reserved everywhere: BetterHP, DAHUD, Simple Health Bar. Custom Health HUD is All Rights Reserved in `mods.toml` but Apache-2.0 on Modrinth (Claimed).
- Disagreeing: AsteorBar (`mods.toml` ARR; repository and Modrinth MIT), Easy Bars (`mods.toml` ARR; Modrinth MIT; repository LICENSE is LGPL text), BiaoHealthBarX (Modrinth ARR; `mods.toml` LGPL-3.0; no LICENSE in the repository).
- MIT: yukigamau bar, Armor Points ++, Z80Z, Partial Hearts, Workshop 47, Colorful Hearts. Overflowing Bars is MPL-2.0; Better Health Indicator is AGPL-3.0-or-later.
- Whether CurseForge allows third-party distribution of each CurseForge file was not checked (the CurseForge API was unreachable). A file that does not allow it would show as a manual download in `packwiz curseforge export`.

## 8. Not checked

- The game: nothing was run. The text width at 1160 and 1000+ HP, the position against the other HUD, the armour overlap (section 5), the Goety, Cataclysm and Immersive Vehicles cases, the Gnetum cache and the ImmediatelyFast batching were read or inferred, not seen.
- The CurseForge API (HTTP 522). CurseForge counts are WebFetch page values. CurseForge-only files were not downloaded; Z80Z was read through its source at tag `v1.0.152`.
- The GitHub API (HTTP 403 for every candidate). Repository state comes from `git ls-remote` and shallow clones. The BetterHP and yukigamau issue pages were read by WebFetch.
- The yukigamau 1.2.0 file on CurseForge (tagged 1.20.6). The HEAD source of yukigamau differs from the 1.1 jar.
- Armor Points ++: its jar was taken from the profile, not re-read here; issue #93 is open on WebFetch only.
- Installed mods' default keys were not scanned. BetterHP and yukigamau bind no key, so this does not affect them.

## 9. Open questions for the user

1. Licence: is a link to an All Rights Reserved jar (BetterHP) acceptable for this pack?
2. Scope: is it acceptable that BetterHP also replaces the armour, food, air, mount and Iron's mana displays by default?
3. Hearts: should the vanilla heart shape stay (Armor Points ++, a stale build) or go (BetterHP, yukigamau)?

Decision: 2026-12-06 (user): add BetterHP, as recommended. Added the same day.

## Addendum 2026-12-06: second search (the user doubted the first)

- Modrinth sweep (40 queries, with and without the Forge facet) found two Forge 1.20.1 mods that the run did not list. Animated Hearts 2.4.0 (178,762 downloads, All Rights Reserved): animations of the vanilla hearts, "multiple health-row support", no number. LevelHearts 2.4.0 (2023-07-03, Apache-2.0, 49,404 downloads): a heart source that writes the max health; its "Minimal HUD" draws one row of hearts with the row number to the left, not the HP. Read from the Modrinth descriptions only (Claimed). Neither changes the result.
- Not covered: CurseForge cannot be listed (API 522).
- The user said on 2026-12-06 that the pack is for personal use and is not distributed: the licence column and section 7 are information only and gate no candidate. Open question 1 of section 9 is withdrawn.
