import { CreditCard, Percent, Sparkles, Users } from "lucide-react";
import { fetchSubscriptions } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { SubscriptionsTrendChart } from "./subscriptions-chart";

export const dynamic = "force-dynamic";

function formatPhp(n: number): string {
  return `₱${n.toLocaleString("en-PH", { maximumFractionDigits: 0 })}`;
}

export default async function AdminSubscriptionsPage() {
  const data = await fetchSubscriptions();

  const kpis = [
    {
      label: "FREE (Normal) Users",
      value: data.free_users.toLocaleString(),
      sub: `${data.real_free_users} live mobile + seeded demo`,
      icon: Users,
    },
    {
      label: "PRO Subscribers",
      value: data.pro_users.toLocaleString(),
      sub: `${data.real_pro_users} live mobile + seeded demo`,
      icon: Sparkles,
    },
    {
      label: "PRO Conversion Rate",
      value: `${data.conversion_rate.toFixed(1)}%`,
      sub: `Out of ${data.total_users.toLocaleString()} total mobile users`,
      icon: Percent,
    },
    {
      label: "Estimated MRR",
      value: formatPhp(data.est_mrr_php),
      sub: `PRO count × ₱${data.pro_price_php}/month (estimated)`,
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Subscriptions &amp; Revenue
          </h1>
          <p className="text-sm text-muted-foreground">
            Mobile app FREE vs. PRO tier metrics (dashboard accounts excluded)
            and 12-month conversion trends.
          </p>
        </div>
        <Badge variant="outline" className="w-fit text-xs">
          Read-Only View
        </Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <SubscriptionsTrendChart data={data.monthly_trend} />
    </div>
  );
}
