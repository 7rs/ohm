# Sources

Round 1 (2026-12-01). Source types: Modrinth API (project, version lists, search), GitHub API (repository state, config source, issues), jar contents, installed metafiles and local instance jars.

| Source | URL | Used for |
| --- | --- | --- |
| Modrinth project API | https://api.modrinth.com/v2/project/{slug} | downloads, dates, sides, loaders (`data/modrinth_candidates.json`, `data/modrinth_competitors.json`) |
| Modrinth version API | https://api.modrinth.com/v2/project/{slug}/version | Forge 1.20.1 files, release type, dependencies, hashes |
| Modrinth search API | https://api.modrinth.com/v2/search | market scan, 32 queries with `versions:1.20.1`, `categories:forge`, `project_type:mod` (`data/scan_round1.json`); 3 resource-pack queries |
| Candidate jars | cdn.modrinth.com (versions listed in `comparison.md`) | `mods.toml`, Mixin configs and classes, assets |
| GitHub: NamelessJu/MC-Audio-Improvements-Mod | https://github.com/NamelessJu/MC-Audio-Improvements-Mod | `Config.java` defaults, issues 8 and 9 |
| GitHub: henkelmax/sound-physics-remastered (branch outdated/1.20.1) | https://github.com/henkelmax/sound-physics-remastered | `SoundPhysicsConfig.java` defaults, issues 172 and 326 |
| GitHub: CreativeMD/AmbientSounds, IMB11/Sounds, Arborsm/ExtraSoundsNext | https://github.com/CreativeMD/AmbientSounds | repository state, issue searches |
| Local Prism instance (read only) | instances/ohm-1.0.0/minecraft/mods | installed jars for the Mixin scan |
