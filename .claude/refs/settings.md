# Settings

Settings the pack ships. Nothing here was tested in-game. Where a file lives is set by the Rules in `CLAUDE.md`: `config/defaultoptions/` and `config/defaultoptions/extra/config/` apply only when the target file does not exist, `config/` is enforced. Chloride and Oculus are in `config/` although they are client settings: they create their files before Default Options runs (next paragraph).

Only keys that differ from the default are written. Everything else stays at the default. Overlapping features were checked and are complementary (see `.claude/refs/notes.md`).

Files under `config/defaultoptions/extra/` are copied by Default Options in the same call that creates `options.txt`, at its `PRE_LOAD` stage when `Options.load` starts, which is before most mods read their configs. The source of its 1.20.1 branch puts the extra handler at `EARLY_LOAD`, but the installed 18.0.5 does not: the first-launch log of 2026-11-29 has `options.txt` first and the extra files 20 ms later, both before the game read the file. `options.txt` ships as `config/defaultoptions/extra/options.txt`, not as `config/defaultoptions/options.txt`: that handler copies the file line by line and skips every line that starts with `key_` (`DefaultOptionsDefaultHandlers`, `withLinePredicate`), so key lines in it never reached the game; a file of the extra folder is copied as it is.

The extra files do not reach a mod that creates its config before that point, because Default Options copies a file only when the target does not exist. First launch of a new instance, 2026-11-30 (the author): Default Options logged `Populated` for ten config files and `options.txt` (23:04:47.338 to 23:04:47.362) and for neither `chloride-client.toml` nor `oculus.properties`. Chloride had created its file at 23:04:46.727 and Oculus at 23:04:47.274. Chloride's own file held the mod's defaults (the instance's `chloride-client.toml_backup1` has `mode = "WINDOWED"`, `fpsDisplay.mode = "ADVANCED"`, `hideJREMI = false`, `entityDistanceX = 4096`, `chests = false`), so nothing the pack set for Chloride or Oculus was applied. Both files are therefore shipped in `config/` (the file is in place when the instance is imported). A pack update overwrites a file in `config/`. After you add a client config under `extra/config/`, look for its `Populated` line in the first-launch log. Not run again after the move.

## Vanilla

File: `config/defaultoptions/extra/options.txt`

| Key | Value | Reason |
| --- | --- | --- |
| `renderDistance`, `simulationDistance` | `8`, `8` | Short vanilla range. Distant Horizons covers the far range. |
| `entityDistanceScaling` | `2.0` | Entity render distance of about 8 chunks (128 blocks) for an average-size mob. It is a multiplier of 64 blocks times the entity's size, not a chunk count. |
| `particles` | `2` | Minimal particles. |
| `mipmapLevels` | `0` | Mipmaps off. |
| `graphicsMode` | `0` | Graphics "Fast" (processing first). Vanilla values: 0 Fast, 1 Fancy, 2 Fabulous. |
| `renderClouds` | `"false"` | Clouds off. |
| `entityShadows` | `false` | Entity shadows off. |
| `guiScale` | `3` | GUI scale 3x. |
| `fov` | `0.75` | Field of view 100. `options.txt` stores `(degrees - 70) / 40`, not degrees. |
| `lang` | `ja_jp` | Japanese. |
| `mouseSensitivity` | `0.165` | Sensitivity 33%. `options.txt` stores half of the percent shown in the game (default `0.5` is 100%). |
| `onboardAccessibility` | `false` | Skips the accessibility and narrator screen at first launch. |
| `soundCategory_music` | `0.0` | Music volume (the Music slider, the vanilla BGM) at 0%. Chosen by the user (2026-11-27). The other sound categories stay at the default `1.0`. |
| `maxFps` | `240` | Frame limit 240 (the vanilla default is 120, "Unlimited" is 260). Chosen by the user (2026-11-30). |
| `enableVsync` | `false` | V-Sync off (the vanilla default is `true`). Chosen by the user (2026-11-30). |
| `ao` | `false` | Smooth Lighting off (the vanilla key of that switch in the video settings; the vanilla default is `true`). Chosen by the user (2026-11-30). |
| `betterBiomeBlendRadius` | `0` | Biome blend radius 0, which is 1x1 (the "Biome Blend Radius" line of BetterF3). Better Biome Blend keeps its own key and its own slider (0 to 14, default 14: `BetterBiomeBlendClient` in the jar) and holds vanilla's `biomeBlendRadius` at 0. Chosen by the user (2026-11-30). |
| `key_key.tacz.interact.desc` | `key.mouse.right:NONE:key.keyboard.left.control` | TACZ's interact key on left Ctrl + right click (Key Binding Patch's format, see Key Bindings). Chosen by the user (2026-11-30). |
| `key_key.doggytalents.whistle.1` to `4` | `key.keyboard.unknown:NONE` | Shift+1 to 4 unbound (the number-key rule). They are here and not in `keybindings.txt` because Default Options skips a mapping that sits on a combination: its check "still on the original default" calls `matches`, which Key Binding Patch extends with "the combo keys are down", so it fails at startup (first launch 2026-11-29: "has been previously set, skipping"). |
| `resourcePacks` | `["vanilla","tacz_resources","mod_resources","mod/punchy:punchy","file/Fluid & Foolish 1.0.1.zip","file/FreshAnimations_v1.11.2_1.20+.zip","file/FreshMaids_0.2.zip","file/Iron Girl v2.0.zip","file/Piglin-Chan.zip","file/Melodys Cute Traders 1.0.0_pre-26.1.zip","file/Melodys Cute Illagers 1.0.1.zip","file/Melodys Cute Villagers v1.11.1_pre-26.1.zip","file/Melodys Cute Witches 1.0.1.zip","file/Visual Titles 1.3.zip","file/AzukiV57.zip"]` | Enables the packs. The first entry has the lowest priority, the last the highest: Fresh Animations at the bottom, then Iron Girl, Piglin-Chan and the Melody's packs, with Melody's Witches above them (Iron Girl ships its own `witch.jem`). Fresh Maids (`FreshMaids_0.2.zip`, 2026-11-30) sits right above Fresh Animations: it is a Fresh Animations add-on for Touhou Little Maid's fairy maids and holds only `touhou_little_maid` files (3 `.jem` models and textures; no installed pack has that namespace), so its place against the other packs does not matter. Visual Traveler's Titles (`Visual Titles 1.3.zip`, 2026-11-30) sits below the Japanese pack: it holds only `travelerstitles` language keys and bitmap providers for `minecraft:default` (167 glyphs, U+E000 to U+E283; no other pack ships a `font/default.json`, and Simply Swords' 11 glyphs do not overlap), and the Japanese pack has no `travelerstitles` keys. Japanese Language Pack (`AzukiV57.zip`) is the last entry, so it is on top: its author asks for the top slot, it holds only `ja_jp.json` files (no textures, so it does not touch the entity packs), and a pack above jtrans wins for the same key. The list is copied from a real instance, so it also names the packs mods add. The `file/` id is the file name in `resourcepacks/`. The game saves `&` as a JSON unicode escape, but a plain `&` parses the same. |
| `incompatibleResourcePacks` | `["file/Iron Girl v2.0.zip","file/Melodys Cute Traders 1.0.0_pre-26.1.zip","file/Melodys Cute Illagers 1.0.1.zip","file/Melodys Cute Villagers v1.11.1_pre-26.1.zip","file/Melodys Cute Witches 1.0.1.zip","file/Visual Titles 1.3.zip"]` | Minecraft 1.20.1 reads only `pack_format` (the jar has no `supported_formats`), and compares it with 15. Iron Girl declares 32, the four Melody's packs declare 10 and Visual Traveler's Titles 1.3 declares 6 (its `supported_formats` 6 to 999 is ignored), so the game would remove them from `resourcePacks` at load ("no longer compatible"). Listing them here keeps them enabled. |

- `options.txt` carries `version:3465` (the 1.20.1 data version) so the DataFixer does not run on a partial file.
- The GUI scale in the game is capped by the window size: 3x needs a window of at least 960x720 pixels. Prism's default window (854x480) shows 2x even with `guiScale:3`. The window size is a launcher setting and cannot ship in the `.mrpack`. Cubes Without Borders starts the game in borderless fullscreen (see Mods), so at first launch the window is as large as the monitor and 3x applies until the player leaves fullscreen.

## Key Bindings

File: `config/defaultoptions/keybindings.txt`. Chosen by the user (2026-11-27). One line per mapping: `key_<mapping name>:<key>:<modifier>`. `key.keyboard.unknown` means "not bound".

How Default Options applies it (read from the source of its 1.20.1 branch, `KeyMappingDefaultsHandler`; the pack has 18.0.5): the file sets the default key of each listed mapping. The current key follows only when the mapping is still on its original default and the player has not set it before (it is not in `options.txt` yet). So it applies to a new instance and to mappings that are new to an existing one, and never overrides a key the player chose. Mappings a mod registers after `Options.load(true)` are missed: Default Options reports "Applied 40 defaults" for the 44 lines of 2026-11-29, because the four Punchy Moves mappings (`key.punchy_moves.camera_editor`, `camera_toggle_v`, `free_camera`, `emote_menu`) are created later, when the emote catalog reloads. They keep their defaults (F7, V, B, C). (`open`)

| Rule | Mappings (key) | Reason |
| --- | --- | --- |
| Function keys are unbound, except F5 | `key.screenshot` (F2), `key.dragon_change_view` (F7, Ice and Fire CE), `key.punchy_moves.camera_editor` (F7), `key.punchy.open_main_menu` (F8), `key.fullscreen` (F11), `key.presencefootsteps.settings` (F10, Presence Footsteps, added 2026-12-01) | The user wants no function key bound for now. F5 (`key.togglePerspective`) stays. F1, F3 and F4 are fixed in vanilla and are not mappings. |
| Number keys and Shift+number are unbound | `key.hotbar.1` to `key.hotbar.9`; `key.doggytalents.whistle.1` to `4` (Shift+1 to 4) are in `options.txt`, see Vanilla | The same wish. `0` and Shift+5 to 9 had nothing bound. The keypad is not touched (Jade 0 to 5, Placebo 8 and 9, Xaero `+`). |
| R is left to the two reload keys | unbound: `key.parcool.dodge`, `key.parcool.breakfall`, `key.parcool.horizontal_wall_run`, `key.irons_spellbooks.spell_wheel`, `iris.keybind.reload` (Oculus), `key.open_menu` (Mine Menu), `keybind.name.EMOTE_WHEEL` (Essential), `key.ad_astra.open_radio` (Ad Astra's radio, added 2026-12-01; its use condition was not read), `key.goety.lich.magnet` (Lich state) and `key.goety.mount.roar` (riding a ravager) (Goety, added 2026-12-02) | R is TACZ's (`key.tacz.reload.desc`) and Superb Warfare's (`key.superbwarfare.reload`) reload. The three ParCool actions work on foot, so they fire together with a reload. Iron's Spells opens its spell wheel whenever no screen is open: the held-spellbook check is commented out in its source (branch `1.20.1-dragon`). Oculus reloads the shader pack, Mine Menu opens its menu and Essential opens its emote wheel on R by default (read from the jars: `Iris`, `MineMenuKeyMappings`, `EssentialKeybindingRegistry`, field `KEY_R`). The first clean launch of 2026-11-29 showed all of them, with the reloads, on one press of R: the first list of this rule was made from an instance in which the author had already unbound them. |
| Z, X, C, V, G, B, Tab and left Alt keep only keys limited to an item, a ride or a screen | unbound: Z `keybind.name.CHAT_PEEK` (Essential), `gui.xaero_enlarge_map`; X `key.loadToolbarActivator`, `key.touhou_little_maid.stt_chat.desc`; C `keybind.name.ZOOM` (Essential), `chloride.zoom`, `key.botania_corporea_request`, `key.simpleenemymod.commander_menu`, `key.tacz.crawl.desc` (the user does not use TACZ's crawl), `key.parcool.hide_in_block`, `key.punchy_moves.emote_menu`; V `key.irons_spellbooks.spellbook_cast`, `key.punchy_moves.camera_toggle_v`; G `keybind.name.MENU_ACCESS` (Essential), `key.curios.open.desc`; B `keybind.name.COSMETIC_STUDIO` (Essential), `gui.xaero_new_waypoint`, `key.punchy_moves.free_camera`, `key.occultism.backpack` (Occultism, added 2026-12-02: active with no item), `key.goety.ceaseFire` (Goety, added 2026-12-02: any servant within 32 blocks); Tab `key.playerlist`; left Alt `key.shouldersurfing.free_look`, `key.irons_spellbooks.spell_bar_modifier`, `create.keyinfo.toolbelt` | The user's rule (2026-11-27): unbind every mapping on these keys except those that work only while holding or wearing an item, riding, or with a screen open. A mapping that is always available, or limited only by a block or an area (Botania's Corporea Index, Create's nearby toolboxes), was unbound. The labels come from the mods' English language files. |

- Kept on Z, X, C, V, G, B and left Alt (item, armor, ride or screen only; the limit is read from the label, not from code): Z TACZ refit; X Terramity armor set ability (a worn armor set), Superb Warfare interact and vehicle lock target, Cataclysm ability, Ice and Fire dragon down, L2 Item Selector wheel; C Terramity slam (a worn accessory), Superb Warfare vehicle free-cam, Touhou Little Maid broom dismount, Cataclysm helmet ability; V Ad Astra suit flight (`key.ad_astra.toggle_suit_flight`, the jet suit only), Terramity dash (a worn accessory), Mekanism head mode, Aether invisibility toggle, Superb Warfare flares and melee, Cataclysm boots ability, Deeper and Darker sculk transmitter, TACZ zoom and melee, Maid Useful Task vehicle control switch (`key.maid_useful_tasks.switch_vehicle_control`, default V, read from the jar: it works only on a broom shared with a maid); G Mekanism chest mode, Ice and Fire dragon strike, Simply Tooltips tab cycle, TACZ SEWV tactical data terminal, TACZ fire select, GuideME guide, Punchy sword inspect; B Mekanism feet mode, Immersive Aircraft rocket boost, Deeper and Darker soul elytra boost; left Alt Superb Warfare dismount, Railways bogey and cycle menus, L2 Item Selector, Create schematic overlay focus. Doubtful: Superb Warfare `interact` (X), Aether `invisibility_toggle` (V), TACZ SEWV `open_tdt` (G) and Railways' two menus: whether each really needs an item or a ride was not read. Terramity's limits (2026-12-01) are an inference from its procedures, read from the jar; its H (active ability, a worn accessory) is not on a restricted key, and its Space and left and right mouse keys share the vanilla jump, attack and use keys. C, V, X and H clash with keys of other mods, and Key Binding Patch fires all of them on one press, so a player rebinds one of each pair. (`unverified`)
- The zoom keys of Essential and Chloride are both unbound, so the game has no zoom key; the Curios key, the player list (Tab), ParCool's hide-in-block key, TACZ's crawl key and the Punchy Moves emote wheel are unbound too. ParCool's crawl moved to Tab (next bullet).
- Crawl (the user, 2026-11-30): ParCool's, on Tab (`key_key.parcool.crawl` in `keybindings.txt`; the ParCool default is C). Tab is free because `key.playerlist` is unbound. The first choice was Ctrl then Shift and Shift then Ctrl (2026-11-27, with a Key Binding Patch shadow binding); the user dropped both orders on 2026-11-30, so there is no combination and no shadow binding any more. TACZ's crawl key stays unbound.
- TACZ interact (the user, 2026-11-30): left Ctrl + right click (`key_key.tacz.interact.desc` in `extra/options.txt`; the TACZ default is O; before: left Alt + left click, then left Shift + right click on the same day). With a gun in the main hand the key uses (right-clicks) the block or entity under the cursor if it is on TACZ's interact list, because right click aims. TACZ 1.1.8-hotfix reads the key in `InputEvent.MouseButton.Post` through `matchesMouse`, which Key Binding Patch extends with the combo key check (source of the `1.1.8-hotfix` tag; the installed jar is `1.1.8-hotfix2`, whose class has the same handler names). The binding has one combo key and every other right-click mapping has none, so while left Ctrl is held Key Binding Patch fires only the interact mapping (read from `KeyMappingMixin.set` and `click`): right click does not use an item, place a block, aim (TACZ, Superb Warfare) or start a ParCool right-click action, also without a gun, until left Ctrl is released. So the player cannot use an item, place a block or start aiming while holding Ctrl (the sprint key); a press started before left Ctrl keeps going (aim, then Ctrl, works). Ctrl itself and the mappings on the Ctrl key (sprint, JEI, Mekanism boost, Superb Warfare `move_ctrl` and `breath`, ParCool fast move) are not affected, and neither are sneaking and aiming from a crouch, which left Shift would have cost. The user asked for this key (2026-11-30). Since 2026-12-01 the pack has TACZ 1.2.0-hotfix, which reads the key in `GunInputHandler` through `isActiveAndMatches` (Key Binding Patch overrides it with the combo key check), so the binding should still work; its aim and the claim above about aiming were not re-read (see `.claude/refs/issues.md`). TACZ 1.2.0 adds `key.tacz.unload.desc` on left Alt + R. It is left at its default: Alt is its own combination key, TACZ's handler stops after unload so the R reload does not also fire, and no other installed mod binds Alt + R (scan of the installed jars).
- Kept on R because they cannot coincide with a reload, as the user asked: `key.jei.showRecipe` (JEI, only while a screen is open), `key.immersive_aircraft.dismount`, `key.smallships.ship_sail` and `key.dragon_fireAttack` (only while riding), `key.l2mods.swap` (L2 Item Selector, items tagged `l2itemselector:selectable`). Whether a gun can be used while riding was not read, so the three riding keys rest on the user's premise. (`unverified`)
- With `key.fullscreen` unbound, F11 does nothing: Chloride's mode cycling is injected at the `Window.toggleFullScreen()` call of `KeyboardHandler.keyPress`, which only runs when the vanilla mapping matches (Chloride's mixin target read from the jar; the vanilla branch is from memory). The game starts in exclusive fullscreen (Cubes Without Borders), so the player leaves it through Video Settings. There is no screenshot key either.
- First clean launch (the author, 2026-11-29): 36 of the 44 lines applied (Default Options log "Applied 40 defaults to key mappings (36 keys were reconfigured)"). The four Punchy Moves mappings were missed (created late), the four DoggyTalents whistles were skipped (on a combination), and the crawl, shadow and TACZ interact lines of `options.txt` did not reach the game (the `key_` filter, see Vanilla), so crawl stayed on C, interact on O, and R still did the Oculus, Mine Menu and Essential actions. The fix (`extra/options.txt`, three more lines in `keybindings.txt`) was not run again in the game and is not tested with Key Binding Patch (see `.claude/refs/issues.md`). On 2026-11-30 the user dropped the Ctrl+Shift crawl for Tab and moved the interact key to left Shift + right click and, later that day, to left Ctrl + right click (the two bullets above).

## Mods

### Embeddium

File: `config/defaultoptions/extra/config/embeddium-options.json`

| Key | Value | Reason |
| --- | --- | --- |
| `quality.weather_quality` | `FAST` | Embeddium's own weather setting, the lowest. |
| `quality.leaves_quality` | `FAST` | Opaque leaves (processing first). In this mode Embeddium also hides the faces between neighboring leaves. Values: `DEFAULT`, `FANCY`, `FAST`. |
| `quality.enable_vignette` | `false` | Vignette off (the default is `true`). Chosen by the user (2026-11-30). The field is `enableVignette` of `SodiumGameOptions$QualitySettings` in the jar; the file writes it in snake_case like the keys above, and the author's instance wrote `"enable_vignette": false` after the switch was turned off. |

### Distant Horizons

File: `config/defaultoptions/extra/config/DistantHorizons.toml`

| Key | Value | Reason |
| --- | --- | --- |
| `client.advanced.graphics.quality.lodChunkRenderDistanceRadius` | `64` | LOD range in chunks. |
| `client.advanced.graphics.quality.horizontalQuality`, `verticalQuality` | `LOW` | Same as the Low preset. |
| `client.advanced.graphics.quality.transparency` | `DISABLED` | Same as the Low preset. |
| `client.advanced.graphics.quality.vanillaFadeMode` | `SINGLE_PASS` | Same as the Low preset. |
| `client.advanced.graphics.quality.lodBiomeBlending` | `1` | Same as the Low preset. |
| `client.advanced.graphics.enableSsao` | `false` | Same as the Low preset. |
| `client.advanced.graphics.genericRendering.enableCloudRendering` | `false` | DH draws its own LOD clouds (default `true`, 3 layers through `enableMultiLayerClouds`, overworld only) and ignores the vanilla `renderClouds:"false"`. With it on, clouds show even with shaders off. Found 2026-11-24 on the ohm instance. An instance that already has `config/DistantHorizons.toml` keeps its value, because extras never overwrite. |

- The values equal its Low preset. The other preset-controlled keys stay at defaults, so its UI shows Low.
- Generation is bounded by its render distance (`generationMaxChunkRadius` is `0`, which means "use the render distance"). Never set `generationMaxChunkRadius`: it is centered on chunk 0,0, not on the player.
- DH's default `generation.plan` is `SURFACE_THEN_CHUNKS` (read from the 3.3.3 jar). Turbo for Distant Horizons overrides it to `SURFACE_ONLY` through the DH API at run time, so the DH config file and its UI keep the default (see the next section).

### Turbo for Distant Horizons

Nothing is shipped. Its config is a Forge COMMON config (`config/dhturbo-common.toml`, created by the mod at first launch; the type is read from the jar). Every default fits the pack, so no file is written:

| Key | Default | Why it stays |
| --- | --- | --- |
| `enabled` | `true` | The mod is the purpose. With it off, DH's own generator runs. |
| `threads` | `0` | Two thirds of the CPU cores. Hardware-dependent, so never shipped. |
| `exact_radius` | `16` | Singleplayer: the chunks around the player are redrawn by the game's real generator while the generator is idle (caves, ores, lakes). Chunks inside the render distance are real anyway. |
| `exact_radius_server` | `0` | A dedicated server pays for the exact pass with tick time, so it is opt-in. |
| `real_chunks_nearby` | `false` | Off: Turbo sets the DH plan to `SURFACE_ONLY`, so DH never re-requests tiles as real chunks. On: DH keeps `SURFACE_THEN_CHUNKS`, which costs more CPU. |
| `excluded_dimensions` | `[]` | Turbo compares a few dozen columns per level with the level's own generator and leaves an unreadable level to DH by itself (chat line for operators and the host, log line). |
| `share_worldgen` | `true` | Only a server without DH sends the seed to clients that have Turbo. The pack's server has DH, so it sends distant terrain and no seed. |
| `structures`, `fake_trees`, `real_trees`, `ground_cover`, `vanilla_surface`, `soft_plant_colors` | `true` | The look of the distance. |
| `full_resolution` | `false` | Costs about twice the time for a few more exact heights. |

- `/dhturbo regenerate` (operators and the host) deletes a world's distant terrain so it is drawn again. Terrain that DH or an older Turbo already stored keeps its look until then.

### Chloride

File: `config/chloride-client.toml` (enforced, moved from `config/defaultoptions/extra/config/` on 2026-11-30: Chloride creates its file before Default Options runs, see the top of this file; a pack update overwrites it, so a setting changed in game is reset by the next update). The file holds only the keys below. Chloride's config library (WaterConfig, jarjar'd in the jar) fills the keys a file lacks with the defaults, resets an invalid value to the default of that field and writes the whole file back; the upper bound of a range is inclusive (`IntField.validate` compares with `<=`), so `16384` is valid. Read from the jar, not run.

| Key | Value | Reason |
| --- | --- | --- |
| `fullscreen.mode` | `FULLSCREEN` | The game starts in exclusive fullscreen. Chosen by the user (2026-11-30); it was `BORDERLESS`. Kept as a pair with Cubes Without Borders' `EXCLUSIVE` (see below). The default is `WINDOWED`. Values: `WINDOWED`, `BORDERLESS`, `FULLSCREEN`. |
| `interface.hideJREMI` | `true` | The JEI and EMI item list stays hidden until something is typed in the search field (a space shows it). Chosen by the user (2026-11-30). The default is `false` (`ChlorideConfig$InterfaceConfig` in the jar). Chloride's label is "Hide JEI/REI/EMI until Searching"; `hideJREMIHint` (the search hint message) stays at `false`. |
| `fpsDisplay.mode` | `SIMPLE` | The FPS counter shows the FPS only. The default is `ADVANCED`, which adds the minimum FPS and the 30 second average. Chosen by the user (2026-11-30). Values: `OFF`, `SIMPLE`, `ADVANCED`. |
| `fpsDisplay.systemDetails` | `ALL` | RAM and GPU usage next to the counter. The default is `OFF`. Chosen by the user (2026-11-30). Values: `OFF`, `ALL`, `GPU_ONLY`, `RAM_ONLY`. Both defaults were read from `ChlorideConfig$FpsDisplayConfig` in the jar. |
| `culling.entityDistanceX` | `16384` | Squared horizontal distance in blocks (128 blocks). The default `4096` (64 blocks) would cap the vanilla `entityDistanceScaling` above. |
| `fastBlocks.chests` | `true` | Fast Chests: chests become solid block models without animation. Off by default. |
| `fastBlocks.beds` | `true` | Fast Beds: beds become solid block models. Off by default. May break modded beds (Chloride's own warning). |

- `world.leavesCulling` is left at its default `OFF`. Chloride's culling only changes anything with Fancy leaves: with Fast leaves Embeddium's `skipRendering` already culls faces next to leaves, and Chloride's `should()` returns true there whatever the mode. With Fancy leaves, `ALL` thins the canopy. It was `ALL` until 2026-11-23.
- Optimized Block Entities (installed) also optimizes chests and beds and keeps their animation. Enabling Fast Chests and Fast Beds beside it was requested by the user; the combination was not run.
- Chloride's fullscreen code cannot be switched off. Its mixin plugin only gates the JEI, REI and EMI mixins. Cubes Without Borders (installed) hooks the same two `Window.setMode` calls, `glfwSetWindowMonitor` and `glfwGetWindowMonitor` (Chloride as `@Redirect`, Cubes Without Borders as `@WrapOperation`). Mixin order cannot be set from a config, so the pack keeps both in the same state instead (read from both jars, not run).
- Chloride acts at three points. (1) At `FMLClientSetupEvent` it compares the vanilla `fullscreen` option with `mode != WINDOWED`; if they differ it calls its own `setFullScreenMode(mode)`, which toggles the window. (2) In `Window.setMode` it redirects `glfwSetWindowMonitor`. With `mode = BORDERLESS` and a call that has a monitor, it runs its own undecorated-window code. In every other case (another mode, or a call with monitor 0, which is how a windowed-style fullscreen looks) it makes the call and then sets `GLFW_DECORATED` to true. Whether that happens before or after Cubes Without Borders applies its borderless type was not determined, so the title bar may come back. (3) F11: it always cancels the vanilla toggle and cycles its own modes. So the pack sets `mode = FULLSCREEN` here (the user, 2026-11-30; it was `BORDERLESS`) with `fullscreenMode = EXCLUSIVE` and `useDelayedFullscreen = false` in Cubes Without Borders: the window is fullscreen from creation, the vanilla `fullscreen` option is already `true` when point (1) runs, and point (1) does nothing. With a mode other than `BORDERLESS`, point (2) resets the decoration after every call, which is the open risk of the old borderless pairing; an exclusive fullscreen window has no title bar to bring back (reasoned, not run; see `.claude/refs/issues.md`).
- Chloride's mode selector (Sodium options, Interface page) shows `fullscreen.mode`, the config value, not the state of the window.
- `fullscreen.attachModeF11` stays at its default `ATTACH`: F11 cycles windowed, borderless and fullscreen (Chloride's modes), but only while `key.fullscreen` is bound, and `keybindings.txt` unbinds it (see Key Bindings). `fullscreen.disableBorderlessOptimizations` stays `false`; Chloride says turning it on fixes a black blink when leaving the game on multi-monitor setups, at the cost of frame rate.
- `fullscreen` is not set in `options.txt`: Cubes Without Borders writes it from its own state when the window is created.

### Cubes Without Borders

File: `config/defaultoptions/extra/config/cwb.json`

| Key | Value | Reason |
| --- | --- | --- |
| `fullscreenMode` | `EXCLUSIVE` | The game starts in exclusive fullscreen (vanilla's behaviour). Chosen by the user (2026-11-30); it was `BORDERLESS` (a borderless window). The default is `OFF`. Values: `OFF`, `EXCLUSIVE`, `BORDERLESS`, `WINDOWED`. |
| `useDelayedFullscreen` | `false` | The default is `true`: the window starts windowed and Cubes Without Borders enters fullscreen after loading. Then the vanilla `fullscreen` option is `false` when Chloride's startup check runs, and Chloride (mode `BORDERLESS`) enters fullscreen during loading instead. With `false` Cubes Without Borders enters fullscreen when the window is created. Its tooltip says the delay can help on systems with faulty drivers that cannot enter fullscreen at once. |

- `preferredFullscreenMode` stays at its default `BORDERLESS`. `borderlessFullscreenType` and the other keys stay at their platform defaults.
- At window creation it sets the vanilla `fullscreen` option from its own state, so `fullscreen` in `options.txt` is not used.
- It replaces the Fullscreen button of the vanilla Video Settings screen with a mode selector. Embeddium has its own video options screen with a plain Fullscreen toggle; whether the selector shows anywhere else was not checked. Its config screen needs Cloth Config or YACL, and Cloth Config is installed.
- The pair is `EXCLUSIVE` here and `FULLSCREEN` in Chloride (2026-11-30). Until then it was `BORDERLESS` and `BORDERLESS` (a borderless window). Not run.

### Xaero's Minimap

Files: `config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg` (the profile `default`, which `xaero/minimap/client.cfg` selects) and `config/defaultoptions/extra/config/xaerohud.txt` (position). Taken from the author's instance on 2026-11-26. Defaults were read from the 26.6.0 jar (`MinimapProfiledConfigOptions`) and the xaerolib 1.7.3 jar inside it.

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `default.cfg` | `minimap_size` | `120` | Minimap size. The default is `0` (Auto). |
| `default.cfg` | `minimap_opacity` | `90` | Minimap opacity in percent. The default is `100`. |
| `default.cfg` | `profile_name` | `Default` | The default is `Untitled`, so a profile file without this line would be renamed. |
| `xaerohud.txt` | the `xaerominimap:minimap` module line | `x=-1;y=12`, `fromRight=false`, `fromBottom=false` | Position, anchored to the top left, in the HUD's own units. The file is that one line, as the game saved it. The default position was not read. |

- Every other key stays at its default. The game writes the whole profile when it saves, so a file with only these three keys relies on Xaero filling the rest with the defaults (inferred, not run).
- `minimap_ui_scale` was `2` in the author's instance (default `1`) and is not shipped: the user listed only the size, the opacity and the position (2026-11-27).
- The world map (`xaero/world-map/profiles/default.cfg`), the radar and the waypoint keys were not touched.

### Dynamic FPS

File: `config/defaultoptions/extra/config/dynamic_fps.json`. Taken from the author's instance on 2026-11-26. Dynamic FPS saves only the values that differ from its built-in defaults and fills the missing keys from the jar's `default_config.json` (read from the 3.11.4 source: `Serialization.removeUnchangedFields`, `addMissingFields`), so the file is the difference as the game saved it.

| Key | Value | Default | Reason |
| --- | --- | --- | --- |
| `idle.timeout` | `180` | `300` | Seconds without movement, look change or mouse movement before the `abandoned` state. |
| `idle.condition` | `none` | `vanilla` | `IdleHandler` adds a check only for `on_battery`, so `none` and `vanilla` behave alike there. Other uses were not read. |
| `states.unfocused.graphics_state` | `reduced` | `default` | Reduced graphics while the window has no focus. |
| `states.invisible.frame_rate_target`, `graphics_state` | `1`, `reduced` | `0`, `default` | Window minimized or hidden: 1 FPS and reduced graphics. |
| `states.abandoned.frame_rate_target`, `graphics_state` | `30`, `reduced` | `10`, `default` | Idle player: 30 FPS and reduced graphics. |

- Left at the defaults: `hovered` 60 FPS, `unfocused` 1 FPS with the master volume at 25%, `invisible` volume 0. The focused window is not capped by any state.
- The user confirmed on 2026-11-27 that every changed value is shipped (all of the table above).

### RenderScale

File: `config/defaultoptions/extra/config/renderscale.json5`. RenderScale 2.0.0-beta.1 registers a Cloth Config AutoConfig named `renderscale` with the Jankson serializer (read from the jar: `RenderScaleConfig`, `me/shedaniel/autoconfig/serializer/JanksonConfigSerializer`), so the game reads `config/renderscale.json5`. The defaults are the field initializers in the jar's `RenderScaleConfig` constructor. Chosen by the user (2026-11-27).

| Key | Value | Default | Reason |
| --- | --- | --- | --- |
| `scale` | `0.8` | `1.0` | Render scale of 80%, relative to the window resolution. |
| `irisScale` | `0.75` | `-1.0` | Render scale while a shader pack is on, 75%. `-1` keeps the value of `scale`. |
| `fsr` | `true` | `false` | FSR 1 upscaling (the option's screen name is "FSR 1 upscaling"; the user's "SR"). Its tooltip says it works at 100% scale and below, so 80% and 75% qualify. |

- Left at the defaults: `targetFrameRate` `0` (dynamic scaling off), `aggressionLevel` `NORMAL`, `minimumScale` `0.1`, `forceBilinear` `false`, `downscaleFilter` `AUTO`, `sharpeningMode` `OFF`, `sharpeningStrength` `35`.
- A file with only these three keys relies on Jankson leaving the other fields at their defaults (inferred, not run). The file name and the three values were not tested in the game (see `.claude/refs/issues.md`).

### Oculus

File: `config/oculus.properties` (enforced, moved from `config/defaultoptions/extra/config/` on 2026-11-30: Oculus creates its file before Default Options runs, see the top of this file). Oculus writes the player's shader pack and its on/off state into the same file, so a pack update that overwrites it resets the shader pack to none (inferred from how Prism updates the overrides, not run); the player chooses it again.

| Key | Value | Reason |
| --- | --- | --- |
| `maxShadowRenderDistance` | `0` | Maximum shadow render distance in chunks; `0` is "Disabled" (the slider runs from 0 to 32 and shows "Disabled" at 0: `IrisSodiumOptions` and `IrisVideoSettings` in the jar). Chosen by the user (2026-11-30); it was `16`. The default is 32. The slider is greyed out, and the pack's own value used, while a shader pack sets its own shadow distance (`options.iris.shadowDistance.disabled`); whether the shipped packs do was not read. |

- `shaderPack` and `enableShaders` are not set: no shader pack is selected at first launch (2026-11-23). Players choose one in Options, Video Settings, Shader Packs.
- Mellow's `DYNAMIC_SHADOWS` (shadow map shadows) is on since 2026-12-01 (next section); its tooltip rates the cost as EXTREME.
- Complementary Reimagined's default `shadowDistance` is 192 blocks (12 chunks); the pack sets 128 (8 chunks) since 2026-12-01 (next section). The Max Shadow Distance option above does not limit it while the pack sets its own distance. The pack's default profile and `SHADER_STYLE` (Visual Style) are left at their defaults.

### Shader pack options

Files: `config/defaultoptions/extra/shaderpacks/<zip name>.txt` (client settings: copied to `shaderpacks/` at first launch when absent; Oculus writes such a file only after the player changes an option, so the target is absent). The name follows the zip: `BSL_v10.1.zip.txt`, `ComplementaryReimagined_r5.10.zip.txt`, `Mellow v3.5.zip.txt`, `Solas Shader V3.9.zip.txt`. Rename a file when `packwiz update` changes its zip's name. The `+ Clrwl` zip that Colorwheel Patcher builds from BSL needs no file of its own: the patcher finds `BSL_v10.1.zip.txt` ("Found option file") and copies it to the patched name (a shipped copy under that name made its copy fail with `FileAlreadyExistsException`, log of 2026-12-01, so it was removed). Chosen by the user (2026-12-01); I Like Vanilla was removed the same day. Only keys that differ from the pack's own default are written; defaults and value lists were read from the `#define` and `const` lines and the `en_US.lang` of each zip. First launch of 2026-12-01 (the author, a new instance): Default Options logged `Populated` for the four files, and Oculus's "Profile: ... (+N options changed by user)" lines gave 4 for BSL, 15 for Complementary and 7 for Mellow, the number of keys in each file at that time, so the files are read; how the packs look was not checked.

| Request | BSL 10.1 | Solas 3.9 | Complementary Reimagined r5.10 | Mellow 3.5 |
| --- | --- | --- | --- | --- |
| TAA | on, default (`TAA`) | on, default (`TAA`) | off: `TAA_DEFINE=0` (default `-1`, set by detail quality) | off, default (`TAA_MODE` 0) |
| FXAA | on, default (`FXAA`) | on: `FXAA=true` (default off) | off: `FXAA_DEFINE=-1` (default `1`) | no FXAA option; SMAA is off by default |
| Waving grass, plants, crops, leaves, vines | on, default (`WAVING_GRASS`, `_CROP`, `_PLANT`, `_TALL_PLANT`, `_LEAF`, `_VINE`) | on, default (`WAVING_PLANTS`, `WAVING_LEAVES`) | off: `WAVING_FOLIAGE=false`, `WAVING_LEAVES=false` | off: `WAVY_PLANTS=false`, `WAVE_LEAVES=false` |
| Shadow distance | 16 chunks, default (`shadowDistance` 256) | 16 chunks: `shadowDistance=256.0` (default 192.0) | 8 chunks: `shadowDistance=128.0` (default 192.0) | 8 chunks: `shadowDistance=128.0` (default 96.0) |
| Real-time shadows | not asked | not asked | very low: `SHADOW_QUALITY=0` (default 2) | dynamic shadows on: `DYNAMIC_SHADOWS=true` (default off); shadow filter off: `SHADOW_FILTER=0` (default 3, Auto); colored shadows off, default (`COLORED_SHADOWS`) |
| Vignette | off: `VIGNETTE=false` (default on) | the pack has no vignette option | off: `VIGNETTE_R=false` (default on) | off, default (`VIGNETTE_OPACITY` 0.0) |
| Bloom | on; the pack has no switch, only strength | on, default (`BLOOM`) | on, default (`BLOOM_ENABLED` 1) | on, default (`BLOOM`) |
| Chromatic aberration | on: `CHROMATIC_ABERRATION=1` (0 to 4, default 0) | on: `CHROMATIC_ABERRATION=true` (strength 1.00) | on: `CHROMA_ABERRATION=1` (0 to 8, default 0) | on: `CHROMATIC_ABERRATION=true` (`CA_STRENGTH` 1.0) |
| Motion blur | off, default | off, default | off, default (`MOTION_BLUR_EFFECT` -1) | off, default |
| Water texture | off: `WATER_MODE` 0 ("Default", the pack's own water; 1 to 3 use the vanilla texture) is the default | off, default (`VANILLA_WATER`) | the pack has no such option | off: `WATER_TEXTURE_MODE=2` ("No Texture", default 1 "Tinted") |
| Clouds | volumetric, default (`CLOUDS` 2, `CLOUD_BASE` 0 Perlin) | volumetric, default (`VOLUMETRIC_CLOUDS`); its planar layer (`PLANAR_CLOUDS`) is also on by default and left on | no flat style: Reimagined, the default (`CLOUD_STYLE_DEFINE` -1 "Set by Style"), is its light style (`reimaginedClouds.glsl` steps through a 2D cloud texture with a height threshold); later the user asked for style 3, Unbound (`CLOUD_STYLE_DEFINE=3`, next rows) | flat, default (`CLOUD_STYLE` 1) |
| Cloud shadows | on: `SHADOW_CLOUD=true` (default off) | on, default (`VC_SHADOWS`) | off, default (`CLOUD_SHADOWS`) | the pack has no such option |
| Water waves | vertex waving on, default (`WAVING_WATER`); normals left on too (`WATER_NORMALS` 1, default) | normals (`WATER_NORMALS` 3, default); the pack has no vertex waving option | normals on (`WATER_BUMPINESS` 1.25, default); vertex waving off: `WAVING_WATER_VERTEX=false` (default on) | normals on, default (`WATER_NORMALS`); no vertex waving option |
| Water refraction | on: `REFRACTION=1` "Water Only" (default 0 off; 2 "Full" distorts every transparent surface) | on, default (`REFRACTION`) | off: `WATER_REFRACTION_DEFINE=0` (default -1, set by detail quality) | the pack has no such option |
| Water foam | the pack has no such option | the pack has no such option | off: `WATER_FOAM_I=0` (default 100) | the pack has no such option |
| Quality cuts | not asked | not asked | `BLOCK_REFLECT_QUALITY=1` (default 3), `SSAO_QUALI_DEFINE=0` (default 2), `WATER_REFLECT_QUALITY=1` "Potato" (default 2), `DETAIL_QUALITY=0` "Potato" (default 2) | not asked |
| Cloud style and quality | not asked | not asked | style 3: `CLOUD_STYLE_DEFINE=3` Unbound (default -1, Reimagined); `CLOUD_QUALITY=1` Low (default 2) | not asked |
| Cloud altitude 256 | `CLOUD_HEIGHT=256` (default -1, Auto) | `VC_HEIGHT=260.0` (default 190.0): the list has 250.0 and 260.0 but not 256.0, so 260.0, the nearer one; `PLANAR_CLOUDS_HEIGHT` is on another scale (500 to 1500) and left | `CLOUD_ALT1=256` (default 192) | the pack has no altitude option |
| Aurora on, no condition | `AURORA=2` "Full" (default 0 off; 1 is snow biomes only) | `AURORA_ALWAYS_VISIBLE=true` (default off, "appears every night"; `AURORA` is on by default) | `AURORA_STYLE_DEFINE=2` Unbound and `AURORA_CONDITION=0` "Every Night" (default 3, full moon in a snowy biome); the aurora shows only at night anyway | `AURORA_EVERYWHERE=true` (default off, snowy biomes only; `AURORA_BOREALIS` is on by default) |
| Round sun and moon | `SHADER_SUN_MOON=true` (default off); its shape `SHADER_SUN_MOON_SHAPE` is Round by default | on, default (`ROUND_SUN_MOON`) | style 2: `SUN_MOON_STYLE_DEFINE=2` Unbound (default -1; the pack has no round option, the user named the style) | `ROUND_SUN=true` (default off) |
| Entity and player shadows off | not asked | not asked | `ENTITY_SHADOW=-1` and `PLAYER_SHADOW=-1` (default 1 and 1) | `ENTITY_SHADOWS=0` (default 1); the pack has no player option and sets no `shadowPlayer`, so the player is not drawn into the shadow map unless Iris's default says so (inferred) |
| Light shafts and sharpening | not asked | not asked | `LIGHTSHAFT_QUALI_DEFINE=1` Low (default 2), `IMAGE_SHARPENING=0` (default 5) | not asked |

- The user asked for the strength of no effect, so chromatic aberration is the lowest "on" value (1 on BSL and Complementary, the default strength on Solas and Mellow). Raise it in the pack's screen.
- "Water texture off" was read as "no vanilla water texture". BSL's `WATER_MODE` is named "Water Texture Mode"; its default 0 draws BSL's own water. Complementary has only "Water Style" and "Color Mode", Solas a "Vanilla Water Texture" switch (off by default), Mellow a "Water Texture Mode" with a "No Texture" value.
- Mellow has no FXAA: its only other anti-aliasing is SMAA, off by default, so nothing is written. Solas has no vignette option.
- The option files that the author's instance wrote on 2026-12-01 (`BSL_v10.1 + Clrwl_1.0.5.zip.txt` and the other two of that day) hold test values (TAA and waving off on BSL, `shadowMapResolution=512`): they were not copied.
- Light and heavy (the user, 2026-12-01): Complementary Reimagined and Mellow light, BSL and Solas heavy. Where a pack lacks an option the request is skipped (table above). The heavy packs keep the light technique on besides the heavy one (BSL: normals and vertex waving; Solas: volumetric and planar clouds, normals only for water because it has no vertex waving), and the light packs have the heavy one off where the pack offers the switch (Complementary: vertex waving, refraction, foam off). BSL's refraction distorts what lies behind "normal mapped transparent surfaces" (its own text), so BSL's water normals stay on.
- Complementary's four quality cuts (the user, 2026-12-01) were picked from a list of options that are hard to see (read from the lang file and the profiles of the zip, not measured): the four are the "Very Low" profile's values except SSAO (every profile keeps 2). `DETAIL_QUALITY` is the master knob (water material, TAA, night sky effects, rain puddle accuracy, waving effect, reflection fixes); TAA and refraction were already set by hand above. `ENTITY_SHADOW` (the pack says it can cost over 50% of the FPS), `LIGHTSHAFT_QUALI_DEFINE` and `CLOUD_QUALITY` were chosen in a later request of the same day (table above). Already off by default: Advanced Color Tracing, World-Space Reflections, rain puddles, texture filtering. `SHADOW_SMOOTHING` stays: lowering it costs more.
- Mellow's shadow map has more than an on/off switch: `DYNAMIC_SHADOWS` (the switch, "Performance impact: EXTREME"), `SHADOW_MAP_RESOLUTION` (512, 1024, 2048, 4096, 8192; default 512, "High"), `SHADOW_FILTER` (Off, Simple, PCF, Auto; Auto is Simple at 512 and PCF above), `shadowDistance` (64 to 256; default 96, shipped 128), `ENTITY_SHADOWS`, `BLOCK_ENTITY_SHADOWS`, `GRASS_SHADOWS`, `COLORED_SHADOWS` (Medium), `PIXELATED_SHADOWS`. As shipped (switch on, 512, filter off since 2026-12-01 at the user's word, 128 blocks) it is the lowest resolution spread over a distance wider than the default, with no blur on the edges, so the edges of shadows are jagged (the option's text: the filter blurs the shadows "to make the jagged edges less noticeable"). Colored shadows were already off by default.
- A file in `extra/` is never overwritten, so a pack update does not reset what a player changed; it also does not apply to an instance that already has the file.

### Simply Tooltips

File: `config/defaultoptions/extra/config/simplytooltips/config.toml` (a client mod that uses Fzzy Config; Default Options runs before it: the log of 2026-12-01 has Default Options at 01:46:04 and "Loaded config simplytooltips:config" at 01:46:08). The mod is in the pack as a dependency of Simply Swords (`.claude/refs/notes.md`). Chosen by the user (2026-12-01).

| Key | Value | Reason |
| --- | --- | --- |
| `version` | `0` | The tag that the mod writes at the top of its file ("Don't change this"), kept so that the file is not read as unversioned (inferred). |
| `general.applyTooltipsToVanillaItems` | `true` | The default is `false`: the mod then draws its tooltip only for modded items that have a theme file (Simply Swords, Simply Bows), says its page. With `true` vanilla items get it too. |
| `general.applyTooltipsToModItems` | `true` | The default is `false`. With `true` every modded item gets the tooltip, not only the ones with a theme file. |

- The other keys stay at their defaults (`enableTooltipRendering`, `scrollableTooltip` and `tooltipTabs` are `true`; layout and animation values).
- The mod has two keys, `key.simplytooltips.cycle_tab` on G and `key.simplytooltips.capture_gif` on H. The pack leaves them as they are. By its page the H key saves a GIF of the tooltip on screen. Not checked: whether they can clash with TACZ's keys on G (fire select) and H (inspect); they act on a shown tooltip.
- Not run. How the tooltip looks next to EMI, JEI and Durability Tooltip text was not checked (`.claude/refs/issues.md`).

### Create, Colorwheel

Added 2026-11-23. Nothing is shipped. Create's and Colorwheel's configs are at their defaults (not read).

### AmbientSounds

File: `config/defaultoptions/extra/config/ambientsounds-client.json` (CreativeCore's client config: the file is `<config dir>/ambientsounds-client.json`, read from the CreativeCore 2.12 `ConfigEventHandler` bytecode). Changed 2026-12-02 on the user's word ("the ambient sound is too loud, make it about 0.1"). The file holds only the key that differs. Corrected 2026-12-06: the first file was `{"volume": 0.1}`, which the mod ignored, so the volume stayed 1.0 (the user noticed). AmbientSounds registers a folder `ambientsounds` and puts its config object under the name `general` (`AmbientTickHandler.initConfiguration`: `registerFolder("ambientsounds", CLIENT)`, `registerValue("general", CONFIG)`), so the keys sit inside `general`: the file is now `{"general": {"volume": 0.1}}`.

| Key | Value | Reason |
| --- | --- | --- |
| `general.volume` | `0.1` | The mod's volume of its own ambient sounds. A `double` with the range 0.0 to 1.0, default 1.0 (read from `AmbientSoundsConfig`). The user found the default too loud. The other keys (`engines`, `useSoundMasterSource`, `scanStepAmount`, `playSoundWithOffset`) stay at their defaults. |

A partial file loads with the other keys at their defaults: `ConfigHolder.load` reads a key that the file has and restores the default of one it lacks, then the mod writes the whole file back (read from the jar; not run). The mod loads the file when a level loads, long after Default Options copies it. An instance that already has `ambientsounds-client.json` keeps it: delete the file or set the volume in the mod's config screen.

### Sophisticated Backpacks, audio mods

Added 2026-12-01 (the user chose them after the comparisons `backpacks` and `audio-enhancement`). Nothing was shipped for Sophisticated Backpacks, Sophisticated Core, Sound Physics Perfected, Audio Improvements and Presence Footsteps [FORGE] until 2026-12-06 (since then three first-launch keys of Sound Physics Perfected and Presence Footsteps, see "CPU tuning of 2026-12-06"): none needs a setting switched on to do its job (read from the jars and the lang files; Audio Improvements' defaults are in its `Config` class). The one change is a key.

- Keys. Presence Footsteps: `key.presencefootsteps.settings` defaults to F10 and is unbound in `keybindings.txt` (the function key rule above); `key.presencefootsteps.toggle` has no default. Sophisticated Backpacks: B opens the backpack (its own conflict context, active with a backpack), C is the inventory interaction, Alt+Z and Alt+X toggle upgrades, four more are unbound; Sophisticated Core: middle click sorts, `[` and `]` transfer, all in container screens. They are limited to the worn item or a screen, so they stay under the key rule, and B, C, Z and X are letters that other item or ride keys keep too (a rebind if two clash: Key Binding Patch fires both). Alt combinations under Key Binding Patch are untested. Audio Improvements and Sound Physics Perfected register no key, AmbientSounds neither.
- Audio Improvements defaults (read from the `Config` class): mono music discs and note blocks on, music disc and note block fade on, no repeat of the same music on, logarithmic volume sliders on, thunder and explosion sound delay on (100), delay of other sounds off, Doppler off, stereo fix off, custom music frequency off. The pack's music volume stays 0 (`soundCategory_music:0.0`).
- Sound Physics Perfected and Audio Improvements need YACL 3.6.6 (installed 3.6.6); AmbientSounds needs CreativeCore 2.12.36 (installed 2.12.42); Sophisticated Backpacks needs Sophisticated Core 1.5.39 (added 1.5.42.2509). All fit Forge 47.4.28. Sound Physics Perfected's `mods.toml` has the placeholder `{mcdep}` as its Minecraft range; Forge's `MavenVersionAdapter` reads it as "any" (tested with the Forge library of the instance), so it loads.
- Not run in the game. First launch is the test (`.claude/refs/issues.md`).

### Kerria

- Left untuned on purpose: `fastLightTextureUpload` is off by default. It applies the persistently mapped buffer upload to the light texture, which is a 16x16 image. The gain is tiny, it needs OpenGL 4.5 or ARB_buffer_storage, and the author leaves it off. `fastUpload` and `cache` are on by default.

### ModernFix

File: `config/modernfix-mixins.properties` (enforced, so it lives directly under `config/`)

| Key | Value | Reason |
| --- | --- | --- |
| `mixin.perf.remove_spawn_chunks` | `true` | Removes spawn chunks, the same goal as Ksyxis. Off by default in ModernFix. Stops spawn-chunk farms. |

- Left untuned on purpose: `mixin.perf.dynamic_resources` saves memory, not FPS, with compatibility risk.

### AsyncParticles

- Left untuned on purpose: `FASTEST` mode has a crash risk with incompatible mods.

### Immersive Optimization

- Left untuned on purpose: `enableBlockEntities` may glitch other mods. In 0.2.0 it cannot act on a server level at all (see `.claude/refs/issues.md`, "CPU cost read from the jars").

### Quick Pack

Nothing is shipped. The defaults of `quick-pack.json` are `removeLoadingOverlayFadeOut = true` and `parallelMipmapGeneration = true` (the latter does nothing with `mipmapLevels:0`).

### Entity Model Features, Entity Texture Features, EntityModelShaderFix

Added 2026-11-23. Nothing was shipped until 2026-12-06; since then one EMF key is a first-launch default (see "CPU tuning of 2026-12-06"). The defaults were read from the jars and already switch the main features on:

- ETF: `enableCustomTextures`, `enableEmissiveTextures` and `enableBlinking` are `true`.
- EMF: `allowedCEM` is `ALL` (custom models on). `animationLODDistance` is 20 blocks, `animationFrameSkipDuringIrisShadowPass` is `true`.
- EntityModelShaderFix has no config.

### Enhanced Boss Bars, Async Locator, Fast Items, Leaves Be Gone

Added 2026-11-23. Nothing is shipped for them. The defaults were read from the jars and already switch the main feature on:

- Enhanced Boss Bars: `enhanced_boss_bars_enabled` is `true`. `override_all_boss_bars` is `false`; its effect is not confirmed (see `.claude/refs/issues.md`).
- Async Locator: `locateCommandEnabled`, `eyeOfEnderEnabled`, `explorationMspEnabled`, `villagerTradeEnabled` and `dolphinTreasureEnabled` are `true`. `asyncLocatorThreads` is 1, as the author recommends.
- Fast Items: `enable` is `true`, `affect3DModels` is `true`, `renderSidesOfItems` is `false`, `castShadows` is `true` (vanilla `entityShadows:false` already hides shadows).
- Leaves Be Gone: `minimumDecayTicks` is 5 and `maximumDecayTicks` is 20.

### Cerulean, FISM

Added 2026-11-26. Nothing is shipped for them (RenderScale has its own section above):

- Cerulean: the jar's `cerulean.yml` has `enable_skip_ticks`, `ignore_triggers_for_emptied_stacks` and `ignore_triggers_for_decreased_stacks` at `true` and `debug_mode` at `false`. The defaults already switch the optimization on.
- FISM: the jar holds no config.

### Debug Keybind

Added 2026-11-27. Nothing is shipped: every default is the vanilla key, so it behaves like vanilla until a player rebinds. Its keys are not `KeyMapping`s, so `config/defaultoptions/keybindings.txt` and `options.txt` cannot carry them. A player sets them in Controls > Debug Keybinds (`.claude/refs/notes.md`, `.claude/refs/issues.md`).

### Key Binding Patch

Nothing is shipped in its config: `shadow_key_bindings` (Forge CLIENT config `key_binding_patch-client.toml`, empty by default) stays empty, because the shadow of ParCool's crawl was dropped on 2026-11-30. The one combination the pack ships (TACZ interact, left Ctrl + right click) is a `key_` line in `config/defaultoptions/extra/options.txt` (see Key Bindings).

### Bedrockoid

File: `config/bedrockoid-config.toml` (enforced: it changes world generation). Added 2026-11-24. Bedrockoid writes the other keys with their defaults at first start (it reads the file with NightConfig and fills what is missing; read from the jar, not run). Bedrockoid 0.2 (2026-12-06) keeps the path and the key format; its new flags `bigFallenTrees` and `mushroomTreesInSwamp` stay at their defaults (`true`), and `bigFallenTrees` does nothing while `fallenTrees` is `false`.

| Key | Value | Reason |
| --- | --- | --- |
| `flags.bedrockoid.fallenTrees` | `false` | Vanilla Backport also generates fallen trees (`fallen_trees` in its own config, left on). Bedrockoid's `FallenTreeBiomeModifier` reads this flag, so the biome modifier does nothing and only Vanilla Backport's fallen trees appear. Chosen by the user (2026-11-24). |
| `flags.bedrockoid.snowSpawnsUnderTrees` | `false` | With `true` (the default) Bedrockoid's level tick walks every ticking chunk a second time while it rains, to lay snow under trees. Chosen by the user for CPU (2026-12-06). No snow layer forms under trees, and new chunks of cold biomes generate without it (`SnowUnderTreeBiomeModifier` reads the same flag). |

### Almost Unified, Almost Unify Everything, Vanilla Backport, TACZ-Sound Attracts Zombies, Superb Warfare

Added 2026-11-24. Nothing was shipped for them until 2026-12-06; since then Almost Unified has `config/almostunified/unify.json` (see "Review of 2026-12-06" below).

- Almost Unified: the defaults unify 47 materials (including lead, steel, silver, tungsten, iron, coal, copper, zinc) on the tag patterns `nuggets`, `dusts`, `gears`, `gems`, `ingots`, `raw_materials`, `ores`, `plates`, `rods`, `wires`, `storage_blocks` and `storage_blocks/raw_` (read from the 1.20.1 branch source, `Defaults.java`; the jar was not decompiled). `modPriorities` is `minecraft, kubejs, crafttweaker, create, thermal, immersiveengineering, mekanism`. Mekanism is in that list and Superb Warfare is not; how it ranks mods that are missing from the list was read on 2026-12-06: a tag none of whose items belongs to a listed mod gets no target and is not unified (`ReplacementMap.getPreferredItemForTag` walks `modPriorities` and returns null). Almost Unify Everything uses the same config.
- Vanilla Backport: every feature has a switch (`fallen_trees` and about 40 others, read from the jar); all stay on.
- Superb Warfare: block destruction by explosions is on by default (user's choice: on). The setting is in the world's `serverconfig/superbwarfare-server.toml` (`explosion_destroy`), not in `config/`, so nothing is shipped.
- TACZ-Sound Attracts Zombies: it listens to TaCZ's `GunFireEvent` and `GunReloadEvent` and calls Zombie Awareness's `ZAUtil.hookSoundEvent`, with a silencer check (`SilencerDetector`). It has an on/off command (`SoundAttractionCommand`, state in `SoundAttractionConfig`); its name was not read. Its page says it needs no configuration.

### Create: Steam 'n' Rails, Immersive Aircraft, Man of Many Planes, Small Ships, Immersive Vehicles

Added 2026-11-24. Only one key is shipped (`defaultconfigs/smallships-server.toml`, below); none of them has its main feature switched off by default. Defaults below were read from the mods' 1.20.1 branch sources (Immersive Aircraft `Config.java`, Small Ships `SmallShipsConfig.java`); the jars hold the same key names (read), the default values were not read from the jars. None was run.

- Immersive Aircraft (`config/immersive_aircraft.json`): `enableCrashExplosion` `true` with `crashExplosionRadius` 2.0, `enableCrashBlockDestruction` `false`, `enableCrashFire` `false`, `weaponsAreDestructive` `false`, `collisionDamage` `true`, `separateCamera` `true`, `useThirdPersonByDefault` `true`, `fuelConsumption` 1.0. So a crash explodes but does not break blocks and weapons do not break blocks.
- Small Ships: server settings are per world (`serverconfig/smallships-server.toml`, type SERVER) and client settings are in `config/smallships-client.toml`. Server defaults are shipped through `defaultconfigs/smallships-server.toml`: Forge copies it into a new world, so an existing world keeps its own file (edit `saves/<world>/serverconfig/smallships-server.toml` by hand there). The server's value is synced to clients. Defaults: `shipGeneralCannonDamage` 25.0 and `shipGeneralCannonDestruction` 1.0 ("destruction a cannonball does when it hits the ground"), `windEnable` `true`, `sailDamageEnable` `true`, `shipGeneralCameraFreeLook` `true`, `shipUpgradeEnable` `true`, `updateCheckerEnable` `true` (server and client). `vanillaBoatSlowdownEnable` is `true` by default with `vanillaBoatSpeedFactor` 0.25: vanilla boats would be 75 % slower so that Small Ships' ships are more attractive. The user switched it off (2026-11-24), see the table below.

  | File | Key | Value | Reason |
  | --- | --- | --- | --- |
  | `defaultconfigs/smallships-server.toml` | `Ship.VanillaBoats.vanillaBoatSlowdownEnable` | `false` | Keeps vanilla boats at vanilla speed. Chosen by the user (2026-11-24). `vanillaBoatSpeedFactor` stays at 0.25 and has no effect while this is `false`. The file holds only this key: Forge fills the other keys with their defaults at the first load of the world (the table path was read from the mod's 1.20.1 branch source `SmallShipsConfig.java`; the file name follows from Forge's `<modid>-server.toml` rule and the jar registers the spec without a name; not run). |
- Immersive Vehicles: defaults, except the fuel table since 2026-12-06 (`config/mtsconfig.json`, see "Review of 2026-12-06" below). Its config files are `config/mtsconfig.json` and `config/mtsconfigclient.json` (`ConfigSystem.loadFromDisk` in the jar). Content packs added on 2026-11-24 by the user's choice: Official Content Pack (OCP) V29 and GT CRAFT 2.1.2. Nothing is shipped for the packs: they hold assets and JSON and have no config of their own. Keys of the `damage` section of `mtsconfig.json` that decide what OCP's bombs, rockets and RPGs do (named on the community pack list): `bulletBlockBreaking`, `bulletExplosions`, `vehicleBlockBreaking`, `vehicleExplosions`, `allowExternalDamage` (key names and descriptions read from the jar; the default values were not read; 24.0.0 notes say `allowExternalDamage` became `true` by default).
- Create: Steam 'n' Rails, Man of Many Planes: defaults (Man of Many Planes has no config).

### ParCool

File: `defaultconfigs/parcool-server.toml` (type SERVER, so it is per world: `serverconfig/parcool-server.toml`; Forge copies the shipped file into a new world and an existing world keeps its own file, which is edited by hand in `saves/<world>/serverconfig/`; the server's value is the one that counts, and the file name follows Forge's `<modid>-server.toml` rule, because the jar registers the spec without a name).

| Key | Value | Reason |
| --- | --- | --- |
| `game.enable_skill_tree` | `false` | Every ParCool action is usable from the start, with nothing to unlock in the skill tree. The config comment in the 4.0.2.0 jar reads "Enable Skilltree, if disabled all actions are available without learning", and `Parkourability.learned` returns `true` when the key is off. Chosen by the user (2026-11-30): in 4.0.x an action costs experience to unlock, and the user did not remember that from earlier versions. No downgrade is needed. Section and key name read from the jar (`ParCoolConfig$Server`). |

- The skill tree is data (`data/parcool/parcool/skilltree/`: `crawl`, `hang`, `runs`) and its screen opens with `key.parcool.open_setting_skilltree`. `enable_skill_tree_ui` stays at its default `true`; what the screen shows while the tree is off was not read.
- Each action also has a per-action `need_learning` key in the same file (default `true`); it only matters while `enable_skill_tree` is `true`.
- Not run in the game.

### Improved Mobs

Files: `config/improvedmobs/common.toml` (enforced: it is gameplay) and `config/defaultoptions/extra/config/improvedmobs/client.toml` (a client setting). Both hold one key, and Forge fills the rest with the defaults. Chosen by the user (2026-11-30).

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `common.toml` | `general."Difficulty Increase"` | `["0.0-0.1", "1000.0-0.0"]` | The difficulty rises by 0.1 every 2400 ticks (1.0 per Minecraft day) and stops at 1000. The default is `["0.0-0.1", "250.0-0.0"]`, which stops at 250. |
| `common.toml` | `attributes."Max Health Increase"` | `17.0` | Health is multiplied by 1 + 0.016 x difficulty up to this. The default cap is `5.0`, reached at 250. `17.0` is the formula at 1000. Chosen by the user (2026-11-30). |
| `common.toml` | `attributes."Max Damage Increase"` | `9.0` | Damage x (1 + 0.008 x difficulty). Default `3.0` at 250; `9.0` is the formula at 1000. |
| `common.toml` | `attributes."Max Speed"` | `0.4` | Movement speed + 0.0008 x difficulty. Default `0.1` at 125; `0.4` is the formula at 500 (the same 4 times later). |
| `common.toml` | `attributes."Max Knockback"` | `1.0` | Knockback + 0.002 x difficulty. Default `0.5` at 250. The key's range ends at `1.0`, so the 4 times later value (`2.0`) is not allowed; `1.0` is reached at 500. |
| `common.toml` | `attributes."Max Projectile Damage"` | `5.0` | Projectile damage x (1 + 0.008 x difficulty). Default `2.0` at 125; `5.0` is the formula at 500. |
| `common.toml` | `attributes."Max Explosion Damage"` | `4.0` | Explosion damage x (1 + 0.003 x difficulty). Default `1.75` at 250; `4.0` is the formula at 1000. |
| `client.toml` | `gui."Difficulty location"` | `"BOTTOMLEFT"` | The difficulty number is drawn at the bottom left. The default is `TOPLEFT`. Values: `TOPRIGHT`, `TOPLEFT`, `BOTTOMRIGHT`, `BOTTOMLEFT`. `"Gui X"` and `"Gui Y"` (5, 5) stay. |

- The stat multipliers in `[attributes]` have their own caps (formulas, defaults and ranges read from the config the mod generated in the author's instance on 2026-11-30). With the defaults they stop growing at difficulty 250 (health, damage, knockback, explosion damage, magic resistance) or 125 (speed, projectile damage). The user asked to raise the other caps too, with no values named, so each cap was stretched the way 250 became 1000: it is reached 4 times later, and its value is the formula at that point (table above). `"Max Magic Resistance"` stays `0.4`: stretched it would be 1.6, its range ends at `1.0`, and `1.0` removes all magic damage from mobs (Iron's Spells and the other magic mods would do nothing to them from difficulty 625). `"Max Speed"` `0.4` is about 2.7 times the speed of a zombie (0.23) at difficulty 500 and later; lower it if that is too fast. `"Health Increase Multiplier"` and the other multipliers (1.0) are not touched. At 1.0 per Minecraft day, 250 is reached after 250 days and 1000 after 1000 days, unless skipped time counts too (`common.toml` has a switch for that: its comment says "will increase difficulty by the amount of time skipped"; the key was not read). Not run.
- Improved Mobs (time based) stacks with L2 Hostility (progress based); see `.claude/refs/issues.md`. Not run.

### Zombie Awareness

Files: `config/zombieawareness/Features.toml`, `General.toml` and `MobLists.toml` (enforced: they change mob behavior). Added 2026-11-24, chosen by the user. All are Forge COMMON configs registered by the mod (`ModLoadingContext.registerConfig`, read from the jar), so Forge fills the keys that are not shipped with their defaults when it loads them (not run).

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `Features.toml` | `general.wanderingHordes` | `true` | Enhanced mobs gather into hordes and walk to random points near players (every `frequencyOfWanderingHordesPerPlayer` = 30 s by default). Off by default. The only gameplay feature of the mod that was off. |
| `General.toml` | `general.awareness_Light_OnlyZombies` | `false` | Lets the other enhanced mobs (creepers, skeletons, strays, witches, spiders, illagers) follow light near players too. The default `true` limits it to zombies. |
| `MobLists.toml` | `general.enhancedMobs` | the 7 defaults (`zombie`, `husk`, `creeper`, `skeleton`, `stray`, `witch`, `zombie_villager`) plus `spider`, `cave_spider`, `pillager`, `vindicator`, `evoker` (all `minecraft:`) | Spiders and illagers also hunt by sound, scent and light. Chosen by the user (2026-11-24). A list key replaces the default list, so the defaults are written out too. |

- Already on by default and left alone: sound, scent and light senses, noisy zombies and pistons, sounds from machines (`blockBreakEvent_PlayersOnly = false`), and every dimension (`awareness_Sound_OverworldOnly = false`). `daysBeforeFeaturesActivate` is 0, so all of it runs from the first day.
- Left off on purpose: `omniscient` (always target the closest player) and `seeThroughWalls` (no line-of-sight check), both marked performance sensitive by the mod.
- Not in `enhancedMobs`: flying and water mobs, bosses, neutral mobs, `ravager` and `illusioner`, modded mobs (Twilight Forest spiders, Iron's Spells mobs, Simple Enemy units, which have their own AI), Vanilla Backport's `parched` and `minecraft:wither_skeleton` (candidates if more skeletons are wanted). The mod's `enhanceableMobs` list (about 130 entries) says only ground-walking mobs probably work.
- Extra spawning (`ZAConfigSpawning` in the jar) is not registered in 1.13.1, so it cannot be set.

### Simple Enemy

File: `config/sem-common.toml` since 2026-12-06, with `ai_difficulty.difficulty = "ADVANCED"` only (see "Review of 2026-12-06" below); before that none. `config/sem-common.toml` (Simple Enemy registers it as a Forge COMMON config of that name: `ModConfigs` in the jar) is not shipped, so every key is the mod's default. The pack shipped `general_settings.enableVillageGarrison = false` from 2026-11-24, to keep the garrison from fighting Guard Villagers' guards. The user switched the garrison back on (2026-11-30). The default is `true` (`GeneralConfig` in the jar: `define("enableVillageGarrison", true)`), so the file was removed under "write only the keys that differ". An instance created before that keeps its old file (`false`) until it is deleted or edited. Not run.

### Simple Enemy, Combined Arms, Enhanced Celestials 2, Guard Villagers

Added 2026-11-24. Nothing else was shipped until 2026-12-06 (Guard Villagers has three keys since then, see "Review of 2026-12-06" below); their main features are on by default:

- Guard Villagers (common config, read from its `1.20.1` branch source): 6 guards per village at the golem piece (`minecraft:village/common/iron_golem`), `Guards attack all mobs?` `true`, `All mobs attack guards` `false` (only zombies and illagers attack guards), `Mob Blacklist` villager, iron golem, wandering trader, guard, creeper, Alex's Mobs komodo dragon, enderman; witches attack villagers `true`, raid illagers attack animals `true`, guards turn into zombie villagers when zombies kill them `true`, guard arrows can hurt friendlies `true` (with a friendly-fire check), patrols `false`, conversion of nitwits and unemployed villagers without Hero of the Village allowed.

- Simple Enemy: timed events per player, evaluated every 1200 ticks (patrol base chance 0.1 per minute, faction battle 0.08, cave extraction 0.02, each rising after a miss), with a global cooldown between events; difficulty preset, accuracy, burst, drops (gun drop 0.5 inferred) and tactical AI budgets are in its config (read from the jar's config spec). Booleans from its `main` branch source: `enableVillageGarrison = true` (the default, not shipped), `ruUnitsFriendly = false`, `usUnitsFriendly = false`.
- Combined Arms: defaults (its wiki documents the orders). Its settings are a per-world SERVER config (`serverconfig/tacz_sewv-server.toml`); 0.1.8 (2026-12-06) has about 100 new keys, among them `legacyEventEngine = false`, `zonesEnabled = true`, `webLogosEnabled = true` and `diplomacyRequiresOp = false` (`.claude/refs/issues.md`). Nothing is shipped.
- Enhanced Celestials 2: the event data lives in the Default Lunar Events jar (blood moon, super blood moon, blue moon, harvest moon and their super versions, super moon). The Overworld settings: events at least 3 and at most 98 days apart, clear skies required, year length 100 days. Changes would be a data pack (the pack ships none).

### PlayerRevive, CreativeCore, GraveStone, Maid Useful Task

Added 2026-11-30 (the user asked for no comparison). File: `config/playerrevive.json` (a CreativeCore config registered as `playerrevive`: the jar's `PlayerRevive` registers `PlayerReviveConfig` under that name; the file holds only the key that differs and CreativeCore keeps the defaults of the others; the three client fields go to `playerrevive-client.json`, which is not shipped; it is under `config/` because it changes gameplay).

| Key | Value | Reason |
| --- | --- | --- |
| `bleedInSingleplayer` | `true` | With the default `false` PlayerRevive is off in a singleplayer world that is not opened to LAN: `ReviveEventServer.isReviveActive` is `bleedInSingleplayer || server.isPublished()` (read again from the jar on 2026-12-06; the earlier text named `isSingleplayer()` and said a LAN world is off too, which was wrong). Without it the Maid Useful Task revive task, which only revives bleeding players, never has anything to do for a solo player. With `true` the player lies bleeding for 60 seconds (`bleedTime` 1200 ticks) and a maid or a friend can revive them. Not asked for by the user: it follows from the purpose of the two mods. Delete the file to restore the default. Read from the jar, not run. |

- PlayerRevive defaults kept (read from the jar): `bleedTime` 1200 ticks, `giveUpSeconds` 5, `requiredReviveProgress` 100 with `progressPerPlayer` 1, `disableMobDamage` `true` (mobs cannot hit a bleeding player, other players and other damage can), `disableInventoryAccess` `false`, `needReviveItem` `false`, `healthAfter` 2, `hasShaderEffect` `true`, `disableMusic` `true` (client). The give-up key is a vanilla option key (`Options.f_92096_` in `ReviveEventClient`; which key it is was not looked up); the mod registers no key mapping.
- GraveStone Mod: nothing shipped. Its SERVER config (`gravestone-server.toml`, per world) defaults already do the job: `enable_obituary` `true`, `break_pickup` `true` (items go back to their slots), `sneak_pickup` `false`, `only_owners_can_break` `false`, `spawn_ghost` `false`, `strict_placement` `false`. The grave is not placed when `keepInventory` is on (`DeathEvents`).
- Maid Useful Task: nothing shipped. `config/maid_useful_task-common.toml` (COMMON): `functions.logging`, `functions.revive`, `functions.locate` and `misc.self_rescue` are `true`, `revive.totem` and `revive.passive` `true`, `revive.aggro` `false`, `vehicle_control.full` and `.rotate` `true`.

### Smooth Gui, Immersive UI, Seamless Loading Screen, Traveler's Titles

Added 2026-11-30 (the user asked for no comparison). Files under `config/defaultoptions/extra/config/` (client mods, so the player may change them; Default Options copies a file only when it does not exist).

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `smoothgui.json` (EmLib `EmConfig`, Gson, `modId + ".json"`; the static fields keep their defaults for keys the file lacks) | `smoothHotbar` | `false` | Immersive UI also animates the hotbar selector (`enableHotbarSelectorAnimation`, default `true`). Both mixins `@ModifyArg` the same `blit` argument of `Gui.renderHotbar` (`index` 1, `ordinal` 1) and each computes the position from the selected slot, so only one of them shows and the other animates for nothing. Smooth Gui's hotbar is off and Immersive UI's stays. The screen animation of Smooth Gui (`enableAnimation`, 220 ms, `BACK`, `DOWN`) and its background fade stay on. |
| `travelerstitles-forge-1_20.toml` (CLIENT, name read from `ConfigModuleForge`) | `["Traveler's Titles"."Dimension Titles"]` `"Display Text Shadow"` | `false` | The author of Visual Traveler's Titles says to switch the shadow off for the logos to look right (its Modrinth page shows dimensions and biomes). The default is `true`. |
| `travelerstitles-forge-1_20.toml` | `["Traveler's Titles"."Biome Titles"]` `"Display Text Shadow"` | `false` | Same reason. Waystone titles keep their shadow (the author names only dimensions and biomes). |

- Immersive UI: nothing else shipped. Its config is OctoLib's YAML (`config/immersiveui.yaml`, registered as `immersiveui`). Defaults on: hotbar selector animation, floating item rotation, matching-item hovering, rarity particles, screen shake (8 ticks), enchant particles, curse formatting, advancement toast items (read from `Config`).
- Seamless Loading Screen: nothing shipped. Its config is YACL's `GsonConfigInstance`, written to `config/seamless_loading_screen.json` on first start. Defaults: `time` 80, `fade` 20, blur off, `disableCamera` `true`, `playSoundEffect` `false`, screenshot resolution `Normal`, `updateWorldIcon` `false`. It works from the second join on: the first join of a world has no screenshot to show.
- Traveler's Titles: the other keys keep their defaults (dimension titles 70 ticks, biome titles 50 ticks, cooldown 80 ticks; biome blacklist `[minecraft:the_end, minecraft:river, minecraft:frozen_river]`). Waystone titles are on and work with the installed Waystones.
- Not run in the game.

### Ad Astra, Terramity

Added 2026-12-01 (the user chose them after the comparisons `space-exploration` and `terraria-bosses`). Nothing is shipped under `config/` except one key line.

- Ad Astra 1.15.21 since 2026-12-06 (it was pinned at 1.15.20 until then because of an open report against 1.15.21; the pin was dropped, see `.claude/refs/notes.md` and `.claude/refs/issues.md`). `key_key.ad_astra.open_radio` (R) is unbound in `config/defaultoptions/keybindings.txt`; `key.ad_astra.toggle_suit_flight` (V, jet suit only) stays. Its config is Resourceful Config's `config/<id>.jsonc` (names not read from the jar): `disableOxygen`, `disableTemperature`, `disableGravity`, `disableAirVortexes`, `launchFromAnywhere`, `disabledPlanets` and `planetRandomTickSpeed` keep their defaults, and nothing has to be switched on. The planets keep L2 Hostility's default for a dimension it does not list (base 20, variation 16, scale 1.5; read from its default branch, not the 2.5.19 tag), so no override is shipped.
- Terramity 0.9.8: nothing shipped. Config files `TerramityCommonConfig.toml` and `terramity-client-config.toml` (names read from the jar): Mob Griefing `true`, Can Bosses Despawn `true`, Multiplayer Boss Health Scaling `true` and the boss health (450 to 1000) keep their defaults. Its seven keys are in Key Bindings above.
- Not run in the game. Whether Default Options applied the R unbind is not seen: look for it in the `Applied N defaults to key mappings` line of the next clean launch.

### Occultism, Modonomicon, SmartBrainLib

Added 2026-12-02. Controls label of the unbound key: "Open Satchel" in the Occultism category (`key.occultism.backpack`; the mod's Japanese file keeps the English text). No config file is shipped: the defaults apply (`config/` has no Occultism file; its COMMON config defines no values; its SERVER config lives in each world's `serverconfig/` and a new world takes `defaultconfigs/occultism-server.toml` only if one is shipped, so none is). The one shipped setting is in `config/defaultoptions/keybindings.txt`: `key_key.occultism.backpack:key.keyboard.unknown:NONE` (Occultism's backpack key, default B, is active with no item, so it breaks the key rule and is unbound; see Key Bindings). `key.occultism.storage_remote` stays on N (not a restricted key) and the 16 familiar keys have no default. The main feature is on by default (spirits, rituals, familiars). Whether the mapping exists when Default Options reads `keybindings.txt` was not run (`.claude/refs/issues.md`).

### Goety

Added 2026-12-02. Controls labels of the three unbound keys (English; Japanese in brackets): "Ceasefire/Command Attack" [停戦] in the category Goety (`key.goety.ceaseFire`), "Lich Magnet" [リッチマグネット] in Goety Lich [ゴエティリッチ] (`key.goety.lich.magnet`), "Ravager Roar" [ラヴェジャーの咆哮] in Goety Mounts [goetyラヴェジャー] (`key.goety.mount.roar`). No config file is shipped: the defaults apply (magic, Soul Energy, servants, bosses and structures are on). The shipped settings are three unbinds in `config/defaultoptions/keybindings.txt`: `key.goety.ceaseFire` (B, active whenever a servant is within 32 blocks), `key.goety.lich.magnet` (R, Lich state) and `key.goety.mount.roar` (R, riding a ravager), by the key rule. Kept: X `key.goety.focusCircle` (opens the focus menu only with a wand or Esoteric Tesseract in hand, read from `ClientEvents` 1338 to 1351), C `bag`, V `witch.robe`, G `extractPotions` and `activate_curio` (item-limited, from the profile), and H, J, K, M, N and the keypad (`dismiss`), which are not restricted keys. Goety creates its mappings in `FMLClientSetupEvent` (it appends to `options.keyMappings`), which may be after Default Options has run, as with Punchy Moves: the three unbinds may be missed (`.claude/refs/issues.md`). Its Totem of Souls and Arca death saves stay on (`totemUndying`, `arcaUndying` default `true`). Nothing else is set.

### Medical Remedies, Heart Crystals, Healing Pretty Good

Added 2026-12-02. Until 2026-12-06 no config file was shipped for any of the three; since then the max health caps of Heart Crystals and Healing Pretty Good are shipped (table below). None of them has a key binding. Medical Remedies has no config at all (its config is never registered), so the heal values (Medkit 20 HP, Bandages 12, Stimpack 8, Band-Aid 4) change only through a data pack. Heart Crystals writes `config/heart_crystals.json` at the first start with `starterLife` 20, `lifeIncrement` 1, `maxLife` 80, `resetOnDeath` false (a death keeps the hearts). Healing Pretty Good writes `config/healpgood-common.toml` (name inferred): `heartContainerMax` 10 and `heartCrystalMax` 10 (+20 HP each), `healOnRespawn` false. Heart Crystals sets the base max health absolutely and so replaces Terramity's ring bonuses at each use and respawn; Healing Pretty Good uses modifiers (`.claude/refs/issues.md`).

Max health caps, chosen by the user on 2026-12-06 (both files enforced: gameplay):

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `config/heart_crystals.json` | `maxLife` | `120` | Default 80. The base max health a player can reach with heart crystals (+1 HP each from 20). |
| `config/heart_crystals.json` | `addHeartCrystalShardsToDungeonLoot`, `starterLife`, `lifeIncrement`, `resetOnDeath`, `lifeLostOnDeath` | `true`, `20`, `1`, `false`, `0` | The mod's defaults (static initializer of `n643064.heart_crystals.Config`). They must be in the file: the config is a Java record read with `Gson.fromJson`, and Gson fills a missing component with 0 or `false`, so a file with `maxLife` alone would set `starterLife` and `lifeIncrement` to 0 (tested with Gson 2.10 on 2026-12-06). This is the one exception to "write only the keys that differ". |
| `config/healpgood-common.toml` | `heartContainerMax` | `120` | Default 10 (range 0 to 2147483647). Heart containers a player can consume (permanent, +2 HP each by the record of 2026-12-02): up to +240 HP. |
| `config/healpgood-common.toml` | `heartCrystalMax` | `360` | Default 10 (same range). Healing Pretty Good's own heart crystals (temporary hearts, lost on death): up to +720 HP. |

- On paper the three caps add up to 1080 HP (120 + 240 + 720), before the pack's other sources (about 84 HP). The user gave the three numbers as key values; the keys of Healing Pretty Good count items, not HP (confirmed in the jar: the test is `current + 2 <= max * 2`).
- The caps are far above what survival play can collect, and the vanilla heart rows fill half the window near them; leaving the End by the exit portal loses the hearts of both mods at any cap (`.claude/refs/issues.md`, "Max health caps raised").
- `healOnRespawn` (Healing Pretty Good, default `false`) is not shipped: after a death the containers are empty and the player has the Heart Crystals base as health.
- Healing Pretty Good registers a COMMON config without a file name (mod id `healpgood`, so `config/healpgood-common.toml`); its keys are in no section (no `push` in the spec).

### Punchy! Moves guide window

Added 2026-12-02. The guide window of Punchy! Moves ("Welcome to Punchy Moves", "Skip guide") opens on the first world join until the marker file `config/punchy_moves/tutorial_seen_v1` exists (read from `TutorialManager` in the 1.0.9b jar; pressing Skip or Finish writes the file with the text `seen`). The pack ships the marker as `config/defaultoptions/extra/config/punchy_moves/tutorial_seen_v1` (the text `seen` and a newline), so Default Options copies it at the first launch and the guide stays closed. A player can open it again with Replay tutorial in the settings panel of Punchy! Moves. Not run in the game (`.claude/refs/issues.md`).

### BetterHP

Added 2026-12-06 (the user). Nothing is shipped: the defaults already switch the main feature on (read from the jar, nothing run). Its config is a Forge CLIENT config (`config/better_hp-client.toml`, created by the mod when it loads its client spec, which is before Default Options runs, so a copy in `config/defaultoptions/extra/config/` would probably be skipped: a shipped file would go in `config/`, to check in a new instance). No key binding.

| Key | Default | Reason |
| --- | --- | --- |
| `showVanillaHearts` | `false` | The vanilla hearts are hidden: this removes the heart stack that grows with max health (`.claude/refs/issues.md`, "Max health caps raised") |
| `showNumericHealth` | `true` | Health as text `current/max`, absorption as `+N` |
| `showDecimalHealth` | `true` | One decimal (`%.1f/%.1f`, for example `1160.0/1160.0`); `false` gives whole numbers |
| `showVanillaArmor`, `showVanillaHunger`, `showVanillaOxygen`, `showVanillaMountHealth` | `false` | The vanilla armour, hunger, air and mount rows are hidden and drawn as numbers too |
| `enableIronsManaCompat`, `hideIronsManaOverlay`, `showMana` | `true` | Iron's Spells' mana overlay is hidden and the mana is drawn in the BetterHP style |

Open, the user decides later: `showDecimalHealth` (the decimal is noise at hundreds of HP) and the replaced armour, hunger, air, mount and mana rows.

### Review of 2026-12-06: L2 Hostility, TaCZ, Wither: Reincarnated, Guard Villagers, Curios, Immersive Vehicles, Almost Unified

Chosen by the user on 2026-12-06 after the audit of the gameplay mods (`.claude/refs/notes.md`, "Reviewed 2026-12-06"). All nine files are under `config/` (enforced: gameplay, and a dedicated server needs the same values). Each holds only the keys that differ from the default. File names, sections, key names and defaults were read from the installed jars with `javap` (Almost Unified: from the source of its `1.20.1` branch at 0.11.0). Nothing was run in the game.

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `config/l2_configs/l2hostility-common.toml` (L2 Hostility registers its specs as `l2_configs/<modid>-<type>.toml`) | `["Trait toggle"]` `allow_adaptive` | `false` | The default is `true`. The trait Adaptive (data: `min_level` 100, `weight` 50, `max_rank` 5) multiplies each repeated hit of one damage message id by `adaptFactor` 0.5 (hit n deals 0.5^(n-1)), and remembers as many ids as its rank. All four TaCZ damage types share the message id `tacz.bullet`, so automatic fire, also from several maids at once, does about two bullets of damage to such a mob. The user wants guns to stay usable. The other traits stay on. |
| `config/tacz-common.toml` (TaCZ registers its COMMON spec without a name) | `[gun]` `DefaultGunSoundNeutralMobAngerDistance` | `0` | The default is `24` (range 0 to 64). With `EnableGunSoundAnger` (default `true`, new in TaCZ 1.2.0) an unsuppressed shot makes idle `NeutralMob`s within this distance target the shooter; only tamed animals and player-built iron golems are exempt, so village golems and Guard Villagers' guards (`Guard implements NeutralMob`) turn on a player who shoots near a village. `0` keeps them out of it. `DefaultGunSoundHostileMobAngerDistance` stays `32`: hostile mobs are still drawn by gunfire. |
| `config/witherreincarnated/common.toml` | `[MISC]` `"Mobs Avoid Wither (default: true)"` | `false` | With the default every `PathfinderMob` outside the tag `witherreincarnated:not_scared_of_wither` gets a priority-1 goal to flee any Wither within 64 blocks (`ModifyAIEvent`), which includes maids, Doggy Talents dogs, guards and tamed dragons. The key is read only for that goal: the Wither's attacks and its possession of undead do not change. Hostile mobs stop fleeing too. |
| `config/guardvillagers-common.toml` | `["mob ai in general"]` `"Mob Blacklist"` | the 7 defaults (`minecraft:villager`, `minecraft:iron_golem`, `minecraft:wandering_trader`, `guardvillagers:guard`, `minecraft:creeper`, `alexsmobs:komodo_dragon`, `minecraft:enderman`) plus `simpleenemymod:usunit`, `simpleenemymod:ruunit`, `simpleenemymod:pmcunit` | Guards attack every `Enemy` mob that is not in this list, and Simple Enemy's units extend `Monster`. With the garrison on (the user, 2026-11-30) every village started with its six guards attacking the squad. Guards no longer start that fight. `pmcunit` is the unit a player can hire. A list key replaces the default list, so the defaults are written out. |
| `config/guardvillagers-common.toml` | `["guard stuff"]` `"Mobs that guards actively protect when they get targeted"` and `"Mobs that guards actively protect when they get hurt"` | `["minecraft:villager", "guardvillagers:guard"]` | The defaults also hold `minecraft:iron_golem`. Simple Enemy's units always target iron golems, and the protect path does not read the blacklist, so guards would still be pulled into the fight through the golem. Guards keep defending villagers and each other, and they still strike back when hit. Golems and units keep fighting: that is fixed in code on both sides. |
| `config/curios-common.toml` | `slots` | `["id=back;size=2"]` | The player has one Curios `back` slot (Sophisticated Backpacks registers it, Superb Warfare's data sets size 1) and 11 items of 4 mods go there: the 6 backpacks, Superb Warfare's parachute, three Goety items and an L2 Hostility cape. Two slots let a backpack and a parachute or cape be worn together. Entry syntax `key=value` pairs joined by `;` (`CuriosSlotManager` in the jar: `id`, `size`, `operation` and others). |
| `config/mtsconfig.json` | `fuel.fuels.gasoline` | `lava` 1.0, `gasoline` 1.0, `ethanol` 0.85 (the defaults) plus `bioethanol` 0.85, `fuel` 1.0 | Immersive Vehicles matches a fuel by the path of the fluid id, without the namespace. The pack has no fluid named gasoline, diesel or ethanol, so every engine ran on lava only (all 35 engines of GT CRAFT are `gasoline`). `bioethanol` is Create Crafts & Additions' and Mekanism Generators' fluid, `fuel` is Ad Astra's. A shipped fuel type replaces the default list of that type, so the defaults are written out. Lava stays. |
| `config/mtsconfig.json` | `fuel.fuels.avgas` | `lava` 1.0, `gasoline` 1.0 (the defaults) plus `fuel` 1.0 | The same, for the five aircraft engines of the Official Content Pack. |
| `config/mtsconfig.json` | `fuel.fuels.diesel` | `lava` 1.0, `diesel` 1.0, `biodiesel` 0.8, `creosote` 0.7, `oil` 0.5 (the defaults) plus `seed_oil` 0.5, `fuel` 1.0 | The same, for the one diesel engine. `oil` already matched Ad Astra's oil; `seed_oil` is Create Crafts & Additions'. |
| `config/almostunified/unify.json` | `modPriorities` | the 7 defaults (`minecraft`, `kubejs`, `crafttweaker`, `create`, `thermal`, `immersiveengineering`, `mekanism`) plus `createaddition`, `occultism`, `ad_astra`, `superbwarfare`, `iceandfire` | A tag is unified to the first listed mod that has an item in it, and a tag none of whose mods is listed is not unified at all. With the defaults 7 of the 24 duplicated tags had no target: `forge:ingots/silver`, `ores/silver`, `raw_materials/silver`, `storage_blocks/silver`, `storage_blocks/raw_silver` (Occultism, Superb Warfare, Ice and Fire CE), `plates/steel` (Ad Astra, Superb Warfare) and `rods/iron` (Ad Astra, Create Crafts & Additions). Now silver goes to Occultism, steel plates to Ad Astra, iron rods to Create Crafts & Additions; the other 17 tags keep their target (Mekanism 13, Create 3, minecraft 1; lead is Mekanism's). |
| `config/almostunified/unify.json` | `customTags` | `forge:nuggets/silver`: `iceandfire:silver_nugget`; `forge:storage_blocks/silver`: `iceandfire:silver_block`; `forge:raw_materials/silver`: `iceandfire:raw_silver`; `forge:storage_blocks/raw_silver`: `iceandfire:raw_silver_block`; `forge:nuggets/copper`: `iceandfire:copper_nugget` | Ice and Fire CE tags these items only under `c:` or not at all, so Almost Unified did not see them. With the entries its silver ore drops the unified raw silver (through Almost Unify Everything) and its nugget, block and copper nugget are unified too. |
| `config/sem-common.toml` (Simple Enemy registers its COMMON spec under this name) | `[ai_difficulty]` `difficulty` | `"ADVANCED"` | The default is `NORMAL` ("more static soldiers, slower combat pacing"). ADVANCED halves the time a unit waits before it moves (`patienceTimeout` 80 to 40 ticks) and shortens its wait behind cover (`coverWaitTime` 40 to 15 ticks), and raises the flank, rush and mid-range speeds (1.15, 1.3, 1.15 to 1.35, 1.45, 1.2); `flankingDuration` stays 1200. Accuracy, damage and range do not change (the config comment and `AIDifficultySettings`). Chosen by the user (2026-12-06): the pack wants clever enemies. |
| `config/playerrevive_compat-common.toml` (the add-on registers its COMMON spec without a name) | `[general]` `killDownedPlayerWithoutOnlineTeammates` | `false` | With the default `true` a downed player who is in a vanilla team dies at once when no other member of that team is online, and a maid is not a team member (`PlayerReviveStateHandler.killIfTeamHasNoOtherOnlinePlayers`). In this pack a maid revives a lone player, so the kill is off. Chosen by the user (2026-12-06). `canShootWhenDowned` stays `false`. |

- Almost Unified treats a `unify.json` with missing keys as invalid: it uses the values the file has, takes its defaults for the rest, moves the file to `unify.json.bak` and writes a complete one (`Config.load`, `backupConfig`; log line "Config unify is invalid. Backing up and recreating."). So after the first launch the file on disk is the complete form with the shipped values, and a `.bak` sits beside it. A pack update puts the short file back and the same happens again. Shipped short on purpose (CLAUDE.md: only the keys that differ).
- Almost Unified does not remove ore generation. Lead ore still generates from Mekanism and Superb Warfare, silver ore from Occultism, Superb Warfare and Ice and Fire CE; what they drop, the recipes and the JEI/EMI lists are unified. Only Mekanism has a switch for its lead ore, and Mekanism is the target, so it stays on. Removing the others needs data (biome modifiers), which the pack has no channel for.
- Immersive Vehicles parses `mtsconfig.json` with plain Gson into an object whose other sections keep their defaults, adds the default list of every fuel type the file does not name, and writes the complete file back. It has no config sync: client and server must carry the same fuel lists, or an engine whose tank holds a fluid missing from the local list throws (`PartEngine`). The same file also stores `general.joinedPlayers` (who already got the manuals, `giveManualsOnJoin` default `true`), so a pack update that puts the short file back makes the mod hand the manuals out once more (`.claude/refs/issues.md`).
- The Curios file does not exist until Curios writes it; the pack's file is in place at import, and Forge fills the other keys of the spec.
- "[TaCZ/SBW] PlayerRevive gun mod compitability" (added 2026-12-06): one key is shipped (table above). Its config is `config/playerrevive_compat-common.toml` (COMMON, section `[general]`): `canShootWhenDowned` `false` (a downed player cannot fire; `true` would undo the mod), `killDownedPlayerWithoutOnlineTeammates` `true` (a downed player who is in a vanilla team dies at once when no other member of that team is online; a maid does not count; a player in no team is never killed by it) and `stateSyncIntervalTicks` (how often the server re-sends the downed state). The comparison recommended `killDownedPlayerWithoutOnlineTeammates = false`, because here a maid revives a lone player, and the user chose it (2026-12-06). Combined Arms 0.1.8 has `pmcReviveForceSingleplayer` (default `true`, per-world server config), which makes PlayerRevive's bleed active for every player, so `bleedInSingleplayer = true` changes nothing while Combined Arms runs at its defaults; it stays shipped.
- L2 Hostility: Dementor (legendary, `min_level` 150) also stops guns: non-magic damage d becomes log base `dementorDamageReductionBase` of d (default `2.0`; below the base it is d divided by the base). It stays on (the user asked what can be set, 2026-12-06): `allow_dementor`, `dementorDamageReductionBase`, `dementorDamageFactor` (`[traits]`), `allowLegendary`. Its level, weight and per-entity blacklist are data.

### CPU tuning of 2026-12-06: L2 Hostility, Simple Enemy, Ice and Fire CE, Bedrockoid, Entity Model Features, Superb Warfare, TaCZ, Combined Arms

Chosen by the user on 2026-12-06 from the read of the jars in `.claude/refs/issues.md` ("CPU cost read from the jars"). Nothing was measured or run. Keys and defaults were read from the jars.

| File | Key | Value | Reason |
| --- | --- | --- | --- |
| `config/l2_configs/l2hostility-common.toml` | `[performance]` `auraEffectApplicationInterval` | `10` | Default 5 (range 1 to 1000). A mob with an aura trait scans the living entities around it at this interval; the effect it applies lasts 40 ticks, so it stays continuous. |
| `config/sem-common.toml` | `[tactical_ai_phase_4]` `enableSemTickProfiler` | `false` | Default `true`. The profiler ran on every server tick and only the `/sem` test scenarios read it. |
| `config/iceandfire/iaf-common.json` | `dragon.animalsFear` | `false` | Default `true`. It gave 18 animal types an avoid goal that lists every living entity in a box of 61 by 7 by 61 blocks. Animals no longer flee from dragons and the 14 other `IAnimalFear` types (death worms, dread mobs, ghosts, gorgons, hippogryphs, hydras, sea serpents, stymphalian birds and others). `villagersFear` stays `true`. |
| `config/bedrockoid-config.toml` | `flags.bedrockoid.snowSpawnsUnderTrees` | `false` | See Bedrockoid. |
| `config/defaultoptions/extra/config/entity_model_features.json` | `retainDetailOnLowFps` | `false` | Default `true`. With `true`, below 59 FPS EMF skips fewer animation frames of distant mobs (the factor is multiplied by FPS / 60), which is when the skipping is needed most. |
| `config/defaultoptions/extra/config/superbwarfare-client.toml` | `[display]` `enable_fire_flash_light` | `false` | Default `true`. Each shot asked the light engine to recheck block positions in front of the muzzle. The muzzle flash no longer lights the surroundings. |
| `config/defaultoptions/extra/config/tacz-client.toml` | `[render]` `BulletHoleParticleLife` | `60` | Default 400 ticks. A hole lives `life + random(life / 2)` ticks: 3 to 4.5 seconds. |
| `config/defaultoptions/extra/config/tacz-client.toml` | `[render]` `HitExtraParticleEnable` | `false` | Default `true`. The extra hit particles of a gun's display config are not spawned; the basic block-hit particles stay. |
| `config/defaultoptions/extra/config/tacz_sewv-client.toml` | `[compat]` `semArmorLod` | `true` | Default `false`. The Bedrock armor models of Simple Enemy units beyond `semArmorLodDistance` (64 blocks, default) are not drawn. |
| `config/zombieawareness/General.toml` | `[general]` `tickRateAILoop` | `20` | Default 5. Each listed mob runs its sense loop (light, scent and sound checks; the scan of all entities within 64 blocks when idle) once a second, not four times. The scent and sound search runs on 1 loop in 3 at random, so an idle mob reacts to a sound or scent after 3 seconds on average (0.75 s at the default, 1.5 s at 10); ranges, hordes and the 40-tick target scan are unchanged (20 divides 40). Chosen by the user (2026-12-06, second message). |
| `defaultconfigs/tacz_sewv-server.toml` | `[crew_ai]` `groundFarLodBlocks` | `72.0` | Default 0 (off; range 0 to 512). An AI ground vehicle with no target and no order, and no player within 72 blocks, doubles its sensor and tree-scan intervals and gets the lowest path priority. Vehicles in a fight are not affected. Chosen by the user. |
| `config/defaultoptions/extra/shaderpacks/Mellow v3.5.zip.txt` | `BLOCK_ENTITY_SHADOWS` | `0` | Default 1. Mellow then sets `shadowBlockEntities=false`, so chests and other block entities are not drawn a second time into the shadow map; they cast no shadow. Its entity shadows were already off (`ENTITY_SHADOWS=0`). Chosen by the user (2026-12-06, fourth message). |
| `config/defaultoptions/extra/config/SoundPhysicsPerfected.json5` | `raysCast` | `96` | Default 200. Rays cast from the player per batch; the work of the mod's ray threads is proportional to it. Chosen by the user. |
| `config/defaultoptions/extra/config/SoundPhysicsPerfected.json5` | `raysBounced` | `1` | Default 3. A ray has bounces + 1 segments, so 4 become 2. Reverb is found from fewer reflections, so it is coarser. Chosen by the user. |
| `config/defaultoptions/extra/config/presencefootsteps/userconfig.json` | `maxSteppingEntities` | `16` | Default 50. Footsteps are simulated for the 16 nearest living entities within 16 blocks; each step is also a sound for Sound Physics Perfected. Chosen by the user. |
| `config/defaultoptions/extra/config/shouldersurfing-client.toml` | `[object_picker]` `custom_raytrace_distance` | `192.0` | Default 400. Length of the block ray and entity pick that place the crosshair every frame (`use_custom_raytrace_distance` is `true` by default). Entities are drawn to 128 blocks, so nothing that is drawn is lost. Chosen by the user. |
| `defaultconfigs/tacz_sewv-server.toml` | `[crew_ai]` `pathSearchesPerTick` | `2` | Default 0 (no limit; range 0 to 16). At most 2 path searches of AI ground vehicles run in one game tick per level (the mod's comment gives about 5 ms per search); the others keep their route and try again on the next ticks, and a vehicle that waited `pathMaxWaitTicks` (10) searches anyway. A far idle vehicle (`groundFarLodBlocks`) counts against half the limit (1) and waits up to 20 ticks (`PathBudget.tryAcquire` and `decide`). The total work is the same; it is spread over ticks. With 1 a far idle vehicle would get no regular slot (1 / 2 = 0); with 3 the four vehicles of a default large battle almost never wait. Chosen by the user (2026-12-06). |
| `defaultconfigs/tacz_sewv-server.toml` | `[unit_lod]` `unitLodNearBlocks` | `96.0` | Default 128 (range 32 to 512). A Simple Enemy soldier farther than this from every player selects goals every 4 ticks (`unitLodMidStride`), not every 2. Movement, damage and goals that ask for an update on every tick still run every tick; its other running goals are updated at the same slower rate. The distance is horizontal. 128 is the edge of the simulation distance, so the default almost never applied. 96 is the soldiers' detection range, so a soldier that can see the player still decides at the full rate. `unitLodFarBlocks` stays 256. Chosen by the user. |

- The files under `config/` are enforced: they change the server side or gameplay. The four files under `config/defaultoptions/extra/config/` are client settings a player may change, so they are first-launch defaults: an instance that already has these files keeps them (delete the file or set the option in the game to get the value). `defaultconfigs/tacz_sewv-server.toml` is the default of a per-world SERVER config (Combined Arms reads `serverconfig/tacz_sewv-server.toml` of the world): it reaches new worlds only, and an existing world needs the three keys in its own `serverconfig/tacz_sewv-server.toml`.
- Ice and Fire CE writes `./config/iceandfire/iaf-common.json` through Jupiter 2.3.7. The file is a JSON object of groups (`dragon` is the id of `IafCommonConfig$DragonConfig`) that hold the entries by their key (`animalsFear`). Jupiter's decoder walks the entries of the file and sets the ones it knows (`AbstractConfigContainer$GroupsCodec.decode`, `ConfigGroup$EntriesCodec`), so a file with one key loads and the other keys keep their defaults (read from the jar and the library's source; not run).
- EMF reads `<config dir>/entity_model_features.json` with Gson into an `EMFConfig` built by its constructor, so missing keys keep their defaults (`TConfigHandler.loadFromFile`).
- TaCZ, Superb Warfare, Combined Arms and Shoulder Surfing register their CLIENT configs without a file name (`tacz-client.toml`, `superbwarfare-client.toml`, `tacz_sewv-client.toml`, `shouldersurfing-client.toml`); Forge fills the missing keys with defaults.
- Sound Physics Perfected reads `<config dir>/SoundPhysicsPerfected.json5` through YACL's Gson serializer, which walks the entries of the file and leaves a field it does not find at its default (`GsonConfigSerializer.loadSafely`). Presence Footsteps reads `<config dir>/presencefootsteps/userconfig.json` with Gson into the existing config object (`JsonFile`, an `InstanceCreator` that returns itself), so missing keys keep their defaults. Both are first-launch defaults, like the Mellow option file (copied when the instance has none).
- Not shipped (2026-12-06). No word from the user on these: Superb Warfare `projectile.max_projectile_chunks_loaded_each_tick` (32; a lower cap only postpones loads and a shell in a chunk that is not loaded yet waits, so 4 or 8 is safe for the shells and limits the spike when several cross new chunks in one tick), Touhou Little Maid `MaidBackupIntervalSeconds` (180; keep: the gain is negligible and the backup protects the maids), EMF `animationLODDistance` (20; keep), Touhou Little Maid `MaidGunLongDistance` (64; keep: a maid drops its target beyond it and maids in Superb Warfare vehicles use it, so the first advice that 48 costs nothing with rifles was wrong).

## Launcher

Not shippable in the `.mrpack`. Set in the launcher.

- Memory and JVM arguments.
- Window size (see the GUI scale note under Vanilla).
