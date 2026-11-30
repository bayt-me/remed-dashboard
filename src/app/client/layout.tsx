import { AppShell } from "@/components/app-shell";
import { requireRole } from "@/lib/auth";
import { isFixturesMode } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole("CLIENT");
  return (
    <AppShell user={user} fixturesMode={isFixturesMode()}>
      {children}
    </AppShell>
  );
}
