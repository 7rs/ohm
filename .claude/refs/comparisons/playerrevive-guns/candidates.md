# playerrevive-guns: candidates (Step 1)

Question: "[TaCZ/SBW] PlayerRevive gun mod compitability" (Modrinth `taczsbw-playerrevive-gun-mod-compitability`, 1.0.4) against the problem that a downed player can still fire TaCZ and Superb Warfare guns and is immune to mobs while bleeding, and against the other ways to handle that (revive mods that handle guns themselves, and "no mod").

Filter: Forge 1.20.1 build (listing; the jar's `mods.toml` is read in the profiler), no known conflict with Embeddium and Oculus (records checked: none for these mods). For the alternatives the caller set 10,000 downloads or more; the revive mods below are also limited to a downed-state revive (a relevance judgement, listed in the exclusions).

Candidates (4 or more, so the run stops here: "Next" below).

| Name | Slug | Kind | Modrinth | CurseForge | Repository | Forge 1.20.1 file the listing shows | Downloads (Modrinth / CurseForge) | Status |
|---|---|---|---|---|---|---|---|---|
| [TaCZ/SBW] PlayerRevive gun mod compitability | taczsbw-playerrevive-gun-mod-compitability | add-on (PlayerRevive) | https://modrinth.com/mod/taczsbw-playerrevive-gun-mod-compitability | not found (no CurseForge page seen) | https://github.com/thefakedevs/PlayerRevive_TaCZnSBWcomp (Modrinth link) | `playerrevive_compat-1.0.4-daf51f2.jar`, 1.0.4, 2026-08-09, sha1 `bd7596d7...`; requires `ABIMzABM` (PlayerRevive), optional `Cd3DYqzn` (Superb Warfare), `SzzJttH8` (TaCZ) | 72,376 / not checked | Claimed until read |
| Incapacitated | incapacitated | revive (downed state, crawling; revived by a friend) | https://modrinth.com/mod/incapacitated | https://www.curseforge.com/minecraft/mc-mods/incapacitated | https://github.com/CartoonishVillain/Incapacitated | `incapacitated-1.20.1-1.4.4.2.jar`, 2023-07-15 (Modrinth lists Forge 1.20.1 as the newest 1.20.1 Forge file) | 200,383 / 744,735 | Claimed until read |
| Revive Me! - Player Revival Mod | revive-me | revive (fallen state, needs Invocore) | https://modrinth.com/mod/revive-me | https://www.curseforge.com/minecraft/mc-mods/revive-me | https://github.com/Cycro54/Revive_Me | `revive_me-1.20.1-4.9.2.jar`, 2026-10-31; requires `J07on8wS` (Invocore, per its page) | 41,090 / 529,863 | Claimed until read |
| Hardcore Revive+ Classic | hardcore-revive-plus-classic | revive (ghost after death, a teammate revives; Hardcore mode only) | https://modrinth.com/mod/hardcore-revive-plus-classic | not found | not found (Modrinth Discord only) | `hardcore-revive-plus-1.7.1.jar`, 2024-12-02, loaders on Modrinth: fabric, forge, neoforge, quilt | 25,305 / not checked | Claimed until read |
| Hardcore Revival | hardcore-revival | revive (K.O. state with a timer; a teammate saves it) | not found on Modrinth (a different "Hardcore Revival Mod - Totem Respawn, Team Revives", 521 downloads, is not this one) | https://www.curseforge.com/minecraft/mc-mods/hardcore-revival | not found (a web search found no GitHub source) | `hardcorerevival-forge-1.20.1-20.1.19.jar`, CurseForge file 8849484, uploaded 2026-09-10 (CurseForge API) | not on Modrinth / 7,773,736 | Claimed until read |

"no mod" (not counted): PlayerRevive's own config only (`config/playerrevive.json`, installed PlayerRevive 2.0.31, slug `playerrevive`). It is the installed mod's own options: `bleedInSingleplayer = true` is shipped. Which options the jar has, and whether any of them touches guns, is for the profiler. Claimed: the installed mod does not stop TaCZ or Superb Warfare fire (the brief's reading, to verify).

Excluded (the reason for each):

| Name | Slug | Downloads | Reason |
|---|---|---|---|
| Bleedout (Revive system) | bleedout | 3,602 (Modrinth) | Below 10,000 downloads. Forge 1.20.1 build 1.1.2 exists. |
| Better Revive | better-revive | 4,036 (Modrinth) | Below 10,000 downloads. Forge 1.20.1 build 2.2.4 exists. |
| Revive By Death | revive-by-death | 2,355 | Below 10,000 downloads. |
| Chaos Player Revive | player-revive-mc | 2,199 | Below 10,000 downloads. |
| Revive Through Grass! [PlayerRevive add-on] | revive-through-grass | 2,735 | Below 10,000 downloads; a PlayerRevive add-on for grass, no gun handling seen in the description. |
| Totem Before PlayerRevive | totem-before-playerrevive | 1,824 | Below 10,000 downloads; Modrinth marks the client side unsupported. |
| Bleeding | bleeding | 1,430 | Below 10,000 downloads; a bleeding source, not a revive. |
| Saro's Player Ragdoll | saros-player-ragdoll | 64,050 (Modrinth) | Forge 1.20.1 build 2.0.6 exists and the count passes, but it is a ragdoll at lethal damage, not a downed-state revive (its page). Relevance, not the filter. |
| 3rd Life+ | 3rd-life-plus | 31,953 | Forge 1.20.1 build 1.1.3 exists, but it is three lives and a spectator state after the third death, not a downed state. Relevance. |
| TaCZ: Bleeding | tacz-bleeding | 64,620 (Modrinth) | Forge 1.20.1 build 1.7 exists, but it is a bleeding source (5 % of physical damage), not a revive. Relevance. Held in `.claude/refs/notes.md` (Bandagez section) and not part of this question. |
| Vantage Tacz Compat, TaCZ: TES Compat and other TaCZ or Superb Warfare add-ons | various | below 10,000 or not revive | No other PlayerRevive compat add-on for TaCZ or Superb Warfare was found in the Modrinth searches "playerrevive", "tacz" and "superb warfare" (Forge 1.20.1 facet). The other TaCZ add-ons are not revive mods. |

Records: the notes and issues entries are in the brief. `.claude/refs/notes.md` holds no entry for Incapacitated, Revive Me!, Hardcore Revive+ Classic, Hardcore Revival or Saro's Player Ragdoll (checked by grep).

Installed jars (Step 2, the index for every profiler):
- Metafiles: 196 in `modpacks/ohm/mods/` (the working tree of `mod/gameplay-tuning`, uncommitted changes included). Every one has a jar in the work folder and its hash matches (196 of 196). The jars in `/tmp/claude-0/s/567762535912/scratchpad/work/jars` are the committed state; for the four metafiles changed in the working tree, the new jars were downloaded from the metafile URL and hash-checked: `tacz_sewv-0.1.8.jar` (Combined Arms, the pack's new version; 0.1.7 is in the work folder but not used), `touhou_little_maid_spell-1.9.4.2` (1.9.4.0 not used), `ad_astra-forge-1.20.1-1.15.21.jar` (the notes say Ad Astra is pinned at 1.15.20; the working tree says 1.15.21; the index uses 1.15.21, check), `bedrockoid-0.2.jar` (was 0.1.2) and `DoggyTalentsNext-1.20.1-1.19.3.jar` (was 1.19.2). The jars that changed are in `<work dir>/installed-extra/`.
- `dl_installed.py` was not run: it would download the 196 jars again into per-slug folders, and the caller said to read the existing ones. The hash check above is its equivalent.
- Mixin index: `<work dir>/installed-mixins.tsv`, 11,278 rows from 151 jars (mixin_scan.py; nested jars read). Rows of the replaced versions were removed.
- Manifest: `<work dir>/installed-manifest.tsv` (slug, filename, location, hash ok).

Work directory: `/tmp/claude-0/s/567762535912/scratchpad/research/playerrevive-guns`
Scripts: `/home/user/ohm/.claude/refs/comparisons/playerrevive-guns/scripts/` (`dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py`)

Problems: none in the hash check after the two replacements above. The Modrinth search for "revive" returned 73 KB of hits and was read only by its names. Hardcore Revival has no Modrinth or GitHub page found; the profiler checks CurseForge through `https://api.cfwidget.com/minecraft/mc-mods/hardcore-revival`, and the file itself must come from CurseForge's CDN (`https://mediafilez.forgecdn.net/...`).

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".
