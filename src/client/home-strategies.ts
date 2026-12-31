import type { WorkbookDashboard, MarketDashboard } from "../shared/contracts.js";
import { dailySniper } from "../shared/sniper.js";

export const strategies = {
  sniper1d: {name:dailySniper.name, title:"1D Sniper", scope:"TOTALES · Excluding stablecoins", asset:null},
  mtpi: {name:"Medium Term Trend", title:"Medium Term Trend", scope:"Total crypto market · BTC reference", asset:"bitcoin"},
  btc6d: {name:"BTC 6D Sniper", title:"BTC 6D Sniper", scope:"Bitcoin · Long-term trend", asset:"bitcoin"},
  eth6d: {name:"ETH 6D Sniper", title:"ETH 6D Sniper", scope:"Ethereum · Long-term trend", asset:"ethereum"},
  ndx6d: {name:"NDX 6D Sniper", title:"NDX 6D Sniper", scope:"Nasdaq-100 · Long-term trend", asset:"nasdaq"},
  ltpi: {name:"Long-Term Trend", title:"Long-Term Trend", scope:"BTC + total crypto · BTC reference", asset:"bitcoin"},
  liquiditytpi: {name:"Liquidity Trend", title:"Liquidity Trend", scope:"Global liquidity · BTC reference", asset:"bitcoin"},
  mrpi: {name:"10-Year Treasury",title:"10-Year Treasury",scope:"US 10Y yield · Mortgage rate pressure",asset:"treasury10y"}
} as const;

export type Strategy = keyof typeof strategies;
export const strategyIds = Object.keys(strategies) as Strategy[];

export function strategyId(value:string|null):Strategy {
  return strategyIds.find(id=>id===value) ?? "sniper1d";
}

export const tone = (v:number|null) => v === null ? "risk-empty" : v < 0 ? "risk-negative" : "risk-positive";
export const state = (v:number|null) => v === null ? "No signal" : v < 0 ? "Risk-off" : "Risk-on";

export function signalLabel(id:Strategy,score:number|null) {
  if(id!=="mrpi" || score===null) return state(score);
  return score<=-.75?"Strong tightening":score<-.25?"Tightening":score<=.25?"Neutral":score<.75?"Easing":"Strong easing";
}
export function signalTone(id:Strategy,score:number|null) {
  return id==="mrpi" && score!==null && Math.abs(score)<=.25?"pressure-neutral":tone(score);
}

export function strategyReading(id:Strategy, workbook:WorkbookDashboard|null) {
  const series = workbook?.scoreSeries.find(s=>s.id===id);
  const point = series?.points.at(-1);
  const signal = workbook?.signals.find(s=>s.id===id && s.source==="google_sheets");
  const published = signal && (!point || (signal.updatedLabel && Date.parse(signal.updatedLabel+(/T\d|^\d{4}-/.test(signal.updatedLabel)?"":" UTC"))>=Date.parse(point.date)));
  return {
    series,
    score:published ? signal.value : point?.score ?? null,
    date:published ? signal.updatedLabel : point?.date
  };
}

export function marketFor(id:Strategy, markets:MarketDashboard|null) {
  return markets?.metrics.find(metric=>metric.id===strategies[id].asset && metric.points.length>1);
}
