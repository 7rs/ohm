# invasion-faction: candidates (Step 1, fan-out stop)

Question (owner, 2026-12-06): can Sculk Horde replace Clanging Howl, or is there an invading / infecting enemy faction that does not permanently delete or convert owned allies (maids, dogs, dragons, hippogryphs, guards, villagers)?

Filter used: Modrinth search (keywords: invasion, infection, faction, horde, infected, sculk), Forge 1.20.1 build, 10,000 downloads or more, invasion or infection faction. The Forge build was checked in the jar: `META-INF/mods.toml` read from the zip listing (`scripts/fetch_candidates.py`), SHA-1 checked against the API. CurseForge numbers from `api.cfwidget.com` (`scripts/cf_widget.py`). Marks: "Measured by reading" = the zip's `mods.toml` or `fabric.mod.json` read by `zipfile`; "Claimed" = listing or API only.

Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/` (one folder per candidate with its jar; `installed/`, `installed-mixins.tsv`, `modrinth/`, `cfwidget/` beside them).

## Candidates (passed the filter, 16)

| Name | Slug (Modrinth) | Kind | Modrinth | CurseForge | Repository | Forge 1.20.1 file (jar checked) | Required deps (jar, not installed = missing here) | Modrinth dl / CF total |
|---|---|---|---|---|---|---|---|---|
| Sculk Horde | sculk-horde | Invasion (end-game sculk horde) | https://modrinth.com/mod/sculk-horde | https://www.curseforge.com/minecraft/mc-mods/sculk-horde (id 501766) | https://github.com/TeamPeril/Sculk-Horde | sculkhorde-1.20.1-0.12.7.jar, 2026-08-22, Measured by reading (mods.toml, loaderVersion 47) | forge, minecraft [1.20,1.21), geckolib [4.7.1.2,) (installed) | 289,847 / 1,370,008 |
| The Hordes | the-hordes | Invasion and zombie infection | https://modrinth.com/mod/the-hordes | https://www.curseforge.com/minecraft/mc-mods/the-hordes (id 485779) | https://github.com/SmileycorpMC/The-Hordes | The-Hordes-1.20.1-1.6.3i-all.jar (listed as 1.6.3g), 2026-09-09, Measured by reading | atlaslib [1.1.12,) (NOT installed); nested jar (jarjar) 1 | 1,657,217 / 22,739,121 |
| Illager Invasion | illager-invasion | Invasion (illager raids) | https://modrinth.com/mod/illager-invasion | https://www.curseforge.com/minecraft/mc-mods/illager-invasion (id 891324) | https://github.com/Fuzss/illagerinvasion | IllagerInvasion-v8.0.7-1.20.1-Forge.jar, 2025-02-14, Measured by reading | puzzleslib [8.0.19,) (NOT installed), minecraft [1.20.1] | 8,510,894 / 34,571,443 |
| Fungal Infection: Spore | fungal-infectionspore | Infection (fungal spore, evolving) | https://modrinth.com/mod/fungal-infectionspore | https://www.curseforge.com/minecraft/mc-mods/fungal-infection-spore (id 678295) | none listed | spore_1.20.1_2.2.0j.jar, 2026-06-29, 116 MB, Measured by reading | dependency table keyed `examplemod` (a template key, not the mod id `spore`): minecraft [1.20,1.20.1) excludes 1.20.1 as written (read, not run) | 1,233,159 / 8,452,850 |
| Contagion | contagion | Infection (zombies infect players) | https://modrinth.com/mod/contagion | https://www.curseforge.com/minecraft/mc-mods/contagion (id 1027702) | https://github.com/MC-Mods-Pete/Contagion | Contagion-2.3.0-Forge-mc1.20.1.jar, 2026-11-29, Measured by reading | minecraft [1.20.1] only | 256,950 / 128,265 |
| End-Parasitize and Convert All | epca | Infection (parasites convert mobs, magic) | https://modrinth.com/mod/epca | https://www.curseforge.com/minecraft/mc-mods/epca (id 1293410) | https://github.com/tddddasd/End-Parasitize-and-Convert-All | End-Parasitize and Convert All-0.149-1.20.1.jar, 2026-12-01, 30.7 MB, 4 nested jars, Measured by reading | playeranimator [1,) (installed), geckolib [4.8.4,) (installed); optional eej, valkyrienskies | 91,621 / 79,875 |
| The Flesh That Hates (TFTH) | tfth | Infection (flesh spreads, mutates) | https://modrinth.com/mod/tfth | https://www.curseforge.com/minecraft/mc-mods/the-flesh-that-hates (id 852739; match by mod id and name, inference) | none listed | TFTH 1.1b.jar, 2024-04-04 (last update 2024-04), Measured by reading | geckolib [4.2,) (installed), minecraft [1.20.1] | 104,818 / 642,514 |
| Phayriosis Parasite Infection | phayriosis-parasite-infection | Infection (grows in power over time) | https://modrinth.com/mod/phayriosis-parasite-infection | https://www.curseforge.com/minecraft/mc-mods/phayriosis-parasite-infection (id 1032144) | none listed | phayriosisreborn-B.0.2-forge-1.20.1.jar, 2026-12-05 (beta; latest release 0.4.0.1, 2026-11-14), Measured by reading | minecraft [1.20.1]; geckolib, jei optional | 31,000 / 415,126 |
| Zombie Infection | zombie-infection | Infection (zombies infect players) | https://modrinth.com/mod/zombie-infection | https://www.curseforge.com/minecraft/mc-mods/zombie-infection (id 227518) | https://github.com/Spiderman31807/Zombie-Infection | zombie_infection-1.0.3-forge-1.20.1.jar, 2025-07-05, Measured by reading | minecraft [1.20.1] only | 19,117 / 228,028 |
| Infectious - Zombie Apocalypse | infectious-zombie-apocalypse | Infection and zombie apocalypse | https://modrinth.com/mod/infectious-zombie-apocalypse | https://www.curseforge.com/minecraft/mc-mods/infectious-zombie-apocalypse (id 1168025) | none listed | Infectious-forge-1.20.1-1.7.jar, 2026-06-07, Measured by reading | minecraft [1.20.1]; geckolib optional | 23,694 / 1,152,440 |
| Entomophobia | entomophobia | Infection (bug parasites) | https://modrinth.com/mod/entomophobia | https://www.curseforge.com/minecraft/mc-mods/entomophobia (id 1089952) | https://github.com/PilotMOO/Entomophobia | entomophobia-1.1.1_cow_rework.jar, 2026-05-07, Measured by reading | geckolib [4.8.3,) (installed), minecraft [1.20.1,1.21) | 20,306 / 31,489 |
| SCP-149, The Blood Flies | scp-149-the-blood-flies | Infection (flies spread infection) | https://modrinth.com/mod/scp-149-the-blood-flies | https://www.curseforge.com/minecraft/mc-mods/scp-149-the-blood-flies (id 1333140) | none listed | BloodFlies-forge-1.20.1-1.0.jar, 2026-06-10, Measured by reading | minecraft [1.20.1]; geckolib optional | 27,957 / 91,437 |
| Swarm Infection | swarm-infection | Infection (alien species assimilate wildlife) | https://modrinth.com/mod/swarm-infection | https://www.curseforge.com/minecraft/mc-mods/swarm-infection (id 1112996) | none listed | swarm_infection-1.3.2-forge.jar, 2024-10-22, Measured by reading (its mods.toml says version 1.0.0) | minecraft [1.20.1]; geckolib optional | 11,481 / 16,850 |
| Alien Parasite Infection | alien-parasite-infection | Infection (alien parasite) | https://modrinth.com/mod/alien-parasite-infection | not found by slug (cfwidget 404) | none listed | alien_parasite_infection-0.0.6-forge-1.20.1.jar, 2025-08-23 (alpha), Measured by reading | minecraft [1.20.1]; curios_api, geckolib, createnew optional | 12,345 / n/a |
| Infection Overwritten | infection-overwritten | Zombie apocalypse infection (client optional) | https://modrinth.com/mod/infection-overwritten | not found by slug (cfwidget 404) | none listed | infection-overwritten-7.jar, 2023-08-27 (multi-loader: forge, fabric, quilt), Measured by reading | none declared | 16,608 / n/a |
| Mi Alliance: Invasion | mi-alliance-invasion | Invasion (AI army colonizes) | https://modrinth.com/mod/mi-alliance-invasion | not found by slug (cfwidget 404) | none listed (issues link is a form) | mialliance-4.5.3.jar, 2026-04-28, Measured by reading | forge, minecraft [1.20.1,1.21) | 12,949 / n/a |

## "No mod" (not counted)

| Option | What it is | Installed mod |
|---|---|---|
| Remove Clanging Howl and add nothing | Zombie Awareness hordes, Enhanced Celestials 2 blood moons, Improved Mobs, L2 Hostility and Simple Enemy stay | `clanging-howl` (`mods/clanging-howl.pw.toml`) |
| Config-only state of Clanging Howl | Infectors' per-mob `...DaySpawn = -1` (the key names are not read yet: the pack ships no Clanging Howl config file, so the defaults come from the jar's config spec) | `clanging-howl` |
| Keep Clanging Howl as it is (status quo) | Infection with no owner check (owner's report) | `clanging-howl` |

## Excluded (failed the filter, or not an invasion or infection faction)

| Name | Slug | Reason |
|---|---|---|
| Mebahel's Creatures - Draugr Invasion | mebahels-creatures-draugr | Forge tag on Modrinth, but the 3.0.25 1.20.1 jar is Fabric-only (`fabric.mod.json`, no `META-INF/mods.toml`, Measured by reading). None of its 37 Forge-tagged 1.20.1 versions has a Forge-named file. notes.md:184 already lists Mebahel's mods as Fabric-only. |
| Mebahel's Creatures - Dwarven Automatons | mebahels-creatures-dwarven-automatons | Same as Draugr: 1.4.1 jar is Fabric-only (Measured by reading). |
| Immersive Pillagers | immersive-pillagers | Pillager camps and labs; not an invading or infecting faction by its description (judged, jar not read). |
| Desertification | desertification | Infectious terrain (blocks), not a mob faction; it does not spawn on its own (description). |
| Invasion Code Red Reborn | invasion-code-red-reborn | One raider boss (description); a boss, not a faction. |
| Zombie Apocalypse Addon, Undead Nights, Horde Nights, Mebahel's Zombie Horde, Enhanced Hordes | apocolypseaddon, undead-nights, blood-moon, mebahels-zombie-horde, enhanced_hordes | Horde events with no infection (description). Already rejected as overlapping Zombie Awareness and Enhanced Celestials 2 (notes.md:183; difficulty-mods/comparison.md:104). |
| Zombies+ | zombies-plus-frenzied-horde | Vanilla-like zombies, not a faction. |
| Fungal Infection addons (Spore inquisition, FI Mini additions, Spore:SRP, The biomass must grow, Spore Unhinged, Sporeadds) | various | Addons that need Fungal Infection: Spore; they are compared only if the base is chosen. |
| Sculk Horde: Physarum, Sculk Commander Origin | sculk-horde-physarum, sculk-commander | Under 10,000 downloads (2,785 and 6,381). Not compared. |
| Mob Factions, Advanced Hostility, Another Dimension-Invasion, Noches Muertas, Zombie Waves, Invasion of the Shadows, Infected and Redemption | various | Under 10,000 downloads. |

## "No mod" and "keep" are not counted; 16 candidates pass.

Count (not counting "no mod"): 16 candidates, so the fan-out stop applies: one `mod-profiler` per candidate, and one for "no mod".

## Installed index (Step 2)

- `scripts/prep_installed.py` copied 191 installed jars from `/tmp/claude-0/s/567762535912/scratchpad/work/jars` into `installed/<slug>/<filename>` and checked every copy against the hash in its metafile: all 191 matched.
- Five jars were not in `work/jars` under the metafile's name, so `scripts/dl_installed.py modpacks/ohm/mods <work>/installed` downloaded them: 5 ok, no hash mismatch, 124 MB in total. Older copies of four of them were in `work/jars`, not used: ad_astra (metafile 1.15.21, copy 1.15.20), bedrockoid (metafile 0.2, copy 0.1.2), DoggyTalentsNext (metafile 1.19.3, copy 1.19.2), touhou_little_maid_spell (metafile 1.9.4.2, copy 1.9.4.0). The fifth, tacz_sewv-0.1.8.jar, was not in `work/jars`.
- Result: 196 metafiles, 196 jars indexed, 0 download problems, 0 hash mismatches.
- `scripts/mixin_scan.py <work>/installed-mixins.tsv <work>/installed`: 11,278 injector rows from 151 jars (of 196).

## Scripts folder

`/home/user/ohm/.claude/refs/comparisons/invasion-faction/scripts/`: `dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py`, `cf_widget.py` (copied from ally-power), `prep_installed.py`, `fetch_candidates.py` (written for this topic).

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".

