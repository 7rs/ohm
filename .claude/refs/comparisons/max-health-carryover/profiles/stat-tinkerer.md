# Profile: Stat Tinkerer (stat-tinkerer)

Topic: max-health-carryover. Facts only, no ranking. Work files: `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/stat-tinkerer/` (jars, shallow-then-full clone, extracted source per commit, Mixin scan outputs).

Top note: the listing's 1.20.1 Forge file (10.1.2) is not the newest. Modrinth also tags the 10.1.3 file (2023-10-03) for 1.20.1, so the newest 1.20.1 Forge file is 10.1.3. Both load on Forge 1.20.1 by `mods.toml` (no stopper). Not a stopper: nothing stops the profile.

## 1. Identity

- Name: Stat Tinkerer. Slug: `stat-tinkerer`. Kind: mod (Forge, Fabric, Quilt, NeoForge builds in the same project).
- Modrinth: https://modrinth.com/mod/stat-tinkerer (project id `UAfajCcY`). Measured (Modrinth API, 2026-12-06).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/stat-tinkerer (the page the README names); the listing's slug `stats-keeper` is the same project as read through WebFetch (title "Stat Tinkerer"). Claimed (WebFetch).
- Repository: https://github.com/Terrails/stat-tinkerer, MIT. Measured by clone (`--depth 1`, then full history for the tag commits). The `gh api` calls were refused for this repository in this session (HTTP 403: "GitHub access to this repository is not enabled"), so repo metadata came from the clone and WebFetch only.
- Official site or wiki: none found in the Modrinth project fields (`wiki_url`, `discord_url` are null). The README links only Modrinth and CurseForge. Claimed/not found.
- Author: Terrails.

## 2. Release

Newest file for 1.20.1 Forge on Modrinth (game_versions include `1.20.1`, loaders `forge`):

| | 10.1.3 (newest for 1.20.1) | 10.1.2 (the listing's pick) |
|---|---|---|
| Modrinth version name | `[Forge] 1.20.2-v10.1.3` | `[Forge] 1.20.1-v10.1.2` |
| File name | `stattinkerer-forge-1.20.2-10.1.3.jar` (name says 1.20.2; `game_versions` 1.20, 1.20.1, 1.20.2) | `stattinkerer-forge-1.20.1-10.1.2.jar` |
| Date (UTC) | 2023-10-03 21:04 | 2023-06-21 15:11 |
| Release type | release | release |
| SHA-1 (verified by `sha1sum` of the downloaded jar) | `e6e9fc38502d1160aac427a7f1e05aab73e2989f` | `2c3dc169942a9b639927f8327bf9e664e72d0fe2` |
| Modrinth file downloads (API) | 26,651 | 243 |
| Source commit | `43b767d` ("bump version", 2023-10-03) | `ba4345a` ("Bump version", 2023-06-21) |

Measured: both jars read from the Modrinth CDN and hashed; the SHA-1 matches the Modrinth API.

`mods.toml` of both jars (Measured by reading the jar):
- `loaderVersion = "[46,)"`, `modId = "stattinkerer"`, version as the file name.
- `[[dependencies.stattinkerer]]` `forge` `[46,)` mandatory; `minecraft` `[1.20,)` mandatory. Both entries carry `side = "CLIENT"` (a metadata quirk; see section 6).
- `displayTest = "IGNORE_ALL_VERSION"` with the comment "ignore everything since its a client only mod" (the comment is the author's; the code shows it runs on the server too, see section 4).
- No mixin config, no `accessWidener`, no `[[mixins]]` in either jar. No class references `org/spongepowered` (Measured: the Mixin scan read 0 rows from both jars).

Forge 1.20.1 load: `loaderVersion [46,)` covers Forge 47.4.28. Static read only; not run in a game. So "loads on Forge 1.20.1: yes by `mods.toml` and by the absence of Mixins; not run".

Loader and Minecraft range: as above, `[1.20,)`. Fabric/Quilt/NeoForge builds exist in the same project (not relevant to 1.20.1).

## 3. Downloads and future

- Downloads: Modrinth project 43,718 total (API, counted 2026-12-06). Modrinth file counts: 10.1.3 26,651, 10.1.2 243. CurseForge project total 3,071,123 (WebFetch of the CurseForge page, counted on the day of the fetch; the CurseForge file count for 1.20.1 is not visible, see section 10). Claimed (CurseForge via WebFetch).
- Last release (any loader): 26.2.0 Fabric and NeoForge, 2026-07-31; 1.21.11 Fabric and NeoForge 21.11.1, 2026-07-31; NeoForge 1.21.1 21.1.1, 2026-07-29 (Modrinth API and CurseForge WebFetch agree). Measured by API.
- Last Forge 1.20.1 release: 10.1.3 on 2023-10-03. No Forge 1.20.1 release since (Measured by API; this is the Forge line of the project).
- Last commit on the default branch: `aeef3d1`, 2026-07-31 18:46 +09:00, "update workflow jdk" (Measured by clone). The commits after the 1.20.1 line (2023-10) are for other loaders. Measured.
- Open issues (GitHub, WebFetch of the issue list, which lists 4 issues; the API was refused):
  - #3 "[1.20.1] Suggestion for the hardcore mode", open, opened 2024-01-07 by a reporter; no author reply on the page. Asks that hardcore death show the vanilla screen (Claimed by WebFetch summary, read on the issue page).
  - #2 "Missing features", open, opened 2023-10-04; body not read.
  - Closed: #4 "Support for Tough as Nails on Fabric" (closed 2026-07-31); #1 "[1.20.1] Setting respawnHealth inoperate" (opened 2023-07-21, closed 2023-09-21, owner: "no issue with the latest version"; no fix commit named).
- Author's stated direction: the README says the health system carries "no guarantee ... with any mod that touches the health attribute in any way" (Claimed, README). No roadmap for Forge 1.20.1 found.
- Maintenance status (inference from the above): the Forge 1.20.1 line is frozen since 2023-10; the project is maintained on other loaders (2026 releases). Inference.

## 4. Function

What it is for: "Keep various stats on death, prevent eating and tinker with vanilla health system to make it harder." (Modrinth description, Claimed). The README lists experience, hunger, saturation, thirst, hydration, temperature (Tough as Nails only), and a health system (Claimed, README). The mod ships Forge code for all of these (Measured by reading).

Code at `43b767d` (Measured by reading `forge/` and `common/`):
- Forge entry: `forge/.../EventHandler.java` subscribes `PlayerEvent.PlayerLoggedInEvent` (health update), `PlayerEvent.Clone` (experience, hunger, health, TAN), `PlayerEvent.PlayerRespawnEvent` (hunger: adds the No Appetite effect when `!isEndConquered()`; added after 10.1.2, so 10.1.3 only), item and block interaction (regenerative items), and `LivingExperienceDropEvent`.
- Config type: `ModConfig.Type.SERVER` (`forge/.../StatTinkerer.java`). The values are per world (Forge `serverconfig`), so the server and the world hold them. Forge naming gives `stattinkerer-server.toml` (inference from the Forge convention; not read from a file).
- Health data: a capability `HealthManagerImpl` attached to every `Player` (`HealthCapability`), serialized to the player's NBT (keys `stattinkerer:health`, `stattinkerer:additional_health`, `stattinkerer:max_health`, `stattinkerer:min_health`, `stattinkerer:starting_health`, `stattinkerer:health_threshold`). Keyed by the player entity, so UUID (the player file), not the name. Measured by reading.
- How max health is written: one attribute modifier, `HealthHelper.HEALTH_MODIFIER_UUID = b4720be1-df42-4347-9625-34152fb82b3f`, name `stattinkerer`, `addPermanentModifier` of `ADDITION` with value `amount - attribute.getBaseValue()` (`HealthHelper.addModifier`). The mod never calls `setBaseValue` (Measured: grep of all sources found no `setBaseValue`, and only the one `addPermanentModifier`).

Clone behaviour (Measured by reading `HealthFeature.onPlayerClone`, 10.1.3 and 10.1.2 are the same here: no diff in the health feature between the two commits):
- `wasDeath == false` (End exit by the portal, `PlayerList.respawn(player, true)`): the first line is `if (!wasDeath) return;`. It copies nothing: not the capability data, not the modifier, not `respawnAmount` (the `setHealth(respawnAmount)` lines are after the early return, so they are skipped too).
- `wasDeath == true`: copies the old capability data into the new player (`serialize` on the old player, `deserialize` on the new one, then `setHealth`), then either `update` (when start equals max, min is 0 and not hardcore) or the death decrease (`deathDecreasedHealth`, only with min > 0) and the hardcore spectator switch. Then `respawnAmount` is set when it is not 0.
- Other clone handlers (also gated on death, Measured): `ExperienceFeature.onPlayerClone` (`if (wasDeath && keep)`), `HungerFeature.onPlayerClone` (`if (wasDeath)`), `TANFeature.onPlayerClone` (`if (wasDeath)`).
- Forge capability note: the mod's own comment in `LoaderExpectPlatform` says that Forge hands the Clone event an invalidated capability, so the mod revives it only inside the death branch (`reviveInvalidateForgeCapability`). Outside the death branch the old capability is not touched (Measured).
- So after an End exit the new player has: no Stat Tinkerer capability data copied, no modifier (the vanilla base of 20 unless another mod sets it; the brief says vanilla copies no attributes in `restoreFrom`, Claimed from the caller's brief, not re-read here).

Login (`onPlayerJoinServer`, Measured): when `health.system.enabled` is on, `manager.update(player)`. `update` keeps `amount` only when the modifier exists (`hasModifier`), otherwise `amount = start`. With a fresh manager (zero values) and `onChangeReset` containing `MAX_HEALTH`/`STARTING_HEALTH` and a config value that differs, `update` calls `reset`, which takes `start`, `max`, `min` from the config and sets health to `start`. So a relog after an End exit with the system enabled moves the player to the config values, not to a raised value (inference from the code path; not run).

Does it restore Heart Crystals or Healing Pretty Good hearts after an End exit without replacing them: No. It does nothing on an End exit (Measured). It does not write their base or their modifiers on an End exit. It does, if enabled, touch max health on the next login (`update`/`reset`), which can overwrite a raised value at login (inference, see above).

Does it count as a second base-value writer under the records (`notes.md:372`, `:384`): It is not a base-value writer (no `setBaseValue`). It is a second writer of the `MAX_HEALTH` attribute (its own permanent modifier, sized as `target - base`). So under the record's rule ("never two base-value writers beside Heart Crystals") it is not that case, but it is a second max-health writer of a different kind. Its modifier and a base write from Heart Crystals would both act: `target - base` is computed from the base that Heart Crystals may have raised, so the final value equals the Stat Tinkerer target whenever it runs (inference from the formula; not run).

Death-only features that do not apply to the End exit: hunger, saturation, thirst, XP, the death decrease, hardcore mode, respawn health (all gated on `wasDeath`), and the No Appetite effect on respawn (`PlayerRespawnEvent`, skipped when `isEndConquered`) (Measured).

Category: stat and health keeper, with an optional health system (Claimed by description; the code confirms both).

## 5. Defaults

Measured from `Configuration.java` (10.1.3):
- `health.system.enabled` = false. The health system (max health tinkering) is off by default, so a fresh install does not touch max health. Main feature (the health system) off by default.
- `health.system.maxHealth` = 20, `minHealth` = 0, `startingHealth` = 20, `deathDecreasedHealth` = 0, `hardcoreMode` = false, `respawnHealth` (`health.respawnHealth`) = 0 (disabled).
- `health.system.additional.configChangeReset` = all three of `MIN_HEALTH`, `MAX_HEALTH`, `STARTING_HEALTH`.
- Hunger, saturation, XP, thirst, temperature defaults: not read (not in the scope of max health).

Key bindings: none. Measured by grep: no `KeyMapping` and no `net/minecraft/client` reference in the jar or in the source (`common/`, `forge/`). The mod has no keys. The key rule in `notes.md` does not apply.

Settings file: the server config is per world (`serverconfig`), not `config/` (Measured: `ModConfig.Type.SERVER`). Under the pack rules this belongs in `defaultconfigs/` if shipped (inference from `CLAUDE.md` structure). Not shipped: no file in `modpacks/ohm/` (not checked against the pack tree in this run; the caller said it is not installed).

## 6. Dependencies and side

- Required mods: none beyond Forge `[46,)` and Minecraft `[1.20,)` (Measured, `mods.toml`). No Architectury, no library in the jar: the jar has 35 classes, one of them `PlatformMethods` under an Architectury-injected name (Measured: the class `architectury_inject_stattinkerer_common_...` is in the jar, which is the Architectury platform inject from the common module; the dependency is compiled in, not a separate jar).
- Installed? Not in `<work dir>/installed/` (no `stat` match). Not in the pack.
- Side: both, server and client. Modrinth: `client_and_server` (API). `mods.toml`: no `side` key on the mod; `displayTest = "IGNORE_ALL_VERSION"`; the `side = "CLIENT"` on the `forge` and `minecraft` dependency entries is the author's metadata (the mod needs them on the client; this is not a statement that the mod is client only). Code (Measured): server config type, player events on the server (`PlayerLoggedInEvent`, `Clone`), the health capability on `ServerPlayer`. No client-package reference in the jar (Measured). Verdict: `both` for the pack (the server applies the health and the clone logic).
- Architectury note: the jar bundles the Architectury inject class (Measured). Not a separate mod.

## 7. Conflicts with the installed mods

- Mods with the same function, installed: none by name. The installed list (`<work dir>/installed/`, 195 jars) has no mod that keeps stats on death under this name (grep: no `stat`/`keep`/`hardcore` match). Options the installed mods already ship that do the same: not checked here (not in this profile's scope).
- Mods that also write max health: Heart Crystals (base writer, per `notes.md`), Healing Pretty Good (modifiers and counters on the player, per `issues.md:487`). Stat Tinkerer writes `MAX_HEALTH` through its own permanent modifier (section 4). Hard conflict in the Mixin sense: none (below). Functional conflict with a base writer: inference (see section 4).
- Attribute and player-path Mixins in the installed set (brief): Data Anchor and Uranus inject `PlayerList.respawn`/`respawnPlayer`; TaCZ injects `ServerPlayer.restoreFrom`; Platform injects `ServerPlayer.tick` and has a class-level attribute mixin; VanillaBackport changes `Player.createAttributes`. Stat Tinkerer has no Mixin, so it does not hook any of these (Measured: 0 Mixin rows).
- Mixin scan (`scripts/mixin_scan.py`, run on both jars: `mixins-10.1.2.tsv`, `mixins-10.1.3.tsv` in the work dir): 0 rows from 0 jars (the jar has no Mixin config and no class references Mixin annotations). `mixin_overlap.py` against `installed-mixins.tsv` (11,275 rows from 151 jars with Mixins, out of 195 installed jars): 0 hard-conflict rows (0 `Redirect` or `ModifyConstant` overlaps, 0 `Overwrite` overlaps). Measured.
- Scan limit: the scan compares names as written. A plain Java hook (the Forge event bus) is not a Mixin and is not in the index: the Clone and respawn events are read as handlers, not Mixins. Those event handlers are the overlap that matters here, and they are listed in section 4 (Clone, PlayerRespawnEvent, PlayerLoggedInEvent).
- Clone and respawn events of installed mods: the brief says Heart Crystals and Healing Pretty Good handle `PlayerEvent.Clone` for death only. Stat Tinkerer does the same (gated on death). So no two of them change the End exit on a Clone; the three of them are silent on an End exit (Measured in the three jars; Heart Crystals and HPG per the brief/clone scan).
- Hardcore and PlayerRevive: Stat Tinkerer's hardcore mode (`hardcoreMode`) runs only inside the death branch and sets the spectator game mode when health reaches 0. PlayerRevive's jar references none of `PlayerEvent$Clone`, `PlayerRespawnEvent`, `PlayerChangedDimensionEvent` (Measured by `clone_scan.tsv`). No code path shared at the event level (inference from the scan: not run). The two mods' death flows could both act when a player dies in hardcore: not run, not checked.
- Curios and Terramity rings: Stat Tinkerer does not touch Curios, and Curios is not referenced by it (Measured: no Curios class name in the jar). The open question at `notes.md:376` is not affected by this candidate.
- Config conflict: the health system, if enabled, writes `MAX_HEALTH` at every login (section 4). If a pack enables it beside the Heart Crystals base, the login path can overwrite the raised value (inference).

## 8. Issues

Negative points from the issue tracker and the listing (Claimed unless read in the jar or source):
- compatibility: "[1.20.1] Setting respawnHealth inoperate" (#1, closed 2023-09-21). The reporter's bug was about the respawn health value; the owner says the latest version did not show it. The reporter also named Twilight's Flavors & Delight and Cuisine Delight as blockers; the reporter's report and the owner's answer are on the issue page. Also "Aether interferes" (the commenter's statement). Status closed, no fix commit named.
- compatibility: README WARNING: "There is no guarantee that this feature will work in tandem with any mod that touches the health attribute in any way." (Claimed, README; the health system is the part that touches max health.)
- bugs: "[1.20.1] Suggestion for the hardcore mode" (#3, open): a request, not a bug; hardcore death screen. No author reply.
- missing: "Missing features" (#2, open): body not read.
- heavy: none found.
- complicated: the config is per world (`serverconfig`), so a singleplayer user must edit each world's file (the commit message of `6e95881` says so; Measured by reading the commit message).
- game balance: the health system is designed to lower max health (death decrease, hardcore, thresholds), which is the opposite direction of the raise. Its own config: `deathDecreasedHealth`. Claimed (description), and it is the author's design.
- conflicting: no conflict issue on the tracker in the list.

## 9. Checks

`Func ✓ · Future ~ · DL ~ (MR ✓, CF project ✓, CF 1.20.1 file not confirmed) · Build ✓ · Conf ✓ (0 Mixin rows; 195 installed jars indexed, 151 with Mixins scanned; 0 hard conflicts)`

Notes: `Future ~`: the Forge 1.20.1 line is frozen since 2023-10-03 (dates measured), the repository is active on other loaders, and the issue tracker has 2 open issues with no author reply on #3. The "Conf" mark is for the Mixin scan only; the event-level overlap is in section 7 and is not checked by a tool.

## 10. Not checked

- Runtime: nothing was run. The End exit, death, and relog behaviour are read from source, not played.
- CurseForge 1.20.1 Forge file: the CurseForge files page (WebFetch) shows only the 1.21.x and 26.x files, and the "+40 versions" list is hidden. The filtered page (`?version=1.20.1`) lists no Forge 1.20.1 file either. The cfwidget API returned HTTP 522 (retry after 120 s, not retried). So "no Forge 1.20.1 file on CurseForge" is not confirmed; it is the listing's claim, and the WebFetch results agree with it only for the visible files.
- GitHub API: refused for this repository (HTTP 403). Issue list and issue bodies came from WebFetch (summaries, Claimed). Issue #2 body and the closed issue dates not read.
- Vanilla `Player.restoreFrom` behaviour on attributes: taken from the caller's brief (vanilla copies no attributes), not re-read in this run.
- Forge's `PlayerList.respawn` capability handling: taken from the mod's own comment (Forge invalidates the old player's capabilities at the Clone event), not read from Forge source.
- Hunger, thirst, temperature, Tough as Nails and experience defaults: not read (out of scope for max health).
- `stattinkerer-server.toml` file name: inferred from the Forge convention, not read from a shipped file.
- Healing Pretty Good and Heart Crystals were not read here: their behaviour is from `issues.md` and the brief only.
- The interplay with PlayerRevive is inferred from the clone-event scan of the installed jars, not run.
