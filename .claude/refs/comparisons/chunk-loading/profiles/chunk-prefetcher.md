# Profile: Chunk Prefetcher (chunk-prefetcher)

Topic: chunk-loading. Written 2026-12-07 by mod-profiler. Work directory: `/tmp/claude-0/s/790037643710/scratchpad/chunk-loading/chunk-prefetcher/` (empty of the jar, see below).

**Stopper: the jar could not be obtained, so nothing in the jar is measured.** The CurseForge API gives `downloadUrl: null` for the file, and the CurseForge CDN (`media.forgecdn.net`, `edge.forgecdn.net`) answers `AccessDenied`. Mod-profiler does not know whether the file loads on Forge 1.20.1. Every fact about the code below is Claimed (author's description on CurseForge) or Measured from the API. Nothing from the jar, `mods.toml`, the Mixin config, the key mappings or the hash of the bytes is Measured or Measured by reading. The Mixin scan against `installed-mixins.tsv` was not run (no jar to scan). The scripts `mixin_scan.py` and `mixin_overlap.py` need the jar and were not run. The brief's ask for `javap` class names is not met for the same reason.

## 1. Identity

- Name: Chunk Prefetcher. Slug: `chunk-prefetcher`. Kind: mod (Forge, Minecraft 1.20.1). Measured (API).
- Modrinth: not listed (Modrinth search for "chunk prefetcher" returned 0 hits, Measured in this session; the candidates note says the same). CurseForge: https://www.curseforge.com/minecraft/mc-mods/chunk-prefetcher (project 1479408). Measured (API).
- Repository: none listed (`links.sourceUrl` null in the API, Measured). The CurseForge `issuesUrl` is null and `wikiUrl` is null (Measured).
- Author: Void_Purr (CurseForge member id 114739134). Measured (API). The description names a Discord server for contact: https://discord.gg/TgKTTC99q4. Claimed (author's description). No official site or wiki was found: the CurseForge `links.websiteUrl` is the CurseForge page itself.
- Categories on CurseForge: Performance and World Gen. Measured (API).

## 2. Release

- Newest file for 1.20.1 Forge: `chunkprefetcher-1.0.1-beta.jar`, file id 7729300, 2026-03-08 14:32:25 UTC, release type beta (CurseForge `releaseType` 2). Measured (API).
- Hashes (CurseForge, the platform's values, Measured): SHA-1 `cd80603637e576e45eea160dfa5aad86a2f3f55d`, MD5 `f33516a6376b903f666787af1ff729d8`. File length 44,655 bytes. Not compared with the bytes of the jar: no jar.
- Older file for the same listing: `chunkprefetcher-1.0.0-beta.jar`, id 7721124, 2026-03-06, beta. Measured (API).
- Game versions the platform lists for 1.0.1: `Client`, `1.20.1`, `Forge`, `Server`. Measured (API). The platform's tags are not read from the jar.
- Loader and Minecraft range as `mods.toml` reads them: **not read** (no jar). Claimed: Forge, 1.20.1 (listing).
- Dependencies from the platform: none (`dependencies: []`, Measured, API). Not read from `mods.toml`.
- Side: Claimed both (the description lists "client", "dedicated server" and "singleplayer with integrated server"). Not read from the jar.

## 3. Downloads and future

- Downloads: project 1,672 total; file 1.0.1: 29; file 1.0.0: 20. CurseForge only (Measured, API, counted on 2026-12-07; the platform does not state the counting date for each figure). No Modrinth count (not listed).
- Last release: 2026-03-08 (1.0.1). Nine months before the check. Measured (API).
- Last commit: none (no repository). Not checked.
- Issues: no issue tracker linked (`issuesUrl` null). Discord is the stated contact. The issue list was not read: not checked. No open or recent issues known.
- Direction the author states: the description says the mod is "server-oriented" in its feature list and that its goal is smoother exploration with less chunk pop-in. No roadmap, no "future" statement. Claimed.
- Status field in the API: `status` 4 (not documented in this profile; treated as the platform's state).

## 4. Function

What it is for (Claimed, author's CurseForge description and summary, read through the API): "a Forge mod for Minecraft 1.20.1 that reduces visible chunk loading by preparing chunks earlier, keeping a hidden buffer of ready chunks, offering built-in performance profiles, and allowing configuration directly in-game."

What it says it does (Claimed; the mechanism is not read):
- Starts preparing chunks ahead of the player instead of waiting until the player is near the edge of unloaded terrain, and gives priority to the area in front of the player.
- Keeps a hidden buffer of already prepared chunks outside the visible render range.
- Preloads the world in singleplayer and preloads an area around the spawn.
- Built-in profiles: `16+8`, `32+8`, `64+8` (visible chunks plus extra hidden prepared chunks) and `Custom`. Changing a value by hand switches the profile to `Custom`.
- "Movement burst load", "fast movement settings": the description claims it is "optimized for fast movement".
- An optional fog to mask distant chunk appearance (a client visual effect, as described).
- Anti-void mode (its exact effect is not described).
- Debug log and debug chat, both off by default (Claimed).
- Configuration in game: Mods > Chunk Prefetcher > Config.

What it does not do (Claimed by the author): it "does not remove the real cost of heavy world generation". It "cannot guarantee instant world readiness in every possible situation, especially on fresh worlds with very heavy generation". It increases RAM and CPU use and background load during new chunk generation.

Where the description and the source disagree: the source was not read, so there is no disagreement that can be shown. The description says "server-oriented" and also lists the client and singleplayer. Whether the buffer lives on the server, the client, or both is not known.

How it works: not read. Inference only: a buffer of "prepared" chunks outside the render range needs a chunk ticket or a chunk-load request on the side that generates them. In singleplayer that is the integrated server. The fog is client-side.

Category: performance (CurseForge category Performance; the candidates note lists it under `runtime`, the layer of vanilla chunk loading and sending around the player). Measured (API) for the category; the layer is the profiler's reading of the description.

## Fast-travel case (the brief's item 5)

Claimed only: the description says the mod helps "loading delays while moving quickly" and lists "fast movement settings" and "movement burst load" in the config. Not read in code. So: whether it helps with vehicles, flight or teleport, and how late chunks are handled, is not known. The description does not name a teleport or a vehicle case. Not checked.

## Overlap with Distant Horizons 3.3.3 and Turbo 1.6.0 (brief items 1 and 2)

- The description says nothing about Distant Horizons, Turbo or LODs. It says it is "ideal for complex world generation mods", which suggests generation-heavy mods, but names none. Claimed, not a statement about DH.
- Inference from the layers: Distant Horizons draws LODs in its own generator path (notes say the pack uses Turbo to draw the ring from 8 to 16 chunks with the real generator in the background in singleplayer, `.claude/refs/notes.md` lines 218-223, `.claude/refs/settings.md` lines 75-109). The Chunk Prefetcher buffer is described as vanilla chunks outside the render range. Whether it feeds DH's generator, or forces the same chunks that Turbo's `exact_radius` 16 redraws, is not known. Not checked.
- Redundancy with Fast Noise and Turbo on the generator (inference): the description claims more prepared chunks on heavy generation, which is the same generator path that Fast Noise and Turbo sit on. Not measured.

## Defaults

- Not read (no jar, so no `config` class and no default values). The description says debug is off by default. The profile default and the in-game default profile were not read.
- Shipped settings: none (no `config/` file for this mod is in the pack; no such mod is installed, Measured in `modpacks/ohm/mods/` by the index in the work directory: the mod is not installed).
- Whether the main feature is on by default: not checked. The description says the mod is "not free performance" and that the profile is opt-in in practice ("Recommended usage"), but no default is stated.
- Key bindings: not checked. The description names no key binding. The jar's key mappings were not read. Under the key rule in `.claude/refs/notes.md` line 11 this is unknown, so no key is verified.

## Dependencies and side

- Required mods: none (platform listing, Measured). Not read from `mods.toml`.
- Optional mods: none listed on the platform. Not read.
- Installed? Not applicable: no required dependency.
- Side (Claimed): client, dedicated server and singleplayer with integrated server. Platform tags: Client and Server (Measured, API). Not read from the jar. If the jar is `both`, the metafile would be `side = "both"` (inference); not set, since this profile does not add a metafile.

## Conflicts with the installed mods (brief item 4)

- Mods with the same function among the installed ones: not checked against the jar. By description, the function is close to Fast Noise, Turbo for Distant Horizons (the pack's way to draw the ring from the noise) and the chunk generator family (C2ME is not installed), but the relation is inference only.
- Options the installed mods already ship: Turbo (`exact_radius` 16) and Distant Horizons (`.claude/refs/settings.md` lines 75-109) cover the far-ring generation; ModernFix `mixin.perf.remove_spawn_chunks` is about spawn chunks (`.claude/refs/settings.md` line 287). The view distance is 8 (the pack). Whether the prefetch radius of 16 or 32 would be a second generator on the same ring: inference only.
- Mixin scan against the installed set: **not run** (jar missing). Installed jars in the work directory: 196 (`installed/`, from the brief). Hard conflicts found: none measured. The count "0 of 196" cannot be stated: the candidate's Mixin rows are unknown.
- Thread-safety with modded worldgen (Twilight Forest, Deeper and Darker and others, from `modpacks/ohm/mods/`): not checked. The description says it is built for "complex world generation mods" and it writes chunks ahead of the player. Whether it is thread-safe with those is not known.
- New library: none (platform lists no dependency). Cupboard and Carbon Config are not needed by this candidate.

## Issues (brief section 8)

No issue tracker is linked (`issuesUrl` null), and no repository. The CurseForge comments and reviews were not read (the CurseForge website is blocked; the API has no comment endpoint used here). So:
- compatibility, conflicting, bugs, complicated, game balance: none found; not checked (no tracker, no reviews read).
- heavy: the author's own text names the cost: "This mod is not 'free performance'", more RAM and CPU use, more background load on fresh worlds with heavy generation, and the aggressive profiles `32+8` and `64+8` use more memory than normal play (CurseForge description, Claimed). This is the author's own warning, not an independent measurement.

## Checks

`Func ~ (author's description and API only, no source read: the jar was not obtained) | Future ~ (dates and downloads from the API; no repository, no issue tracker) | DL ✓ (MR: not listed, search 0 hits; CF: 1,672 downloads, file counts 29 and 20) | Build – (jar not obtained: loader and range from `mods.toml` not read) | Conf – (0 of 196 installed jars scanned: the candidate's jar is not in the work directory)`

## Not checked

- The jar: the CurseForge API gives `downloadUrl: null` for file 7729300 (Measured, API), the CurseForge CDN answers `AccessDenied` (Measured, `media.forgecdn.net` and `edge.forgecdn.net`). A further attempt to get the file from the CurseForge website was refused by the session's permission classifier, so it was not retried. Without the jar: `mods.toml` (loader, Minecraft range, dependencies, side), the Mixin config and the target classes, the chunk-loading code path, the `javap` class and method names, the default config values, the key mappings, the hash of the bytes, the Mixin scan and the thread model are all unread. The jar's reported hash is the platform's, not checked.
- Source: none published (no repository).
- Issues and reviews: none read (no tracker link; CurseForge comments not read).
- Modrinth: not listed (checked by search only).
- The fast-travel behaviour, the DH overlap and the memory cost in MB: claims only, no measurement, no run (the rule of the brief: nothing run from the jar, and the jar is not present).
- Open question for the researcher: is the file on a repository or the author's Discord release? Only the user or the author can say. If the user can supply the jar (for example from a Prism instance that already has it, or by a manual download into the packwiz import cache), the profile can be completed by running the mixin scan and `javap`.
