# REMED Dashboard — Supabase SQL Setup

These SQL files run against the **same Supabase project** used by the REMED mobile app (`D:\remed-app`). They only create two new schemas (`dashboard` and `analytics`) plus `public.dash_*` RPC functions. **No existing mobile `public.*` tables or triggers are altered.**

## Paste Order (Supabase SQL Editor)

Run each file one at a time in the Supabase Dashboard → **SQL Editor**:

1. `supabase/migrations/001_dashboard_schema.sql` — creates `dashboard` & `analytics` schemas, RBAC helpers, and operational tables (`organizations`, `dashboard_users`, `invites`, `data_requests`, `contracts`).
2. `supabase/migrations/002_analytics_schema.sql` — creates de-identified analytics warehouse tables and the 6-stage `analytics.refresh_from_app()` pipeline function.
3. `supabase/migrations/003_rpcs.sql` — creates all `public.dash_*` `SECURITY DEFINER` RPCs with strict role checks and `k >= 5` k-anonymity enforcement.
4. `supabase/migrations/004_demo_seed.sql` — *(optional, recommended for demo)* seeds 30 PH medicines, 300 de-identified patients, ~50k dose events, ~1.5% bad rows for the trust funnel, 4 partner orgs, 8 contracts, ~400 subscription events, and 3 sample requests, then runs `analytics.refresh_from_app()`.

All files are safe to re-run (idempotent).

## Cleaning Up Demo Data

When transitioning off the demo dataset, run:

- `supabase/cleanup_demo.sql` — deletes all `is_demo = TRUE` rows and refreshes analytics strictly from real synced mobile records.

## Remote Execution via GitHub Actions

Alternatively, trigger the **DB Migrate** workflow (`.github/workflows/db-migrate.yml`) from GitHub Actions — see `docs/OPERATIONS.md`.
