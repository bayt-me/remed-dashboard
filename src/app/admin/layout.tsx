import { AppShell } from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { isFixturesMode } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("ADMIN");
  return (
    <AppShell user={user} fixturesMode={isFixturesMode()}>
      {children}
    </AppShell>
  );
}
