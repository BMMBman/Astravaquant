import type { MarketPoint } from "./contracts.js";

export const universes = {
  crypto: { name:"Crypto", symbols:["BTC","ETH","SOL","HYPE","SUI","GOLD","USD"], benchmark:"bitcoin" },
  equities: { name:"Equities", symbols:["MSTR","COIN","CRCL","MARA","RIOT","BMNR","USD"], benchmark:"nasdaq" }
} as const;
export type Universe=keyof typeof universes;
export type EquityPoint = {date:string; crypto:number|null; equities:number|null};
export interface Selection {
  date:string;
  crypto:string[];
  equities:string[];
  history:EquityPoint[];
}

function validDate(date:string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().startsWith(date);
}
export function ranks(universe:Universe, matrix:string[]) {
  const names=universes[universe].symbols;
  if (!Array.isArray(matrix) || matrix.length!==names.length) throw Error("Incomplete matrix.");
  return names.map((symbol,i)=>{
    const row=matrix[i]!;
    if (typeof row!=="string" || row.length!==names.length || [...row].some((v,j)=>
      i===j ? v!=="-" : !["10","01"].includes(v+matrix[j]?.[i]))) throw Error("Inconsistent pair scores.");
    return {symbol,row,wins:row.split("1").length-1};
  }).sort((a,b)=>b.wins-a.wins);
}

export function validateSelection(data:Selection) {
  if (!validDate(data.date)) throw Error("Invalid capture date.");
  ranks("crypto",data.crypto);
  ranks("equities",data.equities);
  if (!Array.isArray(data.history) || data.history.some((p,i)=>!validDate(p.date) ||
    (i && data.history[i-1]!.date>=p.date) ||
    [p.crypto,p.equities].some(v=>v!==null && (!Number.isFinite(v)||v<=0)))) throw Error("Invalid equity series.");
  return data;
}

// The two studies have identical plot titles. Use the saved chart's pane order,
// with Optimal Asset Selection above Crypto Stock Selection.
export function parseSelectionCsv(csv:string, today=new Date().toISOString().slice(0,10)) {
  const fields=(s:string)=>s.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v=>v.trim().replace(/^"|"$/g,""));
  const [header,...lines]=csv.trim().split(/\r?\n/);
  const columns=fields(header!);
  const positions=columns.flatMap((s,i)=>/^Best Asset Equity(?:[ ._]\d+)?$/i.test(s)?[i]:[]);
  if (!/^time$/i.test(columns[0]!) || positions.length!==2) throw Error("Select the 1D chart CSV with both Best Asset Equity plots.");
  const result:EquityPoint[]=[];
  function number(s:string|undefined) {
    if (!s || /^(?:NaN|N\/A|null)$/i.test(s)) return null;
    if (!Number.isFinite(+s) || +s<=0) throw Error("Invalid strategy equity.");
    return +s;
  }
  for (const line of lines) {
    if (!line.trim()) continue;
    const row=fields(line);
    const raw=row[0]!;
    const ms=/^\d{10}$/.test(raw) ? +raw*1000 : Date.parse(raw);
    if ((/^\d{4}-\d\d-\d\d$/.test(raw) && !validDate(raw)) || !Number.isFinite(ms) || ms%86400000!==0) throw Error("Expected daily timestamps at midnight UTC.");
    const date=new Date(ms).toISOString().slice(0,10);
    if (date>=today) continue;
    if (result.length && result.at(-1)!.date>=date) throw Error("Check date order and duplicate rows.");
    const crypto=number(row[positions[0]!]), equities=number(row[positions[1]!]);
    if (crypto!==null || equities!==null) result.push({date,crypto,equities});
  }
  if (result.length<2) throw Error("At least two closed daily observations are required.");
  return result;
}

export function compareSelection(history:EquityPoint[],key:Universe,market:MarketPoint[],capital:number,period:string) {
  const prices=new Map(market.filter(p=>Number.isFinite(p.value)&&p.value>0).map(p=>[p.timestamp.slice(0,10),p.value]));
  const pairs=history.flatMap(p=>{
    const level=p[key],price=prices.get(p.date);
    return level!==null && price ? [{date:p.date,level,price}] : [];
  });
  const end=pairs.at(-1)?.date;
  if (!end) return [];
  const from=period==="ALL" ? 0 : period==="YTD" ? Date.parse(end.slice(0,4)+"-01-01") :
    Date.parse(end)-86400000*(period==="1Y"?365:parseInt(period,10));
  const window=pairs.filter(p=>Date.parse(p.date)>=from);
  let peak=capital,holdPeak=capital;
  return window.map(p=>{
    const equity=capital*(p.level/window[0]!.level);
    const benchmark=capital*(p.price/window[0]!.price);
    peak=Math.max(peak,equity);
    holdPeak=Math.max(holdPeak,benchmark);
    return {date:p.date,equity,benchmark,drawdown:equity/peak-1,benchmarkDrawdown:benchmark/holdPeak-1};
  });
}
