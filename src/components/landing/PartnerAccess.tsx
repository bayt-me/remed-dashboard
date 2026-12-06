import Link from "next/link";
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react";
import { PARTNER_INVITE_MAILTO } from "./constants";
import { LogoMark, StatusPill } from "./shared";

const requirements = [
  "Invite-only partner onboarding (/signup?token=...)",
  "Strict k >= 5 anonymity across all queries & exports",
  "Audited CSV and styled XLSX deliverables",
];

const steps = [
  {
    title: "Request an invite",
    detail: "Email the REMED team with your organization and use case.",
  },
  {
    title: "Redeem your 7-day token",
    detail: "Activate your partner workspace through the signed invite link.",
  },
  {
    title: "Explore & export",
    detail: "Inspect adherence analytics and submit approved dataset requests.",
  },
];

export function PartnerAccess({ dashboardHref }: { dashboardHref: string }) {
  return (
    <section id="access" className="section">
      <div className="container-page">
        <div className="bg-hero relative overflow-hidden rounded-[32px] p-6 text-white shadow-phone ring-1 ring-white/10 sm:p-9 lg:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-mint/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "42px 42px",
              maskImage:
                "radial-gradient(ellipse 70% 60% at 20% 20%, black, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 60% at 20% 20%, black, transparent 75%)",
            }}
            aria-hidden="true"
          />
          <LogoMark
            className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 opacity-[0.07]"
            decorative
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
            <div>
              <StatusPill
                onDark
                pulse
                icon={<ShieldCheck className="h-3.5 w-3.5" />}
              >
                Invite-only B2B &amp; B2G portal
              </StatusPill>

              <h2 className="mt-5 text-[clamp(2rem,3.4vw+0.7rem,3.15rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Bring verified medication
                <br />
                <span className="font-display text-[1.06em] font-normal italic tracking-[-0.02em]">
                  intelligence to your team.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Already have an invited REMED account? Jump straight into your
                workspace. Prospective healthcare businesses and government
                agencies can request an organization invite from our team.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href={dashboardHref} className="btn btn-white btn-lg">
                  Go to Dashboard
                  <ArrowRight className="h-[18px] w-[18px]" />
                </Link>
                <a href={PARTNER_INVITE_MAILTO} className="btn btn-glass btn-lg">
                  <Mail className="h-[18px] w-[18px]" />
                  Request Partner Invite
                </a>
              </div>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {requirements.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-start gap-2 text-xs font-semibold text-white/80"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid gap-2 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[16px] border border-white/15 bg-white/[0.07] p-3 backdrop-blur"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[9px] font-extrabold text-white">
                      {index + 1}
                    </span>
                    <p className="mt-2 text-[11px] font-bold leading-snug text-white">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-white/70">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="download-install-card relative mx-auto w-full max-w-[340px]">
              <div className="rounded-[28px] border border-white/20 bg-white/10 p-4 backdrop-blur">
                <div className="rounded-[22px] bg-white p-5 text-ink">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#00668B]">
                    Partner Access Summary
                  </p>
                  <p className="mt-2 text-lg font-extrabold tracking-tight text-ink">
                    B2B &amp; B2G Portal
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Role-based access for invited pharma, clinic, and public
                    health institutions.
                  </p>

                  <div className="mt-4 space-y-2 text-left">
                    {[
                      "Business Subscribers (B2B)",
                      "Public Health Agencies (B2G)",
                      "Data Trust & Admin Review",
                    ].map((tier) => (
                      <div
                        key={tier}
                        className="flex items-center gap-2 rounded-xl border border-hairline bg-surface-variant/70 px-3 py-2 text-xs font-bold text-ink"
                      >
                        <Check className="h-3.5 w-3.5 text-success" />
                        {tier}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 border-t border-hairline pt-3">
                    <span className="pill pill-teal">k &ge; 5 Enforced</span>
                    <span className="pill pill-neutral">Invite-only</span>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-[14px] border border-white/15 bg-white/[0.07] p-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <p className="text-[10px] leading-relaxed text-white/75">
                    <strong className="font-bold text-white">
                      No public self-signup.
                    </strong>{" "}
                    Every account is provisioned via a verified organization
                    invite token.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
