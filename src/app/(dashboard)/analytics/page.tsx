"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { Card } from "@/components/ui/card";
import {
  signalAccuracyData as demoSignalAccuracy,
  signalsHistory as demoSignalsHistory,
} from "@/lib/demo-data";
import { chartAxisStroke, chartGridStroke, chartTooltipStyle } from "@/lib/chart-theme";
import { recommendationsToSignalHistory } from "@/lib/portfolio-metrics";

const SIGNALS_CACHE_KEY = "novavest_ai_signals";

type AnalyticsPayload = {
  sharpe: string;
  sharpeChange: string;
  maxDrawdown: string;
  maxDrawdownChange: string;
  winRate: string;
  winRateChange: string;
  beta: string;
  betaChange: string;
  signalAccuracy: { month: string; accuracy: number }[];
};

type SignalRow = {
  date: string;
  asset: string;
  signal: string;
  confidence: number;
  outcome: string;
};

const defaultAnalytics: AnalyticsPayload = {
  sharpe: "1.84",
  sharpeChange: "+0.12",
  maxDrawdown: "-8.2%",
  maxDrawdownChange: "-1.1%",
  winRate: "67.3%",
  winRateChange: "+2.4%",
  beta: "1.12",
  betaChange: "+0.05",
  signalAccuracy: demoSignalAccuracy,
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsPayload>(defaultAnalytics);
  const [signalsHistory, setSignalsHistory] =
    useState<SignalRow[]>(demoSignalsHistory);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => {
        if (d.analytics) {
          setAnalytics(d.analytics);
        }
      })
      .catch(() => {});

    try {
      const raw = sessionStorage.getItem(SIGNALS_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        recommendations?: Array<{
          asset: string;
          signal: string;
          confidence: number;
        }>;
      };
      if (parsed.recommendations?.length) {
        setSignalsHistory(recommendationsToSignalHistory(parsed.recommendations));
      }
    } catch {
      /* use demo history */
    }
  }, []);

  return (
    <div>
      <h1 className="mb-2 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">
        Analytics
      </h1>
      <p className="mb-6 text-sm text-[var(--nv-text-muted)] sm:mb-8 sm:text-base">
        Performance metrics and signal history
      </p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Sharpe Ratio"
          value={analytics.sharpe}
          change={analytics.sharpeChange}
          icon="📐"
        />
        <MetricCard
          label="Max Drawdown"
          value={analytics.maxDrawdown}
          change={analytics.maxDrawdownChange}
          icon="📉"
        />
        <MetricCard
          label="Win Rate"
          value={analytics.winRate}
          change={analytics.winRateChange}
          icon="🎯"
        />
        <MetricCard
          label="Beta"
          value={analytics.beta}
          change={analytics.betaChange}
          icon="β"
        />
      </div>

      <Card className="mb-6">
        <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">
          Signal Accuracy by Month
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={analytics.signalAccuracy}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGridStroke} />
            <XAxis dataKey="month" stroke={chartAxisStroke} />
            <YAxis stroke={chartAxisStroke} domain={[80, 100]} />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Bar dataKey="accuracy" fill="#4F8EF7" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">
          Signals History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--nv-border)] text-left text-[var(--nv-text-muted)]">
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Asset</th>
                <th className="pb-3 pr-4">Signal</th>
                <th className="pb-3 pr-4">Confidence</th>
                <th className="pb-3">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {signalsHistory.map((row) => (
                <tr
                  key={`${row.date}-${row.asset}`}
                  className="border-b border-[var(--nv-border-subtle)]"
                >
                  <td className="py-3 pr-4 text-[var(--nv-text-secondary)]">
                    {row.date}
                  </td>
                  <td className="py-3 pr-4 font-medium text-[var(--nv-text)]">
                    {row.asset}
                  </td>
                  <td
                    className={`py-3 pr-4 font-medium ${
                      row.signal === "BUY"
                        ? "text-emerald-400"
                        : row.signal === "SELL"
                          ? "text-red-400"
                          : "text-yellow-400"
                    }`}
                  >
                    {row.signal}
                  </td>
                  <td className="py-3 pr-4 text-[var(--nv-text-secondary)]">
                    {row.confidence}%
                  </td>
                  <td className="py-3 text-[var(--nv-text-secondary)]">
                    {row.outcome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
