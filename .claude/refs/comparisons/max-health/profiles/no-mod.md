# Profile: no mod (slug `no-mod`)

Topic: max-health. Candidate: "no mod" (add nothing). Facts only, no ranking. Dates counted: 2026-12-02. Nothing was run in the game or on a server; every number below is read from a jar, a source tree, a config or a record, or computed from a formula.

Evidence outside the repository (work dir `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health`, folder `no-mod/`):
- `scan.json`, `summary.txt`, `samples.txt`: read-only scan of the 188 installed jars (zip entries, nested jars, class constant pools) for references to `Attributes`, `LivingEntity`, `Player`, `Mob`, `MobEffects` and health strings (`scan_health.py`, `summarize.py`).
- `refclasses.py`, `grepjar.py`: list the classes that reference a field, print matching lines. `javap` reads class files; nothing was executed.
- `src-attributefix` (1.20.1 branch, `3cecc17`, 2026-02-11), `src-improvedmobs` (1.20.1 branch, `029b8c2`, 2026-06-19), `src-l2hostility` (default branch, `a799baf`, commit message "2.5.19", 2026-03-26): shallow clones.
- `extract/maidspell-mod.jar`: a nested jar copied out of the Touhou Little Maid Spell jar (read only).

**Stopper: none.** There is no file, so the Forge 1.20.1 build check does not apply.

Field mapping used below (Measured by reading the bytecode): `Attributes.f_22276_` is `MAX_HEALTH` (AttributeFix's static initializer and Improved Mobs' `EventCalls` use it with the constants 1000000.0 and 0.016, in the order of their sources); `f_22281_` is `ATTACK_DAMAGE`; `f_22279_` is `MOVEMENT_SPEED`; `f_22278_` is `KNOCKBACK_RESISTANCE`; `f_22282_` is `ATTACK_KNOCKBACK`; `f_22284_` is `ARMOR`; `f_22285_` is `ARMOR_TOUGHNESS`. On `AttributeInstance`: `m_22115_` is `getBaseValue` and `m_22100_` is `setBaseValue` (Improved Mobs calls `getBaseValue` in `Utils.modifyAttr`, as its source does), `m_22125_` is `addPermanentModifier`.

## 1. Identity

- Name: no mod (the option of adding nothing and reading the installed options and the vanilla settings). Slug: `no-mod`. Kind: no mod (no jar, no metafile, no key, no config of its own).
- Modrinth: none. CurseForge: none. Repository: none. Official site and wikis: none (no project).
- Repositories of the installed options read here (Measured: Modrinth `source_url`): AttributeFix https://github.com/Darkhax-Minecraft/AttributeFix, Improved Mobs https://github.com/Flemmli97/ImprovedMobs, L2 Hostility https://github.com/Minecraft-LightLand/L2Hostility. Terramity has no repository on Modrinth (Measured: `source_url` is null).

Installed options that this profile reads (slug from `.claude/refs/list.md`; side from `mods/*.pw.toml`; loader from each jar's `META-INF/mods.toml`, Measured by reading):

| Option (slug) | File in `installed/` | Loader in `mods.toml` | Side | Role for max health |
| --- | --- | --- | --- | --- |
| AttributeFix (`attributefix`, `.claude/refs/list.md:113`) | `AttributeFix-Forge-1.20.1-21.0.5.jar` | javafml `[47,)` | both | the attribute cap |
| Improved Mobs (`improved-mobs`) | `improvedmobs-1.20.1-1.13.7-forge.jar` | javafml `[47,)` | both | mob health |
| L2 Hostility (`l2hostility`) | `l2hostility-2.5.19.jar` | javafml `[46,)` | both | mob health; a curse for the player |
| L2 Complements (`l2-complements`) | `l2complements-2.6.1.jar` | javafml `[47,)` | both | Sculkium armor (player) |
| Terramity (`terramity`) | `terramity-0.9.8-forge-1.20.1.jar` | javafml `[47,)` | both | accessories (player) |
| Aether (`aether`) | `aether-1.20.1-1.5.2-neoforge.jar` | javafml `[47,)` | both | life shards (player) |
| Botania (`botania`) | `Botania-1.20.1-456-FORGE.jar` | javafml `[47,)` | both | Ring of Odin (player) |
| Iron's Spells (`irons-spells-n-spellbooks`) | `irons_spellbooks-1.20.1-3.16.4.jar` | javafml `[47,)` | both | upgrade orbs (player) |
| PlayerRevive (`playerrevive`) | `PlayerRevive_FORGE_v2.0.31_mc1.20.1.jar` | javafml `[46,)` | both | death, no max health |

The Aether file name says `neoforge`, but its `mods.toml` is a Forge file (javafml, `[47,)`, depends on `forge`, `curios` and `minecraft`), and there is no `neoforge.mods.toml` (Measured by reading).

## 2. Release

Not applicable: there is no file. The option jars above each carry a Forge `mods.toml` (javafml). None was run, so acceptance by Forge 47.4.28 is not verified (inference from the ranges).

## 3. Downloads and future

Not applicable to "no mod" (no download count). Status of the options read here:
- Modrinth downloads (2026-12-02, Measured by the API): AttributeFix 23,766,458; Improved Mobs 659,529; L2 Hostility 2,966,326; Terramity 2,435,982.
- Modrinth `updated` (Measured by the API): AttributeFix 2026-09-25; Improved Mobs 2026-11-19; L2 Hostility 2026-03-26; Terramity 2025-01-05.
- Git (Measured by `git ls-remote` and the clones): AttributeFix 1.20.1 head `3cecc17` (2026-02-11), jar 21.0.5 released 2026-02-12 (`.claude/refs/comparisons/difficulty-mods/libs.csv:30`); Improved Mobs 1.20.1 head `029b8c2` (2026-06-19, "changelog + version bump"), jar 1.13.7 released 2026-06-19; L2 Hostility head `a799baf` (2026-03-26, commit "2.5.19"), the same version as the jar.
- Terramity: no release since 2025-01-05 and a pending "v1.0 rework" that may break items or saves (inference from `.claude/refs/notes.md:295`).
- The authors' stated direction was not read; it is not needed for "no mod".

## 4. Function

### 4.1 Vanilla values and the cap

- Vanilla player max health: 20 (10 hearts) at the start. Claimed: Mojang's value; the Minecraft jar is not in the pack, so it was not read.
- Vanilla `minecraft:generic.max_health` bounds: minimum 1.0, maximum 1024.0. Claimed: Mojang's declaration; not in the installed jars, so not read.
- AttributeFix changes the cap (Measured by reading the source and the jar's bytecode):
  - `AttributeConfig.NEW_DEFAULT_VALUES` gives `Attributes.MAX_HEALTH` a maximum of 1,000,000 (jar: the static initializer pushes `1000000.0` for `f_22276_`). Five entries in total: MAX_HEALTH, ARMOR, ARMOR_TOUGHNESS, ATTACK_DAMAGE and ATTACK_KNOCKBACK (`f_22276_`, `f_22284_`, `f_22285_`, `f_22281_`, `f_22282_`), each 1,000,000. The minimum is not changed.
  - The file is `config/attributefix.json` (`MOD_ID = "attributefix"`). It is generated on the first load and then read at `FMLLoadCompleteEvent`. `applyChanges` sets the maximum (and the minimum) of every ranged attribute in the file whose value differs from the declared one. Every ranged attribute gets an entry; only the five above differ from vanilla on a new file.
  - No `attributefix` file is shipped in `config/` (Measured: `config/` listing). Effective cap on a fresh instance: 1,000,000 for `minecraft:generic.max_health` (inference from the code; not run in the game).
  - The `enabled` flag of each entry is written (true only for the `minecraft` namespace) but `applyChanges` never reads it (Measured by bytecode: no reference outside `Entry`). `Entry.isEnabled()` calls itself; no caller was found (Measured by reading; dead code).
  - AttributeFix does not change the base value (20). It only raises the ceiling.
- Vanilla `/attribute` clamps a base value to the attribute's minimum and maximum (Claimed: vanilla code, not read here).

### 4.2 Installed sources that raise or lower the player's max health

None of these is on for a fresh character: each needs an item, a shard, a curio slot or equipped gear (inference from the code paths read). Measured by reading the bytecode unless marked.

Terramity 0.9.8 (accessories in a Curios slot). On equip the mod sets the base value to `getBaseValue() + x`, and on unequip `getBaseValue() - x` (Measured: `AmbrosiaBaubleIsEquippedProcedure`, `...UnequippedProcedure`, and the others of the list). Base-value edits, not modifiers.

| Item (procedure) | Max health base on equip | Other attribute on equip |
| --- | --- | --- |
| Chthonic Nectar | +20 | none |
| Ambrosia | +8 | none |
| Celestial Brew | +4 | none |
| Gold Medal | +4 | STEP_HEIGHT_ADDITION +0.6 |
| Holy Heart Necklace | +6 | none |
| Nyx's Necklace | +4 | none |
| Purity Pendant | +4 | none |
| Solar Safeguard Pendant | +4 | none |
| Honey Necklace | +2 | none |
| Radiant Honey | +2 | none |
| Carton of Chocolate Milk | -2 | MOVEMENT_SPEED +0.025 |
| Carton of Glowberry Milk | -4 | MOVEMENT_SPEED +0.065 |
| Carton of Sweetberry Milk | -4 | MOVEMENT_SPEED +0.05 |

- The Russian lang file gives the same numbers in words (Claimed: "+8 health units", "+6", "+4", "+2", "-2 max health", "-4 max health"). The English lang file has no max-health text for these items.
- Life Ring, Life Ring + and Chaos Heart Ring: the Russian lang file says +4, +4 and +6 max health (Claimed). No class of the jar references `MAX_HEALTH` for them, and no data file carries `max_health` for them, so the mechanism was not found (Not checked).
- Music Sheet of Resilience: Health Boost III for 60 seconds (Claimed: en_us patchouli text). A temporary effect, not a max-health change.
- Terramity also has `CuriosBugFixProcedure`, which references `MAX_HEALTH` with a table of constants (2, 3, 4, 6, 8, 10, 20 and others). Its effect was not read.

Aether 1.5.2 (life shards, consumed):
- The "Life Shard health increase" modifier is `lifeShardCount × 2.0`, ADDITION (Measured by reading `getLifeShardHealthAttributeModifier`): +1 heart (2 HP) per shard.
- Server config `maximum_life_shards` (SERVER type, so stored per world; default 10, Measured: `bipush 10` in the constructor). At the default: +20 HP (10 hearts). The lang text says "You can only use a total of %s Life Shards" (Claimed).
- `handleLifeShardModifier` removes and re-adds the modifier. Aether calls `m_22118_` for the add; Improved Mobs' permanent add is `m_22125_`. So the Aether modifier is probably transient, re-applied by the mod (inference).
- Found in Gold Dungeons (Claimed: `lore.item.aether.life_shard`).

Botania 456: `RingOfOdinItem.getEquippedAttributeModifiers` adds MAX_HEALTH `Odin Ring` +20.0, ADDITION (Measured by reading): +10 hearts while worn. The relic carries the advancement `challenge/odin_ring` (Measured: string in `RelicImpl`). Where it is obtained was not read.

L2 Complements 2.6.1 (Sculkium armor): each worn piece adds a MAX_HEALTH ADDITION modifier. Head and feet +4.0; chest and legs +6.0 (Measured by reading `makeModifiers`, which picks the second amount for the chest and legs slots, and `modify`). A full set gives +20 HP (inference: four pieces). Where it is obtained was not read.

L2 Hostility 2.5.19 (player side, from the source at `a799baf`):
- Curse of Pride (curse curio): MAX_HEALTH MULTIPLY_BASE with `prideHealthBonus` × the wearer's level. Default 0.005 per level (Measured by reading `LHConfig` and `CurseOfPride`). The Operation adds a share of the base value, not of the total: at level 100 it adds 50 % of the base (10 HP on 20), not 50 % of the total (inference from the operation order; the order is the vanilla rule, Claimed).
- Ring of Life: caps one hit at `ringOfLifeMaxDamage` (0.9) of max health. Not a max-health change (Measured by reading).
- Ring of Healing: heals `ringOfHealingRate` (0.05) of max health in `curioTick`; the per-second gate was not read (Measured by reading; the config comment says "every second", Claimed).

Iron's Spells 3.16.4 (upgrade orbs on armor and spell books):
- The health orb's data file sets `minecraft:generic.max_health`, ADDITION, amount 2.0 (Measured by reading): +1 heart per orb on the upgraded item.
- An orb of an attribute is made from a base orb and 8 runes of that attribute (Claimed: patchouli text, `late_game.json`). Armor and spell books are upgradeable by default (Claimed, same text).
- Upgrades per piece: `maxUpgrades` (SERVER config, default 3; Measured: `iconst_3` and the config comment "Default: 3"). So up to 3 health orbs per piece: +6 HP per piece (inference from 3 × 2.0). The modifier applies to the worn item (inference from `ServerPlayerEvents.handleUpgradeModifiers`).

Maids (not the player): `EntityMaid` and `FavorabilityManager` (Touhou Little Maid 1.5.3) and the DreamCat Crystal bauble (Touhou Little Maid Spell 1.9.4.0, class in the nested `META-INF/maidspell/maidspell-mod.jar`) reference `MAX_HEALTH`. The bauble applies `dream_crystal_hp` MULTIPLY_TOTAL 0.5 to the maid through `IMaidBauble` (Measured by reading). It does not change the player.

Mekanism 10.4.16.80: the only `MAX_HEALTH` class is `EntityRobit` (a pet). MekaSuit has `ModuleDamageAbsorbInfo` (damage absorption, not max health; constants not read).

Mob and boss classes only (Measured by class names): Ad Astra (Moon and Mars mobs), Ice and Fire CE (dragons, hydras, mobs), Cataclysm (bosses and mobs), Twilight Forest (mobs; the Charm of Life classes have no `MAX_HEALTH` reference, its effect not read), Superb Warfare (entity companions; its nested geckolib example class is the only other match), Simply Swords (minions and the Caelestis breach boss), Doggy Talents Next (dogs), Vanilla Backport (wolves and horses), Sophisticated Backpacks (mobs that carry a backpack), True Ending (dragon, through `mcfunction`), Mowzie's Mobs (bosses), Clanging Howl (mob buffs), Guard Villagers and Simple Enemy (units). Spartan Shields has no reference to `MAX_HEALTH`.

### 4.3 Absorption, regeneration and heart effects (no max-health change)

- Iron's Spells: the Fortify effect "Provides absorption hearts" (Claimed, lang); spells Heal, Cloud of Regeneration and Devour (Devour: "temporarily gain additional max HP" on a kill, Claimed, guide text; not read).
- Terramity: Ring of Rejuvenation (Regeneration I for 5 seconds under 25 % or 50 % of max health), Crystal Heart rune (Regeneration II for 8.5 seconds), Music Sheet of Resilience (Health Boost III for 60 seconds) (all Claimed, lang).
- Botania: brewery potions named Absorption and Regeneration (Measured: `LibBrewNames` has the constant; effects not read).
- Aether: Regeneration Stone "Regenerates Health" (Claimed, tooltip).
- Simply Swords: runic powers Shielding and Ward (absorption; Claimed, oracle docs; not read).

### 4.4 Mob side (computed from the formulas; not run)

Improved Mobs 1.13.7 (time based; Measured by reading the source and `EventCalls` in the jar):
- Health: the added value is `healthIncrease × 0.016 × difficulty`, capped at `healthMax − 1`; it is added as ADDITION of `base × value`; then the mob's health is set to its max. So the multiplier is `1 + min(0.016 × difficulty, healthMax − 1)`, and the cap `Max Health Increase` is a multiplier (17.0 means health × 17). Defaults: `healthIncrease` 1, `healthMax` 5, `roundHP` 0.5 (Measured: `Config.java`, `ConfigSpecs.java`).
- Difficulty: +0.1 every 2400 ticks (one Minecraft day = 24,000 ticks gives +1), up to the config's maximum (Measured: the `timeDiff / 2400` logic and the config comment). A delay at the start exists (`difficultyDelay`; its default was not read).
- `useScalingHealthMod` is forced to OFF when the Scaling Health mod is not loaded (Measured by reading `ConfigLoader`), so the health step runs here.
- The pack ships `config/improvedmobs/common.toml` with `Difficulty Increase` ["0.0-0.1", "1000.0-0.0"] and `Max Health Increase` 17.0 (Measured by reading the file). The default maximum difficulty is 250, so the default cap 5 is reached at day 250 and the pack's cap 17 at day 1000 (inference from the formula).

L2 Hostility 2.5.19 (progress based; defaults read from `LHConfig`, `TraitManager`, `LHConfigGen`, Measured by reading):
- Health: `factor = level × healthFactor`, linear (`exponentialHealth` false), times the entity's `healthScale` (1 for the default entries), applied as MULTIPLY_TOTAL. So health × (1 + 0.03 × level). `healthFactor` 0.03 (default).
- Level: `mean = base + difficulty × scale`, Gaussian with the variation, clamped to `[min, cap]`. The global cap `maxMobLevel` is 3000 (default). Defaults by dimension: Overworld base 0, variation 4, scale 1; Nether 20, 9, 1.2; End 40, 16, 1.5; unmapped mod dimensions 20, 16, 1.5 (`defaultLevelBase` 20, `defaultLevelVar` 16, `defaultLevelScale` 1.5).
- The player's L2 difficulty, which feeds `difficulty`, was not computed (needs the player's progress; not in the records).

Zombie, base 20 HP (Claimed base: vanilla). Computed, not run:

| Source | Setting | Health |
| --- | --- | --- |
| Improved Mobs, default cap 5 | day 62.5 (x2) / 125 (x3) / 250 (x5) and later | 40 / 60 / 100 HP, stays at 100 |
| Improved Mobs, pack cap 17 | day 250 (x5) / 500 (x9) / 1000 (x17) | 100 / 180 / 340 HP |
| L2 Hostility, default | level 20 (x1.6) / 50 (x2.5) / 100 (x4) / 150 (x5.5) / 200 (x7) | 32 / 50 / 80 / 110 / 140 HP |
| L2 Hostility, `maxMobLevel` default | level 3000 (x91) | 1,820 HP |
| Both, pack cap 17 and L2 level 100 | day 1000 | 20 × 17 × 4 = 1,360 HP |
| Both, default cap 5 and L2 level 20 | day 250 | 20 × 5 × 1.6 = 160 HP |

- Combined: Improved Mobs' ADDITION is applied before L2's MULTIPLY_TOTAL, so the health is `base × IM × (1 + 0.03 × level)` (inference from the vanilla operation order, Claimed).
- One Minecraft day is 20 minutes of real time at normal speed, so day 1000 is about 333 hours of play (inference; skipped time is counted only if the Improved Mobs switch for skipped time is on, not read).
- Clanging Howl's own scaling and Terramity's bosses are not in these numbers (`.claude/refs/issues.md:296`, `:371`).

### 4.5 Routes without a mod

| Route | Effect on max health | Lasts for | Notes |
| --- | --- | --- | --- |
| `/attribute <player> minecraft:generic.max_health base set <n>` (operator, cheats) | sets the base; the effective value is clamped by the attribute maximum (1024 vanilla; 1,000,000 with AttributeFix) (Claimed for the clamp) | the player's data in this world (inference: base values are saved with the player) | not in the pack; typed by hand |
| `/attribute ... modifier add` | a modifier; permanent or transient depends on the command (inference) | the player's data | same |
| `/effect give <player> minecraft:health_boost` | temporary max health (Claimed: +4 per amplifier level) | until the effect ends | not persistent |
| Datapack (function, or loot `set_attributes` on an item) | items or player commands | the world's datapacks (inference) | the pack has no datapack channel; Open Loader is not installed (`.claude/refs/notes.md:180`) |
| KubeJS | scripts | the world | not installed; AttributeFix issue #78 is about KubeJS attributes (Claimed, tracker title) |
| `config/attributefix.json` | caps only; not the base | `config/` (all worlds, overwritten on update) | not shipped; generated on first launch |
| Aether `maximum_life_shards` | +2 HP per extra shard | SERVER: stored per world; `defaultconfigs/` for new worlds only | not shipped |
| Iron's `maxUpgrades` | +2 HP per extra orb per piece | SERVER: per world | not shipped |
| L2 Hostility `healthFactor`, `prideHealthBonus` | mobs (`healthFactor`) and the curse (`prideHealthBonus`) | COMMON: `config/` if shipped | not shipped (defaults) |
| Improved Mobs `Max Health Increase` | mobs only | `config/` | shipped: 17.0 |

Config placement follows the rules in `CLAUDE.md` (`config/` is enforced, `defaultconfigs/` applies to new worlds only, `extra/config/` only when the file does not exist yet). Those are the pack's own rules; the Forge config types above come from the jars (Measured by reading `registerConfig`).

### 4.6 Death handling (none changes max health)

- PlayerRevive 2.0.31 (installed): a bleeding player is revived at `healthAfter` 2 HP (1 heart) after `bleedTime` 1200 ticks; `bleedInSingleplayer` is shipped as `true` (`.claude/refs/settings.md:421-423`, read from the jar earlier; not re-read here).
- GraveStone Mod (installed): no health change; its server defaults are kept (`.claude/refs/settings.md:424`).
- Goety (not installed; on the open branch `add/model-gap-fix-better-fps`, not in the index): the Totem of Souls cancels a lethal hit when a full Totem is worn, held or in the off-hand; the player goes to 1 HP with Regeneration for 900 ticks, Absorption for 100 ticks and Fire Resistance for 800 ticks, and the souls reset (`.claude/refs/comparisons/magic-systems/profiles/goety.md:88`, Measured by reading the source at `27aa9136`). Arca (`arcaUndying`, `arcaLichUndying`): a lethal hit is cancelled with an Arca set and Soul Energy, and `maxSouls` is removed (`goety.md:89`, partly traced).
- Occultism (not installed; same branch): the Guardian familiar cancels a lethal hit while it has lives: the player's health is set to 1, the effects are removed, Regeneration II for 10 s and Absorption II for 5 s are given, and the guardian loses one life. Lives: random 1 to 5 at spawn, plus 1 per blacksmith upgrade up to 5 (`.claude/refs/comparisons/magic-systems/profiles/occultism.md:87`, Measured by reading).
- None of these changes max health. They change the outcome of a lethal hit: a second life at 1 HP. For hardcore: they are extra lives, and their interplay with PlayerRevive and GraveStone was not tested (`goety.md:140`, `goety.md:196`).

### 4.7 Summary of the kinds present (facts only)

- Per-item additions: Sculkium armor (+4 to +6 per piece), Odin ring (+20), Iron's health orbs (+2 each, up to 3 per piece).
- Base-value edits by accessories: Terramity (+2 to +20, and -2 to -4 for three milks), reverted on unequip.
- Consumable progression: Aether life shards (+2 each, 10 by default).
- Level-scaled player bonus: L2 Hostility's Curse of Pride (0.5 % of base per level by default).
- Temporary effects: Health Boost (Terramity's sheet), absorption and regeneration effects; they do not change the max.
- Death saves: Goety, Occultism (not installed), PlayerRevive (installed, revive at 2 HP).
- The cap is not a practical limit for these sources (inference): 1,000,000 with AttributeFix, against single bonuses of 20 HP (Chthonic Nectar, Odin ring) and an Aether total of 20 HP at the default.

## 5. Defaults

| Setting | Default | Shipped now | Effect |
| --- | --- | --- | --- |
| AttributeFix maximum of `minecraft:generic.max_health` | 1,000,000 (AttributeFix's code) | no file in `config/` | the cap; vanilla is 1024 (Claimed) |
| Aether `maximum_life_shards` | 10 (2 HP each) | none | +20 HP at 10 shards |
| Iron's `maxUpgrades` | 3 | none | up to 3 health orbs per piece |
| Terramity bauble values | fixed in code | none (`.claude/refs/settings.md:447`) | no config |
| Botania Odin ring, L2 Complements Sculkium | fixed in code | none | no config |
| L2 Hostility `healthFactor` | 0.03 (linear) | none | mob health per level |
| L2 Hostility `maxMobLevel` | 3000 | none | mob level cap |
| L2 Hostility `prideHealthBonus` | 0.005 per level | none | Curse of Pride |
| L2 Hostility `ringOfLifeMaxDamage`, `ringOfHealingRate` | 0.9, 0.05 | none | Ring of Life, Ring of Healing |
| Improved Mobs `healthIncrease` | 1 | not shipped (the file sets `healthMax` only) | scales the 0.016 rate |
| Improved Mobs `Max Health Increase` | 5 | `config/improvedmobs/common.toml`: 17.0 | the multiplier cap |
| Improved Mobs `Difficulty Increase` | to 250 | `config/improvedmobs/common.toml`: to 1000 | the difficulty ceiling |
| Improved Mobs `useScalingHealthMod` | ON, forced OFF without Scaling Health | not shipped | the health step runs |
| PlayerRevive `healthAfter` | 2 HP (`.claude/refs/settings.md:423`) | `config/playerrevive.json` sets `bleedInSingleplayer` only | revive at 1 heart |
| Vanilla start | 20 | — | Claimed |

- Main feature on by default: the AttributeFix cap (on), the Improved Mobs and L2 Hostility scaling (on, both `side = "both"`). The player's sources need an item, a shard, a curio or gear: none is on at a fresh character (inference).
- Key bindings: none is needed for any source above, so the key rule of `.claude/refs/notes.md` is not touched. Terramity's seven keys are not health-related.

## 6. Dependencies and side

Required dependencies (Measured by reading each `mods.toml`; optional ones marked):
- AttributeFix: none beyond Forge and Minecraft.
- Improved Mobs: TenshiLib `[1.20.1-1.7.2,)`.
- L2 Hostility: L2 Library `[2.5.0,)`, L2 Complements `[2.6.1,)`, Curios `[5.3.4,)`, Patchouli `[1.20.1-81-FORGE,)`; optional Cataclysm `[2.02,)`.
- L2 Complements: L2 Library `[2.5.0,)`; optional L2 Hostility `[2.4.20,)` and Curse of Pandora `[2.4.15,)`.
- L2 Library: optional Curios `[5.8.0,)`.
- Terramity: every entry is optional (Curios API, Caelus, Caelus API, Curios, Patchouli, GeckoLib, JEI). Its baubles need Curios to be worn (inference).
- Aether: Curios `[5.3.1+1.20.1,)`.
- Botania: Patchouli `[1.20.1-83,)`, Curios `[1.20.1-5.4.2,)`; optional Garden of Glass, CraftTweaker, Ears, vMinus.
- Iron's Spells: PlayerAnimator `[1.0.2-rc1+1.20,)`, GeckoLib `[1.20.1:4.8.2,)`, Curios `[5.14.1+1.20.1,)`, Iron's Lib `[1.20.1-2,1.20.1-3)`.
- PlayerRevive: CreativeCore `2.11.20` (bare range, `.claude/refs/issues.md:343`).
- Required entries are installed (Measured by folder names). Optional entries that are not installed: Curse of Pandora, Garden of Glass, CraftTweaker, Ears and vMinus (Measured by folder names). Terramity's optional entries: the folders for Curios, Caelus, Patchouli, GeckoLib and JEI are installed. The version ranges were not re-checked here, except the ones the records already cover.

Sides (Measured from `mods/*.pw.toml`): all of AttributeFix, Improved Mobs, L2 Hostility, L2 Complements, L2 Library, Terramity, Aether, Botania, Iron's Spells, PlayerRevive and GraveStone are `side = "both"`. Improved Mobs' own `mods.toml` says `side="BOTH"` (`.claude/refs/notes.md:176`). So the server must carry them too (inference from `both`).

## 7. Conflicts with the installed mods

For "no mod": which installed mod's option, its default, and what the pack ships now.

Options that do the same job (the same route):
- Cap route: AttributeFix is the only installed one. Max Health Fix (Darkhax, same author; not installed, `candidates.md:58`) would raise the same cap. Shipped: nothing in `config/`. A second cap mod is not needed (inference).
- Base-health route (set the starting health by config): Customizable Player Health, Heart Balance, Scaling Health (not installed; `candidates.md` lists them). None is installed.
- Items and gear that add hearts: Terramity (base edits), Aether (ADDITION shards), Botania (ADDITION ring), Iron's (ADDITION orbs), L2 Complements (ADDITION armor), L2 Hostility (curse). Whether any two of them write the same modifier UUID was not checked. None of them is configured in the pack.
- Mob route: Improved Mobs (time based, `common.toml` shipped) and L2 Hostility (progress based, defaults) both raise mob health and both are installed. `.claude/refs/issues.md:296` said the combined strength was not computed; section 4.4 gives the formula result. No split is shipped (`.claude/refs/notes.md:176`, `:179`).

Interference found by reading:
- Terramity edits the base value; AttributeFix's cap does not bind at these values (the cap is 1,000,000). The only ceiling in the game is the cap itself.
- The Curse of Pride is a share of the base value, so Terramity's base edits change its amount too (inference from the operation).
- Terramity's base edits are reverted on unequip (Measured). A base saved with a worn bauble, then reloaded, could be edited twice or not reverted; `CuriosBugFixProcedure` exists (Measured: class), and no test was run (inference).
- A Mixin hard-conflict scan does not apply to "no mod" (no jar). The class-level check found no installed mod that changes the player's `MAX_HEALTH` other than the sources in 4.2 (the maid classes change maids, not the player).

Stated options of the installed mods and what the pack ships now:

| Option | Default | Shipped in `config/`, `defaultconfigs/` or `.claude/refs/settings.md` |
| --- | --- | --- |
| AttributeFix cap | 1,000,000 | nothing (`config/attributefix.json` not shipped) |
| Aether `maximum_life_shards` | 10 | nothing |
| Iron's `maxUpgrades` | 3 | nothing |
| L2 Hostility (all) | see section 5 | nothing |
| Improved Mobs `Max Health Increase`, `Difficulty Increase` | 5, 250 | `config/improvedmobs/common.toml`: 17.0, 1000 (`.claude/refs/settings.md:367-383`) |
| Terramity, Botania, L2 Complements | fixed in code | nothing (`.claude/refs/settings.md:447`) |
| PlayerRevive `healthAfter` | 2 | `config/playerrevive.json` (`bleedInSingleplayer` true) (`.claude/refs/settings.md:421-423`) |

## 8. Issues

Negative points, with their sources (Claimed unless marked; the tracker pages were read through WebFetch, titles and metadata only, not the issue bodies):
- AttributeFix, cap: #75 "Why 1 million instead of Infinity?" (open, opened 2026-04-21, question); #77 "What is capping my stats?" (closed 2026-07-29, question); #4 "Raise cap from 2^16 to 2^32" (closed); #10 "Mob Properties Randomness not allowing over max cap" (closed, 1.12.2); #34 "[1.19.2] max attribute not working" (closed). Source: https://github.com/Darkhax-Minecraft/AttributeFix/issues.
- AttributeFix, bugs: #66 "generic movement speed max doesnt work" (open, 2025-06-30, bug, unverified); #78 "Attributes registered via KubeJS are unable to be edited" (open, 2026-08-02, bug, unverified); #51 "1.20.1 Apotheosis + AttributeFix" (closed, bug); #14 "[Request] Save max health" (closed, request).
- Improved Mobs: #221 "Zombie health scaling too much" (label unsupported, opened 2023-07-16); #334 "Apotheosis override mob's attribute from Improved Mobs" (label can't reproduce, opened 2025-09-18). Source: https://github.com/Flemmli97/ImprovedMobs/issues. The open issues 326 (difficulty speed wrong on a server) and 354 (deadlock while saving) are recorded in `.claude/refs/issues.md:299` (read earlier).
- L2 Hostility: the open-issue search for "health" returned one issue (#21 "[Trait Suggestion] Flaying"), so no open health report was found (partial list; Claimed).
- Stacking, both mob scalings: `.claude/refs/issues.md:296` (combined strength not computed). Section 4.4 gives the formula result, not checked in game.
- Terramity: no release since 2025-01-05, a pending "v1.0 rework" that may break items or saves (inference, `.claude/refs/notes.md:295`); its bosses have no L2 or Improved Mobs data (`.claude/refs/issues.md:371`).
- Terramity base edits: the risk above (double edit or loss after a reload); not tested (inference).
- Categories: game balance (the mob stack, the cap, +20 HP from single items); complicated (mob numbers depend on two progressions: the day count and the L2 level); bugs (AttributeFix's unused `enabled` and self-calling `isEnabled`, Measured, minor); compatibility (KubeJS attributes, #78, Claimed); heavy: not measured.

## 9. Checks

Func ✓ (read from the jars and sources, sections 4 and 5) · Future – (no candidate) · DL – (no download count for "no mod") · Build – (no file) · Conf ~ (no jar, so no Mixin scan; the 188 installed jars were scanned for `MAX_HEALTH`, absorption, regeneration and heart strings and their class references instead, section 7)

## 10. Not checked

- Vanilla 20, bounds 1 to 1024, and the vanilla clamp of `/attribute`: Mojang's values, not in the pack (Claimed).
- Any formula in game: no run. Persistence of base values and modifiers across death, relog and worlds: not run.
- Improved Mobs `DifficultyData` (the difficulty the mob reads) and `difficultyDelay`'s default; the skipped-time switch.
- L2 Hostility's player difficulty (the input to the level), so the level of a typical mob in this world; and the Gaussian spread beyond the mean.
- Terramity: how the baubles are obtained; Life Ring, Life Ring + and Chaos Heart Ring (no mechanism found); `CuriosBugFixProcedure`'s effect.
- Aether: the place and rate of finding shards; whether the cap is enforced at consumption (not traced); the transient or permanent state of its modifier (inferred from the add method).
- Botania: how the Odin relic is obtained; the brewery Absorption and Regeneration potions; the loonium config (mob side, `data/botania/loonium_config`).
- Iron's Spells: which items accept an orb (the upgradeable whitelist, default armor and spell books), the timing of `handleUpgradeModifiers`, and the SERVER config file name.
- L2 Complements Sculkium armor: how it is obtained. L2 Hostility: the Ring of Healing's per-second gate, and how the curse items are obtained.
- Twilight Forest Charm of Life (no `MAX_HEALTH` reference in its classes; its effect not read); Cataclysm Vitality Ankh; Ice and Fire CE; Mekanism MekaSuit damage absorption; Simply Swords powers; L2 Library's `AttributeConfigGen` (a `MAX_HEALTH` reference, not read); Superb Warfare (no player reference found).
- Forge 47.4.28 acceptance of the options' version ranges: not run.
- Goety, Occultism and their numbers: taken from the magic-systems profiles (not installed; their jars were not read here). PlayerRevive's `healthAfter` and the shipped PlayerRevive config: taken from `.claude/refs/settings.md` (read from the jar earlier).
- Issue trackers: WebFetch summaries of titles and labels (Claimed), not the bodies; the GitHub API was refused for the AttributeFix repository in this session (`gh` 403); the other two were not queried through `gh`.
- The class-level scan finds references, not behaviour: a reference built at run time (a string or reflection) would be missed.
- Mixin scan: not applicable (no jar).
