# REMED Dashboard — System Architecture & Current Project Status

This document describes the high-level architecture, component boundaries, and implementation status of the REMED Dashboard based on the codebase as it exists today.

---

## 1. System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      Client (Browser)                       │
│  • Admin Portal (/admin/*) & Partner Portal (/client/*)     │
│  • Invite-Only Signup (/signup?token=...)                   │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                      Next.js on Render                      │
│  • Frontend UI (React 19 Server & Client Components)        │
│  • Server Actions (src/lib/actions/*)                       │
│  • API Route Handlers (src/app/api/requests/[id]/download)  │
│  • Session Cookie Management (@supabase/ssr)                │
│  • Export file generators (CSV / ExcelJS)                   │
│  • Dual-mode data resolver (Live RPCs vs Fixtures)          │
└──────────────────────────────┬──────────────────────────────┘
                               │
            ┌──────────────────┴──────────────────┐
            │ [DATA_MODE=fixtures]                │ [DATA_MODE=live]
            ▼                                     ▼
 ┌──────────────────────┐   ┌─────────────────────────────────────────────────────────┐
 │ Mock Data Engine     │   │                       Supabase Cloud                    │
 │ (src/lib/data/       │   │  • PostgreSQL 15+ (dashboard & analytics schemas)       │
 │  fixtures.ts)        │   │  • Supabase Auth (GoTrue JWTs & password management)    │
 │ Zero external calls; │   │  • Stored Procedures & RPCs (public.dash_*)             │
 │ instant local/CI run │   │  • Privacy Engine (k >= 5 k-anonymity enforcement)      │
 └──────────────────────┘   │  • 6-Stage Data Trust Pipeline (analytics.refresh_from_app)
                            └────────────────────────────┬────────────────────────────┘
                                                         │
                                                         │ SQL Queries & De-identification
                                                         ▼
                            ┌─────────────────────────────────────────────────────────┐
                            │                    REMED Mobile App                     │
                            │  • Primary App Database (public schema tables)          │
                            │  • Patient dose logs & adherence records                │
                            └─────────────────────────────────────────────────────────┘
```

> For the architectural rationale behind deploying Next.js on Render (PaaS) over self-managed VMs (IaaS) and the Shared Responsibility Model breakdown, see [`docs/cloud-reflection.md`](cloud-reflection.md).

---

## 2. Current Implementation Status of Each Component

| Component | Status | Codebase Location | Details |
| :--- | :---: | :--- | :--- |
| **Presentation Layer** | ✅ Implemented | `src/app/admin/*`<br>`src/app/client/*`<br>`src/components/*` | Next.js 16 App Router with React 19, Tailwind CSS v4, Lucide icons, and Recharts. Includes Admin portal and Client/Partner portal. |
| **Authentication & RBAC** | ✅ Implemented | `src/proxy.ts`<br>`src/lib/auth.ts`<br>`src/lib/actions/auth.ts` | Cookie-based session management using `@supabase/ssr`. Route guards protect `/admin/*` and `/client/*`. Invite-only onboarding via `/signup?token=...`. |
| **Dual Data Access Layer** | ✅ Implemented | `src/lib/data/index.ts`<br>`src/lib/data/fixtures.ts`<br>`src/lib/data/schemas.ts` | Seamless switching between mock fixtures (`DATA_MODE=fixtures`) and live Supabase RPCs. All data outputs are strictly validated via Zod schemas. |
| **File Export Engine** | ✅ Implemented | `src/app/api/requests/[id]/download/route.ts` | Generates streaming CSV and styled `.xlsx` workbooks using `exceljs` with an embedded "Privacy Metadata" worksheet showing $k \ge 5$ suppression stats. |
| **Database Migrations** | 📄 Ready to Apply | `supabase/migrations/` (001–004) | SQL migration scripts are written and ready in the repository; they need to be executed once in the Supabase SQL Editor. |
| **6-Stage Trust Pipeline** | 📄 Ready in SQL | `supabase/migrations/002_analytics_schema.sql` | `analytics.refresh_from_app()` runs: Collect → De-identify (SHA-256) → Verify (FDA catalog) → Validate → Score (0–100) → Protect ($k \ge 5$). |
| **Remote CI/CD Operations** | ✅ Implemented | `.github/workflows/` (`ci.yml`, `ops.yml`)<br>`render.yaml` | GitHub Actions configured for build verification, remote pipeline execution, and smoke testing; Render Blueprint (`render.yaml`) configured for production deployment. |

---

## 3. Database Schemas & Isolation

The dashboard integrates with the existing REMED Supabase project while maintaining strict schema isolation:

```
                    ┌───────────────────────────────┐
                    │       Supabase Postgres       │
                    └───────────────┬───────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
│  public schema  │        │ dashboard schema│        │ analytics schema│
│ (REMED Mobile)  │        │  (Operations)   │        │   (Warehouse)   │
├─────────────────┤        ├─────────────────┤        ├─────────────────┤
│ • users         │        │ • organizations │        │ • stage funnels │
│ • prescriptions │        │ • dashboard_users│       │ • de-identified │
│ • dose_logs     │        │ • invites       │        │   mining cache  │
│ • medicines     │        │ • data_requests │        │ • trust scores  │
│                 │        │ • contracts     │        │                 │
└─────────────────┘        └─────────────────┘        └─────────────────┘
```

1. **`public` schema (Mobile App):** Untouched by dashboard writes. Read by the pipeline to extract raw adherence and dose logs.
2. **`dashboard` schema (Operations):** Stores administrative metadata: partner organizations, dashboard user accounts (`ADMIN` or `CLIENT`), invite tokens, contracts, and export request approvals.
3. **`analytics` schema (Warehouse):** Stores de-identified records (patient IDs hashed with SHA-256), stage funnel statistics, data trust quality scores, and aggregated metrics.
4. **`public.dash_*` RPCs:** Secure `SECURITY DEFINER` functions that enforce role checking and suppress any group size smaller than 5 ($k < 5$) to prevent re-identification.

---

## 4. Operational Modes: Live vs. Fixtures

The codebase contains a built-in fallback switch (`DATA_MODE`):

- **Live Mode (`DATA_MODE=live` or unset):**
  - Connects to Supabase using `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY`.
  - Executes stored procedures (`dash_me`, `dash_overview`, `dash_mining`, etc.).
  - Used in production and live staging.

- **Fixtures Mode (`DATA_MODE=fixtures`):**
  - Requires **no Supabase connection or credentials**.
  - Serves static, realistic Philippine healthcare medication data directly from memory via `src/lib/data/fixtures.ts`.
  - Switchable demo role via `DEMO_ROLE=admin` or `DEMO_ROLE=client`.
  - Used by CI (`.github/workflows/ci.yml`) to guarantee builds and typechecks pass without external network dependencies.

---

## 5. Security & Privacy Guarantees in Current Code

- **$k$-Anonymity ($k \ge 5$):** Aggregations with fewer than 5 unique patients are suppressed at the SQL RPC level and visually indicated in the UI as suppressed groups.
- **Zero Disease Cohort Exposure:** The data model only exposes medication utilization, dosage forms, adherence ratios, and missed dose timing—never personal diagnostics or condition cohorts.
- **Server-Only Secrets:** `SUPABASE_SECRET_KEY` is restricted to server code via `import "server-only"` in `src/lib/supabase/admin.ts`, preventing accidental leakage to the browser client.
- **Invite-Only Enrollment:** Direct public signup is disabled; users can only register through validated 7-day tokens created by administrators.
