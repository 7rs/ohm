# Sources

Round 1 (2026-12-01). One item per query; no comparison queries.

## Modrinth API (`api.modrinth.com/v2`)

- `project/unique-dark-refined`, `project/unique-dark-refined/version`, `project/javaui`, `project/javaui/version`: page text, 1.20.1 and 26.x version lists, changelogs, downloads, tracker URLs. Pages: https://modrinth.com/resourcepack/unique-dark-refined, https://modrinth.com/resourcepack/javaui
- `project/unique-dark`, `project/unique-dark/version?game_versions=["1.20.1"]`: the sibling pack (page text: mod support list of 80 mods, Lite versus Full table).
- `search` (project type `resourcepack`, version 1.20.1) with the terms: dark ui, dark gui, dark mode, dark vanilla, dark inventory, oreui, bedrock ui, dark theme, dark menu, dark modded; and per-mod terms (jei dark, curios dark, jade dark, mekanism, botania, emi, applied energistics, touhou little maid, tacz, iron's spellbooks) with the `gui` category.
- `project/<slug>` and `project/<slug>/version?game_versions=["1.20.1"]` for the 29 candidates in `products.csv`; zips downloaded for all of them (hashes match the API).
- `project/optigui` and its Forge 1.20.1 versions (0): OptiGUI has Fabric and Quilt builds only.

## CurseForge (through https://api.cfwidget.com/minecraft/texture-packs/<slug>, a mirror; the CurseForge site answers 403 to scripts)

Found: unique-dark-refined, unique-dark, default-dark-mode, default-dark-mode-expansion, mandalas-gui-dark-mode, gui-revision-dark, dark-coffee-gui, recolourful-containers-gui-hud-dark, night-ui, oreui-recreation, unique-dark-vanilla, plain-dark. Not found by guessed slug: dark-smooth-gui, colourful-containers-dark-mode-gui, reimagined-gui-dark. CurseForge holds the same newest 1.20.1 file as Modrinth for Unique Dark Refined (v1.9, 2025-11-04, 5,769,714 bytes), Unique Dark (v2.10, 2026-11-13) and Default Dark Mode (2023.7.0, 2023-07-09).

## Other

- Author's issue tracker https://github.com/AmongstReality/Unique-Dark-Refined-Issues (through `gh api`): see `gh_issues.md`.
- Patreon https://www.patreon.com/c/AmongstReality (WebFetch): shows a locked post "Unique Dark - Full v2.10, November 13"; no tiers or versions visible.
- Iris documentation on core shaders (GitHub `IrisShaders/Iris`, `docs/development/compatibility/core-shaders.md` and `docs/usage/limitations.md`, read through `gh api`): "Custom shaders added by mods or resource packs are ignored by Iris when an Iris shader pack is loaded"; "Iris cannot support resource packs using custom core shaders". Found by web search (query: Iris shaders resource pack core shader rendertype_text override incompatible).
- Local, read only: the Prism instance `ohm-1.0.0` (182 jars in `minecraft/mods`, 11 zips in `minecraft/resourcepacks`) and `minecraft-1.20.1-client.jar` from Prism's libraries (vanilla file list, `rendertype_text.vsh` and `.fsh`).
- Project files: `.claude/refs/list.md`, `.claude/refs/notes.md`, `.claude/refs/issues.md`, `.claude/refs/settings.md`, `config/defaultoptions/extra/options.txt`, `resourcepacks/*.pw.toml`, `CLAUDE.md`.

## Pack files analysed

Hashes (SHA-1, equal to the API): UD Refined - Lite - 1.20.1.zip `96b6a32c414c0d0bf7cb8f6b11267f59b232e2d9`; JavaUI.zip `930d40d45356522498789824b8202e524b8493a4`. The others are listed with their sizes in `products.csv` and `data/modrinth_versions_udr_javaui.txt`.
