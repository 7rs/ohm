# Render distance: Farsight and Better FPS - Render Distance

Research 2026-12-01 (mod-researcher). Question: are Farsight and Better FPS - Render Distance meaningful for ohm (MC 1.20.1, Forge 47.4.28, Embeddium 0.3.31, Oculus 1.8.0, Distant Horizons 3.3.3 with Turbo 1.6.0, Chloride 1.8.1, Entity Culling 1.11.3, ModernFix, FerriteCore, ImmediatelyFast, Immersive Optimization, Dynamic FPS, Optimized Block Entities, RenderScale), which ships vanilla `renderDistance` 8 and `simulationDistance` 8 and uses DH for the far range (LOD radius 64 chunks)? Nothing was added, nothing was run in the game.

Evidence labels: Measured (counts, hashes, dates from files or platform data), Measured by reading (bytecode, source, config keys), Claimed (page text, brief), inference (reasoned, not checked).

## Result

| Candidate | Recommendation | Reason |
| --- | --- | --- |
| Farsight 5.8 (`farsight_view`, CurseForge 495693, file 9360945) | reject | No meaningful effect in this pack. Chunks are kept only up to render distance + 10 (not 64), so at render distance 8 nothing drawn changes while the server's view distance is 8 or more. Its chunk preview writes every received chunk to disk with no cleanup. It needs Cupboard (not installed). |
| Better FPS - Render Distance 6.0 (`betterfpsdist`, CurseForge 551520, file 5723247) | reject | Hard conflict with Oculus 1.8.0 (two `@Redirect`s on the same `OptionGroup$Builder.add` call in `SodiumGameOptionPages.general`, active under Embeddium). Its default vertical stretch removes about 73 % of Embeddium's sections at render distance 8 (computed, not in game). The Distant Horizons advice (1.0 / 1.0) removes about 42 % and changes no entity. Its effect with DH and Oculus shadows is unverified. |
| DRD - Dynamic Render Distance 1.0.4 (`drd-dynamic-render-distance`, Modrinth) | reject | Hard conflict with Embeddium 0.3.31 (`@Redirect` of `Options.getEffectiveRenderDistance()` in `LevelRenderer.allChanged`, the same call). It changes the render distance at run time, against the pack's fixed 8. |
| DynamicRenderDistance 1.3.2 (`dynamicrenderdistance`, Modrinth) | reject | It changes the render distance at run time, against the fixed 8. Its default open-config key is F8 (keycode 297), which the function-key rule unbinds. No Mixins. |
| No mod (vanilla `renderDistance` 8, DH LOD radius 64, Embeddium's fog occlusion on by default) | keep (recommended) | Nothing in the pack is missing for the far range: DH draws it. |

Plainly: Farsight has no meaningful effect in this pack. Better FPS does have a large effect with its default settings, but it cannot be added while the Oculus conflict stands, and the DH interplay is not measured.

## Candidates and checks

| Check | Farsight 5.8 | Better FPS 6.0 | Cupboard 4.2 (needed by both) | DRD 1.0.4 | DynamicRenderDistance 1.3.2 |
| --- | --- | --- | --- | --- | --- |
| Source | CurseForge only (Modrinth search for 1.20.1 returns no Farsight; the Farsighted Mobs hit is a mob mod) | CurseForge only (Modrinth search returns CreateBetterFps and GeckoLib BetterFPS, not this mod) | CurseForge 326652 (Modrinth search: none) | Modrinth `drd-dynamic-render-distance` (project `cWj0C9fY`) | Modrinth `dynamicrenderdistance` (project `iRY0NHSh`) |
| Release (type, date) | release, 2026-10-29 (Measured, CurseForge file list) | release, 2024-09-14 (Measured) | release, 2026-09-15 (Measured) | release, 2026-11-11 (Measured, Modrinth) | release, 2026-11-28 (Measured, Modrinth) |
| Maintenance | 1.20.1 branch HEAD = 5.8, commit 2026-10-29; jar timestamp 2026-10-29T11:36:35+0100 matches (Measured). Releases 5.0 to 5.8 in 2026 | 1.20.1 branch HEAD 2024-09-14, jar timestamp 21:25:41 vs commit 21:25:35 (Measured). No 1.20.1 change in 26 months. The repository was pushed 2026-11-25 (GitHub search metadata; branch not checked) | 1.20.1 branch HEAD 2026-09-15 17:18 (+02:00); jar built 18:09 the same day (Measured); releases 4.0 to 4.2 since 2026-08 | 1.0.2 to 1.0.4 since 2026-10-30 (Measured) | 1.3.0 to 1.3.2 since 2026-09-09 (Measured) |
| Downloads | 74,680,339 total (CurseForge widget, Measured); file 9360945 282,329 | 91,810,960 total (CurseForge widget, Measured). The brief's 106.5 M from moddex was not reproduced (moddex returned 403) | 221,225,390 total (widget, Measured) | 9,590 (Modrinth, Measured); per file 36 to 158 | 12,822 (Modrinth, Measured); per file 27 to 382 |
| Forge 1.20.1 build | yes: `mods.toml` `loaderVersion="[36,)"`, forge `[30,)`, minecraft `[1.20,1.30)` (Measured by reading the jar) | yes: `loaderVersion="[26,)"`, forge `[26,)`, minecraft `[1.20,1.30)` (Measured by reading the jar) | yes: `loaderVersion="[36,)"`, forge `[30,)`, minecraft `[1.19,1.30)` (Measured) | yes: `loaderVersion="[47,)"`, forge `[47,)`, minecraft `[1.20.1,1.20.2)` (Measured) | yes: `loaderVersion="[47,48)"`, forge `[47.1.0,48)`, minecraft `[1.20.1]` (Measured) |
| Required dependencies | Cupboard. Declared as `[1.20.2-1.5,)` under the table `dependencies.farsight`, but the mod's id is `farsight_view`, so Forge does not match it (inference, see below). The code needs Cupboard at run time (`CupboardConfig`) | Cupboard, mandatory, `[1.20.1-1.5,)`. Cupboard 4.2 satisfies it (version ordering, inference) | none beyond Forge and Minecraft | none declared | none declared |
| Side | client (CurseForge file tags `Client, Forge, NeoForge`, no Server; the mixin config lists only `client` classes) | client (same evidence) | both (tags `Client, Forge, NeoForge, Server`; `CupboardClient` and server mixins present) | client (Modrinth `client_side` required, `server_side` unsupported) | client (`side=CLIENT` in dependencies; Modrinth client required) |
| Default key bindings | none (no `KeyMapping` in the sources or jar) | none | none | none found in the jar | three mappings: `open_config` default F8 (297), `toggle_enabled` and `toggle_hud` unbound (Measured, `DynamicRenderDistanceKeyMappings`) |
| Mixin hard-conflict scan (installed) | 0 hard (188 installed jars, 147 with Mixins; 28 overlapping pairs) | script 0 hard; manual 1 hard: Oculus `@Redirect` and this `@Redirect` on `SodiumGameOptionPages.general` / `OptionGroup$Builder.add` (see Better FPS) | 0 hard (6 overlapping pairs, plain injects on `Entity.load` shared with Data Anchor, balm, Improved Mobs) | 1 hard: `@Redirect` on `LevelRenderer.allChanged` → `Options.getEffectiveRenderDistance()` with Embeddium's `@Redirect` on the same call | not applicable: no Mixin classes in the jar |
| Function (read) | see Farsight | see Better FPS | a library: `CupboardConfig` (config per mod id) | Redirects `getEffectiveRenderDistance()` in `LevelRenderer` and changes the option at run time (from its description and Mixins) | Forge event code that sets the render distance from measured FPS (from the description and the class names) |

Scanner data: `data/mixin_installed.tsv` (10,992 rows from 147 jars; 179 jars fetched by the metafile hash, 9 CurseForge-only jars fetched by file id, zip-tested). Candidate rows: `data/mixin_candidates.tsv`, `data/mixin_candidates_drd_dynrd.tsv`. Overlaps: `data/overlap_candidates.md`, `data/overlap_drd_dynrd.md`. The overlap script compares at-target strings literally, and the Better FPS / Oculus pair is written in two different forms, so it was checked by hand.

## Farsight 5.8

Repository `github.com/someaddons/farsight`, branch `1.20.1` (read as a shallow clone outside the repository; the jar matches the branch HEAD by build time). Read by the code: `ClientChunkHandler`, `PreviewRegionFileManager`, `PreviewRegionFile`, the mixins, `CommonConfiguration`.

What it does (Measured by reading):

1. Client render distance ceiling. `ClientOptionsMixin` replaces the `renderDistance` option with an `IntRange(2, maxRenderDistance)`, `maxRenderDistance` 64. `ClientPlayNetHandlerMixin` replaces the server's chunk cache radius (`handleSetChunkCacheRadius`, `handleLogin`) with that 64. The server's own radius is only stored in `PreviewRegionFileManager.serverRenderDists`.
2. Keeping chunks the server forgets. `handleForgetLevelChunk` is cancelled while the chunk is within `renderDistance + 10` chunks (Chebyshev, `EXTRA_CHUNK_DATA_LEEWAY = 10`) of the player. The keep radius therefore follows the client's own render distance. At render distance 8 it is 18 chunks, not 64 (`ClientChunkHandler.delayUnload`). The 64 is the slider cap and the cache radius. The CurseForge text "up to 64 chunks" is Claimed and does not match the code.
3. Chunk preview (default `chunkPreview.enabled` = true). Each received chunk packet is compressed (Deflate) on the Netty thread and written to `<game dir>/farsightpreview/<server name and hash>/<dimension>/r.X.Z.pcf`. On the client tick, saved chunks are loaded only for positions inside the player's render-distance square that are not loaded yet, `previewChunkLoadSpeed` chunks per tick (`getLoadingPositions`). The mod contains no delete call (grep: 0), so the files stay (Measured by reading; size per chunk not measured).
4. Config: `config/farsight.json` (`CupboardConfig`): `maxRenderDistance` 64, `chunkPreview.enabled` true, `chunkPreview.previewChunkLoadSpeed` 1, `debugLogging` false (Measured by reading).

The brief's questions:

- Singleplayer. The brief says the integrated server's view distance equals the client's `renderDistance`. Not checked: vanilla source is not in the repository. If that holds, the server forgets chunks beyond the render distance, and Farsight keeps them up to render distance + 10. That is a 10-chunk ring that is not drawn at render distance 8 (inference). Nothing visible changes.
- Dedicated server. The server sends chunks within its own `view-distance` (not in the repository; the vanilla default is 10, Claimed by vanilla knowledge, not checked). Farsight cannot receive chunks the server never sent. It keeps the ones received earlier, and the preview loads only earlier visits inside the render square. So it changes what is drawn only when the client's render distance is higher than the server's view distance (inference from items 1 to 3). At render distance 8 on a server with view distance 8 or more: nothing drawn changes.
- Distant Horizons. DH's fog and fade read `options.getEffectiveRenderDistance()` (`MinecraftRenderWrapper` lines 375, 414, 421), not Farsight's cache. DH builds its LOD from loaded chunks on a dedicated-server connection (`ForgeClientProxy.clientChunkLoadEvent`, `ChunkEvent.Load`). Kept chunks do not fire `Load` again; preview loads do, so DH might receive chunks it would not otherwise have (inference, not run). DH's own LOD cache and its radius of 64 are unchanged.
- Disk. Per server and dimension, `farsightpreview/`. Growth per chunk not measured. Nothing is deleted by the mod.
- Memory and FPS. Retained columns can reach (2x18+1)^2 = 1,369 at render distance 8, against 441 for a server with view distance 10 (computed from the code, not measured). Compression and disk writes run on each received chunk (inference: on the Netty thread). No FPS number exists.
- Hardcore. Visual range only. No gameplay effect.
- Embeddium. Farsight cancels `handleForgetLevelChunk` at HEAD for kept chunks. Embeddium's injection at RETURN (`ChunkTracker.onChunkStatusRemoved`, read from its bytecode) is then skipped, and the chunk stays loaded in both places, so the states agree. When Farsight unloads a chunk it calls the vanilla handler again, which runs the hook (inference from bytecode). Solix's `@Redirect` on `queueLightRemoval` in the same method is skipped for kept chunks (inference).
- Keys and side: none; client only.

Conflicts: 0 hard. Shared non-hard hooks: `Options.load` at HEAD with Colorwheel, Create, Default Options, Oculus, Punchy Moves and Superb Warfare (order with Default Options not checked); `Minecraft.tick` with many; `ClientPacketListener.handleLogin` Redirect is also an Inject in DH, Oculus, ShoulderSurfing and Xaero.

Cupboard: required, not installed. If Farsight were added, Cupboard 4.2 (both sides) would be added with it. Config timing: `FarsightMod.config.getCommonConfig()` is first called in the `Options.load` HEAD inject, the same moment Default Options copies `extra/` files, so the config could be created before the copy (race, inference). A client config for Farsight would therefore belong in `config/`, not `extra/config/`.

## Better FPS - Render Distance 6.0

Repository `github.com/someaddons/betterfpsdistances`, branch `1.20.1` (shallow clone outside the repository). Read by the code: `ClientEventHandler`, `LevelRendererMixin`, `EntityRenderDistMixin`, `Sodiummixin`, `SodiumGameOptionPagesMixin`, `MixinConfig`, `CommonConfiguration`. Embeddium's `OcclusionCuller.isWithinRenderDistance` and its default distance filter were read from the 0.3.31 jar (bytecode, `javap`). Embeddium has no 0.3.31 tag in its repository, so the jar is the only source for it.

Mixins (Measured by reading):

- `Sodiummixin`: `@Inject` at HEAD of `OcclusionCuller.isWithinRenderDistance`, cancellable. The target exists in the installed 0.3.31 jar with the same name and descriptor (checked in bytecode). Active under Embeddium.
- `SodiumGameOptionPagesMixin`: `@Redirect` on `OptionGroup$Builder.add(Option)` in `general`. It adds two sliders (vertical stretch, horizontal stretch). Active under Embeddium (`MixinConfig` does not disable it).
- `LevelRendererMixin`: `@Redirect` on `renderChunkLayer`. Disabled by `MixinConfig.shouldApplyMixin` when Embeddium is present.
- `VideoSettingsScreenMixin`: disabled under Embeddium by the same plugin.
- `EntityRenderDistMixin`: `@Redirect` on `Entity.shouldRender` → `shouldRenderAtSqrDistance`. Active when `affectEntities` is true (default).

The formula (Measured by reading): a section is kept when `xStretch * dx^2 + yStretch * dy^2 + dz^2 <= (renderDistance x 16)^2 + 1`, where `xStretch = horizontalScaling^2`, `yStretch = verticalScaling^2`, and `dx` is the axis left and right of the view (the view yaw rotates the offset). So the stretch is squared, and a vertical value of 2.0 halves the vertical distance. Config defaults: `verticalScaling` 2.0 (range 0.5 to 10), `horizontalScaling` 1.1 (the description says default 1.0, range 0.05 to 2; the field default is 1.1), `affectEntities` true, `debugMode` false. Config file `config/betterfpsdist.json` (Cupboard).

Embeddium's own shape, which Better FPS intersects with (Measured by reading the bytecode): the nearest point of each section to the camera, and `DEFAULT` filter `x^2 + z^2 < d^2 and |y| < d`, with `d` = renderDistance x 16 when shaders are on (`getSearchDistance` uses fog occlusion only when shaders are off; fog occlusion is on by default).

Computed section counts (`scripts/section_shape.py`, `data/section_shape.tsv`; the counts are distance-only: no frustum, no occlusion, no block-face culling; Better FPS tests the section origin, Embeddium the nearest point, which inflates Embeddium's set a little). Camera at y 64 (surface) and y 20 (cave); the table shows yaw 0 (yaw 45 differs by at most 5 sections):

| Render distance | Camera | Embeddium sections | Better FPS defaults (2.0 / 1.1) kept | removed | DH advice (1.0 / 1.0) kept | removed |
| --- | --- | --- | --- | --- | --- | --- |
| 8 (the pack) | surface | 3,648 | 968 | 73.5 % | 2,106 | 42.3 % |
| 8 | cave | 3,192 | 969 | 69.6 % | 2,023 | 36.6 % |
| 12 | surface | 9,800 | 3,257 | 66.8 % | 6,746 | 31.2 % |
| 16 | surface | 19,136 | 7,760 | 59.5 % | 14,631 | 23.5 % |

Sanity check: a sphere of radius 128 blocks holds about 2,144 section origins (volume / 16^3); the script keeps 2,106 for DH advice at render distance 8. The vertical default alone (2.0 / 1.0) removes 71.6 % at render distance 8.

The author's claim of "10 to 35 % fewer chunk sections" (Claimed) matches the DH-advice setting more than the default. Under this model the default is far stronger. The rendered gain after the frustum and occlusion is smaller than these numbers and is not measured.

Four questions:

- Gain at render distance 8. Computed only (above). The pack already culls by frustum and occlusion (Embeddium), Entity Culling, Chloride and ModernFix. Nothing was measured in game.
- Embeddium's traversal. The stretch is a second filter on the sections Embeddium's own cylinder test accepts. It only removes sections; the traversal and Embeddium's other checks are unchanged. The Embeddium `RenderSectionDistanceFilter` API (Embeddium 0.3.31 exposes it through `RenderSectionDistanceFilterEvent`) is an alternative integration point that Better FPS does not use.
- Oculus shadows. Oculus 1.8.0 has its own `RenderSectionManager` for the shadow pass (`SwappableRenderSectionManager`, `MixinRenderSectionManager` in the shadow_map package). The Better FPS inject is on a static method that every `RenderSectionManager` calls, so it probably cuts shadow sections too (inference, not run). With the default vertical stretch, shadow casters above and below 64 blocks would drop out.
- Distant Horizons. The author's advice (vertical 100 %, horizontal 0 %) means both values are 1.0, so the cut is a sphere that ends at the render distance. Default values end the vertical range at 64 blocks inside a 128-block horizontal distance. DH's fog and fade use the effective render distance, which Better FPS does not change. DH's LOD code has no render-distance cut in its path (grep of the 3.3.3 source: only the fog and fade reads). Whether DH fills the sections Better FPS removes, or leaves a gap, was not checked (inference: a gap or a seam is possible).
- Entities. At 1.0 / 1.0 the entity test is the vanilla Euclidean sphere (the rotation does not change lengths), so no entity changes. At the defaults, the vertical radius for an average entity is 64 blocks (vanilla 128 at `entityDistanceScaling` 2.0), and the horizontal left-right radius is about 116. Chloride already cuts entities vertically: `EntityCulling.isEntityInRange` returns true only when `|dy - 4| < entityDistanceY` (default 32, not in `.claude/refs/settings.md`) and `dx^2 + dz^2 < entityDistanceX` (the pack's 16384, 128 blocks). Both checks are ANDed, so the effective range is the smaller one. At the defaults Chloride's 32 is stricter vertically, so Better FPS adds only a small horizontal cut. No value conflicts; the pack's entity settings are compatible.
- Conflict with Oculus (hard, by the project rule). Oculus 1.8.0 `MixinSodiumGameOptionPages` has `@Redirect` on `general` → `OptionGroup$Builder.add(Option)`. Better FPS's `SodiumGameOptionPagesMixin` has `@Redirect` on the same call in `general` (its target string is `Lme/.../OptionGroup$Builder;add(Lme/.../Option;)...`, Oculus's is `me/.../OptionGroup$Builder.add (Lme/.../Option;)...`: same member). Two `@Redirect`s on one call cannot both apply (Mixin behaviour, inference). Whether the game then crashes or logs a failed mixin was not run. The conflict exists whether or not the sliders are used, because the mixin applies at class load.
- Distant Horizons advice versus defaults: the mod's own description says "Reduces the distance at which chunks beneath/above are shown" for the vertical slider (Measured by reading). The author's DH advice (Claimed) is the only documented setting for DH.

Downloads: 91.8 M (widget) against the brief's 106.5 M (moddex, not reachable). Modrinth: none. Future: the 1.20.1 build has not changed since 2024-09-14.

Shipped settings if the conflict were settled and the user still wanted it: `verticalScaling` 1.0 and `horizontalScaling` 1.0 (both differ from defaults); `affectEntities` stays true (no effect at 1.0 / 1.0). Place: `config/` or `extra/config/`? The config is first read in `ClientEventHandler`'s static block, which runs when a render or options mixin first touches it, so after Default Options (inference). Check the first-launch log for a `Populated` line before relying on `extra/config/`.

## DRD - Dynamic Render Distance 1.0.4 (Bahanos)

Modrinth `drd-dynamic-render-distance`, file `drd-mc1.20.1-forge-1.0.4.jar` (58,665 bytes, 2026-11-11). Description (Measured from `mods.toml`): "Automatically lowers the rendered distance when FPS drop below your target, and brings it back up to your own render distance." Its mixins (11 targets, 22 pairs, 1 hard): `WorldRendererMixin` `@Redirect` on `LevelRenderer.allChanged()V` → `Options.getEffectiveRenderDistance()I`, the same call that Embeddium 0.3.31's `WorldRendererMixin` redirects. Hard by the project rule. Its `setupRender` redirect shares the method with Steam 'n' Rails (not hard: different at-targets). It changes the render distance at run time, which contradicts the pack's fixed 8.

## DynamicRenderDistance 1.3.2 (Nikrecs)

Modrinth `dynamicrenderdistance`, file `dynamicrenderdistance-forge-1.20.1-1.3.2.jar` (122,606 bytes, 2026-11-28). No Mixin classes (no scan rows). Description: "Automatically adjusts render distance based on FPS, with configurable thresholds, cooldowns, in-game UI, keybind, and commands." Keys (Measured by reading `DynamicRenderDistanceKeyMappings`): `open_config` default F8 (297), `toggle_enabled` and `toggle_hud` unbound. The pack unbinds function keys except F5, so F8 would need a `key_` line; whether the mapping exists when Default Options runs is not checked. Modrinth lists the license as `LicenseRef-All-Rights-Reserved`, while `mods.toml` says MIT (mismatch, Measured). Rejected on function (fixed render distance), with the F8 key as a second reason.

## Installed mods that touch the same code

- Embeddium 0.3.31: the distance filter that Better FPS intersects (`OcclusionCuller`), the `allChanged` redirect that DRD hits, the `handleForgetLevelChunk` RETURN hook that Farsight's cancel skips (no stale state found, inference), and fog occlusion (default on, read in bytecode).
- Oculus 1.8.0: the `general` redirect that Better FPS hits (hard), the shadow `RenderSectionManager`.
- Distant Horizons 3.3.3: fog and fade read the effective render distance; `ChunkEvent.Load` feeds LOD on dedicated-server connections.
- Chloride 1.8.1: entity culling in `EntityRenderDispatcher.shouldRender` (separate from Better FPS's `Entity.shouldRender`), `entityDistanceX` 16384 (pack), `entityDistanceY` 32 (default, not shipped, not in `.claude/refs/settings.md`).
- Entity Culling 1.11.3: no Mixin on the same targets (scan).
- Steam 'n' Rails: `ClientChunkCache` `updateViewRadius`, `drop`, `replaceWithPacketData` (Farsight changes the cache radius to 64; not checked in game).
- Default Options 18.0.5: `Options.load` (shared with Farsight, order not checked).

## Key bindings

- Farsight, Better FPS, Cupboard, DRD: no key mappings (grep of sources and jar).
- DynamicRenderDistance: F8 open config, default in the jar (see above). Would need an unbind to follow the function-key rule.

## Records to write after the user decides

Nothing was written to `.claude/refs/notes.md`, `.claude/refs/issues.md` or `.claude/refs/comparisons/index.md`. After the decision, the main session should record these (suggested text):

.claude/refs/notes.md:
- "Do not add Farsight (farsight_view 5.8): chunks are kept only up to render distance + 10, not 64; at render distance 8 nothing drawn changes; the chunk preview writes every received chunk to `farsightpreview/` and nothing deletes it; needs Cupboard (not installed). Compared 2026-12-01 (`.claude/refs/comparisons/render-distance`)."
- "Do not add Better FPS - Render Distance (betterfpsdist 6.0): `@Redirect` conflict with Oculus 1.8.0 on `SodiumGameOptionPages.general` (`OptionGroup$Builder.add`, active under Embeddium). Its default vertical stretch 2.0 cuts the vertical range to 64 blocks at render distance 8 (computed)."
- "Do not add DRD - Dynamic Render Distance 1.0.4: `@Redirect` conflict with Embeddium 0.3.31 on `LevelRenderer.allChanged`; it changes the render distance at run time."
- "Do not add DynamicRenderDistance 1.3.2: changes the render distance at run time (the pack fixes 8); its open-config key defaults to F8."

.claude/refs/issues.md:
- "Chloride `culling.entityDistanceY` (default 32, not shipped) culls entities more than about 32 blocks above or below (`|dy - 4| < Y`, measured by reading; in-game effect `unverified`)."
- "Embeddium's `getSearchDistance` uses the fog-based distance when shaders are off (fog occlusion on by default, measured by reading); with Oculus on it is render distance x 16 (`by design`)."
- "The server's `view-distance` is not in the repository. Any render distance judgement needs it (`unverified`)."

.claude/refs/comparisons/index.md (Overview row, the section, and the Candidates and checks row): done by the main session on the decision.

## Not checked

- Nothing was run in the game: no rendering, no crash test, no FPS, no DH hole test, no Oculus shadow test.
- Whether two `@Redirect`s on one call crash the game or only log a failed mixin (project rule treats it as hard either way).
- The integrated server's view distance in singleplayer (vanilla source not available here) and the server's `view-distance` value (not in the repository).
- The frustum and occlusion share of the removed sections (the section counts are distance-only).
- Embeddium 0.3.31 source (no 0.3.31 tag in its repository; bytecode only). Oculus 1.8.0 source (not found; jar only). DH 3.3.3 source read at its tag (GitLab) for the paths listed.
- Downloads: CurseForge numbers come from the cfwidget mirror. The CurseForge and moddex pages returned 403 to WebFetch. The moddex claims (106.5 M, 14,388 modpacks, the VMP note) are unverified.
- Modrinth absence of Farsight and Better FPS is from search results and project slugs, not from a complete listing.
- Disk size per preview chunk and memory per retained chunk.
- The nine CurseForge-only installed jars were fetched by file id (the metafiles have no hash); each was zip-tested and scanned, not hash-checked.
- Farsight's Fabric build and the moddex "Very Many Players" note (VMP is not installed).
- Other candidates: the searches were "render distance", "view distance", "chunk retention", "cupboard" and "farsight" on Modrinth with the 1.20.1 facet. Only two Forge 1.20.1 render-distance mods appeared (DRD, DynamicRenderDistance); the others were Fabric or NeoForge only (Bobby, View Distance Fix, Smooth Join and similar). "Ocular culling" and the Chunky-style mods were not searched. CurseForge was searched only by name and through the cfwidget mirror.

## Open questions for the user

1. What `view-distance` does the server use (`server.properties` is not in the repository)? Farsight can only show something at render distance 8 if the server's view distance is below 8.
2. Is a render distance above 8 wanted at any time? That is the only case in which Farsight does anything in this pack.
3. Better FPS: is a scratch-instance test of the Oculus redirect conflict (crash or logged failure) wanted before any decision? Without it the recommendation is reject.
4. DRD / DynamicRenderDistance: is automatic render distance wanted at all? It contradicts the fixed 8.

## Files

- `/home/user/ohm/refs/comparisons/render-distance/comparison.md` (this file)
- `/home/user/ohm/refs/comparisons/render-distance/scripts/` (`dl_installed.py`, `mixin_scan.py` and `mixin_overlap.py` copied from ally-power, `section_shape.py`)
- `/home/user/ohm/refs/comparisons/render-distance/data/` (`mixin_installed.tsv`, `mixin_candidates.tsv`, `mixin_candidates_drd_dynrd.tsv`, `overlap_candidates.md`, `overlap_drd_dynrd.md`, `section_shape.tsv`, `installed_jar_check.tsv`, `installed_cf_jars.tsv`, `installed_metafile_rows.json`, `cf_widget_*.json`)

Decision: pending (user).
