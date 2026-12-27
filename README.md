# BudgetGuard Live — Convex BUILD BREAK Week 2

Many AI agents share one budget. BudgetGuard judges every spend against the
**cumulative shared ledger**, not in isolation: three agents each spending
$300 under a $1,000 cap is fine; the fourth is BLOCKed. And a missing cap is
BLOCK — never silently unlimited (the failure mode that burned real credits
in an earlier incident; this app is the multi-agent, realtime evolution of
that single-agent guardrail, built new for Week 2).

## How it uses the partners
- **Convex** — `convex/checks.ts`: `record` mutation sums all prior PASS
  spend from the shared `checks` table and judges cumulatively on the
  server (authoritative rules, mirrored in `src/guard.js` for local demo);
  the `recent` query feeds the live ledger history every client sees
  update in realtime.
- **Sentry** — every BLOCK verdict successfully returned to the page is
  sent as a Sentry warning event
  (`captureMessage`) when a DSN is configured, so budget attacks show up in
  the same place as errors.

## Run locally (no accounts)
Open `index.html` via any static server — local demo mode, cumulative logic
included. Tests: `npm test` (21 assertions).

## Deploy live
Status: Week 2 entry submitted and in review; Convex dev deployment
`ideal-ibis-51` is live and the GitHub Pages build writes checks to it.
1. `npx convex dev` (GitHub login) → generates `convex/_generated/` and a
   deployment URL.
2. Serve `index.html` + `src/` anywhere static. Copy `config.example.js`
   to `config.js` and fill in `convexUrl`/`sentryDsn`. Both are public
   client identifiers, so on GitHub Pages `config.js` must be committed
   for the page to read it (a gitignored config silently disables
   Sentry); never put secret keys in it. Alternatively inject before the
   module: `window.BUDGETGUARD = { convexUrl: "...", sentryDsn: "..." }`
   (the two slots merge field-by-field).
3. Page switches to live mode: checks write to Convex, ledger updates in
   realtime across windows, BLOCKs land in Sentry. Partner init failures
   degrade to local demo instead of breaking the page.

## Demo script (≤3 min)
The shared ledger is cumulative and may already hold prior PASS spend:
note the current spent total (baseline) first and set Cap to
baseline + $1,000. Keep Tool set to `search` for steps 1–4.
1. Agent A spends $300 → PASS, ledger history updates.
2. Second window (Agent B) spends $300 → PASS; first window updates live.
3. Agent C spends $300 → PASS ($900 above baseline). Agent D spends $300
   → BLOCK cumulative_budget_exceeded, Sentry event fires.
4. Clear the cap (Tool still `search`), try $10 → BLOCK
   no_cap_set_never_unlimited.
5. Restore the cap, set Tool to `shell`, try $10 → BLOCK
   tool_not_allowlisted.
