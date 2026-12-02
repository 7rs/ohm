# Candidates: magic systems (fan-out stop, 2026-12-02)

Question: which magic mods, if any, to add beside Iron's Spells 'n Spellbooks 3.16.4 and Botania 456 (both installed). Step 1 only (search, listing filter, candidate list). Everything from listings is Claimed until a profiler reads the jar, except where marked Read. The Modrinth and CurseForge figures were fetched on 2026-12-02 through their APIs. The CurseForge download totals come from api.cfwidget.com.

Work directory: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems` (see Index below). Scripts: `/home/user/ohm/refs/comparisons/magic-systems/scripts/`.

## Candidates that passed the filter

Filter applied on the listing: Minecraft 1.20.1, a Forge file, no known conflict with Embeddium or Oculus (no entry in `.claude/refs/notes.md` or `.claude/refs/issues.md` names any of these mods). Forge is Claimed from the listing for Occultism, Blood Magic, Malum and Goety; Alchemistry was Read from its jar.

| Name | Slug | Kind (listing) | Modrinth | CurseForge | Repository | 1.20.1 Forge file (listing) | Required dependencies (listing; Alchemistry Read) | Status |
|---|---|---|---|---|---|---|---|---|
| Occultism | occultism | Ritual and spirit (demon) summoning, automation | https://modrinth.com/mod/occultism | https://www.curseforge.com/minecraft/mc-mods/occultism | https://github.com/klikli-dev/occultism | 1.20.1-1.158.0, 2026-06-04, loaders forge + neoforge | Curios API, SmartBrainLib, Modonomicon, GeckoLib (optional: Theurgy, JEI) | Claimed until read |
| Blood Magic | blood-magic | Blood altar, rituals, sigils; blood as the resource | https://modrinth.com/mod/blood-magic | https://www.curseforge.com/minecraft/mc-mods/blood-magic | https://github.com/WayofTime/BloodMagic | 3.3.8-50, 2026-07-26, loader forge | Patchouli | Claimed until read |
| Malum | malum | Spirit arcana (soul magic, runes, runewood) | https://modrinth.com/mod/malum | https://www.curseforge.com/minecraft/mc-mods/malum | https://github.com/SammySemicolon/Malum-Mod | 1.20.1-1.6.7, 2025-06-13, loader forge | Lodestone (lodestonelib), Curios API | Claimed until read |
| Goety | goety | Necromancy, dark rituals, minions, structures | https://modrinth.com/mod/goety | https://www.curseforge.com/minecraft/mc-mods/goety | https://github.com/Polarice3/Goety-2 | 2.5.61.1, 2026-12-01, loaders forge + neoforge | Curios API, Patchouli | Claimed until read |
| Alchemistry (boundary: a tech mod, not magic) | alchemistry | Element decomposition and recombination; its jar calls it "a tech mod, inspired by the classic Minechem" | none (searched, no 1.20.1 project) | https://www.curseforge.com/minecraft/mc-mods/alchemistry | https://github.com/smashingmods/alchemistry (from the jar's `issueTrackerURL`) | 2.3.4, 2023-09-26; jar `META-INF/mods.toml` (javafml, `[47,)`): Forge. Read. CurseForge also lists 2.3.3 (2023-07-20) for 1.20.1 | chemlib `[2.0.18,)` and alchemylib `[1.0.29,)` (mandatory, Read). Patchouli, JEI and a power mod (named in the brief) are not declared in the jar's `mods.toml` | Read: Forge confirmed; the brief's list is not confirmed |
| No mod | (none) | The current state: Iron's Spells 'n Spellbooks 3.16.4 (side both, installed) and Botania 456 (installed) | - | - | - | - | - | Baseline; see below |

Libraries of the candidates (not candidates themselves): Lodestone (`lodestonelib`, Modrinth https://modrinth.com/mod/lodestonelib, 1.20.1 Forge 1.20.1-1.6.4.1, 2025-02-20, Modrinth 1,969,355 downloads, repository https://github.com/LodestarMC/Lodestone) is required by Malum. Curios API, Patchouli, GeckoLib and playerAnimator are already installed (Curios exactly 5.14.1 and GeckoLib pinned at 4.8.4; see the records below).

## Excluded

| Name | Slug | Reason |
|---|---|---|
| Ars Nouveau | ars-nouveau | Not chosen by the user on 2026-11-24 (`.claude/refs/notes.md`, Added 2026-11-24 "Reviewed" section). Not a candidate this run. |
| Alchemistry Plus | CurseForge `alchemistry-plus` (id 1771784) | A fork of Alchemistry made by one author "for my modpack" (`big_energy`), created 2026-10-29, 1,225 CurseForge downloads, 1.20.1 files up to 2.3.4-plus.13 (2026-11-24). It must not be installed beside Alchemistry (the caller's rule); it is not profiled. |
| Lodestone Warps | modrinth `lodestone` | Not the Lodestone library. It has no 1.20.1 Forge file on Modrinth (0 of 7 versions), so it fails the filter. |
| Alchemistry on Modrinth | - | No 1.20.1 project named Alchemistry on Modrinth (the slug and a search return nothing). "Alchemistry - Redox" is a 1.12.2 fork. Modrinth is not usable here, so Alchemistry is taken from CurseForge (rule: CurseForge when Modrinth has no project). |

## Found by search, outside the brief (listing filter only, not profiled)

The user asked whether other kinds of magic exist. These match 1.20.1 Forge on the listing. They are not in the brief's candidate list, so they have no profiler yet. The main session decides whether to profile them (one more `mod-profiler` each).

| Name | Slug | Kind | Listing: 1.20.1 Forge file | Required (listing) | Modrinth downloads |
|---|---|---|---|---|---|
| Theurgy | theurgy | Alchemy-based magic (classical alchemy transmutation); same author as Occultism; Occultism lists it as an optional dependency | 1.20.1-1.31.0, 2026-11-09, forge + neoforge | GeckoLib, Modonomicon (optional: Jade, JEI) | 234,705 |
| Hex Casting | hex-casting | Programmable spellcasting (stack-based, "hexes") | 0.11.4 (beta), 2026-08-27, forge | Patchouli, Caelus API, PAUCAL, Inline | 600,164 |
| Spell Engine | spell-engine | Data-driven spell library; its descriptions say the RPG Series spell add-ons run on it | 1.10.10+1.20.1-forge, 2026-10-03, forge + neoforge | Cloth Config, Curios API, Spell Power Attributes, playerAnimator | 6,515,814 |
| Hexalia | hexalia | Witchcraft: herbalism, rituals, brewing | 1.3.8.3+1.20.1, 2026-11-25, forge | GeckoLib, Architectury (optional: Patchouli, Curios, Accessories, JEI, EMI) | 696,419 |
| Mahou Tsukai | mahou-tsukai | "Magic mod focused on special effects and spell uniqueness" | 1.20.1-v1.34.74, 2024-09-26, forge + neoforge (newest 1.20.1 build is from 2024) | none listed | 458,579 |
| Enchanted: Witchcraft | enchanted-witchcraft | Witchcraft and sorcery | 3.1.14, 2026-06-19, forge (dependencies differ by file) | not checked | 548,087 |

Ars Nouveau is also outside the brief (not chosen 2026-11-24). It has 4,125,882 Modrinth downloads and a 2026-11-30 update; it is not carried.

## Installed-jar index (built once, for every profiler)

- Metafiles read: 188 (`/home/user/ohm/mods/*.pw.toml`). Jars downloaded and read: 188 (one folder per slug, 1,036 MB). Download problems: none. Hash mismatches: none (`dl_installed.log`).
- Mixin scan (`mixin_scan.py`): 10,992 Mixin rows from 147 jars (the other 41 jars carry no Mixins). Output `installed-mixins.tsv`.
- Scripts copied from `.claude/refs/comparisons/ally-power/scripts/`: `dl_installed.py`, `mixin_scan.py`, `mixin_overlap.py` (into `.claude/refs/comparisons/magic-systems/scripts/`).

## Records checked (records-checker reported the same; read here for the constraints)

- `.claude/refs/notes.md:123`: Curios API is exactly 5.14.1 and must not be downgraded. Each candidate's Curios range must be checked against it.
- `.claude/refs/notes.md:134`: GeckoLib is pinned at 4.8.4 (`pin = true`). Occultism requires GeckoLib (listing). Check its range against the pin.
- `.claude/refs/notes.md:11`: key defaults rule (no function key except F5; R only for the reload keys; Z X C V G B Tab left Alt only for keys limited to an item, a ride or a screen).
- `.claude/refs/issues.md:196` (Botania shader issue) and `.claude/refs/issues.md:205` (worldgen and Distant Horizons unverified) apply to the candidates' worldgen and rendering checks.

## Notes for the profilers

- Occultism 1.158.0: its listed dependencies do not include Almost Unified. Almost Unified was optional in 1.157.0 (Modrinth listing). The brief said otherwise; this list is from the 1.158.0 file.
- The `AllTheLeaks` mixins that target Occultism and Blood Magic: `OccultismCapabilitiesMixin`, `MinerSpiritItemMixin`, `SoulGemItemMixin` (Occultism) and `ARCRecipeCategoryMixin` (Blood Magic, a JEI category). Read from the AllTheLeaks jar: its `IssueManager` skips a mixin whose mod is absent (log strings "will NOT be loaded as mod ... is not present"), so they apply only once Occultism or Blood Magic is installed. `SoulGemItemMixin` and `ARCRecipeCategoryMixin` also carry `@CompatibleHashes`, so they probably apply only when the target class matches the listed hashes (inference from the annotation names). Each mod's profiler should check its candidate jar's target class against that list.
- Alchemistry jar: `/tmp/claude-0/-home-user-ohm/81c5cd3b-757c-52d3-9764-69ca2f0ee76c/scratchpad/magic-systems/dl-alchemistry/alchemistry-1.20.1-2.3.4.jar` (the CurseForge file id 4770614, size 3,654,585 bytes), extracted in `.../x-alchemistry/`. Reusable by its profiler.
- Iron's Spells source: `.../src-irons/` (tag `v1.20.1-3.16.3`, the nearest tag; 3.16.4 is not tagged on the remote). The key codes and cast-source enum match the jar.

## Records: installed state

- None of the candidates is installed. The only magic-topic row in `.claude/refs/comparisons/index.md` is the content addition at line 114.

## Count

Candidates that passed the filter: 5 (Occultism, Blood Magic, Malum, Goety, Alchemistry), plus "no mod". Fan-out applies (4 or more).

Next: one mod-profiler per candidate and one for "no mod", then mod-researcher with "synth".
