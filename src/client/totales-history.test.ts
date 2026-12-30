import { describe, expect, it } from "vitest";
import { dayAt, trendDays } from "./totales-history.js";
import { parseScoreSeries } from "../server/providers/workbook.js";

describe("TOTALES 1D Sniper history", () => {
  it("keeps the first record on Oct 12 and leaves missing scores blank", () => {
    const days = trendDays({points:[
      {date:"2026-10-12",score:-1}, {date:"2026-10-14",score:0}, {date:"2026-12-29",score:-1}
    ]});
    expect(days).toHaveLength(90);
    expect(days[10]).toMatchObject({date:"2026-10-11",score:null});
    expect(days[11]).toMatchObject({date:"2026-10-12",score:-1,candle:{date:"2026-10-12",approximate:true}});
    expect(days[12]?.score).toBeNull();
    expect(days[13]?.score).toBe(0);
    expect(days.at(-1)).toMatchObject({date:"2026-12-29",score:-1});
    for (const n of [30,60,90]) {
      const visible = days.slice(-n);
      visible.forEach((d,i) => {
        expect(visible[dayAt((i+0.5)/n,n)]?.candle?.date).toBe(d.date);
      });
      expect(dayAt(1,n)).toBe(n-1);
      expect(dayAt(-.1,n)).toBe(0);
    }
  });

  it("matches valid sheet candles by date, without inventing further prices or scores", () => {
    const series = parseScoreSeries("sniper1d","SNIPER V1 Forward Testing",[
      ["Date","TPI Score","TOTALES Open","TOTALES High","TOTALES Low","TOTALES Close"],
      ["12/29/2026","1","1,400","1600","1300","1500"],
      ["12/30/2026","","1500","1650","1200","1400"],
      ["01/01/2027","-1","1500","1000","1100","1400"]
    ]);
    const tail = trendDays(series).slice(-4);
    expect(tail[0]).toMatchObject({score:1,candle:{approximate:false,close:1500}});
    expect(tail[1]).toMatchObject({score:null,candle:{date:"2026-12-30",close:1400}});
    expect(tail[2]).toMatchObject({score:null,candle:undefined});
    expect(tail[3]).toMatchObject({date:"2027-01-01",score:-1,candle:undefined});
  });
});
