# Max health: comparison

Topic `max-health`. Question (the user, in Japanese): how much can maximum health be raised, and what kind of enhancement is it. Research date 2026-12-02. Pack: MC 1.20.1, Forge 47.4.28. Synthesis of the six profiles in `profiles/` (five candidates and "no mod") and the candidate list in `candidates.md`.

Nothing was run in a game or on a server. Every number is read from a jar, a source, a config or a record, or computed from a formula. Labels: **Measured** (API, hash, count), **Measured by reading** (bytecode, source, config, data), **Claimed** (author text, listing, lang file, WebFetch summary), **inference** (reasoned, not run), **Checked** (re-read in this synthesis from the jar or the source; scratch in `<work>/synth/`, see section 10), **computed** (arithmetic on the labelled values).

Work dir (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health`.

## 1. What it does and how much

### 1.1 The candidates at their defaults

"Total" is vanilla 20 HP plus the gain, at the cap, for one player.

| Candidate | Gain per step | Cap at defaults | How it is obtained | Kept on death (default) | Config file and defaults | Total at the cap |
| --- | --- | --- | --- | --- | --- | --- |
| Heart Crystals | +1 HP (half a heart) per crystal, base value | `maxLife` 80 HP (40 hearts), 60 crystals | Shards from 10 structure chests (0 to 4 per chest, mean 2). 9 shards make a crystal. Dust has no survival source. 540 shards for the cap, about 270 chest openings (computed) | Kept: `resetOnDeath` false, `lifeLostOnDeath` 0 (Measured by reading) | `config/heart_crystals.json`, written by the mod at first start: `maxLife` 80, `starterLife` 20, `lifeIncrement` 1, `resetOnDeath` false, `lifeLostOnDeath` 0, `addHeartCrystalShardsToDungeonLoot` true | 80 HP (40 hearts), gain +60 |
| Healing Pretty Good | Temporary: +2 HP per Heart Crystal. Permanent: +2 HP per Heart Container. Both are modifiers | 10 of each: 20 HP temporary and 20 HP permanent | Crystal: 6 shards and a Ghast Tear. Container: a Crystal Heart, 2 shards, 4 gold ingots, an Ender Soul (about 1 in 20 Enderman kills at looting 0; 4 to 6 from the Ender Dragon) and a Bottle o' Healing (only a Cleric master trade). Shards come from underground Heart Crystal Blocks (about 19 blocks per 6 shards, computed) | Permanent kept. Temporary lost: the new player starts at 0 (Measured by reading) | `config/healpgood-common.toml` (name inferred): `heartCrystalMax` 10, `heartContainerMax` 10, `healOnRespawn` false, plus the drop keys in section 7 | 60 HP (30 hearts), gain +40. 40 HP after one death |
| Simple Life Crystals | +2 HP (one heart) per crystal, base value | 10 uses per player: 20 HP | Crystal blocks in caves and four small structures. A pickaxe breaks one into the item. No recipe makes the item; the Mini Heart Lantern uses it | Kept: a per-player counter, re-applied at respawn (Measured by reading) | `config/LifeCrystalConfigs.toml`, COMMON, written at first start: `Maximum uses per player` 10.0, `Health per crystal` 2.0, generation keys (section 7) | 40 HP (20 hearts), gain +20 |
| Vital XP | No items. Max health from the XP level: 8 HP plus 2 per 4 levels, capped at `maxHealth` | `maxHealth` 1 to 200 in config. At the default 20 there is no gain over vanilla | Experience level | The stored overflow (locked hearts) is reset. Without keepInventory the level goes to 0 (Claimed, vanilla rule), so the max falls to 8 HP | `config/vitalxp-common.toml` (name inferred): `minHealth` 8.0, `maxHealth` 20.0, `levelsPerHeart` 4, `lockedHeartsEnabled` true | At the defaults: 8 HP at level 0, 20 HP at level 24. With `maxHealth` 40: 40 HP at level 64 (computed). With 200: 200 HP at level 384 (computed) |
| Customizable Player Health | None: one value for every player | Config minimum 1.0, no maximum. The attribute bound applies: 1024 vanilla, 1,000,000 with AttributeFix | Server setting | Not a gain: the value is set again at each login and respawn | `config/customizable_player_health-common.toml`: `defaultMaxHealth` 20.0 (the vanilla value, so no gain) | Any value: 40 gives 40 HP (20 hearts) for every player |

Notes:
- The vanilla start is 20 HP (Claimed).
- Modifier gains stack on top of a base write. Vital XP's cap applies to the base only, so modifiers can take the total above `maxHealth` (inference from the code, section 4.1).

### 1.2 What the pack already gives (no mod)

| Source | Gain | Channel | When it applies | Label |
| --- | --- | --- | --- | --- |
| Terramity, 15 positive accessories | Chthonic Nectar +20, Ambrosia +8, Chaos Heart Ring +8, Holy Heart Necklace +6, Celestial Brew +4, Life Ring + +4, Gold Medal +4, Nyx's Necklace +4, Purity Pendant +4, Solar Safeguard Pendant +4, Life Ring +2, Honey Necklace +2, Radiant Honey +2, Swag Glasses +2, Lava Locket +2. Sum 76 | Base value: +x on equip, -x on unequip | Worn in a Curios slot | Measured by reading (no-mod profile). Checked this synthesis: Life Ring, Life Ring +, Chaos Heart Ring, Swag Glasses, Lava Locket and Honey Necklace; the others agree with the login fix's constants |
| Terramity, 3 negative | Carton of Chocolate Milk -2, Glowberry Milk -4, Sweetberry Milk -4 | Base value | Worn | Measured by reading |
| Aether life shards | +2 each. Server config `maximum_life_shards`, default 10: +20 | ADDITION modifier | Consumed | Measured by reading |
| Botania Ring of Odin | +20 | ADDITION modifier | Worn relic (how it is obtained was not read) | Measured by reading |
| L2 Complements, Sculkium armour | +4 head and feet, +6 chest and legs: +20 for a full set | ADDITION modifier | Worn (how it is obtained was not read) | Measured by reading |
| Iron's Spells health orbs | +2 each, up to 3 per piece (`maxUpgrades` 3): +6 per armour piece, +24 for four pieces | ADDITION modifier | Upgraded item (spell books not counted) | Measured by reading |
| AttributeFix 21.0.5 | Raises the bound of `generic.max_health` to 1,000,000. No base change | Attribute bound | Always | Measured by reading (three profiles agree) |
| Vanilla | 20 base, no config | | | Claimed |

Arithmetic: 20 + 76 + 20 + 20 + 20 + 24 = 180 HP (90 hearts), an upper bound if every source were worn or used at once. Not checked: the Curios slot counts, and how the Odin ring and the Sculkium armour are obtained.

Corrections to the no-mod profile (Checked in this synthesis): Life Ring is +2, not +4 (the Russian lang file says +2 for it; +4 is the Life Ring +). Chaos Heart Ring is +8, not +6 (its equip call is the Ambrosia procedure; the Russian lang file says +6, and the tooltip in the bytecode says +8). Swag Glasses (+2, Radiant Honey procedure) and Lava Locket (+2, Honey Necklace procedure) were missing from the table. The Life Ring's mechanism is the Honey Necklace procedure. The Russian lang file is not a reliable source for these numbers.

### 1.3 The mob side (pack defaults and shipped settings)

Zombie base 20 HP (Claimed, vanilla).

| Setting | Level or day | Multiplier | Zombie HP | Label |
| --- | --- | --- | --- | --- |
| Improved Mobs, shipped `Max Health Increase` 17.0 and `Difficulty Increase` to 1000 | Mob loads at day 250, 500, 1000 | x5, x9, x17 (the cap is `1 + min(0.016 x day, 16)`) | 100, 180, 340 | Checked (source: `Utils.modifyAttr`, `EventCalls`) |
| L2 Hostility, defaults (`healthFactor` 0.03, linear, `maxMobLevel` 3000) | Level 20, 100, 3000 | 1 + 0.03 x level: x1.6, x4, x91 | 32, 80, 1,820 | Checked (source: `TraitManager.scale`, `LHConfig`) |
| Both | Day 1000 and L2 level 100 | x17 x x4 | 1,360 | computed |

- Improved Mobs applies its multiplier once, when a mob first loads: `Utils.modifyAttr` returns when its modifier is already there. A mob that loaded at day 250 keeps x5 (100 HP). The table is for the day a mob loads (Checked).
- The L2 level needs the player's L2 difficulty, which was not computed. Level 3000 is the cap, not a typical value.
- Against the pack's player side (about 180 HP on paper, section 1.2): a zombie that loads late has 340 HP (Improved Mobs) or 1,820 HP (L2 at its cap).

## 2. The candidates and the checks

| Candidate | Slug | Kind | Modrinth / CurseForge downloads | Latest 1.20.1 Forge file | Repository, last commit | Licence |
| --- | --- | --- | --- | --- | --- | --- |
| Heart Crystals | heart-crystals | Consumable, base value | 940,378 / none (the CurseForge slug is another mod) | `heart_crystals-1.0.0-forge.jar`, 2024-06-14 | github.com/n643064/HeartCrystals, `master` 2024-06-14 (1.20.1 code unchanged since) | GPL-3.0-or-later |
| Healing Pretty Good | healing-pretty-good | Consumable, modifiers, drops | 26,823 / 119,431 (Claimed) | `healpgood-1.5.3-all.jar`, 2026-06-01 | github.com/Deadlydiamond98/Healing-Pretty-Good-Forge, 2026-06-01 ("Port finished") | MIT code; art under ARR (section 6, item 8) |
| Simple Life Crystals | simple-life-crystals | Consumable, base value | 17,438 / 141,764 (Claimed) | `simplelifecrystal-1.2.1-1.20.1 (forge).jar`, 2025-04-06 (CurseForge 2025-03-25) | none | All Rights Reserved |
| Vital XP | vital-xp | Level-linked base value | 1,389 / 1,200 (Claimed) | `vitalxp-0.5-1.20.1.jar`, 2026-05-03 | github.com/4dr4ke/Vital-XP, 2026-01-17 (older than the jar) | All Rights Reserved |
| Customizable Player Health | customizable-player-health | Flat base value (server) | 1,983 / 3,298 (Claimed) | `customizable_player_health-1.20.1-1.0.0.jar`, 2025-11-10 | none | MIT |
| Scaling Health (no profile) | scaling-health | Player and mob health by config | 405,359 / 37,690,846 (Claimed) | `ScalingHealth-1.20.1-8.0.2+9.jar`, 2025-04-05 | github.com/SilentChaos512/ScalingHealth, branch 1.20 | listed only (section 8) |

Checks. Marks follow `.claude/refs/comparisons/index.md` (`✓` done, `~` partly, `–` not checked). Conf counts the installed jars read: 188 folders, of which 147 hold Mixin rows (10,992 rows, `installed-mixins.tsv`).

| Candidate | Func | Future | DL | Build | Conf | Gaps |
| --- | --- | --- | --- | --- | --- | --- |
| Heart Crystals | ✓ | ~ (the 1.20.1 code has no commit since 2024-06-14; the author works on 26.x Fabric) | ✓ MR (CurseForge slug is another project) | ✓ `[47,)`, by reading | ✓ 147 with rows, 0 hard; the jar has no Mixin. Value conflict with Terramity (section 4) | Issue #5 open (Claimed) |
| Healing Pretty Good | ✓ | ~ (issues by WebFetch only; the GitHub API refused) | ✓ MR; CurseForge Claimed | ✓ `[47,)`, `[1.20.1,1.21)` | ~ 147 with rows; own jar 10 rows, 12 pairs, 0 hard. BadOptimizations overwrites `getHealth` pack-wide (section 4.3) | Wikis and Discord not read |
| Simple Life Crystals | ✓ | ~ (no repository, no tracker; the 2025 file is the last release) | ✓ MR; CurseForge Claimed | ✓ `[47,)`; `mods.toml` says version 1.0 for the 1.2.1 file | ✓ 147 with rows, 0 hard; the jar has no Mixin | Comments behind sign-in |
| Vital XP | ✓ (0.5 jar; the public source is older) | ~ (last commit 2026-01-17, last release 2026-05-03; issues not reached) | ✓ MR; CurseForge Claimed | ✓ `[47,)`, `[1.20.1,1.21)` | ✓ 147 with rows, 0 hard. Base overwrite conflict (section 4) | Issue list not read |
| Customizable Player Health | ✓ | ~ (one release, 2025-11-10; no repository) | ✓ MR; CurseForge Claimed | ✓ `[47,)`, `[1.20.1,1.21)` | ✓ 147 with rows, 0 hard. Base overwrite conflict (section 4) | Comments not readable |
| No mod | ✓ (installed options read by bytecode; 188 folders scanned for references) | – | – | – | ~ (class scan, not a Mixin scan; section 4.3) | None |

Similar mods are in section 8.

## 3. Recommendation (add, hold or reject; the user decides)

| Candidate | Recommendation | Reason | What would change it |
| --- | --- | --- | --- |
| No mod | Hold (no change) | The pack already reaches about 180 HP on paper from six sources (section 1.2). Any candidate writes either the base (and so replaces Terramity's bonuses, section 4) or a modifier (no conflict, but the same gain again). | The user wants more than the current sources, or a flat setting |
| Heart Crystals | Hold | The largest permanent gain at the defaults (+60, kept on death) in a small jar. But its absolute base write replaces the Life Ring (+2), Life Ring + (+4), Chaos Heart Ring (+8), Swag Glasses (+2) and Lava Locket (+2) bonuses on each use and each respawn (Checked). The cap needs about 270 chest openings. Issue #5, the request for attribute modifiers, is open with no reply (Claimed). The 1.20.1 code has been frozen since 2024, and another mod named heart_crystals exists | The user accepts the ring overwrite, or the author ships modifiers (issue #5) |
| Healing Pretty Good | Hold | The only candidate that writes modifiers, so it does not replace Terramity's base bonuses. Permanent hearts survive death; 60 HP at the caps. Against it: an open bug (the Bottle o' Healing does nothing when thrown, issue #1, Claimed; the permanent route needs a bottle from a Cleric trade); the Heart Piece has no source; with Improved Mobs at x17 a zombie gives up to 96 HP of healing (section 6, item 7); the art licence (section 6, item 8) | The user accepts the heal scale and the licence reading; a game test of the temporary reset |
| Simple Life Crystals | Hold (the lowest-risk gain) | +20 HP at the cap. No Mixin, no dependency, no crash path found, kept on death, COMMON config. It writes the base, so it cannot share a pack with Vital XP or Customizable Player Health. Minor: eating at the cap returns the crystal (section 6, item 11) | The user wants a small gain: then add it, and test the respawn health in a first launch |
| Vital XP | Reject (version 0.5) | It rewrites the base every server tick, which erases every Terramity bonus and every other base write while it runs (Checked). At the default it gives less than vanilla (4 hearts at level 0). `/vitalxp` has no permission check, and `set levelsPerHeart 0` is accepted, so every player tick divides by zero (Checked). The locked-heart overlay cannot draw (Checked by reading; the changelog says it works) | A fix to the command permission, the zero check and the overlay lookup, and a pack without the Terramity rings |
| Customizable Player Health | Hold (a balance choice, not a progression) | The only candidate that sets one flat value for every player. One server setting, no Mixin, MIT. It sets the base at each login and respawn, so it cannot share a pack with a base writer, and it may undo Terramity's bonuses at login (section 4, item 10) | The user chooses a flat value for every player; then keep it without a progression base writer |
| Scaling Health | Not recommended: no profile, listed only | Candidate row in `candidates.md`. Not profiled, so not recommended (section 8) | A profile, if the user wants it |

## 4. Installing together: value conflicts and Mixin results

### 4.1 The channel each mod writes

- Base value (`setBaseValue`): Terramity (relative: +x on equip, -x on unequip, plus a login fix); Heart Crystals (absolute, on use, respawn and first join); Simple Life Crystals (relative on use; absolute `20 + 2 x counter` at respawn); Vital XP (absolute target every server tick, written only when it differs: `ModServerEvents.onPlayerTick`, Checked); Customizable Player Health (absolute at each login and respawn).
- Modifier (`ADDITION`): Healing Pretty Good (two counters, fixed UUIDs, `permanent` and `temporary`); Aether, Botania, L2 Complements and Iron's Spells. L2 Hostility's Curse of Pride is `MULTIPLY_BASE`.
- No max-health write: PlayerRevive, GraveStone and the lethal-hit saves (section 5).

Terramity's login fix (Checked): `CuriosBugFixProcedure.onPlayerLoggedIn` runs 37 entries, one per item, and on each worn item it reverses that item's base effect (the cartons add back). It runs on login only, not on respawn. Curios calls `onEquip` and `onUnequip` from `CuriosEventHandler.tick` when a slot's item changes. Whether a respawn restores a worn ring's bonus depends on the order of these two, and that was not settled (section 6, item 10).

### 4.2 Pairs

| Pair | Result | Why |
| --- | --- | --- |
| Heart Crystals and Terramity | Value conflict (drift) | The absolute write drops the worn ring's bonus until the next use or respawn. Unequipping then subtracts the ring's value, so the base can end below the stored value by that amount (computed from the Checked constants) |
| Vital XP and Terramity | Conflict: Terramity's bonuses last one tick | Vital XP writes its own target every tick when the base differs (Checked) |
| Vital XP and Heart Crystals, Simple Life Crystals or Customizable Player Health | Conflict | Each writes the base; Vital XP's tick overwrites the others' values |
| Simple Life Crystals and Heart Crystals | Conflict | Both write the base absolutely at respawn with two counters; the order of the respawn handlers decides |
| Customizable Player Health and Heart Crystals, Simple Life Crystals or Terramity | Conflict at login and respawn | Set at login and respawn, after or before the other writes; the order is not known (inference) |
| Healing Pretty Good and any base writer | Stack, installable | Modifiers add to the base. Two heart consumables answer one question: a design choice |
| Healing Pretty Good and Vital XP | Stack; the cap does not bind the modifiers | Vital XP's cap applies to the base only (inference from the code) |
| Healing Pretty Good and Customizable Player Health | Stack | Respawn sets health to the config value, not the max (Measured by reading) |
| Two heart_crystals projects | Name clash | The CurseForge `heart-crystals` project is another mod (needs Blueprint). If its mod id is also `heart_crystals`, Forge refuses to load both (inference; its jar was not read) |
| Any candidate with Terramity's rings | See the rows above | Only the base writers conflict; Healing Pretty Good does not |

### 4.3 Mixin results

- Candidate jars: only Healing Pretty Good has Mixin rows (10 rows, four classes: `EnderDragonMixin`, `ItemEntityMixin`, `PlayerMixin`, `ClientPacketListenerMixin`). `mixin_overlap.py` against `installed-mixins.tsv`: 12 pairs, 0 hard conflicts (plain injects). The other four candidate jars have no Mixin rows (`mixin_overlap.py` with each pair gives no pair).
- Between candidates: 0 Mixin pairs, because only one candidate has Mixin rows (`.claude/refs/comparisons/max-health/scripts/`).
- Modifier UUIDs (Checked): Healing Pretty Good's two fixed UUIDs (`c1732758-a5cb-4825-bc2c-53e95a3d290b`, `ffd34a3d-591f-445b-968f-057152634a3d`) are not in any top-level class of the 188 installed jars (`scripts/uuid_scan.py`). Nested jars were not searched. Vanilla throws if the same modifier UUID is added twice to one attribute (inference: not read).
- Pack-wide, not caused by a candidate (Checked): BadOptimizations 2.4.1 overwrites `LivingEntity.getHealth()` (SRG `m_21223_`, mapped with `resolve_srg.py` and the Forge `joined.tsrg`) and `Player.getAbsorptionAmount()` (`m_6103_`). Both return a cached field (`bo$health`) refreshed from the entity data. Vanilla heal reads `getHealth` (inference: not read). Every heal in the pack shares this. The other 11 overwrites are on unrelated methods. No candidate hooks any of them.

## 5. Hardcore effect (default settings, numbers)

Max health (HP) after respawn unless said otherwise. "Revive" is PlayerRevive's bleed, then the revive at 2 HP (its `healthAfter`). "Bleed-out" is the real death at the end of the bleed.

| Candidate | After a death | Revive | Bleed-out | Lethal hit cancelled (Goety Totem, Occultism Guardian) |
| --- | --- | --- | --- | --- |
| Heart Crystals | 80 (kept; health set to 80) | 80 | 80 | 80 |
| Healing Pretty Good | 40 (permanent 20 kept, temporary 20 lost); respawn health is vanilla (not read) | 60 | 40 | 60 |
| Simple Life Crystals | 40 (counter kept; base `20 + 2 x counter`); respawn health 20 (inference) | 40 | 40 | 40 |
| Vital XP (defaults) | 8 without keepInventory (level 0, Claimed); with keepInventory the level's value (200 at level 384 when `maxHealth` is 200) | Unchanged; the bleed health (10) is clamped to the max (inference) | As a death | Unchanged |
| Customizable Player Health | The configured value (40 in the example) | Unchanged; the login handler sets health while bleeding (Measured by reading) | The configured value | Unchanged |

- Goety's Totem of Souls (not installed; open branch) cancels a lethal hit only with a full soul count (10,000 by default). It gives 1 HP, Regeneration for 900 ticks, Absorption for 100 ticks and Fire Resistance for 800 ticks (magic-systems profile, Measured by reading).
- Occultism's Guardian familiar (not installed; same branch) cancels a lethal hit while it has lives: 1 to 5 at spawn, plus up to 5 blacksmith upgrades. It gives 1 HP, Regeneration II for 10 s and Absorption II for 5 s, and costs one life (occultism profile, Measured by reading).
- Both cancel the hit, so no death event and no clone runs. No candidate's counter or base is reset by them. Their 1 HP is not a max change.
- The pack's files set no vanilla hardcore flag (Measured by search). If the world has it, a death ends the run and the table does not apply. Not checked in a world.
- Terramity's Chthonic Nectar (+20) text in the Russian lang says the inventory is cleared on death even when revived (Claimed, lang; the code was not read). This affects PlayerRevive, not max health.

## 6. Defects and open points that decide the recommendation

| # | Point | Candidate | Evidence | Decides |
| --- | --- | --- | --- | --- |
| 1 | Vital XP writes the base every server tick when it differs from its target, so any other base write is overwritten | Vital XP | Checked: `ModServerEvents.onPlayerTick`, `getBaseValue` then `dcmpl` then `setBaseValue` | Yes: reject, and no coexistence with base writers |
| 2 | `/vitalxp` has no `requires`, so any player may run `set`. `set levelsPerHeart` accepts 0 (only `value % 1 == 0` is checked). `onPlayerTick` divides by it with `idiv`, and there is no exception table, so every player tick throws ArithmeticException | Vital XP | Checked: `VitalXPCommand.register` and its lambdas; `ModServerEvents.onPlayerTick`. The server's reaction was not run (inference) | Yes |
| 3 | The locked-heart overlay never draws: the server keeps `lastLockedHearts` keyed by the server `Player`, and the client looks up `Minecraft.player` (a `LocalPlayer`), so the identity lookup misses | Vital XP | Checked by reading: `onRenderHealthPost`, the static map. The changelog and gallery say it works (Claimed) | Yes: a core feature |
| 4 | Absolute base write on use, respawn and first join. Terramity's bonuses are replaced, and each unequip subtracts its value | Heart Crystals (also Simple Life Crystals, Customizable Player Health) | Checked: `LifeRingItem.onEquip` calls the Honey Necklace procedure (+2, unequip -2); Life Ring + +4 (unequip -4); Chaos Heart Ring +8 (Ambrosia procedure); Swag Glasses +2; Lava Locket +2 | Yes: hold for Heart Crystals |
| 5 | Issue #5 asks for attribute modifiers instead of the base, and is open with no reply | Heart Crystals | Claimed (WebFetch summary, not re-read) | Yes: the way out of item 4 |
| 6 | The Bottle o' Healing does nothing thrown (issue #1, open, 2026-09-10). It is only an ingredient of the Container, and only a Cleric master trade gives it. The Heart Piece has no source, so its recipe cannot be made in survival | Healing Pretty Good | Issue Claimed (WebFetch). The bottle has no hit effect and the trade and piece sources are Measured by reading (profile) | Yes: hold for Healing Pretty Good |
| 7 | The heal scales with mob health. At the Improved Mobs cap a zombie (340 HP) makes 48 pickups (every roll drops), each healing 2 HP: up to 96 HP per zombie | Healing Pretty Good with Improved Mobs | Computed from the drop formula (Measured by reading); the merge limit makes 96 an upper bound | Yes: a balance point for the user |
| 8 | The art licence (ARR) allows use and adaptation of the assets only when they are obtained through the Validated Download Links: the Modrinth and CurseForge pages. A `.mrpack` or packwiz pack that links those files is probably within that, but this is a legal reading and was not decided | Healing Pretty Good | Checked: `LICENSE` (ARR section). CurseForge "All Rights Reserved" (Claimed) | Yes: the user decides |
| 9 | The login and respawn writes are absolute and unconditional; the login also sets health when the stored key differs, and while bleeding | Customizable Player Health | Measured by reading (profile); the base write re-read in section 4.1 | Yes: reject with a base writer |
| 10 | Terramity's login fix reverses each worn bonus at login; Curios re-runs `onEquip` when a slot changes. Whether a worn ring's bonus returns after a death (a respawn with the base at 20) is not settled | Terramity; affects Heart Crystals, Simple Life Crystals, Customizable Player Health | Checked: procedure entries and the Curios tick calls. The order was not traced to the end | Open: decides whether base writers keep ring bonuses through death. Test in a game |
| 11 | Eating a crystal at the cap returns the item (`grow(1)`) | Simple Life Crystals | Measured by reading (profile) | No (minor) |
| 12 | Improved Mobs' multiplier is fixed at the mob's first load, so the day in the table is the day the mob loads | Mob side | Checked (source) | No (note for the table) |
| 13 | BadOptimizations caches `getHealth`; its refresh path was not traced | All, pack-wide | Checked: overwrite and cache field | No (pack-wide, already installed) |

## 7. Settings needed if one is picked

Placement: each mod writes its own config at first launch, before Default Options runs. A shipped value therefore goes in `config/` and not in `extra/config/` (CLAUDE.md, the timing rule). None of the candidates is client-only, and none registers a key, so the key rule in `.claude/refs/notes.md` is not touched (each profile, Measured by reading).

| Candidate | File and placement | Keys (default unless said) | Side | First-launch checks |
| --- | --- | --- | --- | --- |
| Heart Crystals | `config/heart_crystals.json` (Gson, written by the mod in its constructor) | None at the defaults. If changed: `maxLife`, `lifeIncrement`, `starterLife`, `resetOnDeath`, `lifeLostOnDeath`, `addHeartCrystalShardsToDungeonLoot` | `both` (no client code) | The file holds the defaults. A crystal takes 20 to 21. A death keeps the value. With a Life Ring worn, a crystal use lowers the base by the ring's value after unequip (item 4) |
| Healing Pretty Good | `config/healpgood-common.toml` (name inferred; confirm it in the first launch) | `heartCrystalMax` 10, `heartContainerMax` 10, `healOnRespawn` false, `healthToHearts` 7, `regularDropChance` 0.15, `passiveAugment` -0.4, `healthAugment` 0.01, `chanceDecay` 0.05, `dragonDropsHearts` and `dragonDropsSouls` true, `heartLanternX` 7, `heartLanternY` 3.5, `heartContainerGlow` false, `seasonalHearts` Dynamic | `both` (Modrinth requires client and server) | Temporary hearts lost on death; the thrown bottle; the drops of a zombie at the pack's Improved Mobs cap (item 7) |
| Simple Life Crystals | `config/LifeCrystalConfigs.toml` (COMMON, written at first start) | `Maximum uses per player` 10.0, `Health per crystal` 2.0, `Do generation` true, the four structure toggles on | `both` (the particle is client only; Modrinth requires both) | A crystal takes 20 to 22; the cap stops at 10; respawn health |
| Vital XP | `config/vitalxp-common.toml` (name inferred) | `maxHealth` above 20 (the only way to gain), `minHealth` 8.0, `levelsPerHeart` 4 (never 0), `lockedHeartsEnabled` true | `both` (the server writes the base; the client overlay does not work) | Level 0 gives 8 HP; level 24 gives 20 HP at the defaults; no locked hearts on the HUD (item 3); `/vitalxp` open to players (item 2) |
| Customizable Player Health | `config/customizable_player_health-common.toml` (COMMON, server) | `defaultMaxHealth` (20.0 default) | `both` per the pack rule; `server` is the Modrinth tag (`server_only`) and keeps it off clients | The login sets the base and health once; respawn health equals the value |
| No mod | Installed settings only | AttributeFix: no file in `config/`; it writes its default (1,000,000). Aether `maximum_life_shards` 10 (SERVER, per world; `defaultconfigs/` for new worlds). Iron's `maxUpgrades` 3 (SERVER). Improved Mobs: 17.0 and 1000 (shipped). L2 Hostility: defaults, none shipped | Unchanged | None needed |

## 8. Similar mods (listed only, not profiled)

No recommendation is made for any of these. Figures from `candidates.md` (Modrinth API unless marked).

- Scaling Health (`scaling-health`): a candidate row in `candidates.md` with no profile. Listed only. The CurseForge page and the Modrinth body say it is no longer maintained.
- MrBlob37's Life Crystals (`lifecrystals`): same kind as Simple Life Crystals. The listing says 2.0 corrupts worlds made by older versions (Claimed) and recommends Overflowing Bars. 2,548 downloads.
- A Heart of Crystal (`a-heart-of-crystal`): rare ore raises max health. 1.1.0 (2025-12-16).
- Health Canisters (`health-canisters`): items that raise max health. The newest Modrinth build is for 1.21.1; CurseForge 1.2.3 (2025-12-07).
- Baubley Heart Canisters (`baubley-heart-canisters`): worn in a Curios slot. 465,831 downloads. 1.2.0 (2026-03-17).
- Heart Balance (`heart-balance`): lower start health and healing pickups. Needs `FAUSd09K`. 1.0.3 (2024-08-26).
- RPG Health Overhaul (`rpg-health-overhaul`): crystals and sleep bonuses. 1.5 (2025-09-27).
- LevelHearts (`levelhearts`): progression route, like Vital XP. The 1.20.1 build is from 2023 (1.20.1-2.4.0, 2023-07-03).
- heart_crystals (another project, roselotsofunderscores): underground crystals, start at 5 hearts, cap 20 (Claimed). Needs Blueprint. Name clash with Heart Crystals (section 4.2).
- Heartfull (`heartfull`): merges two heart mods; needs two others; 81 downloads.
- Collectible Hearts, The Simplest HP Upgrade Mod, Health Plus, Max Health Fix, Hardcore Lite, Create: Hearts factory: listed in `candidates.md`. Health Plus and Max Health Fix are cap mods (AttributeFix already covers the cap). Hardcore Lite is a death rule.

## 9. What was not checked

- Nothing ran: no game, no server. Not run: drop rates, crystal and death paths, the HUD at 20 HP or more (rows above 20 HP are inference), the respawn health (vanilla), and the crash effect of the division by zero (item 2).
- Curios: whether a respawn re-runs `onEquip` for worn rings (item 10). This decides whether base writers keep Terramity's bonuses through death.
- Curios slot counts: the 76 HP of Terramity positives is an upper bound.
- Vanilla: the 20 HP start and the 1024 bound (Claimed, and the Simple Life Crystals profile read the Mojang server jar); whether vanilla copies attribute bases or modifiers on respawn (Simple Life Crystals read it; the others infer); the level reset on death (Claimed); the vanilla hardcore flag (not in the pack's files).
- Nested jars (Jar-in-Jar) were not searched for Mixins or modifier UUIDs.
- GitHub: the API refused for Heart Crystals, Healing Pretty Good and Vital XP. Their issue lists came from WebFetch (Claimed). Issue #5 and issue #1 text were not re-read.
- CurseForge: download counts are WebFetch summaries (Claimed), and no file hashes were checked (no API key here).
- Healing Pretty Good: its wikis and Discord were not read. Whether a modpack's `.mrpack` is a Validated Download Link use is not decided (item 8).
- Forge 47.4.28 acceptance of the version ranges: not run.
- The other heart_crystals project's mod id: not read.
- BadOptimizations' cache refresh path: not traced (item 13).
- Scaling Health and the similar mods: no profile.

## 10. Files

- This file: `/home/user/ohm/refs/comparisons/max-health/comparison.md`.
- Script added: `/home/user/ohm/refs/comparisons/max-health/scripts/uuid_scan.py` (reads the jars as zip data only; `python3 -I`).
- Scratch used for the checks, outside the repository: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health/synth/` (`terr/`: the Terramity classes and lang files; `curios/`: the Curios classes; `curiosbugfix.v.txt`, `curios-handler.v.txt`: javap output; `bo/`: the BadOptimizations class; `hpg/`: the Healing Pretty Good classes; `overlap-hpg-*.md`: the overlap outputs; `uuid_scan.py`).

Decision: pending (user).
