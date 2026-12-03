# Profile: Customizable Player Health

Topic: max-health. Research date 2026-12-02. Candidate listed in `.claude/refs/comparisons/max-health/candidates.md`.

Stopper: none. The jar is a Forge 1.20.1 build by reading `mods.toml` (javafml, `[47,)`, Minecraft `[1.20.1,1.21)`). Nothing was run in the game or on a server.

Evidence labels: **Measured** (API, hash, zip listing, count), **Measured by reading** (bytecode from `javap -p -c` of the three classes, `mods.toml`, installed jars read for this question), **Claimed** (listing, Minecraft Wiki, a summarizer's read of a page), **inference** (reasoned, not checked).

Work folder (outside the repository): `<work dir>/customizable-player-health/` (the jar in `dl/`, the extracted classes in `x/`).

## 1. Identity

- Name: Customizable Player Health (`displayName` in `mods.toml`, Measured by reading). Mod id `customizable_player_health`.
- Slug: `customizable-player-health`. Modrinth project id `LJHsobz3` (Measured, API).
- Kind: mod. Server logic only; no resource, shader or client code (Measured by reading).
- Modrinth: https://modrinth.com/mod/customizable-player-health (Measured, API: status approved, project type mod).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/customizable-player-health (read with WebFetch; curl gets 403 here).
- Repository: none. Modrinth `source_url`, `issues_url`, `wiki_url` and `discord_url` are null (Measured, API). The jar has no `displayURL`, and its `issueTrackerURL` line is commented out (Measured by reading `mods.toml`).
- Official site and wikis: none listed on Modrinth or on the CurseForge page (Measured, API; Claimed, WebFetch).
- Author: `Noah6116` (Modrinth author id `HPgXz6RD`, Measured; `authors` in `mods.toml` and the manifest vendor, Measured by reading). The classes are in the package `io.github.Noah4038.customizable_player_health` (Measured by reading). No listing explains the difference (inference: the author's account or name changed).
- License: MIT (Measured, API; `license` in `mods.toml`).
- Categories: Mods, Utility & QoL, Server Utility on CurseForge (Claimed, WebFetch).

## 2. Release

- Newest file for Minecraft 1.20.1 on Forge: version `1.20.1-1.0.0` (name "Customizable Player Health 1.20.1-1.0.0", Modrinth version id `cZVWO4du`, changelog "Initial release"). It is the only version on Modrinth, all versions included (Measured, API version list).
- File name: `customizable_player_health-1.20.1-1.0.0.jar`, 6,828 bytes (Measured, API and download).
- Date: 2025-11-10T22:41:26Z (Measured, API `date_published`). The manifest timestamp is 2025-11-11T07:38:51+0900, which is 2025-11-10T22:38:51Z, so the jar was built about three minutes before publication (Measured by reading; the time conversion is mine).
- Release type: `release` (Measured, API).
- Hashes (Measured: the file was downloaded and `sha1sum` and `sha512sum` match the API):
  - sha1 `367875a858f8605e175b99e038840605766eb9f5`
  - sha512 `8a44d5eff03e4b39d12c7d8b5963c35f8b35432221ade3f4fcd10e22905d0624b77dd7113e880e1a05d322c71c0a956c1081433a49d28d4623c16335cfbadc58`
- Loader and Minecraft range: Modrinth loaders `["forge"]`, game versions `["1.20.1"]` (Measured, API). `mods.toml`: `modLoader = "javafml"`, `loaderVersion = "[47,)"`, dependency `forge` `[47,)` mandatory, dependency `minecraft` `[1.20.1,1.21)` mandatory (Measured by reading). The pack's Forge 47.4.28 and Minecraft 1.20.1 (`pack.toml`) are inside both ranges.
- Loads on Forge 1.20.1: yes by reading (a `@Mod` class, a config registration, no Mixin config, no nested jar, no native code). Not run (inference).
- CurseForge: the main file has the same name and date (Claimed, WebFetch). Other CurseForge files were not read.

## 3. Downloads and future

- Downloads, Modrinth: 1,983 (Measured, API, counted 2026-12-02). Followers: 2 (Measured, API).
- Downloads, CurseForge: 3,298 (Claimed: a summarizer read the page on 2026-12-02; curl gets 403 here).
- Last release: 2025-11-10, version 1.0.0. The only release, about 12.7 months before 2026-12-02 (arithmetic).
- Project updated (Modrinth): 2025-11-10T22:41:26Z (Measured, API). CurseForge shows "Last updated Nov 10, 2025" (Claimed). The CurseForge creation date is given only as "1 year ago", with no calendar date (Claimed, WebFetch).
- Last commit: none. No public repository, so the badge is `-`.
- Open issues: none, because no issue tracker is listed anywhere (Measured, API and jar). Recent issues: none.
- Reviews: the CurseForge Comments tab shows a count of 2, and its text is not visible in the read (Claimed, WebFetch: a sign-in prompt only). Modrinth page: no reviews read.
- Stated direction: none. The description is "A simple mod to change the player's default max health via a config file." (Measured, API description; the same text is in `mods.toml`). The Modrinth body lists "Any custom max health value, server-side only" (Claimed, WebFetch summary).

## 4. Function

What it is for: it sets each player's base maximum health from one server config value, `defaultMaxHealth`, at login and at respawn (Measured by reading).

How it works (Measured by reading, `javap -p -c -constants` of `Customizable_player_health`, `Config` and `PlayerHealthEvents`):

- `Customizable_player_health` registers `Config.SPEC` with `ModConfig.Type.COMMON` through `ModLoadingContext.registerConfig`. The file is `customizable_player_health-common.toml` in `config/` (the name follows Forge's `<modid>-<type>.toml` rule, inference; the name also appears in the listing, Claimed).
- `Config` defines `defaultMaxHealth` with `defineInRange(name, 20.0, 1.0, Double.MAX_VALUE)` and the comment "The default max health of a player.". `Config.onLoad(ModConfigEvent)` copies the value into the static field `Config.defaultMaxHealth`. It is subscribed on the mod bus by a class-level `@EventBusSubscriber(bus = MOD)`. Forge fires it on load and on reload (reload is Claimed, not tested).
- `PlayerHealthEvents` is subscribed on the Forge bus by a class-level `@EventBusSubscriber` with the annotation's default sides. It has two handlers:
  - `onPlayerLoggedIn(PlayerLoggedInEvent)`: returns when the level is client-side. Otherwise it calls `getAttribute(generic.max_health).setBaseValue(config)` (unconditionally). It reads the player's persistent data key `CustomHPMod.LastAppliedMaxHealth` (a double; -1.0 when the key is absent). If that value differs from the config value, it calls `setHealth(config)` and stores the config value under the key.
  - `onPlayerRespawn(PlayerRespawnEvent)`: returns when `isEndConquered()` is true (return from The End) or when the level is client-side. Otherwise it calls `setBaseValue(config)` and `setHealth(config)`.
- Nothing else: no tick handler, no damage or death handler, no command, no packet, no client class, no key mapping, no Mixin. The attribute calls are `setBaseValue` only; the jar adds and removes no modifier (Measured by reading the list of invoked methods).

Concrete numbers:

| Quantity | Value | Evidence |
| --- | --- | --- |
| Config key | `defaultMaxHealth`, type double, file `config/customizable_player_health-common.toml` | Measured by reading |
| Default | 20.0 (10 hearts) | Measured by reading |
| Minimum in the config | 1.0 (half a heart) | Measured by reading |
| Maximum in the config | `Double.MAX_VALUE` (1.7976931348623157E308) | Measured by reading |
| Vanilla attribute bound (`max_health`) | minimum 1.0, maximum 1024.0 (512 hearts) | Claimed (Minecraft Wiki, Attribute page; the Minecraft jar is not in this environment) |
| Vanilla default base | 20.0 (10 hearts), equal to the mod's default | Claimed (Minecraft Wiki, Max Health) |
| With AttributeFix 21.0.5 installed (default values) | upper bound 1,000,000.0 (500,000 hearts) | Measured by reading its code (see below) |
| Examples | 40.0 = 20 hearts; 100.0 = 50 hearts; 1024.0 = 512 hearts | arithmetic |
| Stored key | `CustomHPMod.LastAppliedMaxHealth`, default -1.0 | Measured by reading |

- The mod's value is the base only. The Minecraft Wiki gives the order of operations: all `add_value` modifiers, then `add_multiplied_base`, then `add_multiplied_total`, and the final value is clamped to the bounds (Claimed, Wiki Attribute page). The Wiki does not say what happens to a base value outside the bounds. Inference: with the vanilla bound, a base above 1024 gives an effective maximum of 1024. AttributeFix's own description says it "Extends the maximum attribute ranges to allow for higher values" (Measured, its `mods.toml`).
- AttributeFix (installed): `AttributeFixForge.onLoadComplete` (`FMLLoadCompleteEvent`) loads `attributefix.json` and sets min and max of its `RangedAttribute` entries through an accessor (Measured by reading). The entry for the `minecraft` namespace is enabled (`Entry` constructor). Its maximum is `NEW_DEFAULT_VALUES.getOrDefault(attribute, vanilla maximum)`, and that map holds 1,000,000.0 for `Attributes.f_22276_`, the field this mod uses for max health (Measured by reading). So the default maximum of `minecraft:generic.max_health` is 1,000,000.0. Its minimum is unchanged. It sets no base value (Measured: no `setBaseValue` call in its classes). The pack ships no `config/attributefix.json` (Measured: `config/` listing). AttributeFix writes that file when it is missing (inference from its `FileWriter` call; not run).

Does it change existing players or only new ones (Measured by reading):

- Both. Each login sets the base, so an existing player gets the new base at the next login. A player who is online when the value changes keeps the old base until the next login or respawn. A config reload only updates the static field.
- Health at login: set to the config value only when the stored key is absent or differs from the config value. So the first login with the mod sets health to the config value, which heals a player who is below it. With the default 20.0, a player at 12 HP is healed to 20 HP at the first login with the mod (inference from the code: `setHealth` sets health to the given value, not to the maximum).
- Administrator changes to the base (the vanilla `/attribute` command, Claimed syntax, not run) are overwritten at each login and each respawn, because the base is set unconditionally.

Other max-health modifiers and the base value:

- The mod replaces the base only. Modifiers stay and stack on top of it (ADDITION, then MULTIPLY_BASE, then MULTIPLY_TOTAL, Claimed from the Wiki). Vanilla Health Boost adds 4 HP per level (Claimed, Wiki Health Boost page; the page does not say whether death removes it).
- On respawn, health is set to the config value, not to the maximum. With extra maximum from a modifier, health is therefore below the maximum (for example 20 of 24 with a default value and +4 from one Health Boost level; the sum is arithmetic on the Claimed values).
- Other installed mods' modifiers on max health (Curios accessories, Terramity items, others): not checked. The shared index holds Mixin rows only, and the installed jars are not scanned for item data (see section 10).

On respawn and death (hardcore pack):

- A real death followed by a respawn: `onPlayerRespawn` sets the base and health to the config value (Measured by reading). The respawn is a new player entity: inference that a vanilla respawn starts from the default attributes, so the handler is what sets the base after death. Not read in the game.
- The pack's files do not set Minecraft's hardcore flag: no hit for "hardcore" in `config/`, `defaultconfigs/` or `.claude/refs/settings.md` (Measured). The world option is outside the files. If the world is hardcore, the death ends in spectator (inference). Whether `PlayerRespawnEvent` fires in that case was not checked.

With PlayerRevive 2.0.31 (installed; read from its jar, Measured by reading):

- `playerDied` (`LivingDeathEvent`, read from the bytecode) cancels the death only for a player who is neither bleeding nor bled out (`IBleeding.bledOut()` and `isBleeding()` are both false). In that case it sets health to `bleedingHealth` (constructor default 10), sets the NBT key `playerrevive:bleeding`, and calls `setCanceled(true)`. The bleed lasts `bleedTime` 1200 ticks (60 s), the constructor default, which `.claude/refs/settings.md` also gives. The pack's `config/playerrevive.json` holds only `"bleedInSingleplayer": true`, so the other values are the defaults.
- A death while already bleeding, or after the bleed-out, is not cancelled: it is a real death. `doesByPass` returns true for the `bled_to_death` damage type; its creative-mode branch was read only in part.
- While the player is downed and not dead, no respawn event fires, so the candidate's respawn handler does not run. The base stays as it was last set.
- On a login while downed, the candidate's login handler runs. It sets the base, and it sets health to the config value if the stored key differs. It does not check the `playerrevive:bleeding` tag, so the bleeding health can be replaced by the config value (read from the code, not run).
- Bled out: the death is not cancelled. The vanilla death, the respawn and then the candidate's respawn handler follow.
- Revive: PlayerRevive sets health to `healthAfter`, which `.claude/refs/settings.md` gives as 2 (read from the jar earlier). PlayerRevive has no reference to attributes or `setBaseValue`; its only health call is `setHealth` (Measured by reading).

HUD with many hearts:

- The jar has no client code (Measured by reading), so the bar is the vanilla bar. The Minecraft Wiki Health page describes "a single row of 10 heart icons" and does not describe rows beyond that (Claimed). How the bar draws 100 or more hearts was not read: the Minecraft jar is not in this environment.
- No installed mod changes the health bar: a grep of `.claude/refs/list.md` for health, heart and attribute finds only AttributeFix. Colorful Hearts and Animated Hearts (HUD mods named in `candidates.md`) are not installed.

Mobs: the mod changes no mob (Measured: no mob class is referenced). The mob health scaling of Improved Mobs (`attributes."Max Health Increase"` 17.0, `.claude/refs/settings.md:374`) and of L2 Hostility acts on mobs only.

Category: a config-driven setter of the player's base max health, with enforcement at login and respawn. It adds no hearts, items or progression.

Is it only a config for what the "no mod" route can do with the attribute? Facts:

- Vanilla has no config file or option for max health (Claimed; not checked in the game).
- The vanilla route is the attribute command, `/attribute <player> minecraft:generic.max_health base set <value>` (Claimed syntax, not run). It changes the base of one player. The base is saved in the player's data (Claimed for vanilla saving; not read). A respawn starts a new entity (inference, see above).
- A datapack or a command function could run the same command at login or respawn (inference: no datapack is shipped in the repository, and none was built or run here).
- The bound is the vanilla 1024 unless AttributeFix raises it. AttributeFix (installed, `.claude/refs/list.md:113`) raises it and sets no base (Measured). Nothing in the pack sets a player's base above 20 (Measured: `config/` and `defaultconfigs/` have no player max-health key).
- So the candidate supplies the setter, the config value and the login and respawn enforcement, including the first-login heal. The command route does not enforce those by itself (inference).

## 5. Defaults

- `defaultMaxHealth = 20.0` (Measured by reading). It equals the vanilla base (Claimed). With the default, the raise is off: the value equals vanilla's.
- The mod's handlers still run: each login and respawn sets the base to 20.0, and the first login with the mod sets health to 20.0 (Measured by reading). These are the only observable effects with the default.
- Main feature on by default: the setter is on, the raise is off (the default is the vanilla value).
- Key bindings: none. The jar has no key mapping and no client class (Measured by reading), so the key rule in `.claude/refs/notes.md:11` has nothing to check.
- Server config: created on first start in `config/`, as Forge writes COMMON configs (inference; not run).

## 6. Dependencies and side

- Required mods: none. Modrinth `dependencies` is `[]` (Measured, API), and `mods.toml` lists only `forge` and `minecraft` (Measured by reading). Forge 47.4.28 is inside `[47,)`, and Minecraft 1.20.1 is inside `[1.20.1,1.21)`. Both in range.
- Bundled libraries: none. No nested jar, no `META-INF/jarjar`, no Mixin config, no access transformer (Measured, zip listing).
- Side from the jar: server logic only. No `clientSideOnly`, no client class, and both handlers return on the client-side level (Measured by reading). Modrinth: project `client_side` unsupported, `server_side` required, version `environment` `server_only` (Measured, API).
- Display test: `mods.toml` has no `displayTest` line (the template line is commented out), so Forge's default `MATCH_VERSION` applies. The template comment in the jar says a server-only mod should use `IGNORE_SERVER_VERSION`, because `MATCH_VERSION` can show a mismatch for a client that lacks the mod (Claimed by that comment; not tested).
- Pack convention: `both` unless the mod is client-only (`CLAUDE.md`, Mod Addition). The metafiles hold 123 `both`, 65 `client` and no `server` (Measured, `mods/*.pw.toml`). By that rule the side is `both`. The Modrinth `server_only` tag would map to `server` in packwiz (inference). A `server` side would keep the jar off clients, which is the case the display-test comment describes.
- Which config applies: the server's (and an integrated server's) `config/customizable_player_health-common.toml`. A client copy is not read for the value.

## 7. Conflicts with the installed mods

Same function among the installed mods: none sets a player's base max health (checked by the records and by reading the jars named in the brief). Options the installed mods already ship for the same thing:

- AttributeFix 21.0.5 (installed, `.claude/refs/list.md:113`): the bound only. Default for `minecraft:generic.max_health`: maximum 1,000,000.0, minimum 1.0 (Measured by reading; its file is written at first launch, inference).
- Improved Mobs (installed): `attributes."Max Health Increase"` 17.0 for mobs (`.claude/refs/settings.md:374`, `config/improvedmobs/common.toml`). Mobs only.
- No player max-health key in `config/`, `defaultconfigs/` or `.claude/refs/settings.md` (Measured by grep).

Mixin scan (`.claude/refs/comparisons/max-health/scripts/`):

- `mixin_scan.py` on the jar: 0 rows. The jar has no Mixin config, no `*.mixins.json` and no Spongepowered annotation in its classes (Measured). The script prints "0 rows from 0 jars" because no jar in the input has a Mixin row.
- `mixin_overlap.py` against `<work dir>/installed-mixins.tsv` (10,992 rows from 147 installed jars that have Mixin rows; the installed folder holds 188 mods): 0 pairs, 0 hard conflicts. The hard-conflict list is empty.
- By hand, on the names as written in the index (the candidate's feature depends on `Player`, `getAttribute`, `AttributeInstance.setBaseValue`, `setHealth`, and the two Forge events):
  - No installed Mixin hooks `setHealth`, `setBaseValue`, `Attributes`, or `AttributeInstance` (Measured: a grep of the index).
  - Installed Mixins on the attribute classes, none on the candidate's calls: AttributeFix (accessors `minValue` and `maxValue` of `RangedAttribute`), VanillaBackport (accessor `setMinValue` and an inject into `RangedAttribute.<init>`), Lithium (Harium) (inject into `AttributeMap.<init>`), Platform (inject into `AttributeMap.onAttributeModified`), ModernFix (`AttributeSupplier` build and init) and Wither Reincarnated (inject into `DefaultAttributes.getSupplier`). Injects and accessors are not hard conflicts.
  - On the respawn and login path, injects only: Data Anchor (`PlayerList.respawn`), Uranus (`PlayerList.respawnPlayer`), TACZ (`ServerPlayer.restoreFrom`). They touch no attribute. The order of the candidate's Forge-event handlers against them is not known (inference).
  - BadOptimizations has an `@Overwrite` on `LivingEntity` `m_21223_` (the SRG name; getHealth by Forge's mapping, not read in its jar). The candidate calls no `getHealth` and hooks nothing, so no hard conflict by the rule. It is the one installed `@Overwrite` on a health method in the index.
- Items with max-health attribute modifiers (Curios, Terramity, other installed mods): not checked (see section 10).

## 8. Issues

- Compatibility, conflicting, bugs: none reported. No issue tracker and no repository are listed (Measured). The CurseForge comment text was not readable (Claimed).
- Heavy: none found by reading. The code has no tick handler and runs twice per login or respawn (Measured by reading).
- Complicated: the value is one global number. The same value applies to every player, new or old, and to every world of the server. It depends on the attribute bound (1024 vanilla, or the AttributeFix bound). Facts, not a tracker item.
- Game balance: any value above 20.0 changes every player's base. Respawn sets health to the config value, which is below the maximum when other sources add maximum health (Measured by reading).
- Code facts that a server owner should know (Measured by reading, not tracker items):
  - the login handler sets health while the player is downed (no check of `playerrevive:bleeding`);
  - administrator changes to the base are overwritten at each login and respawn;
  - the mod's COMMON config is loaded and enforced on the server, so a client-side copy does nothing.

## 9. Checks

Checks: Func ✓ (read from the bytecode of the three classes and `mods.toml`; not run); Future ~ (no repository and no tracker, last release 2025-11-10); DL ~ (MR+CF: Modrinth measured by API, the CurseForge count is a summarizer's read); Build ✓ (1.20.1 Forge, `mods.toml` read, sha1 and sha512 match the listing; not run); Conf ~ (0 hard conflicts against the 147 installed jars that have Mixin rows; the attribute and event path checked by hand; item-level max-health modifiers not scanned).

## 10. Not checked

- Vanilla values (bounds 1.0 to 1024.0, default 20.0, operation order, Health Boost) come from the Minecraft Wiki (Claimed). The Minecraft jar is not in this environment, so they were not read from the game.
- Nothing was run: no client, no server, no respawn, no hardcore death, no PlayerRevive downed state, no HUD. Each is read from bytecode or is inference.
- No source: no repository, so the classes were read with `javap` bytecode and constant pools (no decompiler, no comments).
- CurseForge: curl gets 403. Downloads, the file list and the comment count come from WebFetch summaries (Claimed); the comment text was not readable.
- Other max-health modifiers: the installed jars were not scanned for item or Curios attribute modifiers (the shared index holds Mixin rows only). Stacking with those sources is described, not measured.
- AttributeFix: its bounds and default map were read. Whether `applyChanges` skips disabled entries was not confirmed; for max health it does not matter, because the `minecraft` namespace entries are enabled.
- PlayerRevive 2.0.31 was read for the death path only. Its `healthAfter` value comes from `.claude/refs/settings.md` (read from the jar earlier), not from this run.
- The Forge display-test effect (the red X on a client without the mod) is claimed by the template comment only.
- The vanilla `/attribute` syntax and the datapack route are Claimed or inference, not run.
- Open questions for the caller and the user: which value is wanted (the topic question names none); whether the pack should use the AttributeFix bound, the vanilla bound, or neither; whether the first-login heal and the login overwrite of admin base changes are acceptable; the side (`both` by the pack rule, or `server` as Modrinth tags it).
