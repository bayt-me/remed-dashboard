# REMED Dashboard

A privacy-protected web portal for **REMED** administrators and institutional partners (B2B/B2G) to review medication usage trends, adherence analytics, data quality checks, and approved data exports.

## Features

- **Medication Usage & Adherence Reports:** Tracks prescription volume, dosage forms, adherence rates, and missed-dose timing—without collecting or exposing patient disease or condition data.
- **Privacy Protection (Minimum Group Size of 5):** Automatically hides any report group with fewer than 5 unique patients across all views and exports for every role (including administrators), and clearly shows how many groups were hidden.
- **6-Step Data Quality Check:** Collects mobile app records, removes personal identifiers, verifies medicines against the Philippine FDA catalog, validates entries, assigns a 0–100 Data Trust Score, and hides groups smaller than 5 patients.
- **Invite-Only Access:** Administrators generate 7-day, single-use signup links. Regular REMED mobile app users cannot sign in to this web portal.
- **Audited Data Export Requests (CSV / Excel):** Partner organizations submit custom export requests (`Pending` → `Approved` / `Rejected` → `Fulfilled`) and download approved `CSV` or Excel (`.xlsx`) reports.
- **Read-Only Subscription & Contract Summaries:** Displays mobile Free/Pro subscription counts (excluding dashboard staff accounts), estimated monthly subscription revenue, and partner contract totals.

## Local Setup & Quickstart

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your shared REMED Supabase project keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`).

3. **Preview immediately in Demo/Fixtures Mode (no database setup required):**
   Use built-in sample data to preview the portal locally as either an administrator (`admin`) or a partner (`client`).

   **macOS / Linux:**
   ```bash
   DATA_MODE=fixtures DEMO_ROLE=admin npm run dev
   # or partner view:
   DATA_MODE=fixtures DEMO_ROLE=client npm run dev
   ```

   **Windows (PowerShell):**
   ```powershell
   $env:DATA_MODE="fixtures"; $env:DEMO_ROLE="admin"; npm run dev
   # or partner view:
   $env:DATA_MODE="fixtures"; $env:DEMO_ROLE="client"; npm run dev
   ```

   **Windows (Command Prompt):**
   ```cmd
   set DATA_MODE=fixtures&& set DEMO_ROLE=admin&& npm run dev
   # or partner view:
   set DATA_MODE=fixtures&& set DEMO_ROLE=client&& npm run dev
   ```

4. **Set up the Supabase database (Live Mode):**
   Follow [`supabase/README.md`](supabase/README.md) to run SQL setup scripts `001`–`004` in the Supabase SQL Editor.

5. **Create the first administrator account:**
   ```bash
   node --env-file=.env.local scripts/bootstrap-admin.mjs admin@remed.ph "StrongPassword123!" "REMED Admin"
   ```

6. **Run the live smoke test:**
   ```bash
   node --env-file=.env.local scripts/smoke.mjs admin@remed.ph "StrongPassword123!"
   ```

## Architecture & Operations

- [`docs/architecture.md`](docs/architecture.md) — High-level system architecture, component status, database areas, and privacy guarantees.
- [`docs/OPERATIONS.md`](docs/OPERATIONS.md) — IT runbook for GitHub Actions automated checks, Render hosting, required secrets, and production setup.
- [`docs/cloud-reflection.md`](docs/cloud-reflection.md) — Why Render (managed cloud hosting) was chosen over self-managed virtual machines, plus the Shared Responsibility Model.
