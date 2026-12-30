import type { WorkbookScoreSeries, MarketCapBar } from "../shared/contracts.js";

// Daily candle positions read from the supplied TradingView TOTALES chart.
// These are approximate display coordinates, never a quote or a backtest input.
// Starting Oct 1, 2026, each tuple is [open, high, low, close, up] in image pixels.
const trace: [number,number,number,number,number][] = [
  [219,210,223,214,1], [214,199,222,217,0], [217,212,217,214,1], [214,201,214,204,1], [204,200,213,208,0],
  [207,202,212,209,0], [210,210,229,226,0], [226,224,250,240,0], [240,228,240,234,1], [234,229,234,231,1],
  [231,223,233,226,1], [226,221,242,242,0], [242,227,248,234,1], [233,227,245,244,0], [244,237,257,240,1],
  [240,234,249,245,0], [245,243,252,247,0], [247,242,254,244,1], [244,237,246,244,0], [244,233,249,237,1],
  [237,223,238,230,1], [230,229,250,247,0], [247,242,253,249,0], [249,248,262,251,0], [251,249,257,255,0],
  [255,250,260,255,1], [255,247,259,250,1], [250,243,253,247,1], [247,241,271,269,0], [269,262,281,271,0],
  [270,267,273,270,1], [270,265,271,266,1], [267,262,276,276,0], [276,267,278,271,1], [271,247,281,252,1],
  [252,249,285,280,0], [281,277,286,281,0], [281,278,283,281,0], [282,280,298,292,0], [292,285,298,289,1],
  [289,288,306,300,0], [299,292,303,299,1], [299,297,315,312,0], [312,311,333,330,0], [330,328,363,358,0],
  [358,344,369,348,1], [348,345,357,351,0], [351,346,360,349,1], [349,348,365,360,0], [360,353,368,366,0],
  [366,362,393,386,0], [386,374,407,379,1], [379,370,386,373,1], [372,350,377,372,1], [372,369,383,380,0],
  [380,375,395,376,1], [376,369,380,376,1], [376,365,385,379,0], [379,377,385,383,0], [383,374,389,379,1],
  [379,374,390,379,0], [380,369,382,380,1], [380,373,385,385,0], [385,379,428,413,0], [413,408,478,458,0],
  [458,454,484,471,0], [471,445,471,451,1], [451,437,454,447,1], [447,443,453,447,0], [447,426,450,431,1],
  [431,430,450,449,0], [449,446,456,449,1], [449,442,449,446,1], [446,439,446,445,1], [445,442,460,457,0],
  [457,454,467,464,0], [464,458,474,466,0], [466,448,466,459,1], [459,449,464,452,1], [452,440,452,443,1],
  [443,441,451,447,0], [447,447,458,456,0], [456,431,459,440,1], [440,439,451,445,0], [445,428,445,434,1],
  [434,424,434,429,1], [429,428,436,433,0], [433,427,435,433,0], [434,432,443,435,0], [435,433,442,441,0]
];

const day = 86_400_000;
const isoDay = (time: number) => new Date(time).toISOString().slice(0,10);
const start = Date.UTC(2026,9,1);
// The $2.8T and $1.2T grid lines are 328px apart.
const cap = (y:number) => (2.8 - (y - 169) / 205) * 1e12;
const snapshot = trace.map(([o,h,l,c,up],i) => ({
  date:isoDay(start + i*day), open:cap(o), high:cap(h), low:cap(l), close:cap(c), up:Boolean(up), approximate:true
}));

export type TrendDay = {
  date: string;
  score: number | null;
  price?: number;
  candle?: MarketCapBar & { up:boolean; approximate:boolean };
};

export function trendDays(series?: Pick<WorkbookScoreSeries,"points"|"totales">): TrendDay[] {
  const bars = new Map(snapshot.map(bar => [bar.date, bar]));
  for (const bar of series?.totales ?? []) {
    bars.set(bar.date, {...bar, up:bar.close >= bar.open, approximate:false});
  }
  return calendarDays(series?.points ?? [], new Map(), bars);
}

export function calendarDays(points:WorkbookScoreSeries["points"], prices=new Map<string,number>(), bars=new Map<string,TrendDay["candle"]>()):TrendDay[] {
  const scores = new Map(points.map(p => [p.date,p.score]));
  const dates = [...bars.keys(),...scores.keys(),...prices.keys()].sort();
  if (!dates.length) return [];
  const first = Date.parse(dates[0]!);
  const last = Date.parse(dates.at(-1)!);
  // Calendar days, including weekends and missing rows, occupy exactly one slot.
  const days:TrendDay[] = [];
  for (let time=first; time<=last; time+=day) {
    const date = isoDay(time);
    days.push({date, score:scores.get(date) ?? null, price:prices.get(date), candle:bars.get(date)});
  }
  return days;
}

export function dayAt(fraction:number, count:number) {
  return Math.max(0,Math.min(count-1,Math.floor(fraction*count)));
}
