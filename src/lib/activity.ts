export interface ActivityItem {
  id: string | number;
  text: string;
  time: string;
}

type TransactionLike = {
  type: string;
  symbol: string;
  shares?: number;
  total?: number;
  date: Date | string;
};

type SignalLike = {
  signal: string;
  asset: string;
  confidence: number;
};

export function formatRelativeTime(date: Date | string): string {
  const d = new Date(date);
  const diffMs = Date.now() - d.getTime();
  if (diffMs < 60_000) return "Just now";

  const diffMins = Math.floor(diffMs / 60_000);
  if (diffMins < 60) return `${diffMins}m ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function transactionToText(t: TransactionLike): string {
  const total = t.total != null ? `$${t.total.toLocaleString("en-US")}` : "";
  switch (t.type) {
    case "buy":
      return `Bought ${t.shares} shares of ${t.symbol}${total ? ` · ${total}` : ""}`;
    case "sell":
      return `Sold ${t.shares} shares of ${t.symbol}${total ? ` · ${total}` : ""}`;
    case "dividend":
      return `Dividend received from ${t.symbol}${total ? ` · ${total}` : ""}`;
    default:
      return `${t.type} ${t.symbol}`;
  }
}

export function buildActivityFromTransactions(
  transactions: TransactionLike[]
): ActivityItem[] {
  return transactions.slice(0, 8).map((t, i) => ({
    id: `tx-${i}-${t.symbol}-${String(t.date)}`,
    text: transactionToText(t),
    time: formatRelativeTime(t.date),
  }));
}

export function buildActivityFromSignals(signals: SignalLike[]): ActivityItem[] {
  return signals.map((s, i) => ({
    id: `ai-${s.asset}-${i}`,
    text: `AI signal: ${s.signal} ${s.asset} (${s.confidence}% confidence)`,
    time: "Just now",
  }));
}

export function mergeActivity(
  primary: ActivityItem[],
  secondary: ActivityItem[],
  limit = 8
): ActivityItem[] {
  const seen = new Set<string>();
  const merged: ActivityItem[] = [];

  for (const item of [...primary, ...secondary]) {
    const key = String(item.id);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
    if (merged.length >= limit) break;
  }

  return merged;
}
