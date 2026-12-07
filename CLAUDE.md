# kyledonald.com

Personal site. Lowkey, cream/ink, no CV energy.

## Stack
- Astro + TypeScript (strict) + Tailwind v4 (via `@tailwindcss/vite`)
- Content: Markdown/MDX collections in `src/content/` (projects, blog, credentials)
- Only client JS: the tiny inline theme toggle. No frameworks. React islands only if truly unavoidable.
- No dropdowns: home sections are all flat label + rows. Images: `astro:assets`.
- Fonts self-hosted via Fontsource (Newsreader, IBM Plex Mono).
- Site-wide links/identity live in `src/site.ts`.

## Commands
- `npm run dev` / `npm run build` (runs `astro check`) / `npm run preview`
- `npm run perf` — Lighthouse CI against `dist/` (build first)
- `npm run deploy` — build + `wrangler pages deploy` (project: kyledonald)

## Budget (checked locally with `/perf-check`, see lighthouserc.json)
- Lighthouse 100 in all four categories on every page
- < 100KB JavaScript per page (target: 0KB)

## Workflow
- Small changes (copy, content, tweaks): commit and push straight to `main` after `npm run build`.
- Bigger changes (new features, redesigns, deps): branch → PR (`/pr-workflow`).
- Never force-push `main`.
- Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`). Small, focused PRs.
- Iterate with `npm run dev`. CI only runs the build; PRs auto-merge when it passes.
- Run `/perf-check` only for layout/design/font changes, not content edits.

## Agents
- `planner` (read-only) → `builder` (edit + bash) → `reviewer` (read-only, diff vs budget)

## Reporting rule
No preamble, no recap. Reply only as:
- **Changed:** files/behaviour changed
- **Verified:** what was run and the result
- **Blocked:** anything needing a human (or "nothing")
