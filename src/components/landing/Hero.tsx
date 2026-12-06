import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  Database,
  FileSpreadsheet,
  Lock,
  Mail,
  Pill,
  ShieldCheck,
} from "lucide-react";
import { PARTNER_INVITE_MAILTO } from "./constants";
import { LogoMark, PulseDot, StatusPill } from "./shared";

const trustItems = [
  "k >= 5 anonymity floor",
  "6-stage Data Trust Pipeline",
  "Audited CSV & XLSX exports",
];

const stats = [
  {
    value: "6 stages",
    label: "Data Trust Pipeline",
    detail: "Collect → Hash → FDA → Protect",
  },
  {
    value: "k >= 5",
    label: "Anonymity floor",
    detail: "Small cohorts auto-suppressed",
  },
  {
    value: "10k+",
    label: "PH FDA formulations",
    detail: "Verified catalog matching",
  },
  {
    value: "CSV / XLSX",
    label: "Audited exports",
    detail: "With Privacy Metadata sheet",
  },
];

const previewRows = [
  {
    med: "Amlodipine 5 mg",
    form: "Oral tablet · NCR",
    tone: "bg-[#D8F0FA] text-[#00668B]",
    badge: "84.2% adherence",
    badgeClass: "pill-success",
  },
  {
    med: "Metformin 500 mg",
    form: "Oral tablet · Region IV-A",
    tone: "bg-[#DCFCE7] text-[#15803D]",
    badge: "79.6% adherence",
    badgeClass: "pill-teal",
  },
  {
    med: "Rare pediatric dose (< 5)",
    form: "Cohort size below floor",
    tone: "bg-[#FEF3C7] text-[#B45309]",
    badge: "Suppressed (k < 5)",
    badgeClass: "pill-warning",
  },
];

function TrustScoreRing({
  value = 96,
  size = 86,
  stroke = 8,
}: {
  value?: number;
  size?: number;
  stroke?: number;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#6EE7B7"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="ring-progress"
          style={{ "--ring-circumference": circumference } as React.CSSProperties}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="text-xl font-extrabold leading-none tracking-tight">
          {value}
        </span>
        <span className="mt-0.5 text-[8px] font-bold uppercase tracking-widest text-white/70">
          / 100
        </span>
      </span>
    </div>
  );
}

const dockItems = [
  { label: "Overview", icon: Activity, active: true },
  { label: "Mining", icon: BarChart3, active: false },
  { label: "Trust", icon: ShieldCheck, active: false },
  { label: "Requests", icon: Database, active: false },
  { label: "Exports", icon: FileSpreadsheet, active: false },
];

function PortalTrustPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      <div
        className="relative overflow-hidden rounded-[32px] border border-hairline bg-surface p-3 shadow-phone"
        aria-label="Illustrative REMED B2B and B2G partner trust console preview"
      >
        <div className="rounded-[24px] bg-canvas p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2">
              <LogoMark className="h-7 w-7" />
              <div>
                <p className="text-xs font-extrabold tracking-tight text-ink">
                  Partner Intelligence
                </p>
                <p className="text-[10px] font-semibold text-ink-muted">
                  Illustrative B2B &amp; B2G preview
                </p>
              </div>
            </div>
            <span className="pill pill-teal">
              <PulseDot />
              k &ge; 5 Active
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[22px] bg-hero p-5 text-white">
            <div
              className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-14 -left-10 h-32 w-32 rounded-full bg-mint/15"
              aria-hidden="true"
            />

            <div className="relative flex items-center gap-4">
              <TrustScoreRing />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/65">
                  Data Trust Score
                </p>
                <p className="mt-1 text-base font-extrabold leading-tight">
                  PH FDA Verified Cohort
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/75">
                  SHA-256 de-identified · Zero disease cohorts
                </p>
              </div>
            </div>

            <div className="relative mt-4 grid grid-cols-6 gap-1.5 border-t border-white/15 pt-3 text-center">
              {["Collect", "Hash", "FDA", "Valid", "Score", "Protect"].map(
                (stage, idx) => (
                  <div
                    key={stage}
                    className="rounded-lg bg-white/10 px-1 py-1.5 text-[9px] font-bold text-white/90"
                  >
                    <span className="block text-[8px] text-mint">
                      0{idx + 1}
                    </span>
                    {stage}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {previewRows.map((row) => (
              <div
                key={row.med}
                className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-surface px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${row.tone}`}
                  >
                    <Pill className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink">
                      {row.med}
                    </p>
                    <p className="truncate text-[10px] text-ink-muted">
                      {row.form}
                    </p>
                  </div>
                </div>
                <span className={`pill shrink-0 ${row.badgeClass}`}>
                  {row.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-5 gap-1 rounded-2xl border border-hairline bg-surface p-1.5">
            {dockItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex flex-col items-center gap-1 rounded-xl py-1.5 text-[9px] font-bold ${
                    item.active
                      ? "bg-primary-container text-on-primary-container"
                      : "text-hint"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ dashboardHref }: { dashboardHref: string }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36"
    >
      <div className="absolute inset-0 -z-20 bg-hero-wash" aria-hidden="true" />
      <div
        className="bg-grid-lines absolute inset-x-0 top-0 -z-10 h-[46rem] opacity-70"
        aria-hidden="true"
      />
      <div
        className="animate-drift pointer-events-none absolute -right-40 -top-36 -z-10 h-[38rem] w-[38rem] rounded-full opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 22%, transparent) 0%, transparent 68%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-[26rem] -z-10 h-[26rem] w-[26rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 18%, transparent) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 xl:gap-12">
          <div className="relative z-10">
            <div className="hero-enter" style={{ animationDelay: "0ms" }}>
              <StatusPill
                tone="teal"
                pulse
                icon={<ShieldCheck className="h-3.5 w-3.5" />}
              >
                Invite-only B2B &amp; B2G portal · PH FDA verified
              </StatusPill>
            </div>

            <h1
              className="hero-enter mt-6 text-[clamp(2.7rem,4.3vw+0.5rem,4.45rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-ink"
              style={{ animationDelay: "70ms" }}
            >
              Medication intelligence.
              <br />
              <span className="text-gradient font-display text-[1.08em] font-normal italic tracking-[-0.025em]">
                Privacy guaranteed.
              </span>
            </h1>

            <p
              className="hero-enter mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-muted sm:text-lg"
              style={{ animationDelay: "140ms" }}
            >
              REMED turns real-world adherence logs into verified, k-anonymous
              medication utilization analytics for Philippine healthcare
              businesses, pharma teams, and public health agencies.
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "210ms" }}
            >
              <Link href={dashboardHref} className="btn btn-primary btn-lg">
                Go to Dashboard
                <ArrowRight className="h-[18px] w-[18px]" />
              </Link>
              <a href="#tour" className="btn btn-secondary btn-lg">
                See the portal tour
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={PARTNER_INVITE_MAILTO}
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-bold text-primary transition-colors hover:underline"
              >
                <Mail className="h-4 w-4" />
                Request Partner Invite
              </a>
            </div>

            <ul
              className="hero-enter mt-6 flex flex-wrap gap-x-5 gap-y-2"
              style={{ animationDelay: "280ms" }}
            >
              {trustItems.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted"
                >
                  <Check className="h-3.5 w-3.5 text-success" />
                  {item}
                </li>
              ))}
            </ul>

            <div
              className="hero-enter mt-8 flex max-w-lg items-start gap-3 rounded-2xl border border-hairline bg-surface/85 p-3.5 shadow-card backdrop-blur"
              style={{ animationDelay: "340ms" }}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary">
                <Lock className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink">
                  Strict de-identification, zero disease cohorts.
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">
                  Patient IDs are SHA-256 hashed and groups smaller than 5
                  patients are automatically suppressed across every query and
                  export.
                </p>
              </div>
            </div>
          </div>

          <div
            className="hero-enter relative mx-auto w-full max-w-[30rem] lg:max-w-none"
            style={{ animationDelay: "180ms" }}
          >
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 24%, transparent) 0%, transparent 68%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 sm:h-[28rem] sm:w-[28rem]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20 sm:h-[22rem] sm:w-[22rem]"
              aria-hidden="true"
            />

            <PortalTrustPreview />

            <div className="animate-float pointer-events-none absolute -left-3 top-20 hidden items-center gap-2.5 rounded-2xl border border-hairline bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur sm:flex lg:-left-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success-container text-success">
                <Check className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold text-ink">
                  k &ge; 5 enforced
                </span>
                <span className="block text-[10px] text-ink-muted">
                  Small groups suppressed
                </span>
              </span>
            </div>

            <div
              className="animate-float-slow pointer-events-none absolute -right-3 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-hairline bg-surface/95 px-3 py-2.5 shadow-card backdrop-blur sm:flex lg:-right-5"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-primary">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold text-ink">
                  PH FDA verified
                </span>
                <span className="block text-[10px] text-ink-muted">
                  6-stage trust scored
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[26px] border border-hairline bg-hairline shadow-card lg:mt-16 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-cell bg-surface p-5 sm:p-6">
              <p className="text-[1.5rem] font-extrabold tracking-[-0.04em] text-ink">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
