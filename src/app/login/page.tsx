import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { instrumentSerif, manrope } from "@/app/fonts";
import "@/components/landing/landing.css";
import { Logo, LogoMark, StatusPill } from "@/components/landing/shared";
import { getSessionUser } from "@/lib/auth";
import { getDashboardHome } from "@/lib/routing";
import { isFixturesMode } from "@/lib/supabase/server";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

const highlights = [
  {
    icon: ShieldCheck,
    title: "6-Stage Data Trust Pipeline",
    detail: "Verified against the Philippine FDA catalog and quality scored 0–100.",
  },
  {
    icon: Lock,
    title: "Strict k >= 5 Anonymity",
    detail: "SHA-256 patient de-identification with automatic small-group suppression.",
  },
  {
    icon: BarChart3,
    title: "Audited CSV & XLSX Exports",
    detail: "Partner deliverables bundled with an embedded Privacy Metadata worksheet.",
  },
];

export default async function LoginPage() {
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );

  if (isFixturesMode() || hasSupabaseEnv) {
    let user = null;
    try {
      user = await getSessionUser();
    } catch {
      user = null;
    }
    if (user) {
      redirect(getDashboardHome(user.role));
    }
  }

  return (
    <div
      className={`remed-landing ${manrope.variable} ${instrumentSerif.variable} grid min-h-screen lg:grid-cols-[1.04fr_0.96fr]`}
    >
      {/* Left atmospheric clinical panel */}
      <div className="bg-hero relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-mint/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 25% 25%, black, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 25% 25%, black, transparent 80%)",
          }}
          aria-hidden="true"
        />
        <LogoMark
          className="pointer-events-none absolute -bottom-24 -right-20 h-96 w-96 opacity-[0.07]"
          decorative
        />

        <div className="relative flex items-center justify-between gap-4">
          <Link href="/" aria-label="REMED overview" className="inline-flex">
            <Logo markClassName="h-10 w-10" showTagline onDark />
          </Link>
          <StatusPill onDark pulse>
            B2B &amp; B2G Portal
          </StatusPill>
        </div>

        <div className="relative my-auto max-w-lg py-10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-mint">
            Invite-Only Medication Intelligence
          </p>
          <h1 className="mt-4 text-[clamp(2.2rem,3vw,3.1rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
            Privacy-protected medication
            <br />
            <span className="font-display text-[1.08em] font-normal italic tracking-[-0.02em] text-white/95">
              intelligence for Philippine health.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            Turn real-world medication adherence logs into verified, k-anonymous
            utilization analytics for healthcare businesses, public health
            institutions, and REMED administrators.
          </p>

          <div className="mt-8 grid gap-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-mint">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-bold leading-snug text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/70">
          <span>&copy; 2026 REMED Health Systems</span>
          <span>k &ge; 5 · Zero Disease Cohorts</span>
        </div>
      </div>

      {/* Right login form surface */}
      <div className="bg-hero-wash relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:p-12">
        <div
          className="bg-grid-lines pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/90 px-3.5 py-2 text-xs font-bold text-ink-muted shadow-xs backdrop-blur transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to overview
          </Link>

          <Link href="/" className="lg:hidden" aria-label="REMED overview">
            <Logo markClassName="h-8 w-8" />
          </Link>
        </div>

        <div className="relative mx-auto my-auto w-full max-w-md py-8">
          <div className="card overflow-hidden">
            <div className="bg-hero h-1.5" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Partner Sign In
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                Welcome back
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Sign in with your invited B2B, B2G, or administrator credentials.
              </p>

              {!isFixturesMode() && !hasSupabaseEnv ? (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-container px-3.5 py-2.5 text-xs text-warning">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Authentication environment variables are not configured in
                    this environment. Set Supabase env vars or{" "}
                    <code className="font-mono font-semibold">
                      DATA_MODE=fixtures
                    </code>{" "}
                    to sign in.
                  </span>
                </div>
              ) : null}

              <div className="mt-6">
                <LoginForm />
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-ink-muted">
            Protected by role-based access control &amp; 6-stage Data Trust
            governance.
          </p>
        </div>

        <div className="relative text-center text-[11px] text-hint lg:text-left">
          REMED Dashboard · De-identified Medication Analytics Portal
        </div>
      </div>
    </div>
  );
}
