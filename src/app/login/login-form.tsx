"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { loginAction } from "@/lib/actions/auth";
import { PARTNER_INVITE_MAILTO } from "@/components/landing/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await loginAction({ email, password });
      if (res?.error) {
        toast.error(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label
          htmlFor="email"
          className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted"
        >
          Work email
        </Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-hint"
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@organization.ph"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isPending}
            className="h-11 rounded-xl border-hairline bg-canvas/55 pl-10 pr-3.5 text-sm text-ink placeholder:text-hint focus-visible:bg-surface"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="password"
          className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted"
        >
          Password
        </Label>
        <div className="relative">
          <KeyRound
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-hint"
            aria-hidden="true"
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isPending}
            className="h-11 rounded-xl border-hairline bg-canvas/55 pl-10 pr-11 text-sm text-ink placeholder:text-hint focus-visible:bg-surface"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isPending}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-variant hover:text-ink"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="btn btn-primary w-full rounded-xl!"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            <span>Sign in to REMED Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      <div className="rounded-xl border border-hairline bg-surface-variant/65 px-3.5 py-2.5">
        <div className="flex items-start gap-2 text-xs text-ink-muted">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>
            Access is by organization invitation only. Mobile app patient
            accounts cannot sign in here.{" "}
            <a
              href={PARTNER_INVITE_MAILTO}
              className="font-bold text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
            >
              Request an invite
            </a>
            .
          </span>
        </div>
      </div>
    </form>
  );
}
