import Link from "next/link";
import { ArrowRight, ArrowUp, Mail, ShieldCheck } from "lucide-react";
import { NAV_LINKS, PARTNER_INVITE_MAILTO } from "./constants";
import { Logo, StatusPill } from "./shared";

export function Footer({ dashboardHref }: { dashboardHref: string }) {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-surface">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
        aria-hidden="true"
      />
      <div className="container-page py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.4fr_0.75fr_0.8fr_1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex" aria-label="REMED home">
              <Logo
                markClassName="h-10 w-10"
                showTagline
                className="items-start"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              Privacy-protected medication intelligence and audited data exports
              for Philippine B2B and B2G healthcare partners.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusPill tone="neutral">k &ge; 5 Anonymity</StatusPill>
              <StatusPill tone="teal">PH FDA Verified</StatusPill>
            </div>
            <Link href={dashboardHref} className="btn btn-primary btn-sm mt-5">
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
              Overview
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hint">
              Portal Access
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href={dashboardHref}
                  className="text-sm text-ink-muted transition-colors hover:text-primary"
                >
                  Go to Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-sm text-ink-muted transition-colors hover:text-primary"
                >
                  Partner Sign In
                </Link>
              </li>
              <li>
                <a
                  href={PARTNER_INVITE_MAILTO}
                  className="text-sm text-ink-muted transition-colors hover:text-primary"
                >
                  Request Partner Invite
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-sm text-ink-muted transition-colors hover:text-primary"
                >
                  Governance FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <div className="card-inset p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary-container text-primary">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm font-bold text-ink">
                Invite-Only Institutional Portal
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Onboarding is limited to approved healthcare businesses, clinics,
                and government health agencies.
              </p>
              <a
                href={PARTNER_INVITE_MAILTO}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                admin@remed.ph
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[18px] border border-hairline bg-surface-variant px-4 py-3.5">
          <p className="text-[11px] leading-relaxed text-ink-muted">
            <strong className="font-bold text-ink">
              Privacy &amp; governance notice:
            </strong>{" "}
            Metrics shown on this public landing page are illustrative previews.
            Inside the authenticated portal, all analytics enforce k &ge; 5
            anonymity, SHA-256 patient ID de-identification, and strict
            medication-only scope with zero disease cohort or PII exposure.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-hint">
            &copy; 2026 REMED Health Systems. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PARTNER_INVITE_MAILTO}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact team
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-primary"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
