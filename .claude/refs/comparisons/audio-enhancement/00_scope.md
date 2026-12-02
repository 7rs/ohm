# Scope: audio enhancement mods

- Question (from the user, translated): add sound-enhancing mods; among the five named, which overlap, which is better, or neither, and for each of them is there a competitor.
- Market: Forge 1.20.1 mods (and sound resource packs as the "no mod" option) on Modrinth. CurseForge was not crawled.
- Candidates: extrasoundsforge, ambientsounds, sound (Sounds by IMB11), sound-physics-remastered, audio-improvements.
- Baseline: installed mods that cover the area (`.claude/refs/list.md`): none for ambience, reverb, footsteps or UI sounds; music is at 0 % in `options.txt`; Dynamic FPS handles unfocused volume; Vanilla Backport has music frequency and fade hooks. "No mod" is a candidate (vanilla settings, config, or a sound resource pack).
- Hard constraints (the project's): a Forge build for 1.20.1; every required dependency installable; no new default key on the keys the pack reserves (`.claude/refs/notes.md`, "Key Binding Mods"). The Distant Horizons rule applies to shader packs only and does not apply here.
- No weights, curves or tiers: the result is a fact table plus a conditional recommendation (the caller gave none).
- Open questions that Step 0 would ask the user: which functions are wanted (ambience, UI sounds, reverb, music tweaks, speed of sound); the acceptable client download size (AmbientSounds is 53 MB); whether to test SPR before adding.
- Evidence levels: Measured, Measured by reading, Claimed, inference (see `comparison.md`).
- Tools used: Modrinth API (project, versions, search), `gh api` (repository state, source of config classes, issues), `7z` and `unzip` (jars, read as data only), a small Mixin annotation reader (`scripts/mixin_index.py`, run with `uv run python -I`; it parses class bytes and never loads them). The installed jars were read from the local Prism instance `ohm-1.0.0` (read only); its file names match the metafiles in `mods/` except TACZ (1.2.0-hotfix there, 1.1.8-hotfix2 in the metafile).
