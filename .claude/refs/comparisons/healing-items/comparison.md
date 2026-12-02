# Healing items: Medical Remedies, Bandagez, ShineaL's Bandages, and no mod

Date: 2026-12-02. Pack: ohm (Minecraft 1.20.1, Forge 47.4.28). Question from the user (Japanese): how much can a healing-item mod enhance, and what kind of enhancement is it? The user wants new or stronger healing items.

Installed reference: the 188 jars of `mods/` on dev (index in the work directory `installed/` and `installed-mixins.tsv`, 147 jars with Mixins). The seven mods of the open branch `add/model-gap-fix-better-fps` (Model Gap Fix, Better FPS - Render Distance, Cupboard, Occultism, Modonomicon, SmartBrainLib, Goety) are not in the index and were not checked.

Evidence labels: **Measured** (a count, date, hash or download number), **Measured by reading** (source, bytecode, config or recipe read from the jar or the repository), **Claimed** (author text, wiki, listing, in-game text), **inference** (reasoned from the above, not run). Nothing was run in the game.

Data: `data/items.tsv` (every item row with its source), `data/candidate_mixins.tsv`, `data/overlap_candidates.md`, `data/similar_mixins.tsv`, `data/overlap_similar.md`.

## What it does and how much

Short answer:

- **Medical Remedies** (the strongest enhancement): about 27 items, containers included. Instant heals of 4 to 20 HP (2 to 10 hearts), applied when the use ends (the use takes 0.5 to 13.5 s). The largest are the Medkit (20 HP, then Regeneration I for 45 s) and the First Aid Kit (16 HP). Pills, medicines and syringes add Regeneration, Absorption, Resistance or Speed for 30 to 120 s, or remove bad effects. No injury system, no side effects in the items. The medkit, first aid kit and medical bag need Morphine, which only the brewing stand makes (measured by reading the brewing code; not brewed in game).
- **Bandagez** (a small enhancement plus an injury system): the healing bandages heal only through Regeneration: 2, 4 or 8 HP over 5 s, for a 2, 3.5 or 5 s use. The other bandages only remove an effect. It adds Bleeding (0.8 HP every 3 s, 0.27 HP/s, until treated) and Fractures (arm: -40 % melee damage; leg: slower).
- **ShineaL's Bandages** (dev build, numbers partly inferred): three bandages, a shared 150-tick (7.5 s) cooldown. Tier II gives Regeneration II for 10 s (8 HP, inferred). Tier III gives Regeneration plus +10 HP (inferred). Bleeding starts with a 1-in-20 roll on 44 damage types and lasts 10 s; its strength could not be resolved (see Bleeding below).
- **No mod**: the vanilla golden apple (4 HP) and the potions of healing (4 or 8 HP). The installed mods already heal: Terramity's The Pill (Regeneration II for 20 s, about 16 HP, with Absorption II; cooldown 60 s), L2Hostility's Ring of Healing (a percent of max health per second; the percent was not read), Iron's Spells Heal and Greater Heal, Aether's Healing Stone and Regeneration Stone, and Superb Warfare's Heal Clip. The Heal Clip, the Ring and the spells were not read for amounts.

How it compares with the pack's natural regeneration: vanilla natural regeneration heals 1 HP every 80 ticks (4 s) at hunger 18 or more, or with saturation above 0, and costs 6 exhaustion per HP (Claimed, minecraft.wiki Hunger). That is 0.25 HP/s. The pack ships no gamerule or option that changes it (`.claude/refs/settings.md` Vanilla section; no `naturalRegeneration` anywhere in `config/`, `defaultconfigs/` or `config/defaultoptions/`). The item heals are instant or add to it: they do not replace natural regeneration, and the Regeneration effects add to it. A Medkit's 20 HP is 80 s of natural regeneration; a Small Bandage's 2 HP is 8 s.

Scale against the hardcore fights (Claimed, minecraft.wiki Zombie): a zombie hits for 2.5 HP on Easy, 3 HP on Normal, 4.5 HP on Hard. The wiki excerpt gives no attack interval, so the example below assumes one hit per second (an assumption, not measured):

| Item | Use time | HP gained at the end of the use | Net during the use if a zombie hits once per second |
| --- | --- | --- | --- |
| Medkit (Medical Remedies) | 5 s | 20 | +5 |
| First Aid Kit (Medical Remedies) | 5 s | 16 | +1 |
| Bandages (Medical Remedies) | 1.5 s | 12 | +7.5 |
| Stimpack (Medical Remedies) | 1 s | 8 | +5 |
| Band-Aid (Medical Remedies) | 0.5 s | 4 | +2.5 |
| Large Bandage (Bandagez) | 5 s | 0 (8 HP come over the next 5 s) | -15 during the use; 8 HP after |
| Bandage Tier II (Shineal's, inferred) | 2 s | 0 (8 HP over 10 s after) | -6 during the use; 8 HP after |

So against a zombie in contact the Medical Remedies items are the only ones that give a net gain in the first seconds; the healing bandages of Bandagez and Shineal's must be used out of contact. At the pack's scaled mob damage (Improved Mobs and L2Hostility raise it; the factor was not computed, see `.claude/refs/issues.md` "Stacking") the margin is smaller.

### Medical Remedies 1.3.0.0 (items)

Source: `ModItems.java`, `FirstAidItem.java` (the heal is `targetEntity.heal(healAmount)` when the use ends; a use can be cancelled by releasing the button; cooldown and use-time defaults are 100 and 20 ticks), `DrinkableMedicineItem.java`, `ModFoods.java`, recipes in `data/marbledsfirstaid/recipes/`, brewing in `MarbledsFirstAid.java`. All read from the 1.20.1 master source and checked against the jar (`MarbledsFirstAid.class` has no `registerConfig` call; the source matches the jar on this point).

| Item | Heal (HP) | Over time | Use / cooldown (ticks) | Uses or stack | Other effects | Obtained |
| --- | --- | --- | --- | --- | --- | --- |
| Medkit | 20 | Regeneration I, 900 ticks (about 18 HP) | 100 / 400 | 4 uses | none | 4 leather, 2 bandages, 1 Morphine, 2 Band-Aid |
| First Aid Kit | 16 | none | 100 / 400 | 2 uses | none | 2 Band-Aid, 1 Morphine, 1 leather |
| Medical Bag | 8 | Regeneration I, 2400 ticks (about 48 HP over 120 s) | 270 / 240 | 32 uses | none | 4 leather, 4 bandages, 1 Morphine |
| Bandages | 12 | none | 30 / 100 | stack 8 | none | 4 white wool, 2 cloth (cloth = 2 string) |
| Band-Aid | 4 | none | 10 / 40 | stack 8 | none | 2 cloth, 1 white wool |
| Band-Aid Box | 4 | none | 10 / 30 | 9 uses | none | 9 Band-Aid |
| Splint | 4 | Speed I, 1200 ticks | 30 / 270 | 2 uses | removes Slowness | 2 stick, 2 cloth |
| Stimpack | 8 | Resistance I, 1200 ticks | 20 / 150 | stack 1 | returns a syringe | awkward syringe + glowstone dust (brewing) |
| Morphine Syringe | 0 | Regeneration I, 2400 ticks (about 48 HP) and Speed I | 20 / 150 | stack 1 | - | awkward syringe + fermented spider eye (brewing) |
| Adrenaline Syringe | 0 | none | 20 / 150 | stack 1 | Speed I, Resistance I, Strength I, 2400 ticks each | awkward syringe + rabbit foot (brewing) |
| Pain Pills | 0 | Regeneration I, 1200 ticks (about 24 HP) and Absorption I (4 HP) | 20 / 100 | 5 uses | returns the pill bottle | fermented spider eye + pill bottle |
| Panacea Pills | 10 | Regeneration I, 1200 ticks (about 24 HP) | 20 / 100 | 5 uses | - | golden apple, milk bucket, redstone, pill bottle |
| Vitamin Pills | 0 | none | 20 / 100 | 5 uses | Resistance I and Health Boost I, 1200 ticks each | iron nugget, gunpowder, pill bottle |
| Antibiotic Pills | 0 | none | 20 / 100 | 5 uses | removes Poison and Wither | glowstone dust + pill bottle |
| Curative Pills | 0 | none | 20 / 100 | 5 uses | removes all effects, including other mods' | milk bucket, redstone, pill bottle |
| Morphine (drink) | 0 | Regeneration I, 600 ticks (about 12 HP) and Speed I | 40 (drink) | stack 1 | always edible | awkward medicine bottle + fermented spider eye (brewing) |
| Eye Drops | 0 | none | 20 / 40 | stack 1 | Night Vision; removes Blindness and Darkness | awkward medicine bottle + bone meal (brewing) |
| Tonic, Antidote, Elixir | 0 | none | 40 (drink) | stack 1 | remove Nausea and Mining Fatigue / Poison, Wither, Hunger / Weakness, Slowness, Mining Fatigue | awkward medicine bottle + amethyst / copper / iron (brewing) |

Chains: the Medicine Bottle is 3 for 3 glass, 1 iron ingot, 2 iron nuggets (shaped). Awkward Potion (vanilla) + Medicine Bottle = Awkward Medicine Bottle (brewing); its brewing outputs are listed above. Awkward Syringe = Awkward Potion + Syringe (brewing). Nothing drops or is traded: the jar has no loot table, no trade, no loot modifier (`data/` lists advancements, recipes and tags only). Creative tab holds all items.

Side effects: none in the items. Use and cooldown apply to the item class (each item has its own cooldown). Using an item on another entity: hold Shift and aim within 5 blocks (`useDistance` 5); the heal and the effects then apply to that entity, which can be a player, a mob or a villager (Measured by reading, `FirstAidItem.use`/`finishUsingItem`). The item is consumed or loses one durability per use.

### Bandagez 0.2.5 (items, effects, bleeding, fractures)

Source: the 1.20.1 branch `dev/1.20.1` at `ad7a73f` (2026-06-10; `gradle.properties` `mod_version=0.2.5`, `minecraft_version=1.20.1`), matching the jar. Read: `HealingBandageTypes.java`, `BandageTypes.java`, `BandageItem.java`, `BleedingMobEffect.java`, `BleedingEventHandler.java`, `BoneFracturedMobEffect.java`, `FreshBandageMobEffect.java`, `SplintItem.java`, `CommonModConfiguration.java`, the recipes in the jar. The jar's item and effect names match the source.

| Item | Heal | Use (ticks) | Stack | What it removes and when it is usable | Obtained |
| --- | --- | --- | --- | --- | --- |
| Common Bandage | 0 | 20 | 8 | removes Bleeding; only while bleeding | 2 of (string or floral string), 1 wool |
| Small Bandage | Regeneration I, 100 ticks = 2 HP over 5 s | 40 | 16 | removes Bleeding; if hurt or bleeding | 2 (string or floral string), wool, seed (or Common Bandage + seed) |
| Medium Bandage | Regeneration II, 100 ticks = 4 HP over 5 s | 70 | 8 | removes Bleeding | 2 string, 2 wool, 1 iron ingot |
| Large Bandage | Regeneration III, 100 ticks = 8 HP over 5 s | 100 | 4 | removes Bleeding | 4 string, 2 lapis, 2 wool, 1 gold ingot |
| Hemostatic Bandage | 0 | 40 | 4 | removes Hard Bleeding; then Fresh Bandage for 800 ticks: while sprinting, 20 % per 40 ticks to start a 400-tick Bleeding | 2 leather, wool, seed |
| Antibiotic Bandage | 0 | 50 | 4 | removes Poison; only when poisoned | 2 string, wool, charcoal |
| Magic Bandage | 0 | 50 | 4 | removes Wither; only when withered | 4 string, water bucket, 2 wool, blaze powder |
| Stimulant Bandage | 0 | 50 | 4 | removes Mining Fatigue and Slowness; only when one is present | 2 string, wool, sugar |
| Splint | 0 | not read | 2 | removes arm and leg fractures; only when fractured | 2 planks, wool, string |

The healing bandages' heal is `maxHeal` in the tooltip (2, 4, 8) and matches the Regeneration duration and level. No cooldown. Self-use only (`BandageItem.use` gives the item to the user). Floral string comes from grass: `CommonGrassDropLogic` adds one floral string to the grass drop (Measured by reading; the loot-modifier JSON conditions were not read).

Bleeding (Measured by reading, `BleedingMobEffect` and config defaults): Bleeding deals 0.8 magic damage every 60 ticks (0.27 HP/s); Hard Bleeding 1.3 every 60 ticks (0.43 HP/s); it lasts until removed. Sources (chance per hit, config default): arrows 50 %, trident 60 %, falling stalactite and stalagmite 50 %, thorns 30 %, cactus and explosion 20 %, sweet berry 10 %; zombies 30 %, zombie villagers and zoglins 30 %, spiders, Endermen, piglins and pillagers 20 %, polar bears and wither skeletons 20 % (Hard Bleeding has its own, lower chances). Fractures (chance per event, defaults): fall damage 20 % (fall damage x1.5 while fractured), explosions and falling stalactites 20 %, zombies 10 %, zombified piglins and polar bears 30 %, wither skeletons 20 %. Arm fracture: attack damage -40 % (MULTIPLY_BASE -0.4). Leg fracture: movement speed (value not read). Fractures tick 0.5 magic damage every 80 ticks.

Config defaults (Measured by reading, `CommonModConfiguration.java`): common config (COMMON, registered) and client (CLIENT); the server config is commented out. The file names follow Forge's `<modid>-common.toml` and `<modid>-client.toml` convention (inference; not on disk).

### ShineaL's Bandages 1.0 (dev build 8; bytecode only)

Source: none public. Read from the jar: `Bandage*Item` and `*RightclickedProcedure` classes (`javap -c`), `GetBleedingProcedure`, `BleedingActiveTickConditionProcedure`, `BleedingMobEffect`, the damage tag `data/shineals_bandages/tags/damage_type/bleed.json` (44 entries, `replace` false), the recipes and the empty mixin list (`"mixins": []`).

| Item | Heal | Use (ticks) | Stack | Effects (per bytecode) | Obtained |
| --- | --- | --- | --- | --- | --- |
| Bandage (tier I) | none found | 20 (eat animation) | 64 | cures Bleeding (inferred); a tier I item is also given to the inventory (purpose not resolved); cooldown 150 ticks on all three tiers | 3 paper (shaped, one row, count 1) |
| Bandage 2 | Regeneration II (the effect id is not named in bytecode; the 200-tick duration and amplifier 1 are read) = 8 HP over 10 s (inferred) | 40 (drink) | 64 | removes Bleeding and 4 other effects; cooldown 150 | 1 ghast tear + 1 tier I bandage per output |
| Bandage 3 | +10 HP instant (inferred from `setHealth` with a 10.0 constant) and a 200-tick effect (inferred Regeneration) | 40 (drink) | 64 | removes Bleeding and 11 other effects; cooldown 150; keeps a crafting remainder | 1 glistering melon slice + 1 tier II bandage per output |

Bleeding (Measured by bytecode, behaviour inferred): `GetBleedingProcedure` rolls `nextInt(1, 20)` and applies `Bleeding` for 200 ticks when the roll is 20 (1 in 20, 5 %), for damage from any of the 44 types in the tag `shineals_bandages:bleed`. `BleedingMobEffect.isDurationEffectTick` returns `true` every tick, and `applyEffectTick` calls the procedure, which calls `hurt(source, 0.5)` with no other guard. Taken literally that is 10 HP per second. Vanilla invulnerability frames (after a hit, a second hit of the same source is accepted only every 10 ticks) would limit it to 0.5 HP every 10 ticks, about 1 HP/s and about 10 HP per bleed (inference, not run). This is the only claim in this file that could change the decision, and it has not been run.

### No mod (what is already there)

- Vanilla (Claimed, minecraft.wiki pages Regeneration, Potion of Healing, Absorption): Golden Apple 4 HP and Regeneration II for 5 s; Enchanted Golden Apple Regeneration II for 20 s (16 HP, Java); Instant Health I 4 HP, II 8 HP; Regeneration I for 45 s (18 HP); Absorption I 4 HP (the yellow hearts; they are used before normal health and do not regenerate).
- Terramity 0.9.8 (Claimed, the in-game text of the jar): The Pill, an active ability: Speed II, Haste II, Absorption II, Strength II, Regeneration II and Immunity for 20 s, cooldown 60 s; Morphine Pills, an active ability: Absorption II and Weakness I for 10 s, cooldown 45 s (no heal).
- L2Hostility 2.5.19 (Claimed, lang text): Ring of Healing "heals a percent of max health every second" (the percent is in its config, not read); Pocket of Restoration seals items (not healing).
- Iron's Spells 3.16.4: spells Heal and Greater Heal, and the Greater Potion of Healing (Claimed by lang keys; amounts not read).
- Aether 1.5.2: Healing Stone (Regeneration, from enchanting Holystone) and Regeneration Stone (Silver Dungeons; the effects stack with other Regeneration Stones); Gummy Swets fill health (a server config, `healing_gummy_swets`; default not read). Amounts not read.
- Superb Warfare 0.8.9.2: Heal Clip, heals you and nearby allies after reloading following a kill (Claimed; amount not read).
- Botania: the "Mending" brew (a healing brew; amount not read). Touhou Little Maid: maids heal with meals (config list). L2 Complements has Totemic Apples (not read).

What the no-mod route lacks: an instant, carried heal of 8 HP or more that is not a boss-tier or a brewed potion. Terramity's Pill is the closest and is on a cooldown.

### Bleed and injury systems

- Bandagez adds Bleeding (0.27 HP/s, until treated) and Fractures. Its bandages cure only its own effects (`bandagez:bleeding`). Other bleed effects in the pack are not cured by them: L2 Complements' `Bleed` (damage every 3 s, stacks), Simply Swords' `Bleed`. Medical Remedies' Curative Pills remove all effects, so they remove those too (Measured by reading).
- ShineaL's adds Bleeding from 44 damage types at 5 % per hit (Measured by bytecode). Strength to be tested before any decision.
- TaCZ Bleeding (on hold, `.claude/refs/notes.md` line 181) would be a third bleed layer beside either of these.

### Downed state (PlayerRevive, installed)

Read from `PlayerRevive` 2.0.31 (source: `origin/1.20`, `mod_version=2.0.31`, the branch of the Forge 1.20.1 build; the jar's `mods.toml` says 2.0.31):

- Knock-out sets health to `bleedingHealth` 10 HP and food to `remainingHunger` 6 (`ReviveEventServer`, `bleeding.affectHunger` true). The bleed timer `bleedTime` is 1200 ticks; it stops while a helper revives (`haltBleedTime` true). Revive sets health to `healthAfter` 2 (`PlayerReviveServer.revive`).
- The client cancels the use and attack key mappings while the player bleeds (`ReviveEventClient.click`, priority HIGHEST). So a downed player cannot use any item on self, including the three candidates' items. The server does not cancel item use.
- Mob damage to a bleeding player is cancelled (`disableMobDamage` true). Other damage is not (`disableOtherDamage` false): fire, falls, poison, and magic damage still apply.
- Medical Remedies can be used by a helper on a downed player (shift-target within 5 blocks; the heal and effects apply to the target). Bandagez and ShineaL's are self-use only: a helper cannot treat a downed player with them.
- A heal on a downed player does not stop the bleed timer, and `revive()` sets health to 2, so a heal given while downed is overwritten at revive. Its only effect is to survive non-mob damage while downed (inference).
- Bleeding from Bandagez or ShineaL's is magic damage, which PlayerRevive does not cancel (inference from the cancel rules; not run). A downed player with a bleed would keep losing HP and could not use a bandage.

## Step 1: search and filter

Modrinth search (`/v2/search`, Forge 1.20.1 filter) and the project and version API for each candidate. Filter: 1.20.1, Forge build (checked in `mods.toml`), no known conflict with Embeddium or Oculus (no Mixin hook on the candidates' classes), a shader-pack rule not applicable.

| Candidate | Slug | Version (1.20.1 Forge) | Forge build (`mods.toml`) | Verdict |
| --- | --- | --- | --- | --- |
| Medical Remedies (Formerly Marbled's First Aid) | medical-remedies | 1.3.0.0, 2026-11-08 | `loaderVersion [47,)`, `minecraft [1.20.1,1.21)`, Forge and Minecraft dependencies only | Pass |
| Bandagez | bandagez | 0.2.5, 2026-06-09 | `loaderVersion [47,)`, `minecraft [1.20.1,1.20.2)`, `forge [47.4.3,)` | Pass |
| ShineaL's Bandages | shineals-bandages | 1.0, 2024-06-19 (file `shineals_bandagesdevbuild8.jar`) | `loaderVersion [47,)`, `minecraft [1.20.1]` | Pass (dev build) |
| No mod | - | - | - | Baseline, not counted |

Similar, not profiled (the brief's rule: profile only if the three do not cover an obvious use):

| Mod | Version (1.20.1 Forge) | What it adds | Covered by the three? | Decision |
| --- | --- | --- | --- | --- |
| Medkit (medkit-artemarehov482) | 1.0.0, 2026-09-10 (73 downloads) | medkit, bandage, antibiotics, nutrient capsule | yes (medkit, bandage, antibiotic pills) | excluded |
| Zoni's War Supplies | 1.3 (793) | medkit and MRE (combat food) | medkit yes; MRE is food (no-mod row covers food) | excluded |
| Delta's MedKit | 1.0.0 (1,740) | bandage, medkit, syringe, Healing Spell | yes, except Healing Spell (Iron's Spells has heal spells) | excluded |
| Good Things To Have In Battles | 0.1-1.20 (1,785) | bandage (hold right-click), medkit | yes | excluded |
| FFBandage | 0.2.1 (1,372) | one bandage, crafted from paper | yes | excluded |
| Immersive Healing | 1.0.0 (6,318) | bandages, pills, first aid kit, herbs; "revamps healing with time-based healing and side effects" | bandages, pills, kit yes; herb growth and the healing system change not read | excluded (see open questions) |
| Healing Campfire | 7.1 (Modrinth 3.2 M, multi-loader) | a campfire block that gives Regeneration in a radius | not an item; needs Collective (not installed) | excluded |
| Healing Pretty Good | 1.4.1F (Forge) / 1.5.3 (multi-loader) | heart crystals and XP-based health (max health) | not a healing item | excluded |
| FirstAid (excluded by the user) | - | - | - | not researched (.claude/refs/comparisons/index.md:329) |

Candidates after the filter: 3 (not counting "no mod"). So this run did the four steps itself; no fan-out.

## Step 2: issues, conflicts, requirements, keys

- **Required mods and libraries**: none for any of the three (the `mods.toml` dependencies are only Forge and Minecraft). Nothing to install.
- **Side**: `both` for all three (Modrinth: client and server required; no `clientSideOnly` in any `mods.toml`). Bandagez's `clientSideOnly` is a comment.
- **Conflicts (Mixin scan, Measured)**: `mixin_scan.py` on the three jars and `mixin_overlap.py` against the 147 indexed Mixin jars. Medical Remedies has 3 Mixin classes, all with their injectors commented out (targets `PotionItem`, `ThrownPotion`, `AreaEffectCloud`), so they hook nothing. Bandagez's Forge Mixin configs list no Mixin. ShineaL's has an empty Mixin list. Result: 0 hard conflicts, 0 shared methods for the three candidates (`data/overlap_candidates.md`). Healing Pretty Good (similar, not a candidate) shares two methods with Parcool (plain injects, not hard).
- **Same function installed**: the healing items listed under "No mod" above. The three candidates add to them; none replaces an installed mod.
- **Mod IDs and effects**: no clash. Medical Remedies registers an `immunity` effect that no item gives. Its config is never registered (`MarbledsFirstAid.java` line 53 is commented out; the jar has no `registerConfig` call), so `ServerConfig.effectsBlockedByImmunity` stays null. `ImmunityMobEffect.findCategory` iterates it, so the effect would throw a NullPointerException if a command applied it (inference from the source; not run).
- **Default key bindings**: none of the three registers a key mapping (`KeyMapping`/`KeyBinding` not found in the sources; no `key.` lang entries in the jars). Nothing to check against `.claude/refs/notes.md` line 11.
- **Repository issues** (Measured by reading the public issue pages; the GitHub API is not enabled for this session):
  - Medical Remedies (`MarbledHubb-Studios/Medical-Remedies`): 2 issues, both closed, both test or joke ("Test issue", "This mod is too cool"). No bug report.
  - Bandagez (`ancndz/Bandagez_Mod`): 18 issues; 3 open: #27 Forge update checker, #26 "Please return the regeneration of 0.5 hearts per 5 seconds of health from food" (the food regeneration question: unclear which version changed it), #23 bandages in common loot. Closed bugs of note: #29 a shield blocking an arrow gave Bleeding II (closed 2026-11-04, "fixed"), #25 "Issue using on Server" (closed 2026-11-04, "fixed"), #12 bandages not working after fracture (closed 2025-08-04, "fixed"), #17 shields did not stop the bleed chance (closed). The two 2026-11-04 fixes are later than the 0.2.5 release (2026-06-09); whether 0.2.5 includes them was not checked (unverified).
  - ShineaL's: no repository. Its Modrinth issues link points to the CurseForge issue page (not read).
- **Medical Remedies' pack question**: none of its item effects collides with an installed mod's effect id. Its Morphine name is close to Terramity's Morphine Pills, but the ids differ (`marbledsfirstaid:morphine`, Terramity's `terramity:morphine_pills`).

## Step 3: features

| Field | Medical Remedies | Bandagez | ShineaL's Bandages |
| --- | --- | --- | --- |
| Purpose (author) | "all sorts of medical remedy items such as pills, medicines, syringes, and first aid supplies" (mods.toml; the official page gives no numbers) | "Bandages can be used to heal wounds and stop bleeding" (mods.toml) | "Adds Bleeding, And Bandages" (Modrinth); "A MOD Which Adds A Variety Of Bandages" (mods.toml) |
| Does | instant heals, Regeneration/Absorption/Resistance/Speed buffs, effect removal, use on others (Shift) | heals by Regeneration, removes Bleeding and debuffs, Fresh Bandage, Bleeding and Fractures from damage and mobs | Bleeding from damage, three bandage tiers, shared cooldown |
| Does not | no injury or bleed system; no food; no loot or trade; the Immunity block list is not configurable (config not registered) | no instant heal; no use on others; bandages do not cure other mods' bleeds | no config; no source; no tests in the pack's data; no Mixin |
| Category (Modrinth) | equipment, game-mechanics, mobs | adventure, equipment, game-mechanics | game-mechanics, utility |
| Licence | All Rights Reserved (Modrinth) | GPL-3.0-or-later (Modrinth) | All Rights Reserved (Modrinth) |
| Latest release | 1.3.0.0, 2026-11-08 (Modrinth; CurseForge shows the same) | 0.2.5, 2026-06-09 (Modrinth); the 1.20.1 branch last commit 2026-06-10 | 1.0, 2024-06-19 (Modrinth; no update since) |
| Repository last commit | `MarbledHubb-Studios/Medical-Remedies` 2026-11-07 (HEAD `60f9372`) | `ancndz/Bandagez_Mod`: master 2026-06-10 (`d65c647`); 1.20.1 branch 2026-06-10 (`ad7a73f`) | no public repository |
| Downloads, Modrinth (total) | 173,918 (project API); 1.3.0.0 file 1,696 | 5,134 (project API); 0.2.5 file 1,893 | 4,887 (project API) |
| Downloads, CurseForge (total) | 3,713,989 (Claimed, WebFetch of the CurseForge page) | 44,928 (Claimed, WebFetch); no 1.20.1 Forge file seen on the page (the newest listed is 0.2.3 for 1.20.6) | not checked |
| Defaults shipped | no config; the Immunity block list is `poison`, `nausea` (in code, unused) | no config shipped; common/client config defaults above | no config |
| Official site or wiki | displayURL `marbledhubb.com/projects/mods/medical-remedies` (fetched: no numbers); Modrinth wiki link (`marbledhubb.com/projects/mods/marbleds-first-aid`) returned 404 | Modrinth shows no wiki | Modrinth wiki link (`home.shineal.org`) and `shineal.org` returned HTTP 503 (not read) |

Maintenance: Medical Remedies has two 2026 releases (1.2.1.0 in May, 1.3.0.0 in November) and a repository commit dated 2026-11-07 (local time), the day before its last release (active). Bandagez released 0.2.4 (Jan) and 0.2.5 (Jun) and has issues open since 2026; its 1.20.1 branch has no commit after June 2026 (quiet). ShineaL's has had no update since 2024 (stale).

## Step 4: conclusion

Each candidate gets one of add, hold or reject. The weights are not used: the three candidates differ in purpose (items, an injury system, a dev build), so no score would be meaningful.

- **Medical Remedies: add (recommended).** It is the only one that gives instant heals large enough to change a fight (8 to 20 HP per use), with pills and syringes for the other needs, and it has no injury system. It is the most maintained (2026 releases), the Forge 1.20.1 file is clean, it needs no library, it has no Mixin hook, and it has no key bindings. Cost and limits: the three large items need Morphine (brewing); the durable items last 2 to 32 uses (bandages and Band-Aids are single-use stacks); the medkit is a full heal of the 20 HP bar, so it lowers the pack's difficulty. The user should decide how much.
- **Bandagez: hold.** Its healing is small (2, 4 or 8 HP over 5 s), and it adds Bleeding and Fractures, which is a different change (injuries). It overlaps the TaCZ Bleeding question that is on hold, and its open issues (food regeneration request, loot) and the unverified server fix leave doubt about the 1.20.1 file. Revisit when the user decides on injuries.
- **ShineaL's Bandages: reject for now.** Its bleed rate could not be resolved and may be 1 HP/s or more (bytecode says 0.5 HP per tick; inference says about 1 HP/s with invulnerability), its Bleeding hits 44 damage types, it is a dev build with no source, no config, no Mixin, and no update since 2024, and its healing (Regeneration II, 8 HP over 10 s) matches the total of Bandagez's Large Bandage (8 HP) but takes twice as long. Do not add without a test in the game.
- **No mod: the baseline.** The installed mods already heal through Terramity's Pill, the Ring of Healing, the Heal spells, the Aether stones and the Heal Clip. Nothing is added and nothing conflicts. If Medical Remedies is not wanted, this is the decision.

## Settings needed if Medical Remedies is added

- No config is shipped by the mod: no `config/` or `defaultconfigs/` file is needed.
- No key binding, no resource pack, no first-launch option.
- Check in game after the add: Morphine (brewing stand: awkward medicine bottle + fermented spider eye) makes the medkit chain possible; Shift + right-click heals another player or mob (check that a downed player with PlayerRevive can be treated).
- Server side: nothing; the mod is `both`.

## Not checked

- No run in the game: every behaviour above is read from source, bytecode, config or wiki text. Nothing about how the items feel, their timing with other mods, or the Immunity crash was tested.
- ShineaL's: the bleed rate (the bytecode's 0.5 per tick and the invulnerability reading); tier III effect ids (not named by SRG id); the tier I item given to the inventory; the bandages' removal lists by name; the wiki (503 twice) and the CurseForge page.
- The installed healers' numbers: Ring of Healing percent, Heal and Greater Heal amounts, Heal Clip amount, Aether stone amounts, Botania Mending, L2 Complements Totemic Apple. They are listed as Claimed names only.
- Hunger cost of the Regeneration effect (the wiki page excerpt gave the natural regeneration cost, 6 per HP, not the effect's; not verified).
- Immersive Healing: its Mixins (none found in the scan) and how its "time-based healing" changes natural regeneration (not read; it is the one candidate that could change the natural rule).
- Bandagez: the splint's use time; the leg fracture's speed value; the loot-modifier conditions of floral string; whether 0.2.5 contains the 2026-11-04 server fix (issue #25).
- The seven open-branch mods (not in the index): not checked against the Mixin index.
- Morphine's brewing chain (Nether wart and a water bottle make the Awkward Potion, then the Awkward Medicine Bottle and the fermented spider eye) was read from the code and not brewed in game.
- The pack's player max health (20 HP assumed, the vanilla value; no installed config found changing it).

## Files

- `.claude/refs/comparisons/healing-items/comparison.md` (this file).
- `.claude/refs/comparisons/healing-items/data/items.tsv`, `data/candidate_mixins.tsv`, `data/overlap_candidates.md`, `data/similar_mixins.tsv`, `data/overlap_similar.md`.
- `.claude/refs/comparisons/healing-items/scripts/mixin_scan.py`, `scripts/mixin_overlap.py` (copies of the magic-systems scripts; the same files were already on dev at `a0aba84`).
- Work directory, outside the repository (jars, extracted files, sources, meta): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/healing-items/` (`jars/`, `x/` (extracted), `src/` (shallow clones: `medical-remedies`, `bandagez` (tag v0.2.5), `bandagez-120` (dev/1.20.1), PlayerRevive full history), `meta/` (Modrinth JSON), `mix/`, `scan/`, `installed` symlink).

## Open questions for the user

1. Do you want injuries (Bleeding, fractures)? That decides Bandagez and ShineaL's, and the TaCZ Bleeding question that is on hold.
2. How strong should a heal be? The Medkit heals the whole 20 HP bar in one use; the Bandages heal 12.
3. Should a helper be able to treat a downed PlayerRevive player with the items? Medical Remedies allows it; the other two cannot.

Decision: pending (user).
