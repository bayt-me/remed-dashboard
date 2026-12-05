# REMED Dashboard

Privacy-protected medication mining, adherence analytics, 6-stage Data Trust Pipeline, and institutional partner portal for **REMED** (B2B/B2G partners and REMED administrators).

## Features
- **Strict Medication Focus:** Utilization, dosage forms, monthly prescriptions, adherence rates, and missed-dose heatmaps — no disease/condition cohorts.
- **Privacy & k-Anonymity (`k >= 5`):** Enforced across every analytics and export RPC for all roles (including `ADMIN`), with suppressed group counts surfaced in the UI.
- **6-Stage Data Trust Pipeline:** Collect → De-identify (SHA-256) → Verify (PH FDA catalog) → Validate → Score (0–100) → Protect (`k >= 5`).
- **Invite-Only Onboarding:** Admins generate copyable 7-day one-time `/signup?token=...` links; regular mobile app users cannot access the dashboard.
- **Audited Data Requests:** Partners submit custom aggregated export requests (`PENDING` → `APPROVED`/`REJECTED` → `FULFILLED`) and download `CSV` or `XLSX` files.
- **Subscriptions & Contracts (Read-Only):** Mobile `FREE`/`PRO` metrics (excluding dashboard accounts), estimated MRR, and B2B/B2G contract totals.

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Environment variables:**
   Copy `.env.example` to `.env.local` and fill in your shared REMED Supabase project keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`).
3. **Preview immediately in Fixtures Mode (no SQL required):**
   ```bash
   DATA_MODE=fixtures DEMO_ROLE=admin npm run dev
   # or partner view:
   DATA_MODE=fixtures DEMO_ROLE=client npm run dev
   ```
4. **Apply Supabase SQL (Live Mode):**
   Follow [`supabase/README.md`](supabase/README.md) to paste `001`–`004` into the Supabase SQL Editor.
5. **Bootstrap the first admin user:**
   ```bash
   node --env-file=.env.local scripts/bootstrap-admin.mjs admin@remed.ph "StrongPassword123!" "REMED Admin"
   ```
6. **Run the live smoke test:**
   ```bash
   node --env-file=.env.local scripts/smoke.mjs admin@remed.ph "StrongPassword123!"
   ```

## Architecture & Remote Operations

- See [`docs/architecture.md`](docs/architecture.md) for the high-level system architecture, component breakdown, and database schemas.
- See [`docs/cloud-reflection.md`](docs/cloud-reflection.md) for the Cloud & PaaS reflection (Render vs. IaaS VMs and the Shared Responsibility Model).
- See [`docs/OPERATIONS.md`](docs/OPERATIONS.md) for GitHub Actions workflows (`ci.yml`, `ops.yml`), Render deployment (`render.yaml`), required secrets, and production environment setup.

## Live Demo Script

1. **Sign in as Admin** at `/login` → inspect KPIs and charts on `/admin`.
2. **Explore Medication Mining** (`/admin/mining`) → filter by region/medicine, point out the Data Trust Score badge and `k >= 5` privacy suppression notice.
3. **Run Data Trust Pipeline** (`/admin/pipeline`) → click **Run pipeline** to execute `analytics.refresh_from_app()` live and inspect the 6-stage funnel and validation findings.
4. **Invite a Partner** (`/admin/users`) → click **Create Invite**, choose `CLIENT` + organization, and copy the `/signup?token=...` link.
5. **Onboard Partner** → open the link in an Incognito window, complete signup, and land on `/client`.
6. **Request Aggregated Data** (`/client/request`) → select medicines, metrics, grouping, purpose, and CSV/XLSX format → submit.
7. **Approve & Download** → back in Admin (`/admin/requests`), inspect the request and click **Approve**; in Partner (`/client/requests`), click **Download** to receive the `k >= 5` aggregated file and watch status transition to `Fulfilled`.
8. **Show Read-Only Business Views** → `/admin/subscriptions` and `/admin/contracts`.
