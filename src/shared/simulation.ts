import type { MarketPoint, WorkbookScorePoint } from "./contracts.js";

export interface SimulationRow {
  date: string;
  signalDate: string;
  score: number;
  price: number;
  invested: boolean;
  action: "Buy" | "Sell" | "Hold";
  equity: number;
  benchmark: number;
  drawdown: number;
  benchmarkDrawdown: number;
}

// Start in cash, use strictly earlier signals and carry the previous position
// through each price interval. Both paths use the same one-way entry costs.
export function simulate(
  observations: WorkbookScorePoint[], prices: MarketPoint[],
  exit: number, entry: number, costBps: number, capital = 10000
): SimulationRow[] {
  if (!(exit < entry && costBps >= 0 && costBps < 10000 && capital > 0)) throw new RangeError("Invalid assumptions");
  const signals = observations.filter(p => Number.isFinite(p.score)).sort((a,b) => a.date.localeCompare(b.date));
  const end = signals.at(-1)?.date;
  if (!end) return [];
  const dates = new Map<string, number>();
  for (const {timestamp,value} of [...prices].sort((a,b) => a.timestamp.localeCompare(b.timestamp))) {
    const date = timestamp.slice(0,10);
    if (date <= end && date > signals[0]!.date && value > 0 && Number.isFinite(value)) dates.set(date,value);
  }
  let invested = false, equity = capital, peak = capital, benchmarkPeak = capital, index = 0;
  const rows: SimulationRow[] = [];
  const afterCost = 1 - costBps / 10000;
  for (const [date, price] of dates) {
    while (signals[index+1] && signals[index+1]!.date < date) index++;
    const signal = signals[index]!;
    const previous = rows.at(-1);
    if (invested && previous) equity *= price / previous.price;
    const next: boolean = signal.score > entry || (invested && signal.score >= exit);
    const action = next === invested ? "Hold" : next ? "Buy" : "Sell";
    if (next !== invested) equity *= afterCost;
    invested = next;
    const benchmark = capital * afterCost * price / (rows[0]?.price ?? price);
    peak = Math.max(peak,equity);
    benchmarkPeak = Math.max(benchmarkPeak,benchmark);
    rows.push({date, signalDate:signal.date, score:signal.score, price, invested, action, equity, benchmark,
      drawdown:equity/peak-1, benchmarkDrawdown:benchmark/benchmarkPeak-1});
  }
  return rows;
}
