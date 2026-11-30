# REMED Dashboard — Remote Operations Guide

This repository (`bayt-me/remed-dashboard`) includes three GitHub Actions workflows so developers and operators can validate, operate, and deploy the dashboard remotely from the GitHub UI:

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| **CI** | `.github/workflows/ci.yml` | PRs & pushes to `main` | Runs `lint`, `typecheck`, and `build` in `DATA_MODE=fixtures` (no secrets required) |
| **Remote Operations** | `.github/workflows/ops.yml` | Manual (`workflow_dispatch`) | Runs `run-pipeline`, `bootstrap-admin`, or `smoke-test` against production Supabase |
| **Deploy to Vercel** | `.github/workflows/deploy-vercel.yml` | Pushes to `main` or manual | Pulls Vercel env, builds prebuilt artifacts, and deploys production |

> **Database migrations:** `supabase/migrations/` is intentionally gitignored. Apply the SQL migrations (`001`–`004`) manually in the **Supabase Dashboard → SQL Editor** following [`supabase/README.md`](../supabase/README.md).

---

## 1. Configure GitHub Secrets

In GitHub, open **Settings → Secrets and variables → Actions** and add the following secrets:

| Secret | Where to get it | Used by |
| --- | --- | --- |
| `SUPABASE_DB_URL` | Supabase Dashboard → **Connect → Session pooler** (port `5432`, IPv4-compatible URI `postgresql://postgres.<ref>:<pw>@aws-0-<region>.pooler.supabase.com:5432/postgres`). **Do not use the direct IPv6 host**, as GitHub-hosted runners are IPv4-only. | `ops.yml` (`run-pipeline`) |
| `SUPABASE_URL` | Supabase Dashboard → **Settings → API → Project URL** | `ops.yml` (`bootstrap-admin`, `smoke-test`) |
| `SUPABASE_ANON_KEY` | Supabase Dashboard → **Settings → API → `anon` public key** | `ops.yml` (`smoke-test`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → **Settings → API → `service_role` secret** | `ops.yml` (`bootstrap-admin`) |
| `SMOKE_EMAIL` | Email of an active dashboard user (e.g., the bootstrapped admin) | `ops.yml` (`smoke-test`) |
| `SMOKE_PASSWORD` | Password for `SMOKE_EMAIL` | `ops.yml` (`smoke-test`) |
| `VERCEL_TOKEN` | Vercel Account → **Settings → Tokens** | `deploy-vercel.yml` |
| `VERCEL_ORG_ID` | `.vercel/project.json` (`orgId`) after running `vercel link` | `deploy-vercel.yml` |
| `VERCEL_PROJECT_ID` | `.vercel/project.json` (`projectId`) after running `vercel link` | `deploy-vercel.yml` |

### Important Vercel Notes
- Runtime application env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) must be configured in **Vercel → Project Settings → Environment Variables**, **not** GitHub Secrets.
- If Vercel's built-in GitHub integration is also connected to this repository, disable automatic deployments in Vercel Project Settings (or rely on Vercel Git integration instead of `deploy-vercel.yml`) to avoid double deployments.

---

## 2. Protect the `production` Environment

`ops.yml` targets the `production` environment. To require approval before anyone runs production ops:

1. Open GitHub → **Settings → Environments → New environment** → name it `production`.
2. Enable **Required reviewers** and add the lead developer(s) / repo admins.
3. Save protection rules.

---

## 3. First-Time Setup Order

1. **Apply SQL manually** in Supabase SQL Editor (`001` → `002` → `003` → `004_demo_seed.sql`, see [`supabase/README.md`](../supabase/README.md)).
2. **Bootstrap the first admin:**
   - GitHub → **Actions → Remote Operations → Run workflow**
   - `action`: `bootstrap-admin`
   - `admin_email`: your admin email
   - `admin_name`: your display name
   - Open the completed workflow run's **Summary** tab to copy the one-time temporary password (change it immediately after signing in).
3. **Verify live RPCs:**
   - Add `SMOKE_EMAIL` and `SMOKE_PASSWORD` to GitHub Secrets.
   - Run **Actions → Remote Operations → `smoke-test`**.
4. **Deploy to Vercel:**
   - Push to `main` or run **Actions → Deploy to Vercel → Run workflow**.

---

## 4. Day-to-Day Remote Actions

- **Refresh Data Trust Pipeline (`run-pipeline`):** Actions → **Remote Operations** → `action: run-pipeline`. Executes `SELECT analytics.refresh_from_app();` via `psql` and prints the latest stage counts to the workflow summary.
- **Bootstrap / Reset an Admin (`bootstrap-admin`):** Actions → **Remote Operations** → `action: bootstrap-admin` with `admin_email` and `admin_name`.
- **Run Live Smoke Test (`smoke-test`):** Actions → **Remote Operations** → `action: smoke-test`. Verifies `dash_me`, `dash_overview`, and `dash_mining` return healthy k-anonymous aggregates.
