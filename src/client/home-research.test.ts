import { expect, it } from "vitest";
import { bitcoinStudy, zoneIndex } from "./home-research.js";
import { signalLabel, signalTone, state, strategyId, strategyReading } from "./home-strategies.js";
import { calendarDays } from "./totales-history.js";
import type { WorkbookDashboard } from "../shared/contracts.js";

it("groups BTC closes into six-day UTC bars and restarts the grouping at the new year",()=>{
  const points=Array.from({length:438},(_,i)=>({timestamp:new Date(Date.UTC(2025,0,1+i)).toISOString(),value:i+1}));
  const bars=bitcoinStudy(points);
  expect(bars).toHaveLength(2);
  expect(bars[1]).toMatchObject({start:Date.UTC(2026,2,14),price:438});
  const closes=points.filter((_,i)=>i<365 ? i%6===5 || i===364 : (i-365)%6===5 || i===437).slice(-73);
  const mean=closes.reduce((s,p)=>s+p.value,0)/73;
  const sd=Math.sqrt(closes.reduce((s,p)=>s+(p.value-mean)**2,0)/73);
  expect(bars[1]!.z).toBeCloseTo((438-mean)/sd,9);
  expect(bitcoinStudy(points.filter((_,i)=>i!==364))).toEqual([]);
  expect(bitcoinStudy(points.map(p=>({...p,value:8})))).toEqual([]);
});
it("maps model bands to the four valuation zones",()=>{
  expect([-1.84,-1,-.5,0,.7,1,2.4].map(zoneIndex)).toEqual([0,0,1,2,2,3,3]);
});
it("distinguishes missing days from a zero signal and never places TOTALES on another market",()=>{
  const days=calendarDays([{date:"2026-12-28",score:0}],new Map([["2026-12-30",45000]]));
  expect(days.map(d=>state(d.score))).toEqual(["Risk-on","No signal","No signal"]);
  expect(days[2]).toMatchObject({price:45000,candle:undefined});
  expect(strategyId("mrpi")).toBe("mrpi");
  expect(signalLabel("mrpi",-1)).toBe("Strong tightening");
  expect(signalLabel("mrpi",-.25)).toBe("Tightening");
  expect(signalLabel("mrpi",0)).toBe("No signal");
  expect(signalTone("mrpi",0)).toBe("risk-empty");
  expect(signalLabel("mtpi",-.25)).toBe("Risk-off");
  expect(strategyId("ndx6d")).toBe("ndx6d");
});
it("uses the newest dated score for the selected strategy and ignores manual fallback",()=>{
  const data={signals:[{id:"btc6d",source:"google_sheets",value:1,updatedLabel:"Dec 20 2026"},{id:"eth6d",source:"manual_fallback",value:-1}],scoreSeries:[{id:"btc6d",points:[{date:"2026-12-29",score:-1}]}]} as unknown as WorkbookDashboard;
  expect(strategyReading("btc6d",data).score).toBe(-1);
  expect(strategyReading("eth6d",data).score).toBeNull();
});
