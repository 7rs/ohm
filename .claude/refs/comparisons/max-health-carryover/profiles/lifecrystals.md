# Profile: MrBlob37's Life Crystals (lifecrystals)

Topic: max-health-carryover (ohm, Minecraft 1.20.1, Forge 47.4.28). Facts only, no ranking. Work dir: `/tmp/claude-0/s/202399889098/scratchpad/max-health-carryover/lifecrystals/` (jar in `jar/`, extracted classes in `x/`, Mixin scan in `cand.tsv` and `overlap.md`). No stopper: the jar loads on Forge 1.20.1 by its `mods.toml` (not run in a game).

## 1. Identity

- Name: MrBlob37's Life Crystals (`mods.toml` displayName "MrBlob's Life Crystals"; modId `life_crystals`). Measured by reading the jar.
- Slug: `lifecrystals` (Modrinth project id `um5NXrjh`).
- Kind: mod (Forge, MCreator-generated code).
- Modrinth: https://modrinth.com/mod/lifecrystals
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/life-crystals (the CurseForge slug `life-crystals` is this mod; the Fabric Modrinth "Life Crystals" by Minigeee is a different project and is not this one). Claimed (candidates note, WebFetch).
- Repository: https://github.com/MrBlob37/MrBlob37-s-Life-Crystals. The default branch holds one tracked file (`README.md`), so the repository has no source. Measured (shallow clone, `git ls-files` = 1). The tag `2.2.0` does not exist there. The source is the jar only.
- Official site: none. `mods.toml` `displayURL` is https://mcreator.net (the tool the mod was made with), not the mod's site. Measured by reading.
- Wiki: none (Modrinth `wiki_url` null). Measured (API).
- License: CC-BY-4.0 (Modrinth API, `license.id`). Claimed. `mods.toml` says "Creative Commons 4.0".

## 2. Release

- Newest 1.20.1 Forge file: version 2.2.0, file `life_crystals-2.2.0-forge-1.20.1.jar`, published 2026-06-29T12:57:54Z, release type `release`, size 1,093,653 bytes. Measured (Modrinth version API).
- Hash of the downloaded jar, matches the Modrinth file record: sha1 `4253a01fbd159b24c5fbcc430331434f8b0bae6d`; sha512 `88fe3ea4abfcdf1751a8c7f5bff3fc6e6873e8715efef603d11a203e94345cf6c13b340e2b4bfcf9ea3bd4cd5ddf3c12c2a10f3f16557eaeac2bc0055a0bf70e`. Measured (hashed the download).
- `mods.toml` (Measured by reading the jar): `modLoader="javafml"`, `loaderVersion="[47,)"`, `modId="life_crystals"`, `version="2.2.0"`, dependency `minecraft` `versionRange="[1.20.1]"`, `mandatory=true`, `side="BOTH"`. No other `[[dependencies]]`.
- `pack.mcmeta` `pack_format` 15. Measured.
- Loader and Minecraft range: Forge, 1.20.1 only. The Modrinth project lists `forge` and `neoforge` and 6 game versions, but the 2.2.0 Forge 1.20.1 file is the only one used here. Claimed (API).
- Earlier Forge 1.20.1 files on Modrinth: 21 versions in the API list filtered to Forge and 1.20.1, from 0.1.0 to 2.2.0. The previous one, 2.0.0, is dated 2025-12-05. Measured (API).
- Bundled library: `META-INF/jarjar/mixinextras-forge-0.5.0.jar` (jar-in-jar, range `[0.5.0,)`), listed in `META-INF/jarjar/metadata.json`. Measured by reading. No installed jar bundles a `mixinextras` entry by name (grep over `installed/*.jar`: 0). Measured. The effect of this nested copy on the Forge loader is Not checked.

## 3. Downloads and future

- Modrinth downloads: 2,556 for the project; 230 for the 2.2.0 Forge file. Date counted: 2026-12-06 (Modrinth API, read in this run). Measured.
- CurseForge downloads: 74,982 (page title "MrBlob37's Life Crystals"). Claimed (WebFetch of the CurseForge page, from `candidates.md`; the date of that count is not recorded there).
- Last release: 2.2.0, 2026-06-29. Measured (Modrinth API).
- Last commit (default branch): `58ad3b31bcc072c1b22d78103f552600449db60f`, 2026-06-29T15:46:11+03:00, "Updated README.md again". Measured (shallow clone). The GitHub API is blocked for this session (403), so the commit date comes from the clone.
- Issues: the GitHub issues page shows 0 open and no closed issues (WebFetch, 2026-12-06). Claimed. The Modrinth `issues_url` is the same GitHub page.
- Direction stated by the author: none in the repository. The 2.2.0 changelog (Modrinth) lists balance changes and a reset command. Claimed.
- Author: MrBlob37 (Modrinth team `xVoKYhl7`). The description says "This is my first minecraft mod" (Modrinth body). Claimed.

## 4. Function

- Purpose (Claimed, listing and Modrinth body): "Mod which adds ability to gain more health." Adds a set of life-crystal items and hearts, each giving permanent extra max health.
- What the jar does (Measured by reading the bytecode of `procedures/*`, `network/LifeCrystalsModVariables*`, `init/*`; no decompiler in this run, so javap disassembly):
  - Stores a per-player value `CurrentMaxHealth` (a double, initial 20.0) and a set of "used" flags (one per crystal type) in a player capability `life_crystals:player_variables` (`LifeCrystalsModVariables$PlayerVariables`), attached through `AttachCapabilitiesEvent`.
  - On use of a crystal (`HealthAdditionProcedureProcedure`, called by each `*RightclickedProcedure`): sets `CurrentMaxHealth` to the attribute base (or 0) plus 2.0, then writes `Attributes.MAX_HEALTH` base from `CurrentMaxHealth` through `AttributeInstance.setBaseValue`. So each use adds 2 HP through the base value. Measured by reading.
  - On `PlayerRespawnEvent` (`PlayerRespawnsProcedure.onPlayerRespawned`, `@SubscribeEvent`, every respawn, the class has no `isEndConquered` or `isWasDeath` check): with the config `PUNISHMENTFORDEATH` not equal to 1 (default 0.0), it writes `MAX_HEALTH` base = `CurrentMaxHealth`, then gives `MobEffects.DAMAGE_RESISTANCE` with duration 2 and amplifier 99 (`new MobEffectInstance(effect, 2, 99)`, read from the constant pool: `iconst_2`, `bipush 99`). With `PUNISHMENTFORDEATH` = 1 it removes one random crystal flag (a branch exists in the bytecode). Measured by reading; the duration and amplifier order is inference from the constructor signature.
  - On `PlayerLoggedInEvent`: `PlayerJoinsProcedure` gives the Book of Life on the first join when `GIVEBOOKOFLIFEONJOIN` is true, and sets `PlayerJoinedFirstTime`. No `MAX_HEALTH` write there. Measured by reading (no `setBaseValue` in the class).
  - On `PlayerEvent.Clone` (`LifeCrystalsModVariables$EventBusVariableHandlers.clonePlayer`): copies every field of the old `PlayerVariables` to the new one (`CurrentMaxHealth`, all the `*Used` flags, `AmountOfEternalHeartsUsed`, `XPHeartAcquired`, `HeartToRemoveOnDeath`) BEFORE the check `isWasDeath()`. The check (offset 209 of `lambda$clonePlayer$8`, `ifne`) guards only `PlayerOpenedBookOfLife`. So the copy runs on death AND on `wasDeath == false` (End exit). Measured by reading.
  - It does not copy the attribute itself: no `getAttributes`, `assignValues` or `restoreFrom` call on the Clone path. Only `MAX_HEALTH` base is written, by `setBaseValue`; no `AttributeModifier` is used. Measured by reading.
  - Command `ResetMaxHpProcedureProcedure` (command `ResetMaxHpCommand`): sets `MAX_HEALTH` base back and resets the flags. Changelog 2.2.0 says it resets any player's health. Measured (code), the command's exact syntax not read.
  - Client: `BookOfLifeGUIScreen`, a custom menu, and packets (`SimpleChannel`, `SavedDataSyncMessage`, `PlayerVariablesSyncMessage`). The capability is synced to the client. Measured by class names and channel registration.
- What it does not do: it does not read, write or know the data of Heart Crystals, Healing Pretty Good or any other mod. No key bindings (see 5). No world-level heart counter except `WorldVariables`/`MapVariables` (sync only).
- Description against source: the listing says "adds ability to gain more health" (agrees). The 2.2.0 changelog says "Added a config to lose 1 random life crystal on death (DOES NOT WORK ON FORGE)". The bytecode has the branch for `PUNISHMENTFORDEATH` = 1 (Measured by reading), so the author says it does not work on Forge but the code exists. Not run, so whether it works is unknown.
- Category (Claimed, Modrinth categories): adventure, magic.

## 5. Defaults

- Server config `LifeCrystalServer.toml` (type SERVER, Measured by `LifeCrystalsModConfigs`), defaults read from `ServerConfiguration.<clinit>`:
  - `GIVEBOOKOFLIFEONJOIN` = true (Book of Life on the first join).
  - `THUNDERSHARDSOBTAINABLE` = true.
  - `HEARTOFXPOBTAINABLE` = true; `XPREQUIREMENT` = 64.0 (levels).
  - `HEARTOFSOULSOBTAINABLE` = true; `INVERTEDHEARTOBTAINABLE` = true.
  - `PUNISHMENTFORDEATH` = 0.0 (no punishment; 1 = lose one random crystal; 2 = lose all crystal effects).
  - `SHOWTOTEMLIKEANIMATION` = true; `SHOWUSAGEEFFECTS` = true.
  - Other values in the spec read only partly.
- Common config `LifeCrystalCommon.toml` (type COMMON, Measured by `LifeCrystalsModConfigs`). It holds one `*ENABLED` boolean per crystal type (for example `LIFECRYSTALENABLED`, `ENDHEARTENABLED`, about 20 keys). Their default values are Not checked (the `<clinit>` was not read for each key).
- Main feature on by default: the crystals are usable by default in the jar (the `*ENABLED` defaults not read; the server defaults above are on). Partly checked.
- Key bindings: none. No class references `KeyMapping` (Measured, grep of the jar). So nothing to bind under the key rule in `.claude/refs/notes.md`.
- Mod-written files: `LifeCrystalServer.toml` is a SERVER config, so it lives in the world's `serverconfig/` (name `LifeCrystalServer.toml`, not `life_crystals-server.toml`), and the Forge default for a new world is `defaultconfigs/LifeCrystalServer.toml`. Measured by reading the config name. `LifeCrystalCommon.toml` goes under `config/` if a pack wants a fixed value. Not applied anywhere (this is a profile).

## 6. Dependencies and side

- Required mods: only `minecraft` (`[1.20.1]`). No library mod is required. The bundled mixinextras is not a dependency declaration. Measured.
- Installed? Not applicable (Minecraft). In range: yes (1.20.1).
- Side: both. `mods.toml` has no `side` for the mod itself, and the mod registers client screens and packets. Modrinth `client_side` = required, `server_side` = required, `environment` = client_and_server. Measured (jar) and Claimed (Modrinth). The server needs it too (the crystal effects and the capability run on the server).
- Mixins: none. The jar has no `*.mixins.json` and no class references `org/spongepowered`. Measured (zip listing and grep over the extracted `.class` files). The mixinextras jar is only a nested library.

## 7. Conflicts with the installed mods

- Same function among installed mods: Heart Crystals (`heart-crystals`) and Healing Pretty Good (`healing-pretty-good`) are installed and give permanent hearts. This mod is a third heart source with the same effect (max-health base). Facts, not a ranking.
- Base-value writers: this mod writes `MAX_HEALTH` base on every respawn (`PlayerRespawnsProcedure`) and on each crystal use (`HealthAdditionProcedure`). `.claude/refs/notes.md:372` and `:384` say there must not be two base-value writers beside Heart Crystals. This mod is a second writer, from its own field `CurrentMaxHealth` (default 20.0), not from the Heart Crystals data. Measured by reading. Whether the two conflict in order is inference: the order of the two `PlayerRespawnEvent` handlers is not known, and the one that runs last sets the base.
- Clone and End exit (the question): on `wasDeath == false` the mod copies `CurrentMaxHealth` (Measured by reading, `lambda$clonePlayer$8`). Its respawn handler then writes base from that field. So for its OWN hearts, the End-exit carry-over is handled, if Forge fires `PlayerRespawnEvent` on the End exit (Forge `PlayerEvent.Clone` javadoc, read from source: "Either caused by death, or by traveling from the End to the overworld"; the respawn firing on that path is inference, not read in Forge's `PlayerList`).
- Would it restore the installed Heart Crystals or Healing Pretty Good hearts after an End exit? No. It reads and writes only its own `CurrentMaxHealth`; it does not read their saved data (Heart Crystals keeps data keyed by name in the overworld, Healing Pretty Good keeps modifiers and two counters on the player). With them installed, its respawn write sets the base to its own value, which can overwrite their base; this is a conflict, not a carry-over for them. Inference from the write, order not checked.
- Mixin hard-conflict scan: this jar has 0 Mixin rows (`cand.tsv` has only the header). `overlap.md` reports no overlap. Installed index: 195 jars read (`installed-mixins.tsv`, 11,274 rows from 151 jars with Mixins). Hard conflicts: 0 (count) and none. The scan finds no Mixin, so it cannot see the event-based overlap above.
- Attribute copy mods: AttributeFix 21.0.5 has no Clone code (candidates note). This mod writes base only, no modifiers, so it does not interact with the Forge `AttributeModifier` path. Measured by the candidates note; the interaction is inference.
- PlayerRevive (hardcore revive flow, installed): references none of the clone or respawn events (candidates note, clone scan). The hardcore flow is not read. The interaction is Not checked. The mod's own `PUNISHMENTFORDEATH` default (0) means no loss on death; no code in the jar reads the hardcore flag (grep for `hardcore` hits only text procedures, Measured by grep, not read in full).
- Options the installed mods already ship: none checked for this mod (not in the pack's `config/` yet). `.claude/refs/settings.md` is not read for this profile (not needed for the facts).
- Curios and Terramity: not read for this mod (the question's open item `.claude/refs/notes.md:376` is about them, not about this jar).

## 8. Issues

- Compatibility / conflicting: the base-value writes against the installed heart mods (section 7). Inference from the code, not run.
- Bugs: the author's changelog says the death-loss config "DOES NOT WORK ON FORGE" (2.2.0, Modrinth). Claimed. The branch exists in the bytecode (Measured). Not run.
- Bugs / world safety: the Modrinth description says version 2.0 is NOT compatible with lower versions and "might corrupt the world". Claimed (the 2.0.0 warning; the 2.2.0 file is later).
- Issue tracker: 0 open issues on GitHub (WebFetch 2026-12-06). Claimed.
- Heavy: none reported. Not measured.
- Complicated: none reported; the number of item classes (33 in `net/mcreator/lifecrystals/item/`) is Measured by the jar listing.
- Game balance: the 2.2.0 changelog changes the drop rates (overworld heart more common, nether and end hearts twice as common, golden crystal rarer). Claimed; a balance change, not a negative in the tracker.
- No issue cites a respawn, End exit or clone problem (the tracker has 0 open issues). Claimed.

## 9. Checks

`Func` ~ (jar bytecode read for the clone, respawn, use, join and config paths with javap; no decompiler and no run; the End exit respawn firing is inference), `Future` ~ (last release and commit read; direction not stated; no source in the repository), `DL` MR+CF (Modrinth 2,556 and file 230 read today; CurseForge 74,982 Claimed, its count date unknown), `Build` ✓ (jar hashed, `mods.toml` and `pack.mcmeta` read, Forge 1.20.1 range and loader, no dependency besides Minecraft), `Conf` ✓ 195 installed jars indexed, 151 with Mixins, 0 rows from this jar, 0 hard conflicts.

## 10. Not checked

- Runtime: nothing was run. The End-exit behaviour, the order of the respawn handlers, and the base result with Heart Crystals or Healing Pretty Good are read from the code, not observed.
- Whether Forge 47.4.28 fires `PlayerRespawnEvent` on the End exit. The Forge `Clone` javadoc was read, the `PlayerList.respawn` source was not.
- Decompiled source: no decompiler on this machine, only `javap -c`. Some branches (the full `PlayerRespawnsProcedure.execute` and the per-item `HealthAdditionProcedure` amounts) were read partly.
- Default values of the ~20 COMMON `*ENABLED` keys (the `<clinit>` of `CommonConfiguration` was not read per key).
- The mixinextras 0.5.0 nested copy and its effect on the Forge loader: not checked.
- The repository source: none public (one `README.md`); the GitHub API is blocked for this session (`gh api` returned 403 for the repository, with the message that repository access is not enabled).
- CurseForge file list and the date of the CurseForge download count: not read (the page was read through WebFetch earlier).
- PlayerRevive's hardcore flow, Curios, Terramity: not read.
- Options of the installed Heart Crystals and Healing Pretty Good (their own respawn code): not re-read in this profile (the records and the clone scan are the source).
