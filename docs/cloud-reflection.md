# Cloud & Hosting Reflection: Render vs. Self-Managed Virtual Machines

## 1. System Context

The REMED Dashboard runs as a three-tier web application (**Web Browser → Web Server on Render → Supabase Cloud**), as shown in the [System Architecture Diagram](architecture.md#1-system-architecture-diagram). The web server on Render serves the Admin and Partner portals, handles login sessions and role checks, generates `CSV` and Excel (`.xlsx`) export files, and supports both Live Mode (connected to Supabase) and Demo/Fixtures Mode (built-in sample data).

---

## 2. Why Render (Managed Cloud Platform) Over Self-Managed Virtual Machines

We chose **Render** (a Platform as a Service, configured via [render.yaml](../render.yaml)) instead of provisioning and maintaining our own virtual machines (such as AWS EC2 or DigitalOcean Droplets) for four practical reasons:

1. **No Operating System or Server Patching:** Managing a virtual machine requires securing remote login access, configuring a web proxy, renewing HTTPS security certificates, and applying regular OS security updates. Render handles OS patching, traffic routing, and automatic HTTPS certificates out of the box.
2. **Automatic Deployments from GitHub:** The `render.yaml` configuration defines how to build and start the web service. Every update pushed to `main` triggers an automated build and rollout without maintaining custom server provisioning scripts or process managers.
3. **Focus on Healthcare Data Privacy:** REMED's primary complexity is data governance—enforcing role-based access (`/admin/*` vs. `/client/*`), running the 6-step data quality check, and ensuring groups smaller than 5 patients are hidden in all reports and exports. Letting Render manage the server infrastructure allows the team to focus on privacy and accuracy rather than server administration.
4. **Predictable Cost:** Render's free tier supports demos and low-traffic partner usage with zero idle server cost, while allowing easy scaling later by changing a single plan setting.

---

## 3. Shared Responsibility Model Comparison

Moving from self-managed virtual machines to a managed cloud platform (Render) shifts operating system, runtime, and networking upkeep to the hosting provider while keeping application security, environment secrets, and data governance with our team:

| Responsibility Layer | Self-Managed VM | Render (Managed Platform) — REMED Setup |
| :--- | :--- | :--- |
| **Physical Hardware & Networking** | Cloud provider | **Render** |
| **Host OS & Security Patching** | Your team | **Render** |
| **HTTPS Certificates & Traffic Routing** | Your team | **Render** (automatic managed HTTPS) |
| **Node.js Runtime & Process Management** | Your team | **Render** (configured in `render.yaml`) |
| **Automated Builds & Scaling** | Your team | **Render** (Git-triggered builds & plan scaling) |
| **Environment Variables & Secrets** | Your team | **REMED Team** (`NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SECRET_KEY`) |
| **Portal Access Control & Permissions** | Your team | **REMED Team** (invite-only signup, Admin vs. Partner roles) |
| **Data Privacy & Database Governance** | Your team | **REMED Team + Supabase Cloud** (minimum group size of 5, isolated database areas) |

---

## 4. Trade-offs & Mitigations

Using a managed platform introduces minor trade-offs: Render's free tier puts the web server to sleep after a period of inactivity (causing a brief delay on the first request when waking up), and the team gives up low-level operating system tuning. We avoid vendor lock-in by keeping the application a standard Node.js web service configured entirely through environment variables, so it can be moved to another cloud host or virtual machine at any time if traffic or compliance requirements change.
