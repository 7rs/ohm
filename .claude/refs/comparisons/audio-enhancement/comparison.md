# Audio enhancement mods (Forge 1.20.1)

Decision 2026-12-01 (user): AmbientSounds, Sound Physics Perfected, Audio Improvements and Presence Footsteps [FORGE] added (see `addendum_2026-12-01.md`); ExtraSounds Next, Sounds and Sound Physics Remastered not taken.

Research date: 2026-12-01. Nothing was run in the game. Result is provisional: one discovery round on Modrinth only (see `coverage_report.md`). The user has not approved anything; nothing was added, removed or updated.

Evidence levels: Measured (counts, dates, hashes, API data), Measured by reading (mixin targets, config keys, zip contents, source), Claimed (author statement), inference (reasoned, not checked).

## Question

The user wants sound-enhancing mods and named five: ExtraSounds Next, AmbientSounds, "Sounds" (`sound`), Sound Physics Remastered (SPR), Audio Improvements (AI). Which overlap, which is better, or neither, and what is the best competitor of each.

## Result in short

| Mod | Category | Verdict | Best competitor (Forge 1.20.1) |
| --- | --- | --- | --- |
| AmbientSounds 6.3.11 | Biome/cave/weather ambience | Add (if ambience is wanted) | MAtmos 7.9 (112 k, needs a dependency and both sides); the others are frozen since 2023-2024 |
| ExtraSounds Next 1.5.6 | UI and interaction sounds (hotbar, typing, chat, inventory, scrolling) | Add (if UI sounds are wanted); pick it over Sounds | Sounds (the same job, see overlap) |
| Sounds 2.2.1 (`sound`, by IMB11) | UI sounds plus world-action sound effects | Skip (overlaps ExtraSounds; Forge 1.20.1 build frozen 2024-11-27; needs MRU, beta only) | ExtraSounds Next for the UI part; the Enhanced Audio resource pack (no code) for new sound effects |
| Sound Physics Remastered 1.5.1 | Reverb, occlusion, absorption (ray casts) | Hold: test in a scratch instance first; also unresolved against Sound Physics Perfected | Sound Physics Perfected 1.17.5 (614 k, active, needs YACL which is installed; not read) |
| Audio Improvements 2.0.1 | Audio-engine tweaks (mono, music-disc range, music fade and frequency, speed of sound, Doppler) | Skip unless the user wants speed of sound or music-disc fade (most of it is moot with music at 0 %) | No single competitor; per feature: Constant Music or True Adaptive Music (music), none for speed of sound |

Overlap among the five (only one pair): ExtraSounds Next and Sounds do the same job (UI sounds). The other three each do a different job and can run together: AmbientSounds, SPR and AI. No mod of the five overlaps an installed mod in function, except AI's music-frequency option against Vanilla Backport's music-frequency option (installed). The pack has no installed ambience, reverb, footstep or UI-sound mod (Measured by reading `.claude/refs/list.md` and the Mixin scan below).

"No mod" candidate: none of the five is needed to play. Config-only options that exist now: the vanilla Music & Sounds screen, the shipped `soundCategory_music:0.0`, and Dynamic FPS (unfocused volume 25 %, invisible 0). For new sound effects without code a resource pack works: Enhanced Audio (Sound Pack) 3.4 M downloads, updated 2026-04-04; Enhanced Audio: Ambience 172 k (Modrinth, not read).

## Facts per candidate

Source: Modrinth (the newest Forge 1.20.1 file). CurseForge was not checked for any candidate (see `coverage_report.md`), so "which platform has the newer release" is unknown.

| | ExtraSounds Next | AmbientSounds | Sounds | Sound Physics Remastered | Audio Improvements |
| --- | --- | --- | --- | --- | --- |
| Modrinth slug | extrasoundsforge | ambientsounds | sound | sound-physics-remastered | audio-improvements |
| Downloads (all versions, Measured) | 2,144,683 | 42,099,314 | 20,358,572 | 58,188,116 | 960,832 |
| Followers | 373 | 7,281 | 4,317 | 9,891 | 51 |
| Newest Forge 1.20.1 file | 1.5.6+1.20.1-forge, 2026-08-07, release | 6.3.11, 2026-10-19, release | 2.2.1+1.20.1-forge, 2024-11-27, release | forge-1.20.1-1.5.1, 2025-09-25, alpha | 2.0.1, 2026-09-06, release |
| Forge 1.20.1 files | 15 | 35 | 7 | 19 (1.4.11 and later are alpha) | 8 |
| Project's newest file (any version) | 2026-08-10 (26.2) | 2026-10-19 (26.3) | 2026-10-04 (26.3) | 2026-11-18 (26.3) | 2026-09-06 (1.21.1) |
| Jar size | 565 KB | 53.4 MB (120 `.ogg`) | 11 MB (459 `.ogg`) | 207 KB | 702 KB |
| Platform side (Measured) | client required, server unsupported | client required, server unsupported | client required, server unsupported | client required, server optional | client required, server unsupported |
| Jar side (Measured by reading `mods.toml`) | no `clientSideOnly`, no `displayTest` | no `clientSideOnly`, no `displayTest` | `clientSideOnly = true` | `displayTest = "IGNORE_ALL_VERSION"` | `clientSideOnly = true` |
| Metafile `side` to use | `client` (set by hand: the jar does not say it) | `client` (set by hand) | `client` | `client` (the server copy's function was not read) | `client` |
| Required dependencies | Forge only (JEI optional, 15.56.0.205 installed, needs 15.48.0.179 or newer) | CreativeCore 2.12.36 or newer (2.12.42 installed) | MRU (not installed; the jar's range string is `1.0.4+1.20.1+forge`; Forge 1.20.1 builds of MRU are all beta, newest 1.0.41, 2026-09-28) and YACL (installed 3.6.6; 14 classes use it) | none (Cloth Config optional, 11.1.136 installed; Simple Voice Chat optional, not installed) | YACL 3.6.6+1.20.1-forge or newer (installed exactly this) |
| Repository state (Measured, `gh api`) | pushed 2026-08-10, 6 open issues, 9 stars | pushed 2026-11-10 (branch 1.21), 0 open issues, 197 stars | old repo IMB11/Sounds archived (project moved to IMB11-Mods/JavaEditionMods), 36 stars | pushed 2026-11-18, 1 open issue, 115 stars; the 1.20.1 code sits on branch `outdated/1.20.1` | pushed 2026-09-20, 4 open issues, 1 star, one author |
| Key bindings | none registered (one class mentions `KeyMapping`, not read) | none | none | none | none |
| Mixin classes | 31 client mixins (UI, hotbar, typing, chat, JEI/EMI/REI/AE2 integration, `SoundManager`) | 2 (`OggAudioStream`, `SoundBufferLibrary` accessor) | 30 client mixins (UI, block sounds, cake, bow, jukebox, repeater and others) | 11 (`SoundEngine`, `Channel`, `Library`, `Source`, `Entity.playSound`, `SoundEvent.getRange`) | 15 (`SoundEngine`, `Channel`, `AL10`, `Listener`, `MusicManager`, `SoundBuffer`) |

Dependency and range checks are Measured by reading (`META-INF/mods.toml` of each jar against the installed metafiles). The `mods.toml` of Sounds does not list YACL although Modrinth does; the classes use it, so treat it as required (inference).

### What each does (from jar and source)

- ExtraSounds Next (Measured by reading): adds sounds for hotbar scrolling and selection, typing in chat, signs and text fields, inventory clicks and dragging, creative inventory, loom, merchant and stonecutter scrolling, chat messages, item use and drop, plus integration mixins for JEI, EMI (installed), REI and AE2 (installed). A Mixin plugin switches the integrations. It adds a button to the Music & Sounds screen. Defaults and the config file name were not read.
- AmbientSounds (Measured by reading): a data-driven ambient engine (`assets/ambientsounds/basic/` has engine, dimensions, regions, features, blockgroups, sound collections) with 120 sound files for animals, caves and nature; two Mixins only, both for its own `.ogg` streaming. Config class `AmbientSoundsConfig`; the file name and defaults were not read.
- Sounds (Measured by reading): about 30 UI and world mixins (anvil typing, hotbar, item drag, drop and transfer, creative inventory, mentions, cake eating, ender pearl, frost walker, lead snapping, plant pot, bow pull, daylight detector, furnace minecart, jukebox, repeater, block sounds) and 459 sound files. Author text: "a highly configurable sound overhaul mod".
- SPR (Measured by reading, source of branch `outdated/1.20.1`): reverb and occlusion by ray casts. Config keys with defaults: `enabled` true, `environment_evaluation_ray_count` 32, `environment_evaluation_ray_bounces` 4, `max_occlusion_rays` 16, `max_occlusion` 64, `max_sound_processing_distance` 512, `evaluate_ambient_sounds` false, `update_moving_sounds` false (with `sound_update_interval` 5), `unsafe_level_access` false, `level_clone_range` 4, `reverb_gain` 1.0, `reverb_distance` 1.5, `sound_distance_allowance` 4, `simple_voice_chat_integration` true. The purpose works with the defaults (nothing to switch on). `evaluate_ambient_sounds` false means ambient-type sounds are not processed, so AmbientSounds is left alone by default.
- Audio Improvements (Measured by reading, `Config.java` on `main` and the jar's lang file; the 2.0.1 jar's option names match): mono per sound category (music discs and note blocks on, the rest off), music-disc distance multiplier 1.0, fade music while a disc or note block plays (on, 40 and 100 ticks), prevent music repeat (on), custom music frequency (off, 20 to 6000 ticks), speed of sound (thunder 100, explosions 100, other 0 = off), Doppler effect 0 (off), stereo spatialization fix off, logarithmic volume sliders on. The slider change is the one default that alters the player's volume menu.

## Overlap and compatibility

| Pair | Same job? | Run together? | Evidence |
| --- | --- | --- | --- |
| ExtraSounds and Sounds | Yes (UI sounds): shared targets `ChatComponent.addMessage`, `AbstractContainerScreen.mouseDragged`, `Minecraft.setScreen`, `SoundOptionsScreen.init`, creative inventory and chat screens | Loads (plain injects), but every click, hotbar and typing action would play two sounds. Pick one | Measured by reading (`data/mixin_cross_overlap.txt`) |
| AmbientSounds and SPR | No | Yes. Default `evaluate_ambient_sounds` false leaves ambient sounds unprocessed. No shared Mixin target | Measured by reading |
| SPR and Audio Improvements | No (but both bend attenuation) | Probably. Both hook `Channel.play` (HEAD), `Channel.setSelfPosition` and `Channel.linearAttenuation` (`@ModifyVariable` at HEAD plus RETURN inject on both sides): shared, not a hard conflict by the pack's definition, but the order matters. AI ships High and Low priority Channel mixins (inference: built for ordering). The AI author says v2.0 fixed "having both installed disables Sound Physics" (issue 9, 2026-09-05) | Mixin: Measured by reading. Compatibility: Claimed |
| Audio Improvements and Vanilla Backport (installed) | Partly: AI's custom music frequency replaces the vanilla frequency option, as does Backport's music frequency | AI's Redirects on `MusicManager.tick` and `stopPlaying` hit the field `nextSongDelay`; Backport only injects (HEAD and `SoundManager.isActive`), so they load together. Which one wins at run time was not tested | Measured by reading; behavior inference |
| AmbientSounds and Audio Improvements | No | Yes. No shared Mixin target | Measured by reading |

## Installed mods that already cover a function

- Music: shipped `soundCategory_music:0.0` (the user, 2026-11-27) plus Vanilla Backport (music frequency, fade, toast and pause hooks). AI's music features add little while music is at 0 % (inference).
- Unfocused or hidden-window volume: Dynamic FPS (`dynamic_fps.json`: unfocused volume 25 %, invisible 0).
- Sound cost: Flerovium hooks `SoundEngine.play` to skip work, AsyncParticles moves sound-engine access off the render thread (both read from the Mixin index). Not a sound-quality mod.
- Not installed anywhere: ambience, reverb or occlusion, footsteps, UI sounds, per-sound volume, sound limit. RSLS and Sound Culling were scanned on 2026-11-25 and not added (`.claude/refs/notes.md`, "Reviewed 2026-11-25: optimization gaps"); no decision is recorded.
- jtrans (installed) lists `extrasounds`, `sound_physics_remastered` and `sounds` as optional "AFTER" dependencies in its `mods.toml`; it probably carries Japanese text for their screens (inference).

## Hard-conflict scan (Mixin) against the installed jars

Method: Mixin annotations parsed from the class files (never run) of the 175 installed jars that match the metafile names in `mods/` plus TACZ 1.1.8-hotfix2 (the local copy had TACZ 1.2.0-hotfix, so the metafile's file was downloaded). Hard conflict = the same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a method another mod hooks. Files: `scripts/mixin_index.py`, `data/mixin_installed.csv` (6,852 rows), `data/mixin_candidates.csv`, `data/mixin_overlap_candidates_vs_installed.csv`, `data/mixin_overlap_summary.txt`.

Result: 0 hard conflicts for all five. The first rule (same method plus any Redirect) flagged 9 distinct pairs; reading the invoke targets showed different calls each time:

- SPR `Library.init` Redirect of `ALC10.alcCreateContext` against Superb Warfare `Library.init` (HEAD inject plus Redirect of `Mth.clamp(III)I`): same method, different calls. Both rewrite OpenAL setup (context and source count), so this is the pair to test (Superb Warfare appears to raise the source limit, inference).
- AI `SoundEngine.play` Redirect of `Map.put` against Botania (HEAD and RETURN injects), Flerovium (inject at `SoundInstance.resolve`) and AsyncParticles (`@WrapMethod` on `play`): different calls.
- AI `MusicManager.tick` and `stopPlaying` Redirect of the field `nextSongDelay` against Vanilla Backport injects: different hook kinds.
- AI `Minecraft.tick` TAIL inject against AsyncParticles Redirect of `ParticleEngine.tick()`; SPR `Minecraft.clearLevel` HEAD inject against FastQuit Redirect of `IntegratedServer.isShutdown()`: different calls.
- Shared plain injects: AI and Immersive Vehicles on `Listener.setListenerPosition`; ExtraSounds and Sounds with Punchy!, Punchy! Moves, Steam 'n' Rails, Superb Warfare, Small Ships, Chloride, Debug Keybind, Seamless Loading Screen and Vanilla Backport on screen and input handlers; AmbientSounds shares nothing.

Limits: Dynamic FPS uses SRG method names (`m_120312_`, `m_120276_`) so name matching skipped it (its hooks are HEAD injects, inference). Jar-in-jar contents were not scanned. A scan says nothing about behavior, registries or run-time order. Not run in the game.

## Known problems on this stack (GitHub, Measured: titles and states only)

See `gh_issues.md`. In short:

- AI issue 8 (open): "TACZ Guns sound get muffled when fired", no maintainer answer; TACZ is installed.
- SPR: "Mod unsafely accesses client world off-thread" (issue 172, closed; a Create ghost-belt case with Embeddium; the 1.20.1 source has `level_clone_*` keys and `unsafe_level_access` false, so a mitigation exists in the code). "Null reference issue in SourceMixin" (issue 326, closed 2026-02-16) and "Severe FPS drops with many entities in a confined area" (issue 345, closed 2026-09-20): whether the 1.20.1 build of 2025-09-25 has these fixes was not checked; the branch is named `outdated/1.20.1` (inference: no longer maintained).
- ExtraSounds issue 63 (open): sounds with Sophisticated Backpacks (not installed).
- No issue was found for Distant Horizons, Oculus, Embeddium, Touhou Little Maid or Superb Warfare against any of the five (search by keyword, not exhaustive).
- Create 6.0.8 declares no incompatibility with SPR (its `mods.toml` lists only Forge, Minecraft, Flywheel, Ponder and JEI).

## Performance

Nothing measured. By reading: SPR casts up to 32 environment rays with 4 bounces plus up to 16 occlusion rays per evaluated sound, on a cloned copy of the nearby level; this is the only candidate with a per-sound compute cost, and the pack has sound-heavy scenes (TACZ and Superb Warfare gunfire, Create machines, vehicles, large mob counts). AmbientSounds costs 53 MB of download and memory for its sound files (inference: loaded on demand) and one ticking engine. ExtraSounds and Sounds react to input events (negligible, inference). AI adds buffer conversion for mono sounds and OpenAL hooks on every source (small, inference).

## Competitors by category (Forge 1.20.1, Modrinth, Measured 2026-12-01)

| Category | Mod | Downloads | Newest Forge 1.20.1 file | Note |
| --- | --- | --- | --- | --- |
| UI sounds | ExtraSounds Next | 2.14 M | 1.5.6, 2026-08-07 | candidate |
| UI sounds | Sounds | 20.4 M | 2.2.1, 2024-11-27 | candidate |
| UI sounds | Satisfying Buttons | 2.0 M | 1.1.2, 2024-09-17 | button clicks only |
| Block and step sounds | Quality Sounds | 1.36 M | 1.5.0, 2023-10-19 | needs Cloth Config; frozen |
| Sound add-on | More Sounds | 774 k | 0.3.1, 2026-04-05, beta | add-on of the Sounds mod (its description), both sides |
| Ambience | AmbientSounds | 42.1 M | 6.3.11, 2026-10-19 | candidate |
| Ambience | Ambient Environment | 10.1 M | 11.0.0.1, 2023-06-20 | frozen |
| Ambience | Euphonium | 2.88 M | 1.0.3, 2024-08-25 | backfork of Charmonium; needs two libraries |
| Ambience | MAtmos | 112 k | 7.9, 2026-11-25 | needs one library, required on both sides |
| Ambience | Tense Ambience | 663 k | 2.0.0, 2026-01-03 | cave tension |
| Reverb and occlusion | Sound Physics Remastered | 58.2 M | 1.5.1, 2025-09-25, alpha | candidate |
| Reverb and occlusion | Sound Physics Perfected | 614 k | 1.17.5, 2026-08-01 | "ray tracing implementation" (author text); needs YACL; not read |
| Footsteps | Presence Footsteps [FORGE] | 1.12 M | 1.0.0, 2025-12-31, beta | the only footstep mod the scan found; newer files are for 1.21.1 |
| Sound limit and performance | RSLS | 3.57 M | 1.2.3, 2026-11-19 | see `.claude/refs/notes.md` |
| Sound limit and performance | Sound Culling | 319 k | 2.1.0, 2026-10-18 | client only |
| Volume and muting | Extreme Sound Muffler | 5.34 M | 3.51, 2026-01-16 | per-sound volume |
| Volume and muting | Sounds Be Gone | 4.69 M | 1.2.5, 2024-04-02 | per-sound muting |
| Volume and muting | Mod Sound Volume Options | 31 k | 1.0.8, 2025-06-17 | per-mod volume |
| Music | Reactive Music, Constant Music, True Adaptive Music, Immersive Music Mod | 7.6 M, 1.57 M, 102 k, 693 k | 2026-07, 2026-11, 2026-11, 2025-11 | not read; the user set music to 0 % |
| Resource pack (no mod) | Enhanced Audio (Sound Pack), Enhanced Audio: Ambience | 3.4 M, 172 k | 2026-04-04 | no code; pack order and `pack_format` need the pack's rules |

## Conditional recommendation

- Ambience wanted: add AmbientSounds 6.3.11 (`side = "client"`, CreativeCore already installed, no Mixin overlap, no key). It leads every axis: 42 M downloads, 35 Forge 1.20.1 releases, newest 2026-10-19.
- UI sounds wanted: add ExtraSounds Next 1.5.6 (`side = "client"`), not Sounds: it is maintained, small, has no extra library to install and integrates with the installed JEI, EMI and AE2. Sounds is the only one of the two with world-action effects (cake, bow, repeater and others); if those are wanted, use a resource pack or accept Sounds' frozen build and add MRU (beta).
- Reverb or occlusion wanted: hold SPR until it is tested in a scratch instance with TACZ and Superb Warfare gunfire, a Create machine room and a crowd of mobs; read Sound Physics Perfected first, since SPR's 1.20.1 build is alpha on an `outdated/` branch while SPP is active. The choice between the two is not settled by the evidence here.
- Audio Improvements: skip by default. Add only if the user wants speed-of-sound delay for gunfire and explosions, Doppler, or music-disc fade; if added, leave its music frequency off so Vanilla Backport's option stays in charge, and note that its logarithmic volume sliders default to on.
- Install at most one of ExtraSounds and Sounds. Never both.

## Settings the mods would need

- None of the five needs a setting switched on to work (Measured by reading for SPR and AI; ExtraSounds and AmbientSounds defaults were not read). Per the project rule write only keys that differ from defaults, and no hardware-dependent values.
- If shipped, these are client settings: `config/defaultoptions/extra/config/`. Check the first-launch log for a `Populated <file>` line per file: a mod that creates its file before Default Options runs (Chloride and Oculus did) is skipped, and SPR creates its config at start-up (inference), so its file may need `config/` instead. File names and locations were not read for any candidate (SPR: its 1.20.1 source uses a `ConfigBuilder` in the mod's config folder).
- No key binding: none of the five registers one (Measured by reading, string search; one ExtraSounds class mentions `KeyMapping` and was not read), so the pack's key rule (`.claude/refs/notes.md`, "Key Binding Mods") is not touched.

## What the user must decide

1. Which functions are wanted: ambience, UI sounds, reverb and occlusion, music tweaks, speed of sound.
2. ExtraSounds Next or Sounds for UI sounds (not both).
3. SPR or Sound Physics Perfected, and whether to test before adding.
4. Whether AmbientSounds' 53 MB client download is acceptable.

## Not checked

- CurseForge for every candidate (newer files may exist there); CurseForge was not crawled.
- Config file names and defaults of ExtraSounds and AmbientSounds; whether ExtraSounds' one `KeyMapping` class registers a key.
- Whether SPR 1.5.1 (alpha, 2025-09-25) has the 2026 fixes for issues 326 and 345; Sound Physics Perfected, Presence Footsteps, MAtmos and the resource packs were not downloaded or read.
- Anything at run time: TACZ and Superb Warfare gunfire with SPR, Distant Horizons, Oculus, Create, Touhou Little Maid, the OpenAL source limit with Superb Warfare's `Library` mixin, frame cost.
- Mixin hooks inside jar-in-jar files and non-Mixin hooks (Forge events, sound-event registries).
- Footstep mods beyond Presence Footsteps: the Modrinth search for "footsteps" and "footstep" returned only that one; mods that do not use those words were not found.

## Files

`00_scope.md`, `products.csv` (243 rows), `sources.md`, `coverage_report.md`, `gh_issues.md`, `scripts/` (Modrinth fetch and scan, Mixin reader and overlap scripts), `data/` (API extracts, Mixin indexes and overlap results).
