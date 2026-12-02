# My Monster Girls: entity pack for female zombies and other monsters

Status: provisional. Research date 2026-12-01. Nothing was run in the game; facts come from reading the zip, the other installed packs, the installed mod jars, the Minecraft 1.20.1 client jar and the platform pages.

Decision 2026-12-01 (user): not added. See `.claude/refs/comparisons/index.md`.

## Headline

- Recommendation: add, conditionally. It is the only candidate that covers the whole zombie, skeleton, enderman, piglin, warden and snow golem set on 1.20.1 with EMF and with sounds, and it needs nothing the pack lacks. Place it above Piglin-Chan (and so above Fresh Animations). The user decides.
- It is not free of cost. Five costs, all visible in the files and none tested: (1) it takes ten mobs from Fresh Animations and Piglin-Chan; (2) it overwrites three vanilla texture paths that other things still use (zombie, skeleton, piglin) with 128x128 atlases, so Twilight Forest zombies, skulls and a few other things probably show scrambled textures; (3) its `_e` emissive textures are lost under Flerovium; (4) the last release is 14 months old, with no source repository and no issue tracker; (5) the models have body shaping and the pack carries the Modrinth tag "cursed" (section 6).
- Hold instead if the Twilight Forest zombies (Rising Zombie, Loyal Zombie, Lich Minion) and skull blocks matter more than female zombies. The alternatives do not fix that and are narrower (section 5).

## 1. What it ships (Measured by reading, version 1.4.0, 108 files, 3,301,122 bytes)

`pack.mcmeta`: `pack_format` 15, no `supported_formats`, no overlays. So Minecraft 1.20.1 treats it as compatible and nothing goes into `incompatibleResourcePacks`. Modrinth lists no dependencies (all six versions).

| Kind | Files | Detail |
| --- | --- | --- |
| CEM models | 13 `.jem` | zombie, husk, drowned, drowned_outer, skeleton, stray, stray_outer, wither_skeleton, enderman, piglin, piglin_brute, warden, snow_golem. All "Made with Blockbench". |
| Textures | 24 PNG | zombie (zombie, zombie_e), husk, drowned (drowned, drowned_e, drowned_outer), skeleton, stray (stray, stray_e, stray_outer), wither_skeleton, enderman (enderman, enderman_e, enderman_eyes), piglin (piglin, piglin_e), piglin_brute (brute, brute_e), warden (warden, bioluminescent layer, heart, pulsating spots 1 and 2), snow_golem. 128x128 each, warden 256x256, outer layers 64x64 or 64x32. |
| Emissive | `optifine/emissive.properties` | `suffix.emissive=_e` (the same suffix as Iron Girl, which has the same bytes, and the Melody packs). |
| Sounds | 68 `.ogg` | zombie 19, husk 12, drowned 22 (13 land, 9 water), enderman 15. All mono (Vorbis header read: 68 of 68 one channel; 33 at 44.1 kHz, 33 at 48 kHz, 2 at 22.05 kHz). No `sounds.json`. |
| Not shipped | | no `.properties` for variants, no `.jpm`, no `optifine/random`, no `emf/`, no `etf/`, no lang, no data, no `.mcfunction`, no scripts. |

Mobs changed: zombie, husk, drowned, skeleton, stray, wither skeleton, enderman, piglin, piglin brute, warden, snow golem (11). Not changed: zombie villager, zombified piglin, creeper, spider, villagers, illagers, witch, iron golem, wandering trader.

Requirements: EMF (all 13 models; EMF needs ETF; both installed). Not Fresh Animations (it replaces FA's models, it does not extend them). Not ESF (section 3). No mod beyond EMF and ETF.

Model facts (Measured by reading `mmg_jem_summary.md`): each model has 7 to 13 top-level parts named like the vanilla ones (head, body, left_arm and so on) and 53 to 98 cubes (zombie 56, skeleton 64, enderman 68, drowned 69, warden 98). It has one animation block per model (read in `zombie.jem` and `snow_golem.jem`): the added sub-parts copy the vanilla part rotations (`left_arm2.rx = left_arm.rx`), so the mobs animate with vanilla poses and have none of Fresh Animations' custom animation. For comparison Fresh Animations' models of the same mobs have 7 to 18 cubes and 45 to 92 animation expressions. So the pack trades FA's animation cost for about five times the cubes; no frame time was measured (inference for the cost).

## 2. Overlap with the installed packs (Measured by reading, exact path, case-insensitive)

Totals: 16 shared paths with Fresh Animations (12 `.jem` and 4 textures; `data/overlap_mmg_vs_fresh-animations.txt`), 1 with Piglin-Chan (`piglin.png`), 0 with Fresh Maids, Iron Girl, Melody's Traders, Illagers, Villagers and Witches apart from `emissive.properties` (identical content), 0 sound paths with any pack.

| Mob | Pack that covers it now | After adding (above Piglin-Chan) | Mismatch or loss |
| --- | --- | --- | --- |
| zombie | Fresh Animations (`zombie.jem`, `zombie_animations.jpm`, `zombie.png` 64x64) | MMG model and texture | FA animation lost. FA's `head_zombie.jem` (64x64, no texture field) still draws zombie skulls with the shared `zombie.png`, now MMG's 128x128 atlas: wrong region on skull blocks (inference). |
| husk | Fresh Animations | MMG | FA animation lost. The jem names its own texture path (`textures/entity/husk/husk.png`, not the vanilla `zombie/husk.png`), so no mismatch. |
| drowned, stray, wither skeleton, snow golem | Fresh Animations | MMG | FA animation lost. Texture paths are non-vanilla (`drowned/`, `stray/`, `wither_skeleton/`, `snow_golem/`), so no mismatch. FA's `snow_golem.properties` (`models.1=1`, `nbt.1.Pumpkin=raw:1b`) stays, because MMG ships none; what EMF then does for a golem without a pumpkin was not determined. |
| skeleton | Fresh Animations (`skeleton.jem`, no `skeleton.png`) | MMG | MMG's `skeleton.png` is on the vanilla path (also used by skeleton skull blocks): 128x128 atlas on the vanilla skull model (inference). |
| enderman | Fresh Animations (`enderman.png`, `enderman_eyes.png` 64x32) | MMG (128x128, jem names the vanilla paths) | FA animation lost. Same paths as FA, so MMG must be above FA or MMG's jem would get FA's texture. |
| piglin | Piglin-Chan texture (`piglin/piglin.png` 64x64) on FA's `piglin.jem` | MMG | Piglin-Chan loses it. MMG's `piglin.png` has the same path as Piglin-Chan's and FA's: Piglin-Chan above MMG would put a 64x64 texture on MMG's 128x128 model (broken piglin). Piglin skull blocks (FA `head_piglin.jem`) get MMG's atlas (inference). |
| piglin brute | Piglin-Chan (`piglin/piglin_brute.png`) on FA's jem | MMG (jem names `textures/entity/piglin_brute/piglin_brute.png`) | Piglin-Chan loses it. |
| warden | none (FA has no warden model) | MMG alone | none. |
| zombified piglin, zombie villager | Piglin-Chan, Fresh Animations | unchanged | Zombie family mixes: female zombies, husks and drowned, male-voiced zombie villagers and vanilla-voiced zombified piglins. |

Position: above Fresh Animations (required), above Piglin-Chan (required). Against Iron Girl, Fresh Maids and the four Melody packs the order does not matter (no shared file). Suggested slot: directly after `file/Piglin-Chan.zip` and before `file/Melodys Cute Traders 1.0.0_pre-26.1.zip`, which keeps the girl packs above Fresh Animations and the Melody packs together under the language packs.

Installed pack that loses mobs: Fresh Animations loses its animated models of ten mobs (zombie, husk, drowned, skeleton, stray, wither skeleton, enderman, piglin, piglin brute, snow golem); Piglin-Chan keeps only the zombified piglin. FA's models for zombie villager, zombified piglin, horses and the rest stay.

## 3. Sounds (Measured by reading)

- All 68 files sit on vanilla paths and every one is played by a vanilla event (mapped against the 1.20.1 `sounds.json`, `data/mmg_sound_events.md`): `entity.zombie.{ambient,hurt,death,step,attack_wooden_door,break_wooden_door,attack_iron_door,converted_to_drowned}`, `entity.zombie_villager.step`, `entity.wither.break_block` (shares `woodbreak`), `entity.husk.{ambient,hurt,death,step}`, `entity.drowned.{ambient,hurt,death,ambient_water,hurt_water,death_water}`, `entity.enderman.{ambient,hurt,death,scream,stare}`. Not replaced: skeleton, stray, wither skeleton, piglins, warden, snow golem, zombie villager voice, drowned and husk conversion beyond what is listed, enderman teleport.
- ESF is not needed: no `sounds.json`, no `.properties` for sounds. Plain file replacement, the same as the other packs (the 2026-11-23 decision to leave ESF out stands).
- Other packs: no sound path is shared with Iron Girl (iron golem), the Witches or any other installed pack.
- Mods that reuse these vanilla files: Mowzie's Mobs lists `mob/zombie/metal1` to `metal3` in its `sounds.json`, so that mod's door-iron sound changes too. No other installed jar names `mob/zombie`, `mob/husk`, `mob/drowned` or `mob/endermen` (all 182 jars scanned at top level; nested jars not opened).
- Audio mods added 2026-12-01: AmbientSounds (ambience engine), Sound Physics Perfected and Audio Improvements (process every positional sound; the files are mono, so 3D attenuation and occlusion apply as for vanilla sounds; stereo files would not). No conflict by reading. Presence Footsteps [FORGE] 1.0.0: its default target selector is `ALL` and its locomotion map lists zombie, husk, drowned, enderman, piglin, piglin brute, skeleton, warden and zombie villager as BIPED, so it makes its own footsteps for these mobs. Whether it also silences the vanilla `entity.zombie.step` and `entity.husk.step` (the 10 step files MMG replaces) was not determined: the sound handler I read intercepts only four sound events. Expect the MMG steps to be masked or doubled (inference).
- Content of the sounds: not listened to (no audio tool). The page says the sounds come from a Planet Minecraft pack named "Voice for cute mob models (female mob voices)". File names are idle, hurt, death, step, scream, stare, convert. Whether any recording is suggestive is not checked.

## 4. Emissive eyes and other mods

- Emissive: the pack ships `_e` textures for six mobs (zombie, drowned, enderman, piglin, piglin brute, stray). With Flerovium these do not glow (Flerovium issue 56, still open on 2026-12-01, last update 2026-02-27, one comment). The base textures are not blank: the glow is decoration lost, not an invisible part (inference from the previews, which show red zombie eyes and violet enderman eyes). Enderman eyes (`enderman_eyes.png`) and the warden layers (`warden_bioluminescent_layer`, `warden_heart`, `warden_pulsating_spots`) are vanilla layers on vanilla render types, not ETF emission, so they should still draw (inference). Shipping the pack does not widen what the user accepted on 2026-11-23.
- Zombie Awareness 1.13.1: logic only (one blood texture, references to Zombie and Skeleton classes for AI). No overlap.
- Superb Warfare 0.8.9.2: no zombie or skeleton variants. Its only vanilla-mob textures are `assets/superbwarfare/textures/entity/{villager,zombie_villager}/profession/armory.png`, which MMG does not touch. TACZ 1.2.0-hotfix: no mobs. Simple Enemy 0.1.6 and Combined Arms 0.1.7: their units use `HumanoidModel` with their own textures (`pmc_unit`, `ru_unit`, `us_unit`), not the vanilla zombie texture. No overlap.
- Create 6.0.8: references to Zombie, Skeleton, EnderMan, SnowGolem classes for logic; no renderer, model or texture reuse found. No overlap.
- Spawn Animations: a data pack wrapped as a mod (functions only). No overlap.
- Mods that reuse a path MMG overwrites (Measured by reading the jars; the visual result is inference):
  - Twilight Forest 4.3.2508: `TFClientSetup` registers Rising Zombie, Loyal Zombie and Lich Minion with `TFBipedRenderer` and the vanilla `textures/entity/zombie/zombie.png`; `SnowGuardianRenderer` names the vanilla zombie texture too, and `SkullCandleTileEntityRenderer` names the zombie, skeleton, wither skeleton and piglin skull textures. With MMG, `zombie.png`, `skeleton.png` and `piglin.png` are 128x128 atlases laid out for MMG's models, so vanilla-UV models show scrambled colours. TF is a main-feature mod here.
  - Iron's Spells 'n Spellbooks 3.16.4: Summoned Zombie and Summoned Skeleton use an inner subclass of the vanilla `ZombieRenderer` and `SkeletonRenderer` (inherited vanilla texture, inference).
  - Simply Swords 1.70.2: Caelestis Hollow uses `zombie.png`; the Magiblade warden head visual uses `warden.png` and the bioluminescent layer.
  - Xaero's Minimap 26.6.0: names `enderman.png` and the snow golem and warden model classes (probably the entity radar icons; not read, minor).
  - Vanilla: skull blocks and worn heads (`skeleton.png`, `zombie.png`, `piglin.png`), the Giant.
  - Not affected: Cataclysm's Drowned Host (own texture `sea/drowned_host.png`), Vanilla Backport (its bundled packs cover its own new mobs), Mowzie's, Ice and Fire CE, Deeper and Darker (Warden class references are logic).
- A fix exists in principle (a derived pack with the jems and textures moved to non-vanilla paths), but it edits someone else's pack. Not built.
- Armor: the author says vanilla armor looks wrong on these models and recommends the "Minimal Armor" pack (Claimed). Zombies and skeletons carry armor from vanilla, L2Hostility and Improved Mobs, so armor clipping is likely (inference). Minimal Armor was not read.

## 5. Alternatives (Modrinth: 20 search terms, 1.20.1 facet; CurseForge: partial, through a proxy)

All Modrinth rows read from the zip (sha1 checked). Downloads are the Modrinth totals; CurseForge totals in brackets where found.

| Candidate | Latest 1.20.1 file | Downloads | Mobs | Needs | Fit |
| --- | --- | --- | --- | --- | --- |
| My Monster Girls 1.4.0 | 2025-09-18 | 151,470 (CurseForge: not found) | zombie, husk, drowned, skeleton, stray, wither skeleton, enderman, piglin, brute, warden, snow golem, plus 68 sounds | EMF, ETF | The candidate. Early-access label on the page, no release for 14 months. |
| (Pie's) Female Mobs 1.4 | 2026-11-26 | 1,891 (CF 5,278) | allay, creeper, skeleton, wither skeleton, enderman, zombie, snow golem; heads for creeper, skeleton, zombie; random variants (zombie 4) | EMF, ETF, Respackopts (needs Sinytra Connector on Forge; Connector was removed 2026-11-22) | "Fresh Animations addon" by its page, uses edited FA animations. No husk, drowned, piglin, warden, sounds. Its models sit in `cem/<mob>/<mob>.jem` subfolders, so only 6 textures share a path with MMG; which model EMF would take with both installed was not determined: pick one. Three weeks old, 1 author. |
| Human Player Mobs 4.8.5 | 2026-11-28 | 96,169 (CF 515,327, older) | nearly every mob, girl and boy variants, armor models, 2,180 files, 7.9 MB | OptiFine or EMF+ETF+NoPackCompatCheck; four-pack set with micro-packs from Mediafire; 1.20.1 needs "Old Version Fixers" | Not a drop-in for packwiz. Overlaps FA (17), Piglin-Chan, Melody packs. Author moves 26.1+ builds to Patreon. |
| Cute Mob Models: Resource Pack 1.0 | 2025-12-17 | 50,064 (CF 826,157) | every mob, "cute anime" (not girls only), 1,118 files | EMF, ETF | Overlaps FA (191), Melody's Villagers (67), Illagers (43) and Iron Girl: it would replace the packs already chosen. |
| Zombie Girls 1.4 (Pitonixrex, Iron Girl's author) | 2024-04-13 | 34,144 (CF 115,530, 2023-07-15) | zombie, husk, drowned, 53 sounds, same style as Iron Girl | EMF, ETF | Narrower; shares 58 paths with MMG (same sound files and jems); not updated for 2.5 years. |
| fem-zombies air 1.0a (redstonae) | 2025-11-24 | 3,405 | zombie, husk, drowned, 17 KB | EMF, ETF (required) | `pack_format` 3 (incompatible list needed); the pack MMG says it was inspired by. |
| Et Animus Et Anima: Zombie Edition 1.0 | 2026-05-22 | 284 (CF 372) | zombie, husk, texture variants only | ETF optional | `pack_format` 84 (incompatible list needed); no model, no sounds. |
| Kawaii Cute Mobs (Girls) | 2024-10-05 | 5,807 (CF 25,541) | blaze, chicken, cow, creeper, enderman, guardian, snow golem, squid, wolf; no zombie | none | `pack_format` 22; textures only; does not do the job. |
| Creeper Girl 1.3.1 (Pitonixrex) | 2026-01-15 | 61,656 | creeper | EMF, ETF | Different mob; could sit beside MMG (0 shared paths). Not asked for. |
| Pitonixrex series on CurseForge: Skeleton Girls, Pigirls (piglins), others | 2023 | 43,211, 43,533 | one mob each | EMF, ETF | Seen in the CurseForge listing only; zips not read; would cover the same mobs as MMG one by one. |
| No pack | n/a | n/a | none | none | Keeps Fresh Animations' animation for these mobs, Piglin-Chan's piglins and every mod texture intact. |

Fem Zombies+ (redstonae, Modrinth `fem-zombies-plus`, 13,037 downloads, updated 2025-12-13) lists 1.21 and newer only, so it is no 1.20.1 candidate; fem-zombies air is the same author's pack for older versions. Not read (listed by title only): Spider Monster Girls, Creeper Monster Girl, Wither Monster Girl (Modrinth, 2026-09-08, 582 to 1,569 downloads), (Pie's) Female Creeper and Female Enderman (separate Modrinth projects), CuteAnimeMobs (CurseForge, marked discontinued). Villager and doll-style packs were out of scope: the Melody packs already cover villagers.

Reading: on function (coverage plus sounds) MMG leads; on maintenance and compatibility with Fresh Animations Pie's is newer and explicitly built on FA, but covers fewer mobs, has no sounds and needs a Fabric-origin options mod. Downloads are not comparable across platforms (the projects have different histories). Every candidate that handles the zombie family overwrites the same shared texture paths, so the Twilight Forest and skull issue is not specific to MMG.

## 6. What the content is (Measured by reading, plus the author's own previews)

- It is a visual and audio resource pack: models, textures and sounds only; the page says it does not change mechanics, and the zip holds no data, functions, scripts or code (Measured).
- The models are stylised female humanoids on Blockbench models. The part names inside the `.jem` files include `Boobs`, `LeftBoob`, `RightBoob`, `Hips` and `Hair` variants (zombie, piglin, enderman, warden): the figures have a modelled bust and hips, hair, and on the enderman flowers; piglins have tusks; the warden has armor plates.
- In the author's gallery (I opened seven of the eight images: the pack preview, drowned, zombie, enderman, warden, piglin and an in-game shot; the husk appears in the preview and the in-game shot) every character is clothed: a shirt, shorts and boots (zombie), a jacket and a short bodysuit (drowned), a shirt and trousers (husk), a bodysuit with thigh-high socks (enderman), leather wraps (piglin), armor plates (warden). I saw nothing nude or explicit. I did not see renders of the skeleton, stray, wither skeleton, piglin brute or snow golem, and I looked at textures only as flat atlases. The Modrinth tags are "cursed", "entities", "vanilla-like", "16x", "audio".
- The sounds are unverified (section 3).

## 7. Future and source (Measured)

- Modrinth `my-monster-girls`: published 2025-03-28, 6 versions, all `release`, loader `minecraft`. Versions for 1.20.1: 1.1.0 (2025-04-10), 1.1.1 (05-07), 1.2.0 (05-25, adds warden), 1.3.0 (06-11, adds piglin and brute), 1.4.0 (09-18, adds snow golem). 1.0.0 (2025-03-28) is 1.21 only. Last release 439 days before today; one owner (`ozzyv_`), one project; no source repository, no issue tracker, no wiki, no Discord on the page; 151,470 downloads (1.4.0: 56,606; 1.0.0: 65,398), 461 followers. The page opens with "Early access" and lists no future plans. The file name is `MyMonsterGirls.zip` in every version, so `packwiz update` would not rename the file and the `resourcePacks` key would not go stale.
- CurseForge: no listing found (proxy search returned 0 for the name; the website returned a Cloudflare 403). Unconfirmed, so which platform is newer is unknown; Modrinth holds the 1.4.0 file.
- Direction: additions came every two to four weeks until 2025-09 and stopped; nothing since.

## 8. If the user adds it: first-launch steps (not done; the user has not approved anything)

1. `resourcepacks/my-monster-girls.pw.toml` from Modrinth (`packwiz modrinth add https://modrinth.com/resourcepack/my-monster-girls`); `side = "client"` (Modrinth: client required, server unsupported; check what packwiz wrote).
2. `config/defaultoptions/extra/options.txt`, key `resourcePacks`: insert `"file/MyMonsterGirls.zip"` right after `"file/Piglin-Chan.zip"`. Resulting tail: `...,"file/Iron Girl v2.0.zip","file/Piglin-Chan.zip","file/MyMonsterGirls.zip","file/Melodys Cute Traders 1.0.0_pre-26.1.zip",...`.
3. `incompatibleResourcePacks`: no change (`pack_format` 15).
4. No settings file, no config, no dependency. Existing instances keep their own `options.txt`: enable and reorder by hand.
5. Records afterwards: `.claude/refs/list.md`, `docs/modlist.md`, `.claude/refs/notes.md` (pack order rule: MMG above Piglin-Chan and Fresh Animations), `.claude/refs/settings.md` (the `resourcePacks` key), `.claude/refs/issues.md` (the unverified risks), `.claude/refs/comparisons/index.md`.

## 9. Open questions for the user

1. Twilight Forest zombies, skull blocks, summoned zombies and skeletons: accept scrambled textures (inference), or hold?
2. Accept that Fresh Animations' animation is lost for ten more mobs, and that Piglin-Chan keeps only the zombified piglin?
3. Is the content (female body shaping, the "cursed" tag, a skimpy piglin outfit) what the user wants in a shared pack? It affects the README text if the pack is distributed.
4. Add "Minimal Armor" (the author's advice) later? Not read.
5. Should zombie villagers and zombified piglins stay with their old look and voices next to female zombies?

## 10. What was not checked

The in-game result of everything above; EMF's handling of FA's `snow_golem.properties` under MMG's model; whether Presence Footsteps silences the vanilla step events; the audio content; the CurseForge listing; skeleton, stray, wither skeleton, brute and snow golem renders; nested jars in the 182 mod jars; mods not installed; Minimal Armor; frame-time cost; Pie's pack beyond its structure; Human Player Mobs beyond its page and overlap counts.

## Evidence

`00_scope.md`, `products.csv`, `measurements.csv`, `sources.md`, `coverage_report.md`, `gh_issues.md`, `data/` (file list, jem summary, sound mapping, overlap lists, mod-jar scan, Modrinth and CurseForge JSON), `scripts/` (nushell and shell scripts that produced them).
