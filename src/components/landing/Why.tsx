import { Building2, FileCheck2, Lock, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const principles = [
  {
    icon: Lock,
    tone: "tone-teal",
    accent: "var(--remed-primary)",
    title: "k >= 5 by default",
    description:
      "Every SQL RPC and export suppresses cohorts with fewer than 5 unique patients before results leave the warehouse.",
  },
  {
    icon: FileCheck2,
    tone: "tone-indigo",
    accent: "var(--remed-indigo)",
    title: "PH FDA catalog verified",
    description:
      "Medication utilization records are matched against the Philippine FDA formulary for clean dosage form and generic rollups.",
  },
  {
    icon: ShieldCheck,
    tone: "tone-emerald",
    accent: "var(--remed-emerald)",
    title: "6-stage trust scoring",
    description:
      "Each dataset carries a 0–100 Data Trust Score reflecting completeness, validation checks, and source freshness.",
  },
  {
    icon: Building2,
    tone: "tone-coral",
    accent: "var(--remed-coral)",
    title: "Built for B2B & B2G",
    description:
      "Designed for pharma supply planning, clinic networks, and public health teams—strictly focused on medications, never disease cohorts.",
  },
];

export function Why() {
  return (
    <section id="why" className="section relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--remed-mint) 14%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.68fr] lg:items-end">
          <SectionHeading
            eyebrow="Why REMED"
            title="Built for institutional trust, not raw data dumps."
            lead="Healthcare teams and public agencies need real-world adherence signal across Philippine regions—without ever exposing a patient's identity."
          />

          <div className="card-inset relative overflow-hidden p-5 sm:p-6">
            <span
              className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-mint/20 blur-2xl"
              aria-hidden="true"
            />
            <span className="quote-mark block" aria-hidden="true">
              “
            </span>
            <p className="relative mt-2 text-base font-semibold leading-relaxed text-ink">
              Anonymity isn’t an afterthought. It’s enforced at the database gate.
            </p>
            <p className="relative mt-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-px w-5 bg-primary/50" aria-hidden="true" />
              REMED governance principle
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle, index) => {
            const PrincipleIcon = principle.icon;
            return (
              <Reveal key={principle.title} delay={index * 70}>
                <article
                  className="card card-hover feature-card relative h-full p-6"
                  style={
                    {
                      "--feature-accent": principle.accent,
                    } as React.CSSProperties
                  }
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`icon-badge ${principle.tone}`}>
                      <PrincipleIcon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-hairline px-2 text-[10px] font-extrabold tracking-[0.12em] text-hint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-bold tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
