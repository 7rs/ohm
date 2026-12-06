# Profile: Zombie Infection (`zombie-infection`)

Topic: invasion-faction. Candidate 16 of 16 in `candidates.md` (infection). Facts only: no ranking. Work folder: `/tmp/claude-0/s/567762535912/scratchpad/research/sculk-horde/zombie-infection/` (jar, shallow clone of the tag, `cand.tsv`, `overlap.md`).

Stopper: none found. The 1.0.3 Forge jar loads as far as its metadata says (`javafml`, `loaderVersion [47,)`, Minecraft `[1.20.1]`). Not run in the game.

Scope note for the owner's question: this mod is not a faction and does not spawn, spread or convert mobs. It turns a player into a zombie-type player when a zombie (or an infected player) lands a lethal hit on them. It never acts on a mob that is not a player.

## 1. Identity

- Name: Zombie Infection. Slug: `zombie-infection`. Kind: mod (Forge 1.20.1, mod id `zombie_infection`). Measured by reading (`mods.toml`).
- Modrinth: https://modrinth.com/mod/zombie-infection (Measured: API, project id `1Pu0kUBv`, team `QHcGRifT`, status `approved`).
- CurseForge: https://www.curseforge.com/minecraft/mc-mods/zombiemode (project id 1117998, Measured: cfwidget). Correction: `candidates.md` gives https://www.curseforge.com/minecraft/mc-mods/zombie-infection (id 227518). That is a different, older mod by another author (1.7.10 and 1.8 files only, 2015). Its numbers (228,028 downloads) are not this mod's and are not used here. The jar's `displayURL` (`mods.toml`) points to `zombiemode`, which is this mod.
- Repository: https://github.com/Spiderman31807/Zombie-Infection (Modrinth `source_url`, the jar's author is `Spiderman31807`). The repository holds an MCreator export (`zombie_infection.mcreator`, `elements/`), and no README.
- Official site: none found (Claimed: none in the Modrinth project). Wiki: the GitHub Wiki link on Modrinth (`wiki_url`, https://github.com/Spiderman31807/Zombie-Infection/wiki); not read.
- Licence: Modrinth GPL-3.0-or-later; the repository `LICENSE` is GPL v3; `mods.toml` says LGPLv3. The files disagree (Measured by reading).

## 2. Release

- Newest 1.20.1 Forge file (Modrinth, the only 1.20.1 Forge versions are 1.0.3 and 1.0.1):
  - Version 1.0.3, release type `release`, file `zombie_infection-1.0.3-forge-1.20.1.jar`, 54,262 bytes.
  - Date: 2025-07-05T08:23:44Z (Modrinth). CurseForge upload of "Forge V1.0.3": 2025-06-24 (cfwidget).
  - SHA-1 `7f110b81a45bfb2435a397664da8d9be870a3bf2` (Measured: the downloaded file hashes to the API value).
  - Previous: 1.0.1, 2024-10-10, `zombie_mode-1.0.1-forge-1.20.1.jar`.
- Loader and range from the jar (Measured by reading `META-INF/mods.toml`): `modLoader="javafml"`, `loaderVersion="[47,)"`, dependency `minecraft` `[1.20.1]`, mandatory, `side="BOTH"`. The pack's Forge 47.4.28 is in range. `pack.mcmeta` `pack_format` 15.
- The jar loads on Forge 1.20.1 as far as the metadata and the mixin config say (Measured by reading). Not run.

## 3. Downloads and future

- Downloads: Modrinth 19,117 total (API, 2026-12-06), 18 followers. CurseForge `zombiemode` 28,642 total, 0 this month (cfwidget, 2026-12-06). CurseForge 1.0.3 file: 13,355 downloads (cfwidget). Modrinth 1.0.1 file is not counted.
- Last release: 1.0.3, 2025-07-05 (Modrinth). No release since 2025-07 on either site: about 17 months at 2026-12-06.
- Last commit: 2026-05-27 "Add files via upload" (repository default branch; the tag `V1.0.3-Forge-1.20.1` points to the same commit `57b98fb`). Measured (git). The commit is an upload, not a code change to the mod's logic (inference from the message).
- Open issues: 9 open, 0 closed shown (Claimed: WebFetch of the issue list, 2026-12-06; `gh api` on this repository returned 403, "GitHub access to this repository is not enabled for this session"). Recent: #2 "[CRASH] separate ISSUE" (2026-08-04, a crash with `IncompatibleClassChangeError` on `Player.setInfection`, "Suspected Mod: Zombie Infection 1.0.3", no reply). #1 "needs some more spice" (2026-08-03). #9 "MCreator files are empty" (2025-12-27). #8 "Few ideas for the mod." (2025-12-25). #7 crash on player death, `NoSuchMethodError zombieinfection.Infectable.m_21233_()` (2025-11-18; the reporter's list has Sinytra Connector; the author says the cause is unconfirmed). #6 (2025-10-07). #5, #4, #3 (see section 8).
- Direction (Claimed): the Modrinth description says "Some features from the older version have not been added yet, some have been modified" and that the code was rebuilt for multiplayer (1.0.3). The author's own words in #3 and #5 are the only roadmap statements read. No roadmap file in the repository.

## 4. Function

- Category: game mechanics, plus mobs (Modrinth `categories` `game-mechanics`, `additional_categories` `mobs`).
- What it does (Measured by reading the source at tag `V1.0.3-Forge-1.20.1`, matching the jar):
  - The victim is always a `Player`. `PlayerMixin` (on `net.minecraft.world.entity.player.Player`) implements `Infectable`, and `Infectable` is implemented by no other class.
  - The attacker is an `Infector`: a Zombie (`ZombieMixin` on `Zombie`, which covers Zombie, Husk and Drowned) or a player who is already infected (`PlayerMixin` implements `Infector` too). A non-infected player has type `None` and cannot infect.
  - `Events.attacked` (`LivingHurtEvent`): if the victim is `Infectable`, its health is at or below the damage, the attacker is a `LivingEntity` with an empty main hand and `Infector`, and `infect(...)` succeeds, the hit is cancelled. The victim gets `setHealth(maxHealth)` and the infection type. Vanilla damage is not dealt.
  - Infection type: Zombie gives `Default` (the Zombie look), Husk gives `Husk` (hunger effect on hits, not burnt by the sun), Drowned gives `Drowned`. Infected players turn into a zombie model (client render) and burn in sunlight (`dayBurning`) unless a helmet is worn (`aiStep`).
  - Drowning: an infected player under water for 600 ticks becomes `Drowned` (`convertsInWater`, `doUnderWaterConversion`). Cure: a golden apple, while Weakness is active, starts a conversion of 3,600 to 6,000 ticks. Finishing it sets the type to `None`, with Confusion for 200 ticks and the advancement `cure_zombie_villager`. Iron bars and beds within 4 blocks speed the cure (`getConversionProgress`, a 1 % chance per tick to scan a 9x9x9 area).
  - Zombies do not attack an infected player: `ZombieMixin.isAlliedTo` returns true for an `Infectable` that is infected (read). Whether vanilla target goals use `isAlliedTo` was not read (vanilla source not available).
  - Infected players have their base attributes set to Zombie values (`Infectable.handleAttributes`): every attribute that both supplier have is overwritten with `Zombie.createAttributes()` values (movement speed divided by 4), plus knockback resistance, and a 1 in 20 chance of a "Leader zombie bonus" max-health multiplier. A cure or a new type writes the vanilla `Player.createAttributes()` values back. Base values, so attribute modifiers of other mods stay (Measured by reading; not tested).
  - Command: `/infection set <none|Default|Husk|Drowned> [player]`, needs op level 2 (`InfectCommand`). This is the only way to set or clear an infection without a zombie.
  - Save data: `ZombieVariant`, `InWaterTime`, `DrownedConversionTime`, `ConversionTime`, `ConversionPlayer` are written for infected players only.
- Mob effects on owned mobs (the owner's question), Measured by reading:
  - Only `Player` implements `Infectable`. `ZombieMixin` implements `Infector` only. A TamableAnimal, a Touhou Little Maid, a Doggy Talents dog, an Ice and Fire dragon or hippogryph, a Guard Villagers guard or a villager is never the victim of `Events.attacked`, so it is never infected, converted or deleted by this mod.
  - The mod does not replace an entity. It has no `convertTo`, no entity spawn and no `EntityType.create` except the commented-out reinforcement code in `PlayerMixin` (disabled, `/* */`).
  - The owner check and the config switch the owner asked about do not exist as a question here: nothing in the mod ever touches an owned mob.
- Where the description and the source disagree:
  - The description says "when a final blow that'll kill the player is dealt by a Zombie". The source also needs an empty main hand on the attacker (`attacker.getMainHandItem().isEmpty()`). A zombie holding an item in its main hand does not infect.
  - The description says "Zombies will not attack infected players". The source sets `isAlliedTo`, which does not stop an attack that was already started. Issue #4 reports zombies that keep attacking an infected player (2024, see section 8). Inference: a target chosen before the infection stays until it is cleared; `clearZombieAttackers` clears targets only within 32 blocks at the moment of infection.
  - The description says "as a Zombie ... burn in the day". The source sets `dayBurning` true for Default and false for Husk; the description is correct.
- What it cannot do (from the source): no block changes, no chunk loading, no spreading by itself (no ambient or timed infection), no spawns, no configuration file (see the Config row below), no key bindings.
- Config: none. No `ForgeConfigSpec` or `ModConfig` reference in the jar (grep of all classes: no match; Measured by reading). The issue #4 reporter's guess that "the config does not generate" does not apply to this mod.
- Start of spread: it needs a lethal hit on a player with an empty main hand by a zombie-type mob (any zombie in the world, including Zombie Awareness hordes and vanilla spawns), or by an infected player. No player action is needed to start it, only being hit by a zombie.

## 5. Defaults

- Settings: none to set. No config file ships, no key bindings are registered (`KeyMapping` grep of the source: no match). The mod's behaviour is always on once installed (Measured by reading).
- Main feature (infection by zombie hit) is on by default (no switch exists).
- Default key bindings: none. The key rule in `.claude/refs/notes.md` does not apply.
- Forced values: the player's infection type is saved in the player's data, not in a config.

## 6. Dependencies and side

- Required mods: none beyond Minecraft `[1.20.1]` (Measured by reading `mods.toml`). Nothing to install.
- Installed and in range: Minecraft 1.20.1 (pack) and Forge 47.4.28 (in `[47,)`).
- Side: both. `mods.toml` has no `clientSideOnly`. Modrinth: client `required`, server `required`. The client-only parts (renderers, `RenderPlayerEvent`, `RenderArmEvent`) are guarded by `@OnlyIn(Dist.CLIENT)` (Measured by reading). The server side of this mod runs the infection, so `side = "both"` is the right value.
- Metafile: not added. Would be `side = "both"` (the Modrinth value, and the jar says `BOTH`).
- Nested jars: none in the 1.0.3 jar (Measured: 33 files, no nested `.jar`, no `META-INF/jarjar`).

## 7. Conflicts with the installed mods

- Mods with the same function: none installed. Clanging Howl (installed) infects mobs (its `isHoDConvert` and related checks test `Animal`, per the owner's report), which is a different target and a different effect. Installed infection-named jars: none (installed folder names with `zomb|infect|horde|undead|plague|corrupt`: `tacz-sound-attracts-zombies`, `zombie-awareness` only, both not infection).
- Interplay (inference, not run):
  - Zombie Awareness (wandering hordes on): its zombies will not attack an infected player, because of `isAlliedTo`. Infected players are safe from the hordes, and the hordes keep hitting others.
  - Guard Villagers and Simple Enemy: no link. Guards and enemy units are not `Player`s.
  - Touhou Little Maid, Doggy Talents, Ice and Fire CE, Superb Warfare, TaCZ: no link (no owned-mob code path in this mod, section 4).
  - Vanilla Backport (installed, `both`): it has a `ModifyReturnValue` on `Player.createAttributes` (the supplier that `Infectable.handleAttributes` reads), a `ModifyArg` on `Zombie.addBehaviourGoals` and `populateDefaultEquipmentSlots` (Zombie equipment, which can decide if the zombie's main hand is empty). Not tested. Inference: it could change the attributes infected players get, and which zombies can infect.
  - Deeper and Darker (installed): no shared target with this mod (its only hook is `ItemStack.getTooltipLines`). No sculk content in this mod.
  - Iron's Spells, Better Combat, ParCool, Create Steam 'n' Rails, TenshiLib, Healing Pretty Good, playerAnimator: share the `Player` `tick`, `addAdditionalSaveData`, `readAdditionalSaveData`, `aiStep`, `getStandingEyeHeight` or `getDimensions` method with this mod (table below). Not hard conflicts; not tested together.
- Mixin scan (Measured by reading the jar, `mixin_scan.py`, then `mixin_overlap.py` against `installed-mixins.tsv`):
  - Rows of this jar: 22 (mixin configs `mixins.zombie_infection.json`, package `zombieinfection.mixins`, `required: true`). Targets: `Player` (14 injects), `Zombie` (class only), `ItemStack` (class only).
  - Installed index: 11,278 rows from 151 jars that have Mixin rows, out of 196 jars installed (`installed/`; 151 is the number of jars in `installed-mixins.tsv`, the rest have no Mixin rows).
  - Hard conflicts (same `@Redirect` or `@ModifyConstant` call, or `@Overwrite` on a hooked method): 0 of 151 jars.
  - Shared methods (not hard), 19 pairs: `Player.readAdditionalSaveData` (healing-pretty-good, parcool), `Player.addAdditionalSaveData` (healing-pretty-good, parcool), `Player.aiStep` (create, `ModifyExpressionValue`), `Player.getStandingEyeHeight` (create-steam-n-rails), `Player.getDimensions` (create-steam-n-rails), `Player.tick` (better-combat, create-steam-n-rails, healing-pretty-good, playeranimator, tenshilib, vanillabackport).
  - Limits of the scan: it does not see the non-annotated methods of the candidate's mixins (`ZombieMixin.isAlliedTo`, `PlayerMixin` helper methods, and `ItemStackMixin.getFoodProperties(LivingEntity)`, which has no annotation). The candidate's `ItemStackMixin` is listed in the config but does not inject (it has no annotation), so it may fail to merge at load if `ItemStack` already has `getFoodProperties(LivingEntity)` (inference: Forge's `ItemStack` was not read). The scan compares names as written: the candidate's `Player` hooks use Mojmap names in part and SRG in part; the SRG-named hooks (for example `m_7378_`) were not matched to Mojmap rows.
  - Stray classes: the jar also holds `zombieinfection/mixin/PlayerMixin.class` (singular package) that is not in the config, so it is not applied (inference).
- Overlap with Deeper and Darker and Vanilla Backport: see above.

## 8. Issues

Negative points from the tracker (open: all 9 open). Cited as issue numbers at `https://github.com/Spiderman31807/Zombie-Infection/issues/<n>`. Read through WebFetch (Claimed: the content of the issue pages).

- Compatibility:
  - #3 "Compatibility with the hordes mod" (opened 2024-10-23, open, 10 comments). The Hordes' infection turns the player into an AI-controlled Hordes zombie, and Hordes zombies attack the player. The author found The Hordes' `infectPlayers` option (default true) and says the mod does not check renderer support. No fix confirmed. The Hordes is not installed (not in the pack).
  - #7 "Crash on player death, NoSuchMethodError `zombieinfection.Infectable.m_21233_()`" (2025-11-18, open). Minecraft 1.20.1, Forge 47.4.10, server. The author suggests other mixins may interfere with the mod's `Infectable` on `Player`. Cause unconfirmed. The reporter's list includes Sinytra Connector (not installed here).
  - #2 "[CRASH] separate ISSUE" (2026-08-04, open): `IncompatibleClassChangeError` (must be Methodref constant) on `Player.setInfection`, suspected mod `Zombie Infection 1.0.3`. No author reply. Cause unconfirmed. The pack's Mixin rows are the same class as this (`Player`), so this is the one crash report on the same method that the pack would touch. Not reproduced.
- Conflicting: #5 "other entity will kill ... after zombification" (2025-03-08, open, 2 comments). Skeletons and creepers attack an infected player. The author says it is intended ("per the mod description"). The author calls it intended (his words, not a code change), so it is open in the tracker but not a bug by his account.
- Bugs: #4 "BUG: Zombies attack me" (2024-10-23, open, 12 comments): zombies keep attacking an infected player, most often when the player hit a zombie before the infection. Author (Nikitaf93) guesses a missing config; the mod has no config (section 4). No fix. #6 (2025-10-07): "game is desoty befer zombified and texture pack of remodel zombie working?" (not read in full). #9 (2025-12-27): the MCreator files were empty (the repository now has them, the commit of 2026-05-27).
- Heavy: none reported. Read: no per-tick scans of the world except the rare cure scan (section 9).
- Complicated: #8 "Few ideas for the mod." and #1 "needs some more spice" (ideas, not bugs).
- Game balance: infected players are immune to zombie targeting and fight with zombie stats (section 4). No balance issue reported.
- Owned mobs: no issue mentions tamed animals, pets, villagers or conversion of owned mobs (WebFetch of the list, read on 2026-12-06).

## 9. Checks

`Func ✓ | Future ✓ | DL ✓ (MR+CF: CurseForge is the `zombiemode` project, not the slug `zombie-infection` in candidates.md) | Build ~ (jar metadata and Mixin config read; not run; SRG names not checked against the Minecraft jar; `ItemStackMixin` merge not checked) | Conf ✓ (1 jar against 151 installed jars with Mixin rows, out of 196 installed; 0 hard conflicts)`

Server cost (Measured by reading the source, not measured in a game):
- Every tick, for every player: `PlayerMixin.tick` checks `isConverting()` and `convertsInWater()` (entity data read). Cheap.
- Infected players only: `aiStep` sun test (`isSunBurnTick`, with `canSeeSky`), `getConversionProgress` (a 9x9x9 block scan with a 1 % chance per tick while curing).
- Infection event only: `handleAttributes` (every attribute, once) and `clearZombieAttackers` (entities of class `Zombie` in a 32-block box).
- Synced data: three entity-data fields are defined on every `Player` (`ZombieVariant`, `Curing`, `Drowning`). Network cost: only when they change.
- No entity count change, no spawner, no chunk loading, no block changes. The mod registers a `SimpleChannel` with no message type in use (`addNetworkMessage` is never called, and nothing calls `PACKET_HANDLER.send`; Measured by reading). The cure uses vanilla entity event 16. TPS reports: none in the tracker (Claimed).

## 10. Not checked

- Not run: no game, no server, no crash test.
- The SRG method names in the refmap (`m_7378_`, `m_8107_`, `m_264410_` and the others) were not checked against the 1.20.1 Minecraft jar, which is not available here. A wrong name would stop the game at load (the mixins are `required: true`).
- Whether vanilla target goals use `isAlliedTo`, and what the Vanilla Backport `Player.createAttributes` and `Zombie.populateDefaultEquipmentSlots` hooks do to infection: not read.
- `ItemStackMixin` (non-annotated `getFoodProperties(LivingEntity)`) against Forge's `ItemStack`: not checked.
- GitHub: `gh api` returned 403 for this repository ("GitHub access to this repository is not enabled for this session"), so the issue list and bodies come from WebFetch of the public pages. Comment counts other than the ones shown were not read.
- The CurseForge page of the same name (`zombie-infection`, id 227518) is a different mod; its numbers are not used.
- The GitHub wiki (from Modrinth) was not read.
- Issue #6 and #1 were not read in full.
- The mod's own mixin hooks on Zombie and Player in combination with Zombie Awareness and Guard Villagers were not run.
- Downloads are the counts at 2026-12-06 (Modrinth and cfwidget).
