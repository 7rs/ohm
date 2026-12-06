# Comparison: max-health-carryover

Question (user, 2026-12-06): the raised max health must survive leaving the End by the exit portal (`PlayerList.respawn(player, true)`, `PlayerEvent.Clone` with `wasDeath == false`). The user wants both cases kept: death and the dimension move. The installed hearts are Heart Crystals (n643064, `heart-crystals`) and Healing Pretty Good (`healing-pretty-good`). Record: `.claude/refs/issues.md:487`.

Scope: 9 profiles in `profiles/` (Max Health Fix, Stat Tinkerer, Many Health, Simple Life Crystals, Customizable Player Health, roselot's Heart Crystals `heart_crystals`, MrBlob37's Life Crystals, Heartfull, no mod), the candidate table `candidates.md`, the installed index (195 jars, 151 with Mixins, `installed-mixins.tsv`). Listed only, not profiled: A Heart of Crystal, Progressive Hearts, Collectible Hearts (heart sources with another gain mechanic (ore, apples, structures), not a carry-over fix; low likelihood).

Labels: **Measured** = read by me in this synth run (javap, source, Forge patch, the jar's `mods.toml`). **Measured by reading** = read in a profile. **Claimed** = listing, web page, search summary, record. **inference** = reasoned from the measured facts. **not checked** = not read or not run.

## 1. Answer

No candidate keeps both installed heart mods through the End exit, and no drop-in does it for either one.

- Installed Heart Crystals (Measured, javap of n643064's jar): its `PlayerEvent.Clone` handler (`copyFrom`) returns first when `isWasDeath()` is false, its other handlers are `EntityJoinLevelEvent` (`loadEntity`, which runs `setupNewPlayer` only for a player name not yet in the map) and `LootTableLoadEvent`; it has no `PlayerRespawnEvent` and no login handler (Measured: the method list of `HeartCrystalsForge$ForgeEvents`). Its count stays in the overworld `SavedData` `heart_crystals HealthState` (keyed by name). The new entity keeps the vanilla base (20) until the next crystal use or death. So the loss is in the base; the count survives.
- Healing Pretty Good: its Clone handler copies the permanent value only on death (profile, Measured by reading). The permanent part (modifier, UUID `ffd34a3d-591f-445b-968f-057152634a3d`) and the temporary part are gone after the End exit. No candidate copies or re-applies them.
- Candidates that keep their own count on the End exit (Measured: the copy is unconditional and the respawn writes from the count, section 2) all replace the installed Heart Crystals. Heartfull is not one of them (it does not load and has no Clone code of its own).

## 2. Forge order on the End exit (Measured: Forge patches of the 1.20.x branch, `scan/forge-patches/`)

- `ServerPlayer.restoreFrom` ends with the copy of the persistent data (`PERSISTED_NBT_TAG`, for every clone) and then `ForgeEventFactory.onPlayerClone(this, old, !keepEverything)`. So `PlayerEvent.Clone` fires on every clone, with `wasDeath = !keep`.
- `PlayerList.respawn` calls `ForgeEventFactory.firePlayerRespawnEvent(serverplayer, keepEverything)` after `playersByUUID.put`, `initInventoryMenu` and `setHealth`. The event fires on death and on the End exit. The flag is `keepEverything`: `true` on the End exit (`isEndConquered()`), `false` on death.
- So on the End exit the order is: Clone (`wasDeath == false`), then `PlayerRespawnEvent` (`endConquered == true`). The call of `restoreFrom` from `respawn` is vanilla code, not in the patch: inference, the order follows from the position of the two Forge calls.
- Source of the patch: the 1.20.x branch on GitHub, not the 47.4.28 tag: the same API, not byte-compared (**not checked**).

## 3. The candidates

| Candidate | End exit (non-death clone) | Death | Keeps its own count on the End exit | Replaces installed | Main cost | Verdict |
|---|---|---|---|---|---|---|
| Max Health Fix 12.0.4 | Writes nothing to max health: re-applies the OLD current health on the first tick (clamped to the new max). No Clone handler (Measured by bytecode) | Same path | No | No | None | Reject for this question: it does not touch max health |
| Stat Tinkerer 10.1.3 (newest 1.20.1 Forge file; the listing's 10.1.2 is older) | Nothing: `if (!wasDeath) return;` (Measured, source at `43b767d`) | Copies its capability and the death features | No | No | Its health system (off by default) rewrites MAX_HEALTH at each login (`update`, `reset`): it would overwrite a raised value at login (inference from the code) | Reject |
| Many Health 1.0 | Nothing (no Clone handler). Its command bonus stays in SavedData; no modifier returns until an operator runs `/health` (Measured by reading) | Same | No (the bonus needs `/health`) | No | Cap removed to 1e12, which scales the percent effects of other mods (`.claude/refs/issues.md:493`) | Reject: not a carry-over |
| Customizable Player Health 1.0.0 | Nothing (`PlayerRespawnEvent` returns on `isEndConquered()`, Measured by bytecode) | Base set to config value at respawn | No | Would overwrite it | Its LOGIN handler sets MAX_HEALTH base to the config value (20) unconditionally on every login (Measured: `onPlayerLoggedIn` bytecode 52 to 59, no branch before it). Every login wipes the installed base | Reject |
| Simple Life Crystals 1.2.1 | Clone copies its counter for any `wasDeath`; respawn sets base to `base + 2 × counter` (ADDITIVE, Measured: `dadd` then `setBaseValue`). Keeps its own count: yes (inference from section 2) | Same | Yes | Yes (a base writer, additive, would stack on the installed one) | Count restarts. Default cap 10 uses = +20 HP. All Rights Reserved (Claimed) | Reject for now (lower cap, additive, no source) |
| roselot's Heart Crystals 2.1.1 (`heart_crystals`, Modrinth `heart_crystals`) | Clone copies `heartCount` and `healthSet` for any `wasDeath` (Measured: source `HCEvents.onPlayerClone`, no check). Respawn sets base `= heartCount × 2` (Measured: source) | Same | Yes | Yes: same mod id, cannot load beside n643064's jar | Count restarts for every player at `Minimum Hearts` 5 (10 HP): it does not read n643064's file. Max 40 HP at defaults (`Maximum Hearts` 20). The pack's 120 HP would need `Maximum Hearts` 60. Needs Blueprint `[7.0.0,)` (not installed). License "All Rights Reserved" (`mods.toml`, Measured). Healing Pretty Good still lost | Runner-up: the only candidate that keeps the installed Heart Crystals hearts through both cases. Not for worlds with crystals already earned |
| MrBlob37's Life Crystals 2.2.0 (`lifecrystals`) | Clone copies `CurrentMaxHealth` for any `wasDeath` (Measured by reading); respawn writes base from it unconditionally (Measured by reading). Keeps its own count: yes | Same | Yes | Yes (a second base writer otherwise) | Count restarts; a different item set (2 HP per crystal, Book of Life); jar-in-jar MixinExtras; license "CC-BY-4.0" on Modrinth, "Creative Commons 4.0" in `mods.toml`; the 2.2.0 changelog says the death-loss option "DOES NOT WORK ON FORGE" (Claimed) | Not preferred: a bigger change than roselot's for the same goal |
| Heartfull 1.0 (`heartfull`) | Its own code has no Clone handler. Its roselot dependency keeps the count (as above), its Healing Pretty Good part copies only on death (Measured by reading) | Same | Only through roselot | Needs roselot | Does NOT LOAD with the pack: `mods.toml` requires `heart_crystals [2.1.1,)` and `healpgood [1.5.3,)` (Measured: the jar). The crystal gives temporary hearts | Reject |
| no mod | Installed Heart Crystals: base 20 after the exit, count kept (section 1). Healing Pretty Good: permanent and temporary gone (profile). No config key changes it (profile: every relevant key is read in the death branch) | Restored (`.claude/refs/issues.md:488`) | n/a | n/a | The loss stays | Status quo (option a) |

Datapack route (no mod): not realistic. The vanilla advancement trigger `changed_dimension` is not verified for the exit (Claimed: search summary, MC-203165 says the trigger does not fire for the death path). The count sits in `HealthState`, a SavedData that no command reads (Measured: the class is a SavedData; no command). Healing Pretty Good's modifiers could be copied with `attribute ... modifier`, but its counter field stays 0, so its next use would replace the copied value (profile, inference).

## 4. Excluded in this synth run

- AttributeResetFix (`attributeresetfix`): the mechanism for the attribute reset on respawn (MC-179940), but Fabric only on Modrinth (loaders `fabric`, Modrinth API, 2026-12-06). No Forge build.
- Attribute Keeper (invadermonky, CurseForge): the same mechanism; WebFetch 2026-12-06: Forge loader listed, but the only file is for 1.12.2. No 1.20.1 build.

## 5. Conflicts and settings (for any replacement)

- Base writers: Heart Crystals n643064, roselot's, MrBlob37's, Simple Life Crystals and Customizable Player Health all write MAX_HEALTH base. The records (`.claude/refs/notes.md:372`, `:384`) forbid two of them together. Any candidate that keeps its own count is a base writer, so it replaces n643064 (not sits beside it).
- Mixin overlap (`scripts/mixin_overlap.py` against `installed-mixins.tsv`, outputs in `scan/`):
  - Max Health Fix: 11 same-method pairs, 0 hard (`LivingEntity.tick` with 7 Inject mods, `LivingEntity.readAdditionalSaveData` with 2, `PlayerList.respawn` with Data Anchor at TAIL). No `Redirect`, `ModifyConstant` or `Overwrite`.
  - roselot's Heart Crystals: one `Redirect` on `AbstractArrow.onHitEntity`; 0 pairs (installed hooks on `AbstractArrow` are `tick`, `canHitEntity` and `tickDespawn`).
  - Heartfull: 4 rows, 0 pairs (its targets are roselot's `HeartCrystalItem` and HPG's `HeartContainerItem`, not hooked by an installed jar).
  - MrBlob37's, Simple Life Crystals, Customizable Player Health, Many Health, Stat Tinkerer: no Mixin (0 rows).
  - Candidates that could be installed together: Max Health Fix with any other candidate: no hard conflict (Mixin targets differ). The conflicts that matter are the base writers (above), which a Mixin scan cannot see.
- Settings if roselot's Heart Crystals is chosen: `config/heart_crystals.json` (n643064's file) becomes unused; roselot's `heart_crystals-common.toml` needs `Maximum Hearts` 60 for the 120 HP cap, and `Minimum Hearts` 5 (default) for the start (10 HP). Blueprint is added with it.
- Settings if the companion mod (option c) is chosen: no shipped config needed for the installed mods.

## 6. Options, ranked for the user's goal (both cases kept, nothing reset)

a. Accept the loss and document it (status quo). Zero change. The loss is read from the jars, not run (`.claude/refs/issues.md:487`). Recommended now, with the first-launch check of section 8.
c. A small companion mod (the only route that keeps both installed mods, resets nothing). Not designed here and not tested. Two handlers: (1) `PlayerRespawnEvent`: set the base of n643064's Heart Crystals to `HealthState` count × 2 for the player's name (the class is in the installed jar; its public static `get(server)` is in the javap listing); (2) `PlayerEvent.Clone` for any `wasDeath`: copy Healing Pretty Good's permanent value and re-apply its modifier with the same UUID (HPG's apply path must be read first). Costs: a new mod (approval, license, upkeep), a second writer of the same value (the records' one-writer rule must be recorded as an exception), and an in-game test. Effort is not estimated here.
d. Ask the authors (Heart Crystals n643064 and Healing Pretty Good, Deadlydiamond98): the same two changes at the source. Not checked: whether n643064 and HPG have public repositories or accept issues (no repository found in the profiles for n643064).
b. Replace Heart Crystals with roselot's (runner-up). Keeps the Heart Crystals part through both cases (Measured by reading). Cost: every player's count restarts at 5 hearts, the cap needs a config change, Blueprint is added, and Healing Pretty Good is still lost. Acceptable only for a world with no crystals earned yet, and only with the user's OK.

Recommendation: keep the status quo (a) now; run the first-launch check; if both cases must be kept, do (c) as a separately approved change and file (d) at the same time. Do not add any candidate of this list for this question.

Rejected: Max Health Fix (no max write), Stat Tinkerer (login rewrite when its health system is on), Many Health (cap change, not a carry-over), Customizable Player Health (login wipe of the installed base), Simple Life Crystals (additive, lower cap, a second writer), MrBlob37's Life Crystals (replacement without an advantage over roselot's), Heartfull (does not load; temporary hearts), the datapack route, Attribute Keeper and AttributeResetFix (no 1.20.1 Forge build), A Heart of Crystal, Progressive Hearts, Collectible Hearts (listed only; another mechanic).

## 7. Records to correct

- `.claude/refs/notes.md:372`: "Heart Crystals and Simple Life Crystals set the base absolutely at each use and respawn". Simple Life Crystals is ADDITIVE (`base + 2` at use, `base + 2 × counter` at respawn; Measured by javap: `dadd` before `setBaseValue`). Heart Crystals (n643064) is absolute per the record and the profiles; not re-read here.
- `.claude/refs/notes.md:373`: "If Simple Life Crystals is added (lowest risk)": the risk statement rested on the absolute write; an additive writer stacks with any other base writer. Re-word.
- `.claude/refs/notes.md:383`: "Heart Crystals +1 HP per crystal up to 80 HP": the shipped cap is 120 since 2026-12-06 (`settings.md:470`; the default is 80). This is the line the caller cited as `:384`.
- `.claude/refs/notes.md:384`: "two heart mods stack to up to 120 HP before the pack's other sources": stale since the caps of 2026-12-06 (120 HP from Heart Crystals, and Healing Pretty Good 240 + 720 on paper, `issues.md:485`). The line does not mention Simple Life Crystals, so it is not the record the caller named for the additive point.
- `.claude/refs/issues.md:410`: "Heart Crystals (+60 to 80 HP ...) and Healing Pretty Good (+40 to 60 HP ...) give up to 120 HP": stale (see `:485`).
- `.claude/refs/comparisons/index.md:416` and `:418` (max-health row, the comparison's own text, dated 2026-12-02): "Heart Crystals +60 to 80 HP" and "Heart Crystals and Simple Life Crystals absolutely at respawn": the second is wrong for Simple Life Crystals (additive). Historical; mark when the index is next edited.
- `.claude/refs/issues.md:487`: the loss is "read from the jars; not run" in the text. Keep it `open` until the in-game check of section 8 is done. It also says "vanilla 1.20.1 copies no attributes in `restoreFrom`": from the brief, not verified (the vanilla body is not in the Forge patch).
- MC-181604: no record in `notes.md`, `issues.md`, `settings.md` or `comparisons/index.md` cites it (grep). The claim is only in the Max Health Fix profile. Nothing to correct there. Status of the vanilla bug, section 8.
- `candidates.md` (topic folder): Stat Tinkerer's newest 1.20.1 Forge file is 10.1.3 (2023-10-03, 26,651 Modrinth downloads), not 10.1.2 (the table's pick). Not edited here.

## 8. First-launch check (in game; nothing has been run)

1. Before the End exit: `/attribute @s minecraft:generic.max_health base get` (the Heart Crystals base) and the HPG permanent modifier (`/attribute @s minecraft:generic.max_health modifier value get ffd34a3d-591f-445b-968f-057152634a3d`). Leave by the exit portal, read both again. If the base is 20 and the HPG value is 0, the record is confirmed. If the base is kept, vanilla 1.20.1 keeps attributes here and `issues.md:487` is wrong.
2. Relog after the exit: does the base come back (vanilla keeps attributes in the player file: inference, not run)?
3. Death: the Heart Crystals base comes back (`issues.md:488`); HPG permanent part too.
4. The vanilla status of MC-179940 and MC-181604 for 1.20.1 is unresolved: the search summaries say the fix is in a 2024 snapshot (24w20a, 1.21 line) and that 1.20.x still has it (Claimed, third-party pages); the Max Health Fix maintainer says the fix exists for 1.20.1 (Claimed). The Mojira tracker was not reachable (WebFetch and REST, 2026-12-06). The in-game check of step 1 decides it.
5. If option b or c is later tested: the order of Clone and `PlayerRespawnEvent` in the log, and the count after the swap.

## 9. Not checked

- Runtime: nothing run. Every End-exit fact is measured on the bytecode or the source, not played.
- Vanilla 1.20.1 `ServerPlayer.restoreFrom` body and `PlayerList.respawn` call order: not in the Forge patch. The call of `restoreFrom` from `respawn` is inference.
- Forge 47.4.28 exact patch: the 1.20.x branch was used.
- Healing Pretty Good's permanent apply path and its NBT keys (profile: `healpgoodPermHealth`, `ExtraHealthHelper`): read in a profile, not re-read here.
- n643064's source and repository: none read.
- Blueprint: Modrinth metadata only (profiles).
- Curios and Terramity re-equip order on respawn (`.claude/refs/notes.md:376`): not read for any candidate; open for every base writer.
- Download counts and last commits: taken from the profiles (Modrinth API and CurseForge pages, 2026-12-06).

## 10. Checks

| Candidate | Func | Future | DL | Build | Conf | Jars read |
|---|---|---|---|---|---|---|
| Max Health Fix 12.0.4 | ✓ | ~ (last 1.20.1 release 2026-02-12; default branch last commit 2024-02-22) | ✓ MR+CF | ✓ | ✓ 0 hard, 11 same-method soft | 1 jar, 5 Mixin rows |
| Stat Tinkerer 10.1.3 | ✓ | ~ (Forge 1.20.1 line frozen since 2023-10-03) | ✓ MR, CF ~ (1.20.1 file not confirmed) | ✓ | ✓ 0 rows | 2 jars |
| Many Health 1.0 | ✓ | ~ (one CF page, no repo) | ~ CF only (270) | ✓ | ✓ 0 rows, reflection overlap with AttributeFix by reading | 1 jar |
| Customizable Player Health 1.0.0 | ✓ | ~ (one release 2025-11-10) | ✓ MR+CF | ✓ server only | ✓ 0 rows; login wipe (by bytecode) | 1 jar |
| Simple Life Crystals 1.2.1 | ✓ | ~ (last release 2025-04-06; no repo) | ✓ MR+CF | ✓ | ✓ 0 rows; additive (by javap) | 1 jar |
| roselot's Heart Crystals 2.1.1 | ✓ | ~ (1.21.1 line active; 1.20.1 line last commit 2025-09-02) | ✓ MR+CF | ~ (Blueprint not installed; same mod id as installed) | ✓ 1 Redirect, 0 pairs | 1 jar + source |
| MrBlob37's Life Crystals 2.2.0 | ✓ | ~ (release 2026-06-29; one author; repo holds README only) | ✓ MR (2,556), CF 74,982 (Claimed) | ✓ | ✓ 0 rows | 1 jar |
| Heartfull 1.0 | ✓ | ~ (one release, no repo) | ✓ MR 81, CF 98 | ✗ (needs roselot and Blueprint) | ✓ 4 rows, 0 pairs | 1 jar |
| no mod | ✓ (installed jars read) | – | – | – | ✓ (195 installed jars scanned for Clone and respawn references) | 195 jars indexed, 151 with Mixins |

Decision: pending (user).

## Addendum 2026-12-06: second search (the user doubted the first)

- Modrinth: 40 queries, each with and without the Forge facet, 195 projects. Nothing new keeps attributes on a non-death clone. Fabric-only hits (AttributeResetFix, MaxHealthFixFixFix, Hearty Trinkets) and heart sources (ExtraHearts, Crystal Hearts, Life Tokens, Simple Hearts, LevelHearts) were read from the listing only.
- Correction: Attribute Reset Fix Forge (pigporker, CurseForge only, `ATTRIBFIX3.jar` file 7881950, 2026-04-05, All Rights Reserved, no source) exists; the first run excluded "AttributeResetFix (Fabric only)". Measured (javap of the jar, one class `com.example.attribfix.attribfix`): `onPlayerClone` is `if (!event.isWasDeath()) return;` (bytecode 0 to 7), then it stores the base values of six attributes (movement speed, armor, armor toughness, attack damage, attack speed, max health) in the player's persistent data key `attribfix_values`; `onPlayerLogin` writes them back with `setBaseValue`. Death only: the End exit is untouched.
- Max Health Fix, read again (Measured, javap of 12.0.4): `MixinPlayerList.onPlayerRespawn` calls `maxhealthfix$setRestorePoint(getMaxHealth())` on the new player; `MixinLivingEntity.maxhealthfix$tick` raises the current health to that value once the max allows it. No attribute is written.
- Mojira MC-181604 and its duplicate MC-267069 describe the End exit resetting attributes (Fixed in 24w20a). The loss exists in 1.20.1.
- Not covered: CurseForge cannot be listed (API 522); GitHub code search is blocked. A CurseForge-only mod can still be missing.
