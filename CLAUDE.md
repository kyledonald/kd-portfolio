# kyledonald.com

Personal site. Lowkey, cream/ink, no CV energy.

## Stack
- Astro + TypeScript (strict) + Tailwind v4 (via `@tailwindcss/vite`)
- Content: Markdown/MDX collections in `src/content/` (projects, writing, certs)
- Zero client JS by default. React islands only if truly unavoidable.
- Disclosure/dropdowns: native `<details>`. Images: `astro:assets`.
- Fonts self-hosted via Fontsource (Newsreader, IBM Plex Mono).
- Site-wide links/identity live in `src/site.ts`.

## Commands
- `npm run dev` / `npm run build` (runs `astro check`) / `npm run preview`
- `npm run perf` — Lighthouse CI against `dist/` (build first)
- `npm run deploy` — build + `wrangler pages deploy` (project: kyledonald)

## Budget (CI enforces, see lighthouserc.json)
- Lighthouse 100 in all four categories on every page
- < 100KB JavaScript per page (target: 0KB)

## Workflow
- Never commit to `main`. Branch → commit → build → PR (`/pr-workflow`).
- Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`). Small, focused PRs.
- Run `/perf-check` before opening any PR that touches UI.

## Agents
- `planner` (read-only) → `builder` (edit + bash) → `reviewer` (read-only, diff vs budget)

## Reporting rule
No preamble, no recap. Reply only as:
- **Changed:** files/behaviour changed
- **Verified:** what was run and the result
- **Blocked:** anything needing a human (or "nothing")
