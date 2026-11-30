# Sources

Research date 2026-12-01. Requests carried a generic client name only.

## Platform APIs and pages

| Source | URL | Used for |
| --- | --- | --- |
| Modrinth project and versions | https://api.modrinth.com/v2/project/my-monster-girls , .../version | description, dates, downloads, file hashes (`data/modrinth_project.json`, `modrinth_versions.json`, `modrinth_team.json`) |
| Modrinth page | https://modrinth.com/resourcepack/my-monster-girls | author text (early access, Minimal Armor advice, sound source) |
| Modrinth gallery images | https://cdn.modrinth.com/data/rt3HXdnx/images/ (7 images) and the cached preview | content of the pack (viewed, not stored in the repository) |
| Modrinth search | https://api.modrinth.com/v2/search with facets `project_type:resourcepack` and `versions:1.20.1` | 20 terms: monster girl, female zombie, fem zombies, zombie girl, mob girl, girl mobs, cute mobs, anime mobs, waifu, skeleton girl, creeper girl, enderman girl, feminine mobs, monster girls, female mobs, femboy, catgirl, bunny girl, kawaii mobs, moe mobs (`data/search/`, `data/search_merged.md`); one more search for "fem zombies" without the version facet |
| Modrinth projects of the alternatives | https://api.modrinth.com/v2/project/<slug> and /version | `data/alt/` |
| CurseForge | https://api.curse.tools/v1/cf/mods/search (third-party proxy of the CurseForge API; classId 12, game 432) | partial listing, downloads and dates (`data/cf/`, `data/cf_merged.md`, `data/cf_words_merged.md`) |
| CurseForge website | https://www.curseforge.com/minecraft/texture-packs/my-monster-girls | HTTP 403 (Cloudflare challenge); not read |
| GitHub | https://api.github.com/repos/MoePus/Flerovium/issues/56 | state of the emissive issue |
| OptiFine CEM docs (search result) | https://optifine.readthedocs.io/cem_models.html | meaning of `models.N` in a model `.properties` file |

## Files read (all hashes checked)

- My Monster Girls 1.4.0 `MyMonsterGirls.zip`: sha1 `b5933995aadaeac696d82e149240f34fb35f8198` (equals Modrinth).
- Installed packs from the CDN URLs in `resourcepacks/*.pw.toml`, sha512 equal to the metafiles: Fresh Animations, Fresh Maids, Iron Girl, Piglin-Chan, Melody's Traders, Illagers, Villagers, Witches.
- Alternatives: the newest 1.20.1 file of Human Player Mobs, Cute Mob Models, Zombie Girls, fem-zombies air, Kawaii Cute Mobs, (Pie's) Female Mobs, Et Animus Et Anima (Programmer Art file), Creeper Girl; sha1 equal to Modrinth.
- Local instance `ohm-1.0.0` (read only): 182 mod jars under `minecraft/mods/` for the jar scan, and `PrismLauncher/assets` for the vanilla 1.20.1 `sounds.json` (asset index 5) and `PrismLauncher/libraries` for the 1.20.1 client jar (SRG) to read the skull renderer.
- Mod jars read in detail: Twilight Forest 4.3.2508, Iron's Spells 'n Spellbooks 3.16.4, Simply Swords 1.70.2, L_Ender's Cataclysm 3.31, Superb Warfare 0.8.9.2, Simple Enemy 0.1.6, Combined Arms 0.1.7, Zombie Awareness 1.13.1, TACZ 1.2.0-hotfix, Spawn Animations 1.11.6, Presence Footsteps [FORGE] 1.0.0.

## Scripts (`scripts/`)

`jem_summary.nu`, `jem_dump.nu` (model structure), `sound_events.nu` (sound file to vanilla event), `scan_mod_jars.sh` (regex scan of all jar entries), `modrinth_search.sh`, `merge_search.nu`, `alt_summary.nu`, `alt_urls.nu`, `body.nu`, `cf_merge.nu`. Shell and nushell; python is not available on this machine. Nothing from a downloaded file was executed: zips and jars were extracted into new empty directories under the session scratchpad and read with `unzip`, `grep`, `od`, `javap` (class inspection only) and nushell.
