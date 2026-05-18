import { Types } from "mongoose";
import Portfolio from "@/models/Portfolio";
import Transaction from "@/models/Transaction";
import { demoAssets, demoPortfolio, demoTransactions } from "@/lib/demo-data";

export async function seedUserPortfolio(userId: Types.ObjectId) {
  const existing = await Portfolio.findOne({ userId });
  if (existing) return existing;

  const portfolio = await Portfolio.create({
    userId,
    totalValue: demoPortfolio.value,
    monthlyGrowth: demoPortfolio.growth,
    riskScore: demoPortfolio.riskScore,
    assets: demoAssets,
  });

  const txDocs = demoTransactions.map((t) => ({
    userId,
    type: t.type,
    symbol: t.symbol,
    shares: t.shares,
    price: t.price,
    total: t.total,
    date: new Date(t.date),
  }));

  await Transaction.insertMany(txDocs);

  return portfolio;
}
