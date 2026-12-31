import type { WorkbookDashboard, MarketDashboard } from "../shared/contracts.js";
import { researchModels } from "../shared/model-metadata.js";

export const strategies = researchModels;

export type Strategy = keyof typeof strategies;
export const strategyIds = Object.keys(strategies) as Strategy[];

export function strategyId(value:string|null):Strategy {
  return strategyIds.find(id=>id===value) ?? "sniper1d";
}

export const tone = (v:number|null) => v === null ? "risk-empty" : v < 0 ? "risk-negative" : "risk-positive";
export const state = (v:number|null) => v === null ? "No signal" : v < 0 ? "Risk-off" : "Risk-on";

export function signalLabel(id:Strategy,score:number|null) {
  if(id!=="mrpi" || score===null) return state(score);
  return score<=-.75?"Strong tightening":score<0?"Tightening":score===0?"No signal":score<.75?"Easing":"Strong easing";
}
export function signalTone(id:Strategy,score:number|null) {
  return id==="mrpi" && score===0?"risk-empty":tone(score);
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
