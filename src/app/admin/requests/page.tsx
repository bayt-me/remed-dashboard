import { requireRole } from "@/lib/auth";
import { fetchAdminRequests } from "@/lib/data";
import { AdminRequestsClient } from "./requests-client";

export const dynamic = "force-dynamic";

export default async function AdminRequestsPage() {
  const [, requests] = await Promise.all([
    requireRole("ADMIN"),
    fetchAdminRequests(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Data Requests Queue
        </h1>
        <p className="text-sm text-muted-foreground">
          Review institutional data requests and enforce k &ge; 5 de-identification
          before partners download exports.
        </p>
      </div>

      <AdminRequestsClient requests={requests} />
    </div>
  );
}
