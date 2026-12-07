---
title: Building this site with a team of agents
description: A planner, a builder, a reviewer, and a Lighthouse budget that says no.
date: 2026-12-07
---

This site was built in one sitting, mostly by Claude Code agents working through a workflow I set up on purpose.

## The setup

Three agents, each with a narrow job and only the tools that job needs:

- **planner**: read-only. It turns a request into a short numbered plan and flags anything that would add JavaScript.
- **builder**: can edit files and run commands. It implements the plan and nothing else.
- **reviewer**: read-only, plus `git diff`. It checks the branch against the performance budget and the rules in `CLAUDE.md`.

There are also two skills: `pr-workflow` (branch, commit, build, open a PR) and `perf-check` (run Lighthouse CI and fail under budget).

## Why bother

A few principles I keep coming back to:

1. **Constrain the tools, not just the prompt.** A read-only reviewer *can't* "helpfully" fix things and muddy the diff.
2. **Make the budget executable.** "Keep it fast" is a vibe. A CI job that fails at 99 is a rule.
3. **Keep context small.** `CLAUDE.md` is under 50 lines. Agents get a short brief rather than a whole conversation.
4. **Terse reporting.** Every agent replies as *Changed / Verified / Blocked*. You can skim it in five seconds.
5. **Never commit to `main`.** Every change is a branch and a PR, which gives a clean history and an obvious point to review.

The result is a static site with no client-side JavaScript that scores 100 across the board, and a repo that stays tidy without me policing it.
