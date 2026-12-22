import type { ModelSignal, PersonalizedResearch } from "../../shared/contracts.js";

const broadCryptoSymbols = ["BTC", "WBTC", "ETH", "WETH", "HYPE", "LINK", "SOL", "SUI"];

export const currentSignals: ModelSignal[] = [
  {
    id: "sniper1d",
    name: "Total ES 1D",
    value: -1,
    state: "SHORT",
    scope: "Daily Total ES trend model from the 1D SNIPER V1 system.",
    relevantSymbols: broadCryptoSymbols
  },
  {
    id: "mtpi",
    name: "Medium Term Trend",
    value: -1,
    state: "SHORT",
    scope: "Medium-term total-market trend model.",
    relevantSymbols: broadCryptoSymbols
  },
  {
    id: "liquiditytpi",
    name: "Liquidity Trend TPI",
    value: -0.24,
    state: "RISK-OFF",
    scope: "Global liquidity trend composite across sovereign yields, the dollar, credit spreads, and central-bank balance sheets.",
    relevantSymbols: broadCryptoSymbols
  },
  {
    id: "btc6d",
    name: "BTC 6D Sniper V1",
    value: -1,
    state: "SHORT",
    scope: "Bitcoin six-day Sniper V1 trend model.",
    relevantSymbols: ["BTC", "WBTC"]
  },
  {
    id: "eth6d",
    name: "ETH 6D Sniper V1",
    value: -1,
    state: "SHORT",
    scope: "Ethereum six-day Sniper V1 trend model.",
    relevantSymbols: ["ETH", "WETH"]
  },
  {
    id: "ndx6d",
    name: "NDX 6D Sniper V1",
    value: -1,
    state: "SHORT",
    scope: "Nasdaq-100 six-day Sniper V1 trend model.",
    relevantSymbols: []
  },
  {
    id: "ltpi",
    name: "Long-Term Trend",
    value: 0.89,
    state: "LONG",
    scope: "Long-term aggregate of total crypto market cap and Bitcoin.",
    relevantSymbols: broadCryptoSymbols
  },
  {
    id: "mrpi",
    name: "10US Treasury Module",
    value: -0.79,
    state: "STRONG TIGHTENING",
    scope: "Weekly 10-year Treasury pressure model, read as tightening versus easing.",
    relevantSymbols: []
  }
];
export const researchLibrary: Omit<PersonalizedResearch, "relevance">[] = [
  {
    id: "crypto-medium-term",
    title: "Medium-Term Crypto Participation",
    summary: "The Total ES 1D and Medium Term Trend systems separate daily tactical and medium-term total-market regimes.",
    href: "research-crypto-participation.html",
    symbols: broadCryptoSymbols
  },
  {
    id: "crypto-long-term",
    title: "Weekly Crypto Structure",
    summary: "The BTC 6D and Long-Term Trend systems separate Bitcoin tactical structure from the longer-horizon regime.",
    href: "research-weekly-structure.html",
    symbols: broadCryptoSymbols
  },
  {
    id: "eth-btc-relative-strength",
    title: "ETH / BTC Relative Strength",
    summary: "The relative-strength workspace is prepared for the first ETH/BTC ratio feed without publishing placeholder signals.",
    href: "research.html#relative-strength",
    symbols: ["ETH", "WETH", "BTC", "WBTC"]
  }
];
