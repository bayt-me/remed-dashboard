"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { redeemInviteSignupAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignupForm({
  token,
  email,
}: {
  token: string;
  email: string;
}) {
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    startTransition(async () => {
      const res = await redeemInviteSignupAction({
        token,
        fullName,
        password,
        confirmPassword,
      });
      if (res?.error) {
        toast.error(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="invite-email">Invited email</Label>
        <Input
          id="invite-email"
          type="email"
          value={email}
          disabled
          className="h-10 rounded-lg bg-muted/60"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="full-name">Full name</Label>
        <Input
          id="full-name"
          type="text"
          placeholder="Dr. Maria Clara"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          minLength={2}
          disabled={isPending}
          className="h-10 rounded-lg"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password (min 8 characters)</Label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          disabled={isPending}
          className="h-10 rounded-lg"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="confirm-password">Confirm password</Label>
        <Input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
          disabled={isPending}
          className="h-10 rounded-lg"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="h-10 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          "Activate invited account"
        )}
      </Button>
    </form>
  );
}
