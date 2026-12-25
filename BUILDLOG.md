# Build log — BudgetGuard Live (Convex BUILD BREAK, Week 2)

- 2026-12-25: Created Convex project `budgetguard-live`, deployment `ideal-ibis-51` (https://ideal-ibis-51.convex.cloud).
- Wrote the guard rules twice: pure function `src/guard.js` and Convex `checks:record` mutation over a cumulative shared ledger; missing cap = BLOCK, never unlimited.
- Tests: `npm test` — 21/21 assertions pass (`tests/guard.test.mjs`), also run in GitHub Actions.
- Deploy: GitHub Actions runs tests then `npx convex deploy` with a repository secret; static demo on GitHub Pages from `main` root.
- Sentry: BLOCK verdicts fire a Sentry warning (`BudgetGuard BLOCK: <reason>`) from the live page; DSN injected at runtime, `config.js` gitignored.
- Demo script: cap $1000, 3x $300 PASS, 4th BLOCK `cumulative_budget_exceeded`; clear cap BLOCK `no_cap_set_never_unlimited`; tool `shell` BLOCK `tool_not_allowlisted`.
