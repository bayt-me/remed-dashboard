"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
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

const subChartConfig = {
  upgrades: { label: "Upgrades to PRO", color: "var(--chart-1)" },
  downgrades: { label: "Downgrades to FREE", color: "var(--chart-4)" },
  signups: { label: "New Signups", color: "var(--chart-3)" },
} satisfies ChartConfig;

export function SubscriptionsTrendChart({
  data,
}: {
  data: {
    month: string;
    signups: number;
    upgrades: number;
    downgrades: number;
    net_pro_change: number;
  }[];
}) {
  return (
    <Card className="rounded-xl border-border">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          12-Month Subscription Activity
        </CardTitle>
        <CardDescription>
          Monthly signups, upgrades to PRO, and downgrades back to FREE
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={subChartConfig} className="h-80 w-full">
          <LineChart
            data={data}
            margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={40} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              type="monotone"
              dataKey="upgrades"
              stroke="var(--color-upgrades)"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="downgrades"
              stroke="var(--color-downgrades)"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="signups"
              stroke="var(--color-signups)"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
