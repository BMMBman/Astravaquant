// Presentation metadata only. These IDs continue to address the existing
// workbook series, price benchmarks, and backtest systems.
export const researchModels = {
  sniper1d: {
    id: "sniper1d", category: "crypto", name: "Total Crypto Market Cap · 1D Trend Model", timeframe: "1D",
    description: "Short-term directional assessment of the aggregate cryptocurrency market.",
    benchmark: "TOTALES · Excluding stablecoins", asset: null
  },
  mtpi: {
    id: "mtpi", category: "crypto", name: "Total Crypto Market Cap · 5D Trend Model", timeframe: "5D",
    description: "Medium-term market direction and systematic regime identification across the cryptocurrency market.",
    benchmark: "Total crypto market · BTC price reference", asset: "bitcoin"
  },
  ltpi: {
    id: "ltpi", category: "crypto", name: "Total Crypto Market Cap · 1W Trend Model", timeframe: "1W",
    description: "Long-term structural trend and macro-level cryptocurrency market regime identification.",
    benchmark: "Bitcoin + total crypto market · BTC price reference", asset: "bitcoin"
  },
  btc6d: {
    id: "btc6d", category: "asset", name: "Bitcoin · 6D Trend Model", timeframe: "6D",
    description: "Systematic assessment of Bitcoin's directional momentum and underlying market trend.",
    benchmark: "Bitcoin · BTC/USD", asset: "bitcoin"
  },
  eth6d: {
    id: "eth6d", category: "asset", name: "Ethereum · 6D Trend Model", timeframe: "6D",
    description: "Systematic assessment of Ethereum's directional momentum and underlying market trend.",
    benchmark: "Ethereum · ETH/USD", asset: "ethereum"
  },
  ndx6d: {
    id: "ndx6d", category: "asset", name: "Nasdaq-100 · 6D Trend Model", timeframe: "6D",
    description: "Systematic assessment of directional momentum and market trends across the Nasdaq-100 index.",
    benchmark: "Nasdaq-100 · NDX", asset: "nasdaq"
  },
  liquiditytpi: {
    id: "liquiditytpi", category: "macro", name: "Global Liquidity Trend Model", timeframe: "Multi-horizon",
    description: "Systematic assessment of U.S. and Chinese monetary liquidity dynamics to identify liquidity expansion and contraction regimes.",
    benchmark: "Global liquidity · BTC price reference", asset: "bitcoin"
  },
  mrpi: {
    id: "mrpi", category: "macro", name: "10-Year Treasury · Mortgage Rate Pressure Index (MRPI)", timeframe: "1W",
    description: "Systematic assessment of U.S. Treasury yield momentum to identify directional pressure on mortgage rates and tightening or easing regimes.",
    benchmark: "U.S. 10-year Treasury yield", asset: "treasury10y"
  }
} as const;

export type ResearchModelId = keyof typeof researchModels;
export const researchModelGroups = [
  { id: "crypto", label: "Crypto market regime", models: ["sniper1d", "mtpi", "ltpi"] },
  { id: "asset", label: "Asset-specific trend", models: ["btc6d", "eth6d", "ndx6d"] },
  { id: "macro", label: "Macro & liquidity", models: ["liquiditytpi", "mrpi"] }
] as const satisfies ReadonlyArray<{ id: string; label: string; models: ReadonlyArray<ResearchModelId> }>;
