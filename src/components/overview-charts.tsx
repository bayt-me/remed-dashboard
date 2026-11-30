"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const trendConfig = {
  doses: {
    label: "Doses Tracked",
    color: "var(--chart-1)",
  },
  adherence_rate: {
    label: "Adherence (%)",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const topMedConfig = {
  doses: {
    label: "Doses Logged",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function OverviewCharts({
  monthlyTrend,
  topMedicines,
}: {
  monthlyTrend: {
    month: string;
    patients: number;
    doses: number;
    adherence_rate: number;
  }[];
  topMedicines: {
    medicine: string;
    patients: number;
    doses: number;
    adherence_rate: number;
  }[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Monthly Doses &amp; Adherence Trend
          </CardTitle>
          <CardDescription>
            Aggregated medication logs across active cohorts (k &ge; 5)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {monthlyTrend.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              No monthly cohorts meet the k &ge; 5 privacy threshold yet.
            </p>
          ) : (
            <ChartContainer config={trendConfig} className="h-64 w-full">
              <AreaChart
                data={monthlyTrend}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="fillDoses" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-doses)"
                      stopOpacity={0.32}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-doses)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  tickLine={false}
                  axisLine={false}
                  width={52}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tickLine={false}
                  axisLine={false}
                  width={42}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="doses"
                  stroke="var(--color-doses)"
                  strokeWidth={2}
                  fill="url(#fillDoses)"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="adherence_rate"
                  stroke="var(--color-adherence_rate)"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-xl border-border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Top Tracked Medicines
          </CardTitle>
          <CardDescription>
            Highest volume medicines by logged doses (k &ge; 5 patients)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {topMedicines.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              No medicine cohorts meet the k &ge; 5 privacy threshold yet.
            </p>
          ) : (
            <ChartContainer config={topMedConfig} className="h-64 w-full">
              <BarChart
                data={topMedicines}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  type="category"
                  dataKey="medicine"
                  tickLine={false}
                  axisLine={false}
                  width={108}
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
    </div>
  );
}
