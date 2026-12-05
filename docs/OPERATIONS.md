# REMED Dashboard — IT Operations & Deployment Runbook

This runbook explains how to validate, operate, and deploy `bayt-me/remed-dashboard` using GitHub Actions and Render.

| Workflow / Config | File | Trigger | What It Does |
| --- | --- | --- | --- |
| **Automated Build Checks (CI)** | `.github/workflows/ci.yml` | Pull requests & pushes to `main` | Runs code formatting/lint checks, type checks, and a full production build in Demo/Fixtures mode (no database secrets required). |
| **Remote Operations** | `.github/workflows/ops.yml` | Manual trigger in GitHub Actions | Runs either the 6-step data quality refresh (`run-pipeline`) or a live health check (`smoke-test`) against production Supabase. |
| **Render Hosting** | `render.yaml` | Pushes to `main` (via Render Git integration) | Installs dependencies (`npm ci`), builds the app (`npm run build`), and starts the web server (`npm run start`) on Render. |

> **Database setup note:** The `supabase/migrations/` folder is intentionally excluded from Git. Apply the SQL setup files (`001`–`004`) manually in **Supabase Dashboard → SQL Editor** following [`supabase/README.md`](../supabase/README.md).

---

## 1. Configure GitHub Secrets

In GitHub, open **Settings → Secrets and variables → Actions** and add the following secrets for the Remote Operations workflow:

| Secret | Where to Find It | Used By |
| --- | --- | --- |
| `SUPABASE_DB_URL` | Supabase Dashboard → **Connect → Session pooler** (port `5432`, IPv4-compatible URI `postgresql://postgres.<ref>:<pw>@aws-0-<region>.pooler.supabase.com:5432/postgres`). **Important:** Do **not** use the direct IPv6 host, because GitHub-hosted runners only support IPv4 networking. | `ops.yml` (`run-pipeline`) |
| `SUPABASE_URL` | Supabase Dashboard → **Settings → API → Project URL** | `ops.yml` (`smoke-test`) |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase Dashboard → **Settings → API Keys → Publishable key** | `ops.yml` (`smoke-test`) |
| `SMOKE_EMAIL` | Email address of an active dashboard user (for example, the first admin account) | `ops.yml` (`smoke-test`) |
| `SMOKE_PASSWORD` | Password for `SMOKE_EMAIL` | `ops.yml` (`smoke-test`) |

### Render Hosting & Environment Variables

- Production hosting is defined in [`render.yaml`](../render.yaml) (Node web service `remed-dashboard`, free plan, build command `npm ci && npm run build`, start command `npm run start`).
- Runtime environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`) must be added in **Render → Service → Environment** (or during Blueprint creation)—**not** in GitHub Secrets.

---

## 2. Protect the `production` Environment in GitHub

The `ops.yml` workflow targets the `production` environment. To require manual approval before anyone runs production operations:

1. Open GitHub → **Settings → Environments → New environment** and name it `production`.
2. Enable **Required reviewers** and add the lead administrators or operators.
3. Save the protection rules.

---

## 3. First-Time Production Setup Order

1. **Run SQL setup scripts manually** in the Supabase SQL Editor (`001` → `002` → `003` → `004_demo_seed.sql`). See [`supabase/README.md`](../supabase/README.md) for details.
2. **Create the first administrator account (run locally, never in public CI):**
   - Ensure `.env.local` exists in the project root and contains `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
   - Run the following command from the project root (works the same on **macOS**, **Linux**, and **Windows PowerShell or Command Prompt**):
     ```bash
     node --env-file=.env.local scripts/bootstrap-admin.mjs <admin-email> [password] ["Full Name"]
     ```
   - Save the temporary password printed to the terminal and change it after your first sign-in.
3. **Verify live database connectivity:**
   - Add `SMOKE_EMAIL` and `SMOKE_PASSWORD` to GitHub Secrets.
   - In GitHub, open **Actions → Remote Operations**, click **Run workflow**, and choose `smoke-test`.
4. **Deploy to Render:**
   - Connect `bayt-me/remed-dashboard` in the **Render Dashboard** using **New → Blueprint** (reads `render.yaml`) or **New → Web Service** (Node runtime, build `npm ci && npm run build`, start `npm run start`).
   - In **Render → Environment**, set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY`.
   - Trigger the initial deploy. Subsequent pushes to `main` will deploy automatically.

---

## 4. Day-to-Day Remote Operations

Both day-to-day actions are run manually from GitHub (**Actions → Remote Operations → Run workflow**):

- **Refresh Data Quality Pipeline (`run-pipeline`):** Connects to the production database using `SUPABASE_DB_URL`, runs the 6-step data quality and anonymization refresh from mobile app records, and logs completion status in the workflow summary.
- **Run Live Smoke Test (`smoke-test`):** Signs in using `SMOKE_EMAIL` / `SMOKE_PASSWORD` and verifies that user profile lookup, overview metrics, and medication report queries all succeed (live patient counts and scores are hidden from workflow logs).
