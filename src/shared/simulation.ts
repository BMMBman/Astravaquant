import type { MarketPoint, WorkbookScorePoint } from "./contracts.js";

export const STARTING_CAPITAL = 10_000;

// Accept plain numbers and pasted US dollar amounts without guessing at separators.
export function parseCapital(input: string): number | null {
  const amount = input.trim().replace(/^\$\s*/, "");
  if (!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?|\.\d{1,2})$/.test(amount)) return null;
  const value = Number(amount.replaceAll(",", ""));
  return value > 0 && Number.isSafeInteger(Math.round(value * 100)) ? value : null;
}

export function formatCapital(value: number): string {
  return value.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 });
}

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
  exit: number, entry: number, costBps: number, capital = STARTING_CAPITAL
): SimulationRow[] {
  if (!(exit < entry && costBps >= 0 && costBps < 10000 && Number.isFinite(capital) && capital > 0)) throw new RangeError("Invalid assumptions");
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

export function comparison(rows: SimulationRow[], capital = STARTING_CAPITAL) {
  const last = rows.at(-1);
  if (!last || rows.length < 2) return null;
  const trades = rows.filter(row => row.action !== "Hold");
  let exposed = 0;
  const monthly = new Map<string, SimulationRow>();
  for (const [index, row] of rows.entries()) {
    monthly.set(row.date.slice(0, 7), row);
    if (index && rows[index - 1]!.invested) {
      exposed += Date.parse(row.date) - Date.parse(rows[index - 1]!.date);
    }
  }
  const elapsed = Date.parse(last.date) - Date.parse(rows[0]!.date);
  let equity = capital, benchmark = capital;
  const periods = Array.from(monthly, ([month, row]) => {
    const strategyReturn = row.equity / equity - 1;
    const marketReturn = row.benchmark / benchmark - 1;
    equity = row.equity;
    benchmark = row.benchmark;
    return { month, strategyReturn, marketReturn, difference: strategyReturn - marketReturn };
  });
  return {
    last, trades, periods,
    strategyReturn: last.equity / capital - 1,
    marketReturn: last.benchmark / capital - 1,
    gap: last.equity - last.benchmark,
    drawdown: Math.min(...rows.map(row => row.drawdown)),
    benchmarkDrawdown: Math.min(...rows.map(row => row.benchmarkDrawdown)),
    exposure: elapsed ? exposed / elapsed : 0,
    signalCount: new Set(rows.map(row => row.signalDate)).size
  };
}
