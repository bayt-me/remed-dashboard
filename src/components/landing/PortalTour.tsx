"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  Database,
  Landmark,
  Layers,
  MapPin,
} from "lucide-react";
import { PulseDot, Reveal, SectionHeading, StatusPill } from "./shared";

const tourTabs = [
  {
    id: "b2b" as const,
    tab: "B2B Partners",
    icon: Building2,
    eyebrow: "Pharma · Clinics · Pharmacies",
    title: "Track medication demand by dosage form and velocity.",
    description:
      "Explore PH FDA verified medication utilization across tablets, capsules, and inhalers, inspect monthly refill trends, and request audited CSV or XLSX datasets for commercial and clinical planning.",
    points: [
      "Utilization breakdowns by generic name and dosage form",
      "Monthly dose volume and adherence trendlines",
      "Scoped data request builder with CSV & XLSX export",
    ],
  },
  {
    id: "b2g" as const,
    tab: "B2G Public Health",
    icon: Landmark,
    eyebrow: "Health Agencies · LGUs · Researchers",
    title: "Monitor regional adherence without touching patient identity.",
    description:
      "Compare adherence rates and missed-dose patterns across Philippine regions to guide public health outreach—backed by database-level k >= 5 anonymity and zero disease cohort exposure.",
    points: [
      "Regional adherence rollups across NCR, IV-A, III, VII, and more",
      "Missed-dose timing heatmaps with zero PII columns",
      "Automatic suppression of any cohort smaller than 5 patients",
    ],
  },
  {
    id: "admin" as const,
    tab: "Trust & Operations",
    icon: Layers,
    eyebrow: "Pipeline · Approvals · Invites",
    title: "Six-stage governance from mobile log to partner export.",
    description:
      "REMED administrators run the 6-stage Data Trust Pipeline, review partner dataset requests, manage institutional contracts, and issue 7-day invite tokens for verified organizations.",
    points: [
      "6-stage funnel telemetry with 0–100 Data Trust scoring",
      "Approval-gated request workflow (Pending → Approved → Fulfilled)",
      "Invite-only partner onboarding via signed 7-day tokens",
    ],
  },
] as const;

type TourId = (typeof tourTabs)[number]["id"];

function B2BMockup() {
  return (
    <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(155deg,#022B3B_0%,#004A69_58%,#00668B_100%)] p-5 text-white shadow-phone sm:p-6">
      <div
        className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between text-[10px] font-semibold text-white/70">
        <span>/client/mining · Illustrative</span>
        <span className="inline-flex items-center gap-1.5">
          <PulseDot className="text-mint" />
          B2B Workspace
        </span>
      </div>

      <div className="relative mt-5">
        <span className="glass-badge">
          <Building2 className="h-3 w-3" />
          Dosage Form Utilization
        </span>

        <div className="mt-4 space-y-2.5">
          {[
            {
              label: "Oral Tablets",
              share: "68%",
              width: "68%",
              count: "31.5k doses",
            },
            {
              label: "Capsules",
              share: "19%",
              width: "38%",
              count: "8.8k doses",
            },
            {
              label: "Inhalers & Sprays",
              share: "13%",
              width: "26%",
              count: "6.1k doses",
            },
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{row.label}</span>
                <span className="text-mint">{row.share}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-mint"
                  style={{ width: row.width }}
                />
              </div>
              <p className="mt-1.5 text-[10px] text-white/70">
                {row.count} · PH FDA verified · k &ge; 5
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.08] px-3.5 py-2.5">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-white/65">
              3-Month Velocity
            </p>
            <p className="text-xs font-extrabold text-white">
              +16.4% tracked doses
            </p>
          </div>
          <svg
            viewBox="0 0 96 28"
            className="h-7 w-24 text-mint"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 22 C 18 20, 28 14, 44 16 C 58 18, 72 8, 94 4"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="94" cy="4" r="3" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function B2GMockup() {
  return (
    <div className="card relative overflow-hidden">
      <div className="bg-hero h-1.5" aria-hidden="true" />
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-container text-primary">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-ink">
                Regional Adherence Rollup
              </p>
              <p className="text-[10px] text-ink-muted">
                Illustrative B2G public health view
              </p>
            </div>
          </div>
          <StatusPill tone="success">Zero PII</StatusPill>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            {
              region: "NCR",
              adherence: "84.1%",
              width: "84%",
              status: "Optimal",
              tone: "pill-success",
            },
            {
              region: "Region IV-A",
              adherence: "81.6%",
              width: "82%",
              status: "Stable",
              tone: "pill-teal",
            },
            {
              region: "Region III",
              adherence: "78.4%",
              width: "78%",
              status: "Monitor",
              tone: "pill-info",
            },
            {
              region: "Sub-group (< 5)",
              adherence: "—",
              width: "0%",
              status: "Suppressed",
              tone: "pill-warning",
            },
          ].map((row) => (
            <div key={row.region} className="card-inset px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-ink">{row.region}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-ink">
                    {row.adherence}
                  </span>
                  <span className={`pill ${row.tone}`}>{row.status}</span>
                </div>
              </div>
              {row.width !== "0%" ? (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: row.width }}
                  />
                </div>
              ) : (
                <p className="mt-1 text-[10px] text-ink-muted">
                  Withheld automatically by k &ge; 5 gate
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminMockup() {
  return (
    <div className="card relative overflow-hidden">
      <div className="bg-hero h-1.5" aria-hidden="true" />
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-container text-primary">
              <Database className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-ink">
                Export Approval &amp; Trust Funnel
              </p>
              <p className="text-[10px] text-ink-muted">
                Illustrative admin governance queue
              </p>
            </div>
          </div>
          <StatusPill tone="teal">RBAC Guarded</StatusPill>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { step: "1. Request", desc: "Scoped filters" },
            { step: "2. Review", desc: "Admin checks k >= 5" },
            { step: "3. Fulfill", desc: "Signed CSV / XLSX" },
          ].map((item) => (
            <div key={item.step} className="card-inset p-3 text-center">
              <p className="text-[11px] font-extrabold text-primary">
                {item.step}
              </p>
              <p className="mt-1 text-[10px] text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-hairline bg-surface-variant/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink">
              Privacy Metadata Worksheet
            </span>
            <span className="pill pill-success">Included in XLSX</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
            Documents k-anonymity floor (k &ge; 5), suppressed row counts, PH
            FDA verification ratio, and request audit ID inside every workbook.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-hairline pt-2.5 text-center">
            <div>
              <p className="text-xs font-extrabold text-ink">k &ge; 5</p>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-hint">
                Floor
              </p>
            </div>
            <div>
              <p className="text-xs font-extrabold text-ink">SHA-256</p>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-hint">
                Hashing
              </p>
            </div>
            <div>
              <p className="text-xs font-extrabold text-ink">7-day</p>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-hint">
                Invites
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortalTour({ dashboardHref }: { dashboardHref: string }) {
  const [activeId, setActiveId] = useState<TourId>("b2b");
  const activeIndex = tourTabs.findIndex((item) => item.id === activeId);
  const current = tourTabs[activeIndex] ?? tourTabs[0];
  const ActiveIcon = current.icon;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tourTabs.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + tourTabs.length) % tourTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tourTabs.length - 1;

    setActiveId(tourTabs[nextIndex].id);
    const tabs =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]'
      );
    tabs?.[nextIndex]?.focus();
  };

  const step = (delta: number) => {
    const nextIndex = (activeIndex + delta + tourTabs.length) % tourTabs.length;
    setActiveId(tourTabs[nextIndex].id);
  };

  return (
    <section
      id="tour"
      className="section relative overflow-hidden border-y border-hairline bg-surface"
    >
      <div
        className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-16 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 16%, transparent) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Portal tour"
          title="One trust architecture, tailored to each partner role."
          lead="Switch views to see how B2B partners, B2G public health agencies, and REMED administrators work inside the portal."
          align="center"
        />

        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="Portal audience views"
            className="mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-hairline bg-surface p-1 shadow-card"
          >
            {tourTabs.map((item, index) => {
              const Icon = item.icon;
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  id={`tour-tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="tour-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all duration-300 ${
                    selected
                      ? "bg-hero text-white shadow-[0_8px_18px_-8px_rgba(0,102,139,0.7)]"
                      : "text-ink-muted hover:bg-surface-variant hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id="tour-panel"
          role="tabpanel"
          aria-labelledby={`tour-tab-${current.id}`}
          className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-16"
        >
          <div key={`copy-${current.id}`} className="animate-fade-up">
            <StatusPill
              tone="teal"
              icon={<ActiveIcon className="h-3.5 w-3.5" />}
            >
              {current.eyebrow}
            </StatusPill>
            <h3 className="mt-4 text-[clamp(1.6rem,2.4vw+0.7rem,2.35rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink">
              {current.title}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              {current.description}
            </p>

            <ul className="mt-6 space-y-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-container text-success ring-1 ring-inset ring-success/15">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-muted">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href={dashboardHref} className="btn btn-primary btn-sm">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Previous portal view"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Next portal view"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2" aria-hidden="true">
                {tourTabs.map((item, index) => (
                  <span
                    key={item.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-7 bg-primary"
                        : "w-1.5 bg-outline/70"
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs font-semibold text-hint">
                Step {activeIndex + 1} of {tourTabs.length}
              </span>
            </div>
          </div>

          <div
            key={`mockup-${current.id}`}
            className="moment-stage animate-fade-up relative mx-auto w-full max-w-[440px]"
            style={{ animationDelay: "60ms" }}
          >
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 18%, transparent) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] border border-primary/10"
              aria-hidden="true"
            />
            {activeId === "b2b" ? <B2BMockup /> : null}
            {activeId === "b2g" ? <B2GMockup /> : null}
            {activeId === "admin" ? <AdminMockup /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
