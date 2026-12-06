import { Check, Lock, Pill, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading, StatusPill } from "./shared";

const pipelineChecks = [
  {
    title: "SHA-256 patient de-identification",
    detail:
      "Mobile app records enter the analytics warehouse with one-way hashed identifiers and zero names, emails, or phone numbers.",
  },
  {
    title: "Philippine FDA formulation verification",
    detail:
      "Every medication entry is normalized against PH FDA brand, generic, and dosage-form classifications.",
  },
  {
    title: "Validation & 0–100 Data Trust Score",
    detail:
      "Automated stage funnels verify timestamps, dose integrity, and recency so partners know the quality of every cohort.",
  },
  {
    title: "Database-level k >= 5 anonymity gate",
    detail:
      "SECURITY DEFINER RPCs and export generators suppress any slice containing fewer than 5 unique patients.",
  },
];

const cohortSamples = [
  {
    left: { name: "Amlodipine", tone: "bg-[#D8F0FA] text-[#00668B]" },
    right: { name: "NCR · Oral Tablet", tone: "bg-[#E0E7FF] text-[#4338CA]" },
    tone: "success" as const,
    result: "k >= 5 Passed",
    detail: "84.2% adherence · Eligible for aggregated CSV & XLSX export.",
  },
  {
    left: { name: "Losartan", tone: "bg-[#DCFCE7] text-[#15803D]" },
    right: {
      name: "Region IV-A · Oral Tablet",
      tone: "bg-[#E0F2FE] text-[#0369A1]",
    },
    tone: "teal" as const,
    result: "Trust 96/100",
    detail: "PH FDA verified · Refill velocity and missed-dose window ready.",
  },
  {
    left: { name: "Insulin Glargine", tone: "bg-[#FFEDD5] text-[#C2410C]" },
    right: { name: "CAR · Small Slice", tone: "bg-[#FEE2E2] text-[#B91C1C]" },
    tone: "warning" as const,
    result: "Suppressed (k < 5)",
    detail:
      "Fewer than 5 unique patients in slice — row automatically withheld.",
  },
];

function CohortChip({
  item,
}: {
  item: { name: string; tone: string };
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-[7px] ${item.tone}`}
      >
        <Pill className="h-3 w-3" />
      </span>
      {item.name}
    </span>
  );
}

export function PrivacySafety() {
  return (
    <section
      id="privacy"
      className="section relative overflow-hidden border-y border-hairline bg-surface"
    >
      <div
        className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 16%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Data trust & privacy"
              title="Six verification gates before a single row is shared."
              lead="REMED separates mobile app operations from institutional analytics. Only verified, k-anonymous medication aggregates reach partner views."
            />

            <div className="mt-8 flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
                What the pipeline enforces
              </span>
              <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
            </div>

            <ul className="mt-4 space-y-4">
              {pipelineChecks.map((check, index) => (
                <li key={check.title} className="group flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success-container text-success ring-1 ring-inset ring-success/15">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="text-[10px] font-extrabold tracking-[0.12em] text-hint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="block text-sm font-bold text-ink">
                        {check.title}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ink-muted">
                      {check.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-info/20 bg-info-container/80 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-info shadow-sm">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <p className="text-xs leading-relaxed text-info">
                <strong className="font-bold">
                  Medication-only data model.
                </strong>{" "}
                REMED exposes utilization, dosage forms, adherence ratios, and
                missed-dose timing—never diagnoses or disease cohorts.
              </p>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--remed-primary) 18%, transparent) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="card relative overflow-hidden">
                <div className="bg-hero h-1.5" aria-hidden="true" />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-primary-container text-primary">
                        <ShieldCheck className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold tracking-[-0.01em] text-ink">
                          k-Anonymity &amp; Trust Gate
                        </h3>
                        <p className="text-[11px] text-ink-muted">
                          Illustrative partner query · Multi-region rollup
                        </p>
                      </div>
                    </div>
                    <StatusPill tone="teal">Illustrative</StatusPill>
                  </div>

                  <div className="mt-4 rounded-2xl border border-hairline bg-surface-variant p-3">
                    <div className="flex items-center justify-between gap-2 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,#004A69,#0883A6)] text-[10px] font-bold text-white">
                          PH
                        </span>
                        <div>
                          <p className="text-xs font-bold text-ink">
                            6-Stage Data Trust Funnel
                          </p>
                          <p className="text-[10px] text-ink-muted">
                            0 PII columns · Medication-only scope
                          </p>
                        </div>
                      </div>
                      <span className="pill pill-neutral">Privacy Gate</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                      {[
                        "01 Collect",
                        "02 Hash",
                        "03 PH FDA",
                        "04 Validate",
                        "05 Score",
                        "06 k >= 5",
                      ].map((stage) => (
                        <div
                          key={stage}
                          className="rounded-lg border border-hairline bg-surface px-1.5 py-1.5 text-center text-[9px] font-bold text-ink"
                        >
                          <span className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full bg-success" />
                          {stage}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {cohortSamples.map((item) => (
                      <div
                        key={`${item.left.name}-${item.right.name}`}
                        className="card-inset p-3"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <CohortChip item={item.left} />
                          <span className="text-xs font-bold text-hint">·</span>
                          <CohortChip item={item.right} />
                          <span className="ml-auto">
                            <StatusPill tone={item.tone}>
                              {item.result}
                            </StatusPill>
                          </span>
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted">
                      <Lock className="h-3.5 w-3.5" />
                      Enforced in PostgreSQL RPCs · Zero PII exposure
                    </span>
                    <span className="pill pill-teal">Privacy Metadata</span>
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
