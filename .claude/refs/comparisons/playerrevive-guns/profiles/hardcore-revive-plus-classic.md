# Profile: Hardcore Revive+ Classic (`hardcore-revive-plus-classic`)

Topic: `playerrevive-guns`. Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns/hardcore-revive-plus-classic/` (jar, unzipped copy, Mixin scan, overlap file).

Top of profile: the newest 1.20.1 file is a Forge jar whose `mods.toml` declares no Minecraft range and `loaderVersion = '[25,)'` (Measured by reading). It is a datapack in a jar: its only class is an empty constructor. Whether 1.20.1 loads its datapack (`pack_format` 26, see section 2) was not run in game. No stopper found in the files. The candidate does not do what the question needs (no downed state, no gun or mob hook), see section 4 and the Report below.

## 1. Identity

- Name: Hardcore Revive+ (Modrinth title "Hardcore Revive+ Classic"; the jar's `mods.toml` displayName is "Hardcore Revive+").
- Slug: `hardcore-revive-plus-classic` (Modrinth). Modrinth project id `QLHPapZP`.
- Kind: mod on Modrinth (its 1.20.1 file is a Forge/Fabric/Quilt/NeoForge jar), but the content is a datapack: `data/hcrplus/` with `mcfunction` files and tags, and no Java logic (Measured by reading).
- Modrinth: https://modrinth.com/mod/hardcore-revive-plus-classic (Measured, API).
- CurseForge: none found. `https://api.cfwidget.com/minecraft/mc-mods/hardcore-revive-plus-classic` returns 404 (Measured). curseforge.com itself answers 403 to curl, so this was not checked on the site.
- Repository: none. Modrinth `source_url` and `issues_url` are null (Measured, API). Jar `mods.toml` has no `issueTrackerURL`.
- Official site: none. The jar's `displayURL` is `https://modrinth.com/datapack/hardcore-revive-plus` (Measured by reading), a Modrinth page of another path. Wiki: none. Modrinth Discord `discord.gg/2698cavvue` and Buy Me a Coffee are linked on the page (Measured, API). They are not an official site or wiki.
- Author: StapleTT (jar and Modrinth team).

## 2. Release

Newest 1.20.1 file on Modrinth (the only 1.20.1 entries are listed by `game_versions` containing `1.20.1`; the newest of them is the one below):

- Version: `1.7.1+mod` (version id `YOln6w1C`), published 2024-12-02 22:45:49 UTC, type `release`.
- File: `hardcore-revive-plus-1.7.1.jar`, 36,463 bytes.
- Hashes (Measured, downloaded and hashed): sha1 `3715c35707602f9fe54149f4b6e3bf2a569f1f43`, sha512 starts `167dbaa3495d8d160cbfc0c5064deb9e`. Modrinth reports the same sha1.
- Loaders listed: fabric, forge, neoforge, quilt. Game versions listed: 1.18 to 1.20.4 (for this version).
- Dependencies on Modrinth: none (Measured, API).
- Name clash: the `hardcore-revive-plus-1.7.1.jar` name is also a different file for 1.21.2 and 1.21.3 (version `1.7.1+mod`, sha1 `1b898877d7c66a8e5155fa09d8928c16391de510`, published the same day). The metafile must hold the sha1 of the 1.20.1 file above, not the 1.21 one, which is the one the brief's listing showed (Measured, API). Do not take the listing's hash.
- Loader and range from the 1.20.1 jar (Measured by reading `META-INF/mods.toml`):
  - `modLoader = 'javafml'`, `loaderVersion = '[25,)'`, `license = 'Apache-2.0'`, `showAsResourcePack = false`.
  - One mod entry: `modId = 'mr_hardcore_reviveplus'`, `version = '1.7.1'`, `updateJSONURL = 'https://api.modrinth.com/updates/QLHPapZP/forge_updates.json'`.
  - No `[[dependencies]]` block, so no Minecraft range and no mod dependency is declared (Measured).
  - `loaderVersion [25,)` is satisfied by Forge 47.4.28 (inference: the range is a lower bound on the Forge major version, 47 >= 25).
  - The jar also ships `fabric.mod.json`, `quilt.mod.json` and `META-INF/neoforge.mods.toml`. Forge ignores them (Measured by reading).
- `pack.mcmeta`: `pack_format` 26 (Measured). The 1.20.1 datapack format is 15 (the pack's own rule, `CLAUDE.md`). 26 is, from memory, the 1.20.3 or 1.20.4 data format (inference, not checked against Minecraft's version table). So the data is written for a later version than 1.20.1, and the 1.20.1 build label rests on the author's Modrinth tag.
- Latest release of any line: `1.7.4` (2025-01-07, for 1.21.2 to 1.21.4 only, datapack and mod files). So the 1.20.1 build is older than the newest release by 13 months (Measured, API).
- Loads on Forge 1.20.1: not run in game. The Forge side (mod loading) reads as fine from `mods.toml` (inference). The datapack's `pack_format` 26 against 1.20.1 is not checked.

## 3. Downloads and future

- Downloads: Modrinth 25,309 total (API, counted 2026-12-06). The 1.20.1 file alone: 17,667 (Measured, API, version `downloads`). CurseForge: not found (see section 1), so the count is `MR` only.
- Last release: 1.7.4, 2025-01-07 (Measured, API). About 23 months before 2026-12-06.
- Last commit: no public repository (`-`).
- Modrinth project `updated`: 2025-01-07 (Measured, API). Followers: 49.
- Open and recent issues: no issue tracker linked (Measured, API). Modrinth discord is the only feedback channel listed (Claimed).
- Direction: the Modrinth page lists no roadmap (Claimed, by absence). The changelog of 1.7.x lists only resets and command changes (Measured, API `changelog`).

## 4. Function

- What it is for (Claimed, the Modrinth description): "An add-on to your world that allows you to revive your friends in Hardcore Mode."
- What the page says it does (Claimed): on death in Hardcore, the player becomes a ghost (a spectator that can interact with the world); another player crafts a Soul Charm and throws it at the ghost to revive it. A Life Jelly potion gives two extra hearts until death. Ghosts can possess players or mobs for buffs or debuffs. "You need Hardcore mode enabled for this to work!" (Claimed).
- What the files do (Measured by reading the datapack, `data/hcrplus/`):
  - `minecraft:tick` runs `hcrplus:main` every tick; `minecraft:load` runs `hcrplus:reload` (`data/minecraft/tags/functions/tick.json`, `load.json`).
  - `main` sets two gamerules every tick: `doImmediateRespawn false` and `spectatorsGenerateChunks true`.
  - Revive: a thrown item with NBT `Revive:1` picked up or near a spectator within 3 blocks tags that spectator; the ghost is set to survival, and debuffs are applied for 60 ticks (slowness, weakness, glowing, hunger, mining fatigue; poison 2 ticks) if `hcrReviveDebuffs` is 1 (Measured).
  - Death: `execute as @a[scores={deaths=1..}] run function hcrplus:death` resets the `deaths` and `lifeJelly` scores. Spawn point is set at the death position (Measured).
  - Ghosts: spectators within 0.5 blocks of a non-player entity give it `TicksFrozen` 140 and wither for 3 seconds (Measured). Survival players within 1 block of a spectator get strength, speed, resistance and glowing for 1 tick each tick (Measured).
  - Soul Charm: a `ghast_tear` item with `Revive:1` and the vanishing curse, given to the crafter after the recipe, and poison, slowness, weakness and hunger debuffs for the crafter if `hcrSoulCharmDebuffs` is 1 (Measured).
  - Life Jelly: a potion with `CustomPotionColor`, mending, and +4 max health per attribute `generic.max_health` set to 24 for players with `lifeJelly` 1 (Measured).
- What it does not do (Measured by reading): it has no Java code in the 1.20.1 jar. The one class `com/modrinth/QLHPapZP/ModrinthWrapper.class` has only a constructor that calls `Object.<init>` (Measured with `javap -p -c`). So:
  - no downed or bleeding state (a death is a spectator state, with no timer and no crawling);
  - no hook on any damage, shoot, attack or item-use event; no reference to TaCZ, Superb Warfare, LR Tactical, PlayerRevive or Maid Useful Task (the jar has no such reference: 82 entries, one class);
  - no check of the difficulty or the hardcore setting: `grep -ri hardcore data/` finds only text (titles, messages), and no `execute if difficulty` or similar (Measured). The "Hardcore only" statement is Claimed.
- Where the description and the source disagree: the description calls it a revive mod with "ghosts" that can "interact with the world"; the source gives a spectator (vanilla rules for spectators: they do not use items or attack, Claimed from vanilla, not checked in game). The page says Hardcore is required; the functions run whatever the difficulty (Measured). The `_settings` text reads "[v1.7.1]" and "Hardcore Revive+" (Measured).
- Category: Modrinth categories `adventure`, `game-mechanics`, `utility`; additional `magic` (Measured, API).
- Settings: in-game through `/function hcrplus:_settings`, stored as scoreboard values (`hcr_settings`), not a config file (Measured). Nothing to ship in `config/`.

## 5. Defaults

- Default settings set on the first load (`main`, only when `hcrLoaded` is not 1): `hcrLifeJelly` 1 (Life Jelly on), `hcrSoulCharmDebuffs` 1, `hcrReviveDebuffs` 1 (both debuffs on) (Measured).
- Doing so: Life Jelly and both debuffs are on by default. The main feature (revive by Soul Charm) is on from the first load (Measured).
- Gamerule defaults forced on every tick: `doImmediateRespawn false` (a death shows the death screen, no instant respawn), `spectatorsGenerateChunks true` (Measured). They apply to the world the datapack is loaded in, not to the player.
- Key bindings: none. The mod has no key mapping and ships no `keybindings.txt` entry. Against the key rule in `.claude/refs/notes.md`: nothing to check (Measured).
- Config keys: none (no config file, no `mods.toml` config, no Mixin config).

## 6. Dependencies and side

- Required mods: none declared in `mods.toml` or on Modrinth (Measured). Nothing to install and nothing to remove.
- Optional: none.
- Minecraft range in `mods.toml`: none (Measured). The 1.20.1 tag is the author's Modrinth label only.
- Forge loader range `[25,)`: satisfied by Forge 47.4.28 (inference).
- Side: the jar has no `clientSideOnly` flag and no client code. The datapack is read by the server (the functions run there). Modrinth environment: client optional, server required (Measured, API `client_side` and `server_side`). Set `side = "both"` (inference: the client needs the mod only so that its jar matches the server).
- Not installed beside it: PlayerRevive is not a dependency of this mod, and this mod is not a dependency of anything installed (Measured by the index: no installed jar names `hcrplus` or `mr_hardcore_reviveplus`; the index is `installed-manifest.tsv`).

## 7. Conflicts with the installed mods

- Same function: the question's PlayerRevive is the installed revive mod. This mod does a different revive (the ghost is revived by a Soul Charm; PlayerRevive revives a bleeding or downed player). The two are not the same design (Measured by reading the source and PlayerRevive's own `PlayerRevive.class` names, read earlier in the topic).
- If it replaced PlayerRevive (the question's case), these installed parts depend on PlayerRevive (Measured by class references in the jars, `grep` for `team/creative/playerrevive` in the class files):
  - Maid Useful Task 1.4.2: one class, `studio/fantasyit/maid_useful_task/behavior/PlayerReviveBehavior.class`, references PlayerRevive. Its `mods.toml` declares `playerrevive` `[2.0.16,)` as optional (`mandatory=false`, not required, which corrects the brief's wording). What the behaviour does without PlayerRevive: not run (inference: the class fails only when that behaviour runs).
  - Combined Arms (`tacz_sewv` 0.1.8): `MixinReviveEventServer` injects into `ReviveEventServer` (the injection target `team/creative/playerrevive/server/ReviveEventServer`). It is listed in `tacz_sewv.playerrevive.mixins.json` with `required: false` and a plugin `PlayerReviveMixinPlugin` that extends `AbstractSoftDepMixinPlugin` with the string `playerrevive` (Measured in the jar). Inference: without PlayerRevive the plugin skips that mixin, so the game does not crash on it, but the single-player forced revive (`forceSingleplayerRevive`) does nothing.
- Options the installed mods already ship: PlayerRevive's own config (`config/playerrevive.json`, `bleedInSingleplayer = true` in the pack). This mod has no option that covers the bleed; it has none that covers guns or mobs.
- Mixin scan against `installed-mixins.tsv`: the candidate's jar has no Mixin config, so the scan (`mixin_scan.py`) read 0 rows from 0 jars (Measured). `mixin_overlap.py` produced no overlap row against the 151 installed jars in the index (Measured: the output has only its header line). Hard conflicts: 0 of 151 installed jars.
- Gun mods (TaCZ 1.2.0-hotfix, Superb Warfare 0.8.9.2, LR Tactical 0.3.0): no hook, no reference, no effect on their shoot packets (Measured, 0 class references to `com/tacz` or the Superb Warfare packages; the jar has one class).
- Datapack overlap with installed packs (not checked): the datapack namespace is `hcrplus`; its tags add to `minecraft:tick` and `minecraft:load`, which merge with other packs' tags (inference: tags merge, they do not replace). Its scoreboard objectives `health`, `deaths`, `lifeJelly` and `hcrLoaded`, `hcrSoulCharmDebuffs`, `hcrReviveDebuffs`, `hcrLifeJelly` are created in `reload` (Measured). No other installed datapack was read for the same names. Not checked.
- Gamerule overlap: `doImmediateRespawn` is set to `false` every tick while the datapack is loaded. An installed mod or pack that sets the same gamerule would fight with it (inference). Not checked against the installed set.

## 8. Issues

- No issue tracker is linked (Measured, API `issues_url` null). No GitHub or other repository was found (Measured).
- Negative points, from the Modrinth page and the jar only: none stated. Modrinth reviews were not read (no API access used for them). Not checked.
- By heading:
  - compatibility: the 1.7.1 `pack_format` 26 against 1.20.1 format 15 (Measured, not run in game).
  - conflicting: none found in the jar (Measured). Design conflict with PlayerRevive: the two model the death differently (ghost after death against a downed state before death). Inference.
  - bugs: none recorded (not checked).
  - heavy: the tick functions scan all players and mobs every tick (`@e[type=!minecraft:player,distance=..0.5]`, `@a[gamemode=spectator]`) (Measured). No load measured.
  - complicated: the datapack uses 1.20.5 and later item-component forms? Not checked.
  - game balance: Life Jelly (+2 hearts until death, +4 absorption, regeneration) and Soul Charm debuffs are on by default (Measured). The ghost possession buffs and the mob freeze (TicksFrozen 140) change combat (Measured).

## 9. Checks

`Func` ✓ (read from the datapack source and the jar; no run in game) · `Future` ✓ (Modrinth API; no repository) · `DL` MR (CurseForge not found) · `Build` ~ (`mods.toml` read; loads on Forge 1.20.1 not run; `pack_format` 26) · `Conf` ✓ (151 installed jars in the index, 0 rows, 0 hard conflicts).

## 10. Not checked

- Run in game: no instance was started, so neither the 1.20.1 datapack load nor the revive flow was seen.
- `pack_format` 26 accepted by 1.20.1 or not: not checked.
- Vanilla spectator rules (no item use, no attacks): taken as vanilla, not tested here.
- Modrinth reviews and the CurseForge page (curseforge.com answers 403 to curl; the API has no entry).
- Other installed datapacks for overlapping names, tags or gamerules: not read.
- The Maid Useful Task behaviour without PlayerRevive: class references only, not run.
- Whether `doImmediateRespawn` and the `_settings` menu clash with the pack's current gamerule settings: not read in the pack.
- The 1.7.1 build for 1.21.x (sha1 `1b898877...`) was not read beyond its hash and listing: not 1.20.1, so not the candidate for this pack.
