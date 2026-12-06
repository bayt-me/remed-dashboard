import { LandingPage } from "@/components/landing/LandingPage";
import { getSessionUser } from "@/lib/auth";
import { getDashboardHome } from "@/lib/routing";
import { isFixturesMode } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

async function resolveDashboardHref(): Promise<"/admin" | "/client" | "/login"> {
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );

  if (!isFixturesMode() && !hasSupabaseEnv) {
    return "/login";
  }

  try {
    const user = await getSessionUser();
    return getDashboardHome(user?.role);
  } catch {
    return "/login";
  }
}

export default async function HomePage() {
  const dashboardHref = await resolveDashboardHref();
  return <LandingPage dashboardHref={dashboardHref} />;
}
