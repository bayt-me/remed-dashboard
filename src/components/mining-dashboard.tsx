"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import { Filter, Loader2, RotateCcw } from "lucide-react";
import type { MiningData } from "@/lib/data/schemas";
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
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const PIE_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const dosesConfig = {
  doses: { label: "Doses Logged", color: "var(--chart-1)" },
} satisfies ChartConfig;

const prescriptionsConfig = {
  prescriptions: { label: "Active Prescriptions", color: "var(--chart-2)" },
} satisfies ChartConfig;

const adherenceConfig = {
  adherence_rate: { label: "Adherence (%)", color: "var(--chart-3)" },
} satisfies ChartConfig;

const regionConfig = {
  adherence_rate: { label: "Adherence (%)", color: "var(--chart-1)" },
} satisfies ChartConfig;

const ageConfig = {
  adherence_rate: { label: "Adherence (%)", color: "var(--chart-2)" },
} satisfies ChartConfig;

function MultiSelectFilter({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  function toggle(value: string) {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 justify-between gap-2 rounded-lg"
          />
        }
      >
        <span className="text-xs font-medium">{label}</span>
        {selected.length > 0 ? (
          <Badge className="bg-primary-container px-1.5 py-0 text-[10px] text-on-primary-container hover:bg-primary-container">
            {selected.length}
          </Badge>
        ) : (
          <span className="text-xs text-muted-foreground">All</span>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-60 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">{label}</span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-xs text-primary hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
          {options.map((opt) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-2 text-xs text-foreground"
            >
              <Checkbox
                checked={selected.includes(opt)}
                onCheckedChange={() => toggle(opt)}
              />
              <span className="truncate">{opt}</span>
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function heatColor(rate: number | undefined): string {
  if (rate === undefined) return "bg-muted/40";
  if (rate >= 25) return "bg-[#004A69] text-white";
  if (rate >= 18) return "bg-[#00668B] text-white";
  if (rate >= 12) return "bg-[#0883A6]/80 text-white";
  if (rate >= 6) return "bg-[#0883A6]/35 text-foreground";
  return "bg-[#D8F0FA] text-on-primary-container";
}

export function MiningDashboard({
  data,
  initialRegions,
  initialMedicines,
}: {
  data: MiningData;
  initialRegions: string[];
  initialMedicines: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [dateFrom, setDateFrom] = useState(data.date_from);
  const [dateTo, setDateTo] = useState(data.date_to);
  const [regions, setRegions] = useState<string[]>(initialRegions);
  const [medicines, setMedicines] = useState<string[]>(initialMedicines);

  function applyFilters() {
    const sp = new URLSearchParams();
    if (dateFrom) sp.set("from", dateFrom);
    if (dateTo) sp.set("to", dateTo);
    if (regions.length > 0) sp.set("regions", regions.join(","));
    if (medicines.length > 0) sp.set("medicines", medicines.join(","));
    const query = sp.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname);
    });
  }

  function resetFilters() {
    setRegions([]);
    setMedicines([]);
    startTransition(() => {
      router.push(pathname);
    });
  }

  const dosageConfig: ChartConfig = Object.fromEntries(
    data.dosage_forms.map((d, idx) => [
      d.dosage_form,
      {
        label: d.dosage_form.charAt(0).toUpperCase() + d.dosage_form.slice(1),
        color: PIE_COLORS[idx % PIE_COLORS.length],
      },
    ])
  );

  const heatmapLookup = new Map(
    data.missed_heatmap.map((cell) => [`${cell.dow}-${cell.hour}`, cell])
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Medication Mining
          </h1>
          <p className="text-sm text-muted-foreground">
            De-identified medication utilization, dosage forms, and adherence
            patterns across k &ge; 5 cohorts.
          </p>
        </div>
        <TrustScoreBadge score={data.avg_trust_score} />
      </div>

      {/* Filter Bar */}
      <Card className="rounded-xl border-border">
        <CardContent className="flex flex-wrap items-end gap-3 p-4">
          <div className="space-y-1">
            <Label htmlFor="filter-from" className="text-xs text-muted-foreground">
              From
            </Label>
            <Input
              id="filter-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="h-9 w-38 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="filter-to" className="text-xs text-muted-foreground">
              To
            </Label>
            <Input
              id="filter-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="h-9 w-38 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label className="block text-xs text-muted-foreground">Regions</Label>
            <MultiSelectFilter
              label="Regions"
              options={data.available_regions}
              selected={regions}
              onChange={setRegions}
            />
          </div>

          <div className="space-y-1">
            <Label className="block text-xs text-muted-foreground">Medicines</Label>
            <MultiSelectFilter
              label="Medicines"
              options={data.available_medicines}
              selected={medicines}
              onChange={setMedicines}
            />
          </div>

          <div className="flex items-center gap-2 sm:ml-auto">
            <Button
              type="button"
              size="sm"
              disabled={isPending}
              onClick={applyFilters}
              className="h-9 gap-1.5 rounded-lg"
            >
              {isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Filter className="h-3.5 w-3.5" />
              )}
              Apply
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isPending}
              onClick={resetFilters}
              className="h-9 gap-1.5 rounded-lg"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <PrivacySuppressionAlert hiddenGroups={data.hidden_groups} />

      {/* Row 1: Top 10 Medicines & Dosage Form Split */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-xl border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Top 10 Medicines by Dose Volume
            </CardTitle>
            <CardDescription>
              Total logged doses per generic medication (cohorts with k &ge; 5 patients)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.top_medicines.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No medicines match the active filters with k &ge; 5 patients.
              </p>
            ) : (
              <ChartContainer config={dosesConfig} className="h-80 w-full">
                <BarChart
                  data={data.top_medicines}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tickLine={false} axisLine={false} />
                  <YAxis
                    type="category"
                    dataKey="medicine"
                    tickLine={false}
                    axisLine={false}
                    width={116}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="doses"
                    fill="var(--color-doses)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Dosage Form Split
            </CardTitle>
            <CardDescription>
              Share of tracked doses by formulation
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.dosage_forms.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No dosage form groups meet k &ge; 5.
              </p>
            ) : (
              <ChartContainer config={dosageConfig} className="mx-auto h-80 w-full">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent nameKey="dosage_form" />} />
                  <Pie
                    data={data.dosage_forms}
                    dataKey="doses"
                    nameKey="dosage_form"
                    innerRadius={62}
                    outerRadius={96}
                    paddingAngle={2}
                  >
                    {data.dosage_forms.map((entry, idx) => (
                      <Cell
                        key={entry.dosage_form}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <ChartLegend content={<ChartLegendContent nameKey="dosage_form" />} />
                </PieChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Prescriptions per Month & Adherence per Medicine */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Active Prescriptions per Month
            </CardTitle>
            <CardDescription>
              Distinct patient-medication courses active each month
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.monthly.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No monthly groups meet k &ge; 5.
              </p>
            ) : (
              <ChartContainer config={prescriptionsConfig} className="h-72 w-full">
                <BarChart data={data.monthly} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={44} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="prescriptions"
                    fill="var(--color-prescriptions)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Adherence Rate by Medicine (%)
            </CardTitle>
            <CardDescription>
              Percentage of scheduled doses logged as taken
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.adherence_by_medicine.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No medicine adherence cohorts meet k &ge; 5.
              </p>
            ) : (
              <ChartContainer config={adherenceConfig} className="h-72 w-full">
                <BarChart
                  data={data.adherence_by_medicine.slice(0, 10)}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="medicine"
                    tickLine={false}
                    axisLine={false}
                    width={112}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="adherence_rate"
                    fill="var(--color-adherence_rate)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Adherence by Age Band & Region */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Adherence by Age Band
            </CardTitle>
            <CardDescription>
              Aggregated adherence across de-identified age buckets
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.adherence_by_age_band.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No age bands meet k &ge; 5.
              </p>
            ) : (
              <ChartContainer config={ageConfig} className="h-64 w-full">
                <BarChart data={data.adherence_by_age_band}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="age_band" tickLine={false} axisLine={false} />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="adherence_rate"
                    fill="var(--color-adherence_rate)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Adherence by Region
            </CardTitle>
            <CardDescription>
              Philippine regional adherence comparison (k &ge; 5)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.adherence_by_region.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                No regions meet k &ge; 5.
              </p>
            ) : (
              <ChartContainer config={regionConfig} className="h-64 w-full">
                <BarChart data={data.adherence_by_region}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="region"
                    tickLine={false}
                    axisLine={false}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                    height={54}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="adherence_rate"
                    fill="var(--color-adherence_rate)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Missed-Dose Time-of-Day Heatmap (7 x 24 CSS Grid) */}
      <Card className="rounded-xl border-border">
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base font-semibold">
                Missed-Dose Time-of-Day Heatmap (PHT)
              </CardTitle>
              <CardDescription>
                Percentage of scheduled doses missed by weekday and hour (cells with fewer than 5 patients are suppressed)
              </CardDescription>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Low</span>
              <span className="h-3 w-3 rounded-xs bg-[#D8F0FA]" />
              <span className="h-3 w-3 rounded-xs bg-[#0883A6]/35" />
              <span className="h-3 w-3 rounded-xs bg-[#0883A6]/80" />
              <span className="h-3 w-3 rounded-xs bg-[#00668B]" />
              <span className="h-3 w-3 rounded-xs bg-[#004A69]" />
              <span>High</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[680px] space-y-1.5">
            <div className="grid grid-cols-[48px_repeat(24,minmax(0,1fr))] gap-1 text-[10px] text-muted-foreground">
              <div />
              {HOURS.map((h) => (
                <div key={h} className="text-center font-mono">
                  {String(h).padStart(2, "0")}
                </div>
              ))}
            </div>
            {DAYS.map((day, dow) => (
              <div
                key={day}
                className="grid grid-cols-[48px_repeat(24,minmax(0,1fr))] items-center gap-1"
              >
                <span className="text-xs font-medium text-muted-foreground">
                  {day}
                </span>
                {HOURS.map((hour) => {
                  const cell = heatmapLookup.get(`${dow}-${hour}`);
                  return (
                    <div
                      key={hour}
                      title={
                        cell
                          ? `${day} ${String(hour).padStart(2, "0")}:00 — ${cell.missed_rate}% missed (${cell.missed_count}/${cell.total_count} doses, ${cell.patients} patients)`
                          : `${day} ${String(hour).padStart(2, "0")}:00 — Suppressed or no scheduled doses (k < 5)`
                      }
                      className={`flex h-7 items-center justify-center rounded-sm text-[10px] font-medium transition-opacity hover:opacity-85 ${heatColor(
                        cell?.missed_rate
                      )}`}
                    >
                      {cell ? `${Math.round(cell.missed_rate)}` : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
