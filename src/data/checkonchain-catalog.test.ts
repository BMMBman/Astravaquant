import { expect, it } from "vitest";
import { checkonchainCharts } from "./checkonchain-catalog.js";

it("indexes distinct Checkonchain source charts and preserves the daily watchlist", () => {
  const ids = new Set(checkonchainCharts.map(c => c.id));
  expect(ids.size).toBe(checkonchainCharts.length);
  expect(ids.size).toBeGreaterThan(500);
  expect(new Set(checkonchainCharts.map(c=>c.category)).size).toBeGreaterThanOrEqual(20);
  expect(checkonchainCharts.every(c=>c.title && /^https:\/\/charts\.checkonchain\.com\/.*_light\.html$/.test(c.url))).toBe(true);
  for (const id of ["unrealised-pctsupplyinprofit-all","unrealised-sthmvrv-indicator","unrealised-nupl",
    "mining-puellmultiple","pricing-pricing-mvrv-bands","realised-sopr-zscore",
    "unrealised-supply-profitloss-ratio-sth","unrealised-sthcostbasis-delta"]) expect(ids.has(id)).toBe(true);
});
