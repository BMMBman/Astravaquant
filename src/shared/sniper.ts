// Public presentation only. Workbook IDs and source sheet names stay stable.
import { researchModels } from "./model-metadata.js";
export const dailySniper = {
  name: researchModels.sniper1d.name,
  horizon: "Daily trend",
  description: researchModels.sniper1d.description
};

function longTerm(id: "btc6d" | "eth6d" | "ndx6d") {
  return {
    name: researchModels[id].name,
    horizon: "Long-term trend",
    description: researchModels[id].description
  };
}

const models = new Map<string,{name:string;horizon:string;description:string}>([
  ["sniper1d", dailySniper],
  ["btc6d", longTerm("btc6d")],
  ["eth6d", longTerm("eth6d")],
  ["ndx6d", longTerm("ndx6d")]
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
