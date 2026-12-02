# Profile: Heart Crystals (heart-crystals)

Topic: max-health. Research date 2026-12-02. Work folder (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health/heart-crystals/`.

Stopper: none found. The Forge 1.20.1 jar has a Forge `mods.toml` with `[47,)` and `[1.20.1,)`. Nothing was run in a game, so "loads" means "by reading", not tested.

Labels: (Measured) = API, hash or count; (Measured by reading) = jar bytecode, resources or source at the matching commit; (Claimed) = an author, a listing or a page summary; (inference) = reasoned, not checked.

---

## 1. Identity

- Name: Heart Crystals. Slug: `heart-crystals`. Kind: mod (items and server-side data; both sides).
- Modrinth: https://modrinth.com/mod/heart-crystals (project id L49lo4m9; team with one member, the owner n643064). (Measured)
- CurseForge: none for this mod. The CurseForge slug `heart-crystals` is another project (author rose__________________, project 947411, Forge and NeoForge builds for 1.19.2, 1.20.1 and 1.21.1). (Claimed: a page summary, not checked by hand.) Not used here.
- Repository: https://github.com/n643064/HeartCrystals. Default branch `master`, its tip is commit `eaf295a` (2024-06-14 20:57 +0200), which is the 1.20.1 code. Other branches: `1.21.1`, `26.2-fabric`, `26.3-fabric`. No tags. There is no branch named 1.20.1. No README and no LICENSE file in the tree. (Measured: `git ls-remote`, shallow clone, history clone.)
- License: GPL-3.0-or-later on Modrinth; `mods.toml` says `GPLv3`. (Measured, Modrinth API and jar.)
- Issue tracker: https://github.com/n643064/HeartCrystals/issues (7 issues: 3 open, 4 closed). (Measured by WebFetch of the list page.)
- Official site and wikis: none found. Modrinth `wiki_url` and `discord_url` are empty. The GitHub wiki probe returned HTTP 403, which I could not read, so no wiki is decided. (Measured, partly.)
- Author: n643064. The Modrinth account was created 2022-01-11 and its bio links to github.com/n643064. (Measured; identity beyond that not checked.)

## 2. Release

- Newest 1.20.1 Forge file: `heart_crystals-1.0.0-forge.jar`, version `1.0.0` (Modrinth version number `1.0.0-forge`, name "Heart Crystals 1.0.0 - Forge"). Published 2024-06-14 20:40:28 UTC. Release type: release. Size 39,695 bytes. SHA-1 `b8e78c42c7fcd3708657865d50fde6490e842d88` (Measured: the downloaded file matches the Modrinth hash). SHA-512 matches the listing on its first 40 hex digits (Measured).
- The only 1.20.1 Forge file on Modrinth. The other 1.20.1 file is `1.0.0-fabric` (Fabric, not used). Later files are for 1.21.1 and 26.2/26.3 (Fabric or NeoForge). (Measured, Modrinth version list.)
- Loader and range, read from the jar's `META-INF/mods.toml` (Measured by reading): `modLoader = "javafml"`, `loaderVersion = "[47,)"`, mod `heart_crystals` version `1.0.0`. Dependencies: `forge` `[47,)` mandatory, side BOTH; `minecraft` `[1.20.1,)` mandatory, side BOTH (no upper bound). The pack's Forge 47.4.28 is in range. The jar has no `neoforge.mods.toml`. (Claimed: the Modrinth listing tags the file `forge` and `neoforge`; the jar does not show a NeoForge build, and NeoForge was not tested.)
- Loads on Forge 1.20.1: yes by reading (Forge 47 `javafml` mod with Forge 1.20.1 APIs: `LootTableLoadEvent`, `BuildCreativeModeTabContentsEvent`, `RegisterEvent`, `EntityJoinLevelEvent`, `PlayerEvent.Clone`). Not run in game.
- Provenance: the jar's classes match commit `eaf295a` (Measured by reading). The recipes and `en_us.json` are byte-identical to the source. `mods.toml` differs only in the version placeholder (`${version}` to `1.0.0`). The bytecode constants of `Config` (true, 80, 20, 1, false, 0) equal the source defaults. I did not rebuild the jar.
- Contents (Measured by reading): lang file, three item models and textures (two Krita `.kra` files), two recipes, `pack.mcmeta` with `pack_format` 15, icon, and the mod's classes (`Config`, `HealthState`, `HeartCrystalItem`, `HeartCrystalsCommon`) plus the Forge hook classes. No loot table, no worldgen, no `mixins.json`, no client-only class (no `Dist`, `OnlyIn`, `KeyMapping` or `Gui` strings). One leftover Architectury stub class (`PlatformMethods`) that the code does not use (inference).

## 3. Downloads and future

Downloads (Measured, Modrinth API, 2026-12-02):
- Project total: 940,378. Followers: 81.
- Per version: `1.0.0-forge` 886,660 (94.3 % of the project); `1.0.0-fabric` 17,151; the eight 1.21.1 and 26.x files 36,564. The ten files sum to 940,375, three below the project figure (not explained).
- What the count covers: every download of each file since it was published (the 1.20.1 files since 2024-06-14). The API does not separate launchers, loaders, mirrors or bots, so it does not show active installs. The `forge` and `neoforge` tags on the 1.20.1 file mean its count cannot be split by loader. (inference on the last point)
- CurseForge: no count for this mod. (The other project's count of 220,776 is a page summary, Claimed, and belongs to another mod.)

Dates (Measured):
- Last release, any loader: `1.0.4` for 26.2 and 26.3 (Fabric), 2026-11-12.
- Last 1.20.1 file: 2024-06-14.
- Last commit on the default branch `master`: `eaf295a`, 2024-06-14 20:57 +0200. Latest commit on any branch: `539e864` on `26.3-fabric`, 2026-11-12.
- Modrinth `updated`: 2026-11-12.
- For the Mod List: the rule in `CLAUDE.md` uses the default branch, so its Last Updated badge shows 2024-06-14, not 2026-11-12.

Future:
- The author states no direction in the repository (no README, no roadmap) or on Modrinth (the Modrinth changelog of the 1.20.1 file is empty). (Measured; Claimed: none found.)
- The 2026 work is on the 26.x Fabric branches. No commit has changed the 1.20.1 Forge code since 2024-06-14. (Measured.)
- Open issues: #2, #4, #5. Recent closed: #8 and #9 (both 2026-11-12, on the 26.2 Fabric build). Details in section 8.

## 4. Function

Purpose and category: a consumable item that raises the player's maximum health. Modrinth categories: adventure, game-mechanics, magic; additional: utility. (Claimed: listing.)

Description vs source: the jar description ("Adds Heart Crystals, which increase player health when consumed") and the Modrinth text match the source. The listing gives no numbers, no recipe chain, no cap and no note that dust has no survival source. No disagreement was found. (Measured by reading.)

Items (Measured by reading, `ModEvents`):
- Heart Crystal Shard: rarity rare, stack 64.
- Heart Crystal Dust: rarity uncommon, stack 64.
- Heart Crystal: rarity epic, foil (always glinting), stack 64.
- All three are added to the Ingredients creative tab.

Numbers (defaults; Measured by reading the source and the bytecode constants):
- Start: 20 HP (10 hearts). A player with no record gets `starterLife` (20) on first join (`EntityJoinLevelEvent`). Vanilla is 20, so a new player starts unchanged.
- Per crystal: `lifeIncrement` = 1 HP, which is half a heart. Use on the server: new value = stored value + 1. If the new value is at most `maxLife`, the MAX_HEALTH base is set to it and one crystal is consumed. Otherwise the item is refused and an action-bar message "Heart limit reached" is shown, and the item stays.
- Cap: `maxLife` = 80 HP = 40 hearts. 80 can be reached; 81 is refused.
- Crystals from 20 to 80: 60 (defaults). One heart needs two crystals.
- Recipes: 9 shards in a 3x3 grid make 1 crystal (`shard_to_crystal.json`). 9 dust in a 3x3 grid make 1 shard (`dust_to_shard.json`). (Measured by reading.)
- Shards for the full 60 crystals: 540 (arithmetic from the recipe).
- Dust: no survival source. No recipe makes it and no loot table gives it (only the shard pool is added). It exists in creative or by command. (Measured by reading; inference that no other source exists in this jar.)

Where the shards come from (Measured by reading, `ForgeEvents.loadLootTables` on `LootTableLoadEvent`):
- If `addHeartCrystalShardsToDungeonLoot` is true, each of these 10 chest tables gets one extra pool: one shard entry (count 1), rolled 0 to 4 times (`UniformGenerator.between(0, 4)`):
  - abandoned mineshaft (the listing misspells it "Abandodend Mineshaft"), simple dungeon, buried treasure, end city treasure, desert pyramid, jungle temple, woodland mansion, bastion bridge, bastion treasure, bastion other.
- Table IDs: the code uses the `BuiltInLootTables` constants. The path strings (`chests/...`) were not read here (no Minecraft jar on this machine). (inference)
- Per chest opening: 0 to 4 shards, each value equally likely, mean 2. (inference from the roll range; Claimed: issue #8 reports a measured 0 to 4, mean 2.0, with about 80 % of chests holding at least one, on the 26.2 Fabric build.)
- Chest openings for 540 shards at a mean of 2: about 270 (inference).
- Mob drops, boss drops, worldgen, structures, trades: none. (Measured by reading: the only event hooks are the ones listed in this section and section 2.)

Permanence and storage:
- The gain is permanent by default. The total is kept in the overworld's saved data (SavedData id `heart_crystals HealthState`, keyed by the player's scoreboard name, so the player's name). The player's MAX_HEALTH base also holds it. (Measured by reading; the file name and relog persistence of the attribute base are inference.)
- Later joins do not re-apply the value (only players with no record are set up). (Measured by reading.)

Death and respawn (`ForgeEvents.copyFrom`, `PlayerEvent.Clone` with `wasDeath`) (Measured by reading):
- If `resetOnDeath` is true: the value becomes `starterLife` (20).
- Otherwise: value = max(1, stored value minus `lifeLostOnDeath`). Default `lifeLostOnDeath` = 0, so the value is kept.
- On respawn the MAX_HEALTH base is set to the value and the health is set to it (so the player respawns at the new full value).
- With `lifeLostOnDeath` above 0 the floor is 1 HP, not `starterLife`. (Measured by reading; see issue #2.)
- A dimension change fires `Clone` with `wasDeath` false, so nothing is reset in this build. (Measured by reading.) Whether the attribute base survives a dimension change in game was not run. (inference)

PlayerRevive (installed, `playerrevive` 2.0.31) and the downed state (Measured by reading the jar):
- PlayerRevive's `LivingDeathEvent` handler, when revive is active, the source is not a bypass source and the player has not bled out, calls `startBleeding` and then `setCanceled(true)`. So the first lethal hit is cancelled and the player is downed. Heart Crystals sees no clone and no change during the downed state.
- Bleeding lasts `bleedTime` 1200 ticks (60 s), the pack's kept default (`.claude/refs/settings.md`, PlayerRevive section).
- When the bleed-out death happens, the death path above runs. (Measured by reading the branch order; the exact bleed-out branch was not traced line by line.)

Hardcore: the mod has no hardcore check (Measured by reading). No shipped file sets the vanilla hardcore flag (Measured: no hardcore key in `config/` or `options.txt`). If a vanilla hardcore world is used, a death ends the run; whether `Clone` fires in vanilla's hardcore death flow was not checked. (inference)

Dimensions: all reads and writes use `server.overworld()`'s saved data, so the per-dimension reset of issue #9 (26.x) does not apply to this build. (Measured by reading.)

HUD: the mod has no client HUD code (Measured by reading). The hearts drawn are vanilla's. At 80 HP the health bar is 40 hearts. Vanilla adds a row for each 10 hearts, so 4 rows, with the row spacing reduced (inference from vanilla's row formula, not read in this environment). A listing for another mod describes the same stacking (Claimed). The mod imposes no limit of its own. Nothing was run to confirm the rendering.

Keys: none. The mod registers no `KeyMapping`. The item uses the vanilla use action. The pack's key files do not set `key.use` (Measured: grep of `config/defaultoptions/keybindings.txt` and `extra/options.txt`), so the vanilla default applies (inference: right mouse button).

Sound and glint: fixed in code. Use plays `ZOMBIE_VILLAGER_CURE` (volume 0.8, pitch 2.0), and the item always has the enchantment glint. No option turns either off. (Measured by reading.)

Config (`config/heart_crystals.json`; Gson; the mod writes it on first start with its defaults, during its own constructor through `HeartCrystalsCommon.init` and `Config.setup`):

| Key | Default | Effect |
| --- | --- | --- |
| `addHeartCrystalShardsToDungeonLoot` | `true` | Adds the shard pool to the 10 chest tables |
| `maxLife` | `80` | Highest max health a crystal can reach (HP) |
| `starterLife` | `20` | Max health of a new player; reset value when `resetOnDeath` is true |
| `lifeIncrement` | `1` | HP per crystal (2 gives one heart per crystal) |
| `resetOnDeath` | `false` | On death, set max health to `starterLife` |
| `lifeLostOnDeath` | `0` | On death, lose this many HP (floor 1 HP) |

- Read by reading: the file is read on the server when a crystal is used or a death happens. If the file does not parse, `Config` keeps the built-in defaults and logs a stack trace.
- A key missing from the file loads as 0 or false (inference: Gson with a record, not tested). That would make a partial file mean "no crystals" for `lifeIncrement` = 0 or `maxLife` = 0.

## 5. Defaults

- The main feature is on by default: the shard pool is added to the 10 chest tables (`addHeartCrystalShardsToDungeonLoot` true), both recipes are on, the cap is 80 HP, and each crystal gives 1 HP. (Measured by reading.)
- Key bindings: none registered, so the key rule in `.claude/refs/notes.md` has nothing to check. (Measured.)
- The pack ships no `heart_crystals` config: no `config/heart_crystals.json`, no `config/defaultoptions/extra/config/heart_crystals.json`. The mod writes `config/heart_crystals.json` on first start with the defaults above.
- Consequence for shipping: a value other than the default belongs in `config/`. The mod creates its file in its constructor, before Default Options runs, so a copy under `extra/config/` would be skipped (inference from the timing rule in `CLAUDE.md`; not run in a first-launch log).

## 6. Dependencies and side

- Required: Forge `[47,)` (installed 47.4.28, in range) and Minecraft `[1.20.1,)` (installed 1.20.1, in range). (Measured by reading `mods.toml`.)
- Other required mods: none. The Modrinth dependency list of the 1.20.1 file is empty, and `mods.toml` names no other mod. (Measured.)
- Side: `both`. Reasons (Measured by reading): the items are registered on both sides, no class is client-only, and the crystal use is server logic (the client returns fail and does nothing). Modrinth: `client_side` required, `server_side` required. The metafile should carry `side = "both"`.

## 7. Conflicts with the installed mods

Same function and options already shipped:
- Checked for max-health writes by reading their jars: AttributeFix, Terramity, PlayerRevive and GraveStone (named in the records brief). L2 Hostility and Improved Mobs were not read in code. The other installed mod folders were not read for this.
- AttributeFix 21.0.5 (installed) (Measured by reading): its class holds a static map that sets 1,000,000 as the maximum for four attributes, MAX_HEALTH among them. The MAX_HEALTH field is `Attributes.f_22276_`, the same field that Heart Crystals uses. It changes ranges, not values. No `attributefix.json` is shipped, so its defaults apply at first launch (inference). It does not change the 80 cap. The vanilla upper bound (1024, from memory, not read here) matters only above 1024.
- Terramity 0.9.8 (installed), value conflict (Measured by reading, bytecode of its procedures):
  - Life Ring (tooltip "+2 Max Health"): `LifeRingItem.onEquip` calls `HoneyNecklaceBaubleIsEquippedProcedure`, which sets the MAX_HEALTH base to base + 2.0. `onUnequip` calls `HoneyNecklaceBaubleIsUnequippedProcedure`, which sets it to base - 2.0.
  - Life Ring + (tooltip "+4 Max Health"): `LifeRingPlusItem.onEquip` calls `CelestialBrewBaubleIsEquippedProcedure`, which adds 4.0 to the base. Its unequip path was not read.
  - Heart Crystals sets the same base value absolutely (`setBaseValue` in `HeartCrystalItem.use`, `HeartCrystalsCommon.setupNewPlayer` and `HeartCrystalsForge.copyFrom`; the call is `AttributeInstance.m_22100_`, verified in the jar).
  - Result (inference, not run): using a crystal, respawning or joining while the ring is worn overwrites the ring's bonus. Unequipping then subtracts 2 (or 4) from the crystal value. The player's value can end up different from the stored record. This is a value conflict, not a Mixin conflict, and it is the case of issue #5 (attribute modifiers instead of the base).
  - The Life Ring's and Life Ring +'s equip procedures are named after other items (Honey Necklace, Celestial Brew). That suggests copied code (inference).
- Improved Mobs and L2 Hostility: they scale mob health (`.claude/refs/settings.md` line 374: Improved Mobs `Max Health Increase` 17.0, for mobs). Their player code was not read; no max-health write to players is recorded in the records. (Claimed by the records.)
- PlayerRevive: no write to MAX_HEALTH (name check of its jar). Its death handler is in section 4.
- GraveStone (installed): its death handler `DeathEvents` and a ghost entity class refer to MAX_HEALTH by name (`GhostPlayerEntity`). This is the ghost, not the player's max health (inference). Not traced.
- Curios 5.14.1, GeckoLib 4.8.4: no link found.
- Same name, different mod: rose's Heart Crystals (CurseForge `heart-crystals`) is not installed. A user who adds one must pick one. (Claimed by the candidates note.)

Mixin scan:
- This jar has 0 Mixin rows: no Mixin config, no `org/spongepowered` class. `mixin_scan.py` run on the jar gives "0 rows from 0 jars". (Measured.)
- `mixin_overlap.py` against `<work dir>/installed-mixins.tsv`: 10,992 rows from 147 jars with Mixin rows. The index covers 147 of the 188 installed mod folders. Result: 0 pairs and 0 hard conflicts (no Redirect, ModifyConstant or Overwrite pair). (Measured.)
- Hand check of the classes this feature depends on (names as written, from the index; Measured): AttributeMap (harium Inject on `<init>`, platform Inject on `onAttributeModified`), AttributeSupplier (modernfix Inject on `<init>`), RangedAttribute (attributefix Accessor for minValue and maxValue; vanillabackport Accessor and Inject), DimensionDataStorage (create-steam-n-rails WrapOperation on `readTagFromDisk`, immersive-vehicles Accessor), ServerPlayer.restoreFrom (timeless-and-classics-zero Inject), ServerPlayer.changeDimension (distanthorizons Inject), PlayerList.placeNewPlayer (modernfix Redirect; balm and vanillabackport Inject). None is a hard conflict, since this candidate hooks nothing. Whether the `platform` attribute hook or the modernfix Redirect changes a value or an event here was not checked. (inference)
- Distant Horizons: nothing to check. The mod adds no terrain or blocks, only a loot pool.

## 8. Issues

Issue list (7: open #2, #4, #5; closed #1, #6, #8, #9). The texts below come from page summaries (WebFetch), not from the raw pages. (Claimed.)

Compatibility:
- #5, open, 2025-02-16, alexmozaidze: "[Feature Request] Use an attribute modifier for better compatibility". It asks for an `add_value` modifier instead of the base, "for more flexibility". No maintainer reply. It names no mod. This matches the Terramity value conflict in section 7.
- #4, open, 2024-12-11, Dralaon: "'Incompatible' with WoodWalkers" on Fabric 1.20.1 (0.16.9). A Fabric report; not this jar.

Conflicting:
- None reported on GitHub for the Forge build. The Terramity overlap in section 7 was found by reading and is not reported anywhere.

Bugs:
- #2, open, 2024-11-20, ketamine0389: "'lifeLostOnDeath' continues to remove health beneath 'starterLife'". Reading: the floor is `Math.max(1, ...)`, so the value can fall below `starterLife` (to 1 HP). The reporter later said part of the report was wrong (comment, 2024-11-21). No maintainer reply. This is in the 1.20.1 code.
- #9, closed 2026-11-12, tarzinio: "Max health is reset to starterLife on the first entry into another dimension" (26.2 Fabric, per-dimension storage). The 1.20.1 code uses the overworld storage only (section 4), so this mechanism is not in this build. (Measured by reading.)
- #8, closed 2026-11-12, tarzinio: "Shards are never added to chests: DUNGEON_LOOT.contains(...) is called with a ResourceKey" (26.2 Fabric). The 1.20.1 code compares `ResourceLocation` to `ResourceLocation` (Measured by reading), so this type mismatch is not in this build. No commit is linked to the closure.
- #1, closed 2024-11-21, NikitaDarkstar: shards in the crafting grid gave no crystal (1.21.1 NeoForge). Fixed in the 1.21 line per the owner. Not a 1.20.1 report.

Heavy:
- None reported. The jar is small: 39.7 KB, three items, two recipes, one loot pool, no Mixin.

Complicated:
- The chain: 9 dust to 1 shard to 1 crystal, and dust has no survival source (section 4). The full cap from 20 needs 540 shards. (Measured by reading and arithmetic.)
- #6, closed 2026-08-24, polykatt: "Needs some configurability features". It asks for a full heart per crystal, a configurable maximum, an optional death penalty, and toggles for the sound and the glint. The author replied that the heart features already exist (a config had been deleted by mistake) and closed the issue the same day. In the 1.20.1 code the per-crystal amount, the maximum and the death penalty are config keys (`lifeIncrement`, `maxLife`, `lifeLostOnDeath`, `resetOnDeath`). The sound and glint toggles do not exist (Measured by reading).

Game balance:
- No death penalty by default: `lifeLostOnDeath` 0 and `resetOnDeath` false keep the full value through death (Measured by reading). For a hardcore pack this is the main balance point.
- Loot: 0 to 4 shards per chest, so about 270 chest openings for the full cap (inference from the mean).
- The chest pool is added to the 10 structure tables only. Mobs and bosses give nothing, so the grind is structure-driven. (Measured by reading.)

## 9. Checks

Func ✓ · Future ✓ · DL ~ (Modrinth only; the CurseForge slug is another mod) · Build ✓ (by reading; not run) · Conf ✓ (0 hard conflicts against 147 installed jars with Mixin rows, out of 188 installed; a value conflict with Terramity's Life Ring found by reading, not a Mixin conflict)

## 10. Not checked

- Nothing was run: no game client, no server, no crafting, no chest roll, no death, no PlayerRevive, no HUD. Every behaviour is by reading or inference.
- Vanilla source is not on this machine. Not read: the loot table path strings, the `UniformGenerator` roll range, the vanilla MAX_HEALTH upper bound (1024, from memory), the HUD row formula, the MobEffect name behind `f_19601_`. These are labelled inference or Claimed.
- Terramity: the Life Ring Plus unequip path was not read. The Life Ring effect was read only as bytecode, not in game.
- PlayerRevive: the bleed-out and bleeding branches of `playerDied` were read from branch order, not line by line.
- GraveStone: its death handler was not traced. Improved Mobs and L2 Hostility: their player code was not read.
- The 186 other installed jars were not read. The Mixin index was used for hard conflicts only.
- GitHub: `gh api` refused this repository ("GitHub access to this repository is not enabled for this session"), so I used `git` (`ls-remote`, a shallow clone of `master`, a history clone, a fetch of commit `eaf295a`) and WebFetch of the issue pages. The issue texts are summaries. The GitHub wiki probe returned 403. Modrinth comments and reviews were not read.
- CurseForge: the other project's page was read by summary only. Not this mod.
- The 1.20.1 Fabric file `hiam9jnx` was not read (out of scope: Forge only).
- The saved-data file name, the attribute base persisting across relogs, and the dimension-change attribute carry-over are inference, not run.
- Working files (jar, clones, helper script) are in the work folder above. Nothing was added to the repository except this file.
