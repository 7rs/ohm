# Scope: backpacks

- Question (user, translated): which is better, Traveler's Backpack or Sophisticated Backpacks, or neither? Asked 2026-12-01 through the main session.
- Type: product comparison of Forge 1.20.1 mods. Not a market of companies: no company dossier, no retailer or price sources.
- Market: mods on Modrinth (searched with the facets `project_type:mod`, `categories:forge`, `versions:1.20.1`) and CurseForge (looked up by name through the CFWidget API; no CurseForge crawl, no API key). Terms: backpack, bag, satchel, portable storage, pouch, inventory expansion, ender chest portable, shulker box portable, extra inventory slots (0 hits), wearable storage (0 hits).
- Baseline: "no mod" (vanilla inventory, shulker boxes, ender chests, and what AE2 and Mekanism ship). No installed backpack or storage mod exists.
- Hard constraints (project): Forge build for 1.20.1 (every file read for `mods.toml` or at least listed as Forge 1.20.1 by the platform); Forge 47.4.28.
- Pack rules applied: the key rule in `.claude/refs/notes.md` (no function key except F5, no number key, R only for reload, Z X C V G B Tab and left Alt only for keys limited to an item, a ride or a screen); clashes are a rebind, not a reason to exclude (the user, 2026-11-26); Modrinth first.
- Criteria (no weights, no tiers; the caller gave none): function (capacity, upgrades, fluids, energy, sleeping bag, Curios slot, wearable or placeable), dependencies and side, key defaults, overlaps and Mixin hard conflicts with the installed jars, known issues, maintenance, downloads, settings that are off by default.
- Open questions Step 0 would ask (the researcher cannot ask): is carrying capacity meant to stay scarce in this hardcore pack; does the user want a sleeping bag and fluid tanks in the backpack (Traveler's Backpack) or sorting and a large upgrade set (Sophisticated Backpacks); are passive buffs and mobs with backpacks wanted.
- Result type: fact table plus a conditional recommendation (see `comparison.md`).
