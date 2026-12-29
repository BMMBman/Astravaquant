import { dailySniper, sniperModel } from "../../shared/sniper.js";
import type { ModelSignal, PersonalizedResearch } from "../../shared/contracts.js";

const broadCryptoSymbols = ["BTC", "WBTC", "ETH", "WETH", "HYPE", "LINK", "SOL", "SUI"];

export const currentSignals: ModelSignal[] = [
  {
    id: "sniper1d",
    name: dailySniper.name,
    value: -1,
    state: "SHORT",
    scope: dailySniper.description,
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
    scope: sniperModel("btc6d")!.description,
    relevantSymbols: ["BTC", "WBTC"]
  },
  {
    id: "eth6d",
    name: "ETH 6D Sniper V1",
    value: -1,
    state: "SHORT",
    scope: sniperModel("eth6d")!.description,
    relevantSymbols: ["ETH", "WETH"]
  },
  {
    id: "ndx6d",
    name: "NDX 6D Sniper V1",
    value: -1,
    state: "SHORT",
    scope: sniperModel("ndx6d")!.description,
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
    summary: "Compare the daily 1D Sniper signal for total crypto market cap with Medium Term Trend.",
    href: "research-crypto-participation.html",
    symbols: broadCryptoSymbols
  },
  {
    id: "crypto-long-term",
    title: "Weekly Crypto Structure",
    summary: "Compare the long-term Bitcoin signal from BTC 6D Sniper with the broader Long-Term Trend model.",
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
