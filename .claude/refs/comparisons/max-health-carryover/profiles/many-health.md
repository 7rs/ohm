# Profile: Many Health (`many-health`)

Topic: max-health-carryover. Candidate: Many Health, CurseForge only. Facts only; no ranking. Work directory: `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/cand/many-health/` (jar, extracted classes, Mixin scan output, overlap output).

Stopper: none. The jar is a Forge 1.20.1 build (`mods.toml` `javafml`, Forge `[47.4.10,)`, Minecraft `[1.20.1,1.20.2)`). It does not carry the attribute cap through a Clone: see Function and Conflicts.

Labels used: Measured (read from the jar bytecode or data files, not run), Measured by reading (source-level reading of the constant pool and `javap -c`; no decompiler), Claimed (author, listing or web page), inference (reasoned, not run).

## 1. Identity

- Name: Many Health (`mods.toml` displayName `ManyHealth`, modId `many_health`, package `me.daiki.many_health`). Author: Rookie_forge (`mods.toml` `authors`; CurseForge listing by Rookie_Forge). Claimed.
- Slug: `many-health`. Kind: mod (Forge, server and client classes).
- Modrinth: none. `https://api.modrinth.com/v2/project/many-health` returns 404, and the Modrinth search for "many health" returns no such project (checked 2026-12-06). Measured.
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/many-health. Claimed (WebFetch, 2026-12-06).
- Repository: none linked on the CurseForge page. A WebSearch (2026-12-06) found no GitHub repository. Not verified further (no GitHub API call was made).
- Official site and wiki: none found. A third-party ModDex page exists (https://www.modpackindex.com/mod/218331/many-health); it is not an official site and is not used for any figure here.

## 2. Release

- Newest file for 1.20.1 on Forge: `many_health-1.0-1.20.1-forge.jar`, CurseForge file ID 8538744, version label `1.0` (the jar's `mods.toml` says `version="1.0.0"`), uploaded 2026-07-30 (CurseForge page), release type Release, game version 1.20.1, loader Forge. Claimed (listing); the file ID and the jar are Measured.
- Downloaded from `https://edge.forgecdn.net/files/8538/744/many_health-1.0-1.20.1-forge.jar` (the mediafilez mirror gave the same bytes). Size 37,840 bytes.
- Hash (computed on the downloaded file, Measured): SHA-256 `5a3a78405f0494910bac9cc35b8e3c2244726e0cb4c11fcca042096583eeeed4`; SHA-1 `61e7cf7c157844737a0531db8b5f1cca76a51c7d`. Not compared with CurseForge's own hash (its API is not reachable).
- Loader and range (Measured, from `META-INF/mods.toml` in the jar): `modLoaderVersion` `loaderVersion="[47,)"`; `modLoader="javafml"`; dependency `forge` `[47.4.10,)` mandatory, side BOTH; dependency `minecraft` `[1.20.1,1.20.2)` mandatory, side BOTH. Installed Forge is 47.4.28: in range. `pack.mcmeta` `pack_format` 15.
- Loads on Forge 1.20.1: yes by the declared ranges (Measured by reading `mods.toml`; not run).
- Licence: the jar's `mods.toml` says `license="All rights reserved"`; the CurseForge page says "MIT License" (Claimed). The jar has no LICENSE or README file. The two statements disagree; the jar's statement is the one that ships.

## 3. Downloads and future

- Downloads: CurseForge total 270 (WebFetch, read 2026-12-06; the page does not show which date the count is from). A third-party ModDex page shows about 224; not used. Modrinth: not listed (see Identity). Claimed.
- Last release: 2026-07-30 (the page also says "Updated 4 months ago", which fits that date). Claimed.
- Last commit: no public repository. Not checkable.
- Open or recent issues: no issue tracker is linked. None read. Not checked.
- Direction the author states: none beyond the description "You can gain a large amount of HP." (Claimed).

## 4. Function

What it is for: raising the maximum health above the vanilla attribute cap, and giving a player extra max health through items and commands. Claimed: "You can gain a large amount of HP" (CurseForge); "removes the attribute cap, up to 1T" (the candidate row in `candidates.md`, from the listing).

What the code does (all Measured by reading the constant pool and `javap -c`; not run):

1. Cap removal (`event/ModEvents`, `ManyHealth` `commonSetup`). On `FMLCommonSetupEvent` (enqueued work, both sides) and on `PlayerLoggedInEvent` (server side only), the mod reflects over the declared `double` fields of the `RangedAttribute` object `Attributes.MAX_HEALTH` (the SRG name `f_22276_` in the bytecode) and, for each field whose value is above 100, sets it to 1.0E12. For vanilla max health the fields are the default 20, the minimum (1.0) and the maximum (1024), so only the maximum changes: the cap becomes 1 trillion. The change is made on the shared attribute object, not per player, so it holds for the whole session after the first setup. Measured by reading.
2. Bonus (`command/ModCommands`, `world/PlayerHealthData`). A `/health` command tree (literals `health`, `MaxHP`, `base`, `set`, `add`, `delete`, `reset`, argument `targets` and `amount`; operator level 2, read from `hasPermission(2)`). It stores one `double` per player UUID in a `SavedData` named `many_health_data` in the overworld's `DimensionDataStorage` (NBT key `BonusHealthMap`, keyed by UUID). The value is applied as an `AttributeModifier` named `ManyHealth Command Bonus`, operation ADDITION, UUID `c0411a7a-6f01-4b77-a859-96898a1a3648`, on `MAX_HEALTH`. The base value (20) is not written. Measured by reading.
   - Only these commands apply the modifier (`resetHealth`, `setHealth`, `addHealth`, `deleteHealth` each call `applyHealthModifier`). Nothing else in the jar reads the stored value to re-apply it. Measured by reading (no call site of `getBonusHealth` outside `addHealth` and `deleteHealth`).
3. Health Bread (`item/ModItems`, `item/ModFoods`, `recipes/health_bread.json`, `ModEvents.onFoodEaten`). Bread food value 5, saturation 0.6. Recipe: 8 `health_essence` around 1 `minecraft:bread` gives 1 `health_bread`. On `LivingEntityUseItemEvent.Finish` for a player on the server, the mod sums the current `Health Bread Bonus` modifier (UUID `c0a80101-0000-0000-0000-000000000001`, ADDITION) and adds 2 per bread eaten, with no cap in the code, and heals 2 HP. This bonus lives only in the attribute modifier, not in the `SavedData`. Measured by reading.
4. Health ore and essence (`worldgen/*`, `loot_tables/blocks/health_ore.json`, `recipes/health_essence_from_block.json`, `recipes/health_block.json`). `health_ore` is placed in overworld underground ores (count 30 per chunk, vein size 17, Y 0 to 136). Breaking it drops 1 `health_essence` (loot table, no Fortune or silk-touch branch read). 9 essence make 1 `health_block` (3x3 shaped), and 1 `health_block` gives 9 essence (shapeless). Essence has no effect of its own in the code. Measured (data files).
5. HUD (`client/ClientHudOverlay`, `@EventBusSubscriber(value=Dist.CLIENT)`). Draws the max health with suffixes (`%.0f`, K, M, B, T through `util/HealthFormatter`). Client only. Measured by reading.

What it does not do (Measured: not in the constant pool or the code): no `PlayerEvent$Clone` handler; no `PlayerRespawnEvent` or `PlayerChangedDimensionEvent` handler; no death handler; no re-apply of the bonus or the bread modifier on login; no config file (no `ForgeConfigSpec` or `ModConfig` class, only the name `ModConfiguredFeatures`); no key binding (no `KeyMapping`); no Mixin (see Conflicts).

Clone with `wasDeath == false` (End exit by the portal) and on death, from the jar:
- Copies nothing: the mod has no Clone handler, so no base value, no modifier and no `SavedData` entry is copied or re-applied.
- The stored `SavedData` value (keyed by the player's UUID, which is kept across the End exit) survives in the overworld file. The modifier does not come back: the new `ServerPlayer` created by `PlayerList.respawn` has no `ManyHealth Command Bonus` modifier, and `PlayerLoggedIn` only resets the cap (point 1). Inference (vanilla 1.20.1 copies no attribute modifiers in `restoreFrom`, as the records say; not run): after the End exit the player's effective bonus is 0 until an operator runs a `/health` command, while the stored value still holds the old number.
- The Health Bread bonus is not stored anywhere else: it is lost on the End exit and on death. Inference, same basis.
- The cap change (1 trillion) is on the shared attribute object and is not lost.

Restore of the installed hearts after an End exit: no. Many Health does not read or write Heart Crystals' saved data, Healing Pretty Good's counters or their modifiers. It does not restore or replace either. Measured by reading (no reference to those mods in its jar).

Second base-value writer under the records (`notes.md:372`, `:384`): no. It writes the attribute base nowhere (it writes the cap field of `MAX_HEALTH`, and an ADDITION modifier with its own UUID). Under the records' rule (one base writer beside Heart Crystals), it is not a base writer. It is a second writer of the max-health attribute through a modifier, which stacks additively with the base that Heart Crystals sets and with Healing Pretty Good's modifiers (inference from vanilla attribute arithmetic: base plus the sum of ADDITION modifiers; not run).

Where the description and the source disagree: the listing says "removes the attribute cap, up to 1T"; the code sets the field to 1.0E12 (1 trillion). They agree. The CurseForge text "gain a large amount of HP" does not say how the HP is gained; the code shows that it needs operator commands or Health Bread. The licence statements disagree (see Release).

Category: a max-health and cap mod with an operator command, a food item and an ore (Claimed category: none on the page; the description is the author's).

## 5. Defaults

- Cap removal: on at the defaults (no switch in the code; no config). Measured by reading.
- Command bonus: 0 at the start (no stored value). The stored values start empty.
- Health Bread: on (the recipe and the food are in the jar; no switch).
- Ore: generated in the overworld by default (biome modifier `add_health_ore` for `#minecraft:is_overworld`). Measured (data file).
- Key bindings: none. No `KeyMapping` class. Nothing for `keybindings.txt` or `key_` lines (`notes.md` key rule: nothing to ship).
- Config: none, so nothing to ship in `config/` or `extra/config/`. The mod writes no config file.

## 6. Dependencies and side

- Required mods: Forge `[47.4.10,)` (installed 47.4.28: in range) and Minecraft `[1.20.1,1.20.2)` (in range). No other mod required (`mods.toml` lists no further dependency; no other library class is referenced). Measured.
- Libraries bundled: none (no `META-INF/jarjar`, no nested jar in the listing). Measured.
- Side: the server needs it (cap, commands, SavedData, Health Bread, ore worldgen). The client needs it for the HUD only (`ClientHudOverlay`, `Dist.CLIENT`); the rest is loaded on both. `mods.toml` has no `side` key for the mod. Suggested metafile `side = "both"` (inference from the class split; not run).
- Installed mods that it depends on: none. Installed mods it needs to be present with it: none.

## 7. Conflicts with the installed mods

Same function as an installed mod:
- AttributeFix 21.0.5 (installed, `attributefix/AttributeFix-Forge-1.20.1-21.0.5.jar`) also raises the cap of `RangedAttribute` objects. It does so through the Mixin `net.darkhax.attributefix.mixin.AccessorRangedAttribute` (accessors `attributefix$setMinValue` and `attributefix$setMaxValue`) and its config `attributefix.json` (read from the `AttributeConfig` class). The pack does not ship `config/attributefix.json` (checked: no `attrib` file in `modpacks/ohm/config/`). The 1,000,000 figure in the records (`notes.md:371`, `issues.md:493`) is not a literal in the AttributeFix jar; it comes from the records, not checked here.
- Overlap of the two (Measured by reading, inference on the order): both write the maximum of `MAX_HEALTH`. AttributeFix applies its config when its mod object is built; Many Health writes 1.0E12 in its `commonSetup` and on every server login when the value is above 100, which 1,000,000 is. So with both installed the cap in play is 1 trillion, not 1,000,000, from the first login. AttributeFix's setting therefore has no effect on max health once Many Health is installed. Not run.
- Effect on the records: the pack's percent effects grow with the cap (`issues.md:493`: L2 Hostility, Superb Warfare, Cataclysm). With 1 trillion the same effects are larger than with 1,000,000 (inference from the same formulae).
- Command: `/health` (literal `health`) may clash with another installed mod that registers the same literal. Not checked (no scan of installed jars for `health` literals).
- Heart Crystals, Healing Pretty Good, Terramity, Curios, PlayerRevive: no shared class, no shared UUID, no shared SavedData name were found in the candidate's jar (Measured: only the names of its own UUIDs and `many_health_data`).

Options the installed mods already ship: AttributeFix's cap (see above; its config is not shipped, so its default applies). Nothing else in the pack ships a max-health cap option.

Mixin scan of this jar against `<work dir>/installed-mixins.tsv`:
- `mixin_scan.py` on the jar gave 0 rows: the jar has no Mixin config and no `org/spongepowered` class (checked by `unzip` listing).
- `mixin_overlap.py` with the candidate's 0 rows gave no hard conflict (the same call hooked by `@Redirect` or `@ModifyConstant`, or `@Overwrite` on a hooked method): 0 hard conflicts.
- The index holds 151 installed jars with Mixins (11,274 rows) out of the 195 installed jars. The index does not see reflection: the cap change is a reflection write, so the overlap with AttributeFix is not in the Mixin scan. It is read by hand above.
- Player-path Mixins in the index (Data Anchor and Uranus on `PlayerList.respawn`, TaCZ on `ServerPlayer.restoreFrom`, Platform on `ServerPlayer.tick`, VanillaBackport on `Player.createAttributes`) are not touched by this jar (no Mixin).

Clone-related scan: the jar references no `PlayerEvent$Clone`, `PlayerRespawnEvent`, `PlayerChangedDimensionEvent`, `restoreFrom` or `assignValues`.

## 8. Issues

No issue tracker or review list was read (none linked). The negative points below come from the jar (Measured by reading) and from the listing (Claimed).

- Bugs (by reading, not run):
  - The stored bonus and the applied modifier can disagree: after a death or an End exit the modifier is gone while the `SavedData` value is kept, and nothing re-applies it until a `/health` command runs. Measured by reading (no re-apply path).
  - Health Bread's bonus is in no stored place: lost on death and on the End exit. Measured by reading.
  - The licence statements disagree: the jar says "All rights reserved", the CurseForge page says MIT (CurseForge project page, `many-health`). Claimed vs Measured.
- Heavy: the cap of 1 trillion makes the percent-based effects of other installed mods scale up (`.claude/refs/issues.md:493`). Inference.
- Complicated: none found in the listing.
- Game balance: Health Bread is uncapped in the code (+2 max per bread, 8 essence each, essence from ore). Measured by reading. The `/health` commands are operator-only, so a server admin decides the bonus.
- Compatibility, conflicting: the AttributeFix overlap above (the cap value of AttributeFix is overridden). Not a crash found by reading; not run.

Citations: CurseForge page `https://www.curseforge.com/minecraft/mc-mods/many-health` (no issue numbers); no GitHub issue (no repository).

## 9. Checks

`Func` ✓ (read from the jar; not run) · `Future` ~ (CurseForge page only: no repository, no tracker, no direction stated) · `DL` ✓ MR+CF (Modrinth: no project; CurseForge 270) · `Build` ✓ (`mods.toml` and the jar read; Forge range 47.4.10 to 47.x, Minecraft 1.20.1; not run) · `Conf` ✓ (Mixin scan: 0 rows against the 151 installed jars that have Mixins, out of 195 installed; the reflection overlap with AttributeFix was read by hand: it is not a Mixin conflict).

## 10. Not checked

- Runtime: the jar was not run (no server, no client, no End exit). Every "after End exit" and "after death" fact is by reading plus inference (vanilla 1.20.1 creates a new `ServerPlayer` without attribute modifiers; the records say the same for `restoreFrom`).
- Relog: vanilla keeps attribute modifiers in the player file, so the bonus probably survives a relog (inference, not run).
- The full `/health` argument tree and the `setHealth` arithmetic (the constant 20.0 in it) were read from bytecode, not decompiled.
- The CurseForge file hash was not compared (the CurseForge API is unreachable; only the local SHA-1 and SHA-256 are recorded).
- The AttributeFix default value (1,000,000) was not found as a literal in its jar.
- Installed `/health` literal clashes: not scanned.
- PlayerRevive's revive flow was not read (only the clone-event scan: no clone or respawn events in it), so the hardcore interplay is not checked beyond "Many Health has no death or revive hook".
- CurseForge reviews and comments: not read (the page fetch gave no comment list).
- Repository and changelog: none found; no GitHub API call was made.
- Licence: the jar's "All rights reserved" against the page's MIT was not resolved; the jar's statement is the one that ships.
