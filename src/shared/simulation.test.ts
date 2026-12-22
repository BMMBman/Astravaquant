import { describe, expect, it } from "vitest";
import { simulate } from "./simulation.js";

const date = (day:number) => "2026-01-0" + day;
const signals = [1,0,-1,1,1].map((score,i) => ({date:date(i+1),score}));
const prices = [50,100,120,90,180,270].map((value,i) => ({timestamp:date(i+1)+"T00:00:00Z",value}));

describe("hypothetical simulation", () => {
  it("executes after publication, holds through neutral and stops at the final observation", () => {
    const rows = simulate(signals,prices,-.25,.25,0);
    expect(rows.map(r=>r.action)).toEqual(["Buy","Hold","Sell","Buy"]);
    expect(rows.map(r=>r.equity)).toEqual([10000,12000,9000,9000]);
    expect(rows[2]!.drawdown).toBeCloseTo(-.25);
    expect(rows.at(-1)!.benchmark).toBe(18000);
    expect(rows.every(row=>row.signalDate < row.date)).toBe(true);
  });
  it("charges per trade and handles gaps without fabricated observations", () => {
    const rows = simulate(signals,[prices[4]!,prices[1]!,prices[3]!],-.25,.25,100);
    expect(rows.at(-1)!.equity).toBeCloseTo(9000*.99**3);
    expect(rows.at(-1)!.benchmark).toBeCloseTo(18000*.99);
    expect(simulate(signals,[],0,1,10)).toEqual([]);
    expect(() => simulate(signals,prices,0,0,10)).toThrow();
  });
});
