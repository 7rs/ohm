# Scope: GUI resource packs

Date: 2026-12-01. Run by `mod-researcher`. The user has not approved anything; the decision stays with the user.

## Question

The user named two resource packs to add and enable at first launch: Unique Dark Refined (Modrinth `unique-dark-refined`, file `UD Refined - Lite - 1.20.1.zip`) and JavaUI (Modrinth `javaui`, file `JavaUI.zip`). Answer, from the zips themselves: what each retextures, which installed mods' GUIs go dark, what Lite drops, how the two overlap and stack, pack_format, conflicts with the installed pack, alternatives (dark and OreUI-style packs for 1.20.1, and "no pack"), and the cost.

## Market and baseline

- Market: resource packs for Minecraft 1.20.1 on Modrinth (API, category `gui`, version 1.20.1, project type `resourcepack`) and CurseForge (through the cfwidget mirror, no API key). Not a market of companies: no company dossier.
- Baseline: "no pack" and the installed resource packs (`.claude/refs/list.md`, Resource Pack; `config/defaultoptions/extra/options.txt`).
- Hard constraints: works on Minecraft 1.20.1 (the game reads `pack_format` only and the pre-1.20.2 GUI layout: `textures/gui/widgets.png`, not `textures/gui/sprites/`). Shader-pack and Forge rules do not apply to a resource pack.
- Preferences from the project: client side only; the first-launch `resourcePacks` and `incompatibleResourcePacks` keys; no pack that needs a mod that is not on Forge 1.20.1 (OptiGUI).

## Criteria (no weights, no tiers; the result is a fact table plus a conditional recommendation)

1. Function on 1.20.1: the zip's files against the 1.20.1 client jar, not the platform's version tag.
2. Coverage of the installed mods' GUIs: each pack's replaced paths against the GUI PNGs of the 182 installed jars (`data/installed_jar_gui_pngs.tsv`).
3. Side effects: core shaders, lang overrides, files shared with installed packs.
4. Maintenance: date of the newest 1.20.1 file, release rhythm, tracker.
5. Downloads: Modrinth total, tagged 1.20.1, CurseForge total.
6. Cost: size and entry count.

No criterion has only Claimed evidence for the packs in contention; the Lite/Full difference rests on the author's table (Claimed) and on reading the Lite zip (Measured by reading).

## Evidence levels

Measured (counts, dates, hashes), Measured by reading (zip contents, class strings, shader and lang files), Claimed (author statements), inference. Nothing was run in the game.

## Method

Downloads from the platform CDN into new empty directories outside the repository, hashes checked against the API; extracted with `7z x` (nothing from a zip was executed); jar contents streamed with `7z e -so` and `7z l -slt` without extraction. Scripts in `scripts/` (Bun; Python is not usable here); the layout they expect is in `coverage_report.md`.

## Previous work used

`.claude/refs/comparisons/index.md` has no GUI row. Used: `.claude/refs/notes.md` (entity pack order, Smooth Gui and Immersive UI, Quick Pack, Japanese Language Pack), `.claude/refs/issues.md`, `.claude/refs/settings.md` (`resourcePacks`, `incompatibleResourcePacks`, Simply Tooltips, Smooth Gui).
