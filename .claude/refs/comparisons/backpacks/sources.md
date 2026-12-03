# Sources (consulted 2026-12-01)

Round 1 (the only round).

| Source | Type | Use |
| --- | --- | --- |
| https://api.modrinth.com/v2/search with facets forge and 1.20.1, ten queries (see `00_scope.md`) | platform search | candidate list, downloads, last modified |
| https://api.modrinth.com/v2/project/<slug> and `/version?loaders=["forge"]&game_versions=["1.20.1"]` | platform API | versions, dates, side, dependencies, file hashes |
| https://api.modrinth.com/v2/projects?ids=... | platform API | resolving dependency ids (Curios, JEI, EMI, Polymorph, Comforts, Sophisticated Core, SuperMartijn642 libraries, L2 Library) |
| https://api.cfwidget.com/minecraft/mc-mods/<slug> for `travelers-backpack`, `sophisticated-backpacks`, `backpacked`, `wearable-backpacks`, `iron-backpacks` | third-party mirror of CurseForge | CurseForge totals, file dates |
| Jars of Traveler's Backpack 9.1.59 (sha1 2db8e2cb), Sophisticated Backpacks 3.26.22.2264 (sha1 b12f2e54), Sophisticated Core 1.5.42.2509 (sha1 6edc8208), L2 Backpack 2.6.0, Reliable Backpacks 1.8.3, Packed Up 1.1.2, yyz's Backpack 0.0.11, Modular Backpacks 0.1.10, Nyf's Wearable Backpacks 1.1.1, More Backpack Upgrades 1.0.2 (Modrinth CDN, each extracted to its own directory outside the repository, never run) | jars | `mods.toml`, lang files, data, mixin rows, key mappings |
| https://raw.githubusercontent.com/Tiviacz1337/Travelers-Backpack/1.20.1/src/main/java/com/tiviacz/travelersbackpack/config/TravelersBackpackConfig.java (saved in `data/`) | source | config defaults |
| https://raw.githubusercontent.com/P3pp3rF1y/SophisticatedBackpacks/1.20.x/src/main/java/net/p3pp3rf1y/sophisticatedbackpacks/Config.java (saved in `data/`) | source | config defaults |
| GitHub issue search (`gh search issues`) in Tiviacz1337/Travelers-Backpack, P3pp3rF1y/SophisticatedBackpacks, P3pp3rF1y/SophisticatedCore | issue trackers | known problems; stopped by the API rate limit |
| 176 jars in the Prism instance `ohm-1.0.0/minecraft/mods` (read only) | installed jars | Mixin scan |
| Repository files: `.claude/refs/list.md`, `.claude/refs/notes.md`, `.claude/refs/settings.md`, `.claude/refs/issues.md`, `.claude/refs/comparisons/index.md`, `CLAUDE.md` | project records | installed mods, key rule, rules |

Not consulted: CurseForge pages beyond the CFWidget mirror, Reddit, Discord and wikis, the Backpacked jar.
