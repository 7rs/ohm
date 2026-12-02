# Vital XP: profile

Topic: max-health (question from the user, in Japanese: how much can it enhance, and what kind of enhancement is it). Research date 2026-12-02. Work folder (outside the repository): `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/max-health/vital-xp/`. Labels: Measured (tool output, API, hash), Measured by reading (source, bytecode, `mods.toml`), Claimed (author, listing, changelog, a summarizer), inference.

No stopper: the 0.5 jar declares Forge `[47,)` and Minecraft `[1.20.1,1.21)` and has no dependency that is missing. It was not run in a game or on a server.

## 1. Identity

- Name: Vital XP (`displayName` in `mods.toml`), mod id `vitalxp`, slug `vital-xp`. Kind: mod (Modrinth `project_type` = `mod`).
- Modrinth: https://modrinth.com/mod/vital-xp (project id `qCyB4FAq`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/vital-xp
- Repository: https://github.com/4dr4ke/Vital-XP (Measured: `git clone` and `git ls-remote`; default branch `master`; 3 commits; no tags; GitHub releases not checked, the API refused the repository). Modrinth `source_url` is empty; the CurseForge page links the repository (Claimed: summarizer).
- Official site: none (Modrinth `wiki_url`, `discord_url`, `issues_url` and `donation_urls` are empty; no `displayURL` in `mods.toml`). Wiki: none found. Modrinth lists no issue tracker.
- Author: Zeus (Modrinth owner; team member `Zeus`; `authors="Zeus"` in `mods.toml`; git author `Zeus`). The GitHub owner handle is `4dr4ke`. The Modrinth account has 2 projects: this one, and `flains` (34 downloads, updated 2026-11-01). Measured on the API.
- License: "All Rights Reserved" (Measured by reading: `mods.toml`). Modrinth (`LicenseRef-All-Rights-Reserved`) and CurseForge say the same (Measured on the API, Claimed on the page).
- Modrinth categories: `adventure`, `game-mechanics`; environment `client_and_server` (Measured on the API).

## 2. Release

Newest file for Minecraft 1.20.1 on Forge (Measured on the Modrinth API; the file was downloaded and hashed):

- Version: `0.5-1.20.1`. File name: `vitalxp-0.5-1.20.1.jar` (Modrinth file id `EFLVoX2h`). Size 21,489 bytes.
- Date: 2026-05-03 08:46:54 UTC (Modrinth `date_published`). Release type: `release`. Modrinth downloads of this file: 297.
- Hash: sha1 `c33b196c42ed36cd24b448a1bdeb9eaf0044409e` (my download matches). sha512 starts `42be52989d8555413f0e2ea384ccb3a2`, the same as Modrinth's full value.
- Changelog (Claimed, Modrinth): "Fixed a bug related to the render of hardcore hearts".
- Loader and range (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`, dependency `forge` `[47,)` mandatory, dependency `minecraft` `[1.20.1,1.21)` mandatory, `side="BOTH"` for both. `clientSideOnly` is not set (commented out), so the mod is not client-only. No `[[mixins]]`, no Jar-in-Jar, no libraries.
- Manifest (Measured by reading): `Implementation-Version: 0.5-1.20.1`, timestamp 2026-05-03T10:30:48+0200.
- The Modrinth file list for 1.20.1 Forge (Measured): 0.5 (2026-05-03), 0.4 (2026-01-25, 150 downloads), 0.3 (2026-01-16), 0.2 (2026-01-08), 0.1 (2026-01-02). The 1.21.1 file is NeoForge only (0.4, 2026-01-25). Older Forge files for 1.12.2, 1.16.5 and 1.19.2 also exist.
- Not checked: the Forge 1.20.1 build that the jar was compiled against (the HEAD build file says Forge 47.4.13; the 0.5 build is not in the repository).

## 3. Downloads and future

- Downloads: Modrinth 1,389 (API, counted 2026-12-02; Measured). CurseForge 1,200 (Claimed: a WebFetch summary of the page, 2026-12-02; not checked by hand). Modrinth followers: 5.
- Last release: 0.5 on 2026-05-03 (7 months before the research date). Since then the author published nothing for 1.21.1 (NeoForge 0.4 is still the newest there).
- Last commit: 2026-01-17, `f9213c7` "Create README.md" (Measured by `git clone`). The repository has 3 commits in total (2026-01-17). The jar of 2026-05-03 has code that the repository does not have (see section 4.11), so the public source is older than the 0.5 jar.
- Open and recent issues: not read. The GitHub API refused this repository for this session (`gh api` and an anonymous request both returned "GitHub access to this repository is not enabled for this session", HTTP 403). A WebFetch of the issue page showed "0 results" (Claimed: summarizer). Modrinth has no issue link; CurseForge shows no issue link. Count: 0 found, not verified.
- Reviews and comments: not read (CurseForge comments not checked; Modrinth has no reviews).
- Direction stated by the author: none beyond the version notes. The Modrinth text lists the commands for versions below 1.21.1 and the config screen for 1.21.1 and above (Claimed).

## 4. Function

### 4.1 What it is for, in one line

It sets the player's maximum health from the XP level (Claimed on Modrinth and CurseForge; confirmed by the code). It does not change XP, enchanting, damage or mobs. It has no item, no recipe and no key.

### 4.2 Formula (0.5 jar, Measured by reading the bytecode)

Source of the numbers: `javap -p -c` of `net/zeus/vitalxp/events/ModServerEvents.class` in the 0.5 jar, `onPlayerTick` (server side only: the method returns at once on the client). A decompiler was not used (see section 10), so the formula was read from the bytecode by hand, and checked again with a re-implementation (scratchpad `calc.py`).

Symbols: L = `player.experienceLevel`; n = `levelsPerHeart`; m = `minHealth`; M = `maxHealth`; E = stored `VitalXpExtraLevels` (0 unless the locked-hearts switch was off earlier); K = stored `VitalXpLockedHearts`. Values are in HP (attribute points): 2 HP = 1 heart.

With `lockedHeartsEnabled = true` (the default):
1. h = floor((L - floor(E)) / n), Java integer division; with E = 0 this is floor(L / n).
2. B = m + 2 x h (base health before the store).
3. O = max(0, B - M) (the overflow above the cap).
4. K = max(K_saved, O), written back to the player's persistent data.
5. Max health = min(M, B + K). The result is written to the `MAX_HEALTH` base value (`setBaseValue`) only when it differs from the current base; if the health is above it, the health is set to it.

So the cap is reached when B >= M. Above the cap, each `n` levels add 2 HP to K, and K is never lowered except by death (section 4.6). So K is the highest overflow reached so far.

With `lockedHeartsEnabled = false` (the bytecode branch B):
- The bank of levels above the cap is E: when L > levelsForCap (= (M - m) / 2 x n) and L > n, E = max(E, L - levelsForCap). When L <= n, E is set to 0.
- The base is then m + 2 x floor((L - E) / n). K is set to 0. The max is clamped to [m, M].
- Effect: after the level has gone above the cap, every level lost below the highest one reached costs health at once, 2 HP per `n` levels, with no store. Example with defaults, peak 50 (E = 26): level 30 gives 5 hearts, level 24 gives 4 hearts (computed from the same formula; not run).

Other facts from the bytecode:
- The `MAX_HEALTH` base is the only thing written. Attribute modifiers from other mods add on top of the base, and the cap M applies to the base only (Measured by reading: `getBaseValue` and `setBaseValue`).
- The branch that is not used still reads E, so an E left over from branch B is subtracted in branch A too.

### 4.3 Defaults, minimum, maximum

- Minimum: `minHealth` = 8.0 HP = 4 hearts, reached at level 0. Config range 1.0 to 100.0.
- Maximum: `maxHealth` = 20.0 HP = 10 hearts (the vanilla maximum). Config range 1.0 to 200.0 (200 HP = 100 hearts). The command refuses values above 200.
- Hearts per levels: `levelsPerHeart` = 4 (one heart = 2 HP every 4 levels). Config range 1 to 100.
- The cap is reached at level 24 with the defaults (B = 20 at floor(24 / 4) = 6). With M = 40 it is reached at level 64; with M = 200, at level 384 (computed).
- Consequence (inference from the defaults, Measured by reading): with the default maximum the mod never gives more than vanilla's 10 hearts. It takes hearts away below level 24 (4 hearts at level 0). A gain above vanilla needs `maxHealth` above 20.

### 4.4 Worked table (levels 0, 10, 30, 50, 100)

Computed from the formula in 4.2 (not run in a game). "Peak then drop" means the player reached that level, then fell to level 0 (stored K stays).

Defaults (`minHealth` 8, `maxHealth` 20, `levelsPerHeart` 4), hearts in brackets:

| Level | Base HP (hearts) | Max HP on the way up (hearts) | Stored K HP (hearts) | Peak at this level, then level 0: max HP (hearts) |
| --- | --- | --- | --- | --- |
| 0 | 8 (4) | 8 (4) | 0 (0) | 8 (4) |
| 10 | 12 (6) | 12 (6) | 0 (0) | 8 (4) |
| 30 | 22 (11) | 20 (10) | 2 (1) | 10 (5) |
| 50 | 32 (16) | 20 (10) | 12 (6) | 20 (10) |
| 100 | 58 (29) | 20 (10) | 38 (19) | 20 (10) |

Example only, not shipped: `maxHealth` 40 (20 hearts), other values as defaults:

| Level | Base HP (hearts) | Max HP on the way up (hearts) | Stored K HP (hearts) | Peak then level 0: max HP (hearts) |
| --- | --- | --- | --- | --- |
| 0 | 8 (4) | 8 (4) | 0 (0) | 8 (4) |
| 10 | 12 (6) | 12 (6) | 0 (0) | 8 (4) |
| 30 | 22 (11) | 22 (11) | 0 (0) | 8 (4) |
| 50 | 32 (16) | 32 (16) | 0 (0) | 8 (4) |
| 100 | 58 (29) | 40 (20) | 18 (9) | 26 (13) |

### 4.5 When the level drops (enchanting, anvils, other spending)

- The mod reads `experienceLevel` on every server tick. A drop of the level lowers the base by 2 HP per `levelsPerHeart` levels, but with the locked store the max stays at M while B + K >= M. Example (defaults, peak 50, K = 12): the max stays 20 HP at any level from 0 to 50. The max falls only when B + K drops below M, that is, when the base has fallen more than K below M.
- Enchanting table and anvil spend levels (Claimed: vanilla rules, not read here: an enchantment at the table costs 1, 2 or 3 levels; an anvil costs the shown level cost). The mod does not react to the spend itself, only to the new level on the next tick.
- Vanilla death removes XP as orbs (Claimed, vanilla: about 7 points per level, up to 100). The mod reacts to the level the respawned player has (section 4.6).
- Commands (section 4.8) change the limits only in memory; they do not change the stored levels.

### 4.6 Death and respawn, and PlayerRevive's downed state

Death (Measured by reading `onPlayerClone`): on a clone with `isWasDeath()` true, the new player's persistent data gets `VitalXpLockedHearts` = 0. This happens whether or not `keepInventory` is on. The player's level is vanilla's: without `keepInventory` the respawned player has level 0 (Claimed: vanilla rule, not read here), so the max is min(M, m + 2 x floor(0 / n)) = m = 8 HP (4 hearts) with the defaults. With `keepInventory` the level is kept (Claimed: vanilla), so the max returns to min(M, B(L)) and only K is lost.

PlayerRevive 2.0.31 (Measured by reading: the 1.20 branch of `CreativeMD/PlayerRevive`, commit `86d09e7`, `mod_version=2.0.31`, matches the installed jar's `mods.toml`):
- On `LivingDeathEvent` of a player with revive active, the event is cancelled and the player starts bleeding (`ReviveEventServer.playerDied`). Revive is active in singleplayer only when `bleedInSingleplayer` is true (the pack sets it) or the world is open to LAN. A cancelled death fires no clone event, so K is kept during the bleed.
- While bleeding the code calls `setHealth(bleedingHealth)`, default 10 HP. Vital XP's cap applies to the base, so with a max below 10 (level 0, max 8 with defaults) the health is clamped to the max (inference: `LivingEntity.setHealth` clamps; the Minecraft source was not read).
- Revive sets the health to `healthAfter` = 2 HP (1 heart). It does not change the max.
- Bleed-out: `PlayerReviveServer.kill` calls `setHealth(0)` and `die()`. This is a real death, so the clone event runs and K is reset (as above).
- PlayerRevive writes `setHealth` in two files only and never reads or writes the `MAX_HEALTH` attribute (Measured by reading the source). The bleed time is 1200 ticks (60 s).

### 4.7 Config keys

File and type: `config/vitalxp-common.toml` (Forge name for the COMMON config of modid `vitalxp`; the file name was not seen in a run, so this is inference from Forge's naming). COMMON means the file is in `config/` and is not synced to clients. Each side reads its own copy. It is not a per-world (`serverconfig/`) file, and it is not in `defaultconfigs/`.

| Key | Type | Default | Range | Meaning (from the bytecode comments) |
| --- | --- | --- | --- | --- |
| `minHealth` | double | 8.0 | 1.0 to 100.0 | Minimum health at level 0, in HP ("8 = 4 hearts") |
| `maxHealth` | double | 20.0 | 1.0 to 200.0 | Maximum health, in HP ("20 = 10 hearts") |
| `levelsPerHeart` | int | 4 | 1 to 100 | XP levels for one heart |
| `lockedHeartsEnabled` | boolean | true | none | Locked hearts system. The comment warns that changing it during play, after hearts were gained, may give inconsistent health |

Read from `Config.class` (Measured by reading). The comment "in half-hearts * 2" means HP. There is no check in the config that `minHealth` is not above `maxHealth`. Not checked what happens when it is (inference: the cap wins, so the result is at most M).

### 4.8 Commands

`/vitalxp help`, `/vitalxp set <minHealth|maxHealth|levelsPerHeart> <value>`, `/vitalxp lockedHearts <true|false>` (Measured by reading `VitalXPCommand.class`).

- No permission check: the command has no `requires(...)` (no such lambda, no `hasPermission` call in the bytecode). So any player who can type a command can change the limits of the server until it restarts (inference from the Brigadier registration: no requirement is set).
- The values change only the static fields in memory. The command class never writes to the config spec, so the change is not saved and a config reload resets it.
- `set minHealth`: refused when above `maxHealth` or below 1. `set maxHealth`: refused when below `minHealth` or above 200. `set levelsPerHeart`: only checked to be a whole number (`value % 1 == 0`), so 0 and negative values pass. With 0, the division in `onPlayerTick` throws ArithmeticException on every player tick (Measured by reading the `idiv`; not run; what the server does then was not checked).

### 4.9 HUD (client)

- A `RenderGuiOverlayEvent.Post` handler on the `PLAYER_HEALTH` overlay draws the locked-heart sprites (`locked_heart.png`, `locked_heart_half.png`, and the hardcore variants when `LevelData.isHardcore()` is true) at the right end of the vanilla health row. Position (Measured by reading the constants 91, 39, 10 and 8 in the bytecode): x = left + (i % 10) x 8 with left = screen width / 2 - 91; y = top - (i / 10) x 10 with top = screen height - 39. So the rows are 10 hearts wide and stack upwards. The vanilla layout was not read.
- The handler only draws if `ModServerEvents.lastLockedHearts` has a value for the local player (`getOrDefault(player, 0.0)` > 0). `lastLockedHearts` is written by the server tick with the server's `Player` object as the key. The client reads it with `Minecraft.getInstance().player`, a different object. `Entity` does not override `equals`/`hashCode` (not read, Minecraft source), so the lookup misses. Inference: the locked-heart overlay never draws, in a dedicated server and in singleplayer. Not run in a game.
- The changelog and the gallery say the overlay works (Claimed: 0.3, 0.4 and 0.5 changelog entries; gallery "It also works in hardcore! You can see two locked hearts in hardcore"). This disagrees with the reading. A game test would settle it.

### 4.10 Items

None. The 0.5 jar has 8 class files for the mod (`Config`, `VitalXP`, `VitalXP$ClientModEvents`, two command classes, `ModServerEvents`, `ModClientEvents` and its nested `HeartType`), 4 heart textures and `pack.mcmeta`. It has no `data/` folder and no recipe, loot table, item or block (Measured: `unzip -l`).

### 4.11 Where the description and the source disagree

- The public repository is not the 0.5 jar. The repository (3 commits, last 2026-01-17, file `src/main/java/net/zeus/vitalxp/...`, 6 Java files, 467 lines) has no `lockedHeartsEnabled` key, no extra-level branch (`VitalXpExtraLevels`), no `lastLevel` map and no hardcore textures. The 0.5 jar has all of them (Measured by comparing the repository source with the jar's bytecode). The formulas in this profile are from the jar.
- Modrinth "Losing XP reduces maximum health" is true only for the part above the store: stored locked hearts are kept (Measured: section 4.2).
- Modrinth "Every few XP levels, the player gains additional hearts": agrees (`levelsPerHeart`, default 4).
- Modrinth "Health is capped at a configurable maximum": agrees (`maxHealth`, default 20 = vanilla).
- The HUD claims (changelog, gallery): disagree with the reading (section 4.9).
- Modrinth "All values can be adjusted in-game using commands or the configuration": the commands do not save (section 4.8).

### 4.12 Category

Adventure and game mechanics (Modrinth tags, Claimed). By its function it is a progression/health-rule mod.

## 5. Defaults

- Defaults as shipped in the jar (section 4.3): minimum 4 hearts, maximum 10 hearts, +1 heart per 4 levels, locked store on. With these values the mod takes hearts away from a new player (4 hearts instead of vanilla 10). It does not raise the vanilla maximum.
- Key bindings: none. No class of the jar refers to `KeyMapping` or `KeyBinding` (Measured: `javap` of all eight classes). Nothing to check against the key rule in `.claude/refs/notes.md`.
- Settings the pack would need to change to gain hearts: `maxHealth` above 20 (not shipped; not decided).

## 6. Dependencies and side

- Required mods: none besides Forge (`[47,)`; the pack has Forge 47.4.28, in range) and Minecraft (`[1.20.1,1.21)`, in range). Modrinth lists no dependency (`dependencies: []`). No `ordering` rules.
- Side: both (`side="BOTH"` in `mods.toml`, no `clientSideOnly`). The server needs it: the base health is written on the server only. The client part is the HUD handler (`Dist.CLIENT`). The Modrinth environment is `client_and_server`. The metafile would be `both` (no metafile is created here).
- A server without the mod: the server's health stays at the vanilla value (inference).

## 7. Conflicts with the installed mods

Installed index: `installed-mixins.tsv` holds 10,992 rows from 147 jars (Measured: `wc` and unique jar count; the index was reused, not rebuilt).

- Mods with the same function: none installed. No installed mod sets the max health from the XP level (checked by the name list in `.claude/refs/list.md` and the installed folder names). The similar mods are in `candidates.md` and are not installed.
- Options the installed mods already ship: no health-by-XP option. AttributeFix (21.0.5, `attributefix`) removes the attribute bounds (Modrinth: "Removes arbitrary limits on Minecraft's attribute system"); its bounds are not in Vital XP's way (Vital XP's own maximum is 200 and vanilla's attribute upper bound is 1024; Claimed, vanilla value not read). No config for AttributeFix is in `config/`.
- Health modifiers from installed mods: not an overlap of the base, because Vital XP writes the base only, and modifiers stack on top of it (inference). Targeted check of one installed jar (Terramity 0.9.8): 83 classes mention `MAX_HEALTH` (its entity attribute sets), and none of them also calls an attribute modifier method (string and constant check, not a full read). Curios slots (5.14.1) were not read for modifiers.
- Mob health: L2 Hostility (2.5.19) and Improved Mobs (1.13.7) scale mob health (Claimed; `.claude/refs/settings.md`). Not checked whether either writes to a player's `MAX_HEALTH`.
- PlayerRevive (2.0.31): no overlap on the attribute (section 4.6). Its `bleedingHealth` 10 is clamped by the max.
- Mixin scan of the candidate: `mixin_scan.py` gives 0 rows from 0 jars (the 0.5 jar has no Mixin config and no Mixin annotations). `mixin_overlap.py` against the 147-jar index: 0 hard conflicts (no same-call `@Redirect`, `@ModifyConstant` or `@Overwrite` rows). The output file is `vital-xp/overlap.md` (header only).
- Overlaps by hand on the classes the feature uses (the scan compares names as written; these are plain or wrapper hooks, not hard conflicts):
  - `Player` and `ServerPlayer` tick: many installed mods inject `tick` (Botania, Platform, Yung's API, Create Steam 'n' Rails, Player Animator, Tenshi Lib, Vanilla Backport, Better Combat). Vital XP does not use a mixin for its tick (it uses the Forge `PlayerTickEvent`), so there is no shared method.
  - `AttributeMap`: Platform injects `onAttributeModified`. Vital XP writes the base only when the value changes, so this hook runs only on a change. What Platform does there was not read.
  - `Player.createAttributes` and `LivingEntity.createLivingAttributes`: Vanilla Backport changes the default attribute supplier (`ModifyReturnValue`). Whether it touches `MAX_HEALTH` was not read.
  - XP gain and enchanting: Enhanced Celestials 2 Core wraps `Player.giveExperiencePoints` and `EnchantmentMenu.getEnchantmentList` (its lunar events are in Enhanced Celestials 2 Default Lunar Events; not read). Vanilla Backport injects `EnchantmentHelper.getAvailableEnchantmentResults` and `LocalPlayer.setExperienceValues`. L2 Complements wraps `LivingEntity.dropExperience` (mob XP drops) and adds enchantments (Modrinth). Clumps merges XP orbs. ae2 touches `AnvilMenu` and `EnchantmentHelper`. None of them is a level-to-health rule (inference from the hook names and the Modrinth text; not read).
  - HUD: Create Steam 'n' Rails, Iron's Spells and Vanilla Backport inject `Gui.renderExperienceBar`; The Aether has a `Gui.HeartType` accessor. No injection into the health row (`renderPlayerHealth` or heart methods) was found in the index; the Aether entries there are accessors only. The HUD overlay of Vital XP would have no mixin overlap.
- Enchanting overhaul or XP storage: none installed (name list and `.claude/refs/list.md`: the only enchantment mod is Enchantment Descriptions, text only). The XP hooks above are the only ones found.

## 8. Issues

No issue was read (section 3: the tracker was not reachable). Negative points from the reading and the changelog:

- Bugs (Claimed, Modrinth changelog, no issue numbers): 0.3 "Bug fixed related to locked hearts render"; 0.4 "Bugs fixed related to HUD and locked hearts"; 0.5 "Fixed a bug related to the render of hardcore hearts".
- Bugs (inference from the bytecode, not run): the locked-heart overlay never draws (section 4.9). `set levelsPerHeart 0` makes every player tick throw ArithmeticException (section 4.8).
- Bugs (Measured by reading): `VitalXpExtraLevels` is not cleared on death; in branch A a leftover value is still subtracted from the level (section 4.2). `lastLevel` is written and never read (dead code, no effect).
- Conflicting: the command has no permission check, so a player can change the limits of a server (section 4.8). Commands are not saved.
- Complicated: two lock modes with different outcomes after a drop (section 4.2); the config warns that changing the switch during play may give inconsistent health; commands and the config file can disagree after a restart.
- Game balance (facts from the defaults, section 4.3): a new player starts with 4 hearts (vanilla 10); the default cap does not exceed vanilla; a fall in level under 24 costs hearts until the store covers it (section 4.4). With `maxHealth` above 20 and no other mod, the gain is the one in section 4.4.
- Heavy: not measured. Per player per tick the mod writes two persistent-data doubles and reads two maps; the attribute is written only on change. No TPS or memory number was measured.
- Compatibility: the public source does not match the jar (section 4.11), so a version-matched source check is not possible for the 0.5 build.

## 9. Checks

`Func` ✓ (0.5 jar bytecode read; the public source is older) · `Future` ~ (last commit 2026-01-17, last release 2026-05-03, the author has 2 projects, issues not reached) · `DL` MR+CF ~ (Modrinth measured; CurseForge 1,200 from a summarizer) · `Build` ✓ (`mods.toml` read, file hash checked, Forge and Minecraft ranges in the pack) · `Conf` ✓ (147 jars in the index, 0 hard conflicts; the jar itself has no Mixin)

## 10. Not checked

- Not run: no game, no server, no client. All behaviour is read, not seen. The HUD result (4.9), the level-0 `levelsPerHeart` crash (4.8) and the hardcore death path are open until a test.
- The decompiler step was not completed: the CFR run was blocked by the permission system, so the logic was read from `javap -c` output by hand. The re-implementation in `calc.py` (scratchpad) agrees with the reading for the default and the example values.
- The Minecraft source is not in this environment: vanilla XP on death and respawn, enchanting and anvil costs, `LivingEntity.setHealth` clamping, `Entity.equals`/`hashCode`, the vanilla HUD row layout and `keepInventory` behaviour are Claimed or inference.
- GitHub: the issue list and the commit list through the API were refused for this session (HTTP 403). The commit list was read by `git clone` (3 commits). No review, comment or CurseForge file list was read by hand.
- CurseForge: the download count and the file date are from a WebFetch summary, not checked by hand.
- The 0.5 source is not published; which older version the repository matches was not checked (no older jar was downloaded).
- Not read: whether Improved Mobs, L2 Hostility, Curios, Vanilla Backport (`createAttributes`), Platform (`onAttributeModified`) or Enhanced Celestials' lunar events change players' `MAX_HEALTH` or XP; Terramity's accessories beyond the string check on one jar.
- Pack facts not in the repository: whether the pack's server is hardcore (the flag is in the server, not here), and the Forge build the jar was compiled against.
- Open question for the researcher: a `maxHealth` above 20 is needed for any gain; the value is a choice of the user and is not decided here.
