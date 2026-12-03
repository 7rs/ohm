# Issues read for Cracker's Wither Storm Mod (2026-12-03)

Source: the mod's own tracker, `github.com/nonamecrackers2/crackers-wither-storm-mod/issues` (read through WebFetch; the GitHub API was not reachable from this session, so state, dates and comment counts come from the rendered page). Measured by reading the page, not through the API.

The issue numbers in `.claude/refs/notes.md` (line 144) and `.claude/refs/comparisons/index.md` (lines 118 and 297) are numbers of THIS tracker, not of Distant Horizons or Oculus. In the other trackers they are not Wither Storm reports: `gitlab.com/distant-horizons-team/distant-horizons/-/issues/2505` returns 404, `github.com/Asek3/Oculus/issues/2293` returns 404, and `github.com/IrisShaders/Iris/issues/2293` is an unrelated closed report about path-traced shaders.

| # | Title (short) | State | Opened | Labels, milestone | What it says / last activity |
| --- | --- | --- | --- | --- | --- |
| 2505 | Wither Storm vanishes when far away using DH | Open | 2025-07-31 | 1.20.1, Bug/Errors, Compat; 5 comments | Reporter: 4.2.1, Forge 47.4.0, OptiFine installed, DH version not stated. Maintainer (2025-08-04): cause is DH's dither fade, needs "proper DH support", no fix. A user (2025-11-30) reports the same with Oculus, Embeddium and DH. No workaround confirmed. |
| 2293 | Distant render layers are broken with Oculus | Open | 2024-11-10 | 1.20.1, Bug/Errors, Compat; milestone "Renovation (1.20.1)" in the sidebar, "4.3" in the activity log | Reporter: 4.2.1, Forge 47.3.11, mods embeddium and oculus (no versions); no render layer or log given. One comment (user, 2026-02-24). Maintainer has not commented. |
| 2557 | Rendering went wrong with Accelerated Rendering Mod | Open (reopened by the maintainer 2025-10-26) | 2025-10-13 | 1.20.1, Bug/Errors, Compat; Renovation (1.20.1) | Names Accelerated Rendering Mod 1.0.5 (alpha), not Oculus or Embeddium. Config workaround in that mod. Not in ohm. |
| 2503 | Compatibility error with TaCZ or Rubidium | Open | 2025-07-24 | 1.20.1, Bug/Errors, Compat, More Info Needed; 2 comments | Crash on right-clicking trapped items with a TaCZ rifle after death. Lists TaCZ 1.1.6-hotfix, Embeddium 0.3.31, Oculus 1.8.0. Maintainer suspects TaCZ (2025-08-04). ohm ships TaCZ 1.2.0-hotfix: not checked. |
| 2499 | Initial spawn house got overridden | Open | 2025-07-23 | 1.20.1, Bug/Errors, Compat; 5 comments | Other structures (reported: Iron's Spells pyromancer tower) replace the spawn house. Maintainer: little can be done, the mod "just use[s] vanilla structure spawning". ohm ships Iron's Spells. |
| 2420 | Tentacles go white upon death | Closed | (2025-04-06 closed) | 1.20.1, More Info Needed | The wiki's Oculus item ("white from a distance while it's dying") matches this report. Closing reason not read. |
| 2432 | Bliss Shader makes the storm invisible a few chunks away | Closed | (2025-04-06 closed) | Bug/Errors | Closed; not a 1.20.1 pack shader. |
| 2787 | Minecraft crashing upon start | Open | 2026-09-15 | 1.20.1, Bug/Errors, Compat; Renovation (1.20.1) | Crash after "Mod loading complete", Forge 47.4.23, with Immersive Portals and Cloth Config named. Owner suspects Immersive Portals. Four comments deleted by the owner. Immersive Portals is not in ohm. |
| 2755 | High tick rate with VMP (Very Many Players) | Open | 2026-07-28 | 1.20.1, Bug/Errors, Compat | Server tick cost with another mod. Not read in detail. |
| 2821 | DH compatibility for Withered Beacons | Open | 2026-11-28 | Suggestion | A request: the DH support is not complete for every part. |
| 2476 | NullPointerException in WorldUtil.isInAnOpenArea() with LootBeams | Open | 2025-06-26 | 1.20.1, Bug/Errors, Compat | Server crash, LootBeams. Not installed in ohm. |
| 2655, 2611 | Valkyrien Skies issues | Open | 2025-11 and 2025-12 | Bug/Errors, Compat | Not installed in ohm (VS is held). |

Counts on the tracker page (Measured by reading): 584 open issues in total (the page filter `is:issue state:open`). Searching `oculus` gives 57 results; searching `embeddium OR "distant horizons"` gives 60 results. No issue title names Embeddium or Sodium except #2503 (Embeddium listed in its body).

Releases: the page "releases" says "There aren't any releases here" (Measured by reading). The 1.20.1 branch of the repository holds only `lang/`, `README.md` and `.github/` (23 files, no Java source; `git clone --depth 1 --branch 1.20.1` checked), so the source of 4.2.1 is not public. The default branch holds 20 files, also no Java source.
