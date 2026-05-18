"use client";

import { useEffect, useState } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";
import { AllocationChart } from "@/components/dashboard/AllocationChart";
import { HoldingsTable } from "@/components/dashboard/HoldingsTable";
import { ActivityTimeline } from "@/components/dashboard/ActivityTimeline";
import { AIRecommendations } from "@/components/dashboard/AIRecommendations";
import {
  demoPortfolio,
  demoAssets,
  demoActivity,
  chartData as demoChartData,
} from "@/lib/demo-data";
import { formatCurrency } from "@/lib/format";
import {
  buildActivityFromSignals,
  mergeActivity,
  type ActivityItem,
} from "@/lib/activity";
import type { ChartPoint } from "@/lib/portfolio-metrics";

interface Recommendation {
  signal: string;
  asset: string;
  confidence: number;
  reasoning: string;
}

type DashboardPortfolio = typeof demoPortfolio & {
  valueChange?: string;
  growthChange?: string;
  riskChange?: string;
};

const defaultPortfolio: DashboardPortfolio = {
  ...demoPortfolio,
  valueChange: "+2.1%",
  growthChange: "+1.5%",
  riskChange: "-0.3",
};

export default function DashboardPage() {
  const [data, setData] = useState<{
    portfolio: DashboardPortfolio;
    assets: typeof demoAssets;
    activity: ActivityItem[];
    chartData: ChartPoint[];
  }>({
    portfolio: defaultPortfolio,
    assets: demoAssets,
    activity: demoActivity,
    chartData: demoChartData,
  });

  function handleSignalsRefreshed(signals: Recommendation[]) {
    const signalActivity = buildActivityFromSignals(signals);
    setData((prev) => ({
      ...prev,
      portfolio: {
        ...prev.portfolio,
        aiSignals: signals.length,
      },
      activity: mergeActivity(signalActivity, prev.activity),
    }));
  }

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => {
        if (d.portfolio) {
          setData({
            portfolio: d.portfolio,
            assets: d.assets ?? demoAssets,
            activity: d.activity ?? demoActivity,
            chartData: d.chartData ?? demoChartData,
          });
        }
      })
      .catch(() => {});
  }, []);

  const p = data.portfolio;

  return (
    <div>
      <h1 className="mb-2 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">
        Dashboard
      </h1>
      <p className="mb-6 text-sm text-[var(--nv-text-muted)] sm:mb-8 sm:text-base">
        Your portfolio at a glance
      </p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Portfolio Value"
          value={formatCurrency(p.value)}
          change={p.valueChange ?? "+5.2%"}
          icon="💼"
        />
        <MetricCard
          label="Monthly Growth"
          value={`+${p.growth}%`}
          change={p.growthChange ?? "+6.3%"}
          icon="📈"
        />
        <MetricCard
          label="Risk Score"
          value={`${p.riskScore}/10`}
          change={p.riskChange ?? "-0.3"}
          icon="🎯"
        />
        <AIRecommendations
          initialCount={p.aiSignals}
          assets={data.assets}
          onSignalsRefreshed={handleSignalsRefreshed}
        />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PortfolioChart data={data.chartData} />
        </div>
        <AllocationChart assets={data.assets} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <HoldingsTable assets={data.assets} />
        <ActivityTimeline activity={data.activity} />
      </div>
    </div>
  );
}
