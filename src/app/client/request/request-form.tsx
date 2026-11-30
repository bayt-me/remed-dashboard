"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Send, ShieldCheck } from "lucide-react";
import { createDataRequestAction } from "@/lib/actions/dashboard";
import {
  ALLOWED_DOSAGE_FORMS,
  ALLOWED_GROUP_BY,
  ALLOWED_METRICS,
} from "@/lib/data/schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RequestDataForm({
  availableMedicines,
  availableRegions,
  defaultDateFrom,
  defaultDateTo,
}: {
  availableMedicines: string[];
  availableRegions: string[];
  defaultDateFrom: string;
  defaultDateTo: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [medicines, setMedicines] = useState<string[]>([]);
  const [dosageForms, setDosageForms] = useState<string[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [metrics, setMetrics] = useState<
    ("patient_count" | "dose_count" | "adherence_rate" | "missed_dose_rate")[]
  >(["patient_count", "dose_count", "adherence_rate"]);
  const [groupBy, setGroupBy] = useState<
    ("medicine" | "dosage_form" | "month" | "age_band" | "region" | "sex")[]
  >(["medicine", "region"]);
  const [dateFrom, setDateFrom] = useState(defaultDateFrom);
  const [dateTo, setDateTo] = useState(defaultDateTo);
  const [purpose, setPurpose] = useState("");
  const [format, setFormat] = useState<"CSV" | "XLSX">("CSV");

  function toggleString(list: string[], value: string, setter: (v: string[]) => void) {
    if (list.includes(value)) {
      setter(list.filter((x) => x !== value));
    } else {
      setter([...list, value]);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await createDataRequestAction({
        medicines,
        dosage_forms: dosageForms,
        metrics,
        group_by: groupBy,
        date_from: dateFrom,
        date_to: dateTo,
        regions,
        purpose,
        format,
      });

      if (res.ok) {
        toast.success("Data request submitted for admin review.");
        router.push("/client/requests");
      } else {
        toast.error(res.error || "Could not submit request.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Scope & Filters */}
        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              1. Dataset Scope &amp; Filters
            </CardTitle>
            <CardDescription>
              Leave medicines, dosage forms, or regions unchecked to include all
              available cohorts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="req-from">Start Date</Label>
                <Input
                  id="req-from"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  required
                  className="rounded-lg"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="req-to">End Date</Label>
                <Input
                  id="req-to"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  required
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Dosage Forms (optional)</Label>
              <div className="flex flex-wrap gap-3">
                {ALLOWED_DOSAGE_FORMS.map((form) => (
                  <label
                    key={form}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs font-medium capitalize hover:bg-muted/50"
                  >
                    <Checkbox
                      checked={dosageForms.includes(form)}
                      onCheckedChange={() =>
                        toggleString(dosageForms, form, setDosageForms)
                      }
                    />
                    <span>{form}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Regions (optional)</Label>
              <div className="grid max-h-40 grid-cols-2 gap-2 overflow-y-auto rounded-lg border border-border p-3">
                {availableRegions.map((reg) => (
                  <label
                    key={reg}
                    className="flex cursor-pointer items-center gap-2 text-xs"
                  >
                    <Checkbox
                      checked={regions.includes(reg)}
                      onCheckedChange={() =>
                        toggleString(regions, reg, setRegions)
                      }
                    />
                    <span>{reg}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Medicines (optional)</Label>
              <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto rounded-lg border border-border p-3">
                {availableMedicines.map((med) => (
                  <label
                    key={med}
                    className="flex cursor-pointer items-center gap-2 text-xs"
                  >
                    <Checkbox
                      checked={medicines.includes(med)}
                      onCheckedChange={() =>
                        toggleString(medicines, med, setMedicines)
                      }
                    />
                    <span className="truncate">{med}</span>
                  </label>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Aggregation & Delivery */}
        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              2. Aggregated Metrics &amp; Delivery
            </CardTitle>
            <CardDescription>
              All exports return de-identified aggregates only (k &ge; 5 per row).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label>Metrics (select at least one)</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {ALLOWED_METRICS.map((m) => (
                  <label
                    key={m.id}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted/50"
                  >
                    <Checkbox
                      checked={metrics.includes(m.id)}
                      onCheckedChange={() => {
                        if (metrics.includes(m.id)) {
                          setMetrics(metrics.filter((x) => x !== m.id));
                        } else {
                          setMetrics([...metrics, m.id]);
                        }
                      }}
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Group By Dimensions (select at least one)</Label>
              <div className="grid gap-2 sm:grid-cols-3">
                {ALLOWED_GROUP_BY.map((g) => (
                  <label
                    key={g.id}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted/50"
                  >
                    <Checkbox
                      checked={groupBy.includes(g.id)}
                      onCheckedChange={() => {
                        if (groupBy.includes(g.id)) {
                          setGroupBy(groupBy.filter((x) => x !== g.id));
                        } else {
                          setGroupBy([...groupBy, g.id]);
                        }
                      }}
                    />
                    <span>{g.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Export Format</Label>
              <div className="flex gap-3">
                {(["CSV", "XLSX"] as const).map((fmt) => (
                  <label
                    key={fmt}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      format === fmt
                        ? "border-primary bg-primary-container text-on-primary-container"
                        : "border-border bg-card text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      value={fmt}
                      checked={format === fmt}
                      onChange={() => setFormat(fmt)}
                      className="sr-only"
                    />
                    <span>{fmt === "CSV" ? "CSV (.csv)" : "Excel (.xlsx)"}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="req-purpose">
                Research / Business Purpose (min 20 characters)
              </Label>
              <Textarea
                id="req-purpose"
                rows={4}
                placeholder="Explain how your organization will use this de-identified medication utilization dataset..."
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                required
                minLength={20}
                className="rounded-lg"
              />
            </div>

            <div className="flex items-start gap-2 rounded-lg bg-primary-container/60 p-3 text-xs text-on-primary-container">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                Your request will be reviewed by a REMED administrator. Once
                approved, you can download the k &ge; 5 aggregated file directly
                from <strong>My Requests</strong>.
              </span>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="w-full gap-2 rounded-lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting request...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Data Request
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
