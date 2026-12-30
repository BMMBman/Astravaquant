import type { MarketDashboard } from "../shared/contracts.js";
import { apiRequest } from "./api.js";

export async function loadPrices(): Promise<MarketDashboard | null> {
  const load = (path: string) => apiRequest<MarketDashboard>(path, {signal:AbortSignal.timeout(14000)}).catch(()=>null);
  const daily = await load("/api/backtest-prices");
  if (daily?.status === "ready") return daily;
  const fallback = await load("/api/markets");
  if (!daily) return fallback;
  // Never splice prices from two different sources into the same simulation.
  for (const metric of fallback?.metrics ?? []) {
    if (!daily.metrics.some(m=>m.id===metric.id)) daily.metrics.push(metric);
  }
  return daily;
}
