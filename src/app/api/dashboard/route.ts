import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";
import Portfolio from "@/models/Portfolio";
import Transaction from "@/models/Transaction";
import {
  demoPortfolio,
  demoAssets,
  demoTransactions,
  demoActivity,
} from "@/lib/demo-data";
import { buildActivityFromTransactions } from "@/lib/activity";
import { buildDashboardAnalytics } from "@/lib/portfolio-metrics";

function mapTransactions(
  transactions: Array<{
    type?: string;
    symbol?: string;
    shares?: number;
    total?: number;
    date?: Date | string;
  }>
) {
  return transactions.map((t) => ({
    type: String(t.type ?? ""),
    symbol: String(t.symbol ?? ""),
    shares: typeof t.shares === "number" ? t.shares : undefined,
    total: typeof t.total === "number" ? t.total : undefined,
    date:
      t.date instanceof Date
        ? t.date
        : new Date(t.date ? String(t.date) : Date.now()),
  }));
}

function buildResponse(
  portfolio: {
    value: number;
    growth: number;
    riskScore: number;
    aiSignals?: number;
  },
  assets: typeof demoAssets,
  transactions: ReturnType<typeof mapTransactions>
) {
  const { metrics, chartData, signalAccuracy } = buildDashboardAnalytics(
    assets,
    portfolio,
    transactions
  );

  const activity =
    transactions.length > 0
      ? buildActivityFromTransactions(transactions)
      : demoActivity;

  return {
    portfolio: {
      value: portfolio.value,
      growth: portfolio.growth,
      riskScore: portfolio.riskScore,
      aiSignals: portfolio.aiSignals ?? 0,
      valueChange: metrics.valueChange,
      growthChange: metrics.growthChange,
      riskChange: metrics.riskChange,
    },
    assets,
    transactions,
    activity,
    chartData,
    analytics: {
      sharpe: metrics.sharpe,
      sharpeChange: metrics.sharpeChange,
      maxDrawdown: metrics.maxDrawdown,
      maxDrawdownChange: metrics.maxDrawdownChange,
      winRate: metrics.winRate,
      winRateChange: metrics.winRateChange,
      beta: metrics.beta,
      betaChange: metrics.betaChange,
      signalAccuracy,
    },
  };
}

export async function GET(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const portfolio = await Portfolio.findOne({ userId: payload.userId });
    const transactions = await Transaction.find({ userId: payload.userId })
      .sort({ date: -1 })
      .limit(24)
      .lean();

    if (portfolio) {
      const tx = mapTransactions(
        transactions as unknown as Parameters<typeof mapTransactions>[0]
      );

      return NextResponse.json(
        buildResponse(
          {
            value: portfolio.totalValue,
            growth: portfolio.monthlyGrowth,
            riskScore: portfolio.riskScore,
            aiSignals: 0,
          },
          portfolio.assets,
          tx
        )
      );
    }
  } catch {
    /* fall through to demo data */
  }

  const tx = mapTransactions(
    demoTransactions.map((t) => ({ ...t, date: new Date(t.date) }))
  );

  return NextResponse.json(buildResponse(demoPortfolio, demoAssets, tx));
}
