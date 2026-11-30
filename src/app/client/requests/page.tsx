import Link from "next/link";
import { Download, FilePlus2 } from "lucide-react";
import { fetchMyRequests } from "@/lib/data";
import { RequestStatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

export default async function ClientRequestsPage() {
  const requests = await fetchMyRequests();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            My Data Requests
          </h1>
          <p className="text-sm text-muted-foreground">
            Monitor review status and download approved k &ge; 5 aggregated datasets.
          </p>
        </div>
        <Button render={<Link href="/client/request" />} className="gap-1.5">
          <FilePlus2 className="h-4 w-4" />
          New Data Request
        </Button>
      </div>

      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Submitted Requests ({requests.length})
          </CardTitle>
          <CardDescription>
            Status lifecycle: Pending &rarr; Approved / Rejected &rarr; Fulfilled
            upon first download.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Submitted</TableHead>
                <TableHead>Date Range &amp; Scope</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Admin Note</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    You have not submitted any data requests yet.
                  </TableCell>
                </TableRow>
              ) : (
                requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                      {new Date(req.created_at).toLocaleDateString("en-PH", {
                        dateStyle: "medium",
                      })}
                    </TableCell>
                    <TableCell>
                      <p className="text-xs font-semibold text-foreground">
                        {req.date_from} to {req.date_to}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Group by: {req.group_by.join(", ")} ·{" "}
                        {req.medicines.length > 0
                          ? `${req.medicines.length} medicines`
                          : "All medicines"}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{req.format}</Badge>
                    </TableCell>
                    <TableCell>
                      <RequestStatusBadge status={req.status} />
                    </TableCell>
                    <TableCell className="max-w-xs text-xs text-muted-foreground">
                      {req.admin_note || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {req.status === "APPROVED" || req.status === "FULFILLED" ? (
                        <Button
                          render={
                            <a
                              href={`/api/requests/${req.id}/download`}
                              download
                            />
                          }
                          size="sm"
                          variant="outline"
                          className="gap-1.5"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
