# ohm

## About

In this project, we maintain a Packwiz modpack named ohm. The README spells the name OHM: Optimized Hardcore Modpack.

- Use MC Java Edition 1.20.1.
- Use Forge 47.4.28.
- Assume using Packwiz to build the modpack.
- Assume using PrismLauncher on the client.
- Assume using Packwiz to install the modpack on the server.
- Assume distributing the modpack as `.mrpack`.
- Use Default Options to apply first-launch client defaults.

## Structure

- `pack.toml`: Pack definition. Forge and Minecraft versions live here.
- `index.toml`: Generated. Do not edit by hand.
- `mods/*.pw.toml`: One metafile per mod. The file name is the project slug.
- `resourcepacks/*.pw.toml`: One metafile per resource pack. Enabled at first launch through the `resourcePacks` key of `config/defaultoptions/extra/options.txt`. The key holds the file name, so update it when `packwiz update` changes a resource pack's file name. Minecraft 1.20.1 reads only `pack_format`: a pack whose value is not 15 must also be listed in `incompatibleResourcePacks`, or the game removes it from the list at load.
- `shaderpacks/*.pw.toml`: One metafile per shader pack. packwiz marks them `both` because Modrinth lists their environment as unknown, so set `side = "client"` by hand. No shader pack is selected at first launch: `config/oculus.properties` has no `shaderPack` key. The options of each pack are `config/defaultoptions/extra/shaderpacks/<zip name>.txt`, copied to `shaderpacks/` at first launch. The file name follows the zip, so rename the file when `packwiz update` changes a zip's name; Colorwheel Patcher copies BSL's file to the name of the `+ Clrwl` zip it builds at launch, so only `BSL_v10.1.zip.txt` is shipped (a second file with the patched name made the copy fail with `FileAlreadyExistsException` in the log of 2026-12-01). A pinned pack (`pin = true`) stays on its version through `packwiz update`.
- `README.md`: Human-facing introduction and install and update guide. Its title is `OHM: Optimized Hardcore Modpack`. Under the title it says why to play it: a short pitch of what the pack changes, then one heading each for its fast, convenient and beautiful points (each heading starts with an emoji), with no mod names and no requirements. A horizontal rule follows, then a pointer to the Mod List and a collapsed table of contents. Then come Installation (From GitHub Actions, From a clone, Install on your PC with Prism Launcher, Install on your server), Update (PC, server), and Contributing and Benchmark (each is only a `See ...` line that links `CONTRIBUTING.md`, or `docs/benchmark.md` and `docs/benchmark-mods.md`), in that order. The table of contents holds section links only, no link to another file. Not distributed.
- `CONTRIBUTING.md`: Branch, pull request and merge rules for maintainers. Not distributed.
- `docs/modlist.md`: The Mod List with links and badges. Linked from `README.md`. Not distributed. Columns: Name, Links (Modrinth, CurseForge and repository), Last Updated, Sites (official site and wikis). In the Sites column each link is on its own line, joined with `<br/>` (no space around it); the icons of the Links column stay on one line, separated by a space. A missing link has no icon. Last Updated is the last commit on the repository's default branch, not a release date: a Shields.io last-commit badge with its label hidden by an empty `label=` (`?label=`, or `&label=` when the URL already has a query), so it shows the date only; `-` means no public repository. The page has no notes at the top: the rules live here, and the source of each mod (Modrinth or CurseForge) is in `refs/list.md`. The Sites column holds no repository page, because the Links column has it. It has at most one `Site` and as many wiki or documentation links as exist, each labeled by what it is: `Official Wiki` and `Official Docs` (run or linked by the author; a GitHub Wiki counts, a README or a file in the repository does not), `Fandom Wiki`, `wiki.gg Wiki`, `Miraheze Wiki`, `FTB Wiki`, `Minecraft Japan Wiki`, or the wiki's own name. A wiki need not be official, but a modpack's own wiki does not count. `-` means none was found.
- `docs/benchmark.md`, `docs/benchmark-mods.md`: Human procedures to profile and benchmark the pack: the common method, then one mod from a clean Forge instance, overlap tests and the scene each optimization mod needs. They hold no results. Linked from `README.md`. Not distributed. Results of a run go to `refs/` (see the Run record in `docs/benchmark.md`).
- `.github/`: `workflows/build-mrpack.yml` checks the index and builds the pack with `packwiz modrinth export` and `packwiz curseforge export`. It runs on every pull request with no `paths:` filter, because `main` requires its checks and a skipped workflow leaves them pending forever. `rulesets/*.json` are the GitHub rulesets of `main` and `dev`, importable under Settings > Rules > Rulesets. Not distributed.
- `.editorconfig`: Editor settings for files edited by hand (UTF-8, LF, final newline, 2 spaces). `config/` and `defaultconfigs/` are unset, because mods write those files and an editor must not reformat them (the bytes feed the `index.toml` hash). Not distributed.
- `.gitattributes`: `* text=auto eol=lf` keeps the working tree in LF on every OS. Without it Git on Windows (`core.autocrlf=true`) checks files out as CRLF, packwiz hashes those bytes, and `packwiz refresh` disagrees with CI. packwiz excludes it from the index by default. Not distributed.
- `.githooks/pre-commit`: Warning-only checks before a commit. It never blocks a commit and always exits 0. One POSIX `sh` file, because Git runs hooks through `sh` on every OS (Git for Windows ships it). Enable it once per clone: `git config core.hooksPath .githooks`. It warns when:
  - A metafile is added or removed, but `refs/list.md` or `docs/modlist.md` is not staged, `refs/list.md` and the metafiles disagree on slugs, or `docs/modlist.md` has no link (or still has one) for the slug.
  - A shader pack is not `side = "client"`.
  - `mods/`, `resourcepacks/`, `shaderpacks/`, `config/`, `defaultconfigs/` or `.packwizignore` changed, but `packwiz refresh` gives an `index.toml` or `pack.toml` different from the staged one.
  - `config/` or `defaultconfigs/` changed, but `refs/settings.md` is not staged.
  - A staged `.json` under `config/` or `defaultconfigs/` is not valid JSON (checked with `jq`, or PowerShell on Windows; skipped when neither exists).
  - `.github/`, `.githooks/`, `.claude/`, `.editorconfig`, `.gitattributes` or `.packwizignore` changed, but `CLAUDE.md` is not staged.
  Not distributed.
- `.claude/agents/*.md`: Claude Code subagents, one file per agent. `records-checker` (`model: haiku`, `effort: high`, read-only: Read, Grep, Glob) runs first, once for all the candidates of a request: it reports what `refs/` already says about them (a comparison that covers them, read from the table Candidates and checks of `refs/comparisons/index.md` without opening `comparison.md`: the candidates it named, their outcome and which checks it made; and its decision, entries of `refs/notes.md` and `refs/issues.md`, what is installed) and whether research is still needed. `mod-researcher` (`model: haiku`, `effort: xhigh`) does the comparison and review before a mod is added and returns a recommendation: it does not use the comparison skill, it runs four steps (search the mod and similar mods, list the issues, list the features, figure out the best), takes the records brief from the caller, batches independent reads into one turn, reads behaviour from source (a shallow clone outside the repository) and what ships from the jar, writes only `comparison.md` (and evidence it needs) under `refs/comparisons/<topic>/` and never adds anything. `update-reviewer` (`model: sonnet`) reviews the working tree after `packwiz update` and reports risks and follow-up edits: it is read-only. Not distributed.
- `.packwizignore`: Files excluded from the index. Required so CLAUDE.md, README.md, CONTRIBUTING.md, `.editorconfig`, `.claude/`, `.githooks/`, `.github/`, `docs/` and `refs/` are not distributed.
- `refs/`: Reference files for Claude (`list.md`, `issues.md`, `notes.md`, `settings.md`, `comparisons/`). See References.
- `config/`: Mod configs shipped as-is. They overwrite the player's files on every pack update.
- `config/defaultoptions/`: Default Options data (`keybindings.txt`, `servers.dat`). Applied only when the target file does not exist. `options.txt` is not here: it is `extra/options.txt` (next bullet).
- `config/defaultoptions/extra/`: Any file here is copied to the game directory at first launch, keeping its relative path. `extra/config/X.toml` becomes `config/X.toml`. Existing files are never overwritten, and that includes a config that the mod itself creates before Default Options runs: Chloride and Oculus do, so their copies in `extra/` were skipped and `config/chloride-client.toml` and `config/oculus.properties` are shipped in `config/` instead (see Rules). `extra/options.txt` is the first-launch `options.txt`. It lives here and not at `config/defaultoptions/options.txt` because Default Options copies that one without its `key_` lines (the line filter of its `options.txt` handler), while a file of the extra folder is copied as it is. Never add `config/defaultoptions/options.txt` back: Default Options would create `options.txt` from it first, without the key lines, and skip `extra/options.txt`.
- `defaultconfigs/`: Defaults for per-world server configs (the world's `serverconfig/<modid>-server.toml`, Forge config type SERVER). When a world has no such file, Forge copies it from here (`defaultConfigPath` in `config/fml.toml` is `defaultconfigs`). It applies to new worlds only: an existing world keeps its own file.

## Rules

- Put settings that players may change (client-only mods, video) under `config/defaultoptions/extra/config/`. Put settings that must be enforced (server-side or gameplay) directly under `config/`. Put per-world server settings (the mod writes them to `serverconfig/`, not `config/`) under `defaultconfigs/`.
- A client config under `extra/config/` works only if the mod has not created its file by the time Default Options runs. Chloride and Oculus create theirs earlier, while the game starts (first launch of 2026-11-30: their files were created about 0.6 s and 0.06 s before the first `Populated` line of Default Options), so the copy was skipped and the pack's values never applied. Such a file goes in `config/`: it is in place when the instance is imported, and a pack update overwrites it (for `oculus.properties` that also resets the shader pack the player chose). After you add a client config under `extra/config/`, check the first-launch log of a new instance: Default Options writes one `Populated <file>` line per file it copies, and a file without one was skipped.
- Never put `options.txt` or `servers.dat` in the pack root. Use `config/defaultoptions/` (`options.txt`: `config/defaultoptions/extra/options.txt`).
- Ship key bindings in two places. A plain unbind goes in `config/defaultoptions/keybindings.txt`. A combination (Key Binding Patch format) and any mapping Default Options cannot change go as `key_` lines in `config/defaultoptions/extra/options.txt`. Default Options applies `keybindings.txt` only to mappings that exist when `Options.load(true)` returns and that are not on a combination (a Key Binding Patch combination never matches while its keys are up), so a mapping a mod registers later (Punchy Moves emotes and cameras) cannot be set by either file.
- Add only shader packs that support Distant Horizons (the zip has `dh_*` programs). Distant Horizons is installed and draws its LODs only with such packs. This is the user's rule (2026-11-23).
- Write only the keys that differ from the mod's defaults. Do not ship hardware-dependent values such as thread counts.
- Follow `CONTRIBUTING.md` for branches. Never push to `main` and never branch from it. Keep one branch per category, not one per topic: the categories are `add/`, `update/`, `config/` and `ci/`, and `feat/` covers all of them. Before you cut a branch, list the open pull requests (`gh pr list`). If one has the same prefix, check out its branch, add the commits there, push, and rewrite the pull request title and body so that they describe everything the branch holds; the branch name may be narrower than its content, and that is fine. Cut a new branch from `dev` only when no open pull request has that prefix. Do not mix `add/` and `config/` (the settings that a mod added in the same branch needs stay in the `add/` branch); work that is expected to span several categories goes in one `feat/` branch. Merge the branch into `dev` by pull request. GitHub proposes `main` as the base of a pull request: change it to `dev`. Name every branch `<prefix>/<short-kebab-case-name>`. Never commit to or push a branch named `ccr-*`: if a cloud session starts on one for a topic, rename it with `git branch -m` before the first commit and push (the session cannot delete a pushed branch, so a pushed `ccr-*` stays on the remote). A cloud session branch is a topic branch too: base it on `dev`, and if it was cut from `main`, reset it to `dev` before the first commit. Never reuse the branch of a pull request that was merged or closed: cut a new one from `dev`. Two open pull requests of different prefixes both change the hash in `pack.toml`, so the second conflicts there after the first merge: merge `origin/dev` into it, take `dev`'s `pack.toml` and run `packwiz refresh`. When the branch rules change, update `CONTRIBUTING.md` and `.github/rulesets/` together (the rulesets cover only `main` and `dev`, so a change of prefixes touches no ruleset).
- Open the pull request yourself when the work on a topic branch is finished (commits pushed, `packwiz refresh` clean, records updated): the user does not have to ask. Base `dev`, title and body as in `CONTRIBUTING.md`. If an open pull request already has the branch's prefix, push to that branch and rewrite its title and body instead of opening another. If a problem blocks merging, open it as a draft and put the reason at the top of the body; mark it ready when the problem is gone. A problem that blocks merging is a failed check (`packwiz refresh` differs from the staged index, a build error), a jar that does not load or a conflict that is not settled, a decision the user has not made, or unfinished work. A risk that is only recorded in `refs/issues.md` as `unverified` does not block (nothing in the pack has been run in the game). A documentation-only change pushed to `dev` has no pull request.
- Push to `dev` directly, without a topic branch, for a documentation-only change and for syncing `dev` with `main` after a release. A change is documentation-only when it touches only `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`, `.claude/` (the subagents), `docs/` or `refs/`: a change to this CLAUDE.md alone needs no branch. Documentation that belongs to a topic (for example `refs/list.md` and `docs/modlist.md` for an added mod) goes in that topic's branch. If a cloud session starts on a `ccr-*` branch, do not rename it for a documentation-only change: switch to `dev`, bring it up to date with `origin/dev`, then commit and push `dev`.
- When any definition in this project changes, record it in this CLAUDE.md in the same change. This covers the Minecraft or Forge version, the structure, the commands and the rules. Keep `refs/list.md` and the Mod List in `docs/modlist.md` in sync with `mods/`, `resourcepacks/` and `shaderpacks/`, and `refs/settings.md` in sync with `config/`.
- When a rule that `.githooks/pre-commit` checks changes (the files that go together, the sync of `refs/list.md` and `docs/modlist.md`, the shader pack side), change the hook and the list under `.githooks/pre-commit` in Structure, and the table in `CONTRIBUTING.md`, in the same change.
- When a problem with an installed mod is found or resolved, update `refs/issues.md`.
- When a mod is removed, remove its entries from `refs/issues.md`, `refs/list.md`, `docs/modlist.md` and `refs/settings.md`.
- When a comparison is added, or the user decides on one (add, hold, reject), update `refs/comparisons/index.md` (its Overview row, its section and its row in Candidates and checks) and the matching section of `refs/notes.md` in the same change.

## References

Long reference files live under `refs/`. They are excluded from the index and are not distributed. Read them only when the task needs them.

- `refs/list.md`: Mod tables by category (Name, Slug, Source, Repository). Slug is the metafile name, Source is `modrinth` or `curseforge`. It has no icons, links or dates: those live in `docs/modlist.md`. Read it when adding, removing or looking up a mod.
- `refs/issues.md`: Known problems of installed mods with a status (`open`, `unverified`, `by design`, `resolved`). Read it before changing a mod or its settings.
- `refs/notes.md`: Per-mod decisions and constraints by topic (key binding, Punchy, viewer/info/camera, recipe/worldgen/Create/weather, optimization): why a mod is installed, what must not be added beside it, and what was checked and rejected. Read it before adding, removing or replacing a mod.
- `refs/settings.md`: Shipped settings. Vanilla (`options.txt`) and each mod have their own section, with a table of Key, Value and Reason per file. Launcher-only items sit at the end. Read it before changing a setting.
- `refs/comparisons/index.md`: One-page summary of every comparison: question, result, the user's decision, install status, constraints and statements that went stale. Its table Candidates and checks lists, per comparison, the mods it named with their outcome and a mark for each check CLAUDE.md asks for (function, future, downloads, Forge 1.20.1 build and dependencies, conflicts, "no mod"), so a reader sees which candidates were compared and which checks were made without opening `comparison.md`. When adding a mod, `records-checker` reads it; read it yourself when removing or replacing a mod. Do not read it for other tasks, and do not read it just because the session's context was lost: read it when the task needs it.
- `refs/comparisons/<topic>/`: Evidence files of a comparison between similar mods (`comparison.md` is the result; scope, ledgers, sources, coverage, scripts and raw data sit beside it). Tracked in git. Do not read it by default: the result, the decision and the constraints are in the index. Read `comparison.md` only when the index does not answer the question at hand (the evidence behind a result, a result that looks stale), and open the other files in the folder only for the one fact needed.

## Mod Addition

Follow both steps in order. The second needs the first to be done.

### Before Adding a Mod: Comparison and Review

A mod is never added blindly, without a plan, without evidence, or on a shallow reason. Compare and review it first.

- Compare the candidate with similar mods. Include "no mod" (a config-only fix, if one exists) as a candidate.
- Compare at least:
  - Function: the author's description and the actual source code or jar. The description alone is not enough.
  - Future: maintenance status, release activity and direction.
  - Download counts.
  - Forge 1.20.1 build, required dependencies, and conflicts with installed mods.
- Do not use the `anthropic-skills:comparison` skill for a mod comparison. The procedure is four steps (search the mod and similar mods on Modrinth and CurseForge, list the issues including conflicts with the installed mods, list the features, figure out the best), written in `.claude/agents/mod-researcher.md`: follow it when you compare without the subagent. Keep the document in `refs/comparisons/<topic>/comparison.md`.
- Run `records-checker` first, once for all the candidates (name them, and their function if known). If it says that every candidate is covered and nothing is stale, the research is done: tell the user the result and the decision, and stop. Otherwise run the `mod-researcher` subagent, one per topic (in parallel for unrelated topics), and put the brief in each prompt. It returns a recommendation only: the discussion, the user's approval and the records stay with the main session.
- The records hold known conflicts and mods that must not be added (`refs/notes.md`, `refs/issues.md`). `records-checker` reads them: open the lines it cites before you advise, and do not read whole files without need.
- Discuss the result with the user. Never add a mod without the user's approval: present the comparison and wait for the answer. This also applies when a mod is the only way to fulfil a request.
- There is no exception beyond the two cases below. Do this even when the prompt does not ask for it, in the background of the task.
  - It was already done: a comparison in `refs/comparisons/` that covers the candidate (`records-checker` finds it through `refs/comparisons/index.md`).
  - The user clearly says that no comparison is needed (for example "比較はしなくていい" or "no comparison"). Only a clear statement counts: naming a mod, or asking to add it, does not. The statement covers only the mods named in that message. Skip the comparison and the `mod-researcher` run, and create no folder in `refs/comparisons/`. Investigate integrity and conflicts instead, for every named mod:
    - Integrity: a Forge build for 1.20.1 (read the loader and `mods.toml` from the jar), every required dependency installed and in range, the side (from the jar), the release type and date of the file, and the default key bindings against the key rule in `refs/notes.md`.
    - Conflicts: the entries of `refs/notes.md` and `refs/issues.md`, installed mods with the same function (including options they already ship), and the Mixin hard-conflict scan of the new jars against the installed ones (see "hard conflict" in `refs/comparisons/index.md`).
    - If a check shows a jar that does not load on Forge 1.20.1, a dependency that cannot be satisfied, or a conflict with an installed mod, do not add that mod: report it and wait for the user. The statement lifts the comparison, not these checks.
    - Then follow "Adding a Mod". Record in `refs/notes.md` that the mod was added without a comparison and what was checked. `refs/comparisons/index.md` stays unchanged: it indexes comparisons only.

### Adding a Mod

Needs the comparison and review above to be done.

- Source: Modrinth first, CurseForge second. Use CurseForge when:
  - CurseForge has a newer release than Modrinth (it releases more often).
  - The mod is not released on Modrinth.
  - Modrinth has a project of the same name, but it is a different thing, or its release does not meet the requirements.
- Version: the latest in principle. Check the requirements of the installed mods, including conflicts, and pick the right version. Stable operation first, the latest version second.
- Loader: every mod file must be a Forge build for 1.20.1. A Fabric or Quilt jar has no `mods.toml` and does not load on its own.
- Dependencies: packwiz should resolve them, but it may not do so properly. Confirm that every dependency was installed correctly. This covers resource packs too. Enable a resource pack at first launch.
  - Install a dependency library only when a mod requires it. Remove it together with the last mod that needs it.
- Settings: confirm that the shipped settings achieve the purpose of the mod. Some mods disable their main feature by default. Enable it in the shipped settings then. Where settings live: see Rules.
- Side: set `side = "client"` in the metafile for client-only mods. Use `both` otherwise. Get both the client and the server right. Check the jar, because the platform's environment data can be `unknown` or wrong.
- After adding or removing a mod, run `packwiz refresh` to update `index.toml`.
- When the setup is done, record it:
  - Problems and open questions found so far: `refs/issues.md`.
  - The mod: `refs/list.md` and the Mod List in `docs/modlist.md` (Modrinth, CurseForge and repository links, last commit badge, official site and wiki links in the Sites column).
  - Shipped settings: `refs/settings.md`.
  - Decisions and constraints (what to avoid beside it): `refs/notes.md`.

## Commands

- Add a mod (Modrinth first, CurseForge otherwise)
  - `packwiz modrinth add <URL>`
  - `packwiz curseforge add <URL>`
- Remove a mod: `packwiz remove <slug>`
- Enable the commit checks (once per clone): `git config core.hooksPath .githooks`
- After editing a metafile by hand: `packwiz refresh`
- Update: `packwiz update <slug>` / `packwiz update --all`
  - Then review the changes with the `update-reviewer` subagent and apply its follow-up edits.
- Export: `packwiz modrinth export` (`.mrpack`). `packwiz curseforge export` for the CurseForge `.zip`. `--output <file>` sets the file name. `Found N manual downloads` means a CurseForge mod has no download URL through the API: put the listed files in packwiz's `import` folder (Windows `%LocalAppData%\packwiz\cache\import`, Linux `~/.cache/packwiz/cache/import`, macOS `~/Library/Caches/packwiz/cache/import`), or do not add that mod. Run the export after adding a CurseForge mod.
