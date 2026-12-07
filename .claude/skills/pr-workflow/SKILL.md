---
name: pr-workflow
description: Branch, commit, build and open a PR for the current change. Use whenever work is ready to ship.
---
1. If on `main`: `git switch -c <type>/<short-slug>` (type: feat|fix|chore|docs).
2. `npm run build` — stop and fix on any error.
3. Only if layout/styles/fonts changed: run the perf-check skill; stop on failure.
4. Stage only relevant files. Commit with a conventional message (one logical change per commit).
5. `git push -u origin HEAD`
6. `gh pr create --fill --base main` (add a 2–4 bullet body: what, why, verification).
7. `gh pr merge --auto --rebase --delete-branch` (merges as soon as the build check passes).
8. Report the PR URL as Changed / Verified / Blocked.
