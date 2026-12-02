# Profile: Healing Pretty Good (healing-pretty-good)

Stopper: none. The newest 1.20.1 Forge file loads by its own metadata (`META-INF/mods.toml`: `javafml`, Forge `[47,)`, Minecraft `[1.20.1,1.21)`). Nothing was run in the game.

Labels: **Measured** (API, git, hash, counts over the files), **Measured by reading** (jar `mods.toml`, Mixin config, bytecode checked with `javap`, source, data files), **Claimed** (author text, a page read by WebFetch or a search snippet), **inference** (reasoned, not checked).

Work folder: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health/healing-pretty-good/` (`jar/` with the Forge jar, `src-forge/` the Forge repository at master, `src-mr/` the Fabric repository at branch 1.20, `src-revive/` PlayerRevive at branch 1.20 (`mod_version` 2.0.31, the installed version), `calc/` the drop and block arithmetic, `cand-mixins.tsv`, `overlap.md`).

## 1. Identity

- Name: Healing Pretty Good. Slug: `healing-pretty-good`. Kind: mod (Forge modid `healpgood`). **Measured**.
- Modrinth: https://modrinth.com/mod/healing-pretty-good (project id `XHAKyrZL`, team owner Deadlydiamond98). **Measured** (API).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/healing-pretty-good-forge (the Forge project; the slug without `-forge` is the Fabric project, per `candidates.md`). **Claimed** (page read by WebFetch).
- Repository: the Forge line is https://github.com/Deadlydiamond98/Healing-Pretty-Good-Forge (branch `master`; named by the CurseForge description). Modrinth's repository link is https://github.com/Deadlydiamond98/HealingPrettyGood (branch `1.20`, the Fabric line). Both cloned with `--depth 1`. **Measured**.
- Official site: none found. The author's wiki is https://github.com/Deadlydiamond98/HealingPrettyGoodWiki/wiki (linked by the CurseForge description; a GitHub Wiki run by the author counts as an Official Wiki under the project rule). Modrinth's `wiki_url` is https://modded.wiki/w/Healing_Pretty_Good (who runs modded.wiki was not checked). **Claimed** (links) / **Measured** (the Modrinth field).
- Discord (author's links, **Claimed**): https://discord.gg/XtwRRX2g8a (Modrinth body), https://discord.gg/yArvXz9tSq (CurseForge description), https://discord.gg/WEvJFtuTJU (permission requests, in the licence file). Three invites.
- Licence (**Measured by reading** of `LICENSE`): the code is MIT. The art is under an "ARR License" in the same file: use and adaptation are allowed only for assets obtained through the Validated Download Links (the Modrinth and CurseForge pages), showcasing needs credit, and any other use needs the author's permission. Modrinth shows `LicenseRef-CUSTOM` (linking the Fabric repository's `LICENSE`); CurseForge shows "All Rights Reserved" (**Claimed**). The three statements disagree. Whether a `.mrpack` that carries the jar counts as a Validated Download Link is not decided by the text (open for the researcher).

## 2. Release

- Newest 1.20.1 Forge file: `healpgood-1.5.3-all.jar`, version 1.5.3, Modrinth version id `5hpG2eFK`, published 2026-06-01T12:21:46Z, release type `release` (Modrinth) and "R, Latest release" (CurseForge, **Claimed**). Changelog: "Ported Latest Version to Forge". Size 2,050,875 bytes. **Measured** (API).
- Hash: sha1 `6db9845f164b19c95c7a9d2b393dc7718ac6883b`; sha512 `ad7ef4633f4445e50eeedd296ce1366c4586bd38c3bfdffd2b31b9793ee93d7403fcccdcddf756f5040ee04f2665af4a993ff81a819518a61f0c1bd88c29a995`. The downloaded file gives the same sha1 and sha512 as the API. **Measured**.
- Other 1.20.1 Forge files on Modrinth: 1.4.1F (2024-08-05), 1.4F (2024-08-01), 1.3.3F (2024-06-18). **Measured** (API). The 1.20.1 Fabric file of 1.5.3 (2026-01-01) is a separate file and is not used here.
- Loader: the jar has `META-INF/mods.toml` and no `neoforge.mods.toml`; `modLoader="javafml"`, `loaderVersion="[47,)"`. Modrinth also tags this file `neoforge`; the jar is a Forge build. **Measured by reading**.
- `mods.toml`: `modId="healpgood"`, `version="1.5.3"`, `displayName="Healing Pretty Good"`, no `clientSideOnly`. Dependencies: `forge` `[47,)` mandatory, `minecraft` `[1.20.1,1.21)` mandatory, both `side="BOTH"`. No other mod is listed. **Measured by reading**. The pack's Forge 47.4.28 is inside `[47,)`; Minecraft 1.20.1 is inside its range.
- Bundled library: MixinExtras 0.5.4 as Jar-in-Jar (`META-INF/jarjar/mixinextras-forge-0.5.4.jar`, range `[0.5.4,)`). The Mixins use `@WrapOperation` and `@Local`, so the jar needs MixinExtras and carries it. **Measured by reading**. The `all` in the file name most likely means the bundled libraries (**inference**).
- Mixin config: `mixins.healpgood.json`, `required: true`, `refmap: healpgood.refmap.json` (in the jar). `client`: `ClientPacketListenerMixin`. `mixins`: `EnderDragonMixin`, `ItemEntityMixin`, `PlayerMixin`. **Measured by reading**.
- Source and jar agree on the values that matter here: the jar's `HealPGoodConfig` bytecode holds the source defaults (section 4.7), `ExtraHealthHelper` holds the `2` and the `iconst_2 imul` of the caps, the pickup heals `getHealAmount() * 2`, and `EnderDragonMixin` holds `nextIntBetweenInclusive(10, 15)`. **Measured by reading** (`javap -c -p`). Not compared line by line.

## 3. Downloads and future

- Downloads: Modrinth 26,823 for the project (all files; published 2023-12-09; followers 51; the Forge file alone 1,029). **Measured** (API, 2026-12-02). CurseForge 119,431 (the Details section; "119.4K" in the header). The page gives no start date. **Claimed** (WebFetch summary, not checked by hand).
- Last release: 2026-06-01 (1.5.3, Forge). **Measured** (API).
- Last commit: Forge repository 2026-06-01 (`56f3b7bc`, "Port finished"); Fabric repository (branch 1.20) 2026-01-01 ("Updated KoalaLib Version"). **Measured** (git clone).
- Issues: the CurseForge tracker shows one issue, #1, open (section 8). **Claimed** (WebFetch). The GitHub API refuses this session (both `gh` and unauthenticated `curl`), so the GitHub issue lists were read from the github.com pages by WebFetch, which show "0 results" for both repositories. **Claimed**, not checked by hand.
- Direction, from the author's text (**Claimed**): the CurseForge description says "Now for Forge!". The Modrinth body FAQ says "Forge isn't my primary concern ... It's a possibility that 1.5+ won't be ported". That FAQ predates the Forge port of 2026-06-01, so it is stale for this file (**inference** from the dates). No roadmap is stated.

## 4. Function

Category: Modrinth categories `game-mechanics`, `magic`, `utility`; additional `adventure` (**Measured**). Kind: a healing and max-health item set with mob drops, a progression route on vanilla health (**inference** from the content).

What it does: adds two ways to raise max health by items (Heart Crystal, temporary; Heart Container, permanent), an item that removes them again (Empty Heart Container), heal items, a block set (Heart Crystal Blocks, Heart Lantern), an Ender Soul needed for the container, a Heart Bottle, and a music disc. Heart drops from mobs and the Ender Dragon are its other source of healing.

### 4.1 Max health: how much per item

- Each Heart Crystal (`crystal_heart`) adds 2 HP (1 heart) of **temporary** max health. Each Heart Container (`heart_container`) adds 2 HP (1 heart) of **permanent** max health. **Measured by reading** (`ExtraHealthHelper.addTempHealth(user, 2)`, `addPermHealth(user, 2)`).
- Each use also heals 2 HP (`user.heal(2)` in `AbstractHeartItem.consumeHeart`). **Measured by reading**.
- Storage: two counters per player, in HP, saved in the player's NBT (`healpgoodPermHealth`, `healpgoodTempHealth`). Each counter is one ADDITION attribute modifier on `generic.max_health`, named `permanent` or `temporary`, with a fixed UUID. **Measured by reading**.
- Caps: `heartContainerMax` (default 10) times 2 HP = 20 HP permanent = 10 hearts. `heartCrystalMax` (default 10) times 2 HP = 20 HP temporary = 10 hearts. An item is refused when `current + 2 > max * 2`. **Measured by reading**.
- Total at the shipped defaults: vanilla 20 HP + 20 HP permanent + 20 HP temporary = **60 HP = 30 hearts**. Arithmetic from the caps.
- Advancement `max_health` fires when both counters are exactly 20 HP (`PlayerMixin.tick`), that is 10 containers and 10 crystals. **Measured by reading**.
- Stack size 16 for the three heart items. **Measured by reading** (`stacksTo(16)`).
- Shared cooldown: after any one of Heart Crystal, Heart Container or Empty Heart Container is used, all three get a 20-tick cooldown (`applyCooldown`). **Measured by reading**.

### 4.2 Recipes (Measured by reading of the data files)

| Item | What it does | Recipe |
| --- | --- | --- |
| Heart Crystal Sliver | material | 1 Heart Crystal Shard gives 9 slivers (shapeless) |
| Heart Crystal Shard | material | 9 slivers in a 3x3 grid |
| Heart Crystal Block | block | 4 shards in a 2x2 grid |
| Heart Crystal (`crystal_heart`) | +1 heart temporary, heals 2 HP | 6 shards and 1 Ghast Tear (`#G#` / `###` / ` # `) |
| Empty Heart Container | removes 2 HP (permanent first, then temporary), hurts the user 2 HP | 4 Gold Ingot, 2 Gold Nugget, 2 shards, 1 Glass Pane (`GNG` / `#P#` / `GNG`) |
| Heart Container (`heart_container`) | +1 heart permanent, heals 2 HP | 4 Gold Ingot, 1 Crystal Heart, 2 shards, 1 Ender Soul, 1 Bottle O' Healing (`GHG` / `#S#` / `GBG`) |
| Heart Container (from Empty) | same result | Empty Heart Container, Crystal Heart, Ender Soul, Bottle (shapeless) |
| Heart Container (from Piece) | same result | 4 Heart Piece (shapeless) |
| Heart Cookie | heals 1 HP | 4 Wheat and 2 slivers give 4 cookies |
| Crystal Apple | heals 8 HP, plus effects | 4 slivers, 4 shards and 1 Apple (`S#S` / `#A#` / `S#S`) |
| Heart Lantern | Regeneration block | Heart Crystal Block, 7 Iron Nugget, 1 Ghast Tear (`iti` / `i#i` / `iii`) |

### 4.3 Where each material comes from (Measured by reading)

- **Shards and slivers** come only from a Heart Crystal Block mined without Silk Touch (block loot table): one sliver always; plus 1 to 2 slivers with 20 %; 1 shard with 10 %; plus 1 to 2 shards with 5 %. Expected per block: **1.3 slivers and 0.175 shards** (computed; 9 slivers = 1 shard, so about 0.32 shard-equivalent per block). A Crystal Heart (6 shards) takes about **19 blocks** on average, a Heart Container's own 2 shards about 6 more, so about 25 blocks per container (computed expectation, not measured). Silk Touch gives the block itself.
- **Wandering Trader**, rare trade: 9 Emerald for 1 Heart Crystal Shard (max 3 uses per offer).
- **Heart Crystal Block in the world** (worldgen, JSON and the block count of each NBT template):
  - `heart_crystal` set: spacing 30 chunks, separation 15 (random spread). Templates `small` (22 blocks, weight 10) and `medium` (52 blocks, weight 2). Overworld biomes, underground (absolute Y -50 to 50), terrain `beard_box`. Mean 27 blocks per structure (computed from the weights).
  - `heart_crystal_big` set: spacing 7, separation 3. Template `large` (88 blocks) only, in `minecraft:lush_caves` and `mushroom_fields` only.
  - Placement frequency in game was not measured.
- **Ender Soul**: the `endersoul_dropping_mob` tag (Enderman, Endermite, Shulker; optional Enderzoology, AdventureZ, Endermanoverhaul and MutantMonsters ids if present) drops 1 soul with 5 % plus 1 % per looting level (`random_chance_with_looting`). The mini-boss tag (`endersoul_dropping_miniboss`, MutantMonsters' Mutant Enderman) uses the same table in code: `SOUL_MINIBOSS` points to `endersoul_reg_mob`, so the miniboss file is not used. At looting 0 that is 20 kills per soul on average (computed as 1 / 0.05). The Ender Dragon drops 4 to 6 souls (uniform), placed above the End podium with glow.
- **Bottle O' Healing**: no recipe and no loot table in the jar (grep over the source and the jar). Its only source is a **Cleric villager's master-level trade** (level-5 list): 3 Emerald for 1 bottle, max 3 uses, 2 XP, price multiplier 0.1. Whether a given Cleric shows that offer is vanilla behaviour (not read).
- **Heart Piece**: no source at all (no loot table, no trade, no recipe result). It appears only as an ingredient of "Heart Container (from Piece)" and in the creative tab. The piece recipe cannot be fed in survival in this jar.
- Gold, Ghast Tear, Glass Pane, Wheat, Apple, Iron Nugget: vanilla drops or trades (not read).

### 4.4 Hearts from mobs (the drop formula)

`HealPGoodAfterDeathEvent.dropHearts`, on `LivingDeathEvent`, for every living entity except players, `AmbientCreature` (bats) and the Ender Dragon (**Measured by reading**):

- rolls = `(int) (maxHealth / healthToHearts)`, that is `floor(maxHealth / 7)`; a mob under 7 max HP gets no roll;
- chance = `regularDropChance` (0.15) + `passiveAugment` (-0.4 if the mob is an `AgeableMob`) + `healthAugment` (0.01) times `maxHealth`;
- each roll drops 1 heart pickup if `random <= chance`; after each drop `chance -= chanceDecay` (0.05).

Expected pickups at the shipped defaults, computed by an exact recursion over the formula (not in game). Max HP values of vanilla mobs are from the vanilla game data (**Claimed**, not read in a file here):

| Mob (max HP) | Rolls | Expected pickups (1 heart each) |
| --- | --- | --- |
| Passive AgeableMob, 10 HP (cow type) | 1 | 0.00 |
| Passive AgeableMob, 50 HP | 7 | 1.51 |
| Zombie, skeleton, creeper, 20 HP | 2 | 0.68 |
| Enderman, 40 HP | 5 | 2.49 |
| Iron Golem or Ravager, 100 HP | 14 | 11.62 |
| Wither, 300 HP | 42 | 42.00 (every roll drops) |
| Warden, 500 HP | 71 | 71.00 (every roll drops) |
| Zombie at Improved Mobs' cap, 340 HP (17 times) | 48 | 48.00 (every roll drops) |
| Terramity boss, 450 HP and 1000 HP | 64 and 142 | 64 and 142 (every roll drops; the chance stays at or above 1, computed by hand) |

- An `AgeableMob` drops only above 25 max HP (0.15 - 0.4 + 0.01 times HP > 0). Animals and villagers are `AgeableMob` in vanilla (**Claimed**, class hierarchy not read).
- Each pickup heals 2 HP (section 4.6). Pickups within the 0.5-block inflated box merge; the stored amount adds up, but it is read at most as 9, so one pickup entity heals at most 18 HP (**Measured by reading**, `getHealAmount` with `Math.min(..., 9)`).
- Ender Dragon: no formula; `EnderDragonMixin` spawns **10 to 15 pickups** at its death, and `dragonDropsSouls` gives 4 to 6 Ender Souls (sections 4.3 and 4.7). **Measured by reading**.
- Heart Crystal Block, broken without Silk Touch: 50 % chance of one heart pickup, if the game rule `doBlockDrops` is on (`popExperience` override). **Measured by reading** (the call path from `DropExperienceBlock` was not read).

### 4.5 Permanent or temporary, death and respawn

- **Permanent** stays until an Empty Heart Container removes it (which gives back one Heart Container item). It is saved in the NBT and as a permanent attribute modifier. **Measured by reading**. Its survival of a log-out is **inference** from the save path.
- **Temporary** stays while the player lives and is also saved. On death the mod copies only the permanent counter: `HealPGoodRespawnEvent` runs on `PlayerEvent.Clone` with `isWasDeath()` and calls `setPermHealth(new, oldPerm)`, which re-applies the permanent modifier. **Measured by reading**.
  - The temporary counter is not copied and the temporary modifier is not re-applied, so the new player starts at 0 temporary HP. **Measured by reading**.
  - Whether vanilla also copies the old attribute modifiers to the new player (which would leave the temporary HP on the new max) was not read. **Inference**: the temporary HP is lost. Open: test in game (craft a Crystal, die, read the max HP).
- **Respawn heal**: `healOnRespawn` is `false` by default. Then the mod does not change the current health; the respawn health is vanilla's (not read). The config text says the permanent hearts "won't be replenished when you respawn". If `true`, the mod calls `heal(permHealth * 2)`. `permHealth` is in HP, so the heal is **twice the permanent HP** (**Measured by reading**; the factor 2 looks unintended, **inference**). Vanilla caps the heal at the max.
- **Clone without death** (`wasDeath = false`): the mod copies neither counter. Whether vanilla recreates the player entity without a death in this pack (for example when returning from the End) was not read. Open.
- **PlayerRevive** (installed, 2.0.31): on a lethal hit of a player the death event is cancelled and the player bleeds. Health is set to `bleedingHealth` (10 HP by default, `PlayerReviveConfig` line 80), the bleed lasts `bleedTime` 1200 ticks by default. No death and no clone happen, so both counters and the max stay. **Measured by reading**.
  - Revive sets health to `healthAfter` (2 HP by default; the pack keeps it, `.claude/refs/settings.md`) and keeps the max, so a revived player keeps all the extra hearts. **Measured by reading**.
  - If the timer runs out, PlayerRevive calls `setHealth(0)` and `die()`. That is a real death (its `playerDied` returns early for a bled-out player), so the clone runs with `wasDeath = true`: permanent kept, temporary lost (as above). **Measured by reading**.
  - A log-out while bleeding also goes through `kill` (`playerLeave`). Whether the temporary counter survives the next log-in was not checked (open).
- **Hardcore**: `.claude/refs/settings.md` has no vanilla hardcore key. If the world has the vanilla hardcore flag, the player ends in spectator mode after death and no normal respawn happens. Not read; open.
- **GraveStone** (installed) places a grave of the items on death. The counters are not inventory, so the grave does not change them (**inference**).

### 4.6 Healing it gives

- **Heart drop** (`HeartPickupEntity`): on touch heals `getHealAmount() * 2` HP. The stored amount starts at 1 (`defineSynchedData` with `HEAL_AMOUNT = 1`), so **one pickup = 2 HP = 1 heart**. A pickup adds no max HP. **Measured by reading** (`javap`: `iconst_2`, `imul`, `Player.m_5634_` (heal)). Lifetime 6000 ticks (5 minutes); gravity; it drifts toward a player within 8 blocks; it does not heal past the max.
- **Heart Crystal or Heart Container use**: heals 2 HP (1 heart) and adds 2 HP of max.
- **Empty Heart Container**: removes 2 HP of max, permanent first (a Heart Container item goes to the user), otherwise 2 HP of temporary. Then it **hurts the user 2 HP** with damage type `empty_heart_container` (scaling `never`, no bypass tag in the jar, so armour applies: **inference**). At 1 or 2 HP that can be lethal (**inference**, not tested). **Measured by reading**.
- **Heart Cookie**: heals 1 HP (half a heart). **Measured by reading**.
- **Crystal Apple**: heals 8 HP, plus always-applied vanilla effects: Health Boost level 0 for 2400 ticks, Absorption level 0 for 2400 ticks, Regeneration level 0 for 400 ticks (durations and levels **measured by reading**; what the vanilla levels give was not read).
- **Heart Lantern**: every 60 ticks, players within `heartLanternX` (7) blocks horizontally and `heartLanternY` (3.5) vertically get Regeneration I for 60 ticks. **Measured by reading** (the vanilla regeneration rate was not read).

### 4.7 Config (keys and defaults)

File: `config/healpgood-common.toml` (COMMON type, `context.registerConfig` in `HealingPrettyGood`; the name follows Forge's `<modid>-common.toml` rule, **inference**). The spec has no sections, so all keys sit at the top level. Defaults checked in the jar bytecode (`javap`, `HealPGoodConfig`).

| Key | Default | Effect |
| --- | --- | --- |
| `seasonalHearts` | `"Dynamic"` | Appearance and sound: Dynamic (by date), Default, Christmas (candy canes), Pride Month (rainbow), April Fools (bagels, with a sound) |
| `dragonDropsHearts` | `true` | Ender Dragon: 10 to 15 pickups |
| `dragonDropsSouls` | `true` | Ender Dragon: 4 to 6 Ender Souls |
| `heartLanternX` | `7` | Lantern radius, horizontal (blocks) |
| `heartLanternY` | `3.5` | Lantern reach, vertical (blocks) |
| `regularDropChance` | `0.15` | Base chance per roll |
| `passiveAugment` | `-0.4` | Added for an `AgeableMob` |
| `healthAugment` | `0.01` | Added per max HP point |
| `healthToHearts` | `7` | Max HP per roll; `0` gives one roll, not zero (the comment says it "prevents extra hearts") |
| `chanceDecay` | `0.05` | Subtracted after each drop |
| `healOnRespawn` | `false` | See 4.5 (`true` heals twice the permanent HP) |
| `heartCrystalMax` | `10` | Temporary cap, in hearts (times 2 HP) |
| `heartContainerMax` | `10` | Permanent cap, in hearts (times 2 HP) |
| `heartContainerGlow` | `false` | Heart Containers on the ground glow |

Hard-coded (no key): 2 HP per Crystal and Container; 2 HP heal per pickup and per use; the 9-unit read cap of a merged pickup; the Empty Heart Container's 2 HP; the cookie's 1 HP and the apple's 8 HP; the 20-tick cooldown; the Cleric and Wandering trades; the recipes. **Measured by reading**. See 4.9 for the author's text on this.

### 4.8 HUD and visuals

- The mod has **no HUD code**: no GUI overlay is registered (no `RegisterGuiOverlaysEvent`, no `ForgeGui` hook in any class of the jar; checked over every class by string search). The heart row is drawn by **vanilla**. **Measured by reading**. The client classes register the pickup and bottle renderers and swap the pickup sound (`ClientPacketListenerMixin`). **Measured by reading**.
- Vanilla rows: the wiki page read says the bar is "usually based on a single row of 10 heart icons" (**Claimed**). A search snippet (a Colorful Hearts listing) says vanilla adds rows once health or absorption passes 10 hearts (20 HP) (**Claimed**, not read in source). A Mojang bug, MC-260937 (search snippet, not fetched), reports that very high max health draws enough hearts to block the view. The row layout above 20 HP was **not read**. With the default 30 hearts it is 3 rows (**inference**). Open: look in game.
- Index: no installed mod hooks the player's heart row by name. The installed `ForgeGui` hooks are `renderArmor`, `renderAir`, `renderFood`, `renderTitle` and `renderHealthMount`. **Measured** (`installed-mixins.tsv`, names only).
- Seasonal look: with `Dynamic`, the hearts change by date (the config comment: candy canes at Christmas, rainbow in Pride Month, bagels on April 1 with a sound). It is December now, so the Christmas look applies (**inference** from the date; `SeasonUtil` not read in full).

### 4.9 Where the description and the source disagree

- Modrinth update 1.1.0 says the configs control "how much health each gives you". The source fixes 2 HP per item and has no key for it. **Measured by reading** (the text is **Claimed**).
- Modrinth update 1.2.0 says the Empty Heart Container takes permanent hearts first and does not give a heart item back for temporary ones. The source agrees. **Measured by reading**.
- The Modrinth FAQ ("Forge isn't my primary concern") predates the 1.5.3 Forge port. **Claimed**; stale (**inference**).
- The Heart Bottle is in no text. CurseForge issue #1 says it gives no hearts when thrown; the source gives it no hit effect and consumes one on right-click. **Measured by reading**.
- The Heart Piece is in a recipe and in the creative tab and nowhere else. **Measured by reading**.
- The `healthToHearts` comment says `0` prevents extra hearts; the code gives one roll. **Measured by reading**.

## 5. Defaults

- Main feature on by default: **yes**. Heart drops (base chance 0.15), Ender Dragon drops, Ender Souls, the crafting of Crystals and Containers, and the 10/10 caps are all on. No key turns the crafting off. **Measured by reading**.
- Nothing for this mod is shipped in `config/` or `defaultconfigs/` (grep: no file names `healpgood` or `heart`) and `.claude/refs/settings.md` has no section for it. **Measured**.
- Key bindings: **none**. The mod registers no `KeyMapping` (grep over the source and every class of the jar: none). **Measured by reading**. It uses the vanilla use key (right-click) for the hearts, the bottle and the Empty Heart Container. Against the key rule (`.claude/refs/notes.md:11`) there is nothing to check.
- Fit point with the pack's own keys: `.claude/refs/notes.md:13` records that while left Ctrl is held, the right-click mappings without a combination (`key.use`, item use) do not fire. So a heart item cannot be used while left Ctrl is down. **Inference** from the notes, not tested in game.

## 6. Dependencies and side

- Required mods: **none**. The Modrinth Forge file has no dependency (**Measured**); `mods.toml` lists only `forge` and `minecraft` (**Measured by reading**).
- Bundled library: MixinExtras 0.5.4 (Jar-in-Jar, section 2). It is not a separate mod; the jar carries its own copy. The index has no rows for MixinExtras copies (the library has no Mixin classes), so the copies in the installed jars were not checked. `.claude/refs/notes.md:24` says Punchy! Moves bundles MixinExtras too (version not read). Open: a version clash between Jar-in-Jar copies would show at launch.
- Minecraft `[1.20.1,1.21)`: the pack is 1.20.1 (ok). Forge `[47,)`: the pack's 47.4.28 is inside (ok).
- Side: **both**. Modrinth: `client_side` required, `server_side` required (**Measured**). The client-only code is `HealingPrettyGoodClient` (`Dist.CLIENT`), `HeartPickupEntityRenderer` and `ClientPacketListenerMixin`. The rules, the counters, the recipes and the caps run on the server. packwiz side: `both` (**inference**: the metafile is not added).
- Config is COMMON: the server's copy decides on a server (**inference** from Forge's COMMON type).
- Assets and data come inside the jar (`assets/healpgood`, `data/healpgood`); there is no separate resource pack. **Measured**.
- Worldgen and Distant Horizons: the heart crystal structures are underground (start Y -50 to 50) and place `healpgood:heart_crystal_block` (the only block in the three templates, from the NBT palettes). Nothing is placed above ground, so the surface LODs are not changed by the structures (**inference**). The LOD colour of the block was not checked.

## 7. Conflicts with the installed mods

### 7.1 Same function, and the installed mods that act on the same numbers

- By name, no installed mod adds hearts, heart items, souls, bottles or crystals. The 188 installed folders hold none matching heart, life, crystal, soul or bottle. **Measured** (names).
- Installed mods that act on the numbers this mod uses:
  - **Improved Mobs**: mob health is multiplied by `1 + 0.016 x difficulty`, up to the cap, which is 17.0 in the pack (`.claude/refs/settings.md:374`, **Claimed** from the records; the mod's source was not read). The drop formula reads `getMaxHealth()` at death (**Measured by reading**), so a scaled mob drops more: a zombie at 17 times (340 HP) gives 48 pickups (computed).
  - **L2 Hostility** and **L2 Complements** (installed): mob levels and health, with the same effect on the drop count (**inference**; their health code was not read).
  - **Terramity** (installed): bosses at 450 to 1000 HP, boss health scaling on (`.claude/refs/settings.md:447`; `.claude/refs/issues.md:371`; **Claimed** from the records). The formula does not exclude them, so by the formula a 450 HP boss gives 64 pickups and a 1000 HP boss 142 (computed). Terramity's own boss code was not read.
  - **AttributeFix** (installed, `.claude/refs/list.md:113`): "Removes arbitrary limits on Minecraft's attribute system" (Modrinth description, **Measured** by API). Its effect on the `max_health` bounds was not read. The pack's total here (60 HP) is far below the vanilla upper bound (the value was not read; **inference**).
  - **PlayerRevive** and **GraveStone**: section 4.5. Neither changes the counters.
- Options the installed mods already ship that do the same job: none for hearts. The options that change the drop count are Improved Mobs' cap and L2 Hostility's levels (above).
- Not installed, same function (listed in `candidates.md`): Heart Crystals (`heart_crystals`, a different author), Heart Balance, Health Canisters, LevelHearts.

### 7.2 Mixin scan (`mixin_scan.py` and `mixin_overlap.py`, against `installed-mixins.tsv`)

- Index: 10,992 rows from **147** of the **188** installed jars (all 188 jars are in `installed/`). **Measured**.
- Candidate: `healpgood-1.5.3-all.jar` gives 10 rows. **Measured by reading**:
  - `EnderDragonMixin`: Inject `tickDeath`, at INVOKE `ExperienceOrb.award`.
  - `ItemEntityMixin`: Inject `tick`, at HEAD.
  - `PlayerMixin`: Inject `tick`, `addAdditionalSaveData` and `readAdditionalSaveData`, all at HEAD (plus `@Unique` fields and the `IPlayerHealth` interface).
  - `ClientPacketListenerMixin`: WrapOperation `handleTakeItemEntity`, at INVOKE `playLocalSound`.
- Overlap: 12 pairs on the same class and method, **0 hard conflicts** (`mixin_overlap.py`, output `overlap.md` in the work folder). The pairs are plain injects:
  - `ItemEntity.tick` with ad-astra, ae2 and botania;
  - `Player.tick` with better-combat, create-steam-n-rails, playeranimator, tenshilib and vanillabackport;
  - `Player.addAdditionalSaveData` and `readAdditionalSaveData` with parcool.
- Hard-conflict rows quoted: none.
- Checked by hand, because the names as written do not match:
  - No installed `Redirect`, `ModifyConstant` or `Overwrite` row names the candidate's hooked methods (`Player.tick`, `ItemEntity.tick`, the two save-data methods, `EnderDragon.tickDeath`, `ClientPacketListener.handleTakeItemEntity`). The scan rows on `ExperienceOrb` (clumps, `repairPlayerItems`) and `LivingEntity.dropExperience` (L2 Complements and L2 Hostility, a `WrapOperation` on the `ExperienceOrb.award` call) are other methods.
  - **BadOptimizations** (installed) has `@Overwrite` on 6 `Player` methods and 7 `LivingEntity` methods, named by SRG: `m_36170_`, `m_6103_`, `m_36344_`, `m_5737_`, `m_36331_`, `m_36332_` (Player); `m_6117_`, `m_7655_`, `m_21209_`, `m_21223_`, `m_21234_`, `m_21235_`, `m_21257_` (LivingEntity). The scan compares names as written, so these cannot match the candidate's hooks by name. The candidate's heal and health path runs through `LivingEntity`. If `m_21223_` is `getHealth` (the SRG number suggests so; **not verified**), an overwrite there sits under every heal of this mod. **Open**: map the SRG names before a verdict.
  - MixinExtras copies in the installed jars: not in the index (section 6).

### 7.3 Keys, HUD and config files

- Keys: section 5 (no key; right-click and the Ctrl rule of `.claude/refs/notes.md:13`).
- HUD: no installed mod hooks the player's heart row by name (section 4.8).
- Config: no file of this mod in `config/` or `defaultconfigs/`, no section in `.claude/refs/settings.md`. If shipped, the file is gameplay (drops, caps) and goes under `config/` (the rules put enforced settings there). `seasonalHearts` is cosmetic, but it sits in the same file, so the whole file goes under `config/` (**inference** from the rule).

## 8. Issues

- **Bugs**: CurseForge issue #1, "Bottles o' Healing don't work on newest version of Forge 1.20,1", **open**, opened and updated 2026-09-10, reporter aghostofstarman: "Tested alone. When you throw the bottle no hearts come out." No author reply is shown. (**Claimed**, WebFetch.) The jar agrees: the bottle is a plain `ThrowableItemProjectile` with no hit effect (**Measured by reading**: `javap` shows only its constructors, `getDefaultItem` and `getGravity`), and right-click throws it and consumes one (`HeartBottleItem.use`, `shrink`). The bottle has no use except as an ingredient, which only a trade gives (section 4.3).
- **Compatibility**: none reported. The issue tracker has one issue. The scan shows no hard conflict (section 7.2).
- **Conflicting**: none reported.
- **Heavy**: the formula gives 42 pickups from a Wither and 71 from a Warden, and 48 from a zombie at 17 times (Improved Mobs). Each pickup is an entity that runs a nearest-player search and an entity query every 20 ticks (`expensiveUpdate`, **Measured by reading**) and lives 6000 ticks. The cost was not measured (**inference**: a crowd of pickups adds server load).
- **Complicated**: a Heart Container needs five item kinds, and its bottle exists only as a Cleric trade. The Heart Piece has no source. The Empty Heart Container hurts its user. The drop formula has six values (**Measured by reading**).
- **Game balance**:
  - By design: 30 hearts with the default caps. Each mob's drop grows with its max HP (the `healthAugment` term), so the strongest mobs give the most healing. Scaled mobs (section 7.1) drop more.
  - The Ender Dragon's fixed 10 to 15 pickups.
  - `healOnRespawn = true` heals twice the permanent HP (section 4.5).
- Description against code: section 4.9.
- Reviews: the CurseForge page shows no comments or reviews (**Claimed**, WebFetch). Modrinth reviews were not read.

## 9. Checks

Func ✓, Future ~ (GitHub issues by WebFetch only, the API refused), DL MR+CF ~ (the CurseForge count is a WebFetch summary), Build ✓, Conf ~ (188 installed jars, 147 with Mixin rows, 0 hard conflicts by name; BadOptimizations' 13 SRG-named overwrites not mapped; MixinExtras copies in the installed jars not in the index).

## 10. Not checked

- In game, nothing was run: drop rates, pickup merge and drift, the actual heal, the respawn health, the temporary reset after death, a clone without death, the bleed-out with counters, a log-out while bleeding, the vanilla hardcore flag, the HUD at 30 hearts, right-click use under Ctrl, the Heart Crystal Block frequency.
- Vanilla source (not in any clone here): `Player.restoreFrom` and whether attribute modifiers are copied on respawn; the respawn health; the `DropExperienceBlock` call path; what the vanilla effect levels give; how many offers a Cleric shows; the HUD row rule above 20 HP (search snippets only).
- GitHub issue lists: the API is refused for this session (`gh` and `curl`); the github.com pages gave "0 results" by WebFetch, not checked by hand. CurseForge download start date. Modrinth reviews.
- The SRG-to-Mojang names of BadOptimizations' overwrites, and whether `m_21223_` is `getHealth`.
- Bundled MixinExtras versions in the installed jars (not in the index).
- Source of Improved Mobs, L2 Hostility and Terramity (their numbers come from `.claude/refs/settings.md` and `.claude/refs/issues.md`); AttributeFix's cap on `generic.max_health`.
- Whether a modpack `.mrpack` that carries the jar is a "Validated Download Link" distribution under the art licence (a question for the researcher and the user).
- The wikis (GitHub Wiki, modded.wiki) and the Discord were not read. The Fabric line was not compared with the Forge build (not in scope).

## Open questions for the researcher and the user

1. Temporary hearts after death: lost, as the code suggests? Does the new player keep the old temporary modifier? (test in game)
2. Respawn health with `healOnRespawn = false` (vanilla value).
3. The Heart Bottle: only a Cleric trade gives it, and it does nothing thrown (CurseForge issue #1). Is that the intended state?
4. The Heart Piece has no source: the piece recipe is unreachable in survival.
5. The art licence (ARR) and a modpack that carries the jar.
6. Whether the world uses the vanilla hardcore flag (it changes the death path).
