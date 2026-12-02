# Comparison: magic systems

Topic: magic-systems. Question: which magic mods, if any, to add beside the pack's current magic (Iron's Spells 'n Spellbooks 3.16.4, Botania 456, Touhou Little Maid: Spell 1.9.4.0 with its base Touhou Little Maid 1.5.3). Asked by the user (2026-12-02): Occultism, Blood Magic, Malum and Alchemistry, and whether the current magic is only the scroll-cast type. Goety was added by the main session as the most active necromancy mod.

Research date 2026-12-02. Synthesis of the six profiles in `profiles/` and `candidates.md`. Nothing was run in the game: every "works" below is by reading the jar or the source.

Labels: Measured (count, date, hash, API or git value), Measured by reading (jar, source, bytecode, strings), Claimed (author, listing, issue text, WebFetch summary), inference. "Checked here" marks a fact this synthesis re-read in the jar or source, or fetched, and gives the place.

## 1. Recommendation

| Candidate | Recommendation | Main reason |
|---|---|---|
| No mod (baseline) | Keep: add nothing now | Iron's covers spells, summons and mana. The candidates add rituals, automation, soul gear and death saves, and each one needs a design decision or a settings change first. |
| Occultism 1.158.0 | Hold | The closest fit to "rituals and automation" with no Mixin conflict. It needs a key change (B), two new libraries, and a decision on its death save. The 1.20.1 line has low activity. |
| Goety 2.5.61.1 | Hold | Active 1.20.1 line and the most necromancy. Its load on Forge is not verified (literal placeholders in `mods.toml`). It has two death saves and two key-rule conflicts (B, R). |
| Blood Magic 3.3.8-50 | Hold | Adds a blood economy that takes HP when LP runs short, and a self-kill path (Sacrificial Dagger near 2 HP). A dedicated-server crash path (#2194) is open. No 1.20.1 commit since 2026-07-26. |
| Malum 1.6.7 | Reject | The maintainer says "1.20 is unsupported" (#409, 2025-11-23). No 1.20.1 commit since 2025-06-13. It needs Lodestone (also stale) on the render path that the pack already stresses. |
| Alchemistry 2.3.4 | Reject | Not magic (a tech mod). The 1.20.1 build is unchanged since 2023-09-26. It needs two stale libraries and a Forge Energy source. Its machines read the recipe list every tick. |
| Theurgy, Hex Casting, Hexalia, Spell Engine, Mahou Tsukai, Enchanted: Witchcraft | Not profiled, not recommended | Found by search only (section 7). |

Direct answer to "is the current one only the scroll-cast type?": no. Iron's has three casting sources: the spellbook (worn in the curio slot, costs mana and has a cooldown), a sword with spells (mana only if `swordsConsumeMana` is on, cooldown times 0.5), and a scroll (no mana, no cooldown, a recast count instead). Checked here: `CastSource.java:14-18`, `AbstractSpell.java:386`, the 3.16.3 source. Iron's also has 9 schools and 114 spells, and summons (vex, polar bear, horse, swords, ender chest). Botania adds the mana network, the Gaia ritual structure and the alchemy catalyst. Touhou Little Maid: Spell adds maid spell combat.

## 2. Candidates and checks

Func: the jar or source was read. Future: maintenance. DL: downloads on both sites. Build: the Forge 1.20.1 build and its dependencies. Conf: Mixin conflicts against the installed index (188 installed jars indexed, 147 with Mixins, 10,992 rows; 0 hard conflicts in every pair).

| Candidate (newest 1.20.1 Forge file) | Adds, in one line | Func | Future | DL | Build | Conf (jars scanned) | Rec. |
|---|---|---|---|---|---|---|---|
| Occultism 1.158.0 (2026-06-04) | rituals, spirit jobs, storage, familiars | ✓ | ~ | ✓ MR 938,511; CF 70,378,486 | ✓ Forge; needs Modonomicon and SmartBrainLib (0 Mixins each, not installed) | ✓ 188 installed / 147 with Mixins; own jar 0 Mixins; 0 hard | hold |
| Blood Magic 3.3.8-50 (2026-07-26) | blood as LP, altars, rituals, sigils | ✓ | ~ | ✓ MR 1,113,666; CF 110,678,036 | ✓ metadata; #2194 crash path open (not run) | ✓ 188 / 147; own jar 2 rows; 1 shared pair, 0 hard | hold |
| Malum 1.6.7 (2025-06-13) | spirit arcana, spirit recipes, totems | ✓ | ✗ 1.20 unsupported (#409) | ✓ MR 625,757; CF 9,465,433 | ~ needs Lodestone (not installed) | ✓ 188 / 147; own jar 46 rows; 0 hard | reject |
| Goety 2.5.61.1 (2026-12-01) | necromancy, servants, Soul Energy, bosses | ✓ | ✓ 7 builds in 30 days; no roadmap | ✓ MR 7,314,075; CF 6,308,660 | ~ literal `${...}` placeholders in `mods.toml`; load not run | ✓ 188 / 147; own jar 130 rows; 0 hard | hold |
| Alchemistry 2.3.4 (2023-09-26) | element decomposition and recombination (tech) | ✓ (not magic) | ✗ 1.20.1 last commit 2023-09-26 | ~ CF 24,001,437; no Modrinth project | ~ needs ChemLib and AlchemyLib (not installed); CF hash not compared | ✓ 188 / 147; own jar 0 Mixins; 0 hard | reject |
| Libraries: Lodestone 1.6.4.1 (Malum); Modonomicon 1.79.3, SmartBrainLib 1.15 (Occultism); ChemLib 2.0.19, AlchemyLib 1.0.30 (Alchemistry) | libraries | - | Lodestone ~ (1.20 branch last commit 2025-08-10; last release 2025-02-20); others 2024 to 2026 | - | each 1.20.1 file satisfies its range (profiles) | Modonomicon, SmartBrainLib, ChemLib, AlchemyLib: 0 Mixins; Lodestone 44 rows, 0 hard | - |
| No mod (baseline) | - | - | ✓ newest 1.20.1 Forge file installed for all three | ✓ | ✓ metadata | ✓ 147 Mixin jars, 0 hard | keep |

Dates of last 1.20.1 commit or release, Checked here: Alchemistry `9783449` 2023-09-26 "Update for release." (shallow clone of the 1.20.1 branch); AlchemyLib 1.20.1 2024-01-16; ChemLib 1.20.1 2024-02-22. Malum `c62ce3e` 2025-06-13 "Fix some recipes" (1.20.1 branch). Alchemistry's activity is on branches 1.21.5 (2026-06-13) and neoforge-port (2026-06-03).

## 3. Per candidate

### Occultism 1.158.0: hold

- Adds (Measured by reading, 1.158.0 source): 67 ritual recipes (weather and time rituals on by default); spirit jobs (pick up, deposit, extract, machine work, crusher, cleaner, lumberjack, trader); Storage Controller (slots 256 to 2,048 by stabilizer tier) and Satchel; 16 familiars and a Familiar Ring; Dimensional Mineshaft (miner spirits, rolls per operation); Soul Gem (stores an entity's NBT).
- Overlap with the baseline: summons only (Iron's vex and summon spells), by name (inference). No ritual, automation or soul storage in the baseline.
- Not in 1.158.0: the "Dimensional Battlefield" and the "void dimension" mining of the description. Measured by the profile: "battlefield" appears nowhere in the source, and the jar has no dimension file. The issues place the battlefield on the 26.x line (Claimed).
- Hardcore (Checked here, `FamiliarEventHandler.java:365-390`, `GuardianFamiliarEntity.java:89, 136-144, 244-251`): a Guardian familiar cancels a lethal hit to its player while it has lives. Each save takes one life, sets the player to 1 HP, gives Regeneration II (10 s) and Absorption II (5 s), and 30 ticks of invulnerability. Lives: random 1 to 5 at spawn. Blacksmith upgrade: +1 life, capped (MAX_LIVES, not re-read). At its next respawn the lives are reset to 1 to 3 (3 to 4 with a blacksmith upgrade, 5 with the Iesnium upgrade). Damage that bypasses invulnerability is not saved. A cooldown effect blocks the save while the guardian is not in the level. The fairy familiar saves familiars, not the player (profile). Item keep: none (profile).
- Keys: `key.occultism.backpack` is B. `BackpackKeyConflictContext.isActive()` is true when no GUI is open, so B works in game with no item (Checked here). Violates the rule (section 6). Punchy Moves `free_camera` default is also B (profile, Measured by reading; .claude/refs/issues.md:22 records the same on a clean launch, unverified). `key.occultism.storage_remote` is N, active with no GUI or the storage GUI: N is not a restricted key, so it is allowed.
- Libraries (mods.toml, Checked here): Curios, GeckoLib, Modonomicon and SmartBrainLib are mandatory; Almost Unified, JEI, EMI, per_viam_invenire and Theurgy are optional. Almost Unified is optional in the 1.158.0 jar (`mandatory = false`, `[0.5.0,)`), which resolves the disagreement in candidates.md.
- Mixins: none in the jar. Installed index: 0 hard conflicts. Three AllTheLeaks mixins target Occultism classes (`MinerSpiritItemMixin`, `OccultismCapabilitiesMixin`, `SoulGemItemMixin`). `SoulGemItemMixin` carries `@CompatibleHashes` on 1.158.0 and its hash was not computed (section 8).
- Future: 1.20.1 releases in 2026 were 2026-01-05, 2026-01-07 and 2026-06-04. Branch `version/1.20.1` has a localisation commit on 2026-11-09. The author's main line is 26.x (profile, Measured by git).
- Issues: open #1621 (server freeze with an entity wormhole and Sable sublevels; reported on 1.21.1; Sable not installed). Closed bugs on 1.20.1: none read as applicable.
- Why hold: the B binding violates the rule and needs a shipped unbind (section 6); two libraries are new; the 1.20.1 line gets few releases; and the Guardian save is a design choice for a hardcore pack. No per-tick cost was measured (the spirit goals scan blocks and entities, profile).

### Goety 2.5.61.1: hold

- Adds (profile, Measured by reading at tag 27aa9136): Soul Energy (per-player store, kills by players; cap 10,000); servants with per-player caps (vex 8, zombie, skeleton and spider 32; `SpellConfig`); foci, wands, staffs, bags; Lichdom; bosses (Apostle, Vizier, Ender Keeper, Skull Lord, Heresiarch, Crone, Wildfire); 18 extra raid types; Shrieking Obelisks stop raids; 16 structure sets; a Patchouli book.
- Overlap with the baseline: summons (vex; Raise Dead zombies and skeletons from Iron's). Both mods inject `Entity.isAlliedTo`. Not hard (profile).
- Hardcore (Checked here for the Arca, `SoulEnergyEvents.java:345-408`; the Totem from the profile):
  - Arca (`arcaUndying` true): with an Arca block set, Soul Energy active and at least 10,000 Soul Energy, a lethal hit is cancelled for a non-Lich player. The player goes to 1 HP, teleports to the Arca, and loses 10,000. Below 10,000 nothing happens.
  - Totem of Souls (`totemUndying` true): a lethal hit is cancelled when a full totem (10,000 souls) is in a curio, hotbar or off-hand slot. The player goes to 1 HP, Regeneration 900 ticks, Absorption 100 ticks, Fire Resistance 800 ticks; the souls reset to 0 (profile).
  - Illagers can steal totems (`IllagerSteal` true, profile).
- Keys (profile, javap of `ModKeybindings`; the key rule of section 6):
  - B `key.goety.ceaseFire`: any servant within 32 blocks, no item limit. Violates.
  - R `key.goety.lich.magnet` (Lich state) and R `key.goety.mount.roar` (riding an `IRavager`). Violates the R rule (a rider can hold a gun, inference).
  - X `key.goety.focusCircle`: opens the focus menu with no screen open. Its held-item condition was not read (`ClientEvents` 1338 to 1351). Open.
  - C, V and G: item-limited (conform). H, J, K, M, N and the keypad: not restricted letters (H is not in the rule text).
- Libraries: Curios `[1.20-5.3.4,)` mandatory (5.14.1 installed, in range). Patchouli is required on Modrinth but not declared in `mods.toml`; every use is guarded. No GeckoLib, Lodestone or SmartBrainLib code.
- Build (Checked here): `mods.toml` keeps the literal strings `${forge_version_range}` and `${minecraft_version_range}` (and `${file.jarVersion}`, which Forge fills). The installed Doggy Talents Next has the same literal pattern, and .claude/refs/issues.md:22 records its whistle mappings in the game on 2026-11-29. That is evidence (inference) that Forge 47.4.28 accepts the pattern. Goety's own load was not run.
- Mixins: 130 rows, 0 hard (`mixins-goety.tsv`). Same-method pairs with the index: 123 (profile). Points that matter (read by hand, section 4): `LevelRenderer.renderLevel` (Goety injects after `applyModelViewMatrix`; Botania and Superb Warfare on the same call), `ItemEntity.hurt` (AE2, L2 Complements, L_Ender's Cataclysm), `LivingEntity.canAttack` and `addEffect` (L_Ender's Cataclysm, Wither Reincarnated), `ServerLevel.tickNonPassenger` (Goety's enchanted second tick against Immersive Optimization's tick skip, inference).
- Performance (Checked here): 360 source lines call `getEntitiesOfClass` or `getEntities`. That is a count of call sites, not a per-tick count. Large boxes: 256 blocks in Apostle and `RaiderServant.getRaidVillagers`, 100 in `SkullLord`. None was timed.
- Future: 205 Forge builds for 1.20.1 since 2023-10-31; 7 in the last 30 days (Modrinth API). Focus and wand reworked in 2.5.61.0, with 2.5.61.1 as an attempted fix (Claimed, changelog). Open issues (15) carry the 1.21.1 label; none carries 1.20.1 (WebFetch of the open list only). #186 (structure generation and Structure Layout Optimizer, worldgen freeze) is labelled 1.21.1; the pack has Structure Layout Optimizer 1.0.12.
- Why hold: the load on Forge is not verified; the Totem and Arca are a death-save design choice; the B and R keys need a change; the scan cost was not measured; the newest builds are days old.

### Blood Magic 3.3.8-50: hold

- Adds (profile, Measured by reading at 35f0188): Soul Network LP per player; five Blood Orb tiers (capacity 5,000 to 10,000,000 LP); Blood Altar; Sacrificial Dagger, Dagger of Sacrifice; 11 sigil costs (Teleposition 1,000 LP, Lava 1,000, Air 50, Water 100); 32 ritual classes, including world-changing ones (Meteor, Yawning Void, Felling, Harvest, Crushing, Magnetic, Lava and Water); Demon Will; Living Armour; sentient tools; a custom dimension `bloodmagic:dungeon` (its Distant Horizons behaviour is untested, .claude/refs/issues.md:205).
- Overlap with the baseline: Iron's blood school (10 spells, for example Raise Dead and Sacrifice). The overlap is the theme. The mechanics differ: Iron's blood spells cost mana, and Blood Magic's LP is a separate pool with an HP fallback.
- No death save: no live code for `LivingDeathEvent`, respawn or revive (profile grep).
- HP as the fallback (Checked here, `SoulNetwork.java:119-140` and `:166-185`): when the network cannot pay, `syphonAndDamage` still returns success unless a Forge event is cancelled. The player takes 1 HP for 1 to 99 LP, and `ceil(LP/100)` HP for 100 LP or more. Example: Teleposition (1,000 LP) with a short network costs 10 HP per use. Blood Orb: 2 HP per use (profile, `ItemBloodOrb.java:74-76`).
- Self-kill path (Checked here, `ItemSacrificialDagger.java:100-120`): right-click deals a 0.001 hit, then sets health to health minus 1.998, then if health is 0.001 or less it deals 10. The threshold is about 2 HP. A player who right-clicks the dagger at about 2 HP dies. Inference from the arithmetic; not run.
- Server crash path (Checked here): `GenericHandler` is registered in the common constructor (`BloodMagic.java:155`). Its `onPlayerLeftClickBlock` and `onPlayerLeftClickAir` call `sendToServer` whenever the held item is a Ritual Diviner (`GenericHandler.java:196-212`). The reporter's log says the server loads `net.minecraft.client.Minecraft` (#2194, open since 2026-10-21, no reply, Claimed). Not run. Whether Forge fires these events on the server is inference; the pack runs a dedicated server.
- Keys: all three Blood Magic mappings have keycode -1, so no key is bound (Measured from `KeyBindings` bytecode, profile). The rule is met with nothing to ship.
- Future: 1.20.1 commits: 2 in 2026-01, 21 in 2026-04, 3 in 2026-05, 3 in 2026-07, none since (profile). 89 open issues. "Fixed in Dev" labels on closed issues; the remote has no `dev` branch.
- Mixins: 2 rows; the one shared pair is `LivingEntity.isCurrentlyGlowing` with Iron's Inject (HEAD). Plain, not hard; effect untested. AllTheLeaks `ARCRecipeCategoryMixin` on the ARC JEI category: hash not computed (section 8).
- Why hold: a dedicated-server crash path is open; the HP cost and the self-kill path are design choices for the user; the custom dimension is untested with Distant Horizons; the 1.20.1 line is maintained but not recently.

### Malum 1.6.7: reject

- Adds (profile, Measured by reading): spirit drops (only when a mob is exposed to soul-shattering damage: scythe, voodoo, or Iron's damage with its config on, default true); 229 spirit recipes in five folders (infusion 99, transmutation 68, crucible 24, runeworking 25, void favor 13); totems and rites; Codex; the soul ward (physical damage times 0.7, magic times 0.1, one point back per 100 ticks; its activation not re-traced); the Weeping Well underground structure (y -50 to -20); runewood trees and ores.
- Overlap with the baseline: none by function. Malum reads Iron's mana, spell power and Replenishing cooldowns only when Iron's is loaded (profile).
- Hardcore (Checked here, `TouchOfDarknessHandler.java:86-96, 181-204`): no death save. Contact with the Primordial Soup or Void Conduit block slows the entity and adds 100 affliction (`handlePrimordialSoupContact`). On rejection, a non-player living entity is removed; a non-creative player takes 4 `voodoo_playerless` damage. The profile did not record the 4 damage. The checks every 20 ticks per player (`:106`) use an 8-block block-entity search (`:97`). The 1.20.1 cost was not measured.
- Future: maintainer, closing #409 on 2025-11-23: "1.20 is unsupported" (WebFetch, Checked here; quote is the page summary). #391 "Latest update for 1.20.1?" closed "not planned" 2025-08-16 with no written reply. 1.20.1 branch: no commit since 2025-06-13. The profile read Future as ✓; this run overrides it to ✗ because of #409 and the commit date.
- Open 1.20.1 issues (profile, titles and bodies by WebFetch): #502 (JEI shows no recipes on a multiplayer server only, 2026-11-03, Forge 47.4.28, no reply, not reproduced), #453 (FastSuite smelts runewood logs, 2026-04-15), #389 (Weeping Well join-time spike, 2025-07-18, Spark names `TouchOfDarknessHandler`, no numbers), #359 (hand render at altar or crucible, closed "not planned").
- Libraries: Lodestone 1.6.4.1 is required (`[1.20.1-1.6.4,)`), Lodestone's 1.20.1 release is 2025-02-20 and its 1.20 branch last commit is 2025-08-10 (profile). Lodestone's `renderLevel` hooks are shared with Oculus, Create, Chloride, Botania and others: no hard conflict, but the render path is crowded (section 4). Lodestone #63 (Create 6 with Flywheel, render-thread NPE in batch flush, no reply, not reproduced; the pack has Create 6.0.8 and Flywheel). Lodestone #77 (stuck loading with Iris, open since 2026-04-06, no version or loader stated, Checked here). Malum #409 is the Oculus hand-render report.
- Why reject: the 1.20.1 line is declared unsupported by its maintainer and gets no commits; its required library is also stale; the render path it adds is the one the pack already stresses. A 1.21.1 port is a different pack.

### Alchemistry 2.3.4: reject (boundary: tech, not magic)

- Adds (profile, Measured by reading the 1.20.1 source): dissolver (one item into elements), combiner, compactor, atomizer, liquifier, fission and fusion multiblocks; recipes as data (dissolver 1,403, combiner 394, compactor 262, fusion 3,481). No mob, death, hardcore or worldgen code. No key bindings, no Mixins.
- Power: every machine takes Forge Energy (FE): the dissolver 100 FE/t, the fusion and fission 300 FE/t (config defaults, profile). No FE source identified in the pack; whether Mekanism's FE integration is on by default was not checked.
- Required libraries: ChemLib `[2.0.18,)` (2.0.19, 2024-02-22) and AlchemyLib `[1.0.29,)` (1.0.30, 2024-01-16); both `side = both`, both without Mixins (profile). Neither has a Modrinth project.
- Future (Checked here): 1.20.1 last commit 2023-09-26 "Update for release." (`9783449`), matching the jar. 1.21.5 and NeoForge branches are active in 2026. CurseForge: 2.3.3 (2023-07-20) and 2.3.4 are the last 1.20.1 files.
- Tick cost (profile, source reading; not measured): a machine with an input runs `updateRecipe` over its cached recipe list each tick (up to 1,403 dissolver recipes, 389 combiner, 3,481 fusion). Issue #344 (Claimed, Spark profile by the reporter): 1.5 ms per tick with about ten dissolvers; no reply.
- Tags (profile, `alchemistry-tags.tsv`): ChemLib tags are shared with Mekanism (22), Superb Warfare (9), Create (6), Ice and Fire CE (4) and others. A recipe that reads a shared tag accepts the other mod's item too (inference, not run). Almost Unified's choice between ChemLib and another item was not checked.
- Duplication: the one-input recipe graph (1,387 edges) has no gain cycle up to 6 steps (profile). The 525 multi-input combiner recipes and 3,481 fusion recipes were not covered.
- Issues: #362 (each operation one tick longer than configured; confirmed by reading `processRecipe`), #359 (JEI liquifier crash; Thermal not installed), #363 (book needs crafting), #344 (above).
- Why reject: not a magic system; 1.20.1 unchanged since 2023; two stale libraries; an FE source that the pack does not have; and a per-tick recipe cost on a pack that is built for performance.

## 4. Could be installed together

Mixin overlap (Checked here: `.claude/refs/comparisons/magic-systems/overlap/`, `mixin_overlap.py`; names as written, not SRG-joined for these pairs):

| Pair | Rows (candidate / other) | Same-method pairs | Hard | Read by hand |
|---|---|---|---|---|
| Goety vs Lodestone (Malum's library) | 130 / 44 | 5, on 3 methods | 0 | `renderLevel`: Goety Inject at INVOKE `applyModelViewMatrix`, Lodestone at HEAD and at INVOKE `PostChain.process`: different calls. `renderScreenEffect`: Goety at HEAD, Lodestone at INVOKE `isSpectator` and `translate`: different. `playStepSound`: Goety at TAIL, Lodestone at INVOKE `getStepSound` and `playSound`: different. |
| Goety vs Malum (own rows) | 130 / 46 | 0 | 0 | none by name |
| Blood Magic vs Malum + Lodestone | 2 / 90 | 0 | 0 | none |
| Blood Magic vs Goety | 2 / 130 | 0 | 0 | none |
| Blood Magic vs Iron's (installed) | 2 / 93 | 1 (`isCurrentlyGlowing`) | 0 | Iron's Inject at HEAD, Blood Magic `ModifyReturnValue` at RETURN: plain; effect untested |
| Occultism, Alchemistry and their libraries (0 rows each) | 0 | 0 | 0 | none (no Mixins in any of them) |

Pairs that could share a world:
- Occultism and Goety: no Mixin overlap. Both cancel a lethal hit: the Guardian in its `LivingDeathEvent` handler, Goety's Totem and Arca in `SoulEnergyEvents`. Which save takes the hit, and whether a second one also runs, was not tested. Inference: Forge skips later listeners of a cancelled event unless they ask for cancelled events. Listener priority not read.
- Malum and Blood Magic, Blood Magic and Goety, Blood Magic and Occultism: no overlap in Mixins or classes.

Shared libraries (Checked here against the `mods.toml` ranges in the profiles):
- Curios 5.14.1 (exact pin, `.claude/refs/notes.md:123`): accepted by Occultism `[5.2.0-beta.1,)`, Malum `[5.7.0,)`, Goety `[1.20-5.3.4,)`, and by Blood Magic (optional; built against 5.3.4, calls under 5.14.1 untested). No downgrade needed.
- GeckoLib 4.8.4 (pin, `.claude/refs/notes.md:134`): accepted by Occultism `[4.4,)`. Goety, Malum and Blood Magic do not use GeckoLib.
- Patchouli 85: accepted by Blood Magic `[1.19.2-77,)`. Modonomicon's optional Patchouli link `[1.20.1-80-FORGE,)` is satisfied by 85 (inference from version order).
- New libraries and their Mixins: Modonomicon 1.79.3 (`[1.79.0,)`), SmartBrainLib 1.15 (`[1.11,)`, Forge `[47.1.28,)`), Lodestone 1.6.4.1 (`[1.20.1-1.6.4,)`), ChemLib 2.0.19, AlchemyLib 1.0.30. Each has 0 hard conflicts; Lodestone has the 44 rows above.

## 5. Function overlap with Iron's and Botania

| Feature | Occultism | Blood Magic | Malum | Goety | Alchemistry | Installed now |
|---|---|---|---|---|---|---|
| Rituals | 67 recipes | 32 classes | - | not profiled | - | Botania: Gaia ritual structure, Runic Altar. TLM Spell: altar recipes. Iron's: none in source. |
| Spirit or soul automation | spirit jobs | - | spirit drops, totems | Soul Energy from kills | - | none |
| Soul or scythe gear | Soul Gem | sentient tools | scythe, soul hunter | foci, wands, staffs | - | Iron's: swords with spells |
| Blood sacrifice | - | blood orbs, altar, dagger | - | - | - | Iron's: Sacrifice spell (blood school) |
| Necromancy | demons (not undead) | - | - | servants, Lichdom, undead bosses | - | Iron's: Raise Dead; TLM Spell: maids |
| Chemistry or alchemy | - | LP alchemy table and array | - | - | elements, FE | Botania: alchemy catalyst (mana); Mekanism (not profiled) |
| Summons | demons (spirits) | - | - | servants | - | Iron's: vex, polar bear, horse, swords, ender chest |
| Mana or resource | - | LP | spirit (no mana) | Soul Energy | FE | Iron's mana; Botania mana |

## 6. Key-rule conflicts and the settings change

The rule (`.claude/refs/notes.md:11`): Z, X, C, V, G, B, Tab and left Alt only for a key limited to an item, a ride or a screen; R only for the TaCZ and Superb Warfare reloads, and for keys that cannot coincide with a reload. H is not in the restricted list.

| Candidate | Mapping (key) | Limit in code | Verdict |
|---|---|---|---|
| Occultism | `key.occultism.backpack` (B) | none: active with no GUI (Checked here) | violates |
| Occultism | `key.occultism.storage_remote` (N) | no GUI or the storage GUI | N is not restricted: allowed |
| Goety | `key.goety.ceaseFire` (B) | any servant within 32 blocks | violates |
| Goety | `key.goety.lich.magnet` (R) | Lich state | violates (R) |
| Goety | `key.goety.mount.roar` (R) | riding an `IRavager` | violates (inference: a rider can reload) |
| Goety | `key.goety.focusCircle` (X) | no screen open; held-item condition not read | open |
| Goety | `bag` (C), `witch.robe` (V), `extractPotions` and `activate_curio` (G) | an item | conforms |
| Goety | `brewBag` and `mount.freeRoam` (H), `brewCircle` (J), `lich.lichForm` (N), `lich.laugh` (K), `lich.nightVision` (M), `dismiss` (keypad) | not restricted letters | allowed |
| Blood Magic | three mappings | keycode -1, nothing bound | no conflict |
| Malum | none registered (the codex reads the vanilla inventory, left and right keys inside its screens) | screen | no conflict |
| Alchemistry | none | - | no conflict |
| Iron's (installed) | R (`spell_wheel`), V (`spellbook_cast`), left Alt (`spell_bar_modifier`) | item-limited in effect (section 9) | unbound in the pack (`keybindings.txt` lines 18, 30, 39), a user decision of 2026-11-27 |

Settings change for a candidate that the user picks: add a plain unbind to `config/defaultoptions/keybindings.txt`, in the format the file already uses (`key_key.irons_spellbooks.spellbook_cast:key.keyboard.unknown:NONE`, lines 18, 25, 30, 39). For Occultism: `key_key.occultism.backpack:key.keyboard.unknown:NONE`. For Goety: the same form for `key.goety.ceaseFire`, `key.goety.lich.magnet` and `key.goety.mount.roar`, and X after its condition is read. The mapping must exist when Default Options runs (CLAUDE.md): check the first-launch log of a new instance. Punchy Moves `free_camera` also defaults to B (.claude/refs/issues.md:22, unverified). Goety's Totem and Arca values (`totemUndying`, `arcaUndying`, `maxSouls`) are defaults; their config type (common or per world) was not read, so do not ship a value before that is read.

## 7. Unprofiled magic candidates (search only; no recommendation)

| Name | Slug | Listing (1.20.1 Forge) | Note |
|---|---|---|---|
| Theurgy | theurgy | 1.31.0, 2026-11-09; GeckoLib, Modonomicon | Same author as Occultism; Occultism lists it optional `[1.23.4,)`. The profile's "not in range" applies only while it is not installed; 1.31.0 would satisfy the range (inference). |
| Hex Casting | hex-casting | 0.11.4 (beta), 2026-08-27; Patchouli, Caelus API, PAUCAL, Inline | 600,164 Modrinth downloads |
| Hexalia | hexalia | 1.3.8.3, 2026-11-25; GeckoLib, Architectury | witchcraft: herbalism, rituals, brewing |
| Spell Engine | spell-engine | 1.10.10, 2026-10-03; Cloth Config, Curios, Spell Power Attributes, playerAnimator | 6,515,814 Modrinth downloads; the spell add-ons it runs are Claimed |
| Mahou Tsukai | mahou-tsukai | 1.20.1-v1.34.74, 2024-09-26 | newest 1.20.1 build is from 2024 |
| Enchanted: Witchcraft | enchanted-witchcraft | 3.1.14, 2026-06-19 | dependencies differ by file; not checked |

Ars Nouveau was excluded on 2026-11-24 by the user (.claude/refs/notes.md). It is not carried here.

## 8. Facts checked in this run, and where the profiles disagree

| Fact | Source | Check here | Result |
|---|---|---|---|
| Malum 1.20.1 unsupported (#409) | Malum profile (WebFetch) | WebFetch of #409 | Confirmed: maintainer reply "1.20 is unsupported", closed 2025-11-23, no backport named. Future overridden to ✗. |
| Malum Future ✓ (profile) | Malum profile | 1.20.1 commit date and #409 | Overridden to ✗ |
| Alchemistry 1.20.1 unchanged since 2023-09-26 | Alchemistry profile | `git log` on the 1.20.1 clone | Confirmed (`9783449`, 2023-09-26). Libraries: AlchemyLib 2024-01-16, ChemLib 2024-02-22. |
| Almost Unified "required" for Occultism (brief) and "not in the list" (candidates.md) | candidates.md | jar `mods.toml` | Optional in the 1.158.0 jar (`mandatory = false`). The Modrinth list is shorter. Resolved. |
| Occultism SoulGemItemMixin `@CompatibleHashes` [1629780409, -1460291271] | Occultism profile | not computed (the hasher was not ported) | Open. Does not decide the recommendation: AllTheLeaks cancels only the mixin method on a mismatch (profile), and the mixin changes only a tag write in the soul gem. |
| Blood Magic ARC mixin `@CompatibleHashes` [1243424396] | Blood Magic profile | not computed | Open. JEI category only; does not decide. |
| Blood Magic #2194 crash path | Blood Magic profile | `GenericHandler.java:196-212`, registration `BloodMagic.java:155` | The code path is confirmed. The crash itself was not run. |
| Blood Magic dagger kill near 2 HP | Blood Magic profile (inference) | `ItemSacrificialDagger.java:100-120` | Confirmed by arithmetic (threshold about 2 HP). |
| LP shortage: action still goes on | Blood Magic profile (inference) | `SoulNetwork.java:119-140` | Return value confirmed. Callers not read. |
| Blood Magic HP cost of 1 HP per 1 to 99 LP, ceil(LP/100) above | Blood Magic profile | `SoulNetwork.java:166-185` | Confirmed. |
| Goety placeholders literal in `mods.toml` | Goety profile | the jar | Confirmed. Forge's acceptance: open; DTN has the same pattern and was in the game (.claude/refs/issues.md:22): inference. |
| Goety "360 entity scans per tick" (brief) | brief | grep of the source | 360 call-site lines, not a per-tick count. Per-tick cost not measured. |
| Goety Totem and Arca at full Soul Energy | Goety profile | `SoulEnergyEvents.java:345-408` | Arca confirmed (at least 10,000; cancel; removes 10,000). Totem from the profile. |
| Occultism Guardian lives 1 to 5 | Occultism profile | `GuardianFamiliarEntity.java:89, 136-144, 244-251` | Confirmed at spawn. The respawn rule (1 to 3, 3 to 4, 5) was missing from the profile and is added here. |
| Malum Weeping Well damage | Malum profile (not recorded) | `TouchOfDarknessHandler.java:181-204` | Added: removes non-player living entities; 4 damage to a non-creative player on rejection. |
| Iron's V-cast server requirement (open in the no-mod profile) | no-mod profile | `Utils.java:386-412`, `SpellSelectionManager.java:60-100`, `ClientInputEvents.java:95` | Resolved for the 3.16.3 source (section 9). The 3.16.4 jar was not read for this. |
| Iron's three cast sources | no-mod profile | `CastSource.java`, `AbstractSpell.java:386` | Confirmed. |
| Iron's keys R, V, left Alt unbound | no-mod profile | `keybindings.txt` lines 18, 30, 39 | Confirmed. |
| Lodestone #77 (Iris) | Malum profile (claim) | WebFetch of #77 | Open; no version, loader or reply stated. Not decision-relevant. |
| Lodestone #63 (Flywheel) | Malum profile (claim) | not re-checked | Claimed; the pack's Flywheel version was not checked. |
| Malum 1.20.1 Lodestone render cost (2 MiB buffers with Embeddium) | Malum profile | not re-checked | Measured by reading in the profile; not run. |

## 9. The Iron's V cast, read here

The client sends `CastPacket` on each press of `spellbook_cast` (`ClientInputEvents.java:95`); there is no held-item check. The server runs `Utils.serverSideInitiateCast` (`Utils.java:386-412`), which casts the selected spell. The selection comes from `SpellSelectionManager`, which adds the worn spellbook only if it is in the curio slot (`initCurioItems`), and also adds other spell containers: held and worn items and other curios (`SpellSelectionManager.java:60-100`). A spell from a non-spellbook container gets `CastSource.SWORD`.

So, in the 3.16.3 source: a spellbook spell needs a worn spellbook. The V press does not require a spellbook as such: a selected sword or other container casts. With nothing selected and no worn spellbook, a press equips the held spellbook into the curio slot and casts nothing. Read this way, V is item-limited in effect, which the key rule accepts. The unbind is the user's choice of 2026-11-27, not a rule requirement. The 3.16.4 jar, which the pack runs, was not read for this path.

## 10. What was not checked

- Nothing in a game: no load, no dedicated server, no key press, no shader, no Distant Horizons run, no world generation.
- Goety: its load on Forge (placeholders); the interplay of Totem, Arca, PlayerRevive and GraveStone (installed); Structure Layout Optimizer (#186); the key condition of X; the scan frequency; the Totem code (profile only).
- Occultism: the SoulGem hash; the per-tick cost; Modonomicon and SmartBrainLib in a run.
- Blood Magic: a dedicated-server run for #2194; the unguarded AgriCraft references in Green Grove (profile, not run); Curios 5.14.1 and JEI 15.56 calls; Distant Horizons with the dungeon dimension.
- Malum and Lodestone: the render path with Oculus, Embeddium and Flywheel (#63, #77 and Malum #359 not reproduced).
- Alchemistry: the FE source in the pack; Almost Unified's choice; the tick cost in a run.
- Iron's 3.16.4 jar: the cast code (the 3.16.3 source was read). The scroll item-use path.
- Mixin overlap: names as written. SRG-spelled rows were joined only in the profiles (Malum, Lodestone).
- Issue trackers: WebFetch summaries; the GitHub API refused for these repositories. Closed issues mostly by title.

## 11. Settings needed (only if the user picks a candidate)

- Any candidate with a B or R mapping (Occultism, Goety): the unbinds of section 6 in `config/defaultoptions/keybindings.txt`, then a first-launch log check (CLAUDE.md).
- Blood Magic: a dedicated-server run (#2194) before any add; no key change; the HP fallback is a design call.
- Malum: Lodestone must be added with it; the 1.20.1 status is the reason to reject, not a setting.
- Alchemistry: an FE source and the Almost Unified check before any add.
- No mod: nothing to ship. If the user wants a key for Iron's casting, the V line (`keybindings.txt` line 30) is the one to change, as the user's choice.

## 12. Files

- This file: `/home/user/ohm/refs/comparisons/magic-systems/comparison.md`.
- Overlap outputs: `/home/user/ohm/refs/comparisons/magic-systems/overlap/` (`goety-vs-malum-lodestone.md`, `malum-lodestone-vs-goety.md`, `blood-vs-malum-lodestone.md`, `blood-vs-goety.md`) with the row files `malum-lodestone-rows.tsv`, `goety-rows.tsv`, `blood-magic-rows.tsv`.
- Work folder (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/`.

No new script was written: `mixin_overlap.py` in `.claude/refs/comparisons/magic-systems/scripts/` was used as is.

Decision: pending (user).
