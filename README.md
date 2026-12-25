# BudgetGuard Live

Convex BUILD BREAK — Week 2.

Many AI agents share one budget. Every spend check is judged against the **cumulative** shared ledger in Convex (`checks:record` sums all prior PASS amounts before deciding), a missing cap means **BLOCK, never unlimited**, and every BLOCK fires a Sentry warning event.

## Live demo

- Static page: GitHub Pages (this repo, `main` branch root)
- Convex deployment: https://ideal-ibis-51.convex.cloud (project `budgetguard-live`)

Try it: cap $1000, amount $300, tool `search` — three checks PASS, the fourth BLOCKs with `cumulative_budget_exceeded` and sends a Sentry event. Clear the cap and check again: BLOCK `no_cap_set_never_unlimited`. Tool `shell`: BLOCK `tool_not_allowlisted`.

## How it works

- `convex/schema.ts` — `checks` table (amount, cap, tool, verdict, reason, createdAt), indexed by `createdAt`.
- `convex/checks.ts` — `record` mutation (cumulative ledger), `recent` and `totals` queries. Allowlist: search, fetch, summarize, demo.
- `src/guard.js` — the same rules as a pure function, plus PII redaction.
- `index.html` — demo UI; runtime config via `window.BUDGETGUARD` (Convex URL + Sentry DSN injected at deploy time, `config.js` stays gitignored — see `config.example.js`).

## Tests

`npm test` — 21/21 assertions pass (`tests/guard.test.mjs`).

## Deploy

GitHub Actions (`.github/workflows/convex.yml`) runs the tests and `npx convex deploy` with the `CONVEX_DEPLOY_KEY` repository secret.

MIT License.
