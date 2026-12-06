import {
  Activity,
  Calendar,
  Check,
  FileSpreadsheet,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHeading, StatusPill } from "./shared";

const gridSamples = [
  "taken",
  "taken",
  "taken",
  "taken",
  "partial",
  "taken",
  "taken",
  "taken",
  "taken",
  "taken",
  "suppressed",
  "taken",
  "taken",
  "taken",
  "taken",
  "partial",
  "taken",
  "taken",
  "taken",
  "taken",
  "taken",
  "taken",
  "taken",
  "suppressed",
  "taken",
  "partial",
  "taken",
  "taken",
] as const;

const cellClass = {
  taken: "bg-success-container",
  partial: "bg-warning-container",
  suppressed: "bg-primary-container",
};

const points = [
  {
    icon: Activity,
    title: "Cohort adherence rings at a glance",
    detail:
      "Review 30-day medication adherence ratios, active cohort status, and Data Trust scores in seconds.",
  },
  {
    icon: Calendar,
    title: "Longitudinal monthly trends",
    detail:
      "Track dose volume and adherence continuity over time without raw patient timelines leaving the database.",
  },
  {
    icon: FileSpreadsheet,
    title: "Audit-ready CSV & XLSX exports",
    detail:
      "Every approved export embeds a Privacy Metadata sheet recording k >= 5 suppression and pipeline freshness.",
  },
  {
    icon: ShieldCheck,
    title: "Suppression clearly accounted for",
    detail:
      "Partners see exactly how many micro-cohorts were withheld to keep small patient groups non-identifiable.",
  },
];

function CohortAdherenceRing({
  value = 82,
  size = 152,
  stroke = 13,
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
      role="img"
      aria-label={`Illustrative ${value} percent cohort adherence ring`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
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
        <span className="text-[2rem] font-extrabold leading-none tracking-[-0.05em]">
          {value}%
        </span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/65">
          Sample
        </span>
      </span>
    </div>
  );
}

export function Insights() {
  return (
    <section id="insights" className="section relative overflow-hidden">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Analytics & exports"
              title="From raw adherence logs to board-ready datasets."
              lead="No cluttered spreadsheets. REMED pairs clean cohort indicators with structured export approvals and transparent suppression counts."
            />

            <ul className="mt-7 space-y-4">
              {points.map((point) => {
                const PointIcon = point.icon;
                return (
                  <li key={point.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-primary-container text-primary">
                      <PointIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-ink">
                        {point.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                        {point.detail}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 border-l-2 border-primary pl-4 text-sm font-semibold italic leading-relaxed text-ink-muted">
              “Institutional insight requires signal you can defend—and privacy
              you can prove.”
            </p>
          </div>

          <Reveal delay={80}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full opacity-50 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 20%, transparent) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="bg-hero relative overflow-hidden rounded-[28px] p-5 text-white shadow-phone sm:p-6">
                <div
                  className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-white/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-mint/10"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/60">
                      Illustrative preview
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em]">
                      Cohort Adherence Summary
                    </h3>
                  </div>
                  <StatusPill onDark pulse>
                    k &ge; 5 verified
                  </StatusPill>
                </div>

                <div className="relative mt-5 flex items-center gap-5">
                  <CohortAdherenceRing />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">
                      PH FDA Verified Medication Cohort
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Sample representation of aggregated adherence and trust
                      scoring before export.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="glass-badge">
                        <Check className="h-3 w-3 text-mint" />
                        SHA-256 hashed
                      </span>
                      <span className="glass-badge">
                        <ShieldCheck className="h-3 w-3 text-mint" />
                        Trust 96/100
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card relative mt-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                      Illustrative 28-slice matrix
                    </p>
                    <p className="mt-1 text-sm font-bold text-ink">
                      Regional adherence &amp; suppression coverage
                    </p>
                  </div>
                  <span className="pill pill-neutral">Sample layout</span>
                </div>

                <div
                  className="mt-4 grid grid-cols-7 gap-1.5"
                  role="img"
                  aria-label="Illustrative 28-slice matrix showing high adherence slices, moderate adherence slices, and suppressed small-group cells."
                >
                  {gridSamples.map((status, index) => (
                    <span
                      key={`${status}-${index}`}
                      className={`aspect-square rounded-[6px] transition-transform duration-200 hover:scale-110 ${cellClass[status]}`}
                    />
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {[
                    ["Optimal (>= 80%)", "bg-success"],
                    ["Moderate (65–79%)", "bg-warning"],
                    ["Suppressed (k < 5)", "bg-primary"],
                  ].map(([label, color]) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-ink-muted"
                    >
                      <span className={`h-2 w-2 rounded-full ${color}`} />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-hairline pt-3">
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      6 stages
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Trust funnel
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      k &ge; 5
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Anonymity gate
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                      CSV / XLSX
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-hint">
                      Audited exports
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
