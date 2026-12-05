import { NextResponse } from "next/server";
import { z } from "zod";
import { getFixtureUser } from "@/lib/data/fixtures";
import {
  createSupabaseServerClient,
  isFixturesMode,
} from "@/lib/supabase/server";

const LoginBodySchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  password: z.string().min(1, "Password is required."),
});

/**
 * Authenticates a dashboard user and returns a Bearer access token for API clients.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = LoginBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid login credentials.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  if (isFixturesMode()) {
    const user = getFixtureUser();
    return NextResponse.json(
      {
        access_token: "fixture-token",
        token_type: "bearer",
        user,
      },
      { status: 200 }
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.session) {
    return NextResponse.json(
      { error: error?.message ?? "Invalid email or password." },
      { status: 401 }
    );
  }

  return NextResponse.json(
    {
      access_token: data.session.access_token,
      token_type: "bearer",
      expires_at: data.session.expires_at,
      user: {
        id: data.user.id,
        email: data.user.email,
      },
    },
    { status: 200 }
  );
}
