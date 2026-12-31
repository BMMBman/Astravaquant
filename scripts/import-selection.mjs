// Run with Node 24. The saved 1D layout must have the crypto pane first.
// The two plots have identical headers. Never infer table wins from equity.
import {readFileSync, writeFileSync} from "node:fs";
import {parseSelectionCsv, validateSelection} from "../src/shared/selection.ts";

const [, , file, tables]=process.argv;
if(!file) throw Error("Usage: node scripts/import-selection.mjs <1D-export.csv> [dated-matrices.json]");
const path=new URL("../public/selection.json",import.meta.url);
const previous=validateSelection(JSON.parse(readFileSync(path,"utf8")));
const {date,crypto,equities}=tables ? JSON.parse(readFileSync(tables,"utf8")) : previous;
const rows=parseSelectionCsv(readFileSync(file,"utf8"));
const lastDate=previous.history.at(-1)?.date??"";
if(rows.at(-1).date < lastDate || date<previous.date)
  throw Error("Incomplete or older data. Check the layout and capture date.");
// Exports contain only the visible chart range. Align to a shared closed date,
// verify overlap, and retain the earlier normalized history already published.
const known=new Map(previous.history.map(p=>[p.date,p]));
const anchor=rows.find(p=>{
  const prior=known.get(p.date);
  return prior?.crypto && prior?.equities && p.crypto && p.equities;
});
if(!anchor) throw Error("No shared date with both equity plots. Export a wider 1D range.");
const priorAnchor=known.get(anchor.date);
const scale={crypto:priorAnchor.crypto/anchor.crypto,equities:priorAnchor.equities/anchor.equities};
for(const row of rows) {
  const prior=known.get(row.date);
  if(!prior) continue;
  for(const key of ["crypto","equities"]) {
    if(row[key]===null || prior[key]===null) continue;
    const aligned=row[key]*scale[key];
    if(Math.abs(aligned-prior[key])>Math.max(.005,.001*prior[key]))
      throw Error(`Equity plot changed on ${row.date} (${key}). Review the chart before replacing history.`);
  }
}
const additions=rows.filter(p=>p.date>lastDate).map(p=>({
  date:p.date,
  crypto:p.crypto===null?null:+(p.crypto*scale.crypto).toFixed(10),
  equities:p.equities===null?null:+(p.equities*scale.equities).toFixed(10)
}));
const history=[...previous.history,...additions];
const data=validateSelection({date, crypto, equities, history});
writeFileSync(path,JSON.stringify({...data,history:[]},null,2).replace('"history": []','"history": [\n    '+history.map(p=>JSON.stringify(p)).join(',\n    ')+'\n  ]')+'\n');
console.log("Tables",date,"·",additions.length,"new closed daily rows · history through",history.at(-1).date);
