# GUI resource packs: Unique Dark Refined, JavaUI and alternatives

Decision 2026-12-01 (user): none of the packs is added. See `.claude/refs/comparisons/index.md`.

Research date: 2026-12-01. Nothing was run in the game. The user has not approved anything. The result is provisional and not exhaustive (see `coverage_report.md`).

Evidence levels: Measured (counts, dates, hashes), Measured by reading (zip contents, jar class strings, shader and lang files), Claimed (an author's statement), inference (reasoned, not checked).

## Result

- JavaUI: reject. All 33 of its asset files sit under `textures/gui/sprites/`, the GUI layout of Minecraft 1.20.2 and later. The 1.20.1 client reads `textures/gui/widgets.png` and has no `sprites` folder, so the pack changes nothing here (Measured by reading). Modrinth's "1.20 to 1.21.5" tag does not mean it works on 1.20.1.
- Unique Dark Refined (UDR) Lite 1.9: hold. Its 1.20.1 build themes the vanilla screens and Create and nothing else the pack has. AE2, JEI, EMI, Sophisticated Backpacks, Curios, Mekanism, Botania, Iron's Spells, TACZ and the rest stay light: a half-dark UI. The 1.20.1 line has had no release since 2025-11-04. The same author's Unique Dark (UD) Lite 2.10 (2026-11-13) covers AE2, JEI, Sophisticated Backpacks, Curios, Waystones and part of EMI on top of the same base, and is the better fit if that look is wanted. "No pack" is a valid option.

## Candidates (the two asked for, the sibling, and the main alternatives)

All Modrinth first; CurseForge numbers from the cfwidget mirror. "Works" = the zip has `textures/gui/widgets.png` (the 1.20.1 layout). Vanilla = how many of the 86 vanilla 1.20.1 GUI PNGs the pack replaces. Full matrix: `data/pack_matrix.csv`, ledger: `products.csv`.

| Pack | Version (1.20.1) | Downloads Modrinth total / on 1.20.1 / CurseForge total | Last 1.20.1 release | pack_format | Works | Vanilla | Core shader | Size, files |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Unique Dark Refined Lite | 1.9 | 309 k / 27.5 k / 611 k | 2025-11-04 (same file on CurseForge) | 15 | yes | 49/86 | 2 text | 5.8 MB, 1132 |
| JavaUI | 1.0 | 26.5 k / 26.5 k / not listed | 2025-01-16 | 9 | no (sprites only) | 0/86 | none | 39 KB, 35 |
| Unique Dark Lite | 2.10 | 4.09 M / 1.04 M / 5.58 M | 2026-11-13 | 15 | yes | 49/86 | 2 text | 8.2 MB, 1136 |
| Default Dark Mode | 2023.7.0 (1.20) | 8.57 M / 1.98 M / 16.1 M | 2023-07-09 | 15 | yes | 46/86 | 2 text | 0.66 MB, 493 |
| Default Dark Mode: Expansion (modded add-on) | 2026.9.1 | 366 k / 360 k / 355 k | 2026-09-01 | 18 | no vanilla, mod files only | 0/86 | none | 1.9 MB, 1439 |
| Mandala's GUI Dark mode 4.5 modded (v5 vanilla-only: 2024-01, pack_format 22, 3.26 M) | 4.5 | 7.57 M all versions, 1.13 M this file / 7.04 M tagged 1.20.1 / 42.7 M all versions | 2023-09-10 | 13 | yes | 58/86 | none | 1.0 MB, 650 |
| GUI Revision Dark | 6.3.0 | 465 k / 195 k / 233 k | 2025-10-24 | 15 | yes | 52/86 | 1 text | 4.0 MB, 907 |
| Dark Smooth GUI (colour variants) | 0.14.1 | 926 k / 339 k / not found | 2026-08-09 | 15 | yes | 63/86 | 4 (text, gui, gui overlay, position_color) | 2.1 MB, 210 |
| Colourful Containers Dark (1.21.4 file) + Modded Compat 5.6 | 1.21.4 / 5.6 | 531 k / 519 k and 379 k / 288 k | 2025-03 / 2025-06 | 42 / 15 | yes / mod files | 49/86 | none | 1.0 MB, 751 |
| Dark Coffee GUI | 2.2.1 | 107 k / 26.6 k / 942 k | 2026-07-03 | 15 | yes | 57/86 | 2 text | 0.28 MB, 100 |
| OreUI Recreation (OreUI-style) | 1.2 for 1.20.1 | 22 k / 6.4 k / 5 k | 2025-03-29 | 15 | yes | 38/86 | none | 0.3 MB, 182 |
| Ore UI, as Unintended (javabed-ui, beta) | 0.5 | 6.6 k / 2.6 k / not found | 2025-01-12 | 15 | yes | 29/86 | none | 2.0 MB, 98 |
| Ore4J, OreUI (zhengxuan), Bedrock UI for Java | 4.0.0, 1.0.5, 1.0 | 226 k, 13.5 k, 2.3 k | 2026-07-20, 2025-07-27, 2026-05-10 | 69, 34, 15 | no (sprites only) | 0/86 | none | - |
| No pack | - | - | - | - | - | - | - | 0 |

Traps in the platform data (Measured): Mandala's "latest" file tagged 1.20.1 (2.1, 2025-12-17) is a 1.21.6 build (pack_format 64, 501 sprite files); its real 1.20.1 builds are v5 (vanilla, 2024-01, pack_format 22) and v4.5 modded (2023-09). Colourful Containers' newest file (26.2) has no `widgets.png`; the 1.21.4 file has. Ore4J, OreUI and Bedrock UI have the same flaw as JavaUI.

## Q1. What each pack retextures

JavaUI (Measured by reading, 35 files: `pack.mcmeta`, `pack.png` and 33 asset files, PNGs and animation `.mcmeta`) for `widget/button`, `button_highlighted`, `button_disabled`, slider, checkbox, locked/unlocked and cross buttons, social interaction buttons. No fonts, sounds, tooltips or containers. Every path is `assets/minecraft/textures/gui/sprites/...`. The vanilla 1.20.1 client jar has 0 files under `textures/gui/sprites` and draws buttons from `widgets.png`. No installed jar reads `minecraft:` sprite widgets: the sprite-style paths in Fzzy Config are its own `fzzy_config` copies, in Touhou Little Maid a Java package name (class-string scan of 182 jars).

Unique Dark Refined Lite 1.20.1 (Measured by reading, 1132 files, 1129 under `assets/`):

- `minecraft` (200 files): 49 of the 86 vanilla GUI PNGs. Widgets (buttons, hotbar, boss-bar strip), slider, checkbox, inventory and creative inventory, crafting table, furnace (blast furnace and smoker are byte-identical to it in Lite), chest, shulker, anvil, enchanting, villager, horse, dispenser, hopper, brewing, beacon, smithing, loom and the other container backgrounds, recipe book and button, advancements widgets, tabs and window, HUD `icons.png`, `bars.png`, book, world and server selection, resource pack list, social interactions, the title panorama (6 images and overlay), empty-slot item icons. Two core shaders (`rendertype_text.fsh`, `rendertype_text_intensity.fsh`) and 130 `lang` files.
- Not replaced (Measured): `options_background.png` and `light_dirt_background.png` (the dirt tile of options screens), advancement tab backgrounds, `toasts.png`, tab buttons, title logo, hanging-sign icons, bundle and stats icons. Tooltips are not retextured: 1.20.1 draws them in code. No fonts, no sounds.
- `create` (22 files, all match paths in Create 6.0.8; 16 of Create's 38 GUI PNGs are not covered: advancements, clipboard, logo, overlay, station map, train map, value settings, JEI widgets, panorama) and `entity_features` (3 files, ETF's settings icons).
- Inert here: 786 files for Clayworks, 41 OptiGUI files (variants for villager professions, horses, llamas; OptiGUI has no Forge 1.20.1 build, Modrinth lists Fabric and Quilt only), and 20 more namespaces of mods that are not installed (Apotheosis, AppleSkin, Traveler's Backpack, yyz's backpack, Woodworks and others).
- Lang side effect (Measured): the 16 keys of `en_us.json` (and `ja_jp.json`, same blanks) set the container titles `container.chest`, `chestDouble`, `crafting`, `enchant`, `furnace`, `inventory`, `repair`, `shulkerBox` and the entity names `horse`, `donkey`, `mule`, `llama`, `trader_llama`, `camel` to empty strings. Titles vanish from vanilla screens (the art carries them), and (inference) those entity names are empty wherever they are shown, for example Jade, death messages, EMI. Unique Dark blanks 44 keys, adding the other containers, chest minecarts, hopper minecarts and chest boats. The Japanese Language Pack (top of the list) has none of these keys, so it does not undo them; whether jtrans fills them was not checked.
- Core shader (Measured by reading, inference for the effect): in `vertexDistance > 800` (the GUI) any text whose colour is about 0.248 grey is turned white. The vanilla text vertex shader multiplies the colour by the lightmap, and 0x404040 (vanilla's label grey, 0.251) times the full-light lightmap sample (about 0.988) is 0.248, so the shader targets text drawn in the default label colour. The author's 1.9.1 changelog says the shaders "replace the text color". Consequence (inference): a mod screen that stays light and draws its labels in 0x404040 gets white text on a light background. 20 installed jars contain the constant 4210752/0x404040 (`data/jars_with_0x404040_constant.tsv`; not every use is a text colour): Aether 5, Doggy Talents 5, Ice and Fire 5, Superb Warfare 4, Sophisticated Core 3, Mowzie's Mobs 3, YACL 3, Curios 2, Create Additions 2, and one each in Create, Mekanism, Better Advancements, Touhou Little Maid, TACZ, Small Ships, Twilight Forest and others. Iris documents that custom core shaders of resource packs are ignored while a shader pack is loaded; whether Oculus 1.8.0 also ignores them for GUI text, which would leave dark-grey labels on the dark art, was not tested.

### Which installed mods' GUIs go dark (Measured by reading: replaced file paths against the installed jars' GUI PNGs; "stays light" is inference)

| Installed mod | UDR Lite 1.9 | Unique Dark Lite 2.10 |
| --- | --- | --- |
| Vanilla screens and widgets, mod screens that reuse vanilla textures | dark | dark |
| Create 6.0.8 | 22/38 | 22/38 |
| Entity Texture Features config | 3/6 | 3/6 |
| Sophisticated Backpacks (textures live in Sophisticated Core 1.5.42) | 0/7, light | 7/7 |
| AE2 15.4.12 | 0/39, light | 38/39 |
| JEI 15.56 | 0/49, light | 46/49 |
| EMI 1.1.24 | 0/8, light | 3/8 (background, buttons, widgets) |
| Curios 5.14.1 | 0/2, light | 2/2 |
| Waystones 14.1.21 | light | 3/4 |
| The Twilight Forest | light | goblin tinkering and JEI icons covered |
| Ice and Fire CE | light | 7/49 |
| Immersive Aircraft | light | 1/4 |
| Mekanism and Generators, Botania, Iron's Spells, TACZ, Superb Warfare, Touhou Little Maid, Aether, Cataclysm, Mowzie's Mobs, Doggy Talents, Better Advancements, Immersive Vehicles, Small Ships, Simply Swords, L2 Hostility, GraveStone, Steam 'n' Rails | light | light |

Config screens (Cloth Config, YACL, Fzzy Config, MidnightLib) get dark vanilla buttons, but their own backgrounds are theirs. Jade's tooltip and the code-drawn vanilla tooltip are not retextured.

### Lite versus Full

- Modrinth and CurseForge carry only Lite; Full is on the author's Patreon and Buy Me a Coffee (the pages say so; the Patreon page is login-gated, so not checked). Lite lacks the block-specific art for 17 blocks (Blast Furnace, Smoker, Trapped Chest, Ender Chest, Barrel, coloured shulkers, Brewing Stand, Beacon, Stonecutter, Grindstone, Cartography Table, Smithing Table, Loom, Dispenser, Dropper, Crafter, Hopper), per the author's table (Claimed). The Lite zip still holds a dark container PNG for those blocks (Measured by reading); only furnace, blast furnace and smoker are identical files. Variants that need OptiGUI are Full-only or inert on Forge.
- Whether Full has a 1.20.1 build: for Unique Dark yes by implication (the changelog of the Lite 1.20.1 file 2.10 lists "full version exclusive" items, and Patreon shows a locked post "Unique Dark - Full v2.10"); for Refined not verified.

## Q2. Overlap and stacking

- JavaUI shares no file with UDR or with any installed resource pack (0 of 33). Because it does nothing on 1.20.1, order is irrelevant and nothing is lost. "Redundant once UDR is on" is true in the trivial sense: UDR replaces `widgets.png` and JavaUI never touched it.
- A pack that does work (OreUI Recreation 1.2, "Ore UI, as Unintended") shares 41 of its 177 and 41 of its 95 files with UDR, including `widgets.png`, `slider.png`, `inventory.png` and `generic_54.png`. A resource pack replaces a whole file: the higher pack wins every shared file, and `widgets.png` also holds the hotbar and bars. OreUI-style buttons and a dark UI cannot be merged by stacking. Put the OreUI-style pack below the dark one and its shared files are dead; put it above and the dark buttons, hotbar and boss-bar strip are gone.
- UDR and the installed resource packs share one path: `assets/minecraft/lang/ja_jp.json` with the Japanese Language Pack (AzukiV57.zip, on top). No other overlap with Fluid & Foolish, Fresh Animations, Fresh Maids, Iron Girl, Piglin-Chan, the four Melody's packs or Visual Titles (path comparison). Unique Dark has the same single overlap.
- Unique Dark and Default Dark Mode: Expansion share 217 paths (JEI 22, Create 14, Curios 13, Sophisticated Core 13, AE2 4); Expansion alone adds Mekanism (21 of 237 GUI PNGs, among them `base.png`, element holders and progress bars), Botania (6/41), TACZ (6/7), Aether (9/71). If stacked, the one on top wins the shared files; the two styles differ (not looked at in the game).

## Q3. pack_format

- UDR 15 and UD 15: read by 1.20.1, no `incompatibleResourcePacks` entry.
- JavaUI 9 (`supported_formats` 1 to 100 is ignored by 1.20.1): would count as too old and need an entry, but it is rejected.
- Alternatives that would need an entry: Default Dark Mode: Expansion (18), Mandala's 4.5 modded (13), Dark GUI Experience+ (13), Mandala's unofficial compat (34).
- The 1.20.2+ builds of UDR have a `pack.mcmeta` overlay typo fixed in 1.9.3 (issues 11 and 12); the 1.20.1 build has a plain `pack.mcmeta` and is not affected.

## Q4. Conflicts with what is installed

Resource packs have no Mixin, so there is no class-level scan. Findings:

- `.claude/refs/notes.md` and `.claude/refs/issues.md` hold no rule against a GUI pack. No installed mod or pack ships a path that UDR also ships, except the Japanese lang file above.
- Smooth Gui (screen slide-in, 220 ms) and Immersive UI (hotbar selector, cursor item): both draw on top of whatever `widgets.png` says; Immersive UI uses its own `spark.png` and vanilla particles. The pack ships `widgets.png` with a dark hotbar and selector, consistent with both (inference, not seen). Smooth Gui reads `container/generic_54.png` (string), so its slide shows the dark chest background.
- Simply Tooltips draws tooltips from JSON themes, not from vanilla GUI PNGs, so neither pack changes it.
- EMI and JEI: UDR leaves both light; UD themes JEI almost fully and EMI's background, buttons and widgets. Both mods also show vanilla container art in recipe views (EMI uses vanilla `brewing_stand.png` and `grindstone.png`), so a dark icon on a light recipe panel appears with UDR.
- Better Advancements ships its own `widgets.png`, `tabs.png` and `window.png`, so the vanilla advancement textures UDR replaces do not apply to its screen: it stays light.
- Sophisticated Backpacks (added 2026-12-01, the user's choice): light with UDR. Two small add-ons dark it (Dark GUI for Sophisticated Backpacks 1.1, 2024-08, pack_format 4; True Dark UI Sophisticated Backpacks 1.20-26.x, 2026-09-28, pack_format 15, 8 files; both replace 6 of 7 Sophisticated Core textures; not run). UD covers all 7.
- Oculus shader packs: see the core shader paragraph. The pack ships four shader packs and none is selected at first launch. Distant Horizons draws no text.
- Quick Pack hooks `SpriteLoader` and `FilePackResources` (`.claude/refs/issues.md`); a bigger zip does not change that. Not run.
- Japanese: jtrans hooks text drawing (`.claude/refs/issues.md`); whether it changes the blank keys was not checked.
- Fluid & Foolish, Visual Titles, entity packs: no shared path.
- Mod GUIs with a config for colour: not found in the installed set by reading (Jade has theme settings; not read).

## Q5. Alternatives (Modrinth, searched with 1.20.1 and the `gui` category; CurseForge partly)

- Best modded coverage in the installed set, measured: Unique Dark 2.10 (AE2, JEI, Sophisticated Core, Curios, Waystones, EMI part, Create, Twilight Forest), then Default Dark Mode 2023.7.0 (AE2 37/39, Sophisticated Core, Better Advancements 3/3, EMI 2/8, vanilla 46/86; frozen 2023-07) and its Expansion (Mekanism, Botania, TACZ, Aether, JEI 21, Create 16), GUI Revision Dark 6.3.0 (JEI 44/49, Sophisticated Core, 2025-10) with More Modded GUI Revision Dark (EMI 7/8, Cataclysm 6/37), Dark Smooth GUI (EMI 7/8, Sophisticated Core, vanilla 63/86, but four core shaders including `rendertype_gui`), Colourful Containers Modded Compat 5.6 (JEI 42/49, Create 22/38, Sophisticated Core).
- Largest vanilla coverage: Mandala's v5 (69/86, no mod files, no core shader, 2024-01), Dark Smooth GUI 63/86.
- Packs without a core shader (no text-colour hack): Mandala's (all builds), Colourful Containers, Default Dark Mode Expansion, OreUI Recreation, Ore UI as Unintended.
- No mod set is covered by any one pack: Mekanism appears only in the Expansion add-on, Iron's Spells at 3 to 6 of its 129 GUI PNGs (Colourful Containers Modded Compat, Default Dark Mode Plus; a separate "Mandala Iron's Spellbooks" pack, 11 k downloads, 2025-01, was not read), Touhou Little Maid, Superb Warfare, Cataclysm (partly), Better Advancements (Default Dark Mode, Mandala's 4.5) in few or none. A fully dark pack needs a stack and still leaves gaps.
- Stability: Default Dark Mode and Mandala's 1.20.1 lines are frozen (2023-07, 2023-09 and 2024-01) but have the largest user bases (1.98 M and 1.13 M downloads on 1.20.1); Unique Dark, Dark Smooth GUI, Dark Coffee and Recolourful Containers released in the last six months.
- "No pack": vanilla grey everywhere, no lang blanks, no core shader, no file added.

## Q6. Cost

- UDR: 5.77 MB, 1132 entries (225 live: 200 `minecraft`, 22 Create, 3 ETF; 904 inert). UD: 8.15 MB, 1136 entries. The 11 existing resource packs hold 7,600 asset entries (Melody's Villagers 4,196, Japanese Language Pack 2,315), so either pack adds about 15 %.
- GUI textures are not stitched into an atlas; they are read when a screen opens. Quick Pack's gain depends on file counts in zip packs (`.claude/refs/notes.md`); the added count is small. Reload time was not measured (inference).
- Two core shaders recompile at every reload; negligible (inference).

## Settings and first launch (if the user adds a pack)

- Metafile `resourcepacks/<slug>.pw.toml`, `side = "client"` (Modrinth lists client required, server unsupported; confirm after `packwiz modrinth add`). Both file names are fixed per line: `UD Refined - Lite - 1.20.1.zip`, `Unique Dark - Lite - 1.20.1.zip`, so `packwiz update` does not rename them.
- `config/defaultoptions/extra/options.txt`, key `resourcePacks`: add one id. Suggested place: after `file/Visual Titles 1.3.zip` and before `file/AzukiV57.zip`, so the Japanese pack keeps the top slot its author asks for and no shared path changes hands. Example (UDR): `...,"file/Visual Titles 1.3.zip","file/UD Refined - Lite - 1.20.1.zip","file/AzukiV57.zip"]`; for Unique Dark `file/Unique Dark - Lite - 1.20.1.zip`.
- `incompatibleResourcePacks`: no change for UDR or UD (pack_format 15). Entries would be needed for JavaUI (9) and for any alternative listed in Q3.
- Existing instances keep their own `options.txt`; players enable the pack by hand. After adding, check the first-launch log of a new instance for a `Populated options.txt` line and the pack list in-game.
- Records on adding: `.claude/refs/list.md` and `docs/modlist.md` (Resource Pack), `.claude/refs/settings.md` (the `resourcePacks` row), `.claude/refs/notes.md` (the lang blanks and core shader), `.claude/refs/issues.md`.

## Open questions for the user

1. Is the look of UDR (the "complete redesign") the reason, or only "dark"? If only dark, Unique Dark Lite 2.10 covers more of the pack.
2. Is a half-dark UI acceptable (Mekanism, Botania, Iron's Spells, TACZ, Touhou Little Maid, Aether, Better Advancements stay light with any single pack)? A stack (Unique Dark plus Default Dark Mode: Expansion) darkens Mekanism, Botania, TACZ and Aether but mixes two styles; not looked at in the game.
3. Are blank horse, donkey, mule, llama and camel names (and with Unique Dark chest minecart and boat names) acceptable?
4. Is an OreUI feel wanted on top of dark? It cannot be stacked (Q2); OreUI Recreation alone is the working OreUI-style pack for 1.20.1.

## Not checked

- Anything in the game: legibility of labels with and without each shader pack on, whether Oculus 1.8.0 ignores the text core shader for GUI, jtrans against the blank lang keys, how the packs look next to Immersive UI, Smooth Gui, EMI and Jade.
- The Full versions (Patreon, login-gated); the Unique Dark Full 1.20.1 build is inferred.
- OptiGUI-dependent variants (no Forge build).
- Which of the 20 jars with the 0x404040 constant draw text with it.
- CurseForge: only a subset of projects (cfwidget mirror, no API key); Dark Smooth GUI, Reimagined GUI, Colourful Containers were not found by guessed slugs.
- Small dark packs in the Modrinth results that were not downloaded (about 80 more; see `coverage_report.md`), and CurseForge-only packs.
