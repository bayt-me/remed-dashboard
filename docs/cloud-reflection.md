# Cloud & PaaS Reflection: Render vs. Self-Managed VMs

## 1. System Context

The REMED Dashboard is deployed as a three-tier web application (**Client Browser → Next.js on Render → Supabase Cloud**), as illustrated in the [System Architecture Diagram](architecture.md#1-system-architecture-diagram). The Next.js 16 (React 19) web service handles Server Components, Server Actions (`src/lib/actions/*`), streaming CSV/XLSX exports (`src/app/api/requests/[id]/download/route.ts`), `@supabase/ssr` cookie-based authentication, and the dual-mode data layer (`DATA_MODE=fixtures` vs. `DATA_MODE=live`).

---

## 2. Why Render (PaaS) Over Self-Managed VMs (IaaS)

We chose **Render (Platform as a Service)** via [render.yaml](../render.yaml) instead of provisioning and maintaining virtual machines (IaaS, such as AWS EC2 or DigitalOcean Droplets) for four practical reasons:

1. **Elimination of Infrastructure & OS Maintenance:** Managing an IaaS VM requires hardening SSH access, configuring a reverse proxy (Nginx/Caddy), renewing TLS certificates, and applying Linux security patches. Render automates HTTPS termination, reverse proxying, and underlying OS patching out of the box.
2. **Zero-Friction CI/CD & Runtime Management:** Our `render.yaml` Blueprint declaratively defines the Node.js web service (`buildCommand: npm ci && npm run build`, `startCommand: npm run start`). Every push to `main` triggers an automated build and zero-downtime rollout without writing Ansible playbooks, systemd unit files, or custom Docker deployment scripts.
3. **Focus on Domain & Privacy Logic:** REMED's core complexity lies in healthcare data governance—enforcing role-based access control (`/admin/*` vs. `/client/*`), running the 6-stage Data Trust Pipeline (`analytics.refresh_from_app()`), and guaranteeing $k \ge 5$ k-anonymity on all exports. Offloading server operations to a PaaS lets our team dedicate engineering time to application correctness and privacy guarantees rather than server administration.
4. **Cost & Predictability:** Render's `free` plan supports demonstration and low-traffic institutional partner workloads with zero idle VM cost, while allowing vertical or horizontal scaling by changing a single plan/instance setting.

---

## 3. Shared Responsibility Model Comparison

Under the **Shared Responsibility Model**, moving from IaaS (self-managed VMs) to PaaS (Render) shifts OS, runtime, and networking upkeep to the cloud provider while keeping application security, configuration, and data governance with our team:

| Responsibility Layer | Self-Managed VM (IaaS) | Render (PaaS) — REMED Setup |
| :--- | :--- | :--- |
| **Physical Hardware & Networking** | Cloud provider | **Render** |
| **Host OS, Kernel & Security Patching** | Your team | **Render** |
| **TLS/HTTPS Certificates & Reverse Proxy** | Your team (e.g., Nginx + Certbot) | **Render** (automatic managed TLS) |
| **Node.js Runtime & Container Orchestration** | Your team (nvm/Node, PM2/systemd) | **Render** (`runtime: node` in `render.yaml`) |
| **Auto-Deploy & Horizontal/Vertical Scaling** | Your team (custom scripts / ASGs) | **Render** (Git-triggered builds & instance scaling) |
| **Build/Start Config & Env Secrets** | Your team | **REMED Team** (`render.yaml`, `NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SECRET_KEY`) |
| **Application Code & Auth/RBAC** | Your team | **REMED Team** (Next.js App Router, `@supabase/ssr`, `src/proxy.ts`) |
| **Data Privacy & Database Governance** | Your team | **REMED Team + Supabase Cloud** ($k \ge 5$ RPCs, schema isolation, RLS) |

---

## 4. Trade-offs & Mitigations

Choosing PaaS introduces minor trade-offs: Render's `free` tier spins down after inactivity (causing cold-start latency on the first request), and we cede low-level OS/kernel tuning. We mitigate vendor lock-in by keeping the application a standard Next.js Node.js service (`npm run build` / `npm run start`) with environment-injected configuration and a self-contained `DATA_MODE=fixtures` mode, allowing portable redeployment to any container host or VM if future compliance or traffic demands require it.
