# REMED Dashboard — Remote Operations Guide

This repository (`bayt-me/remed-dashboard`) includes two GitHub Actions workflows and a Render Blueprint (`render.yaml`) so developers and operators can validate, operate, and deploy the dashboard:

| Workflow / Config | File | Trigger | Purpose |
| --- | --- | --- | --- |
| **CI** | `.github/workflows/ci.yml` | PRs & pushes to `main` | Runs `lint`, `typecheck`, and `build` in `DATA_MODE=fixtures` (no secrets required) |
| **Remote Operations** | `.github/workflows/ops.yml` | Manual (`workflow_dispatch`) | Runs `run-pipeline` or `smoke-test` against production Supabase |
| **Deploy to Render** | `render.yaml` | Pushes to `main` (via Render Git integration) | Builds (`npm ci && npm run build`) and starts (`npm run start`) the Next.js web service on Render |

> **Database migrations:** `supabase/migrations/` is intentionally gitignored. Apply the SQL migrations (`001`–`004`) manually in the **Supabase Dashboard → SQL Editor** following [`supabase/README.md`](../supabase/README.md).

---

## 1. Configure GitHub Secrets

In GitHub, open **Settings → Secrets and variables → Actions** and add the following secrets:

| Secret | Where to get it | Used by |
| --- | --- | --- |
| `SUPABASE_DB_URL` | Supabase Dashboard → **Connect → Session pooler** (port `5432`, IPv4-compatible URI `postgresql://postgres.<ref>:<pw>@aws-0-<region>.pooler.supabase.com:5432/postgres`). **Do not use the direct IPv6 host**, as GitHub-hosted runners are IPv4-only. | `ops.yml` (`run-pipeline`) |
| `SUPABASE_URL` | Supabase Dashboard → **Settings → API → Project URL** | `ops.yml` (`smoke-test`) |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase Dashboard → **Settings → API Keys → Publishable key** | `ops.yml` (`smoke-test`) |
| `SMOKE_EMAIL` | Email of an active dashboard user (e.g., the bootstrapped admin) | `ops.yml` (`smoke-test`) |
| `SMOKE_PASSWORD` | Password for `SMOKE_EMAIL` | `ops.yml` (`smoke-test`) |

### Render Deployment & Environment Variables
- Production hosting is configured via [`render.yaml`](../render.yaml) (Node web service `remed-dashboard`, `plan: free`, `buildCommand: npm ci && npm run build`, `startCommand: npm run start`).
- Runtime application env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`) must be configured in **Render → Service → Environment** (or during Blueprint creation), **not** GitHub Secrets.

---

## 2. Protect the `production` Environment

`ops.yml` targets the `production` environment. To require approval before anyone runs production ops:

1. Open GitHub → **Settings → Environments → New environment** → name it `production`.
2. Enable **Required reviewers** and add the lead developer(s) / repo admins.
3. Save protection rules.

---

## 3. First-Time Setup Order

1. **Apply SQL manually** in Supabase SQL Editor (`001` → `002` → `003` → `004_demo_seed.sql`, see [`supabase/README.md`](../supabase/README.md)).
2. **Bootstrap the first admin (run locally, never in public CI):**
   - Ensure `.env.local` contains `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
   - On macOS, Linux, or Windows (PowerShell/Terminal), run:
     ```bash
     node --env-file=.env.local scripts/bootstrap-admin.mjs <admin-email> [password] ["Full Name"]
     ```
   - Save the generated temporary password printed to your terminal and change it after signing in.
3. **Verify live RPCs:**
   - Add `SMOKE_EMAIL` and `SMOKE_PASSWORD` to GitHub Secrets.
   - Run **Actions → Remote Operations → `smoke-test`**.
4. **Deploy to Render:**
   - Connect the public GitHub repository (`bayt-me/remed-dashboard`) in the **Render Dashboard** using **New → Blueprint** (which reads `render.yaml`) or **New → Web Service** (Node runtime, build `npm ci && npm run build`, start `npm run start`).
   - In **Render → Environment**, set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY`.
   - Trigger the initial deploy (subsequent pushes to `main` auto-deploy via Render's Git integration).

---

## 4. Day-to-Day Remote Actions

- **Refresh Data Trust Pipeline (`run-pipeline`):** Actions → **Remote Operations** → `action: run-pipeline`. Executes `SELECT analytics.refresh_from_app();` via `psql` and records completion status in the workflow summary.
- **Run Live Smoke Test (`smoke-test`):** Actions → **Remote Operations** → `action: smoke-test`. Verifies `dash_me`, `dash_overview`, and `dash_mining` succeed (redacting live counts/scores when running in GitHub Actions).
