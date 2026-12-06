"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  Check,
  Database,
  FileSpreadsheet,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHeading, StatusPill } from "./shared";

const filters = [
  { value: "all", label: "All" },
  { value: "b2b", label: "B2B Analytics" },
  { value: "b2g", label: "B2G Public Health" },
  { value: "governance", label: "Governance & Exports" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

const capabilities = [
  {
    category: "b2b" as const,
    icon: BarChart3,
    tone: "tone-teal",
    accent: "var(--remed-primary)",
    label: "B2B Analytics",
    pillTone: "teal" as const,
    title: "Utilization by dosage form",
    description:
      "Track aggregated volume and adherence across tablets, capsules, inhalers, and injectables to support demand forecasting and pharmacy stocking.",
    meta: "PH FDA catalog · Dosage rollups",
  },
  {
    category: "b2b" as const,
    icon: Activity,
    tone: "tone-indigo",
    accent: "var(--remed-indigo)",
    label: "B2B Analytics",
    pillTone: "info" as const,
    title: "Monthly prescription & dose trends",
    description:
      "Monitor longitudinal adherence rates and tracked dose volumes month over month across verified de-identified cohorts.",
    meta: "30-day & monthly trendlines",
  },
  {
    category: "b2g" as const,
    icon: MapPin,
    tone: "tone-emerald",
    accent: "var(--remed-emerald)",
    label: "B2G Public Health",
    pillTone: "success" as const,
    title: "Regional adherence visibility",
    description:
      "Compare regional medication adherence across Philippine regions (NCR, Region IV-A, Region III, and beyond) with small-cell suppression intact.",
    meta: "Regional rollups · k >= 5",
  },
  {
    category: "b2g" as const,
    icon: ShieldCheck,
    tone: "tone-coral",
    accent: "var(--remed-coral)",
    label: "B2G Public Health",
    pillTone: "warning" as const,
    title: "Missed-dose timing patterns",
    description:
      "Identify when doses are most frequently skipped or delayed across regions and schedules without surfacing individual patient profiles.",
    meta: "Zero PII · Schedule timing",
  },
  {
    category: "governance" as const,
    icon: Database,
    tone: "tone-sky",
    accent: "var(--remed-sky)",
    label: "Governance",
    pillTone: "info" as const,
    title: "Approval-gated data requests",
    description:
      "Partners submit scoped dataset requests (filters, date ranges, formats) that move cleanly from Pending to Admin Review to Fulfilled.",
    meta: "Request → Review → Fulfilled",
  },
  {
    category: "governance" as const,
    icon: FileSpreadsheet,
    tone: "tone-amber",
    accent: "var(--remed-warning)",
    label: "Exports",
    pillTone: "warning" as const,
    title: "Audited CSV & XLSX workbooks",
    description:
      "Download streaming CSV or styled Excel workbooks bundled with an embedded Privacy Metadata worksheet documenting k >= 5 suppression counts.",
    meta: "CSV · XLSX + Privacy Metadata",
  },
];

const alsoIncluded = [
  "Invite-only RBAC",
  "SHA-256 ID hashing",
  "Data Trust Score badges",
  "Suppressed group counters",
  "Admin pipeline runner",
  "Audit-ready request logs",
];

export function Capabilities() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visible =
    filter === "all"
      ? capabilities
      : capabilities.filter((item) => item.category === filter);

  const countFor = (value: FilterValue) =>
    value === "all"
      ? capabilities.length
      : capabilities.filter((item) => item.category === value).length;

  return (
    <section id="capabilities" className="section relative">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Every analytical surface built for B2B and B2G teams."
            lead="From interactive medication mining to approval-gated Excel exports, REMED equips healthcare organizations and public agencies with verifiable insight."
          />

          <div className="card-inset flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-primary-container text-primary">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <p className="text-xs leading-relaxed text-ink-muted">
              <strong className="font-bold text-ink">
                Governance comes built in.
              </strong>{" "}
              Every chart and export obeys the same k &ge; 5 suppression and
              invite-only role boundaries.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter capabilities"
            className="flex flex-wrap gap-2"
          >
            {filters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={active}
                  className={`chip ${active ? "chip-active" : ""}`}
                >
                  {item.label}
                  <span
                    className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                      active
                        ? "bg-primary text-white"
                        : "bg-surface-variant text-hint"
                    }`}
                  >
                    {countFor(item.value)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-hint">
            {visible.length}{" "}
            {visible.length === 1 ? "capability" : "capabilities"}
          </p>
        </div>

        <div
          key={filter}
          className="feature-grid mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visible.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 55}>
                <article
                  className="card card-hover feature-card group flex h-full flex-col p-6"
                  style={
                    {
                      "--feature-accent": feature.accent,
                    } as React.CSSProperties
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`icon-badge ${feature.tone}`}>
                      <FeatureIcon className="h-5 w-5" />
                    </span>
                    <StatusPill tone={feature.pillTone}>
                      {feature.label}
                    </StatusPill>
                  </div>

                  <h3 className="mt-5 text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 border-t border-hairline pt-4">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: feature.accent }}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-[0.11em] text-hint">
                      {feature.meta}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-[20px] border border-hairline bg-surface px-4 py-3.5">
          <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
            Also included
          </span>
          {alsoIncluded.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-variant/60 px-2.5 py-1 text-[11px] font-semibold text-ink-muted"
            >
              <Check className="h-3 w-3 text-success" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
