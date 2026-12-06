"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { fetchMe } from "@/lib/data";
import { getDashboardHome } from "@/lib/routing";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  createSupabaseServerClient,
  isFixturesMode,
} from "@/lib/supabase/server";

const LoginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export async function loginAction(input: {
  email: string;
  password: string;
}): Promise<{ error?: string }> {
  if (isFixturesMode()) {
    const me = await fetchMe();
    redirect(getDashboardHome(me?.role));
  }

  const parsed = LoginSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid credentials." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email.trim().toLowerCase(),
    password: parsed.data.password,
  });

  if (error) {
    return { error: error.message || "Invalid email or password." };
  }

  const { data: me, error: meError } = await supabase.rpc("dash_me");
  if (meError) {
    if (meError.code === "PGRST202") {
      return {
        error:
          "Database not set up yet: run the SQL in supabase/README.md before signing in.",
      };
    }
    return { error: meError.message };
  }

  if (!me) {
    await supabase.auth.signOut();
    return {
      error:
        "This account does not have REMED Dashboard access. Access is by invitation only.",
    };
  }

  const role = (me as { role?: string }).role;
  redirect(role === "ADMIN" ? "/admin" : "/client");
}

export async function signOutAction(): Promise<void> {
  if (!isFixturesMode()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}

const SignupSchema = z
  .object({
    token: z.string().min(1, "Missing invite token."),
    fullName: z.string().trim().min(2, "Enter your full name."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Confirm your password."),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export async function redeemInviteSignupAction(input: {
  token: string;
  fullName: string;
  password: string;
  confirmPassword: string;
}): Promise<{ error?: string }> {
  if (isFixturesMode()) {
    const me = await fetchMe();
    redirect(getDashboardHome(me?.role));
  }

  const parsed = SignupSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid signup input." };
  }

  const admin = createSupabaseAdminClient();

  // Verify invite first using service client
  const { data: checkRaw, error: checkErr } = await admin.rpc(
    "dash_check_invite",
    { p_token: parsed.data.token }
  );

  if (checkErr) {
    return { error: checkErr.message };
  }

  const invite = checkRaw as {
    valid: boolean;
    reason?: string;
    email?: string;
    role?: string;
  };

  if (!invite?.valid || !invite.email) {
    return { error: invite?.reason || "Invite link is invalid or expired." };
  }

  // Step 1: Create Supabase Auth user with email confirmed
  const { data: created, error: createErr } =
    await admin.auth.admin.createUser({
      email: invite.email,
      password: parsed.data.password,
      email_confirm: true,
      user_metadata: {
        full_name: parsed.data.fullName,
      },
    });

  if (createErr || !created.user) {
    return {
      error:
        createErr?.message ||
        "Could not create account. This email may already be registered.",
    };
  }

  // Step 2: Redeem invite and enroll user in dashboard.dashboard_users
  const { error: redeemErr } = await admin.rpc("dash_redeem_invite", {
    p_token: parsed.data.token,
    p_user_id: created.user.id,
    p_full_name: parsed.data.fullName,
  });

  if (redeemErr) {
    // Rollback auth user if invite redemption failed
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: redeemErr.message || "Failed to redeem invite." };
  }

  // Step 3: Sign in and redirect
  const supabase = await createSupabaseServerClient();
  const { error: signInErr } = await supabase.auth.signInWithPassword({
    email: invite.email,
    password: parsed.data.password,
  });

  if (signInErr) {
    redirect("/login");
  }

  redirect(invite.role === "ADMIN" ? "/admin" : "/client");
}
