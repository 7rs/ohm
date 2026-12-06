# Profile: Max Health Fix (max-health-fix)

Topic: max-health-carryover. Question: keep the raised max health after leaving the End by the exit portal (`PlayerList.respawn(player, true)`, Clone with `wasDeath == false`). Facts only; the comparison is the researcher's.

Stopper: none. The jar loads on Forge 1.20.1 by reading `mods.toml` and the Mixin config (not run in game).

Work directory: `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/max-health-fix/` (jar, `jx/` class files, `src-1201/` shallow clone of branch `1.20.1` at `2163d6c`, `src-head/` shallow clone of the default branch, `scan/` Mixin rows).

Answer in short (Measured by reading, jar and source):
- On an End exit the mod does not write max health, attributes, modifiers or any save data. It keeps no value across a save.
- It re-applies the OLD max health as a CURRENT health value on the new player's first tick, through `setHealth`, which is clamped to the new max. After an End exit the new max is whatever the other mods set, so the raised max is not restored by this mod.
- It does not replace, read or hook Heart Crystals or Healing Pretty Good. It is not a base-value writer (`.claude/refs/notes.md:372`, `:384`).
- Open conflict with the premise of `.claude/refs/issues.md:487`: the maintainer says the End-exit reset is vanilla bug MC-181604 and that vanilla fixes exist for 1.20.4 and 1.20.1 (Claimed, see Issues). If vanilla 1.20.1 already keeps attributes on an End exit, the premise must be re-checked against the vanilla source, which is not in this session.

## 1. Identity

- Name: Max Health Fix (`displayName = "MaxHealthFix"` in `mods.toml`). Mod id `maxhealthfix`. Slug `max-health-fix`.
- Kind: mod (Forge build here; Fabric/Quilt and NeoForge builds exist on the platforms, not used).
- Modrinth: https://modrinth.com/mod/max-health-fix (project id `mH8wdmqr`). Measured: Modrinth API.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/max-health-fix (project 492246, from the work dir cache of the CurseForge page).
- Repository: https://github.com/Darkhax-Minecraft/Max-Health-Fix (author Darkhax). Measured: `git ls-remote`, shallow clones. The GitHub API returned 403 in this session (not enabled), so GitHub data below is from `git` and from WebFetch of the GitHub pages.
- Official site: none found (Modrinth `wiki_url` and `discord_url` are null, Measured: Modrinth API). Mod page `displayURL` is the CurseForge page (Measured: `mods.toml`).
- Wiki: none found.
- Licence: LGPL-2.1-only (Modrinth API, Measured). The repository `License.md` exists at the 1.20.1 commit; not read (Claimed).

## 2. Release

- Newest 1.20.1 Forge file on Modrinth: `MaxHealthFix-Forge-1.20.1-12.0.4.jar`, version `12.0.4`, file id `5gBoY608`, version id `9zIRBxJ9`, published 2026-02-12 (04:02 UTC), release type `release`, status `listed`. Measured: Modrinth API (2026-12-06).
- Hash (Measured, computed on the downloaded jar, matches the API): sha512 `66a03115042eaa2367ebb36123950b861cf60a0a5b039d2989ff46994c2b9528a3c1608dc6959af6af9d1582a41e904dc330812114223c3a6953339d47f6286e`, sha1 `ac0da227ebc7606affb7017ecd31cd351c9113da`. Size 10,788 bytes.
- Loader and range (Measured by reading `META-INF/mods.toml` of the jar): `modLoader = "javafml"`, `loaderVersion = "[47,)"`. The only dependency is `forge`, `versionRange = "[47,)"`, `mandatory = true`, `side = "BOTH"`. No `minecraft` dependency is declared. The manifest says `Build-On-Minecraft: 1.20.1`, `Built-On-Java: 17`.
- Loader tags: the jar contains only `META-INF/mods.toml` (no `neoforge.mods.toml`, no `fabric.mod.json`). Measured by listing the jar. The CurseForge file record also tags this file `NeoForge` (CurseForge cache, Claimed). The jar itself is Forge only.
- `pack.mcmeta` in the jar has `pack_format` 8. It is the mod's own resource metadata; the file is not a resource pack.
- Previous 1.20.1 Forge files on Modrinth: 12.0.3 (2024-05-28), 12.0.2 (2023-08-21), 12.0.1 (2023-07-17). Measured: Modrinth API.
- Hash and loads: the Mixin config `maxhealthfix.common.mixins.json` is listed in the manifest `MixinConfigs` (with `maxhealthfix.forge.mixins.json`, whose `mixins` list is empty). Measured by reading.

## 3. Downloads and future

- Downloads, Modrinth (2026-12-06, Measured: API): project 2,773,616; file 12.0.4 129,535.
- Downloads, CurseForge (work dir cache of the CurseForge page, date of the cache not recorded; Claimed): project 60,555,496 total; file `MaxHealthFix-Forge-1.20.1-12.0.4.jar` 5,592,646. The CurseForge file of 12.0.3 is 18,871,847.
- Last release: 12.0.4, 2026-02-12 (Modrinth). Project last updated on Modrinth 2026-09-25 (Measured: API; project metadata, no file).
- Last commit, default branch: the remote `HEAD` is `refs/heads/1.20.4`, last commit `bb67df7` on 2024-02-22 "Fix health not being reapplied when the player respawns." (Measured: `git ls-remote --symref`, shallow clone). For the Last Updated column of `docs/modlist.md` this date is the default branch's last commit.
- Last commit on the Forge 1.20.1 branch: `2163d6c` on 2026-02-11 "Fix issues with non-ascii characters in language files." preceded by `9f84e8f` (2026-02-11) "Update build dependencies." (Measured: deepened clone of `1.20.1`). The branch list also has 1.17.1 to 1.21.1, 26.1.2 to 26.3 and forge-1.16.5 (Measured: `git ls-remote`).
- Open issues: 0. Closed: 16 (GitHub issues page, Claimed: WebFetch of the page header, the API was blocked).
- Direction: no roadmap in the README or the repository (Measured: README read at 1.20.1). The repository is kept for several versions (1.20.1 to 26.3). The author's statement on issue #16 is in Issues.

## 4. Function

- What it is for (Measured by reading the source at `2163d6c` and the jar bytecode): it fixes the Minecraft bug MC-17876. The README and `mods.toml` describe it as: a player above 20 health is reset to 20 when the game restarts. The listing says "Fixes a bug with max health in Minecraft."
- What it does, in two parts (Measured by reading):
  1. Save and load (`MixinLivingEntity`, `readAdditionalSaveData` at HEAD): if the saved `Health` is above the current max and above 0, it keeps that value in the private field `actualHealth`. Then at `tick` TAIL, if `actualHealth` is above the current health, it calls `setHealth(actualHealth)` and clears the field. The apply waits one tick so that equipment and modded attribute sources load first (javadoc, commit `40b18d1`, 2024-05-28).
  2. Respawn (`MixinPlayerList`, `respawn(ServerPlayer, boolean)` INVOKE `ServerPlayer.setHealth(F)V`, locals captured): it calls `IHealthFixable.maxhealthfix$setRestorePoint(oldPlayer.getMaxHealth())` on the new player. That stores the OLD max health in the same `actualHealth` field. At the new player's first tick, the same TAIL code sets the current health to that value, if it is above the current health. Confirmed in the bytecode: `onPlayerRespawn` calls `ServerPlayer.getMaxHealth` and stores the result, and `tick` calls `getHealth`, `setHealth`. The `respawn` hook does not check `fromEnd`, so death and End exit take the same path.
- What it does NOT do (Measured by reading the two Mixin classes, `javap -c`): it does not call `getAttribute`, `AttributeInstance`, `addPermanentModifier`, `setBaseValue` or any attribute API. It does not read or write NBT other than the `Health` tag it reads. It does not register a `Clone`, `Respawn` or `Login` event handler (the mod class is empty: its constructor logs one line). It stores nothing in saved data, player data, UUID or name. The field `actualHealth` is in memory only.
- Result on an End exit (inference from the code, Measured for the code path): the new player's max health is set by whatever other mods and vanilla do when the player is created (Heart Crystals and Healing Pretty Good do not copy on an End exit, `.claude/refs/issues.md:487`). `setHealth` clamps to the new max (vanilla `LivingEntity.setHealth` clamp: not read in this session, see Not checked). So with a new max of 20 the restored value is clamped to 20. The raised max is not restored by this mod.
- Result on death (inference): if another mod raises the new max before the first tick (for example Heart Crystals sets its base in its own `Clone` handler, `.claude/refs/issues.md:487`), this mod then raises the current health to the old max, clamped by the new max. Not run in game.
- Description versus source: the 12.0.3 changelog and commit `8f69197` (2024-05-28) say "Fix max health when respawning and returning from the end." The code of that commit restores the CURRENT health to the old MAX value, clamped by the new max, and does not change max health. The changelog wording is broader than the mechanism (Measured by reading the diff and the jar). The same is true of the `mods.toml` description, which says only the save-and-load part.
- Category: bug fix (health). Not a stat keeper, not a heart source, not a max-health cap change.

## 5. Defaults

- Settings: none. The mod has no config class and writes no config file. Measured: the jar has 5 classes (mod, constants, one interface, two Mixins) and 2 Mixin configs, and no config code. Source: `common/` and `forge/` at `2163d6c`.
- The main feature is always on: no switch.
- Key bindings: none. No `KeyMapping` class in the jar (Measured). Nothing for `keybindings.txt` or `options.txt`.
- The pack ships nothing for this mod (no `config/` file, no `extra/config/` file, no `defaultconfigs/` file is needed).

## 6. Dependencies and side

- Required mods: none except Forge (`[47,)`, mandatory). Forge 47.4.28 is in range (the pack's Forge version, `CLAUDE.md`). No other mod is required (Measured: `mods.toml`). No library is bundled (Measured: jar listing).
- Side: both. `mods.toml` has `side = "BOTH"` for Forge, the Mixin config `maxhealthfix.common.mixins.json` (common) applies on both sides, and the `client` list of the Forge Mixin config is empty (Measured). Modrinth environment `client_and_server` (Claimed: listing, matches the jar). Metafile should be `side = "both"` (no `client` or `server` only restriction).
- Metafile: no packwiz dependency entries (Modrinth `dependencies` is `[]`, Measured).

## 7. Conflicts with the installed mods

- Mods with the same function (installed): none of the installed mods fixes the End exit or the respawn health (the candidate list in `candidates.md`; Heart Crystals and Healing Pretty Good handle `Clone` for death only, `.claude/refs/issues.md:487`). The installed mods that touch the health path are listed in the Mixin overlap below.
- Options the installed mods already ship: no installed mod ships an option for this fix (not checked per mod; the question is about the End exit, which no installed option covers, Claimed from `.claude/refs/issues.md:487`).
- Mixin scan of this jar (`mixin_scan.py`, Measured):
  - Jar: 5 rows. `MixinLivingEntity` (LivingEntity): Inject `readAdditionalSaveData(CompoundTag)V` at HEAD; Inject `tick()V` at TAIL; `priority = 9001` (source, `2163d6c`). `MixinPlayerList` (PlayerList): Inject `respawn(ServerPlayer, boolean)` at INVOKE `ServerPlayer.setHealth(F)V`, `locals = CAPTURE_FAILSOFT`. Two CLASS rows.
  - Overlap (`mixin_overlap.py` against `installed-mixins.tsv`, 11,274 rows from the 151 installed jars that have Mixins, of 195 installed): 11 pairs on the same method, hard-conflict candidates: 0. No `Redirect`, no `ModifyConstant`, no `Overwrite` on either side.
  - Soft overlaps (same method, both `Inject`, not hard):
    - `LivingEntity.readAdditionalSaveData`: irons-spells-n-spellbooks (Inject), vanillabackport (Inject).
    - `LivingEntity.tick`: ad-astra, bedrockoid, enhanced-celestials-2-core, iceandfire-ce, platform, timeless-and-classics-zero, vanillabackport (all Inject).
    - `PlayerList.respawn`: data-anchor (Inject at TAIL, `.../data-anchor/Data_Anchor-forge-1.20.1-1.0.0.24.jar`). This candidate injects at INVOKE `setHealth` inside the method; Data Anchor at TAIL. Different points, not a hard conflict. Read by hand: the reading of Data Anchor's injected code was not done.
  - The scan compares names as written. The hooks on `LivingEntity.tick` are at TAIL of the vanilla method; the order with the injectors above depends on Mixin priority, not checked by hand.
  - `ServerPlayer` player-path rows of the index (TaCZ `restoreFrom`, Platform `ServerPlayer.tick`, VanillaBackport `Player.createAttributes`) are not touched by this jar.
  - Field name check (Measured: all 195 installed jars searched for the string `actualHealth` in their class files): no other class. The `@Unique` field of this mod does not clash.
- Hardcore and PlayerRevive: the PlayerRevive jar (`installed/playerrevive/PlayerRevive_FORGE_v2.0.31_mc1.20.1.jar`) has no `respawn` string in its class files, and the compat jar (`installed/taczsbw-playerrevive-gun-mod-compitability/`) uses `PlayerList` only in `PlayerReviveStateHandler` (Measured: string search, not read). So a revive that does not go through `PlayerList.respawn` does not reach this mod. Inference: the hook runs only for a death or an End exit that goes through `respawn`. Not run in game.
- Curios and Terramity: Curios has `Clone` and `AttributeMapAccess` in its class files (Measured: string search). Whether the worn rings are re-equipped before this mod's first-tick restore is not read (open, `.claude/refs/notes.md:376`). Terramity has no `Clone` string (it uses `DimChange`).
- Base-value writers (`.claude/refs/notes.md:372`, `:384`): this mod writes no base and no modifier. It is not a second base-value writer. It writes the current health once per respawn and once per login (when the saved health is above the max).
- Question as asked: would the installed Heart Crystals and Healing Pretty Good hearts come back after an End exit WITHOUT replacing either? No. This mod does not touch their attributes, saved data or handlers, and it raises no max health. Their hearts after an End exit stay as they are now (`.claude/refs/issues.md:487`). Measured by reading; the vanilla part is in Not checked.

## 8. Issues

Source: GitHub issue tracker (titles and dates from WebFetch of the GitHub pages, Claimed; the API was blocked). Open: 0. Closed: 16.

- Bugs, directly on the End exit:
  - #16 "[BUG] Returning from End resets health value back to 20 (10 Hearts)": opened 2025-11-18 by a reporter on 1.19.2 with Forge, closed 2026-02-13 as completed. The maintainer's reply (2025-11-19): "this is definitely a bug but it is not caused by MaxHealthFix", tracked by Mojang as MC-181604, with fixes that "exist for 1.20.4 and 1.20.1" but were not backported to 1.19.2 (Claimed, WebFetch of the page; the reply is the author's statement).
  - #5 "Health Fix ignored in End Portal": closed 2024-02-22 (Claimed, title only).
  - #7 "[Suggestion] Apply the Fix to also when respawning": closed 2024-02-22 (Claimed, title only).
  - #17 "Max Health Bug Presists" (title as on the page): closed 2025-12-05 (Claimed, title only; body not read).
- Compatibility (closed): #2 "[1.18.2] Collection of Singiro (compatibility)" (2022); #3 "Doesn't seem to work with Trinket modifiers" (closed 2023-05-09); #8 "Doesn't seem to work with First Aid" (closed 2023-12-20); #10 "Incompatibility with Armor Set Bonuses" (closed 2024-07-21). Titles only (Claimed). The installed Medical Remedies jar is `marbledsfirstaid-1.20.1forge-1.3.0.0.jar`; whether "First Aid" in #8 is the same project is not checked.
- Conflicting, heavy, complicated, game balance: none in the open or closed titles shown (Claimed).

## 9. Checks

Func ✓ (jar bytecode and source at `2163d6c` and `8f69197`), Future ~ (no open issue, last release 2026-02-12 and last 1.20.1 commit 2026-02-11, but the default branch's last commit is 2024-02-22 and no direction is stated), DL MR+CF ✓ (Modrinth measured; CurseForge from the cache), Build ✓ (jar read: `mods.toml`, manifest, Mixin configs, class list; not run), Conf ✓ (0 hard conflicts against 151 Mixin jars of 195 installed; 11 same-method pairs; field name `actualHealth` free).

## 10. Not checked

- The vanilla 1.20.1 source (no Mojang or Forge jar is in this session, and the GitHub API is blocked): the vanilla `ServerPlayer.restoreFrom` attribute copy, the call order in `PlayerList.respawn`, and the vanilla `LivingEntity.setHealth` clamp are not read here. The claims in the question (no attribute copy in `restoreFrom`) are taken from the brief, not verified here.
- MC-181604 (Mojira). Both bugs.mojang.com and bugs-legacy returned 503 or only the site title, and the REST API returned no data. Whether vanilla 1.20.1 has a fix for the End-exit reset, and in which version, is NOT verified. The maintainer's statement is Claimed. This is the decisive open point for `.claude/refs/issues.md:487`.
- Issue #17 body and the bodies of the closed compatibility issues (titles only).
- In-game run of an End exit, a death and PlayerRevive: nothing was run (the rules forbid running the jars).
- The order of this mod's first-tick restore against Curios' ring re-equip (`.claude/refs/notes.md:376`).
- Data Anchor's injected code at `PlayerList.respawn` TAIL (not read by hand).
- The licence file of the repository, the CurseForge cache date, and the repository's last commit date on branches other than the default and `1.20.1`.
