import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { compareSelection, parseSelectionCsv, ranks, validateSelection } from "./selection.js";

const header="time,open,Best Asset Equity,Best Asset Equity\n";
it("keeps the two chart plots separate and skips the open candle",()=>{
  const rows=parseSelectionCsv(header+"2026-01-01,1,2,75\n2026-01-02,2,,100\n2026-01-03,4,10,10","2026-01-03");
  expect(rows).toEqual([{date:"2026-01-01",crypto:2,equities:75},{date:"2026-01-02",crypto:null,equities:100}]);
  expect(()=>parseSelectionCsv("time,Best Asset Equity\n2026-01-01,2")).toThrow();
  expect(()=>parseSelectionCsv(header+"2026-01-01,1,2,75\n2026-01-01,2,2,100")).toThrow();
});
it("joins on actual dates and rebases both portfolios inside each window",()=>{
  const rows=parseSelectionCsv(header+"2025-06-30,1,1,10\n2026-01-01,2,3,20\n2026-01-02,2,4,100\n2026-01-03,4,6,15","2026-01-04");
  const market=[{timestamp:"2025-06-30",value:2},{timestamp:"2026-01-01",value:10},{timestamp:"2026-01-03",value:12}];
  const test=compareSelection(rows,"equities",market,500,"YTD");
  expect(test).toHaveLength(2);
  expect(test[0]).toMatchObject({equity:500,benchmark:500});
  expect(test[1]).toMatchObject({equity:375,benchmark:600,drawdown:-0.25});
  expect(compareSelection(rows,"crypto",market,500,"30D").at(-1)?.equity).toBe(1000);
  expect(compareSelection(rows,"crypto",[],500,"ALL")).toEqual([]);
});
it("requires complete reciprocal rankings and ordered dates in the published file",()=>{
  const data=validateSelection(JSON.parse(readFileSync("public/selection.json","utf8")));
  for (const key of ["crypto","equities"] as const) {
    const ordered=ranks(key,data[key]);
    expect(ordered.reduce((sum,r)=>sum+r.wins,0)).toBe(21);
    expect(()=>ranks(key,["-000000","0-00000",...data[key].slice(2)])).toThrow();
    expect(data.history.filter(p=>p[key]!==null).length).toBeGreaterThan(1);
  }
  expect(()=>validateSelection({...data,history:data.history.slice().reverse()})).toThrow();
});
