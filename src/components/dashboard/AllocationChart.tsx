"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { allocationData } from "@/lib/demo-data";
import { chartTooltipStyle } from "@/lib/chart-theme";
import { Card } from "@/components/ui/card";

const COLORS = ["#4F8EF7", "#9B6BFF", "#34d399", "#fbbf24", "#94a3b8"];

type Holding = { symbol: string; name?: string; allocation: number };

export function AllocationChart({ assets }: { assets?: Holding[] }) {
  const chartData =
    assets && assets.length > 0
      ? assets.map((a) => ({
          name: a.symbol,
          value: a.allocation,
        }))
      : allocationData;

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">Allocation</h3>
      <div className="min-w-0 w-full">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={76}
              dataKey="value"
              nameKey="name"
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={chartTooltipStyle} />
          </PieChart>
        </ResponsiveContainer>

        <ul
          className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-[var(--nv-border-subtle)] px-2 pt-5 sm:mt-6 sm:gap-x-6 sm:pt-6"
          aria-label="Allocation legend"
        >
          {chartData.map((entry, i) => (
            <li
              key={entry.name}
              className="flex items-center gap-2 text-xs text-[var(--nv-text-secondary)] sm:text-sm"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
                aria-hidden
              />
              <span>{entry.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
