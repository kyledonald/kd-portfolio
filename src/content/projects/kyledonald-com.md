---
title: kyledonald.com
summary: This site. Static Astro, zero client JS, Lighthouse 100 enforced in CI, built with a small team of Claude Code agents.
year: 2026
href: https://kyledonald.com
repo: https://github.com/kyledonald/kd-portfolio
tags: [astro, ci, agents]
---

I wanted a personal site that didn't read like a CV and didn't look like every other dark-purple template.

## Constraints

- **Lighthouse 100** in performance, accessibility, best practices and SEO, on every page, on every pull request.
- **Under 100KB of JavaScript per page.** It actually ships zero. Dropdowns are native `<details>` elements.
- **Self-hosted fonts** with the main serif preloaded, so there are no third-party requests.

## How it's built

Content lives in Markdown collections with typed frontmatter, so adding a post or project is just adding a file.
The repo has a `planner`, a `builder` and a `reviewer` agent, plus `pr-workflow` and `perf-check` skills, so changes go
branch → build → Lighthouse → PR without anyone touching `main` directly.
