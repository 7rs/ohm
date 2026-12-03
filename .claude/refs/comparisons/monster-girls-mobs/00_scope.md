# Scope: My Monster Girls (entity resource pack)

Research date: 2026-12-01. Run by the `mod-researcher` subagent. Nothing was run in the game. The user has not approved anything.

## Question

The user wants to add and enable at first launch the resource pack My Monster Girls (Modrinth `my-monster-girls`, project `rt3HXdnx`, file `MyMonsterGirls.zip`). The comparison is required; the user decides after reading it.

Questions answered with evidence from the zip itself (version 1.4.0, sha1 `b5933995aadaeac696d82e149240f34fb35f8198`, matches Modrinth):

1. Mobs changed (every texture, model, emissive file, sound) and requirements (EMF, ETF, ESF, Fresh Animations, a mod; `pack_format`).
2. Overlap with each installed entity pack, file by file; who wins by order; model and texture mismatch; where it must sit.
3. Sounds, interplay with the audio mods added on 2026-12-01 and with sounds other packs replace; whether ESF is needed.
4. Emissive eyes (Flerovium issue 56); Zombie Awareness, Superb Warfare, TACZ, Create and other mods with their own zombie or skeleton variants; mods that reuse vanilla zombie textures.
5. Alternatives (female zombie and monster-girl entity packs for 1.20.1), and "no pack".
6. What the content is (read from the zip and the author's own previews).

## Market

Forge 1.20.1 entity resource packs (they load as plain resource packs; they need EMF and ETF for `.jem` models) found on Modrinth (API search, 20 terms, facets `resourcepack` and `1.20.1`) and CurseForge (search proxy, partial). Not a market of companies: no company dossier.

## Baseline

- "No pack": vanilla look for the mobs (with Fresh Animations on the bottom of the stack animating them).
- The installed entity packs and mods (see `.claude/refs/notes.md`, "Added 2026-11-23: entity resource packs and their mods"): Fresh Animations 1.11.2 (bottom), Fresh Maids 0.2, Iron Girl v2.0, Piglin-Chan, Melody's Cute Girl Traders 1.0.0, Illagers 1.0.1, Villagers 1.11.1, Witches 1.0.1; EMF 3.3.12, ETF 7.2.7, EntityModelShaderFix 1.2.0; Flerovium kept (emissive loss accepted). Current `resourcePacks` order, bottom to top: vanilla, tacz_resources, mod_resources, mod/punchy:punchy, Fluid & Foolish, Fresh Animations, Fresh Maids, Iron Girl, Piglin-Chan, Melody's Traders, Illagers, Villagers, Witches, Visual Titles, AzukiV57.

## Hard constraints (the project's)

- Works on Minecraft 1.20.1 with Forge 47.4.28 (a resource pack has no loader; `pack_format` matters: 1.20.1 reads only `pack_format`, a value other than 15 must go in `incompatibleResourcePacks`).
- Client only.
- Nothing from the zip is run. Downloaded zips and jars were extracted into their own new directories outside the repository and only read.

## Criteria (no weights: a fact table plus a conditional recommendation)

Function (what it changes, by reading the zip), requirements, overlap and order with installed packs, mismatch risks, sounds, emissive reliance, mods that reuse the paths it overwrites, future (last release, source, issue tracker), downloads, and alternatives. No scoring script was run (python is not available on this machine; `compare.py` was not used).

## Evidence levels

Measured (counts, dates, hashes, sizes), Measured by reading (zip contents, jem structure, bytecode constants, config defaults), Claimed (author statements), inference (reasoned, not checked).
