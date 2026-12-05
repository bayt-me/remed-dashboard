import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FileClock,
  FilePlus2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { fetchOverview } from "@/lib/data";
import { OverviewCharts } from "@/components/overview-charts";
import {
  PrivacySuppressionAlert,
  RequestStatusBadge,
  TrustScoreBadge,
} from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function ClientOverviewPage() {
  const data = await fetchOverview();
  if (data.role !== "CLIENT") return null;

  const readyCount = data.org_requests.approved + data.org_requests.fulfilled;

  const kpis = [
    {
      label: "Active Patients (30d)",
      value: data.active_patients_30d.toLocaleString(),
      sub: "Platform-wide de-identified cohort",
      icon: Users,
    },
    {
      label: "Doses Tracked",
      value: data.doses_tracked.toLocaleString(),
      sub: "Validated medication events",
      icon: Activity,
    },
    {
      label: "Average Adherence",
      value: `${data.avg_adherence.toFixed(1)}%`,
      sub: "Aggregated across k >= 5 groups",
      icon: CheckCircle2,
    },
    {
      label: "Data Trust Score",
      value: `${Math.round(data.avg_trust_score)}/100`,
      sub: "PH FDA verified & freshness scored",
      icon: ShieldCheck,
    },
    {
      label: "Your Org Requests",
      value: data.org_requests.total.toLocaleString(),
      sub: `${data.org_requests.pending} pending review`,
      icon: FileClock,
    },
    {
      label: "Exports Ready",
      value: readyCount.toLocaleString(),
      sub: "Approved or fulfilled datasets",
      icon: Database,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Partner Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            De-identified medication adherence trends and your organization&apos;s data requests.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <TrustScoreBadge score={data.avg_trust_score} />
          <Button
            render={<Link href="/client/request" />}
            size="sm"
            className="gap-1.5"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Request Data
          </Button>
        </div>
      </div>

      <PrivacySuppressionAlert hiddenGroups={data.hidden_groups} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="rounded-xl border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {kpi.label}
                </CardDescription>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-container text-primary">
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold tracking-tight text-foreground">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{kpi.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <OverviewCharts
        monthlyTrend={data.monthly_trend}
        topMedicines={data.top_medicines}
      />

      <Card className="rounded-xl border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Recent Data Requests
            </CardTitle>
            <CardDescription>
              Track approval status and download approved aggregated exports
            </CardDescription>
          </div>
          <Button
            render={<Link href="/client/requests" />}
            variant="outline"
            size="sm"
            className="gap-1"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </CardHeader>
        <CardContent>
          {data.recent_org_requests.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No data requests submitted yet.{" "}
              <Link
                href="/client/request"
                className="font-semibold text-primary hover:underline"
              >
                Create your first request
              </Link>
              .
            </div>
          ) : (
            <div className="divide-y divide-border">
              {data.recent_org_requests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <RequestStatusBadge status={req.status} />
                    <Badge variant="outline">{req.format}</Badge>
                    <span className="text-sm text-foreground">
                      {req.date_from} to {req.date_to}
                    </span>
                  </div>
                  {(req.status === "APPROVED" || req.status === "FULFILLED") && (
                    <Button
                      render={
                        <a
                          href={`/api/requests/${req.id}/download`}
                          download
                        />
                      }
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download {req.format}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
