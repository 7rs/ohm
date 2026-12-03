# Bulk storage: Storage Drawers, Functional Storage, Sophisticated Storage, Iron Chests, or what the pack has

Status: decided by the user on 2026-12-01 (see the last line). Recommendation at the time of research: hold Storage Drawers 12.15.1 until a scratch-world run passes (see "Before adding"); do not add Functional Storage, Sophisticated Storage or Iron Chests now.

Research date: 2026-12-01. Nothing was run in the game. Evidence labels: Measured (API, hashes, byte sizes, dates, class constants), Measured by reading (mods.toml, source at a tag or commit, config defaults, class references), Claimed (issue text, store pages, author statements), inference (reasoned, not checked).

## Question

The user asked (2026-12-01): "how about Storage Drawers?" (https://moddex.gg/mod/storage-drawers). The records brief says no comparison covers drawers, chests or bulk storage; only backpacks were compared (`.claude/refs/comparisons/backpacks/`, Sophisticated Backpacks and Sophisticated Core added). Installed storage-type mods: Sophisticated Backpacks and Sophisticated Core only. Installed neighbours with storage of their own: Applied Energistics 2 (15.4.12), Create 6.0.8 (item vault), Mekanism 10.4.16.80 (bins), Create Crafts & Additions.

Pack state checked: 187 mod metafiles. The played instance (182 jars) matches the metafiles by SHA-512 for all 182 (CurseForge metafiles by SHA-1, 9 of them); the 5 added on 2026-12-01 (Ad Astra, Botarium, Caelus API, Resourceful Lib, Terramity) were downloaded and match their hashes (`data/pack_jar_hashes.tsv`). Pack: Minecraft 1.20.1, Forge 47.4.28.

## Result

- Hold, with Storage Drawers 12.15.1 as the pick. It passes every static check (1.20.1 Forge build, no Mixin, no key binding, no extra library, side both, and the Create crash of 12.15.0 is fixed in 12.15.1). What the static checks cannot show is the in-game cost and the open 1.20.1 reports (duplication, Jade display, Mekanism transporter freeze), so the add waits for the test in "Before adding".
- Functional Storage: not now. Its 1.20.1 file is a beta, it needs a second library (Titanium), and open 1.20.1 reports cover duplication with Create contraptions. Its feature set is the closest to Storage Drawers (fluid, ender and armory variants).
- Sophisticated Storage: a different design (slot barrels and chests, not single-item drawers). It needs no new library (Sophisticated Core is installed), but its 1.20.1 hopper reports are open. Choose it instead of drawers only if the player wants slot storage; the two do the same job, so do not run both (inference).
- Iron Chests: reject. Its 1.20.1 file dates from 2023 (14.4.4), it stores in chests not drawers, and it has an open TPS report and a report of no inventory recognition on Create contraptions.
- No mod: viable. The pack already has the Create item vault (20 stacks per block by default) and Mekanism bins (4,096 to 262,144 items per bin by tier). Storage Drawers would add single-item stock per block; it does not replace the network storage (AE2).
- No weights: the drawer candidates are close in function, but they differ in release status and in library count, which are facts, so a weighted score would only restate them.

## Candidates

Downloads: Modrinth from the project API (all versions, Measured 2026-12-01); CurseForge from the project page (all versions and loaders, Measured by WebFetch, not an API count). 1.20.1 Forge files: Modrinth API and CurseForge files page (both list the same file for the four below).

| Candidate | Source, latest 1.20.1 Forge file | Date and type | Downloads Modrinth / CurseForge | Dependencies (jar) | Mixins | Key bindings |
| --- | --- | --- | --- | --- | --- | --- |
| Storage Drawers | Modrinth `storagedrawers`, `StorageDrawers-forge-1.20.1-12.15.1.jar` (1,205,433 bytes, sha512 920ff86c...) | 2026-09-28, release (12.15.0 was beta on 2026-09-12) | 4,442,917 / 244,198,781 | forge `[47,)`, minecraft `[1.20.1,1.20.2)`; no other mod. Chameleon is bundled (45 classes under `com/texelsaurus/minecraft/chameleon`) | 0 (no mixin config, no spongepowered reference) | 0 `KeyMapping` or `KeyBinding` references |
| Functional Storage | Modrinth `functional-storage`, `functionalstorage-1.20.1-1.2.14.jar` (688,625 bytes) | 2026-07-11, beta (CurseForge: B) | 1,194,851 / 62,245,155 | forge `[43.2.3,)`, minecraft `[1.19.2,)`, Titanium `[3.8.0,)` (Titanium `titanium-1.20.1-3.8.37.jar`, 622,121 bytes, 2026-11-04, beta; forge `[37,)` only) | 0 | 0 |
| Sophisticated Storage | Modrinth `sophisticated-storage`, `sophisticatedstorage-1.20.1-1.5.25.2254.jar` (2,121,106 bytes) | 2026-11-30, release | 5,957,983 / 98,823,525 | forge `[47.1,)`, Sophisticated Core `[1.5.42.+,)` (installed 1.5.42.2509, in range) | 0 | 0 |
| Iron Chests | Modrinth `iron-chests`, `ironchest-1.20.1-14.4.4.jar` (311,290 bytes) | Modrinth 2023-12-09 release; CurseForge file dated 2023-06-28, beta | 2,913,098 / 223,396,725 | forge `[47,)`, minecraft `[1.20.1,1.21)`; none | 0 | 0 |
| Iron Chests: Restocked (other fork, shown for completeness) | Modrinth `ironchests`, `ironchests-5.0.2-forge.jar` (492,203 bytes) | 2023-07-11, release | 3,898,223 / not read | forge `[46,)`, minecraft `[1.20,)`; embeds Resourceful Lib 2.0.6 as Jar-in-Jar (range `[2.0.6,)`) | 0 (the nested library was scanned too) | 0 |
| Create item vault | Installed with Create 6.0.8 | - | - | - | - | none added |
| Mekanism bins | Installed with Mekanism 10.4.16.80 | - | - | - | - | none added |
| Applied Energistics 2 | Installed 15.4.12 (network storage, not a box) | - | - | - | - | none added |
| No mod | Vanilla chests and shulker boxes, Sophisticated Backpacks (installed) | - | - | - | - | - |

Add-ons read for the candidates (not candidates themselves): Storage Drawers compat (Modrinth `storage-drawers-create-compat` 1.0.1, 266,397 downloads, data only: six recipe files for compacting drawers and the controller with Create materials; needs Storage Drawers and Create), Drawers Tooltip (`drawers-tooltip` 8.0.0, 2023-08, client, needs Storage Drawers), Create: Compatible Storage (`create-compatible-storage` 2.14.0, 2026-10-18, does not name Storage Drawers in its jar; its one client Mixin hooks Forge's `InteractionKeyMappingTriggered`, so it adds no key).

Excluded after the search (Modrinth `drawer` and `storage` searches on 1.20.1 Forge): Tom's Simple Storage (21.6 M downloads), Refined Storage (3.2 M), Ender Storage (0.7 M), Storage Delight (2.2 M), Create: Bigger Storage (53 k), Create: Storage [Neo/Forge] (0.97 M). None was read beyond its search row; they are judged by name as networks or other storage types, not as a box for drawers or chests (inference). Modrinth and CurseForge both list Storage Drawers, Functional Storage and Sophisticated Storage with the same 1.20.1 Forge file.

The author of Storage Drawers is Texelsaur (Modrinth owner, jar `authors` field); the source repository is `jaquadro/StorageDrawers` (Measured). The records brief wrote "Texelsaurus"; the owner name is Texelsaur.

## Features (what each does, default settings)

Storage Drawers (source read at commit `fa13651` on branch `1.20`, the commit behind 12.15.1, dated 2026-09-28; defaults in `ModCommonConfig` and `ModClientConfig`):
- Drawers: full and half, 1x1, 1x2, 2x2, plus framed drawers from the framing table and compacting drawers. Capacity is stacks of the item times its stack size. Defaults: full 1x1 32 stacks, 1x2 16, 2x2 8; half 16, 8, 4; compacting 32 and 16.
- Storage upgrades multiply the stacks: obsidian 2, copper 4, iron 8, gold 16, emerald 64, diamond 256, netherite 2048 (defaults).
- Controllers and slaves: a controller joins drawers within `controllerRange` 50 blocks. The controller search is a breadth-first search over connected blocks that runs on validation, not every tick (Measured by reading `ControllerSearch`).
- Upgrades (each `enableUpgrade` true): balance, conversion, creative storage, creative vending, fill level, illumination, hopper, magnet (range `[1,1,0]` to `[8,3,0]`), push and pull (added in 12.15.0, with sided I/O), one stack, portability, redstone, void, remote, plus the detached drawer (its contents stay in the item's NBT).
- Sided I/O (added in 12.15.0): each side has a mode (default, none, input, output, both), set with the IO key. The default mode lets outside blocks insert and extract, and turns the push and pull upgrades off for that side (`ConnectionMode`, read from the source; the meaning of the `ext` and `int` field names is inferred).
- Keys: the drawer key, shroud key (hide labels), quantify key, suspend key, priority key, personal key and connection key are items, not key bindings. The jar has no key mapping.
- Drop mode `KEEP` (default value Measured; the keep behaviour is inference from the name). The detached-drawer item stores its contents in its own NBT (Measured by reading `ItemDetachedDrawer`). `heavyDrawers`, `canStoreInDrawers` and `canStoreInContainers` are off.
- Compacting drawers: enabled, with the extra rules on by default (`enableExtraCompactingRules` true).
- Jade (and WAILA) plugin: `integration/Waila` is present and `enableWaila` is true by default, so the plugin is active when Jade is installed (Jade is installed). The One Probe plugin is present and inactive (not installed).
- Transfer upgrades: the block ticks only while a drawer has a hopper, magnet, push or pull upgrade (Measured by reading `BlockDrawers.tick`); the push and pull idle and active rates are 20 ticks by default.
- Client: item labels stop at 20 blocks (`labelRenderDistance`); quantity text is drawn only within 10 blocks (`quantityRenderDistance`); the fade setting (`quantityFadeDistance`, 20) is never reached by a label.
- Access transformers: two entries (`RecipeManager` `m_44054_` made public; `GuiGraphics` constructor made public).
- Side: `both`. Server and client both need the mod (Modrinth lists both as required).

Functional Storage (source at tag `1.20.1-1.2.14`, Titanium config):
- Drawers with 1, 2 and 4 slots per wood type (base 32, 16 and 8 stacks; the slot amount times 64 items), compacting drawers, framed drawers, fluid drawers (1, 2, 4), an ender drawer, an armory cabinet (4,096 slots), storage and framed controllers with extensions, a linking tool (range 8), a configuration tool.
- Upgrades: copper x8, gold x16, diamond x24, netherite x32 multipliers (Titanium config); collector, puller and pusher (4 items each), redstone, void, creative vending, iron downgrade. The drawer upgrades run every 4 ticks (`UPGRADE_TICK`).
- Keys: none (no key-related class). Mixins: none.

Sophisticated Storage (source at `1.20.x` head, 2026-11-29, `Config.java`):
- Barrels, chests and shulker boxes by tier: inventory slots wood 27, copper 45, iron 54, gold 81, diamond 108, netherite 132; upgrade slots 1 to 5 by tier. Limited barrels (1 to 4 locked types), tanks, and a controller with storage link, I/O, input, output and connector blocks.
- Upgrades: stack (tiers 1 to 5, and an omega tier), hopper (basic: 8 ticks per transfer, 1 stack; advanced: 2 ticks, 4 stacks), magnet, pickup, feeding, filter, compacting, jukebox, crafting, void, alchemy, smelting, blasting, smoking, pump, XP, infinity, stonecutter and tier upgrades (91 item names in the language file).
- Keys: none. Mixins: none. It depends on Sophisticated Core, which the pack already has, so Sophisticated Backpacks and Sophisticated Storage share the library.

Iron Chests (14.4.4): iron, copper, gold, diamond, obsidian, dirt and crystal (transparent) chests and trapped variants; in-place upgrades. Its block entity extends `BlockEntity` with `LidBlockEntity` (Measured by class references), not the vanilla `ChestBlockEntity`. No key bindings, no Mixins. Chest sizes were not read.

Create item vault (Create 6.0.8, tag `mc1.20.1-6.0.8`): `vaultCapacity` default 20 stacks per vault block (range 1 to 2048). Multi-block vaults share one combined inventory.

Mekanism bins (tag `v1.20.1-10.4.16.80`): one item type per bin (a single slot with a lock); capacity by tier: basic 4,096, advanced 8,192, elite 32,768, ultimate 262,144, creative unlimited (`BinTier`, read).

## Cost (requested: block entities, rendering, ticks, saving)

Measured by reading the source (not measured in the game):
- Block entities: one block entity per drawer block (`BlockEntityDrawers`, with per-slot data). No `BlockEntityTicker`. A block tick runs once after a change; it repeats only while a hopper, magnet, push or pull upgrade is in the drawer, at the upgrade's idle or active rate (20 ticks by default, minimum 1).
- Rendering (`BlockEntityDrawersRenderer.render`): per drawer, in this order: return if there is no player, if the player stands behind the front face, or if the drawer is farther than 20 blocks; skip the items when the shroud key is used; otherwise draw up to 4 items as 3D GUI item models (`ItemRenderer.render`, one call per slot, with a model lookup each frame), then the quantity text within 10 blocks (`Font.drawInBatch`). There is no culling override, so vanilla frustum culling and Entity Culling apply.
- Installed hooks on the same render path (Measured, class targets read from the jars): `BlockEntityRenderDispatcher` is hooked by Chloride (2), Entity Culling (1; `skipBlockEntityCulling` is false by default), Oculus (2), BadOptimizations (2) and Entity Texture Features (3). `ItemRenderer.render` is hooked by Platform (library; Inject and ModifyVariable), ModernFix, Flerovium (ModifyArg on `render`, Inject on `renderModelLists`), Gnetum (ModifyExpressionValue on `renderBakedItemQuads`) and Fast Items (Inject on `render*`, a wildcard whose methods were not resolved). ImmediatelyFast hooks GuiGraphics (HUD batching) and overwrites one `MultiBufferSource` method (`m_109900_`, name not resolved); its universal batching is on by default (its disable flag defaults to false). None of these is a hard conflict (scan), but each may change the drawer's icon or text path. Not measured.
- Chloride's defaults for tile entities: `tileEntities` true, `tileEntityDistanceX` 4096 (squared horizontal distance, 64 blocks), `tileEntityDistanceY` 32 (read from the 1.20.1 branch source; the pack keeps these defaults and only sets `entityDistanceX`). Drawers beyond 20 blocks are not drawn anyway.
- Optimized Block Entities (installed): renders chests, shulker boxes, signs, beds and other vanilla block entities as terrain meshes when they are static (its README, 1.20.1 branch). It does not reference Storage Drawers (no `storagedrawers` or `jaquadro` string in its jar), and it hooks `ChestBlockEntity` and `EnderChestBlockEntity`, which Storage Drawers and Iron Chests do not extend. So OBE does not optimize drawers: a drawer still goes through the normal block entity renderer (Measured by reading).
- Saving: each drawer stores its slot items and counts in its block entity NBT (Measured by reading the tile data classes). Capacity is computed with `Math.multiplyExact` into an int (Measured by reading `getMaxCapacity`); with the netherite upgrade a 1x1 drawer reaches 32 x 2048 stacks. Issue 1183 (integer overflow with the creative upgrade, closed) shows that the limit is real. The save size per drawer was not measured.
- Network: `markBlockForUpdate` sends a block update to tracking players on upgrade and attribute changes (Measured by reading `BaseBlockEntity`). Count updates go through `CountUpdateMessage` (not read in full).
- Open 1.20.1 reports about cost: 1216 (many drawers with icons visible drop the FPS from 160-180 to 30-40; with the shroud key 160-180; Claimed, no version or mod list). Iron Chests 311 (TPS, Claimed, 2023). Sophisticated Storage 868 (upgrade inventory checks cause server lag, Claimed, closed 2026-06-02). None of these was reproduced.

## Conflicts (requested list)

Each item gives what was checked, the label, and the result. The Mixin scan for all candidates is in the "Mixin scan" paragraph below.

- Sophisticated Core (shared inventory or screen code): Storage Drawers has no reference to any Sophisticated class (0 class matches; Measured). Sophisticated Storage uses the Core library (required, already installed). Core issue 533 (controller refresh with a Create packager) belongs to Sophisticated Storage (`.claude/refs/comparisons/backpacks/comparison.md`).
- Applied Energistics 2: Storage Drawers has no AE2 code. For the drawer side, the Forge item capability is answered by the Chameleon capability `ITEM_HANDLER` and the `PlatformBlockEntity*` classes, which return a `LazyOptional` (Measured by reading); the AE2 side (storage buses and interfaces) is inference, not read. The default sided mode allows insert and extract from outside (see Features). Claimed: a 1.19.2 export bus into a 1x1 drawer keeps voiding items (1074); not tested on 1.20.1. Duplication with AE2 (1243) is on 1.21 and was excluded.
- Create: the threshold switch crash (1305, 12.15.0, server, Create 6.0.8) came from an unsided capability lookup that returned no handler. The 12.15.1 commit `fa13651` ("Fix non-sided io crash") changes the controller, controller I/O, trim, standard and compacting platform block entities to return an empty `LazyOptional` in that case, and the changelog says the same (Measured by reading the commit; the jar's `PlatformBlockEntityTrim` and `PlatformBlockEntityController` classes reference `LazyOptional.empty`, Measured). Issue 1305 stays open with no maintainer reply: the link between the issue and the commit is inference from the matching description. Create's packager and funnels use the same item capability (inference). Create: Storage Drawers compat only changes recipes.
- Mekanism: Storage Drawers has no Mekanism code. Logistical transporters insert through the item capability (inference). Claimed: 1130 (Forge 1.20.1, Storage Drawers 12.0.3, Mekanism 10.4.6): a watchdog stops a server whose crash report names a logistical transporter inserting into a drawer; no reply, not reproduced, old version. Mekanism bins are a separate block with no link to drawers.
- Optimized Block Entities: see Cost. No conflict found; OBE does not touch drawers.
- ImmediatelyFast: see Cost (hooks on GuiGraphics and MultiBufferSource; batching on by default). Its mods.toml declares minecraft `[1.20,1.20.4]`, so it loads on 1.20.1. Not tested with drawer icons.
- Embeddium and Oculus: no Storage Drawers report found for either (searched the issue titles of the three repositories: hits are Storage Drawers 1168 (Fabric, Sodium, closed), Sophisticated Storage 932 (Sodium, closed), and Functional Storage 231 and 413 (shader bobbing; an Iris request)). Oculus, Chloride, Entity Culling, BadOptimizations and Entity Texture Features hook the `BlockEntityRenderDispatcher` class (see Cost), the dispatcher that calls the drawer renderer. Not tested with shaders on. Distant Horizons: no record; drawers are block entities, so Distant Horizons' terrain LODs probably show only the block model (inference).
- EMI and JEI: Storage Drawers has no JEI or EMI class (0 matches). Its recipes are standard. Claimed: EMI stuck on "waiting for recipe data" with Storage Drawers (1143, 1.20.1, closed the same day).
- Curios: no reference in Storage Drawers (0 matches). Not relevant.
- GraveStone Mod: no reference in Storage Drawers. A broken drawer carries its contents in its item NBT (`ItemDetachedDrawer` sets the stack tag), so a dead player's inventory could carry them to a grave (inference, not tested).
- Almost Unified: the Almost Unified patterns (nuggets, dusts, gears, gems, ingots, raw_materials, ores, plates, rods, wires, storage_blocks) do not match Storage Drawers' tags (`storagedrawers:drawers`, `full_drawers`, `half_drawers`, `trim`, keyrings and keys) or Sophisticated Storage's `forge:barrels` and `forge:chests` (Measured tag names; the pattern list is from `.claude/refs/notes.md`, not from the Almost Unified jar).
- Jade: Storage Drawers ships a Jade plugin (on by default). Claimed: 1256 (1.20.1 Forge: only the count shows, the stack option does not work) and 1306 (1.20.1 Forge: not right with Jade; a 12.15.1 user says exact counts are gone, 2026-10-06). Both open.
- Harium (installed) includes Lithium's hopper mixins (Redirects on `HopperBlockEntity` extract and insert-and-extract, Overwrite on `m_59397_`). Storage Drawers' own hopper and push logic is a block tick, not vanilla hoppers, so a hopper into a drawer is untested (inference). Sophisticated Storage has an open Lithium hopper report (800).
- Access transformers: Storage Drawers' two entries make `RecipeManager.byType` and the `GuiGraphics` constructor public. Installed Mixins hook `RecipeManager.apply` (Almost Unified, ModernFix, Platform) and inject into the `GuiGraphics` constructor (ImmediatelyFast). An access change does not stop a Mixin injection (inference), so no clash is expected.
- Shader packs: Storage Drawers is not a shader; its icons are ordinary block entity renders (inference), so shaders should draw them. Not tested.

Mixin scan (Measured): 194 jars, 4,997 Mixin rows (4,991 from the 187 pack jars, nested jars included, and 6 from Create: Compatible Storage). Hard conflicts (same call with `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method) against each candidate: Storage Drawers 0, Functional Storage 0, Sophisticated Storage 0, Iron Chests 0, Iron Chests: Restocked 0, Create: Compatible Storage 0 (it hooks Create's `MountedItemStorage` and Handcrafted's `CounterBlock`; no installed Mixin hits the same method, shared-hook count 0). Titanium: no Mixin config and no spongepowered reference (Measured in the jar, not in the scan). No installed jar has a Mixin on a Storage Drawers, Functional Storage, Sophisticated Storage or Iron Chests class (Measured: 0 rows). The scanner does not resolve refmaps and keeps SRG names as written, so a hook on an obfuscated name could be missed; none of the candidates has a Mixin, so the scan cannot miss a hard conflict through a candidate's own Mixin. Data: `data/mixin_compare_*.txt`, `data/mixin_rows_pack_and_candidates.tsv`.

## Third-party reports (selected)

Full list with states and dates: `data/issues_selected.tsv` (28 rows; titles and states from the GitHub issue lists, Measured 2026-12-01). Storage Drawers has 501 open issues (the issue list without pull requests, all versions; Measured, GitHub API), 40 open ones mention 1.20.x or 12.1x, and the repository's default branch is 1.21. Excluded as other versions or loaders: 1243 (1.21), 1182 and 1172 (Fabric 1.20.1), 1168 (Fabric), 1288 and 1273 (NeoForge). Notable for 1.20.1 Forge: 1305 (fixed in 12.15.1), 1309 (duplication with a push upgrade, 12.15.1, Claimed), 1306 and 1256 (Jade), 1130 (Mekanism, Claimed), 1216 (FPS, Claimed).

Functional Storage: 93 open issues (default branch 1.21). 1.20.1-tagged: 470 (drawers moved by Create duplicate items), 474 (controller connects to all inventories), 488 and 491 (closed duplication reports), 562 (client crash on a configuration tool), 231 (shader bobbing).

Sophisticated Storage: 86 open (default branch 1.21.x; the 1.20.x branch was pushed 2026-11-29). 1.20.1-related: 800 (Lithium hopper), 928 (hoppers and chutes on Forge 1.20.1), 868 and 871 (closed lag and memory claims), 932 (Sodium, closed). Its 955, 950 and 948 concern AE2 and Refined Storage on later lines.

Iron Chests: 79 open (default branch 1.21.9-neoforge; a 1.20.x branch exists). 311 (TPS on 1.20.1), 303 (FPS when opening chests), 331 (not an inventory on a Create contraption).

## Before adding (the test the decision needs)

Storage Drawers can be added on the defaults (no config ships). Run in a scratch world on the pack (first launch with Jade, EMI, Create, AE2 and Mekanism loaded) before it goes into `dev`:
1. Log: no crash and no Mixin or mod-loading error; Jade shows the stack and the count of a drawer.
2. Transfer: a vanilla hopper and a Mekanism logistical transporter into and out of a 1x1 and a 2x2 drawer, an AE2 storage bus on a drawer (insert and extract), and a Create packager and funnel next to a drawer. Watch for duplicated or lost counts and for a stall (watchdog).
3. Push and pull upgrades (new in 12.15): one drawer with a push and one with a pull, next to a chest and a Mekanism transporter. Look for duplication (report 1309). If it appears, set `enableUpgrade` to false for Push and Pull (see Settings).
4. Render cost: 40 or more drawers with icons in view within 20 blocks; frame time with the shroud key on and off, and with a shader pack on and off (the pack's shaders). Compare with no drawers in view.
5. Save: restart the world and check the counts and the locked and personal-key state.

Expected verdict if the test passes: add Storage Drawers 12.15.1 (Modrinth, `side = "both"`); no pin is proposed.

## Settings needed (if added)

- None is required; the defaults are the pack's values. No key binding is shipped (the jar has none).
- Jade's plugin is on by default (`enableWaila` true), which is the desired state.
- Only if the test shows duplication with the push or pull upgrade: `enableUpgrade = false` for the Push and Pull upgrades in the Storage Drawers common config. The config group is `Upgrades` with sections `Push` and `Pull` (`ModCommonConfig`); the file name (expected `storagedrawers-common.toml`) and the TOML layout were not run. The file would go in `config/` (enforced) because it is a gameplay setting (`CLAUDE.md`, Rules).
- Do not add Storage Drawers Create compat unless the Create-material recipes are wanted: it changes the compacting and controller recipes (data only, needs Create).

## Not checked

- No game run: no FPS, duplication, freeze, save-size or Jade measurement. Every cost is by reading.
- Storage Drawers was read from source at commit `fa13651` (branch 1.20, 2026-09-28, the date of the 12.15.1 release); the jar was not decompiled. Only the unsided fix was checked class by class (`LazyOptional.empty` in two classes; the inner classes of the standard and compacting block entities were not checked).
- Chloride, Entity Culling and ImmediatelyFast defaults were read from their GitHub branches (`1.20.1`, `1.20`, `1.20`), not from the exact jar versions in the pack (Chloride 1.8.1, Entity Culling 1.11.3, ImmediatelyFast 1.5.5).
- AE2, Create (packager, funnels) and Mekanism (logistical transporters) were not read; their interaction with drawers is inference from the shared item capability.
- Harium's Lithium hopper mixins: the target list was read; their effect on a drawer is untested.
- GraveStone Mod was not read beyond the absence of references in Storage Drawers.
- Distant Horizons: no check.
- Functional Storage's base capacity: slot amount read (32 stacks for 1x1), but no game check. Sophisticated Storage's stack-upgrade multipliers were not read.
- CurseForge: 1.20.1 file lists came from WebFetch of partial pages; download totals are all-version counts. No CurseForge API key was used.
- Iron Chests chest sizes, and Create Crafts & Additions interplay, were not read.
- Downloaded jars are in the working scratchpad (outside the repository) and were only read (zip listing and class strings), never run.

## Sources

- Modrinth API (projects `storagedrawers`, `functional-storage`, `sophisticated-storage`, `iron-chests`, `ironchests`, `titanium`, `storage-drawers-create-compat`, `create-compatible-storage`, `drawers-tooltip`; searches `drawer` and `storage`, 1.20.1 Forge), 2026-12-01.
- CurseForge project and files pages: storage-drawers, functional-storage, sophisticated-storage, iron-chests (WebFetch, partial).
- moddex: https://moddex.gg/mod/storage-drawers (WebFetch: owner Texelsaur, links, combined total).
- GitHub (read-only API): jaquadro/StorageDrawers (tags, branch `1.20`, commit `fa13651`, issues), P3pp3rF1y/SophisticatedStorage (branch `1.20.x`, issues), Buuz135/FunctionalStorage (tag `1.20.1-1.2.14`, issues), progwml6/ironchest (issues), Creators-of-Create/Create (tag `mc1.20.1-6.0.8`), mekanism/Mekanism (tag `v1.20.1-10.4.16.80`), SrRapero720/chloride (`1.20.1`), tr7zw/EntityCulling (`1.20`), RaphiMC/ImmediatelyFast (`1.20`), maDU59/OptimisedBlockEntities (`1.20.1`).

## Files

- `.claude/refs/comparisons/bulk-storage/comparison.md` (this file)
- `.claude/refs/comparisons/bulk-storage/scripts/pack_jars.sh` (hash check of the pack jars; fetches the five missing ones)
- `.claude/refs/comparisons/bulk-storage/scripts/mixin_scan.ts` (Bun scanner, copied from `.claude/refs/comparisons/nuclear-tech/scripts/`)
- `.claude/refs/comparisons/bulk-storage/scripts/run_scan.sh` (scan and compare commands)
- `.claude/refs/comparisons/bulk-storage/data/` (`candidates.tsv`, `pack_jar_hashes.tsv`, `mixin_rows_pack_and_candidates.tsv`, `mixin_compare_*.txt`, `issues_selected.tsv`)

Decision (user, 2026-12-01): add Storage Drawers 12.15.1 on the defaults; the five checks above gate the merge of the pull request. Functional Storage, Sophisticated Storage and Iron Chests are not added.
