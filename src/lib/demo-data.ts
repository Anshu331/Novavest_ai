export const demoPortfolio = {
  value: 248391,
  growth: 18.4,
  riskScore: 6.2,
  aiSignals: 14,
};

export const demoAssets = [
  { symbol: "AAPL", name: "Apple Inc.", value: 48200, allocation: 19.4, change: 2.3 },
  { symbol: "MSFT", name: "Microsoft", value: 42100, allocation: 17.0, change: 1.8 },
  { symbol: "NVDA", name: "NVIDIA", value: 38500, allocation: 15.5, change: 4.2 },
  { symbol: "GOOGL", name: "Alphabet", value: 31200, allocation: 12.6, change: -0.5 },
  { symbol: "VTI", name: "Vanguard Total", value: 28800, allocation: 11.6, change: 0.9 },
  { symbol: "BTC", name: "Bitcoin ETF", value: 24500, allocation: 9.9, change: 3.1 },
];

export const demoTransactions = [
  { type: "buy", symbol: "NVDA", shares: 12, price: 875, total: 10500, date: "2025-05-15" },
  { type: "sell", symbol: "TSLA", shares: 8, price: 242, total: 1936, date: "2025-05-12" },
  { type: "dividend", symbol: "AAPL", shares: 0, price: 0, total: 420, date: "2025-05-10" },
  { type: "buy", symbol: "MSFT", shares: 15, price: 418, total: 6270, date: "2025-05-08" },
];

export const demoActivity = [
  { id: 1, text: "AI signal: BUY NVDA (confidence 87%)", time: "2h ago" },
  { id: 2, text: "Portfolio rebalanced — tech allocation +2%", time: "5h ago" },
  { id: 3, text: "Risk score decreased to 6.2", time: "1d ago" },
  { id: 4, text: "Dividend received from AAPL", time: "2d ago" },
];

export const chartData = [
  { month: "Jun", portfolio: 100, sp500: 100 },
  { month: "Jul", portfolio: 108, sp500: 104 },
  { month: "Aug", portfolio: 112, sp500: 106 },
  { month: "Sep", portfolio: 105, sp500: 102 },
  { month: "Oct", portfolio: 118, sp500: 108 },
  { month: "Nov", portfolio: 125, sp500: 112 },
  { month: "Dec", portfolio: 132, sp500: 115 },
  { month: "Jan", portfolio: 128, sp500: 113 },
  { month: "Feb", portfolio: 138, sp500: 118 },
  { month: "Mar", portfolio: 145, sp500: 121 },
  { month: "Apr", portfolio: 152, sp500: 124 },
  { month: "May", portfolio: 162, sp500: 127 },
];

export const allocationData = [
  { name: "Tech", value: 42 },
  { name: "ETFs", value: 28 },
  { name: "Crypto", value: 12 },
  { name: "Bonds", value: 10 },
  { name: "Cash", value: 8 },
];

export const signalAccuracyData = [
  { month: "Jan", accuracy: 88 },
  { month: "Feb", accuracy: 91 },
  { month: "Mar", accuracy: 89 },
  { month: "Apr", accuracy: 94 },
  { month: "May", accuracy: 96 },
];

export const signalsHistory = [
  { date: "2025-05-17", asset: "NVDA", signal: "BUY", confidence: 87, outcome: "Pending" },
  { date: "2025-05-16", asset: "AAPL", signal: "HOLD", confidence: 72, outcome: "Correct" },
  { date: "2025-05-14", asset: "TSLA", signal: "SELL", confidence: 81, outcome: "Correct" },
  { date: "2025-05-12", asset: "MSFT", signal: "BUY", confidence: 79, outcome: "Correct" },
];
