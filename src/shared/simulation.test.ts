import { describe, expect, it } from "vitest";
import { comparison, formatCapital, parseCapital, simulate } from "./simulation.js";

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

describe("strategy and benchmark comparison", () => {
  it("accepts positive US amounts with optional cents and grouping", () => {
    expect(parseCapital(" $25,000.50 ")).toBe(25000.5);
    expect(parseCapital(".01")).toBe(0.01);
    expect(parseCapital("1000")).toBe(1000);
    expect(formatCapital(25000.5)).toBe("25,000.50");
    for (const invalid of ["", "0", "-1", "1e6", "1,5", "5.123", "NaN", "Infinity", "9".repeat(50)]) {
      expect(parseCapital(invalid)).toBeNull();
    }
  });

  it("scales both portfolios and dollar differences while preserving returns and drawdowns", () => {
    const base = comparison(simulate(signals, prices, -.25, .25, 10))!;
    for (const capital of [.01, 2000, 25000.5, 1e9]) {
      const run = comparison(simulate(signals, prices, -.25, .25, 10, capital), capital)!;
      expect(run.last.equity).toBeCloseTo(base.last.equity * capital / 10000);
      expect(run.last.benchmark).toBeCloseTo(base.last.benchmark * capital / 10000);
      expect(run.gap).toBeCloseTo(base.gap * capital / 10000);
      expect(run.strategyReturn).toBeCloseTo(base.strategyReturn);
      expect(run.marketReturn).toBeCloseTo(base.marketReturn);
      expect(run.periods[0]!.difference).toBeCloseTo(base.periods[0]!.difference);
      expect(run.drawdown).toBeCloseTo(base.drawdown);
    }
  });

  it("reports both end balances, relative dollars, exposure and separate peak losses", () => {
    const test = comparison(simulate(signals, prices, -.25, .25, 0))!;
    expect(test.last.equity).toBe(9000);
    expect(test.last.benchmark).toBe(18000);
    expect(test.gap).toBe(-9000);
    expect(test.exposure).toBeCloseTo(2/3);
    expect(test.drawdown).toBeCloseTo(-.25);
    expect(test.benchmarkDrawdown).toBeCloseTo(-.25);
    expect(test.signalCount).toBe(4);
    expect(comparison([])).toBeNull();
  });

  it("compounds partial months to exactly the net total, including the first buy", () => {
    const rows = simulate(signals, prices, -.25, .25, 10);
    rows[2]!.date = "2026-02-01";
    rows[3]!.date = "2026-02-02";
    const test = comparison(rows)!;
    expect(test.periods).toHaveLength(2);
    for (const key of ["strategyReturn","marketReturn"] as const) {
      expect(test.periods.reduce((v,m)=>v*(1+m[key]),1)-1).toBeCloseTo(test[key],10);
    }
  });

  it("does not invent exposure when all scores are defensive", () => {
    const rows = simulate(signals.map(s=>({...s,score:-1})), prices, -.25, .25, 10);
    const test = comparison(rows)!;
    expect(test.trades).toHaveLength(0);
    expect(test.exposure).toBe(0);
    expect(test.strategyReturn).toBe(0);
    expect(test.last.benchmark).toBeCloseTo(17982);
  });
});
