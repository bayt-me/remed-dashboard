"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Check, Download, Loader2, X } from "lucide-react";
import type { DataRequestItem } from "@/lib/data/schemas";
import { reviewRequestAction } from "@/lib/actions/dashboard";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const STATUS_TABS = ["ALL", "PENDING", "APPROVED", "FULFILLED", "REJECTED"] as const;

export function AdminRequestsClient({
  requests,
}: {
  requests: DataRequestItem[];
}) {
  const [tab, setTab] = useState<string>("ALL");
  const [selected, setSelected] = useState<DataRequestItem | null>(null);
  const [note, setNote] = useState("");
  const [isPending, startTransition] = useTransition();

  const filtered =
    tab === "ALL" ? requests : requests.filter((r) => r.status === tab);

  function openReview(req: DataRequestItem) {
    setSelected(req);
    setNote(req.admin_note ?? "");
  }

  function handleDecision(decision: "APPROVED" | "REJECTED") {
    if (!selected) return;
    startTransition(async () => {
      const res = await reviewRequestAction({
        id: selected.id,
        decision,
        note,
      });
      if (res.ok) {
        toast.success(
          decision === "APPROVED"
            ? "Request approved. Partner can now download the k>=5 export."
            : "Request rejected."
        );
        setSelected(null);
      } else {
        toast.error(res.error || "Could not update request.");
      }
    });
  }

  return (
    <>
      <Card className="rounded-xl border-border">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Partner Export Requests
            </CardTitle>
            <CardDescription>
              Click any row to inspect requested cohorts and approve or reject.
            </CardDescription>
          </div>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              {STATUS_TABS.map((s) => (
                <TabsTrigger key={s} value={s} className="text-xs">
                  {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Scope &amp; Grouping</TableHead>
                <TableHead>Date Range</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No requests match this status filter.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((req) => (
                  <TableRow
                    key={req.id}
                    className="cursor-pointer hover:bg-muted/40"
                    onClick={() => openReview(req)}
                  >
                    <TableCell>
                      <p className="text-sm font-semibold text-foreground">
                        {req.org_name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {req.requested_by_name || "Partner"}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="text-xs font-medium text-foreground">
                        {req.medicines.length > 0
                          ? req.medicines.slice(0, 3).join(", ") +
                            (req.medicines.length > 3
                              ? ` +${req.medicines.length - 3}`
                              : "")
                          : "All medicines"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        By: {req.group_by.join(", ")}
                      </p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                      {req.date_from} &rarr; {req.date_to}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{req.format}</Badge>
                    </TableCell>
                    <TableCell>
                      <RequestStatusBadge status={req.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          openReview(req);
                        }}
                      >
                        {req.status === "PENDING" ? "Review" : "Details"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-xl rounded-xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <DialogTitle>{selected.org_name}</DialogTitle>
                  <RequestStatusBadge status={selected.status} />
                </div>
                <DialogDescription>
                  Submitted{" "}
                  {new Date(selected.created_at).toLocaleString("en-PH", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}{" "}
                  · Format: {selected.format}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm">
                <div className="grid gap-3 rounded-lg bg-muted/50 p-3 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-muted-foreground">Date Range</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {selected.date_from} to {selected.date_to}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-muted-foreground">Group By</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {selected.group_by.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-muted-foreground">Metrics</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {selected.metrics.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-muted-foreground">Regions</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {selected.regions.length > 0
                        ? selected.regions.join(", ")
                        : "All regions"}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="font-semibold text-muted-foreground">Medicines</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {selected.medicines.length > 0
                        ? selected.medicines.join(", ")
                        : "All medicines"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Stated Purpose
                  </p>
                  <p className="mt-1 rounded-lg border border-border bg-card p-3 text-sm text-foreground">
                    {selected.purpose}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="admin-note">Reviewer Note</Label>
                  <Textarea
                    id="admin-note"
                    rows={3}
                    placeholder="Add privacy review feedback or approval conditions..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    disabled={selected.status !== "PENDING" || isPending}
                  />
                </div>
              </div>

              {(selected.status === "PENDING" ||
                selected.status === "APPROVED" ||
                selected.status === "FULFILLED") && (
                <DialogFooter className="gap-2 sm:justify-between">
                  {(selected.status === "APPROVED" ||
                    selected.status === "FULFILLED") && (
                    <Button
                      nativeButton={false}
                      render={
                        <a
                          href={`/api/requests/${selected.id}/download`}
                          download
                        />
                      }
                      variant="outline"
                      className="gap-1.5"
                    >
                      <Download className="h-4 w-4" />
                      Download {selected.format}
                    </Button>
                  )}

                  {selected.status === "PENDING" && (
                    <div className="flex w-full justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isPending}
                        onClick={() => handleDecision("REJECTED")}
                        className="gap-1.5 border-danger/40 text-danger hover:bg-danger-container hover:text-danger"
                      >
                        {isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                        Reject
                      </Button>
                      <Button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDecision("APPROVED")}
                        className="gap-1.5 bg-primary text-primary-foreground"
                      >
                        {isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                        Approve
                      </Button>
                    </div>
                  )}
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
