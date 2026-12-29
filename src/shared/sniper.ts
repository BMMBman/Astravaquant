// Public presentation only. Workbook IDs and source sheet names stay stable.
export const dailySniper = {
  name: "Total Crypto Market Cap 1D Sniper",
  horizon: "Daily trend",
  description: "Tracks the daily trend in total crypto market capitalization."
};

function longTerm(ticker: string, market: string) {
  return {
    name: ticker + " 6D Sniper",
    horizon: "Long-term trend",
    description: `Tracks the long-term trend in ${market} on a six-day timeframe.`
  };
}

const models = new Map([
  ["sniper1d", dailySniper],
  ["btc6d", longTerm("BTC", "Bitcoin")],
  ["eth6d", longTerm("ETH", "Ethereum")],
  ["ndx6d", longTerm("NDX", "the Nasdaq-100")]
]);

export function sniperModel(id: string) {
  return models.get(id);
}

// Retire the launch marker after the first 90 days of the 6D forward test.
export function isNewSniper(id: string, start?: string, now = Date.now()): boolean {
  if (!models.has(id) || id === "sniper1d" || !start) return false;
  const age = now - Date.parse(start);
  return age >= 0 && age < 90 * 86400000;
}
