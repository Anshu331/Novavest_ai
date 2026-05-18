"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { chartData as demoChartData } from "@/lib/demo-data";
import { chartAxisStroke, chartGridStroke, chartTooltipStyle } from "@/lib/chart-theme";
import type { ChartPoint } from "@/lib/portfolio-metrics";
import { Card } from "@/components/ui/card";

export function PortfolioChart({ data }: { data?: ChartPoint[] }) {
  const chartData = data?.length ? data : demoChartData;

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">
        Portfolio vs S&P 500
      </h3>
      <div className="min-w-0 w-full">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGridStroke} />
            <XAxis dataKey="month" stroke={chartAxisStroke} fontSize={12} />
            <YAxis stroke={chartAxisStroke} fontSize={12} />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Legend />
            <Line
              type="monotone"
              dataKey="portfolio"
              name="Portfolio"
              stroke="#4F8EF7"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="sp500"
              name="S&P 500"
              stroke="#9B6BFF"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 3"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
