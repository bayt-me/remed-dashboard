# REMED Dashboard — System Architecture & Current Project Status

This document explains how the REMED Dashboard works at a high level, how its components fit together, and how patient privacy and data access are protected—written for IT staff and system administrators.

---

## 1. System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Web Browser                          │
│  • Admin Portal (/admin/*) & Partner Portal (/client/*)     │
│  • Invite-Only Signup (/signup?token=...)                   │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS (Encrypted)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    Web Server on Render                     │
│  • Serves the Admin and Partner web portals                 │
│  • Enforces login sessions and role permissions             │
│  • Generates CSV and Excel (.xlsx) export files             │
│  • Switches between Live Mode and Demo/Fixtures Mode        │
└──────────────────────────────┬──────────────────────────────┘
                               │
            ┌──────────────────┴──────────────────┐
            │ [Demo / Fixtures Mode]              │ [Live Mode]
            ▼                                     ▼
 ┌──────────────────────┐   ┌─────────────────────────────────────────────────────────┐
 │ Built-in Sample Data │   │         Cloud Database & Login Service (Supabase)       │
 │ • Realistic sample   │   │  • PostgreSQL database (dashboard & analytics areas)    │
 │   medication data    │   │  • User login, passwords, and session management        │
 │ • Zero external calls│   │  • Role-checked data queries                            │
 │ • Instant local/CI   │   │  • Privacy Engine (hides groups smaller than 5 patients)│
 │   preview            │   │  • 6-Step Data Quality Check                            │
 └──────────────────────┘   └────────────────────────────┬────────────────────────────┘
                                                         │
                                                         │ Read-Only Extraction & De-identification
                                                         ▼
                            ┌─────────────────────────────────────────────────────────┐
                            │                   Mobile App Database                   │
                            │  • Primary REMED mobile app tables (public area)        │
                            │  • Patient dose logs and adherence records              │
                            └─────────────────────────────────────────────────────────┘
```

> For the reasoning behind hosting the web server on Render (a managed cloud platform) instead of self-managed virtual machines, see [`docs/cloud-reflection.md`](cloud-reflection.md).

---

## 2. Component Status

| Component | Status | Plain-English Description |
| :--- | :---: | :--- |
| **Web Interface** | ✅ Implemented | The browser-based Admin Portal (`/admin/*`) and Partner Portal (`/client/*`), including charts, filters, tables, and the invite-only signup page. |
| **Login & Permissions** | ✅ Implemented | Cookie-based login sessions managed with Supabase. Protects `/admin/*` and `/client/*` routes by role and restricts registration to valid 7-day invite links. |
| **Data Connection** | ✅ Implemented | Connects the web server either to the live Supabase database (`Live Mode`) or to built-in sample data (`Demo/Fixtures Mode`) with strict input/output validation. |
| **File Exports** | ✅ Implemented | Generates downloadable `CSV` and formatted Excel (`.xlsx`) reports for approved partner requests, including a "Privacy Metadata" tab showing how many small groups were hidden. |
| **Database Setup Scripts** | 📄 Ready to Apply | Four SQL setup scripts (`001`–`004` in `supabase/migrations/`) that are run once in the Supabase SQL Editor to create the dashboard and analytics areas. |
| **6-Step Data Quality Check** | 📄 Ready in SQL | Cleans and prepares mobile app records in 6 stages: Collect → Remove personal identifiers → Verify against the Philippine FDA catalog → Validate → Score quality (0–100) → Protect privacy (hide groups under 5 patients). |
| **Automated Checks & Hosting** | ✅ Implemented | GitHub Actions workflows (`.github/workflows/ci.yml` and `ops.yml`) for automated build checks, remote pipeline runs, and smoke tests, plus Render configuration (`render.yaml`) for production hosting. |

---

## 3. Database Areas & Isolation

The dashboard shares the same Supabase project as the REMED mobile app while keeping all dashboard and analytics data strictly separated into dedicated database areas (schemas):

```
                    ┌───────────────────────────────┐
                    │       Supabase Database       │
                    └───────────────┬───────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
│   public area   │        │ dashboard area  │        │ analytics area  │
│  (Mobile App)   │        │ (Portal Admin)  │        │    (Reports)    │
├─────────────────┤        ├─────────────────┤        ├─────────────────┤
│ • users         │        │ • organizations │        │ • quality check │
│ • prescriptions │        │ • portal users  │        │   stage counts  │
│ • dose logs     │        │ • invite links  │        │ • anonymized    │
│ • medicines     │        │ • export        │        │   report cache  │
│                 │        │   requests      │        │ • trust scores  │
│                 │        │ • contracts     │        │                 │
└─────────────────┘        └─────────────────┘        └─────────────────┘
```

1. **`public` area (Mobile App):** Untouched by dashboard writes. The data quality check only reads from this area to extract raw prescription and dose logs.
2. **`dashboard` area (Portal Operations):** Stores portal metadata—partner organizations, dashboard user accounts (`ADMIN` or `CLIENT`), 7-day invite links, partner contracts, and export request approvals.
3. **`analytics` area (Cleaned & Anonymized Reports):** Stores de-identified medication records (personal identifiers are replaced with one-way anonymized IDs), 6-step quality check counts, Data Trust Scores, and aggregated metrics.

All portal queries run through protected database functions that verify the user's role and automatically hide any group with fewer than 5 unique patients.

---

## 4. Operational Modes: Live Mode vs. Demo/Fixtures Mode

The web server supports two operating modes controlled by the `DATA_MODE` environment setting:

- **Live Mode (`DATA_MODE=live` or unset):**
  - Connects to the live Supabase project using `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY`.
  - Reads real (or seeded) analytics and portal records from Supabase.
  - Used in production and live staging environments.

- **Demo / Fixtures Mode (`DATA_MODE=fixtures`):**
  - Requires **no Supabase connection or credentials**.
  - Serves built-in, realistic Philippine healthcare medication sample data directly from memory.
  - Allows switching the preview role using `DEMO_ROLE=admin` or `DEMO_ROLE=client`.
  - Used by automated build checks (`.github/workflows/ci.yml`) so builds and checks succeed without needing database credentials.

---

## 5. Privacy & Security Guarantees

- **Minimum Group Size of 5:** Any report or export group with fewer than 5 unique patients is automatically hidden at the database level before data ever reaches the web server, and the portal displays the count of hidden groups.
- **No Disease or Condition Exposure:** The portal only reports medication usage, dosage forms, adherence rates, and missed-dose timing—never patient diagnoses or medical conditions.
- **Server-Side Secret Protection:** The privileged database key (`SUPABASE_SECRET_KEY`) is restricted strictly to the web server and is never sent to the user's browser.
- **Invite-Only Enrollment:** Public self-registration is disabled. New portal users can only sign up using a valid 7-day single-use invite link generated by an administrator.
