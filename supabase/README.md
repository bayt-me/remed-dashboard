# REMED Dashboard — Supabase SQL Setup

These SQL scripts run on the **same Supabase project** used by the REMED mobile app. They create two separate database areas (`dashboard` for portal operations and `analytics` for cleaned, anonymized reports) plus protected query functions for the web portal. **No existing mobile app tables or triggers are changed.**

## Setup Order (Supabase SQL Editor)

Open your Supabase Dashboard → **SQL Editor** and run each file one at a time in this order:

1. `supabase/migrations/001_dashboard_schema.sql` — creates the `dashboard` and `analytics` areas, permission checks, and portal tables (`organizations`, `dashboard_users`, `invites`, `data_requests`, `contracts`).
2. `supabase/migrations/002_analytics_schema.sql` — creates the anonymized reporting tables and the 6-step data quality check function.
3. `supabase/migrations/003_rpcs.sql` — creates the protected portal queries with strict role checks and automatic hiding of patient groups smaller than 5.
4. `supabase/migrations/004_demo_seed.sql` — *(optional, recommended for demos)* loads sample data (30 Philippine medicines, 300 anonymized patients, ~50,000 dose events, ~1.5% invalid rows to demonstrate the quality funnel, 4 partner organizations, 8 contracts, ~400 subscription events, and 3 sample export requests), then runs the 6-step data quality check.

All four files are safe to run more than once.

## Removing Sample Data

When you are ready to switch from sample demo data to real mobile app data, run:

- `supabase/cleanup_demo.sql` — removes all sample demo rows and refreshes the analytics area strictly from real mobile app records.

> **Note:** `supabase/migrations/` is intentionally excluded from Git; apply the four setup files manually in the Supabase SQL Editor.
