import Link from "next/link";
import { Activity, AlertCircle, Building2, ShieldCheck } from "lucide-react";
import { checkInviteRpc } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SignupForm } from "./signup-form";

export const dynamic = "force-dynamic";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = "" } = await searchParams;
  const invite = await checkInviteRpc(token);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight">REMED Dashboard</p>
            <p className="text-xs text-muted-foreground">
              Invitation-Only Onboarding
            </p>
          </div>
        </div>

        <Card className="rounded-xl border-border shadow-xs">
          {invite.valid && invite.email ? (
            <>
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary-container text-on-primary-container hover:bg-primary-container">
                    <ShieldCheck className="mr-1 h-3 w-3" />
                    {invite.role}
                  </Badge>
                  {invite.org_name && (
                    <Badge variant="outline" className="gap-1">
                      <Building2 className="h-3 w-3" />
                      {invite.org_name}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl font-bold">
                  Complete your account setup
                </CardTitle>
                <CardDescription>
                  You have been invited to access the REMED Medication Intelligence
                  Dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SignupForm token={token} email={invite.email} />
              </CardContent>
            </>
          ) : (
            <>
              <CardHeader className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger-container text-danger">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl font-bold">
                  Invalid or expired invitation
                </CardTitle>
                <CardDescription>
                  {invite.reason ||
                    "This signup page is available by invitation only. Please request a fresh invite link from a REMED administrator."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  render={<Link href="/login" />}
                  variant="outline"
                  className="w-full"
                >
                  Return to Sign in
                </Button>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
