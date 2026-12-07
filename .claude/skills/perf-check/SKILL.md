---
name: perf-check
description: Build the site and run Lighthouse CI; fail if any page is under 100 in any category or ships over 100KB JS.
---
1. `npm run build`
2. `npm run perf` (Lighthouse CI, config in `lighthouserc.json`, 3 runs per page).
3. If any assertion fails: list `page — category/metric — actual vs budget`, then the likely cause from the report in `.lighthouseci/`. Do not loosen the budget to pass.
4. Also report total JS bytes per page: `find dist -name '*.js' -exec du -ch {} + | tail -1`.
