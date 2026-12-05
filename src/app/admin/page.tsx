import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  CreditCard,
  FileClock,
  Users,
} from "lucide-react";
import { fetchOverview } from "@/lib/data";
import { OverviewCharts } from "@/components/overview-charts";
import {
  PrivacySuppressionAlert,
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

function formatPhp(amount: number): string {
  return `₱${amount.toLocaleString("en-PH", { maximumFractionDigits: 0 })}`;
}

export default async function AdminOverviewPage() {
  const data = await fetchOverview();
  if (data.role !== "ADMIN") return null;

  const kpis = [
    {
      label: "Active Patients (30d)",
      value: data.active_patients_30d.toLocaleString(),
      sub: "De-identified unique cohorts",
      icon: Users,
    },
    {
      label: "Doses Tracked",
      value: data.doses_tracked.toLocaleString(),
      sub: "Validated & scored events",
      icon: Activity,
    },
    {
      label: "Average Adherence",
      value: `${data.avg_adherence.toFixed(1)}%`,
      sub: "Taken vs. scheduled doses",
      icon: CheckCircle2,
    },
    {
      label: "Pending Data Requests",
      value: data.pending_requests.toLocaleString(),
      sub: "Awaiting admin review",
      icon: FileClock,
    },
    {
      label: "Estimated MRR",
      value: formatPhp(data.est_mrr_php),
      sub: `${data.pro_users.toLocaleString()} PRO subscribers`,
      icon: CreditCard,
    },
    {
      label: "Active Contracts",
      value: data.active_contracts.toLocaleString(),
      sub: "B2B & B2G partnerships",
      icon: Briefcase,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Platform Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Medication utilization, data trust health, and institutional operations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <TrustScoreBadge score={data.avg_trust_score} />
          <Button
            nativeButton={false}
            render={<Link href="/admin/mining" />}
            size="sm"
            className="gap-1.5"
          >
            Open Mining
            <ArrowRight className="h-3.5 w-3.5" />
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
              Pending Data Requests
            </CardTitle>
            <CardDescription>
              Partner export requests awaiting privacy and scope approval
            </CardDescription>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/admin/requests" />}
            variant="outline"
            size="sm"
          >
            Review Queue
          </Button>
        </CardHeader>
        <CardContent>
          {data.recent_pending_requests.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No pending data requests right now.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {data.recent_pending_requests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">
                        {req.org_name}
                      </span>
                      <Badge variant="outline" className="text-[11px]">
                        {req.client_type === "BUSINESS_SUBSCRIBER"
                          ? "Business Subscriber"
                          : "Data Buyer"}
                      </Badge>
                      <Badge variant="secondary" className="text-[11px]">
                        {req.format}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {req.medicines_count > 0
                        ? `${req.medicines_count} medicines selected`
                        : "All medicines"}{" "}
                      · {req.date_from} to {req.date_to}
                    </p>
                  </div>
                  <Button
                    nativeButton={false}
                    render={<Link href="/admin/requests" />}
                    variant="outline"
                    size="sm"
                  >
                    Inspect
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
