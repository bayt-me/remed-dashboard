import { redirect } from "next/navigation";
import { Activity, ShieldCheck, BarChart3, Lock } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) {
    redirect(user.role === "ADMIN" ? "/admin" : "/client");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left hero panel */}
      <div className="remed-hero-gradient hidden flex-col justify-between p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight">REMED</p>
            <p className="text-xs text-white/80">
              Medication Intelligence &amp; Data Trust
            </p>
          </div>
        </div>

        <div className="max-w-md space-y-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Privacy-protected medication insights for Philippine health partners.
          </h1>
          <p className="text-base leading-relaxed text-white/85">
            Turn real-world medication adherence logs into verified, k-anonymous
            utilization analytics for B2B subscribers, public health institutions,
            and REMED administrators.
          </p>

          <div className="grid gap-3 pt-2 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-xs">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#D8F0FA]" />
              <span>6-stage Data Trust Pipeline verified against PH FDA catalog</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-xs">
              <Lock className="h-5 w-5 shrink-0 text-[#D8F0FA]" />
              <span>Strict de-identification &amp; k &ge; 5 anonymity across every query</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-xs">
              <BarChart3 className="h-5 w-5 shrink-0 text-[#D8F0FA]" />
              <span>Audited CSV &amp; XLSX dataset exports for approved partners</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-white/70">
          &copy; 2026 REMED Health Systems · De-identified Medication Analytics Portal
        </p>
      </div>

      {/* Right login form */}
      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">REMED Dashboard</p>
              <p className="text-xs text-muted-foreground">
                Medication Intelligence
              </p>
            </div>
          </div>

          <Card className="rounded-xl border-border shadow-xs">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight">
                Welcome back
              </CardTitle>
              <CardDescription>
                Sign in with your invited partner or administrator account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LoginForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
