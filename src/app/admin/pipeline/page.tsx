import {
  CheckCircle2,
  Database,
  FileCheck,
  Fingerprint,
  Gauge,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { fetchPipelineStatus } from "@/lib/data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { RunPipelineButton } from "./run-pipeline-button";

export const dynamic = "force-dynamic";

function pct(part: number, total: number): string {
  if (!total) return "0.0%";
  return `${((part / total) * 100).toFixed(1)}%`;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function AdminPipelinePage() {
  const { latest, runs } = await fetchPipelineStatus();

  const collect = latest?.stage_counts.collect ?? 0;
  const stages = [
    {
      step: 1,
      name: "Collect",
      desc: "Synced mobile & staging logs",
      count: collect,
      retained: "100%",
      icon: Database,
    },
    {
      step: 2,
      name: "De-identify",
      desc: "SHA-256 hash IDs, strip PII",
      count: latest?.stage_counts.deidentify ?? 0,
      retained: pct(latest?.stage_counts.deidentify ?? 0, collect),
      icon: Fingerprint,
    },
    {
      step: 3,
      name: "Verify",
      desc: latest?.catalog_fallback
        ? "Matched fallback catalog"
        : "Matched PH FDA catalog",
      count: latest?.stage_counts.verify_passed ?? 0,
      retained: pct(latest?.stage_counts.verify_passed ?? 0, collect),
      icon: FileCheck,
    },
    {
      step: 4,
      name: "Validate",
      desc: "Range, dedup & dose checks",
      count: latest?.stage_counts.validate_passed ?? 0,
      retained: pct(latest?.stage_counts.validate_passed ?? 0, collect),
      icon: CheckCircle2,
    },
    {
      step: 5,
      name: "Score",
      desc: "0–100 trust & freshness score",
      count: latest?.stage_counts.scored ?? 0,
      retained: pct(latest?.stage_counts.scored ?? 0, collect),
      icon: Gauge,
    },
    {
      step: 6,
      name: "Protect",
      desc: "k < 5 groups suppressed",
      count: latest?.stage_counts.protected_groups_suppressed ?? 0,
      retained: `${latest?.stage_counts.protected_rows_suppressed ?? 0} rows masked`,
      icon: Lock,
    },
  ];

  const failures = latest
    ? [
        {
          label: "Future scheduled timestamp",
          count: latest.failure_reasons.future_timestamp,
          action: "Dropped in Stage 4",
        },
        {
          label: "Older than 2 years",
          count: latest.failure_reasons.too_old,
          action: "Dropped in Stage 4",
        },
        {
          label: "Logged before scheduled − 1d",
          count: latest.failure_reasons.logged_before_scheduled,
          action: "Dropped in Stage 4",
        },
        {
          label: "Empty dose string",
          count: latest.failure_reasons.empty_dose,
          action: "Dropped in Stage 4",
        },
        {
          label: "Duplicate event key",
          count: latest.failure_reasons.duplicate,
          action: "Dropped in Stage 4",
        },
        {
          label: "Unverified medicine name",
          count: latest.failure_reasons.unverified_medicine,
          action: "Kept with lower trust score",
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Data Trust Pipeline
          </h1>
          <p className="text-sm text-muted-foreground">
            6-stage de-identification, Philippine FDA verification, validation,
            trust scoring, and k-anonymity protection.
          </p>
        </div>
        <RunPipelineButton />
      </div>

      {latest?.catalog_fallback && (
        <Alert className="rounded-xl border-warning/40 bg-warning-container/60">
          <ShieldAlert className="h-4 w-4 text-warning" />
          <AlertTitle className="text-sm font-semibold text-warning">
            Fallback Formulary Active
          </AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground">
            `public.ph_drug_catalog` had 0 rows on the last run, so Stage 3
            verified medicine names against `analytics.medicines`.
          </AlertDescription>
        </Alert>
      )}

      {/* 6-Stage Horizontal Funnel */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stages.map((stage) => {
          const Icon = stage.icon;
          return (
            <Card key={stage.step} className="rounded-xl border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className="bg-primary-container text-[11px] font-semibold text-on-primary-container"
                  >
                    Stage {stage.step}
                  </Badge>
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <CardTitle className="pt-2 text-base font-bold">
                  {stage.name}
                </CardTitle>
                <CardDescription className="text-xs">
                  {stage.desc}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold tracking-tight text-foreground">
                  {stage.count.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-medium text-primary">
                  {stage.retained}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Failure Reasons & Recent Runs */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="rounded-xl border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Validation &amp; Verification Findings
            </CardTitle>
            <CardDescription>
              Breakdown of flagged or dropped records from the latest run
            </CardDescription>
          </CardHeader>
          <CardContent>
            {failures.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No pipeline runs recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {failures.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <div>
                      <p className="font-medium text-foreground">{f.label}</p>
                      <p className="text-xs text-muted-foreground">{f.action}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        f.count > 0
                          ? "border-warning/40 bg-warning-container text-warning"
                          : "text-muted-foreground"
                      }
                    >
                      {f.count.toLocaleString()}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Recent Pipeline Runs
            </CardTitle>
            <CardDescription>
              Last 10 executions of `analytics.refresh_from_app()`
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Started</TableHead>
                  <TableHead className="text-right">Collected</TableHead>
                  <TableHead className="text-right">Verified</TableHead>
                  <TableHead className="text-right">Valid / Scored</TableHead>
                  <TableHead className="text-right">k&lt;5 Suppressed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {runs.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="py-8 text-center text-sm text-muted-foreground"
                    >
                      No runs yet. Click &ldquo;Run pipeline&rdquo; above.
                    </TableCell>
                  </TableRow>
                ) : (
                  runs.map((run) => (
                    <TableRow key={run.id}>
                      <TableCell className="text-xs font-medium">
                        {formatDateTime(run.started_at)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {run.stage_counts.collect.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {run.stage_counts.verify_passed.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {run.stage_counts.scored.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {run.stage_counts.protected_groups_suppressed.toLocaleString()}{" "}
                        groups
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
