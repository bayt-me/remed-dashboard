import "server-only";

import { redirect } from "next/navigation";
import { fetchMe } from "@/lib/data";
import type { Role, SessionUser } from "@/lib/data/schemas";
import { getDashboardHome } from "@/lib/routing";
import {
  createSupabaseServerClient,
  getBearerToken,
  isFixturesMode,
} from "@/lib/supabase/server";

export async function getSessionUser(): Promise<SessionUser | null> {
  if (isFixturesMode()) {
    return fetchMe();
  }

  const supabase = await createSupabaseServerClient();
  const bearerToken = await getBearerToken();
  const {
    data: { user },
  } = bearerToken
    ? await supabase.auth.getUser(bearerToken)
    : await supabase.auth.getUser();

  if (!user) return null;

  return fetchMe();
}

export async function requireRole(allowed: Role | Role[]): Promise<SessionUser> {
  const roles = Array.isArray(allowed) ? allowed : [allowed];
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  if (!roles.includes(user.role)) {
    redirect(getDashboardHome(user.role));
  }

  return user;
}
