# Max health: candidates (Step 1, fan-out stop)

Question (the user, in Japanese): how much can maximum health be raised, and what kind of enhancement is it? Research date 2026-12-02. Work directory: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health`. Installed index: reused from `magic-systems/` (not rebuilt).

## Filter applied in Step 1

- Measured (Modrinth API, 2026-12-02): a 1.20.1 Forge file is in the version list. Applied to all rows below.
- Not applied here: `mods.toml` in the jar (Forge in the jar), and the Mixin scan against Embeddium and Oculus. Each profiler does them. A profiler that fails one stops its candidate (listed only).
- Downloads: Modrinth from the API (Measured). CurseForge from WebFetch of the page (Claimed: a summarizer read the page, not checked by hand). CurseForge has no API key here.

## Candidates (6 pass the listing filter, "no mod" not counted)

Three were named by the caller. Three more are added because they cover a use the three do not: a base or progression route (Vital XP), scaling (Scaling Health), and base health set by config (Customizable Player Health). Life Crystals, A Heart of Crystal, Health Canisters, Baubley Heart Canisters, Heart Balance, RPG Health Overhaul, LevelHearts and the others below are the same kind as a candidate here, so they are listed only (see Similar).

| Name | Slug | Kind (listing, Claimed until read) | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Author (Modrinth) | Downloads Modrinth / CurseForge | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Heart Crystals | heart-crystals | Consumable heart crystal; found in structure loot, crafted from shards | https://modrinth.com/mod/heart-crystals | None found. The CurseForge slug `heart-crystals` is another mod (Similar: heart_crystals) | https://github.com/n643064/HeartCrystals (GPL-3.0, repo exists; `git ls-remote`) | `heart_crystals-1.0.0-forge.jar` (1.0.0-forge, 2024-06-14). It is the only Forge build for 1.20.1; later builds are Fabric (1.20.1 Fabric, 1.21.1, 26.2, 26.3) | n643064 (owner) | 940,378 / none | Claimed until read |
| Healing Pretty Good | healing-pretty-good | Heart drops, heart crystals and heart upgrades (listing) | https://modrinth.com/mod/healing-pretty-good | https://www.curseforge.com/minecraft/mc-mods/healing-pretty-good-forge (the Forge project; `healing-pretty-good` on CurseForge is the Fabric one) | https://github.com/Deadlydiamond98/HealingPrettyGood (Modrinth); CurseForge names https://github.com/Deadlydiamond98/Healing-Pretty-Good-Forge. Both repos exist (`git ls-remote`) | `healpgood-1.5.3-all.jar` (1.5.3, 2026-06-01). The `all` name is not explained by the listing: check the jar | Deadlydiamond98 (owner) | 26,823 / 119,431 (Forge page) | Claimed until read |
| Simple Life Crystals | simple-life-crystals | Consumable life crystal found in caves; the default config allows 10 and gives a heart per crystal (listing) | https://modrinth.com/mod/simple-life-crystals | https://www.curseforge.com/minecraft/mc-mods/simple-life-crystals | None listed | `simplelifecrystal-1.2.1-1.20.1 (forge).jar` (1.2.1, 2025-04-06 on Modrinth; CurseForge shows 2025-03-25 for the same file: the dates disagree) | Tazgirl (owner) | 17,438 / 141,764 | Claimed until read |
| Vital XP | vital-xp | Max health tied to XP level: starts at a set minimum, gains hearts every few levels, loses them when XP drops, locked hearts past the cap (listing) | https://modrinth.com/mod/vital-xp | https://www.curseforge.com/minecraft/mc-mods/vital-xp | https://github.com/4dr4ke/Vital-XP (repo exists) | `vitalxp-0.5-1.20.1.jar` (0.5-1.20.1, 2026-05-03) | Zeuss (owner) | 1,389 / 1,200 | Claimed until read |
| Scaling Health | scaling-health | Player and/or mob health set by config; players can start with less health (listing). No longer maintained (CurseForge page; Modrinth body) | https://modrinth.com/mod/scaling-health | https://www.curseforge.com/minecraft/mc-mods/scaling-health | https://github.com/SilentChaos512/ScalingHealth (repo exists, branch 1.20) | `ScalingHealth-1.20.1-8.0.2+9.jar` (8.0.2+9, 2025-04-05 on Modrinth; CurseForge shows 2024-01-28) | SilentChaos512 (owner) | 405,359 / 37,690,846 (Claimed: summarizer) | Claimed until read |
| Customizable Player Health | customizable-player-health | Default max health set in `customizable_player_health-common.toml` (`defaultMaxHealth = 20.0`), server side (CurseForge text) | https://modrinth.com/mod/customizable-player-health | https://www.curseforge.com/minecraft/mc-mods/customizable-player-health | None listed | `customizable_player_health-1.20.1-1.0.0.jar` (1.0.0, 2025-11-10) | Noah6116 (owner) | 1,983 / 3,298 (Claimed: summarizer) | Claimed until read |

## "No mod" (not counted)

| Option | What it would be | Checked by |
| --- | --- | --- |
| No mod | Installed mods' options and vanilla settings only. Vanilla has no config for max health. Candidates: AttributeFix (installed, `attributefix`, 21.0.5, the attribute cap: `.claude/refs/list.md:113`); Terramity (installed, `terramity`, 0.9.8: any life or heart item it may ship, not known); the vanilla attribute bounds and the datapack or command route (Claimed until read) | The "no mod" profiler |

## Excluded

| Name | Slug | Reason |
| --- | --- | --- |
| Simple Hearts | simple-hearts | Filter: no Forge 1.20.1 file on Modrinth (1 version, not Forge 1.20.1) |
| Multiplayer Bosses | multiplayerbosses | Function: scales boss health and loot by player count; not player max health (listing) |
| Glass Heart | glass-heart | Function: lowers max health to one heart (listing) |
| Diminishing Health | diminishing-health | Function: lowers max health on death (listing). Death topic only |
| Unhealthy Dying | unhealthy-dying | Function: lowers max health on each death (listing). Death topic only |

## Similar (listed, not profiled)

Same kind as a candidate here, or the cap, the death or the HUD topic. Modrinth figures are from the API; the 1.20.1 Forge build is the one in the version list.

| Name | Slug | Why not profiled | Modrinth dl | 1.20.1 Forge build (listing) |
| --- | --- | --- | --- | --- |
| MrBlob37's Life Crystals | lifecrystals | Same kind as Simple Life Crystals (crystals, each gives hearts). The listing warns that 2.0 corrupts worlds made by older versions and recommends Overflowing Bars | 2,548 | 2.2.0 (2026-06-29), 21 Forge 1.20.1 builds |
| A Heart of Crystal | a-heart-of-crystal | Same kind (rare ore raises max health, listing) | 2,267 | 1.1.0 (2025-12-16) |
| Health Canisters | health-canisters | Same kind (items that raise max health). Newest on Modrinth is for 1.21.1 | 1,162 | 1.2.3 (2025-12-07) |
| Baubley Heart Canisters | baubley-heart-canisters | Same kind, worn in a Curios slot (needs Curios, installed) | 465,831 | 1.2.0 (2026-03-17) |
| Heart Balance | heart-balance | Lower starting health and healing heart pickups. Base-health kind, like Customizable Player Health | 5,178 | 1.0.3 (2024-08-26), needs `FAUSd09K` |
| RPG Health Overhaul | rpg-health-overhaul | Crystals and sleep bonuses (listing). Maintained for 26.x on Fabric | 8,989 | 1.5 (2025-09-27) |
| LevelHearts | levelhearts | Progression route (more hearts as you play, listing), same kind as Vital XP. 1.20.1 build is from 2023 | 49,292 | 1.20.1-2.4.0 (2023-07-03) |
| heart_crystals (another project) | heart_crystals | Same name as Heart Crystals, different author (roselotsofunderscores). Underground crystals, start at 5 hearts, cap 20 (CurseForge text). Needs Blueprint. Name clash: the user must pick the right one | 11,357 (CurseForge `heart-crystals` page: 220,776, Claimed) | 2.1.1 (2025-09-06), needs `VsM5EDoI` |
| Heartfull | heartfull | Add-on that merges the two Heart Crystals and Healing Pretty Good; needs `XHAKyrZL` and `4RfZdduG` | 81 | 1.0 (2026-08-04) |
| Collectible Hearts | collectible-hearts | Same kind (hearts in structures) | 1,672 | 1.1.0+mod (2024-11-19) |
| The Simplest HP Upgrade Mod | the-simplest-hp-upgrade-mod | Same kind (listing: "Increase your max health") | 357 | 2.0.1 (2025-01-13) |
| Health Plus | healthplus | Cap: lets max health exceed 20 (listing). Belongs to the cap route in "no mod" | 12,841 | 1.1.0 (2024-08-11) |
| Max Health Fix | max-health-fix | Cap: "Fixes a bug with max health" (listing). Darkhax, the same author as installed AttributeFix. Belongs to the cap route in "no mod" | 2,765,749 | 12.0.4 (2026-02-12) |
| Hardcore Lite | hardcore-lite | Death rule: lose a heart on death, gain one from enchanted golden apples (listing). Death topic | 27,485 | 1.3.0-Forge-mc1.20.1 (2026-11-23) |
| Create: Hearts factory | create-heart-factory | Takes hearts from players with Deployers (listing): PvP and a player-to-player route | 953 | 2.0.2-forge (2026-06-26) |

HUD mods named for the rendering question (not installed, not candidates): Colorful Hearts (client, one row of coloured hearts, Modrinth 4,822,381), Animated Hearts (client HUD effects, 170,857). Overflowing Bars is named by MrBlob37's Life Crystals listing (Claimed); it is not installed.

## Not in the index

The seven mods of the open branch `add/model-gap-fix-better-fps` (Model Gap Fix, Better FPS - Render Distance, Cupboard, Occultism, Modonomicon, SmartBrainLib, Goety) are not in `installed/` and not in `installed-mixins.tsv`. Goety (Totem of Souls) and Occultism (Arca) and the Guardian familiar cancel a lethal hit: that is about death, not max health. They are not candidates here. Their jars sit in `magic-systems/goety/dl/` and `magic-systems/occultism/`, not downloaded again.

## Installed index (reused, not rebuilt)

- `installed/`: 188 mod folders (symlink to `magic-systems/installed/`). Source log: `magic-systems/dl_installed.log`: "188 metafiles; 188 ok; 1036 MB; problems: []" (from the earlier run, not re-run).
- `installed-mixins.tsv`: 10,992 rows from 147 jars (`magic-systems/mixin_scan.log`, earlier run).
- Scripts in `scripts/`: `dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py` (copied from `magic-systems/scripts/`).

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".
