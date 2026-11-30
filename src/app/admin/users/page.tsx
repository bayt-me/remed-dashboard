import { requireRole } from "@/lib/auth";
import { fetchUsersInvites } from "@/lib/data";
import { UsersInvitesClient } from "./users-client";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const [user, data] = await Promise.all([
    requireRole("ADMIN"),
    fetchUsersInvites(),
  ]);

  return <UsersInvitesClient data={data} currentUserId={user.user_id} />;
}
