import { Briefcase, Building2, CalendarClock, Landmark } from "lucide-react";
import { fetchContracts } from "@/lib/data";
import { ContractStatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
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

function formatPhp(n: number): string {
  return `₱${n.toLocaleString("en-PH", { maximumFractionDigits: 0 })}`;
}

export default async function AdminContractsPage() {
  const { contracts, totals } = await fetchContracts();

  const kpis = [
    {
      label: "Active Contract Value",
      value: formatPhp(totals.active_value_php),
      sub: `${totals.active_count} active of ${totals.total_count} total`,
      icon: Briefcase,
    },
    {
      label: "Active B2B Value",
      value: formatPhp(totals.b2b_active_value_php),
      sub: "Pharmacy & pharma partners",
      icon: Building2,
    },
    {
      label: "Active B2G Value",
      value: formatPhp(totals.b2g_active_value_php),
      sub: "Public health & government",
      icon: Landmark,
    },
    {
      label: "Expiring Within 60d",
      value: totals.expiring_60d_count.toLocaleString(),
      sub: "Active contracts nearing renewal",
      icon: CalendarClock,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Institutional Contracts
          </h1>
          <p className="text-sm text-muted-foreground">
            B2B and B2G data partnership agreements and annual contract values.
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

      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Partner Agreements ({contracts.length})
          </CardTitle>
          <CardDescription>
            All institutional agreements tracked across B2B and B2G channels
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Partner</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Contract Value</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-semibold text-foreground">
                    {c.partner_name}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        c.partner_type === "B2G"
                          ? "border-primary/30 bg-primary-container text-on-primary-container"
                          : ""
                      }
                    >
                      {c.partner_type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-semibold">
                    {formatPhp(c.value_php)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {c.start_date}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {c.end_date}
                  </TableCell>
                  <TableCell>
                    <ContractStatusBadge status={c.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
