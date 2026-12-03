# Model Gap Fix (modelfix) for ohm

Topic: `model-gap-fix`. Research date: 2026-12-01. Target: MC 1.20.1, Forge 47.4.28, with Embeddium 0.3.31, Oculus 1.8.0, Distant Horizons 3.3.3, Create 6.0.8 and the three shader packs of `shaderpacks/`. Nothing was run in the game. Labels: Measured (counts, dates, hashes), Measured by reading (jar bytecode, source, mixin rows), Claimed (an author or reporter says it), inference (reasoned, not checked).

Question: add Model Gap Fix (Modrinth `modelfix`, project `QdG47OkI`, by MehVahdJukaar; CurseForge project 676136) to ohm? Which build?

## Result

Hold. Adding it is low risk: client only, no dependency, no hard mixin conflict, no key binding, nothing to ship. The benefit for this pack is not shown. The only record that it could address (.claude/refs/issues.md:164, BSL block-seam white dots) is unverified, and the mod's own tracker has an open shader report on the same path (#61, torch in hand with Oculus).

Settle two things in game before adding (about 15 minutes, one instance, BSL on and off):

1. Whether the seam gap is visible here: block seams at a wall of stone or grass with BSL, and 2D items (flat sprites) in hand.
2. Whether the torch white line of tracker #61 appears: a dark cave, a torch in the main hand, Oculus with BSL.

If the seams clear and no white line appears, add build `og4A1nN8` (below) at defaults. If the white line appears, or the seams do not change, reject.

Build if added: Modrinth version `og4A1nN8` (file `modelfix-1.15.jar`, release, published 2024-03-21, sha1 `5bdda0781bf9dfb5f992a7aa2bee64d5d3fe0b84`, sha512 `b46d6b507b12c63a6fa96ca0571c1b94fc6525e48fdfdbcaa018aa3c4a4801da5c4bb80a173f7cca04b1591854147260163716e25041363b8640f20ff1c736d4`). CurseForge file 5200949 is the same file (sha1 compared, Measured). Side: client. Settings: none shipped (defaults).

Not chosen: `kST7zzvZ` (same 1.15 content, uploaded 2024-03-20; the two zips differ only in their zip entry times, the extracted trees are identical, Measured). 1.14 (`fbaUxdx3`: CurseForge lists 1.20.2 for it; its default quad expansion was on, inference from the constants, and that default caused the FPS report of tracker #34). 1.12 (`ZvRvG9JE`: CurseForge lists 1.19.3). Every 1.21 build and every Fabric build.

## Candidates and checks

| Candidate | Source | Outcome | Checks |
| --- | --- | --- | --- |
| Model Gap Fix 1.15 (`modelfix`, `og4A1nN8`) | Modrinth, CurseForge 5200949 | Hold; the build to use if added | Forge jar, no dependency, client, 0 hard conflicts, no key binding, function read from the jar |
| Model Gap Fix 1.14 (`fbaUxdx3`) | Modrinth | Not chosen | CurseForge 1.20.2; expansion default on (inference) |
| Model Gap Fix 1.15 duplicate (`kST7zzvZ`) | Modrinth, CurseForge 5198891 | Not chosen | same content, earlier upload |
| Model Gap Fix 1.12 (`ZvRvG9JE`) | Modrinth | Not chosen | CurseForge 1.19.3 |
| Model Gap Fix Fabric and 1.21 builds | Modrinth | Excluded | Fabric or NeoForge, not Forge 1.20.1 |
| Item Stitching Fix (`item-stitching-fix`) | Modrinth | Excluded | Forge, but game versions 1.16.4 to 1.19 only; last update 2022-06-19 (Measured) |
| No Gaps in Yo Items (`no-gaps-in-yo-items`) | Modrinth | Excluded | Fabric only (Measured) |
| UV Fixes (texture pack) | CurseForge | Excluded | 1.17 and 1.17.1 only; 173 downloads; last update 2021-11-27 (Measured) |
| Item Model Fix (Fabric) | CurseForge search hit (399798) | Excluded | Fabric by its title; not opened |
| Better Mipmaps (`better-mipmaps`) | Repo record `.claude/refs/comparisons/ultra-high-res-screenshot/data/mr_merged.csv:58` | Excluded | Fabric (record) |
| No mod (vanilla) | none | Status quo | The zoom is computed in vanilla code (4 / atlas size); no switch was found in that code path (the options screen was not checked); `mipmapLevels:0` is already set |

Search: Modrinth keyword search (model gap, gaps, texture bleeding, bleed, seam, mipmap, atlas, texture zoom, block model; facets Forge and 1.20.1) returns only modelfix as a model-gap mod for Forge 1.20.1 (Measured; the keyword search is noisy). CurseForge search for "model gap" with the 1.20.1 and mods filters returns one result: Model Gap Fix (Measured, through WebFetch of the search page). No Forge 1.20.1 mod that fixes texture bleeding or seams was found.

## 1. Function and features

Sources: `modelfix-1.15.jar` (extracted to the scratchpad, never run) and the 1.20.1 source branch of `MehVahdJukaar/modefix-multi` (shallow clone of branch `1.20.1`, head `fd4ae62`, 2024-06-18). The jar's bytecode matches the source on every point checked (defaults, shrink formula, mixin targets).

- Purpose: fixes MC-73186, the small gaps between faces in block and item models (Claimed by the author, and the description says the same).
- Block part: a Mixin injects at the return of `TextureAtlasSprite.uvShrinkRatio()` (refmap `m_118417_`). For the block atlas `textures/atlas/blocks.png` with the vanilla ratio, it returns 0 on Windows and Linux, so the UV zoom is off. Other atlases keep the vanilla value (Measured by reading).
- Vanilla zoom: `FaceBakery.bakeQuad` reads `uvShrinkRatio()` and pulls each face's UV corners toward the face centre before vertex filling. The ratio is 4 / atlas size (vanilla `fuv.k()`, `atlasSize()` is the larger atlas dimension in pixels) (Measured by reading the Mojang 1.20.1 client jar, mapping `client.txt`).
- Item part: an Inject at the return of `ItemModelGenerator.createSideElements` moves the corners of the generated item side walls (elements with one face): `item_quads_indent` (0.007 on Forge by default) and `item_quads_expansion` (0 by default). The expansion adds quads only when it is not 0. An @Overwrite of the private `createOrExpandSpan` skips faces with transparent pixels only when the expansion is not 0, so at defaults it does not add quads (Measured by reading; the vanilla method was not decompiled, so "same as vanilla" is inference).
- What it does not do: no change to the atlases other than the block atlas, no change to the item front and back quads (inference from the injection points), no runtime code per frame: the work happens at model bake, and a config change reloads the resource packs (Measured by reading `ModelFix.init`).
- macOS: the mod's own comment says some macOS systems show atlas bleeding. On macOS the shrink multiplier is a config value (`shrink_ratio_multiplier`, default 1, which keeps the vanilla zoom), so the block fix is off by default there. Item indent is 0.0099 on macOS (Measured by reading).
- Category: optimization and utility on Modrinth (Measured).
- Dependencies: none. Modrinth lists 0 dependencies for the 1.15 file, and `mods.toml` declares only Forge and Minecraft (Measured). The `moonlight_configs` package is bundled code, not a Moonlight dependency; no class reference to Moonlight, Cloth Config or a key mapping exists in the jar (Measured by reading, constant pool).

Defaults (Forge, 1.15 jar): `item_quads_expansion` 0, `item_quads_indent` 0.007, the block-atlas shrink fixed at 0 outside macOS (not configurable there). The 1.15 changelog says "changed default configs to have quad expansion off" (Measured). The 1.14 constants suggest an expansion default of 0.008 on Forge (inference from the constant pool).

Future and releases (Measured): Modrinth project updated 2025-10-14 (a 1.21.10 Fabric file); the newest Forge 1.20.1 file is 1.15 (2024-03-21), so no 1.20.1 release in about 20 months. Repository: the `1.20.1` branch last commit 2024-06-18, the default branch last commit 2026-02-03 (PR #62 merge). The tracker has 35 open issues (page 1 and the count shown; WebFetch, Measured). The maintainer works on the 1.21 line.

Downloads (Measured): Modrinth 34,284,552 total, 3,938 followers. CurseForge 57,936,652 total (cfwidget API; its monthly figure reads 0 and is not used).

Authorship: project owner MehVahdJukaar (Modrinth members list, Measured).

## 2. Issues and conflicts

- Mixin hard-conflict scan (method in `.claude/refs/comparisons/index.md`). Candidate rows: 5 (`data/candidate_mixins.tsv`): Inject RETURN on `TextureAtlasSprite.uvShrinkRatio`, Inject RETURN on `ItemModelGenerator.createSideElements`, Overwrite of `ItemModelGenerator.m_111665_` (createOrExpandSpan). Installed jars: 188 downloaded with their hashes checked, 147 of them with mixins, 10,992 rows (scanner `.claude/refs/comparisons/ultra-high-res-screenshot/scripts/mixin_scan.py`). Overlap result: 0 hard conflicts (`data/overlap_hard_conflicts.md`). No installed mixin targets `ItemModelGenerator`, so the Overwrite has no other hook.
- Shared classes, different methods (no hard conflict): Embeddium's `SpriteMixin` (ModifyReturnValue on `TextureAtlasSprite.getU0` and `getU`, marks sprites active), Embeddium's `FaceBakery.fillVertex` (RETURN, `undoForgeUVExpansion`) and `BakedQuad.<init>`, Oculus's `SpriteContents` mixins (`increaseMipLevel` redirect, `createTicker`, `close`, PBR and Sodium hooks), Steam 'n' Rails `SpriteContents.<init>` and Flerovium's `SimpleBakedModel.getRenderTypes` overwrite. All are in `data/installed_hooks_on_candidate_targets.tsv`.
- Direct calls (constant-pool scan of all 188 jars, `scripts/refs_scan.py`, output `data/direct_references_names.tsv`): the name `uvShrinkRatio` (`m_118417_`) is called only by Create 6.0.8 (`FluidMesh$FluidStreamMesh` and `FluidMesh$FluidSurfaceMesh`, Measured). No installed jar calls `createSideElements` or `createOrExpandSpan` (Measured). Oculus contains the string `atlasSize` as a uniform name only (Measured). This closes the check of the Mixin names: a call written with the Mojang name would show up here too.
- Same function installed: none (records-checker, .claude/refs/notes.md, .claude/refs/issues.md).
- Key bindings: none in the jar (no `KeyMapping` class, Measured by reading). Nothing for the key rule of `.claude/refs/notes.md`.
- Side: client. The client Mixin list is the only mixin list (`modelfix.mixins.json`: `mixins` empty, `client` has the two classes). Modrinth: client required, server unsupported (Measured).

## 3. Interaction with the pack

### Embeddium

Embeddium does not bake its own quads. Its `BakedQuadFactoryMixin` injects at `FaceBakery.fillVertex` return and calls `undoForgeUVExpansion`, which resets each vertex UV from `BlockFaceUV.getU(int)` and `getV(int)` through `TextureAtlasSprite.getU(double)` and `getV(double)`. The vanilla `bakeQuad` writes its shrunk values into that same `BlockFaceUV` array (`fastore` into `fkv.a`, Measured by reading the bytecode). So the change made by the candidate flows through the same path into Embeddium's terrain (Measured by reading; not run). Result: not a no-op with Embeddium.

The name `undoForgeUVExpansion` shows that Forge also changes UVs in `FaceBakery`. The Forge-patched class is generated at install and was not read, so the size of that Forge change is unknown (inference from the name).

### Oculus and the shader packs

- Oculus 1.8.0 hooks the same atlas classes but not `uvShrinkRatio` or `ItemModelGenerator` (Measured).
- The mod changes UVs at bake time. Shaders sample the same atlas, so they see the new UVs (inference; not run).
- The record in `.claude/refs/issues.md:164` (BSL, Oculus issue 592, flickering white dots at block seams): the Oculus issue page returned 404 through WebFetch, so the text was not read. The closest match found is an Answer Overflow thread (Iris 1.6.2, Sodium 0.4.4; stone blocks flicker at their edges when the camera moves, "looks like a gap in the model"; Complementary, Reimagined and BSL all show it). That is a different thread, and the Iris version is old (Claimed, unverified). The symptom belongs to the gap family that this mod targets (inference). Whether the mod helps is not known.
- Tracker issue #61 (open, opened 2025-04-27, "Torch item in hand + shaders = white line on the screen", Oculus, Minecraft and mod version not stated, reporter says the line goes when the mod is removed, a second user on 2025-08-12 says the same, no maintainer reply) (Claimed). It is the nearest known risk for this pack.

### Distant Horizons

No installed jar calls `uvShrinkRatio` except Create (Measured). DH's LOD colours were not traced. They are assumed to come from sprite pixels, which the change does not alter (inference; not run).

### Create fluids

Create 6.0.8 reads `uvShrinkRatio()` to place its fluid mesh UVs (direct call, Measured). With the mod, the block-atlas value is 0, so Create's fluid UVs also lose the inset. The effect on fluid edges was not run (inference).

### Mipmaps (pack setting)

`config/defaultoptions/extra/options.txt` sets `mipmapLevels:0` (Measured; `.claude/refs/settings.md:20`). The vanilla zoom is the mitigation against bleeding from mip levels, and this pack builds no mip levels. With texel sampling at the face edge, a neighbour texel should not be reached (inference from the sampling rules; not measured). So the bleeding risk that the mod's own text warns about is low here. Raising `mipmapLevels` would raise it (inference). No measurement was possible.

### Tracker issues (all Claimed, by reporters)

- #55 (2025-03-03, open, Minecraft 1.20.1 Forge in a modpack): block gaps still appear on every block; the config only changes item models; no reply.
- #60 (2025-04-26, open): "Model Gaps Still Exist" (not read beyond the title).
- #61: see Oculus above.
- #34 (2023-12-05, open, last activity 2025-01-17): FPS drop with animated items from the default expansion. The maintainer set expansion off in a later release, which 1.15 has (Measured by reading).
- #67 (2025-10-29, open): "MC-73186 is fixed in the latest snapshot 25w44a" (Claimed by the reporter). Mojira could not be read (WebFetch returned only the site name). The fix is not in 1.20.1 (inference).
- moddex page (the user's link): WebFetch returned 403; not read.

## 4. Settings

None shipped. The Forge defaults are the ones in section 1. The config file name was not read (probably `config/modelfix-client.toml`, inference from the id `modelfix:client`). Per `CLAUDE.md`, do not ship a hardware-dependent value: the only switch that matters (`shrink_ratio_multiplier`) is for macOS users.

## 5. Decision

Hold. Reasons: (a) the defect it fixes is not shown in this pack; the one record that matches is unverified and its Oculus source was not readable; (b) the mod's tracker has an open report on the same shader stack (#61, no reply) and 1.20.1 reports of gaps that remain (#55, #60); (c) the newest 1.20.1 build is from 2024-03 and the 1.20.1 branch has had no commit since 2024-06, so a problem found later will not be fixed on that line; (d) the cost of a trial is low, so the in-game check decides.

Weights: none. The only real candidate is modelfix (1.15); "no mod" is the status quo.

## 6. Records to update if the user adds it

- `.claude/refs/list.md` and `docs/modlist.md`: name, slug `modelfix`, Modrinth, CurseForge and repository links (`https://github.com/MehVahdJukaar/modefix-multi`), last commit badge of the default branch (2026-02-03). No official site or wiki was found (`-`).
- `.claude/refs/issues.md`: #61 (Oculus white line, open, unverified); #55 and #60 (gaps reported on 1.20.1, open); the Create fluid call (unverified); the macOS default; the Oculus 592 link (unverified).
- `.claude/refs/notes.md`: a section stating the build (1.15, `og4A1nN8`), the defaults, that Create's fluids read the same ratio, that no Fabric build is used, and the excluded alternatives (Item Stitching Fix, No Gaps in Yo Items, UV Fixes).
- `.claude/refs/settings.md`: nothing shipped.
- `.claude/refs/comparisons/index.md`: the Overview row, the section and the Candidates and checks row for this comparison. The caller updates it when the user decides.

## 7. Not checked

- Nothing was run in the game: no seam or torch test, no BSL or Oculus run, no Create fluid or DH LOD check.
- Oculus issue 592 (404 through WebFetch; the text is not known).
- Mojira MC-73186 (not readable) and the moddex page (403).
- Forge's own UV expansion in `FaceBakery` (named by Embeddium's `undoForgeUVExpansion`; the generated patched class was not read).
- Embeddium 0.3.31 source: no tag for 0.3.31 on GitHub (the 1.20.1 tags are `mc1.20.1-0.5.x`). Read from the jar's bytecode only. Embeddium 0.5.x exists for 1.20.1 and was not evaluated here.
- Distant Horizons source (GitLab) and the BSL, Complementary and Oculus seam handling: not read.
- The macOS path for the user: unknown whether the user plays on macOS.
- The name-based mixin scan: names are compared as written; the candidate's refmap names are SRG and the constant-pool scan covers both spellings.
- The config file name and its keys beyond the two item settings and the shrink switch.
- The 1.14 default values are inference from constants.
- Modrinth keyword search and CurseForge search are not exhaustive. The search results came back with noise; only Model Gap Fix is a Forge 1.20.1 model-gap mod found.

## 8. Files

- `.claude/refs/comparisons/model-gap-fix/comparison.md` (this file).
- `.claude/refs/comparisons/model-gap-fix/data/candidate_mixins.tsv` (the candidate's Mixin rows).
- `.claude/refs/comparisons/model-gap-fix/data/installed_hooks_on_candidate_targets.tsv` (installed hooks on the same classes).
- `.claude/refs/comparisons/model-gap-fix/data/direct_references_names.tsv` (direct references to the changed names).
- `.claude/refs/comparisons/model-gap-fix/data/overlap_hard_conflicts.md` (the overlap result: no hard conflicts).
- `.claude/refs/comparisons/model-gap-fix/data/modrinth_versions.tsv` (the Modrinth file list of the project).
- `.claude/refs/comparisons/model-gap-fix/scripts/fetch_jars.py` (download and hash check of one or more jars).
- `.claude/refs/comparisons/model-gap-fix/scripts/refs_scan.py` (constant-pool name scan of jars).
- Reused scripts: `.claude/refs/comparisons/ultra-high-res-screenshot/scripts/dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py`.
- Downloaded jars, the source clone and the Mojang client jar are in `/tmp/claude-0/-home-user-ohm/cf68e09c-6479-5b4b-adff-92520c0c3e1d/scratchpad/mgf` (outside the repository, not kept; the scripts above recreate them).

Decision: pending (user).
