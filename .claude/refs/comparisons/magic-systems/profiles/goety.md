# Profile: Goety (goety)

Topic: magic-systems. Candidate: Goety - The Dark Arts, Modrinth slug `goety`. Facts only, no ranking. Dates counted: 2026-12-02.

**Stopper: none found, but the load is not verified.** The jar's `META-INF/mods.toml` keeps two Gradle placeholders literal in its dependency ranges (`${forge_version_range}`, `${minecraft_version_range}`). The same placeholders are in the 2.5.60.6 build and in the installed Doggy Talents Next, so this is the author's long-standing pattern, not a 2.5.61 regression. Whether Forge 47.4.28 accepts them was not run (see section 10).

Evidence (outside the repository): `<work dir>/goety/` holds the jar (`dl/goety-2.5.61.1.jar`), the source clone (`src-goety/`), the Mixin scan (`mixins-goety.tsv`, `overlap.md`), the key scan (`installed-keys.tsv`, `installed-goety-mention.tsv`) and the API answers. The key scan script is copied to `.claude/refs/comparisons/magic-systems/scripts/keyscan.py`.

## 1. Identity

- Name: Goety - The Dark Arts (Modrinth title); `displayName` in `mods.toml` is "Goety". Kind: mod (Forge mod, MIT license). Measured.
- Slug: `goety`. Modrinth project id `4ZVIxU8x`, team `9EHo7RFZ`, created 2023-04-06 (Measured).
- Modrinth: https://modrinth.com/mod/goety (Measured).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/goety, id 586095 (Measured through api.cfwidget.com).
- Repository: https://github.com/Polarice3/Goety-2 (Measured: Modrinth `source_url`; `mods.toml` `displayURL`). Anonymous shallow clone worked. The GitHub API and `gh` refused this repository in this session (HTTP 403, "not enabled for this session"); the issue list was read from the public page (section 3).
- Official site: none found. The Modrinth description links the Discord, https://discord.gg/utQqkWUuDc, and Ko-fi and Patreon donation pages (Claimed).
- Wiki: https://goety.wiki.gg/wiki/Goety_Wiki, the `wiki_url` on Modrinth (Measured as a link; Claimed as the mod's wiki; not checked whether it is the author's own).
- Author: Polarice3 (`mods.toml` `authors`).

## 2. Release

- Newest 1.20.1 Forge file: version `2.5.61.1`, file `goety-2.5.61.1.jar`, Modrinth file `a2sxG7G0`, published 2026-12-01T04:45:18Z, release type `release`, size 102,064,744 bytes, sha1 `06c0faa06e76cd118f7560244234ee83613f5516`. The downloaded jar matches this sha1 (Measured). CurseForge file 9943040 carries the same name, uploaded 2026-12-01T04:44:05Z, type release (Measured, cfwidget).
- Loader on the listing: Modrinth tags the file `forge` and `neoforge`. The jar has `META-INF/mods.toml` (`modLoader="javafml"`, `loaderVersion="[47,)"`) and no `neoforge.mods.toml`, so it is a Forge-only jar (Measured by reading the jar entries).
- Dependencies in `mods.toml`: `forge` `${forge_version_range}`, `minecraft` `${minecraft_version_range}` (both mandatory, `side="BOTH"`), `curios` `[1.20-5.3.4,)` (mandatory, `side="BOTH"`). The placeholders stay literal in the jar. `gradle.properties` holds the values (`forge_version_range=[47,)`, `minecraft_version_range=[1.20,1.21)`), and `build.gradle` has no `expand` step for `mods.toml` (Measured by reading the source at 27aa9136). `version="${file.jarVersion}"` is the usual Forge placeholder and is filled at load.
- The same two placeholders are in `goety-2.5.60.6.jar` (Modrinth file `XIafvWQz`, downloaded and read) and in the installed `doggy-talents-next` (Measured by reading). Forge's parse of them was not run.
- Manifest: `Implementation-Version: 2.5.61.1`, `Implementation-Timestamp: 2026-12-01T15:37:56+11:00`, `MixinConfigs: goety.mixins.json`.
- Contents: 20,534 entries, 3,456 classes, no jar-in-jar, `META-INF/accesstransformer.cfg` (3 KB), `goety.mixins.json` (35 common Mixins and 12 client Mixins) and `goety.refmap.json` (Measured).
- Source commit of the jar: `mod_version=2.5.61.1` at `27aa9136` (2026-12-01 15:47 +11:00, "Fixed Skeleton Trampler Ritual issues.", the first item of the changelog). The next commit `e479bd27` changes two lines of `BlockFinder.java`; the jar's `BlockFinder` has no `atBottomCenterOf` call, so the jar is `27aa9136` (inference: the manifest time 15:37 is 10 minutes before that commit's time, and commit and build times can differ). The default-branch HEAD `2411ca32` (2026-12-02 10:33 +11:00, "Merge pull request #203") is later than the jar; behaviour below is read at `27aa9136`.
- Minecraft 1.20.1 and Forge 47.4.28 match the pack (the `mods.toml` range `[47,)` and the gradle value `[1.20,1.21)`).

## 3. Downloads and future

- Downloads (2026-12-02): Modrinth 7,314,075 total, 371 followers (Measured). CurseForge 6,308,660 total (cfwidget, Measured).
- Newest file: Modrinth 751 downloads for 2.5.61.1 (about one day old); CurseForge 1,003 for file 9943040 (Measured). For comparison, Modrinth 2.5.61.0 has 2,119 and 2.5.60.6 has 19,361.
- Builds for 1.20.1 on Forge on Modrinth: 205 files, all `release`, oldest 2023-10-31, newest 2026-12-01. In the last 30 days 7, in 90 days 17, in 365 days 82 (Measured by the Modrinth versions API).
- Last release: 2.5.61.1 (2026-12-01). Last commit on the default branch: `2411ca32`, 2026-12-02 10:33:05 +11:00 (Measured in the clone). Last commit of the jar: `27aa9136`, 2026-12-01 15:47 +11:00.
- Recent releases and their changelog (Claimed, Modrinth changelog text):
  - 2.5.61.1 (2026-12-01): Skeleton Trampler Ritual fixes; "Attempted to fix issues with Focuses after throwing the wand/staff it's reserved to"; Wildfire and Cursed Knight Armor remodeled; Ender Rugs added (creative only).
  - 2.5.61.0 (2026-11-29, "Reuploaded to fix a bug"): reworked focus and wand/staff interaction (a wand or staff now reserves a focus in the inventory instead of an internal slot); Prisoners mining fix; Grave Monstrosity head rotation fix.
  - 2.5.60.6 (2026-11-06, "hopefully the last Quick Update for a while"): Preacher crash after losing a Raid; pelvis for legged Liches.
  - 2.5.60.5 (2026-11-06, "Quick Update"): research scroll copy recipe; Grave Monstrosity animations; sealed blocks breakable by bosses.
  - 2.5.60.4 (2026-11-04): Nameless Set and Staff dye; Liches with legs; Cursed Plinth gives 3; Crusher Servants repair Imperial Guard shield; Soul Burn ends with Fire Resistance or Iron's Fireward Ring.
  - 2.5.60.3 (2026-11-03): servants on Cursed Plinths attacking Creepers; Zombie Ravager revival fix.
  - Reading: the focus and wand system changed in the last two builds, and 2.5.61.1 says its focus fix was an attempt. The stability of the newest build is not measured.
- Open issues (GitHub, 15 open; read from the public issues page with WebFetch, not the API; the page shows the open filter only, so closed issues are not listed; comment counts as the page shows them):
  - #186 "Structure gen changes 3.2.0 incompatible with structure layout optimizer causing worldgen freeze" (label 1.21.1, opened 2026-10-03, 1 comment). The pack has Structure Layout Optimizer 1.0.12.
  - #173 "Performance issue for mob processing of Goety" (label 1.21.1, 2026-08-29).
  - #168 "Brews in brew bags become infinite" (label 1.21.1, 2026-08-20).
  - #184 "Telekinesis Blacklist not working" (1.21.1, 2026-09-23).
  - #200 crash with A Reliquified Artifacts' power glove on a wildfire (1.21.1, 2026-11-20); #201 soul_taking tag items give no souls on strike (1.21.1, 2026-11-22); #202 crash on startup with Mob AI Tweaks (1.21.1, 2026-11-25; Mob AI Tweaks is Fabric-only and not installed, per `.claude/refs/notes.md`).
  - #192 "Neoforge not loading" (1.21.1, 2 comments, 2026-10-17); #191 "Cant mount Cerberus" (1.21.1, 2 comments, 2026-10-17); #176 "Weird Blighted Shack behavior" (NeoForge 1.21.1, 2026-09-03).
  - Enhancements: #188 upgradable evoker servants (2026-10-11); #178 mini boss bars mob config (2026-09-06); #151 Soul Energy meter GUI scaling (2026-06-21); #73 Immersive Melodies compatibility (2025-04-04, 1 comment); #30 Night Beacon beam visible from any distance (2023-11-23, 1 comment).
  - Reading: most open issues carry the 1.21.1 label, and none carries a 1.20.1 label. The repository also serves the 1.21.1 line (inference from the labels and the Modrinth `game_versions`, which list 1.16.5, 1.19.2, 1.20.1 and 1.21.1).
- Direction stated by the author: the Modrinth description says Goety "aims to enhance the Minecraft experience by adding a ton of new features" (Claimed). The Modrinth body credits another maintainer for the 1.21.1 version (Claimed). No roadmap was found.
- Modrinth categories: `equipment`, `magic`, `mobs` (primary); `adventure`, `utility`, `worldgen` (Measured).

## 4. Function

What it is for (Claimed: Modrinth and `mods.toml` descriptions, "a magic system", "a bunch of new Mobs that can help or hinder players"). What the code does (Measured by reading the source at `27aa9136` and the jar):

- Soul Energy: a per-player store (`SEImp`, `SEHelper`). Kills give it when the killer is a player, or a servant only with `ServantsAlwaysGiveSE` or a Dark Robe, Undead set, Black Iron or Dark armor set, or a Raider servant (`SoulEnergyEvents.onLivingDeathEvent`). The cap is `maxSouls` 10,000 by default; the Arca cap is `maxArcaSouls` 100,000.
- Foci, wands, staffs, bags: focus items (Soul Bolt, Soul Light, Soul Heal and others), Dark Wand, focus bag and pack, radial menus for foci and brews (`ModKeybindings`, `FocusRadialMenuScreen`, `BrewRadialMenuScreen`).
- Servants (`IOwned` entities): summon spells with a per-player cap for each kind. `SpellConfig` holds 39 `*Limit` settings, defaults 2 to 32 (for example `vexLimit` 8, "Number of Vex Servants that an individual player can have in total"; zombie, skeleton and spider 32 each; `monstrosityPlayerLimit` 2 and `monstrosityGlobalLimit` 6). Revival items for servants have a 90 s cooldown (`reviveSecondsCool`); Ominous Idols revive Illager Servants for 500 Soul Energy, up to 16 registered (`MainConfig`).
- Mobs: 316 lines declare a `RegistryObject<EntityType>` in `ModEntityType.java` (a count of declarations; not each one checked for registration). Named in the lang file: Wight, Necromancer, Frayed, Grave Monstrosity, Brood Mother, Cryologer (Rattled and others are in the source).
- Bosses: Apostle, Vizier and Ender Keeper (`common/entities/boss`), Skull Lord, Heresiarch, Crone and Wildfire (lang names). Boss bars through `ModServerBossInfo`. `bossInvulnerabilityTime` 15 (`MobsConfig`). Pithos and Crystal Ball can respawn their bosses with a respawn item (`pithosRespawn`, `crystalBallRespawn`, both true).
- Lichdom: the Potion of Transformation (`UndeathPotionItem`) sets lichdom. Lich mode is toggled by a key (see section 5). Liches resist some damage types (`LICH_IMMUNE` is cancelled, freeze damage halved); the magic resistance `lichMagicResist` is off by default.
- Illager assault: with `illagerAssault` on (default true), illagers spawn by the player's Soul Energy (config comment), every 12,000 ticks with chance 5, threshold 2,500, limit 30,000 (`MobsConfig`).
- Raids: 18 extra raid types default on (armored Ravager and Trampler, Piker, Ripper, Crusher, Storm Caster, Cryologer, Preacher, Conquillager, Inquillager, Envioker, Sorcerer, Minister, Warlock, Maverick, Reprobate, Heretic); 2 default off (hostile Redstone Golem and Monstrosity). Shrieking Obelisks stop raids and patrols (`ShriekObeliskRaid`, `ShriekObeliskPatrol`, both on). `RaidMixin` checks the obelisk every 20 game ticks.
- Structures and worldgen: 16 structure sets (`random_spread`; the smallest spacing is 32 chunks for Graveyard, Mangrove Tower, Secluded Igloo; Buried Ritual 34, Ruined Monastery 40, Black Assembly 60), 279 template entries under `data/goety/structures` (NBT). Five biome modifiers: four features (corpse blossom, jade ore, pine tree, windswept tree) and `mob_spawns` (a custom type `goety:mob_spawns`). One structure modifier (`mob_structure_spawns.json`). No dimension: the jar has no dimension or dimension-type file (Measured).
- Client: six custom core shaders (`charge_aura`, `dither_smoke`, `enchant_beam`, `enchant_swirl`, `hole`, `soul_particle`) registered with `RegisterShadersEvent` (`init/ModShaders.java`). A lightning overlay drawn after the model-view matrix in `LevelRenderer.renderLevel` (`LevelRendererMixin`).
- Guide: a Patchouli book (the Black Book), gated by `PatchouliLoaded` (`ModEvents.java:441`, `ModCreativeTab.java:34`). Patchouli Integration (multiblock matchers) is in `compat/patchouli`.
- Optional integrations (guards by enum, Measured): Iron's Spells (`IronLoaded`, 9 sites: robes, Necro garbs and `LichEvents`), Botania, Cataclysm, Jade, JEI, Curios, Patchouli (installed); Serene Seasons, Vampirism, Minecolonies, Domestication Innovation (not installed).
- Other mods' data that name Goety: L2 Complements (installed) has a mob-effect tag entry `goety:summon_down` in `data/l2complements/tags/mob_effect/skill_effect.json` (Measured by reading the jar).

What it does not do or cannot do (Measured by reading): no dimension; no GeckoLib, SmartBrainLib, Lodestone or other library code (0 references in the source and the jar's package list); no change to `keepInventory` (no `RULE_KEEPINVENTORY` reference); the Lich death handler only plays effects (`LichEvents.onLivingDeathEvent`), so Lich mode alone does not stop death. Items on a normal death are not changed by Goety (inference: no code found that keeps or moves them).

Where the description and the source disagree:
- Modrinth lists `forge` and `neoforge` for the file; the jar is Forge-only (section 2).
- Modrinth lists Patchouli as required. `mods.toml` does not declare it, and the code guards every use.
- `mods.toml` keeps the Gradle placeholders, not the values in `gradle.properties`.
- The changelog says the focus fix was an attempt (2.5.61.1).

Category: equipment, magic, mobs (Modrinth).

## 5. Defaults

- Magic is not behind a switch that was checked; its features are on by default (defaults read from `MainConfig`, `MobsConfig` and `SpellConfig`, Measured by reading). The pack ships no Goety config: `config/`, `defaultconfigs/` and `.claude/refs/settings.md` hold no Goety file or entry (Measured by grep). The defaults apply.
- Totem of Souls: `totemUndying` true. A lethal hit on a player is cancelled when a Totem of Souls with a full soul count (`MAX_SOULS`, which is `maxSouls`, 10,000) sits in a curio, hotbar or off-hand slot. The player goes to 1 HP with regeneration 900 ticks, absorption 100 ticks, fire resistance 800 ticks, the souls reset to 0 (`ITotem.UndyingEffect`, `SoulEnergyEvents` around lines 400 to 420; Measured by reading). For mobs, a Totem in hand revives them (`SoulEnergyEvents` line 316 onward; not read in full).
- Arca: `arcaUndying` true and `arcaLichUndying` true. With an Arca block set and Soul Energy active, a lethal hit is cancelled and `maxSouls` (10,000) is removed from the player's Soul Energy. The branch for a non-Lich player was not traced in full (`SoulEnergyEvents` lines 345 to 372; Measured by reading, partly).
- Illagers can steal Totems of Souls and Totems of Undying: `IllagerSteal` true (`MobsConfig` line 973).
- Summon caps per player: vex 8, zombie 32, skeleton 32, spider 32 (`SpellConfig`).
- Natural spawns on: wights every 24,000 ticks with chance 10; web and icy spider weight 40, count 4; frayed and rattled weight 80, count 4; necromancer weight 1 (`MobsConfig`).
- Servants harming their owner's allies: `servantsHarmEffectApply` false. `goodwillFullAlly` false.
- Lich: `lichEnable` true, `lichNightVision` true, `lichMagicResist` false, `lichPowerfulHostile` true.

Default key bindings (Measured: read from the jar's `init/ModKeybindings` bytecode with `javap -c`; the parser output matches the source; 15 mappings, 14 keys). The rule is `.claude/refs/notes.md:11`: no function key except F5; no number key; R only for the TaCZ and Superb Warfare reload and for keys that cannot coincide with a reload; Z, X, C, V, G, B, Tab and left Alt only for keys limited to an item, a ride or a screen.

| Mapping (name) | Key | Handler (server or client, source) | Limit | Rule |
|---|---|---|---|---|
| `key.goety.focusCircle` | X (88) | client opens the focus radial menu when no screen is open (`ClientEvents` 1338 to 1351) | held-item condition not read | open |
| `key.goety.bag` | C (67) | `CBagKeyPacket`: `TotemFinder.findBag` (the bag item) | item | conforms |
| `key.goety.witch.robe` | V (86) | `CWitchRobePacket`: curio `WitchRobeItem` | item | conforms |
| `key.goety.ceaseFire` | B (66) | `CStopAttackPacket`: any servant of the player within 32 blocks | none | does not conform |
| `key.goety.lich.magnet` | R (82) | `CMagnetPacket`: `LichdomHelper.isLich` | Lich state | does not conform (inference: a Lich can hold a gun) |
| `key.goety.lich.nightVision` | M (77) | `CSetLichNightVisionMode`: Lich | Lich state | M not restricted, allowed |
| `key.goety.witch.extractPotions` | G (71) | `CExtractPotionKeyPacket`: curio `WitchRobeItem` | item | conforms |
| `key.goety.witch.brewBag` | H (72) | `CBrewBagKeyPacket` (not read) | not read | H not restricted, allowed |
| `key.goety.witch.brewCircle` | J (74) | client brew radial menu | not read | J not restricted, allowed |
| `key.goety.mount.roar` | R (82) | `CRavagerRoarPacket`: riding an `IRavager` | ride | does not conform (inference: a rider can hold a gun, so the roar can coincide with a reload) |
| `key.goety.mount.freeRoam` | H (72) | `CAutoRideablePacket` (not read) | not read | H not restricted, allowed |
| `key.goety.lich.lichForm` | N (78) | `CSetLichMode`: Lich | Lich state | N not restricted, allowed |
| `key.goety.lich.laugh` | K (75) | client: Lich in Lich mode | Lich state | K not restricted, allowed |
| `key.goety.activate_curio` | G (71) | `CActivateCurioKeyPacket`: curio `IActivatable` | item | conforms |
| `key.goety.dismiss` | KP_DECIMAL (330) | `CDismissServantsPacket`: the player's servants | none (keypad) | keypad left to the mod, allowed |

- Duplicates inside Goety: G holds `extractPotions` and `activate_curio`, H holds `brewBag` and `mount.freeRoam`, R holds `lich.magnet` and `mount.roar`. `ClientEvents` checks each mapping with its own `if ... isDown()`, so one press sends both packets (Measured by reading).
- Verdict on the rule: B and R do not conform. X is open (its held-item condition was not read). C, V and G conform. H, J, K, M, N and the keypad key are not restricted letters.
- Not shipped: Goety's keys have no line in `keybindings.txt` or `extra/options.txt` (Measured). The pack unbinds 45 installed defaults in `keybindings.txt`, which are the ones listed as unbound below.

## 6. Dependencies and side

- Side: `both`. Modrinth lists `client_side` and `server_side` as `required`. The jar has no `clientSideOnly`, it has 12 client Mixins and client render code, and its server code is shared (Measured).
- Required mods (Modrinth dependency list, checked against `mods.toml`):
  - Curios API (`curios`): mandatory in `mods.toml` with `[1.20-5.3.4,)`; Modrinth lists it required. Installed: `curios-forge-5.14.1+1.20.1` (exactly 5.14.1, the pack's pin in `.claude/refs/notes.md:123`). In range. Goety needs nothing newer, and the 5.14.1 pin stays.
  - Patchouli: Modrinth lists it required. Not declared in `mods.toml`; every use is guarded by `PatchouliLoaded`, and the Black Book needs it. Installed: `Patchouli-1.20.1-85-FORGE`. No range to check.
  - Forge `[47,)` (placeholder; gradle value `[47,)`): installed Forge 47.4.28, in range.
  - Minecraft `[1.20,1.21)` (placeholder; gradle value): installed 1.20.1, in range.
- GeckoLib: not a dependency (no declaration, no reference). The GeckoLib pin at 4.8.4 (`.claude/refs/notes.md:134`) does not constrain Goety.
- SmartBrainLib, Lodestone, Malum, Lionfish and Citadel: no reference (Measured by grep).
- Recommended, not required: JEI ("Highly recommend using JEI", Claimed). Installed JEI 15.56.0.205 (pinned); Goety guards its JEI integration (`JeiLoaded`).
- No jar-in-jar, so no bundled libraries.

## 7. Conflicts with the installed mods

Same function, and options the installed mods already ship:
- Iron's Spells 'n Spellbooks 3.16.4 (installed): spells and summons. Summon kinds that match Goety's: Vex (Iron's `SummonVexSpell` makes `SummonedVex`; Goety has a vex cap of 8) and undead (Iron's `RaiseDeadSpell` makes a `SummonedSkeleton` 30% of the time and otherwise a `SummonedZombie`; Goety has zombie and skeleton servants). Iron's also has polar bear, horse, swords and ender chest summons (no Goety counterpart by name). Goety's code checks Iron's loaded state in 9 places (robes and garbs, `LichEvents`), so the two were built to coexist (inference from the guards). Iron's keys (`KeyMappings.java`): spell wheel R, spellbook cast V, spell bar modifier left Alt; the pack unbinds all three (`keybindings.txt`).
- Botania 456: mana, no overlapping magic kind read. Touhou Little Maid Spell: no overlap read.
- Boss mods: L_Ender's Cataclysm 3.31 (installed) and Mowzie's Mobs 1.8.2 (installed). Entity names from their lang files: Cataclysm has Ender Guardian, Coralssus, Ceraunus, Aptrgangr and others; Mowzie's has Frostmaw, Ferrous Wroughtnaut, Umvuthi, Umvuthana and others. No name is shared with Goety's bosses (Apostle, Vizier, Ender Keeper, Skull Lord, Heresiarch, Crone, Wildfire). Whether a boss from one mod spawns or fights beside another was not checked.
- Difficulty mods (`.claude/refs/notes.md` lines 158 to 184): L2 Hostility 2.5.19, L2 Library, L2 Complements, Improved Mobs, Clanging Howl, Zombie Awareness (enhanced mobs), Simple Enemy (installed). Whether L2 Hostility's levels and traits apply to Goety's mobs was not read. Inference: Goety's mobs are Monster entities, so the scaling mods probably apply to them.
- Death handling installed: PlayerRevive 2.0.31 (revives a bleeding player) and GraveStone Mod 1.0.35 (grave on death). Goety's Totem of Souls and Arca cancel a lethal hit, so no death event follows for that hit. The interplay with PlayerRevive and GraveStone was not tested (inference).
- Sophisticated Backpacks (installed): keys B (open) and C (inventory interaction) according to `.claude/refs/notes.md` (read 2026-12-01). The key scan could not resolve its mappings (below).
- Curios 5.14.1 (installed): Goety's Totems of Souls, Witch Robes and Brew bags sit in curio slots (`CuriosFinder`).

Mixins (Measured by `mixin_scan.py` and `mixin_overlap.py`, against `<work dir>/installed-mixins.tsv`):
- The Goety jar: 130 rows (47 CLASS, 60 Inject, 7 ModifyVariable, 11 Accessor, 5 Invoker). No Redirect, no ModifyConstant, no Overwrite.
- Installed index: 147 jars with Mixins (10,992 rows; 188 installed jars, 41 without Mixins).
- Result: 123 same-method pairs, hard-conflict candidates 0. Hard conflicts: none (0 jars named).
- By hand, for the classes Goety's feature depends on:
  - `ServerLevel.tickNonPassenger`: Goety's ENCHANTED effect makes a mob tick a second time (`ServerLevelMixin`, a `FIELD` hook on the write of `Entity.tickCount`). The Enchanter (`IEnchanter`) gives the effect for 30 ticks to mobs within 20 blocks while it enchants. Immersive Optimization 0.2.0 (installed) hooks the method at HEAD and cancels it when `TickScheduler.shouldTick(entity)` is false (read from its bytecode). On a tick it skips, Goety's second tick does not run (inference from the bytecode order; not run).
  - `LivingEntity.canAttack` (HEAD, cancellable): Goety cancels an undead or Lich-neutral mob's attack on a Lich when `LichUndeadFriends` (config key `lichUndeadFriendly`, default true) is on (`LivingEntityMixin`). L_Ender's Cataclysm and Wither Reincarnated inject here too; their bodies were not read, so the order of cancels is unknown (inference).
  - `LivingEntity.addEffect` (HEAD, cancellable): Goety cancels a harmful effect from an owned servant on its allies when `servantsHarmEffectApply` is false (the default). L_Ender's Cataclysm also injects at HEAD (body not read).
  - `Entity.isAlliedTo` (HEAD): Goety makes Goodwill grimoire members allies when `goodwillFullAlly` is on (default off) and cancels owner attacks (`OwnerAttackCancel`, default not read). Iron's Spells, Doggy Talents Next and Wither Reincarnated also inject here (bodies not read).
  - `LevelRenderer.renderLevel`: Goety draws its lightning overlay after `RenderSystem.applyModelViewMatrix` (INVOKE, AFTER). Botania and Superb Warfare hook that same call with an Inject. Chloride, Flerovium and Oculus `@Redirect` other calls in this method (the scan found no same-call Redirect). Shader packs were not run.
  - `StructureTemplate.placeInWorld` (HEAD): Goety's hook only changes Goety's own structures tagged with the waterlogging-stop processor (read). Structure Layout Optimizer 1.0.12 redirects another call inside the method (scan); L_Ender's Cataclysm injects here too. Not hard.
  - `Raid.tick` (HEAD, every tick, with the 20-tick obelisk check): Harium (installed) injects here too. Not hard.
  - `ItemEntity.hurt` (HEAD): AE2, L2 Complements and L_Ender's Cataclysm inject here too (not read).
- Hard conflicts: none. The Mixin scan cannot see behaviour, registries or world generation.

Keys (Measured by `keyscan.py` over the 188 installed jars: 54 jars with `KeyMapping`, 179 mappings, 52 with a computed key code that the scan could not read, 6 mouse; then cross-checked with `config/defaultoptions/keybindings.txt`, which unbinds 45 names):
- X: still bound to Ice and Fire CE `dragon_down` and L_Ender's Cataclysm `cataclysm.ability`. The pack unbinds one more X mapping (Touhou Little Maid `stt_chat`).
- C: still bound to L_Ender's Cataclysm `helmet_ability` and Touhou Little Maid `dismount`. ParCool's crawl moved to Tab in the pack, so it is not on C. Sophisticated Backpacks' C (from `.claude/refs/notes.md`) is not counted.
- V: still bound to L_Ender's Cataclysm `boots_ability`, Aether `invisibility_toggle`, Deeper and Darker `transmit`, Maid Useful Tasks `switch_vehicle_control`, and TaCZ `melee` and `zoom`.
- B: still bound to Deeper and Darker `boost`. Sophisticated Backpacks' B (from `.claude/refs/notes.md`) is not counted.
- G: still bound to GuideME `guide`, Ice and Fire `dragon_strike`, SimplyTooltips `cycle_tab`, TaCZ-SEWV `open_tdt` and TaCZ `fire_select`. Curios `open` is unbound by the pack.
- H: still bound to SimplyTooltips `capture_gif` and TaCZ `inspect`.
- R: still bound to Ice and Fire `dragon_fireAttack`, Punchy `tuning.reset`, Small Ships `ship_sail`, and TaCZ `reload` and `unload`. Mine Menu, Oculus reload and three ParCool keys are unbound by the pack.
- K: still bound to Oculus `toggleShaders`.
- M: still bound to Xaero's World Map `open_map`.
- N: still bound to TaCZ-SEWV `wheel_select_none`.
- J and KP_DECIMAL: no live installed default.
- Iron's Spells' own keys (R, V, left Alt) are unbound by the pack.

## 8. Issues

- Compatibility: #186 (structure generation changes and Structure Layout Optimizer, worldgen freeze; labelled 1.21.1; the installed Structure Layout Optimizer is 1.0.12; not tested). #192 (NeoForge not loading; 1.21.1).
- Conflicting: #200 (a crash with another mod's glove on a wildfire; 1.21.1; that mod is not installed). #184 (Telekinesis blacklist; 1.21.1).
- Bugs: #201 (soul_taking tag, 1.21.1), #168 (infinite brews, 1.21.1), #176 (Blighted Shack behaviour, NeoForge 1.21.1), #191 (cannot mount Cerberus, 1.21.1), #202 (startup crash with Mob AI Tweaks, not installed).
- Heavy: #173 (performance for mob processing; labelled 1.21.1; no detail in the title, not reproduced).
- Complicated: #151 and #188 (enhancements; GUI and servant behaviour).
- Game balance: #168 (infinite brews duplicate items; the balance effect is inferred from the title).
- Reviews: Modrinth reviews and CurseForge comments were not read.
- None of the open issues carries a 1.20.1 label.

## 9. Checks

Func ✓ (jar and source at `27aa9136`) · Future ~ (changelog and the public issue page through WebFetch; no roadmap; the GitHub API refused) · DL ✓ MR+CF (2026-12-02) · Build ~ (`mods.toml` and the Mixin config read; the jar was not run; two literal placeholders unverified) · Conf ✓ (147 installed jars with Mixins scanned, 0 hard conflicts; key defaults from 54 jars with `KeyMapping`, 52 mappings unresolved)

## 10. Not checked

- Not run: no game launch, no Forge load of this jar (the placeholders in `mods.toml` are unverified), no dedicated server start, no shader pack, no Distant Horizons.
- GitHub: the API and `gh` refused this repository in this session (403). The issue list is the public page through WebFetch (a summary by a model, numbers not cross-checked); closed issues are not listed.
- Source read at `27aa9136`. HEAD `2411ca32` and the later commit `e479bd27` (a two-line `BlockFinder` fix) are not read for behaviour.
- Keys: 52 installed mappings with computed key codes are unresolved (Sophisticated Backpacks 8, Terramity 7, Punchy Moves 6, Sophisticated Core 3, and others). Nested jars were not opened. Goety's `CBrewBagKeyPacket`, `CAutoRideablePacket` and the held-item condition of X were not read.
- Mixin bodies: only those listed above were read. The bodies of L_Ender's Cataclysm, Wither Reincarnated, Harium, Iron's Spells, AE2, L2 Complements and Doggy Talents Next were not read.
- Runtime cost: the 360 `getEntitiesOfClass` and `getEntities` call sites were not measured for frequency. Large scans (256-block boxes in `Apostle` and `RaiderServant.getRaidVillagers`, 100-block in `SkullLord.stopAttackersFromAttacking`) were located but not timed or checked for every-tick use. The Enchanter's cost was not measured.
- L2 Hostility's effect on Goety's mobs was not read. PlayerRevive, GraveStone and the Totem save were not tested together.
- Oculus, Embeddium and Distant Horizons: the custom core shaders and the lightning overlay were not tested. The Distant Horizons worldgen note in `.claude/refs/issues.md:205` is not re-checked against Goety's 16 structure sets.
- Structure Layout Optimizer and issue #186: not tested.
- Config defaults are read from source; a running instance's values were not read.
- Modrinth reviews and CurseForge comments were not read.
