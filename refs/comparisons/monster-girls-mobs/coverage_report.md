# Coverage report

Not exhaustive and not claimed to be. The comparison skill's convergence test (three rounds, a round with no new candidates, two reconciled third-party inventories) was not run: the question was one pack, and the alternatives were a bounded survey.

## What was covered

- Pack facts: every file of My Monster Girls 1.4.0 was listed (108); all 13 models were summarised (parts, cubes, texture fields, animation blocks, `jpm` references); `zombie.jem` and `snow_golem.jem` were read in full structure; all 24 textures were measured (size) and four were viewed as flat atlases; all 68 sounds were mapped to vanilla sound events and their channel counts read.
- Overlap: exact-path comparison (case-insensitive) of the pack against all eight installed entity packs, for the base `assets/` tree. Fresh Animations' version overlays (`20-3`, `21-2`, `21-5`, `21-11`) were left out: they apply to formats newer than 15, which 1.20.1 does not read.
- Mods: a regex scan of every entry (top level, nested jars not opened) of the 182 jars in the local `ohm-1.0.0` instance for vanilla mob textures, model classes, renderers, mob superclasses and sound paths; then javap or string checks of the jars that matched.
- Alternatives: Modrinth, 20 search terms (one item per query) with the 1.20.1 facet, 46 distinct projects, of which the entity packs were read from the zips (8); CurseForge, 9 phrase searches and 4 single-word searches through a proxy.
- Platforms: Modrinth for everything; CurseForge only through the third-party proxy (partial).

## Not covered

- Anything at run time: rendering, animation, sound, performance, the CurseForge version of any pack.
- CurseForge: the website blocks scripts (403); the proxy search is literal and returned nothing for "my monster girls"; a listing of the pack on CurseForge is neither confirmed nor excluded.
- Modrinth terms not searched: Japanese or Russian terms, "furry", "anthro", "doll", "chibi", "gyaru", mob names alone (for example "zombie" without a gender word). A pack titled without those words could be missing.
- Packs read only by title and counts: Spider Monster Girls, Creeper Monster Girl, Wither Monster Girl, (Pie's) Female Creeper and Female Enderman, the Pitonixrex CurseForge series (Skeleton Girls, Pigirls and others), CuteAnimeMobs. Human Player Mobs and Cute Mob Models were measured by overlap and structure, not rendered.
- Nested jars (Jar-in-Jar) of the 182 mod jars; mods not installed.
- Audio content of the 68 sound files (no audio tool); renders of five mobs (skeleton, stray, wither skeleton, piglin brute, snow golem); the real appearance of any texture beyond flat atlases.
- EMF source: how it resolves `cem/<mob>.jem` against `cem/<mob>/<mob>.jem`, and how it treats an existing `.properties` file of another pack when none matches.
- Presence Footsteps: whether it cancels the vanilla step events of mobs.

## Evidence levels

| Level | Share of the claims in `comparison.md` |
| --- | --- |
| Measured (counts, dates, hashes, sizes) | about a third |
| Measured by reading (zip, jem, bytecode, config defaults) | about half |
| Claimed (author text) | 5 items (Minimal Armor advice, sound source, no mechanics change, Pie's FA addon and Respackopts, Human Player Mobs requirements) |
| inference | the visual results (scrambled textures on shared paths, skull blocks, step sounds masked, cost of cubes, glow loss only cosmetic) |

## Cut items

None cut for effort. Excluded with a reason: Fem Zombies+ (1.21 and newer only), CuteAnimeMobs (discontinued). Villager, doll-style, totem, GUI and sky packs that appeared in the searches were out of scope (not mob models of the zombie family).
