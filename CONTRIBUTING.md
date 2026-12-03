# Contributing

How to change this repository: branches, pull requests and merging. For building and installing the pack, see [README.md](README.md).

## Branches

| Branch | Role | Direct push | Deletion |
| --- | --- | --- | --- |
| `main` | Integration of `dev`: the tested state, not yet published. A merge creates no tag and no release ([Merging into main](#merging-into-main)). | Not allowed (enforced) | Not allowed (enforced) |
| `release` | Published state. It takes pull requests from `main` only, and every merge creates a tag and a release ([Releasing](#releasing)). | Not allowed (enforced) | Not allowed (enforced) |
| `dev` | Integration of finished topics. | Allowed technically; by convention only for [documentation](#documentation) and [syncing with `main`](#syncing-dev-with-main) | Not allowed (enforced) |
| `<prefix>/<name>` | One category of change. Short-lived. | Allowed | Deleted after merge |

Force pushes to `main`, `release` and `dev` are blocked.

### Topic branches

One branch per category (prefix), not one per topic.

| Prefix | Use | Example |
| --- | --- | --- |
| `mod/` | Change what the pack ships (everything under `modpacks/ohm/`): add, update or remove mods, resource packs and shader packs, and change their settings | `mod/vehicle-mods` |
| `ci/` | Change CI only | `ci/export-curseforge` |
| `feat/` | Covers every category above: work that is expected to span several of them (the pack, CI, scripts), and anything that fits none of them. It is not documentation | `feat/server-scripts` |

- Name: `<prefix>/<short-kebab-case-name>`.
- Before you cut a branch, check the open pull requests (`gh pr list`, or the Pull requests tab). If one has the same prefix, add the change to its branch and update the pull request. Cut a new branch only when no open pull request has that prefix.
- The pull request title and body describe everything the branch holds. The branch name may be narrower than that (for example `mod/parcool-skills-unlocked` that also carries other mods and settings): it is a label, not the scope.
- `mod/` holds adds, updates, removals and settings together: the settings that a mod needs stay in the same branch as the mod. `ci/` stays by itself.
- `feat/` covers all of them. When the work is expected to touch several categories (for example the pack and CI), use one `feat/` branch for it instead of one branch per category.
- Branch from `dev`, never from `main` or `release`. This holds for any tool that creates the branch for you (for example a Claude Code cloud session): check the base before the first commit.
- Do not reuse the branch of a pull request that was merged or closed, not even in the same session: cut a new one from `dev`.
- Only `main`, `dev`, `release`, `mod/<name>`, `ci/<name>` and `feat/<name>` may exist on the remote. Creating any other branch is not allowed. This holds for names a tool generates, such as `ccr-*` and `claude/*` from a Claude Code cloud session, and an instruction of a tool to use such a name does not override it. If a tool starts on such a branch for a topic, rename it with `git branch -m` before the first commit and push: the session cannot delete a pushed branch, so a stray one stays on the remote.
- A branch with any other name that reaches the remote is deleted at once (`git push origin --delete <name>`, or the branch list on GitHub), and nothing is merged from it. The ruleset `branch-names` ([`.github/rulesets/branch-names.json`](.github/rulesets/branch-names.json)) blocks the creation on GitHub; the pre-commit hook warns about the current branch.
- `ci/` carries CI changes and nothing else.

## Pull requests

1. Open a pull request from the topic branch into `dev`. GitHub proposes `main` as the base: change it to `dev`. When you add commits to a branch that already has a pull request, rewrite its title and body to cover them.
   - A Claude Code session opens the pull request itself when its work on the branch is finished, without being asked. If a problem blocks merging (a failed check, a jar that does not load or an unsettled conflict, a decision the user has not made, unfinished work), it opens a draft with the reason at the top of the body, and marks it ready when the problem is gone. A risk that is only recorded in `.claude/refs/issues.md` as `unverified` does not block.
2. Wait for the [Build modpack](.github/workflows/build-mrpack.yml) workflow to pass (`build (modrinth)` and `build (curseforge)`).
3. Squash merge. One pull request is one commit on `dev`.
4. The topic branch is deleted after the merge (GitHub deletes it automatically).

Checks on a pull request into `dev` are a convention: GitHub does not block the merge.

A change to `mods/`, `resourcepacks/`, `shaderpacks/`, `config/` or `defaultconfigs/` under `modpacks/ohm/` changes the hash in `modpacks/ohm/pack.toml`. Two open pull requests that both change the pack (a `mod/` branch and a `feat/` branch that touches `modpacks/`) therefore conflict there once the first is merged: merge `origin/dev` into the other branch, take `dev`'s `pack.toml` and run `packwiz refresh` in `modpacks/ohm/`.

## Merging into main

1. Open a pull request from `dev` into `main`.
2. The checks below are enforced: the pull request, a passing `build (modrinth)` and `build (curseforge)`.
3. Merge with a merge commit. Do not squash or rebase: `dev` would diverge from `main`.
4. `dev` is kept: it is protected from deletion, which also stops the automatic deletion of head branches.
5. Sync `dev` with `main` ([Syncing dev with main](#syncing-dev-with-main)).

This creates no tag and no release.

## Releasing

Only when a release is wanted.

1. Open a pull request from `main` into `release`.
2. The same checks are enforced: the pull request, a passing `build (modrinth)` and `build (curseforge)`.
3. Merge with a merge commit. Do not squash or rebase. Nothing is merged back into `main`: `release` is ahead of `main` only by its merge commits.
4. The `release` job of the [Build modpack](.github/workflows/build-mrpack.yml) workflow creates the tag and the release ([Tags and releases](#tags-and-releases)).

## Tags and releases

Every merge into `release` creates a tag and a GitHub release. Nobody tags by hand.

- The tag is `<version>_<n>`. `<version>` is the `version` in [`modpacks/ohm/pack.toml`](modpacks/ohm/pack.toml) at the merge commit on `release`. `<n>` counts the releases of that version from 1: the highest number among the tags `<version>_*`, plus 1. A new `version` starts again at 1.

  | `version` | Tags in order |
  | --- | --- |
  | `0.1.0` | `0.1.0_1`, `0.1.0_2`, ... |
  | `0.2.0` | `0.2.0_1`, ... |

- Change `version` in a topic branch, together with the change that needs it. It may hold letters, digits, `.`, `+` and `-`, not `_`: the `build` job fails a pull request with another value.
- The release carries `ohm-<tag>-modrinth.mrpack` and `ohm-<tag>-curseforge.zip`, the artifacts that the `build` job made for the merge commit on `release`, and generated notes.
- A commit that already has a tag of its version gets no second release. If the `release` job failed, run the workflow on `release` again (**Actions → Build modpack → Run workflow**, branch `release`): it releases only a commit without a tag.
- The README installs by tag: players download the `.mrpack` of a release, and a server clones the repository at a tag (`git clone --branch <tag>`).

## Syncing dev with main

The merge commit of a merge into `main` lands on `main` only, so `dev` is behind after it. Sync it before cutting the next topic branch:

```sh
git fetch origin
git switch dev
git merge --ff-only origin/main
git push origin dev
```

If `dev` has moved since that merge, the fast-forward fails: run `git merge origin/main` instead, which makes a merge commit. Never rebase `dev` or force push it.

This and [documentation](#documentation) are the only direct pushes to `dev`. A sync adds no new content.

## Documentation

A change that touches only `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`, `.claude/` (the subagents and `.claude/refs/`) or `docs/` is pushed to `dev` directly, without a topic branch. A change to `CLAUDE.md` alone is one of these.

If a Claude Code cloud session starts on a branch with a tool-generated name (`ccr-*`, `claude/*`), do not rename it for such a change: switch to `dev`, bring it up to date with `origin/dev`, then commit and push `dev`.

Documentation that belongs to a topic (for example `.claude/refs/list.md` and `docs/modlist.md` for an added mod) goes in that topic's branch.

## Local checks

`.githooks/pre-commit` warns before a commit. It never blocks: it always exits 0, so the commit goes ahead. CI stays the enforcement. Enable it once per clone:

```sh
git config core.hooksPath .githooks
```

A cloud session does not run that command, so the hook does not run there: the ruleset is the enforcement and the hook is only a warning.

It is one POSIX `sh` file, and Git runs hooks through `sh` on every OS (Git for Windows ships it). It needs `packwiz` on `PATH` for the index check. The JSON check uses `jq`, or PowerShell on Windows, and is skipped when neither exists.

| Staged change | Warning |
| --- | --- |
| Any commit | The current branch is not `main`, `dev`, `release`, `mod/*`, `ci/*` or `feat/*` |
| A metafile added or removed | `.claude/refs/list.md` or `docs/modlist.md` not staged, a slug missing from or left in them |
| A shader pack metafile | `side` is not `"client"` |
| `modpacks/ohm/` | `modpacks/ohm/index.toml` or `modpacks/ohm/pack.toml` is not what `packwiz refresh` gives |
| `modpacks/ohm/config/`, `modpacks/ohm/defaultconfigs/` | `.claude/refs/settings.md` not staged, a `.json` that does not parse |
| `.github/`, `.githooks/`, `.claude/` (not `.claude/refs/`), `.editorconfig`, `.gitattributes` | `CLAUDE.md` not staged |

## Repository settings

GitHub enforces these. Do not change them without a reason. Rulesets are kept in [`.github/rulesets/`](.github/rulesets/) as JSON that can be imported under **Settings → Rules → Rulesets → New ruleset → Import a ruleset**. The bypass list is not part of the JSON.

| Setting | Value |
| --- | --- |
| Ruleset `main` | Require a pull request (0 approvals, merge commit only), require `build (modrinth)` and `build (curseforge)`, restrict deletions, block force pushes |
| Ruleset `release` | The same as `main` |
| Ruleset `dev` | Restrict deletions, block force pushes |
| Ruleset `branch-names` | Restrict creations of every branch except `main`, `dev`, `release`, `mod/*`, `ci/*` and `feat/*` (no bypass) |
| **Settings → General → Pull Requests → Automatically delete head branches** | On |
