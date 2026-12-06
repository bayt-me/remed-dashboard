import { Plus } from "lucide-react";
import { PARTNER_INVITE_MAILTO } from "./constants";
import { Reveal, SectionHeading, StatusPill } from "./shared";

const faqs = [
  {
    question: "How is patient privacy protected across B2B and B2G analytics?",
    answer:
      "Mobile app records enter the analytics warehouse with SHA-256 hashed identifiers and zero direct PII (no names, emails, or phone numbers). Every RPC query and dataset export enforces k >= 5 anonymity, automatically suppressing any cohort smaller than 5 unique patients.",
  },
  {
    question: "Does REMED expose disease or diagnostic cohorts?",
    answer:
      "No. REMED follows a strict medication-only analytical model: utilization by dosage form, PH FDA medication trends, regional adherence rates, and missed-dose timing patterns. It never exposes personal diagnoses or disease cohorts.",
  },
  {
    question: "What happens during the 6-stage Data Trust Pipeline?",
    answer:
      "Incoming dose logs pass through six sequential stages: Collect, De-identify (SHA-256), Verify against the Philippine FDA formulation catalog, Validate integrity and timestamps, Score (0–100 Data Trust Score), and Protect (k >= 5 small-group suppression).",
  },
  {
    question: "How do partners request and download custom datasets?",
    answer:
      "Inside the partner portal (/client/request), organizations submit scoped requests specifying region, medicine, date window, and format. Approved requests generate streaming CSV or styled XLSX workbooks bundled with an embedded Privacy Metadata worksheet.",
  },
  {
    question: "How can a healthcare organization or government agency get access?",
    answer:
      "REMED Dashboard is invite-only with no public self-serve signup. Prospective B2B and B2G organizations can email admin@remed.ph to request onboarding, after which an administrator issues a 7-day invite link (/signup?token=...).",
  },
  {
    question: "Who uses REMED B2B vs. B2G views?",
    answer:
      "B2B partners (pharmacies, pharma companies, clinic networks) focus on dosage-form demand, monthly refill velocity, and verified catalog utilization. B2G institutions (public health agencies and researchers) monitor regional adherence patterns without PII.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="section border-t border-hairline bg-surface">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="Clear answers before you request access."
              lead="How the trust pipeline works, what data stays suppressed, and how B2B and B2G partners onboard."
            />

            <div className="mt-6 flex flex-wrap gap-2">
              <StatusPill tone="teal">k &ge; 5 enforced</StatusPill>
              <StatusPill tone="success">Zero disease cohorts</StatusPill>
              <StatusPill tone="info">Invite-only</StatusPill>
            </div>

            <div className="card-inset mt-7 p-4">
              <p className="text-xs leading-relaxed text-ink-muted">
                Ready to evaluate REMED for your organization?{" "}
                <a
                  href={PARTNER_INVITE_MAILTO}
                  className="font-bold text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
                >
                  Request a partner invite
                </a>{" "}
                from our governance team to receive a 7-day onboarding token.
              </p>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="faq-item card group overflow-hidden"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="hidden text-[10px] font-extrabold tracking-[0.12em] text-hint sm:inline">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-bold leading-snug text-ink">
                        {faq.question}
                      </span>
                    </span>
                    <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-variant text-primary transition-colors group-hover:bg-primary-container">
                      <Plus className="faq-icon h-4 w-4 transition-transform duration-200" />
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="border-t border-hairline pt-4 text-sm leading-relaxed text-ink-muted">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
