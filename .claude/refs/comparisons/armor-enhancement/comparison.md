# Armor enhancement

Question (user, 2026-12-02): how much can an armor mod enhance, and what kind of enhancement is it?

Research date: 2026-12-02. Pack: MC 1.20.1, Forge 47.4.28. Nothing was run in the game: every number comes from the jar bytecode, the source at the matching tag, the Modrinth and CurseForge pages, or the Minecraft Wiki. Labels: Measured (counts, hashes, dates), Measured by reading (jar bytecode, mods.toml, data JSON, source at the matching tag), Claimed (author or platform text), inference (reasoned from code, not run).

## What it does and how much

Short answer:

- Immersive Armors: 10 sets (40 pieces) made of vanilla materials. Armor per set runs from leather level (7) to diamond level (20). Three sets add toughness or knockback resistance (warrior, heavy, slime), and eight sets carry an effect (wither, berserk, fire, magic, explosion, bounce, divine, spikes, arrow block, steam). The main change is effects and look, not raw armor: no set passes Terramity's top materials (34).
- Armory (RPG Series): 16 sets (64 pieces, inference: four pieces per `create(...)`). Armor per set is 7, 12 or 20 points, with a Spell Power bonus per piece and a 2-piece and 4-piece bonus. It needs Spell Engine (a second spell system), Spell Power and Armor Model API. Its 128 smithing recipes take base items from the Paladins, Wizards, Archers and Rogues mods, none of which is installed, so in this pack the sets cannot be crafted (Measured by reading, see below).
- Armor Set Bonuses: no items. Default bonuses on the five vanilla sets: +3 armor (leather), Strength I (iron, full set), Haste II (gold), +4 max health (diamond), Fire Resistance I (netherite, full set) plus Resistance I from two pieces. Other sets are added through its config (inference, not run).
- No mod: Terramity already gives 21 armor materials (up to 34 armor points). What the pack lacks is effects and set bonuses, not armor points.

### A. Immersive Armors 1.7.3+1.20.1 (Measured by reading: `Items.class` and `ExtendedArmorMaterial` in the jar; source at tag `1.7.3+1.20.1`, commit f600510)

Armor is H/C/L/B (helmet, chestplate, leggings, boots). Durability per piece = vanilla base (H 11, C 16, L 15, B 13) x durability multiplier, the same formula as vanilla.

| Set | Armor H/C/L/B (total) | Toughness per piece | KB resist per piece | Speed per piece | Durability H/C/L/B | Enchant. | Effects (numbers from code) | Craft (4 pieces, vanilla items) | Loot (entry x lootChance 0.025 per chest roll) |
|---|---|---|---|---|---|---|---|---|---|
| bone | 1/3/2/1 (7) | 0 | 0 | +2% (x1.02) | 88/128/120/104 | 15 | antiSkeleton flag (effect not read) | 24 bone | village_weaponsmith 1.0, jungle_temple 1.0 |
| wither | 2/4/3/2 (11) | 0 | 0 | +1% | 132/192/180/156 | 0 | Wither damage x0 per piece (immunity 1.0). Attacker gets Wither for 10 x worn pieces ticks per hit | 22 nether brick + 4 bone pieces | jungle_temple 0.5, ruined_portal 1.0, bastion_other 1.0 |
| warrior | 2/5/6/2 (15) | 1.0 | 0 | 0 | 165/240/225/195 | 5 | Berserk: the wearer's attacks x(1 + 0.2 x pieces x (1 - HP fraction)), up to x1.8 at 0 HP. Axe-tag weapons +5% per piece | 15 iron ingot, 2 bone, 4 leather armor pieces, 1 leather | village_armorer 1.0, shipwreck_supply 1.0 |
| heavy | 4/6/5/3 (18) | 4.0 | 0.5 | -5% (x0.95) | 220/320/300/260 | 6 | none beyond the attributes | 12 iron block, 12 iron ingot | village_armorer 1.0, stronghold_crossing 1.0 |
| robe (dyeable) | 2/3/2/1 (8) | 0 | 0 | 0 | 154/224/210/182 | 50 | Fire damage x0.75 per piece; magic damage x0.8 per piece; attacker set on fire 10 x pieces ticks | 19 wool, 5 blaze powder | village_shepherd 0.25, woodland_mansion 1.0, igloo_chest 1.0 |
| slime | 3/5/4/2 (14) | 0 | 0.25 | 0 | 220/320/300/260 | 10 | explosion damage x0.8 per piece; attacker pushed 0.25 per piece per hit; KB resist as listed | 24 slime ball | simple_dungeon 0.25 |
| divine (dyeable) | 3/7/5/3 (18) | 0 | 0 | 0 | 198/288/270/234 | 30 | Full set only: one incoming hit (any source) cancelled per 1200 ticks (60 s), cooldown kept on all four pieces | 18 gold ingot, 1 totem of undying, 1 emerald, 4 robe pieces | village_temple 0.4, bastion_treasure 0.25, woodland_mansion 0.25, desert_pyramid 1.0, blocks/coal_block 0.1 |
| prismarine | 3/8/6/3 (20) | 0 | 0 | -2% (x0.98) | 198/288/270/234 | 8 | Spikes: attacker takes 1 x worn pieces thorns damage per hit (4 for a full set). Depth Strider II on each piece | 19 prismarine shard, 4 prismarine crystal, 1 heart of the sea | underwater_ruin_big 1.0, underwater_ruin_small 0.5 |
| wooden | 1/3/2/1 (7) | 0 | 0 | 0 | 88/128/120/104 | 4 | Arrow block chance 0.15 x pieces (60% full set); explosion damage x0.9 per piece | 24 logs (tag) | village_fletcher 0.25 |
| steampunk (hides cape) | 3/6/3/2 (14) | 0 | 0 | 0 | 110/160/150/130 | 4 | Explosion damage x0.9 per piece. Boots cap fall distance at 1 and clamp the fall speed. With helmet and sneak, hostile mobs within 16 blocks glow for 5 ticks every 20 ticks | 13 gold ingot, 5 piston, 1 compass, 1 clock, 1 redstone torch, 2 white stained glass | village_toolsmith 0.25, shipwreck_treasure 1.0 |

Full-set totals (4 pieces; toughness and KB add up per piece, the speed multiplies):

- Armor: bone 7, wither 11, warrior 15, heavy 18, robe 8, slime 14, divine 18, prismarine 20, wooden 7, steampunk 14.
- Toughness: warrior 4, heavy 16. KB resistance: heavy 2.0 and slime 1.0 (in game the value is capped at 1.0: inference).
- Speed: bone +8.2%, wither +4.1%, heavy -18.5%, prismarine -7.8%.
- Effects: robe fire x0.32 (-68%) and magic x0.41 (-59%) per hit; slime explosion x0.41 (-59%); wooden and steampunk explosion x0.66 (-34%).

How the effects apply (Measured by reading, `mixin/MixinLivingEntity`): the mixin calls `apply` for HEAD, CHEST, LEGS and FEET, so each worn piece runs its effect. Effects without the `isPrimaryArmor` test (fire, magic, explosion, bounce) stack per piece. Effects with that test (wither, spikes, arrow block, berserk, divine, fire inflicting) run once per set and use the count of worn pieces.

Config defaults (Measured by reading, `config/Config.java`): `enableEffects = true`, `enableEnchantmentGlint = true`, `hideSecondLayerUnderArmor = true`, `lootChance = 0.025`, `mobEntityUseImmersiveArmorChance = 0.5`.

Mob equipment (Measured by reading, `mixin/MobEntityMixin`): the vanilla equipment levels 0 to 4 (wooden, warrior, heavy, divine, prismarine) hand out the matching Immersive piece with a 50% chance per slot. The effects run for any living entity, so mobs wear them too (inference: in game not run). Mob level distribution by difficulty: not read.

Sets obtained by crafting: all ten sets are craftable from vanilla items (table above), so no other mod is needed. Loot: the chance is entry x 0.025 per chest roll (Measured by reading, `forge/LootProvider` line 86).

### B. Armory (RPG Series) 1.5.3+1.20.1-forge (Measured by reading: `ArmorSets.java`, `SetBonuses.java` at tag `1.5.3+1.20.1-forge`; data JSON in the jar)

Requirements (Measured by reading, mods.toml): Spell Engine 1.10.5 or newer (required), Armor Model API 1.0.0 or newer (required), Ranged Weapon API (optional). Spell Engine itself requires Spell Power 1.6.0 or newer, Cloth Config 11.1.106 or newer, PlayerAnimator, and Curios (optional). The pack has none of Spell Engine, Spell Power and Armor Model API.

Base materials (Measured by reading, `material(...)`): wizard robe and priest robe 1/3/2/1 (7); archer and rogue 2/4/4/2 (12); paladin 3/8/6/3 (20); warrior 3/8/6/2 (19). Repair item: Netherite ingot. Enchantability 18 for all sets. Durability: `maxDamage = base x 40` (Measured by reading, `Armor.Entry.maxDamage`), so 440/640/600/520 for helmet, chest, leggings and boots (base 11/16/15/13 is vanilla; boots and leggings read, helmet and chest taken from vanilla: inference).

| Set | Material | Armor H/C/L/B (total) | Per piece (ArmorSets) | 2-piece bonus (SetBonuses) | 4-piece spell |
|---|---|---|---|---|---|
| Astral Regalia | wizard robe | 1/3/2/1 (7) | ARCANE power x0.35 (MULTIPLY_BASE) + haste | ARCANE power x0.1 | improved_arcane_beam |
| Scarlet Raiment | wizard robe | 1/3/2/1 (7) | FIRE power x0.35 + crit chance | FIRE power x0.1 | improved_meteor |
| Glacier Mantle | wizard robe | 1/3/2/1 (7) | FROST power x0.35 + crit damage | FROST power x0.1 | improved_frost_shield |
| Tempest Regalia | wizard robe | 1/3/2/1 (7) | ARCANE power x0.35 + crit damage 0.08 | HASTE x0.05 | improved_arcane_barrage |
| Smouldering Raiment | wizard robe | 1/3/2/1 (7) | FIRE power x0.35 + haste | CRIT chance x0.05 | improved_firestorm |
| Rimeweave Mantle | wizard robe | 1/3/2/1 (7) | FROST power x0.35 + crit chance 0.03 | CRIT damage x0.1 | improved_ice_lance |
| Avatar Raiment | priest robe | 1/3/2/1 (7) | HEALING power + priest haste 0.05 | HEALING x0.1 | improved_circle_of_healing |
| Absolution Raiment | priest robe | 1/3/2/1 (7) | HEALING power + crit chance | HASTE x0.05 | improved_penance |
| Justicar Regalia | paladin | 3/8/6/3 (20) | HEALING power +1.5 (ADDITION) + toughness +1 | HEALING +2 (ADDITION) | improved_divine_protection |
| Lightbringer Regalia | paladin | 3/8/6/3 (20) | HEALING power +1.25 + toughness +1 + damage 0.03 | ATTACK_DAMAGE x0.05 | improved_judgement |
| Destroyer Armor | warrior | 3/8/6/3 (20) | warrior family + toughness | ATTACK_DAMAGE x0.05 | improved_charge |
| Onslaught Armor | warrior | 3/8/6/3 (20) | warrior family + toughness | ATTACK_SPEED x0.05 | improved_shout |
| Deathmantle | rogue | 2/4/4/2 (12) | rogue family (evasion 0.05, haste 0.05, damage 0.06, crit chance 0.03, crit damage 0.05, move speed 0.04) | MOVEMENT_SPEED x0.05 | improved_shadow_step |
| Slayer Armor | rogue | 2/4/4/2 (12) | rogue family | ATTACK_DAMAGE x0.05 | improved_bear_trap |
| Strider Armor | archer | 2/4/4/2 (12) | archer family (arrow haste 0.05, arrow damage 0.1) | ranged damage x0.05 (needs Ranged Weapon API: not installed, inert) | improved_barrage |
| Riftstalker Armor | archer | 2/4/4/2 (12) | archer family | ranged haste x0.05 (needs Ranged Weapon API, inert) | improved_spirit_wolf |

Notes on the table: "x" marks MULTIPLY_BASE, which multiplies the attribute base value. Whether the Spell Power base is zero (then the bonus does nothing) was not checked. The Piece values (`ArmorSetConfig.Piece(n)`) are the armor per piece; for Destroyer and Onslaught they say 3 on the boots, while the warrior material says 2 (which one applies: not checked). Per-piece toughness is `plate_toughness` = 1 on the plate sets. The 4-piece spells are not read (spell numbers live in `data/armory_rpgs/spell/*.json`).

How it is obtained: 128 smithing recipes (Measured by reading, `data/armory_rpgs/recipes`). Their base items come from the mods `paladins` (32 recipes), `wizards` (48), `archers` (16) and `rogues` (32). Each carries a load condition for that mod. The addition is one of eight crystals (16 recipes each), the template is `armory_rpgs:epic_armor_upgrade`. One crafting recipe makes `epic_armor_upgrade` from diamonds and the item itself. None of the four RPG Series mods is in `.claude/refs/list.md` or the installed index, so no smithing recipe can run in this pack (Measured). Loot: Spell Engine has a loot fallback on by default (`LootConfig`: `rolls_multiplier = 0.5`, `tables = ~:chests/`), which could place the tier-5 armor tags into vanilla chests (inference: not measured, the tag contents were not read).

Set bonuses are the 2-piece and 4-piece rows above; all 16 sets have one attribute bonus and one spell.

### C. Armor Set Bonuses 20.17.1 (Measured by reading: `DefaultArmorSets.class` and `ArmorSet`, `Bonus`, `PartialBonus` classes in the jar; no public repository)

| Set (defaults) | Items | Default bonus (constructor arguments) |
|---|---|---|
| leather | leather helmet, chestplate, leggings, boots | attribute `minecraft:generic.armor` +3 (operation not read) |
| iron | iron armor | effect `minecraft:strength` level I (amplifier 0) |
| gold | golden armor | effect `minecraft:haste` level II (amplifier 1) |
| diamond | diamond armor | attribute `minecraft:generic.max_health` +4 (2 hearts) |
| netherite | netherite armor | effect `minecraft:fire_resistance` I (full set); `PartialBonus` `minecraft:resistance` I at 2 pieces |

Structure (Measured by reading): a `Bonus` has type, name, value, modifier UUID, operation, interaction type and duration, percentage chance, and a list of conditions (`ConditionMoonPhase`, `ConditionInRain`, `ConditionInWater`, `ConditionOnFire`, `ConditionInBiome`, `ConditionInDimension`, `ConditionTimeRange`, `ConditionHealthRange`, `ConditionYLevelRange`, `ConditionArmorRange`, `ConditionIsRiding`, `ConditionInLava`, `ConditionUsingMainHand`, `ConditionUsingOffHand`, `ConditionOnBlock`, `ConditionHotkeyActive`, `EnchantmentCondition`). A `PartialBonus` has `partialBonusRequiredAmount`. The config is created at first launch when none exists (`ConfigHandler`: "No configs found, creating defaults"); its file path was not read. Keys (Measured by reading, `ModKeybinds`): tooltip `key.asb.tooltip.show` = GLFW 341 (Left Control); primary toggle `key.asb.toggle.primary` = 78 (N); secondary toggle `key.asb.toggle.secondary` = 77 (M).

Whether the bonuses are applied in game: not run. Whether they apply to the Terramity sets by default: no (the defaults are the five vanilla sets). Adding Terramity sets needs config entries (inference from the item-based `ArmorSet` constructor).

## Comparison with vanilla and Terramity

Vanilla (Minecraft Wiki, Measured by reading the page text for the two values it gives; the vanilla formulas are the source of the durability and enchantability):

| Material | Armor H/C/L/B (total) | Toughness per piece | KB resist per piece | Durability H/C/L/B | Enchant. |
|---|---|---|---|---|---|
| Leather | 1/3/2/1 (7) | 0 | 0 | 55/80/75/65 | 15 |
| Iron | 2/6/5/2 (15) | 0 | 0 | 165/240/225/195 | 9 |
| Gold | 2/5/3/1 (11) | 0 | 0 | 77/112/105/91 | 25 |
| Diamond | 3/8/6/3 (20) | 2 (full set 8) | 0 | 363/528/495/429 | 10 |
| Netherite | 3/8/6/3 (20) | 3 (full set 12) | 0.1 (full set 0.4) | 407/592/555/481 | 15 |

The wiki states that toughness values "from each armor piece are added together". The netherite KB value is worded "1 (10%)" on the page and read here as 0.1 per piece (inference from the wording).

Terramity 0.9.8 (Measured by reading: 21 classes that implement `ArmorMaterial`, the constants of `getDefenseForType`, `getDurabilityForType`, `getEnchantmentValue`, `getToughness` and `getKnockbackResistance`). Durability = base (H 11, C 16, L 15, B 13) x multiplier. Armor is listed by slot (head, chest, legs, boots) as read from the protection array. Hats and the scouter are read as one-piece items (inference from the names): only their head value is worn. The ReveriumPaladin chest value (5, beside 12 or 10 in similar sets) is read as is and may be a typo.

| Material | Head | Chest | Legs | Boots | Total | Durability mult. | Enchant. | Toughness/piece | KB/piece |
|---|---|---|---|---|---|---|---|---|---|
| NyxiumKnight | 6 | 12 | 10 | 6 | 34 | 150 | 50 | 5.0 | 0.3 |
| ExodiumWarlock | 6 | 12 | 10 | 6 | 34 | 150 | 50 | 5.0 | 0.0 |
| ConductiteArmor | 5 | 10 | 8 | 5 | 28 | 90 | 20 | 4.0 | 0.1 |
| Hellspec | 5 | 10 | 8 | 5 | 28 | 90 | 20 | 4.0 | 0.1 |
| VoidMage | 5 | 10 | 8 | 5 | 28 | 90 | 20 | 4.0 | 0.1 |
| ReveriumPaladin | 6 | 5 | 10 | 6 | 27 | 150 | 50 | 5.0 | 0.1 |
| Virentium | 4 | 9 | 7 | 4 | 24 | 70 | 20 | 3.0 | 0.0 |
| Iridium | 4 | 9 | 7 | 4 | 24 | 37 | 35 | 4.0 | 0.0 |
| EvilKing | 4 | 9 | 7 | 4 | 24 | 32 | 9 | 4.0 | 0.1 |
| Cosmilite | 4 | 9 | 7 | 4 | 24 | 70 | 20 | 3.0 | 0.0 |
| Dimlite | 4 | 9 | 7 | 4 | 24 | 70 | 20 | 3.0 | 0.0 |
| Conjuror | 4 | 9 | 7 | 4 | 24 | 37 | 40 | 3.0 | 0.0 |
| Onyx | 3 | 8 | 6 | 3 | 20 | 33 | 10 | 2.0 | 0.0 |
| Ruby | 3 | 8 | 6 | 3 | 20 | 33 | 10 | 2.0 | 0.0 |
| Topaz | 3 | 8 | 6 | 3 | 20 | 33 | 10 | 2.0 | 0.0 |
| Sapphire | 3 | 8 | 6 | 3 | 20 | 33 | 10 | 2.0 | 0.0 |
| GundalfsHat (head only) | 7 | 6 | 5 | 2 | 20 | 100 | 50 | 5.0 | 0.1 |
| GobsGildedHat (head only) | 4 | 6 | 5 | 2 | 17 | 33 | 30 | 2.5 | 0.1 |
| RedGnomeHat (head only) | 2 | 6 | 5 | 2 | 15 | 15 | 9 | 0.0 | 0.0 |
| BlueGnomeHat (head only) | 2 | 6 | 5 | 2 | 15 | 15 | 9 | 0.0 | 0.0 |
| ConductiteScouter (head only) | 4 | 0 | 0 | 0 | 4 | 90 | 20 | 4.0 | 0.0 |

Terramity's values are the top of the pack: its full sets reach 20 armor (diamond level) and 27 to 34 with toughness 4 to 5.

Summary of the comparison (Measured by reading):

- Armor points: Immersive 7 to 20 per set; Armory 7, 12 or 20 per set; ASB adds no armor points except +3 on leather. Terramity 20 to 34 for the armor sets (hats 15 to 20, the scouter 4). Vanilla 7 to 20.
- Toughness: Immersive heavy 4 per piece (16 full), warrior 1 per piece (4 full); Armory plate sets 1 per piece (4 full); Terramity 2 to 5 per piece; vanilla diamond 2, netherite 3.
- Knockback resistance: Immersive heavy 0.5 per piece, slime 0.25; Terramity up to 0.3 per piece; vanilla netherite 0.1.
- Durability: Immersive 88 to 320 per piece (divine 198 to 288); Armory 440 to 640 per piece; Terramity follows vanilla diamond (363 to 528) for the 33 multiplier; vanilla netherite 407 to 592.
- Enchantability: Immersive 0 to 50 (robe 50); Armory 18 for all; Terramity 9 to 50.

## Mechanics used in the numbers

- Vanilla attribute modifiers use one UUID per slot, so each worn piece adds its own armor, toughness and KB (wiki: toughness is summed).
- Immersive: `ExtendedArmorItem.MODIFIERS` holds one UUID per slot (Measured by reading), so the four pieces add. Movement is `MULTIPLY_TOTAL` with the amount `-weight` per piece, so the four pieces multiply (inference from vanilla's MULTIPLY_TOTAL rule).
- Immersive effects: applied per slot (see A), so non-primary effects stack per piece.
- Armory: each piece adds its own modifiers (`ArmorSetConfig.Piece.add`); full-set totals are sums across pieces (inference: the duplicate-UUID question was not checked). `AttributeModifier.multiply` is MULTIPLY_BASE, `bonus` is ADDITION (Measured by reading, `rpg_series/config/AttributeModifier`).
- ASB: `Bonus` and `PartialBonus` as above; conditions and chance (Measured by reading); the full-set rule is inference from the class names.

## Checks (Func, Future, DL, Build, Conf, jars scanned)

| Candidate | Func | Future | DL (Modrinth / CurseForge) | Build and dependencies | Conf | Jars scanned |
|---|---|---|---|---|---|---|
| Immersive Armors 1.7.3+1.20.1 (sha1 fe9f3330...) | Read: jar and source at 1.7.3+1.20.1 (f600510) | Release 2026-11-27 (Measured, Modrinth). Repository last commit 2026-11-27 (Measured). CurseForge page shows 1.8.3 for NeoForge 26.3 on 2026-11-28; no 1.20.1 Forge file shown (Claimed) | 7,812,053 / 39,178,767 (CurseForge: WebFetch of the page, Claimed) | Forge jar; mods.toml loaderVersion `[47,)`, deps minecraft `[1.20.1,)` and forge `[47.1.0,)` only (Measured by reading). License GPL-3.0-only | Hard conflicts 0. Shared targets: `Gui.renderHotbar` (immersive-ui), `HumanoidArmorLayer.renderArmor` (uranus), `HumanoidArmorLayer.render` (irons-lib), `CapeLayer.render` (caelus, oculus, punchymoves, shoulder-surfing-reloaded). Not hard by the rule. Embeddium: none | 1 (23 Mixin rows) |
| Armory (RPG Series) 1.5.3+1.20.1-forge (sha1 91bbbed5...) | Read: jar and source at tag 1.5.3+1.20.1-forge | Release 2026-09-28 (Measured). Repository 1.20.1 head 2026-09-27 (Measured). Newer lines are 26.x | 353,653 / 1,743,924 (cfwidget, Measured) | Forge jar; needs Spell Engine 1.10.5+, Armor Model API 1.0.0+; optional Ranged Weapon API. License "All Rights Reserved" (mods.toml). Not installed: Spell Engine, Spell Power, Armor Model API | Hard conflicts 0 against the 147 installed jars. Armory jar has 0 Mixin rows. Spell Engine: 211 rows, no same-method pair with the installed index | 4 read for Mixins (Armory 0 rows, Spell Engine 211, Spell Power 9, Armor Model API 2) plus RWA 60 rows (optional, not installed); rows in `data/candidate-mixins.tsv` |
| Armor Set Bonuses 20.17.1 (sha1 b25a346d...) | Read: jar (no public repository) | Release 2026-11-20 (Measured). Modrinth updated 2026-11-26 (Measured) | 383,089 / 11,222,788 (cfwidget, Measured) | Forge jar; needs Architectury 9.1.12+ (installed 9.2.14: in range). License "All rights reserved" (mods.toml) | Hard conflicts 0. No same-method pair with the installed index | 1 |
| No mod | not a mod | not applicable | not applicable | Terramity 0.9.8 installed (21 materials); AttributeFix 21.0.5 installed ("extends the maximum attribute ranges") | not applicable | not applicable |

The "jars scanned" column: the Mixin scan read the candidate jars (`data/candidate-mixins.tsv`, 308 rows from six jars, Armory has none). The overlap check (`mixin_overlap.py`) used the 147 installed jars that have Mixin rows (10,992 rows, `installed-mixins.tsv`).

Similar mods (listed, not profiled; they pass the 1.20.1 Forge filter on Modrinth):

| Mod | Version (date) | DL Modrinth / CurseForge | Requirements | Why not profiled |
|---|---|---|---|---|
| Knight Quest (knight-quest) | 1.9.7 (2026-11-07) | 564,943 / 762,074 | Knight Lib 1.5.0+ (not installed); forge, minecraft | Armor sets, mobs and a quest: the sets overlap Immersive and Armory, its stat use is the same kind |
| Better Tools and Armor (better-tools-and-armor) | 13.0.1 (2026-09-06) | 10,541 / 264,343 | Curios (installed 5.14.1: in range); JEI optional | Armor and tool sets with progression: overlaps the sets above and Terramity's items |
| Epic Knights: Shields, Armor and Weapons (epic-knights-shields-armor-and-weapons) | 10.15 (2026-09-20) | 1,762,872 / not found by slug | Architectury 9.0.8+, Cloth Config 11.0.99+ (both installed; no other library) | Shields are the obvious use and Spartan Shields covers them; its armor part overlaps the sets above |
| Reforged Armor (reforgedarmor) | 2.0.0 (2026-10-30) | 476 / not found | none | Armor abilities (dash, double jump): Terramity already has H ability, C slam and V dash |

If the caller counts these four as candidates, the count is 7 and the fan-out stop applies (see the report).

## Step 2: issues

- Required libraries: Immersive needs none. Armory needs Spell Engine, Spell Power and Armor Model API (all three to add), and Ranged Weapon API for two of its 2-piece bonuses (optional, not installed: those bonuses do nothing). Installed libraries in range: Cloth Config 11.1.136 (Spell Engine needs 11.1.106+), PlayerAnimator 1.0.2-rc1 (Spell Engine: any), Curios 5.14.1 (Spell Engine: optional 5+), Architectury 9.2.14 (ASB: 9.1.12+). Sides: all three are `client_and_server` (Measured, Modrinth).
- Same function installed: Terramity (armor sets, abilities). Iron's Spells is installed (Measured, installed index); Spell Engine would be a second spell system beside it. Armory's 4-piece spells use Spell Engine's hotbar.
- Key defaults (Measured by reading, `.claude/refs/notes.md:11` rule): Immersive: none. Armory: none of its own; Spell Engine ships `bypass_spell_hotbar` = `GLFW_KEY_LEFT_ALT` (read from `Keybindings.java`), which the rule restricts; the spell hotbar keys 1 to 9 and `tooltip_details` are unbound. ASB: Left Control (tooltip, not restricted but it is the TACZ interact modifier: holding Ctrl shows the tooltip, inference), N and M (not in the restricted list).
- Rendering and models: Immersive has about 90 classes with armor, cape and item render mixins and custom piece models (not measured in game). Armory draws its sets through Armor Model API with 12 geo models (not measured). ASB: no models.
- Worldgen or Distant Horizons: none of the three adds worldgen data (Measured: data folders hold loot modifiers and recipes only). Loot injection only.
- Shaders (Oculus): not tested. The overlap with Oculus is the `CapeLayer.render` inject (shared, not hard).
- Hardcore balance: Immersive gives mobs its armor at 50% per slot on equipment levels 0 to 4 and the effects run on them too; Divine cancels one hit per minute at full set. ASB defaults (Strength I, Resistance I, Fire Resistance) are strong in a hardcore run. These are code reads, not played.

## Step 3: features

- Purpose and category: Immersive: armor sets with effects (armor category). Armory: RPG armor sets with set bonuses through Spell Engine (magic and RPG category). ASB: set bonuses for existing armor (balance category).
- What it does: Immersive: 10 sets, 40 items, 10 effects, mob equipment, loot injection, HUD features (not read). Armory: 16 sets, 64 items, per-piece attributes, 16 two-piece and four-piece bonuses, smithing upgrades (need RPG Series mods). ASB: five default sets, configurable bonuses with conditions, chance and duration, a tooltip key and two toggle keys.
- What it does not do: Immersive: no weapons, no tools, no spells, no worldgen. Armory: no crafting without Paladins, Wizards, Archers and Rogues; the Ranged Weapon bonuses need that mod. ASB: no items, no default bonus for modded sets.
- How it works: Immersive: attribute modifiers per slot plus per-hit effects through the damage mixin (see A). Armory: Spell Engine attributes and spells. ASB: per-set bonuses applied while the set is worn, with conditions.
- Latest release: Immersive 2026-11-27 (1.20.1), Armory 2026-09-28, ASB 2026-11-20 (all Measured).
- Downloads: see Checks.
- Defaults that matter: Immersive: effects on, lootChance 0.025, mob chance 0.5. Armory: client config (`ArmoryClientConfig`) and the set defaults in `ArmorSetConfig` (values not read). ASB: five default sets (above).

## Step 4: best

Conclusion per candidate (the user decides):

- Immersive Armors: hold. It is the only candidate with no library and no key or Mixin conflict, and it adds visible sets and effects. Its numbers stay at vanilla diamond level for armor (20), and Terramity already has 34. The decision to make is the mob equipment (50% per slot on tiers 0 to 4) and the effects (`enableEffects`), which change hardcore balance.
- Armory (RPG Series): reject for this pack now. Its sets cannot be crafted without four RPG Series mods that are not installed (Measured). It brings three libraries, a second spell system beside Iron's Spells, and a key default (left Alt) that the key rule restricts. Its effects are real only with Spell Engine's spells.
- Armor Set Bonuses: hold. It is the lightest add (99 KB, no items, Architectury already installed, no Mixin conflict) and the most direct for "how much": Strength I, Resistance I and +4 max health are its defaults. The defaults cover vanilla armor only, so Terramity's sets would need config work. Its key defaults are free (N, M) except the Left Ctrl tooltip.
- No mod: this is the current state. Terramity covers the armor points (up to 34), AttributeFix covers the attribute caps. The gap is effects and set bonuses, which the three candidates add.

Weights: not used. The candidates differ in kind (sets and effects, spells, bonuses), so no close numeric tie exists.

## Settings needed (only if the user adds one)

- Immersive: `lootChance`, `mobEntityUseImmersiveArmorChance` and `enableEffects` are gameplay settings, so they belong in `config/` (enforced) per the CLAUDE.md rule. The HUD and glint settings are client-side and belong in `config/defaultoptions/extra/config/`. The config file name was not read.
- Armory: the Spell Engine `bypass_spell_hotbar` binding must be unbound or moved off left Alt (key rule). Spell Engine and Spell Power are needed.
- ASB: the default set config is created at first launch. A shipped set for Terramity would need the item IDs in its config (inference). The tooltip key is Left Control.

## Not checked

- In-game behaviour and balance: nothing was run.
- Spell numbers of Armory's 16 four-piece spells (`data/armory_rpgs/spell/*.json`) and the Spell Power base values (MULTIPLY_BASE effect on a zero base is unknown).
- Armory's per-piece assignment for every set (warrior, rogue and archer families are listed, not tabulated per piece), haste_t3, and the duplicate-UUID handling of Spell Engine modifiers.
- Armory loot reach (Spell Engine fallback, default on) and the contents of its loot tier tags.
- Immersive: the `antiSkeleton` behaviour, the HUD features, the level distribution of mob equipment, and the render cost.
- ASB: the operation of the leather +3 bonus and the default JSON values beyond the constructors; the config path.
- Terramity: its set bonuses (only the armor values were read); the ReveriumPaladin chest value may be a typo.
- Vanilla netherite KB (0.1 per piece, read from the wiki wording).
- CurseForge downloads of Immersive come from a page read (WebFetch), not an API count.
- Shader and Embeddium runtime: not tested.
- Knight Quest, Better Tools and Armor, Epic Knights and Reforged Armor: listed, not profiled.

## Files

- `.claude/refs/comparisons/armor-enhancement/comparison.md` (this file)
- `.claude/refs/comparisons/armor-enhancement/scripts/`: `mixin_scan.py`, `mixin_overlap.py` (from `magic-systems`), `fetch_mr.py` (Modrinth download with SHA-1 check), `calls_with_args.py` (constant arguments of method calls from javap output), `material_consts.py` (constants of armor material methods), `recipes_summary.py` (recipe JSON summary)
- `.claude/refs/comparisons/armor-enhancement/data/`: `candidate-mixins.tsv` (308 Mixin rows of the candidate jars), `overlap.md` (overlap with the installed index), `terramity-material-classes.txt` (the 21 class names read)
- Work directory (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/armor-enhancement/` (jars in `jars/`, extracted jars in `x/`, source clones in `src/`, Modrinth JSON in `api/`, the installed index linked as `installed/` and `installed-mixins.tsv`)

Decision: pending (user).
